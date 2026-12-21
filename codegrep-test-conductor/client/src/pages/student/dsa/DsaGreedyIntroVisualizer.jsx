import React, { useEffect, useMemo, useState } from 'react';
import {
    AlertTriangle,
    Check,
    CheckSquare,
    Coins,
    Copy,
    Pause,
    Play,
    RotateCcw,
    Terminal,
    Trophy,
} from 'lucide-react';

const STD_COINS = [25, 10, 5, 1];
const TRAP_COINS = [4, 3, 1];
const COIN_PRESETS = [37, 41, 63, 88];
const TRAP_PRESETS = [6, 8, 10];

const QUIZ_CARDS = [
    {
        id: 'q1',
        prompt: 'Standard Coins [25, 10, 5, 1] for any amount',
        answer: 'greedy',
        why: 'Greedy Works! Each bigger coin is a clean step above smaller ones, so grabbing the largest coin always gives the fewest coins.',
    },
    {
        id: 'q2',
        prompt: 'Weird Coins [4, 3, 1] for target 6',
        answer: 'dp',
        why: 'Trap — Needs DP! Greedy grabs 4 + 1 + 1 (3 coins), missing the optimal 3 + 3 (2 coins).',
    },
    {
        id: 'q3',
        prompt: 'Shortest-First Tasks (minimize total wait time, no deadlines)',
        answer: 'greedy',
        why: 'Greedy Works! Always doing the fastest task first minimizes waiting time for every task after it.',
    },
];

const QUICK_REF_ROWS = [
    { topic: 'Greedy Rule', rule: 'Pick the Best Option RIGHT NOW (No Look-Back)' },
    { topic: '2 Golden Rules', rule: 'Greedy Choice Property + Optimal Substructure' },
    { topic: 'Pros', rule: 'Super Fast (Often O(n log n) or O(n))' },
    { topic: 'Cons', rule: 'Sometimes Misses the True Best Answer (Needs DP Instead!)' },
];

function buildCoinTrace(target) {
    let rem = target;
    const wallet = [];
    const steps = [
        {
            rem,
            wallet: [],
            activeCoin: null,
            line: 2,
            msg: `Start with target = ${target}. Ask: "What is the BIGGEST coin <= ${target}?"`,
        },
    ];
    while (rem > 0) {
        const coin = STD_COINS.find((c) => c <= rem);
        rem -= coin;
        wallet.push(coin);
        steps.push({
            rem,
            wallet: [...wallet],
            activeCoin: coin,
            line: rem === 0 ? 6 : 4,
            msg:
                rem === 0
                    ? `Grab ${coin}c! Remaining = 0. EXACT CHANGE IN ${wallet.length} COINS!`
                    : `Grab ${coin}c (biggest <= ${rem + coin}) -> Remaining = ${rem}.`,
        });
    }
    return steps;
}

function solveMinCoinsDp(coins, target) {
    const dp = Array(target + 1).fill(Infinity);
    const parent = Array(target + 1).fill(-1);
    dp[0] = 0;
    for (let a = 1; a <= target; a += 1) {
        for (const c of coins) {
            if (c <= a && dp[a - c] + 1 < dp[a]) {
                dp[a] = dp[a - c] + 1;
                parent[a] = c;
            }
        }
    }
    const res = [];
    let cur = target;
    while (cur > 0 && parent[cur] !== -1) {
        res.push(parent[cur]);
        cur -= parent[cur];
    }
    return res;
}

