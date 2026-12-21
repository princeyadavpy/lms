import React, { useEffect, useMemo, useState } from 'react';
import {
    Check,
    Coins,
    Copy,
    Footprints,
    Home,
    Pause,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const ROBBER_PRESETS = [
    { id: 'classic', label: 'Classic [2, 7, 9, 3, 1]', nums: [2, 7, 9, 3, 1] },
    { id: 'skip2', label: 'Skip Two Trap [2, 1, 1, 2]', nums: [2, 1, 1, 2] },
];

const COIN_PRESETS = [
    { id: 'trap', label: 'Trap Set [4,3,1] → 6', coins: [4, 3, 1], amount: 6 },
    { id: 'std', label: 'Standard [1,2,5] → 7', coins: [1, 2, 5], amount: 7 },
];

const QUICK_REF_ROWS = [
    { topic: 'Climbing Stairs', rule: 'dp[i] = dp[i-1] + dp[i-2]' },
    { topic: 'House Robber', rule: 'dp[i] = max(skip: dp[i-1], rob: nums[i] + dp[i-2])' },
    { topic: 'Coin Change', rule: 'dp[amt] = min(dp[amt], 1 + dp[amt - coin])' },
    { topic: 'Complexity', rule: 'Time: O(n) / O(amount × coins) | Space: O(n) → Often O(1)' },
];

function buildStairsTrace(n) {
    const dp = Array(n + 1).fill(null);
    dp[0] = 1;
    dp[1] = 1;
    const steps = [
        {
            dp: [...dp],
            active: 1,
            line: 2,
            msg: 'Base cases: 1 way at ground (0) and 1 way to reach step 1.',
        },
    ];
    for (let i = 2; i <= n; i += 1) {
        dp[i] = dp[i - 1] + dp[i - 2];
        steps.push({
            dp: [...dp],
            active: i,
            line: 4,
            msg: `Step ${i}: hop from ${i - 1} (${dp[i - 1]}) + hop from ${i - 2} (${dp[i - 2]}) = ${dp[i]} ways!`,
        });
    }
    return steps;
}

function buildRobberTrace(nums) {
    const dp = Array(nums.length).fill(null);
    const choices = Array(nums.length).fill(null);
    const steps = [
        {
            dp: [...dp],
            choices: [...choices],
            idx: -1,
            skipVal: 0,
            robVal: 0,
            line: 1,
            msg: 'Ready to walk the street! Rule: never rob two houses side-by-side.',
        },
    ];

    for (let i = 0; i < nums.length; i += 1) {
        const skipVal = i > 0 ? dp[i - 1] : 0;
        const robVal = nums[i] + (i > 1 ? dp[i - 2] : 0);
        const pickRob = robVal >= skipVal;
        dp[i] = Math.max(skipVal, robVal);
        choices[i] = pickRob ? 'ROB' : 'SKIP';
        steps.push({
            dp: [...dp],
            choices: [...choices],
            idx: i,
            skipVal,
            robVal,
            line: pickRob ? 5 : 4,
            msg: `House ${i} ($${nums[i]}): Skip ($${skipVal}) vs Rob ($${robVal}) -> ${choices[i]}! Best = $${dp[i]}.`,
        });
    }
    return steps;
}

function buildCoinDpTrace(coins, amount) {
    const dp = Array(amount + 1).fill(Infinity);
    const usedCoin = Array(amount + 1).fill(null);
    dp[0] = 0;
    const steps = [
        {
            dp: [...dp],
            usedCoin: [...usedCoin],
            a: 0,
            c: null,
            improved: false,
            done: false,
            line: 2,
            msg: `dp[0] = 0 coins. All other boxes start at ∞. Target = ${amount}.`,
        },
    ];

    for (let a = 1; a <= amount; a += 1) {
        for (const c of coins) {
            if (c <= a) {
                const cand = 1 + dp[a - c];
                const improved = cand < dp[a];
                if (improved) {
                    dp[a] = cand;
                    usedCoin[a] = c;
                }
                steps.push({
                    dp: [...dp],
                    usedCoin: [...usedCoin],
                    a,
                    c,
                    improved,
                    done: false,
                    line: improved ? 5 : 4,
                    msg: improved
                        ? `NEW BEST! dp[${a}] = 1 + dp[${a - c}] (${dp[a - c]}) = ${cand} using ${c}c!`
                        : `Try ${c}c for ${a}: 1 + dp[${a - c}] = ${cand === Infinity ? '∞' : cand} (not better than ${dp[a] === Infinity ? '∞' : dp[a]}).`,
                });
            }
        }
    }

    // Reconstruct winning coins
    const combo = [];
    let cur = amount;
    while (cur > 0 && usedCoin[cur] !== null) {
        combo.push(usedCoin[cur]);
        cur -= usedCoin[cur];
    }

    steps.push({
        dp: [...dp],
        usedCoin: [...usedCoin],
        a: amount,
        c: null,
        improved: true,
        done: true,
        combo,
        line: 6,
        msg: `DONE! Minimum coins for ${amount} = ${dp[amount]} coins [${combo.join(' + ')}]!`,
    });

    return steps;
}

export default function DsaOneDimDpVisualizer() {
    const [activeTab, setActiveTab] = useState('stairs');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 14.2 ready: Climb stairs, rob non-adjacent houses, and beat the Greedy coin trap!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: Climbing Stairs
    const [stairsN, setStairsN] = useState(5);
    const [stairsStep, setStairsStep] = useState(0);
    const [isPlayingStairs, setIsPlayingStairs] = useState(false);
    const [guessMode, setGuessMode] = useState(false);
    const [userStairs, setUserStairs] = useState(() => {
        const a = Array(6).fill(null);
        a[0] = 1;
        a[1] = 1;
        return a;
    });

    const stairsTrace = useMemo(() => buildStairsTrace(stairsN), [stairsN]);
    const curStairs = stairsTrace[Math.min(stairsStep, stairsTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingStairs || guessMode) return undefined;
        const t = setTimeout(() => {
            if (stairsStep < stairsTrace.length - 1) {
                const next = stairsStep + 1;
                setStairsStep(next);
                appendTrace(stairsTrace[next].msg);
            } else {
                setIsPlayingStairs(false);
            }
        }, 850);
        return () => clearTimeout(t);
    }, [isPlayingStairs, guessMode, stairsStep, stairsTrace]);

    const resetStairs = (n = stairsN) => {
        setIsPlayingStairs(false);
        setStairsStep(0);
        const a = Array(n + 1).fill(null);
        a[0] = 1;
        a[1] = 1;
        setUserStairs(a);
    };

    const handleStairGuess = (idx) => {
        if (!guessMode) return;
        const nextEmpty = userStairs.findIndex((v) => v === null);
        if (idx !== nextEmpty) {
            appendTrace(`Climb in order! Click step ${nextEmpty} next.`);
            return;
        }
        const val = userStairs[idx - 1] + userStairs[idx - 2];
        const nextArr = [...userStairs];
        nextArr[idx] = val;
        setUserStairs(nextArr);
        appendTrace(`Step ${idx}: ${userStairs[idx - 1]} + ${userStairs[idx - 2]} = ${val} ways!`);
    };

    // Tab 2: House Robber
    const [robPreset, setRobPreset] = useState(ROBBER_PRESETS[0]);
    const [robStep, setRobStep] = useState(0);
    const [isPlayingRob, setIsPlayingRob] = useState(false);
    const [robMode, setRobMode] = useState('auto'); // 'auto' | 'play'
    const [userRobIdx, setUserRobIdx] = useState(0);
    const [userRobDp, setUserRobDp] = useState([]);
    const [userRobChoices, setUserRobChoices] = useState([]);
    const [userRobMsg, setUserRobMsg] = useState('Choose Skip or Rob for House 0!');

    const robTrace = useMemo(() => buildRobberTrace(robPreset.nums), [robPreset]);
    const curRob = robTrace[Math.min(robStep, robTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingRob || robMode !== 'auto') return undefined;
        const t = setTimeout(() => {
            if (robStep < robTrace.length - 1) {
                const next = robStep + 1;
                setRobStep(next);
                appendTrace(robTrace[next].msg);
            } else {
                setIsPlayingRob(false);
            }
        }, 950);
        return () => clearTimeout(t);
    }, [isPlayingRob, robMode, robStep, robTrace]);

    const resetRob = (preset = robPreset) => {
        setIsPlayingRob(false);
        setRobStep(0);
        setUserRobIdx(0);
        setUserRobDp(Array(preset.nums.length).fill(null));
        setUserRobChoices(Array(preset.nums.length).fill(null));
        setUserRobMsg('Choose Skip or Rob for House 0!');
    };

    const handleRobChoice = (pick) => {
        if (userRobIdx >= robPreset.nums.length) return;
        const i = userRobIdx;
        const skipVal = i > 0 ? userRobDp[i - 1] : 0;
        const robVal = robPreset.nums[i] + (i > 1 ? userRobDp[i - 2] : 0);
        const best = robVal >= skipVal ? 'ROB' : 'SKIP';
        if (pick !== best) {
            const msg = `Not optimal! Skip = $${skipVal}, Rob = $${robVal}. ${best} gives more money!`;
            setUserRobMsg(msg);
            appendTrace(msg);
            return;
        }
        const nextDp = [...userRobDp];
        const nextCh = [...userRobChoices];
        nextDp[i] = Math.max(skipVal, robVal);
        nextCh[i] = pick;
        setUserRobDp(nextDp);
        setUserRobChoices(nextCh);
        const nextIdx = i + 1;
        setUserRobIdx(nextIdx);
        const msg =
            nextIdx >= robPreset.nums.length
                ? `Street complete! Max Loot = $${nextDp[i]}!`
                : `Nice! ${pick} House ${i} -> Best so far = $${nextDp[i]}. Now House ${nextIdx}!`;
        setUserRobMsg(msg);
        appendTrace(msg);
    };

    // Tab 3: Coin Change
    const [coinPreset, setCoinPreset] = useState(COIN_PRESETS[0]);
    const [coinStep, setCoinStep] = useState(0);
    const [isPlayingCoin, setIsPlayingCoin] = useState(false);

    const coinTrace = useMemo(() => buildCoinDpTrace(coinPreset.coins, coinPreset.amount), [coinPreset]);
    const curCoin = coinTrace[Math.min(coinStep, coinTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingCoin) return undefined;
        const t = setTimeout(() => {
            if (coinStep < coinTrace.length - 1) {
                const next = coinStep + 1;
                setCoinStep(next);
                appendTrace(coinTrace[next].msg);
            } else {
                setIsPlayingCoin(false);
            }
        }, 700);
        return () => clearTimeout(t);
    }, [isPlayingCoin, coinStep, coinTrace]);

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'stairs') {
            return [
                'vector<int> dp(n + 1, 0);',
                'dp[0] = 1; dp[1] = 1; // Base ways',
                'for (int i = 2; i <= n; i++)',
                '    dp[i] = dp[i - 1] + dp[i - 2];',
                'return dp[n];',
            ];
        }
        if (activeTab === 'robber') {
            return [
                'vector<int> dp(n, 0);',
                'for (int i = 0; i < n; i++) {',
                '    int skip = (i > 0) ? dp[i - 1] : 0;',
                '    int rob  = nums[i] + (i > 1 ? dp[i - 2] : 0);',
                '    dp[i] = max(skip, rob);',
                '}',
            ];
        }
        return [
            'vector<int> dp(amount + 1, INT_MAX);',
            'dp[0] = 0;',
            'for (int a = 1; a <= amount; a++)',
            '    for (int c : coins) if (c <= a)',
            '        dp[a] = min(dp[a], 1 + dp[a - c]);',
            'return dp[amount];',
        ];
    })();

    const activeLine =
        activeTab === 'stairs' ? curStairs.line : activeTab === 'robber' ? curRob.line : curCoin.line;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const dispStairs = guessMode ? userStairs : curStairs.dp;
    const dispRobDp = robMode === 'play' ? userRobDp : curRob.dp;
    const dispRobChoices = robMode === 'play' ? userRobChoices : curRob.choices;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 14.2
                    </span>
                    {[
                        { id: 'stairs', label: '1. Climbing Stairs (1 or 2 Steps)', icon: <Footprints className="w-3.5 h-3.5" /> },
                        { id: 'robber', label: '2. House Robber (Skip or Rob!)', icon: <Home className="w-3.5 h-3.5" /> },
                        { id: 'coin', label: '3. Coin Change (Min Coins)', icon: <Coins className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingStairs(false);
                                setIsPlayingRob(false);
                                setIsPlayingCoin(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ one_dim_dp.cpp</span>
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
                            const isAct = lineNum === activeLine;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isAct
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
                    {activeTab === 'stairs' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {[3, 4, 5, 6].map((n) => (
                                        <button
                                            key={n}
                                            type="button"
                                            onClick={() => {
                                                setStairsN(n);
                                                resetStairs(n);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                stairsN === n
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            n = {n}
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setGuessMode((g) => !g);
                                            resetStairs(stairsN);
                                        }}
                                        className="px-2 py-1 rounded-lg text-[11px] font-semibold border border-teal-500/40 bg-teal-50 text-[#134E4A] dark:bg-[#0D181B] dark:text-[#2DD4BF]"
                                    >
                                        {guessMode ? 'Switch: Auto-Step' : 'Playable Guess Mode'}
                                    </button>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    {!guessMode && (
                                        <>
                                            <button
                                                type="button"
                                                onClick={() => setStairsStep((s) => (s >= stairsTrace.length - 1 ? 0 : s + 1))}
                                                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                            >
                                                Step ({stairsStep + 1}/{stairsTrace.length})
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setIsPlayingStairs((p) => !p)}
                                                className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                            >
                                                {isPlayingStairs ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                            </button>
                                        </>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => resetStairs(stairsN)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Ascending SVG Staircase */}
                            <svg viewBox="0 0 360 150" className="w-full max-w-[360px] mx-auto select-none">
                                {dispStairs.map((ways, i) => {
                                    const stepW = Math.floor(320 / dispStairs.length);
                                    const x = 18 + i * stepW;
                                    const h = 20 + i * 17;
                                    const y = 140 - h;
                                    const isCur = !guessMode && curStairs.active === i;
                                    return (
                                        <g key={i} onClick={() => handleStairGuess(i)} className={guessMode ? 'cursor-pointer' : ''}>
                                            <rect
                                                x={x}
                                                y={y}
                                                width={stepW - 4}
                                                height={h}
                                                rx="4"
                                                fill={isCur ? '#047857' : ways !== null ? '#134E4A' : '#1E2E33'}
                                                stroke={isCur ? '#2DD4BF' : '#94A3B8'}
                                                strokeWidth={isCur ? '2.5' : '1'}
                                            />
                                            <text x={x + (stepW - 4) / 2} y={y + 14} textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="bold">
                                                {ways === null ? '?' : ways}
                                            </text>
                                            <text x={x + (stepW - 4) / 2} y="136" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="monospace">
                                                #{i}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {guessMode ? 'Click the next "?" step to add the 2 previous ways!' : curStairs.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'robber' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {ROBBER_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setRobPreset(p);
                                                resetRob(p);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                robPreset.id === p.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = robMode === 'auto' ? 'play' : 'auto';
                                            setRobMode(next);
                                            resetRob(robPreset);
                                        }}
                                        className="px-2 py-1 rounded-lg text-[11px] font-semibold border border-teal-500/40 bg-teal-50 text-[#134E4A] dark:bg-[#0D181B] dark:text-[#2DD4BF]"
                                    >
                                        {robMode === 'auto' ? 'Playable: Choose Skip/Rob!' : 'Switch: Auto-Step'}
                                    </button>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    {robMode === 'auto' ? (
                                        <>
                                            <button
                                                type="button"
                                                onClick={() => setRobStep((s) => (s >= robTrace.length - 1 ? 0 : s + 1))}
                                                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                            >
                                                Step ({robStep + 1}/{robTrace.length})
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setIsPlayingRob((p) => !p)}
                                                className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                            >
                                                {isPlayingRob ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                            </button>
                                        </>
                                    ) : (
                                        <>
                                            <button
                                                type="button"
                                                onClick={() => handleRobChoice('SKIP')}
                                                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-500 text-white"
                                            >
                                                SKIP
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleRobChoice('ROB')}
                                                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#047857] text-white"
                                            >
                                                ROB!
                                            </button>
                                        </>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => resetRob(robPreset)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Houses Row */}
                            <div className="grid grid-cols-5 gap-2 my-3">
                                {robPreset.nums.map((cash, i) => {
                                    const ch = dispRobChoices[i];
                                    const isCur = (robMode === 'auto' && curRob.idx === i) || (robMode === 'play' && userRobIdx === i);
                                    return (
                                        <div
                                            key={i}
                                            className={`rounded-xl border-2 p-2 text-center font-mono transition-all ${
                                                ch === 'ROB'
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : ch === 'SKIP'
                                                    ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300'
                                                    : isCur
                                                    ? 'border-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            <div className="text-[10px] opacity-75">House {i}</div>
                                            <div className="text-base font-bold">${cash}</div>
                                            <div className="text-[10px] font-bold">
                                                {ch || (isCur ? 'Next?' : '-')}
                                            </div>
                                            <div className="text-[10px] opacity-80 mt-0.5">
                                                dp: {dispRobDp[i] === null ? '?' : `$${dispRobDp[i]}`}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {robMode === 'play' ? userRobMsg : curRob.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'coin' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {COIN_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setCoinPreset(p);
                                                setCoinStep(0);
                                                setIsPlayingCoin(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                coinPreset.id === p.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setCoinStep((s) => (s >= coinTrace.length - 1 ? 0 : s + 1))}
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
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingCoin(false);
                                            setCoinStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* dp[0..amount] Table */}
                            <div className="flex flex-wrap gap-1.5 my-3 justify-center">
                                {curCoin.dp.map((val, a) => {
                                    const isCur = curCoin.a === a;
                                    const isBack = curCoin.c !== null && a === curCoin.a - curCoin.c;
                                    return (
                                        <div
                                            key={a}
                                            className={`w-11 rounded-lg border-2 p-1.5 text-center font-mono transition-all ${
                                                isCur && curCoin.improved
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : isBack
                                                    ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300'
                                                    : isCur
                                                    ? 'border-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            <div className="text-[10px] opacity-70">dp[{a}]</div>
                                            <div className="text-sm font-bold">{val === Infinity ? '∞' : val}</div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curCoin.msg}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Pattern</th>
                                    <th className="px-3 py-1.5 font-semibold">State Transition</th>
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