function buildTrapTrace(target) {
    // Greedy lane on [4, 3, 1]
    const gCoins = [];
    let gRem = target;
    while (gRem > 0) {
        const c = TRAP_COINS.find((x) => x <= gRem);
        gCoins.push(c);
        gRem -= c;
    }
    // Optimal DP lane on [4, 3, 1]
    const oCoins = solveMinCoinsDp(TRAP_COINS, target);

    const maxLen = Math.max(gCoins.length, oCoins.length);
    const steps = [
        {
            gWallet: [],
            oWallet: [],
            gRem: target,
            oRem: target,
            done: false,
            line: 1,
            msg: `Target = ${target} with sneaky coins [4, 3, 1]. Watch Greedy vs. Optimal DP race!`,
        },
    ];

    let curGRem = target;
    let curORem = target;
    const gWallet = [];
    const oWallet = [];

    for (let i = 0; i < maxLen; i += 1) {
        if (i < gCoins.length) {
            gWallet.push(gCoins[i]);
            curGRem -= gCoins[i];
        }
        if (i < oCoins.length) {
            oWallet.push(oCoins[i]);
            curORem -= oCoins[i];
        }
        const isLast = i === maxLen - 1;
        steps.push({
            gWallet: [...gWallet],
            oWallet: [...oWallet],
            gRem: curGRem,
            oRem: curORem,
            done: isLast,
            line: isLast ? 5 : 3,
            msg: isLast
                ? `Greedy took ${gWallet.length} coins [${gWallet.join('+')}] — TRAP! Optimal took only ${oWallet.length} coins [${oWallet.join('+')}].`
                : `Step ${i + 1}: Greedy grabs ${gCoins[i] ?? 'done'} (rem ${curGRem}) | Optimal picks ${oCoins[i] ?? 'done'} (rem ${curORem}).`,
        });
    }
    return steps;
}

export default function DsaGreedyIntroVisualizer() {
    const [activeTab, setActiveTab] = useState('coin');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 13.1 ready: Grab the best option right now—and see when Greedy wins or falls into a trap!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: Coin Change
    const [targetAmt, setTargetAmt] = useState(41);
    const [customInput, setCustomInput] = useState('41');
    const [coinMode, setCoinMode] = useState('auto'); // 'auto' | 'pick'
    const [coinStep, setCoinStep] = useState(0);
    const [isPlayingCoin, setIsPlayingCoin] = useState(false);

    // Interactive Playable Mode state
    const [pickWallet, setPickWallet] = useState([]);
    const [pickRem, setPickRem] = useState(41);
    const [pickFeedback, setPickFeedback] = useState({
        tone: 'info',
        text: 'Click the BIGGEST coin that fits inside 41!',
        line: 3,
    });

    const coinTrace = useMemo(() => buildCoinTrace(targetAmt), [targetAmt]);
    const curCoin = coinTrace[Math.min(coinStep, coinTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingCoin || coinMode !== 'auto') return undefined;
        const t = setTimeout(() => {
            if (coinStep < coinTrace.length - 1) {
                const next = coinStep + 1;
                setCoinStep(next);
                appendTrace(coinTrace[next].msg);
            } else {
                setIsPlayingCoin(false);
            }
        }, 850);
        return () => clearTimeout(t);
    }, [isPlayingCoin, coinMode, coinStep, coinTrace]);

    const applyTarget = (amt) => {
        const clamped = Math.max(1, Math.min(200, amt));
        setTargetAmt(clamped);
        setCustomInput(String(clamped));
        setCoinStep(0);
        setIsPlayingCoin(false);
        setPickWallet([]);
        setPickRem(clamped);
        setPickFeedback({
            tone: 'info',
            text: `Click the BIGGEST coin that fits inside ${clamped}!`,
            line: 3,
        });
    };

    const handlePickCoin = (c) => {
        if (coinMode !== 'pick' || pickRem === 0) return;
        if (c > pickRem) {
            const msg = `Oops! ${c}c is too big for remaining ${pickRem}c.`;
            setPickFeedback({ tone: 'err', text: msg, line: 3 });
            appendTrace(msg);
            return;
        }
        const bestCoin = STD_COINS.find((x) => x <= pickRem);
        if (c < bestCoin) {
            const msg = `Wait! ${bestCoin}c also fits inside ${pickRem}c. Greedy always grabs the BIGGEST fit!`;
            setPickFeedback({ tone: 'warn', text: msg, line: 3 });
            appendTrace(msg);
            return;
        }
        const nextRem = pickRem - c;
        const nextWallet = [...pickWallet, c];
        setPickRem(nextRem);
        setPickWallet(nextWallet);
        const msg =
            nextRem === 0
                ? `EXACT CHANGE IN ${nextWallet.length} COINS! [${nextWallet.join(' + ')}]`
                : `Grabbed ${c}c! Remaining = ${nextRem}c.`;
        setPickFeedback({ tone: 'ok', text: msg, line: nextRem === 0 ? 6 : 4 });
        appendTrace(msg);
    };

    // Tab 2: When Greedy FAILS
    const [trapTarget, setTrapTarget] = useState(6);
    const [trapStep, setTrapStep] = useState(0);
    const [isPlayingTrap, setIsPlayingTrap] = useState(false);

    const trapTrace = useMemo(() => buildTrapTrace(trapTarget), [trapTarget]);
    const curTrap = trapTrace[Math.min(trapStep, trapTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingTrap) return undefined;
        const t = setTimeout(() => {
            if (trapStep < trapTrace.length - 1) {
                const next = trapStep + 1;
                setTrapStep(next);
                appendTrace(trapTrace[next].msg);
            } else {
                setIsPlayingTrap(false);
            }
        }, 950);
        return () => clearTimeout(t);
    }, [isPlayingTrap, trapStep, trapTrace]);

    // Tab 3: Greedy Checklist Quiz
    const [quizAnswers, setQuizAnswers] = useState({});
    const masteredCount = QUIZ_CARDS.filter((q) => quizAnswers[q.id] === q.answer).length;

    const handleQuizPick = (card, choice) => {
        setQuizAnswers((prev) => ({ ...prev, [card.id]: choice }));
        appendTrace(`${card.prompt}: ${choice === card.answer ? 'Correct!' : 'Not quite!'} ${card.why}`);
    };

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'coin') {
            return [
                'int coins[] = {25, 10, 5, 1}; // Sorted biggest first',
                'int count = 0;',
                'for (int c : coins) {',
                '    while (remaining >= c) {',
                '        remaining -= c; count++; // Grab biggest fit!',
                '    }',
                '}',
                'return count;',
            ];
        }
        if (activeTab === 'trap') {
            return [
                'int weirdCoins[] = {4, 3, 1}; // Target = 6',
                '// Greedy Brain: grabs 4 first -> 4 + 1 + 1 (3 coins!)',
                'while (rem > 0) pickLargestFit(weirdCoins);',
                '// Smart Optimal Brain (DP): checks all combos!',
                '// dp[6] = min(dp[6-4], dp[6-3], dp[6-1]) + 1 = 2 (3+3)',
                'return dp[target]; // DP avoids the Greedy Trap!',
            ];
        }
        return [
            '// 3-Step Greedy Recipe:',
            '// 1. Sort or order choices by best local metric',
            'sort(choices.begin(), choices.end(), bestFirst);',
            '// 2. Pick the best valid choice RIGHT NOW',
            'for (auto &item : choices) {',
            '    if (isValid(item)) takeForever(item); // 3. Never undo!',
            '}',
        ];
    })();

    const activeLine =
        activeTab === 'coin'
            ? coinMode === 'pick'
                ? pickFeedback.line
                : curCoin.line
            : activeTab === 'trap'
            ? curTrap.line
            : masteredCount === 3
            ? 6
            : 4;

    const isErrorLine =
        (activeTab === 'coin' && coinMode === 'pick' && pickFeedback.tone === 'err') ||
        (activeTab === 'trap' && curTrap.done);

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const dispRem = coinMode === 'pick' ? pickRem : curCoin.rem;
    const dispWallet = coinMode === 'pick' ? pickWallet : curCoin.wallet;
    const remPct = Math.round((dispRem / targetAmt) * 100);

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 13.1
                    </span>
                    {[
                        { id: 'coin', label: '1. Coin Change (Greedy Wins!)', icon: <Coins className="w-3.5 h-3.5" /> },
                        { id: 'trap', label: '2. When Greedy FAILS (Trap!)', icon: <AlertTriangle className="w-3.5 h-3.5" /> },
                        { id: 'checklist', label: '3. The Greedy Checklist', icon: <CheckSquare className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingCoin(false);
                                setIsPlayingTrap(false);
                                appendTrace(`Switched to ${tab.label}.`);
                            }}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                                activeTab === tab.id
                                    ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                            }`}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Panel: macOS Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ greedy_intro.cpp</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B1416] text-[#2DD4BF] border border-[#1E2E33]">
                                C++17
                            </span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-[#1E2E33] hover:bg-slate-700 text-slate-200"
                            >
                                {copied ? <Check className="w-3 h-3 text-[#2DD4BF]" /> : <Copy className="w-3 h-3" />}
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    <div className="py-2 text-[11.5px] leading-5 font-mono overflow-x-auto text-slate-200 flex-1">
                        {codeLines.map((line, i) => {
                            const lineNum = i + 1;
                            const isErr = isErrorLine && lineNum === activeLine;
                            const isAct = !isErr && lineNum === activeLine;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isErr
                                            ? { backgroundColor: 'rgba(244, 63, 94, 0.18)', borderLeft: '3px solid #F43F5E' }
                                            : isAct
                                            ? { backgroundColor: 'rgba(45, 212, 191, 0.16)', borderLeft: '3px solid #2DD4BF' }
                                            : { borderLeft: '3px solid transparent' }
                                    }
                                    className="flex items-start px-3 py-0.5"
                                >
                                    <span className="w-5 shrink-0 select-none text-slate-500 text-right pr-2">{lineNum}</span>
                                    <span className="whitespace-pre text-slate-200">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Right Panel: Play & Learn Stage */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'coin' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {COIN_PRESETS.map((amt) => (
                                        <button
                                            key={amt}
                                            type="button"
                                            onClick={() => applyTarget(amt)}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                targetAmt === amt
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {amt}c
                                        </button>
                                    ))}
                                    <input
                                        type="number"
                                        min="1"
                                        max="200"
                                        value={customInput}
                                        onChange={(e) => {
                                            setCustomInput(e.target.value);
                                            const n = parseInt(e.target.value, 10);
                                            if (!Number.isNaN(n) && n >= 1 && n <= 200) applyTarget(n);
                                        }}
                                        className="w-14 px-2 py-1 rounded-lg text-[11px] font-mono border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                        aria-label="Custom target amount"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setCoinMode((m) => (m === 'auto' ? 'pick' : 'auto'));
                                            applyTarget(targetAmt);
                                        }}
                                        className="px-2 py-1 rounded-lg text-[11px] font-semibold border border-teal-500/40 bg-teal-50 text-[#134E4A] dark:bg-[#0D181B] dark:text-[#2DD4BF]"
                                    >
                                        {coinMode === 'auto' ? 'Playable: Click Coins!' : 'Switch: Auto-Step'}
                                    </button>
                                </div>

                                <div className="flex items-center gap-1.5">
                                    {coinMode === 'auto' && (
                                        <>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const next = coinStep >= coinTrace.length - 1 ? 0 : coinStep + 1;
                                                    setCoinStep(next);
                                                    appendTrace(coinTrace[next].msg);
                                                }}
                                                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                            >
                                                Step ({coinStep + 1}/{coinTrace.length})
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setIsPlayingCoin((p) => !p)}
                                                className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                            >
                                                {isPlayingCoin ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                            </button>
                                        </>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => applyTarget(targetAmt)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        title="Reset"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Remaining Amount Progress Bar */}
                            <div className="mb-3">
                                <div className="flex justify-between text-xs font-mono font-semibold mb-1">
                                    <span>Remaining Amount: {dispRem}c</span>
                                    <span>Target: {targetAmt}c</span>
                                </div>
                                <div className="w-full h-3 rounded-full bg-slate-200 dark:bg-[#0D181B] overflow-hidden">
                                    <div
                                        className="h-full bg-[#134E4A] dark:bg-[#2DD4BF] transition-all duration-300"
                                        style={{ width: `${remPct}%` }}
                                    />
                                </div>
                            </div>

                            {/* Coin Buttons */}
                            <div className="flex flex-wrap items-center justify-center gap-3 my-3">
                                {STD_COINS.map((c) => {
                                    const fits = c <= dispRem;
                                    const isActive = coinMode === 'auto' && curCoin.activeCoin === c;
                                    return (
                                        <button
                                            key={c}
                                            type="button"
                                            onClick={() => handlePickCoin(c)}
                                            className={`w-14 h-14 rounded-full font-mono text-sm font-bold border-2 transition-all flex items-center justify-center ${
                                                isActive
                                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] scale-110 dark:bg-[#134E4A] dark:border-[#2DD4BF] dark:text-[#2DD4BF]'
                                                    : fits
                                                    ? 'bg-amber-50 border-amber-400 text-amber-800 hover:scale-105 dark:bg-amber-500/15 dark:border-amber-400 dark:text-amber-300'
                                                    : 'bg-slate-100 border-slate-300 text-slate-400 opacity-50 dark:bg-[#0D181B] dark:border-[#1E2E33]'
                                            } ${coinMode === 'pick' ? 'cursor-pointer' : 'cursor-default'}`}
                                        >
                                            {c}c
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Your Wallet Tray */}
                            <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2.5 mb-2">
                                <div className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8] mb-1.5">
                                    Your Wallet ({dispWallet.length} coins):
                                </div>
                                <div className="flex flex-wrap gap-1.5 min-h-[28px]">
                                    {dispWallet.length === 0 ? (
                                        <span className="text-xs font-mono text-slate-400">Empty — waiting to grab coins...</span>
                                    ) : (
                                        dispWallet.map((c, idx) => (
                                            <span
                                                key={`${c}-${idx}`}
                                                className="px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-[#ECFDF5] text-[#047857] border border-[#047857]/40 dark:bg-[#134E4A] dark:text-[#2DD4BF]"
                                            >
                                                {c}c
                                            </span>
                                        ))
                                    )}
                                </div>
                            </div>

                            <div
                                className={`rounded-lg border p-2 text-xs font-mono font-bold ${
                                    coinMode === 'pick' && pickFeedback.tone === 'err'
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {coinMode === 'pick' ? pickFeedback.text : curCoin.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'trap' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex items-center gap-1.5">
                                    <span className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8]">Coins [4, 3, 1] Target:</span>
                                    {TRAP_PRESETS.map((t) => (
                                        <button
                                            key={t}
                                            type="button"
                                            onClick={() => {
                                                setTrapTarget(t);
                                                setTrapStep(0);
                                                setIsPlayingTrap(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                trapTarget === t
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = trapStep >= trapTrace.length - 1 ? 0 : trapStep + 1;
                                            setTrapStep(next);
                                            appendTrace(trapTrace[next].msg);
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({trapStep + 1}/{trapTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingTrap((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingTrap ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingTrap(false);
                                            setTrapStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Side-by-side Race */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 my-2">
                                <div className="rounded-lg border border-rose-300 dark:border-rose-500/40 bg-rose-50/60 dark:bg-rose-500/10 p-2.5">
                                    <div className="flex items-center justify-between mb-1.5">
                                        <span className="text-xs font-bold text-rose-800 dark:text-rose-300">Greedy Brain</span>
                                        {curTrap.done && (
                                            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-rose-600 text-white">
                                                SUBOPTIMAL! ({curTrap.gWallet.length} coins)
                                            </span>
                                        )}
                                    </div>
                                    <div className="text-[11px] font-mono text-rose-700 dark:text-rose-300 mb-1.5">
                                        Remaining: {curTrap.gRem}
                                    </div>
                                    <div className="flex flex-wrap gap-1.5 min-h-[26px]">
                                        {curTrap.gWallet.map((c, idx) => (
                                            <span
                                                key={`g-${idx}`}
                                                className="px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-rose-100 text-rose-800 border border-rose-400 dark:bg-rose-500/20 dark:text-rose-200"
                                            >
                                                {c}
                                            </span>
                                        ))}
                                    </div>
                                </div>

                                <div className="rounded-lg border border-[#047857]/40 bg-[#ECFDF5]/80 dark:bg-[#134E4A]/40 p-2.5">
                                    <div className="flex items-center justify-between mb-1.5">
                                        <span className="text-xs font-bold text-[#047857] dark:text-[#2DD4BF]">Smart Optimal (DP)</span>
                                        {curTrap.done && (
                                            <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-[#047857] text-white dark:bg-[#2DD4BF] dark:text-[#091315]">
                                                <Trophy className="w-3 h-3" /> TRUE BEST! ({curTrap.oWallet.length} coins)
                                            </span>
                                        )}
                                    </div>
                                    <div className="text-[11px] font-mono text-[#047857] dark:text-[#2DD4BF] mb-1.5">
                                        Remaining: {curTrap.oRem}
                                    </div>
                                    <div className="flex flex-wrap gap-1.5 min-h-[26px]">
                                        {curTrap.oWallet.map((c, idx) => (
                                            <span
                                                key={`o-${idx}`}
                                                className="px-2 py-0.5 rounded-full text-xs font-mono font-bold bg-white text-[#047857] border border-[#047857] dark:bg-[#0D181B] dark:text-[#2DD4BF]"
                                            >
                                                {c}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="rounded-lg border border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-500/15 dark:text-amber-200 p-2 text-xs font-mono font-bold">
                                Why? Greedy never looks ahead or changes its mind! — {curTrap.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'checklist' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3 space-y-2.5">
                            <div className="flex items-center justify-between border-b border-[#E2E8F0] dark:border-[#1E2E33] pb-2">
                                <span className="text-xs font-semibold text-[#134E4A] dark:text-[#2DD4BF]">
                                    Greedy or Trap? (3-Card Mini-Quiz)
                                </span>
                                <span className="text-xs font-mono font-bold px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]">
                                    {masteredCount} / {QUIZ_CARDS.length} Mastered
                                </span>
                            </div>

                            <div className="space-y-2">
                                {QUIZ_CARDS.map((card) => {
                                    const picked = quizAnswers[card.id];
                                    const isRight = picked === card.answer;
                                    return (
                                        <div
                                            key={card.id}
                                            className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] p-2.5"
                                        >
                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                <span className="text-xs font-semibold">{card.prompt}</span>
                                                <div className="flex gap-1.5">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleQuizPick(card, 'greedy')}
                                                        className={`px-2 py-1 rounded-md text-[11px] font-semibold border ${
                                                            picked === 'greedy'
                                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                                : 'bg-white dark:bg-[#111E22] border-[#E2E8F0] dark:border-[#1E2E33]'
                                                        }`}
                                                    >
                                                        Greedy Works ✅
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleQuizPick(card, 'dp')}
                                                        className={`px-2 py-1 rounded-md text-[11px] font-semibold border ${
                                                            picked === 'dp'
                                                                ? 'bg-rose-600 text-white border-rose-600'
                                                                : 'bg-white dark:bg-[#111E22] border-[#E2E8F0] dark:border-[#1E2E33]'
                                                        }`}
                                                    >
                                                        Trap — Needs DP ❌
                                                    </button>
                                                </div>
                                            </div>
                                            {picked && (
                                                <p
                                                    className={`mt-1.5 text-[11px] font-mono ${
                                                        isRight ? 'text-[#047857] dark:text-[#2DD4BF]' : 'text-rose-600 dark:text-rose-300'
                                                    }`}
                                                >
                                                    {isRight ? 'Correct! ' : 'Try again! '}
                                                    {card.why}
                                                </p>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Greedy vs Dynamic Programming Side-by-Side */}
                            <div className="grid grid-cols-2 gap-2 text-[11px] font-mono pt-1">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] p-2 bg-[#ECFDF5]/60 dark:bg-[#0D181B]">
                                    <div className="font-bold text-[#047857] dark:text-[#2DD4BF] mb-1">Greedy</div>
                                    <div>Speed: Super Fast</div>
                                    <div>Looks Ahead?: No</div>
                                    <div>Reverses Choices?: Never</div>
                                    <div>Always Optimal?: Only if proven</div>
                                </div>
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] p-2 bg-slate-50 dark:bg-[#0D181B]">
                                    <div className="font-bold text-[#134E4A] dark:text-slate-200 mb-1">Dynamic Programming</div>
                                    <div>Speed: Slower (tries combos)</div>
                                    <div>Looks Ahead?: Yes</div>
                                    <div>Reverses Choices?: Compares all</div>
                                    <div>Always Optimal?: Yes</div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Concept</th>
                                    <th className="px-3 py-1.5 font-semibold">Key Takeaway</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.topic}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.topic}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.rule}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Bottom Console */}
            <div className="mx-3 mb-3 rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-200 px-3 py-2">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#2DD4BF] mb-1">
                    <Terminal className="w-3.5 h-3.5" />
                    Real-Time Output
                </div>
                <div className="space-y-0.5 font-mono text-[11px] text-slate-300">
                    {traceLogs.map((log, i) => (
                        <div key={i} className="truncate">
                            <span className="text-slate-500 mr-1.5">&gt;</span>
                            {log}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
