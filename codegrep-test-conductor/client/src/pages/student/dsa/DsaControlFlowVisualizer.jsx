import React, { useEffect, useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    GitFork,
    Pause,
    Play,
    Repeat,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const SCORE_PRESETS = [95, 78, 52, 30];

const SWITCH_ITEMS = [
    { key: 1, label: '1: Tea', out: 'Dispensing Hot Tea 🍵' },
    { key: 2, label: '2: Coffee', out: 'Dispensing Coffee ☕' },
    { key: 3, label: '3: Juice', out: 'Dispensing Mango Juice 🥭' },
    { key: 9, label: '9: Invalid', out: 'default: Invalid Selection ❌' },
];

const QUICK_REF_ROWS = [
    { item: 'if / else if / else', detail: 'Decision fork — runs ONLY the first true branch' },
    { item: 'switch / case', detail: 'Menu picker — jumps directly to matching case (needs break;)' },
    { item: 'for Loop', detail: 'Best when you know the exact number of repetitions' },
    { item: 'while Loop', detail: 'Runs while condition is true (must update counter!)' },
    { item: 'break / continue', detail: 'break exits loop immediately; continue skips current lap only' },
];

export default function DsaControlFlowVisualizer() {
    const [activeTab, setActiveTab] = useState('decision'); // 'decision' | 'loop' | 'jump'
    const [copied, setCopied] = useState(false);

    // Tab 1: Decision Track
    const [score, setScore] = useState(95);
    const [orderBug, setOrderBug] = useState(false);
    const [decisionAnimIdx, setDecisionAnimIdx] = useState(0); // 0..3

    // Tab 2: Loop Machine
    const [loopType, setLoopType] = useState('for'); // 'for' | 'while'
    const [targetLaps, setTargetLaps] = useState(4);
    const [lapCounter, setLapCounter] = useState(1);
    const [loopOutputs, setLoopOutputs] = useState([]);
    const [isPlayingLoop, setIsPlayingLoop] = useState(false);
    const [infiniteBug, setInfiniteBug] = useState(false);
    const [infinitePulses, setInfinitePulses] = useState(0);

    // Tab 3: Jump Gates & Switch
    const [jumpMode, setJumpMode] = useState('continue'); // 'normal' | 'continue' | 'break'
    const [jumpLap, setJumpLap] = useState(0); // 0..5
    const [isPlayingJump, setIsPlayingJump] = useState(false);
    const [switchChoice, setSwitchChoice] = useState(SWITCH_ITEMS[1]);

    const [traceLogs, setTraceLogs] = useState([
        'Control Flow ready! Test decisions, loops, break/continue, and switch.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const branches = orderBug
        ? [
              { cond: 'if (score >= 50)', check: score >= 50, out: 'Grade C (Bug!)' },
              { cond: 'else if (score >= 90)', check: score >= 90, out: 'Grade A' },
              { cond: 'else if (score >= 70)', check: score >= 70, out: 'Grade B' },
              { cond: 'else', check: true, out: 'Try Again' },
          ]
        : [
              { cond: 'if (score >= 90)', check: score >= 90, out: 'Grade A' },
              { cond: 'else if (score >= 70)', check: score >= 70, out: 'Grade B' },
              { cond: 'else if (score >= 50)', check: score >= 50, out: 'Grade C' },
              { cond: 'else', check: true, out: 'Try Again' },
          ];

    const matchedBranchIdx = branches.findIndex((b) => b.check);

    // Tab 2 Auto-Play
    useEffect(() => {
        if (!isPlayingLoop || activeTab !== 'loop') return undefined;
        const timer = setTimeout(() => {
            if (infiniteBug) {
                if (infinitePulses >= 5) {
                    setIsPlayingLoop(false);
                    appendTrace('Stopped safely after 5 pulses! Without i++, while loop runs forever!');
                    return;
                }
                setInfinitePulses((p) => p + 1);
                setLoopOutputs((prev) => [...prev.slice(-5), '1 (stuck!)']);
                return;
            }
            if (lapCounter <= targetLaps) {
                setLoopOutputs((prev) => [...prev, String(lapCounter)]);
                appendTrace(`Lap ${lapCounter}: condition (${lapCounter} <= ${targetLaps}) is true -> printed ${lapCounter}`);
                setLapCounter((c) => c + 1);
            } else {
                setIsPlayingLoop(false);
                appendTrace(`Loop finished! (${lapCounter} <= ${targetLaps}) is false.`);
            }
        }, 550);
        return () => clearTimeout(timer);
    }, [isPlayingLoop, activeTab, lapCounter, targetLaps, infiniteBug, infinitePulses]);

    // Tab 3 Auto-Play
    useEffect(() => {
        if (!isPlayingJump || activeTab !== 'jump') return undefined;
        const timer = setTimeout(() => {
            if (jumpLap >= 5) {
                setIsPlayingJump(false);
                return;
            }
            const next = jumpLap + 1;
            setJumpLap(next);
            if (jumpMode === 'break' && next === 3) {
                setIsPlayingJump(false);
                appendTrace('i == 3 -> HIT break;! Emergency exit out of loop.');
                return;
            }
            if (jumpMode === 'continue' && next === 3) {
                appendTrace('i == 3 -> HIT continue;! Skipped printing 3, continuing to 4.');
                return;
            }
            appendTrace(`i = ${next} -> printed ${next}`);
        }, 550);
        return () => clearTimeout(timer);
    }, [isPlayingJump, activeTab, jumpLap, jumpMode]);

    const stepLoopOnce = () => {
        if (infiniteBug) {
            if (infinitePulses >= 5) {
                appendTrace('Safety cap reached (5 pulses). Add i++ to fix infinite loop!');
                return;
            }
            setInfinitePulses((p) => p + 1);
            setLoopOutputs((prev) => [...prev.slice(-5), '1 (stuck!)']);
            return;
        }
        if (lapCounter <= targetLaps) {
            setLoopOutputs((prev) => [...prev, String(lapCounter)]);
            appendTrace(`Lap ${lapCounter}: printed ${lapCounter}`);
            setLapCounter((c) => c + 1);
        } else {
            appendTrace(`Loop ended (${lapCounter} > ${targetLaps}). Click Reset to replay.`);
        }
    };

    const resetLoop = () => {
        setIsPlayingLoop(false);
        setLapCounter(1);
        setLoopOutputs([]);
        setInfinitePulses(0);
    };

    const codeLines = (() => {
        if (activeTab === 'decision') {
            return [
                `int score = ${score};`,
                ...branches.map((b) => `${b.cond} cout << "${b.out}";`),
            ];
        }
        if (activeTab === 'loop') {
            if (loopType === 'for') {
                return [
                    `for (int i = 1; i <= ${targetLaps}; i++) {`,
                    '    cout << i << " ";',
                    '}',
                ];
            }
            return [
                'int i = 1;',
                `while (i <= ${targetLaps}) {`,
                '    cout << i << " ";',
                infiniteBug ? '    // BUG: Forgot i++; -> Infinite Loop!' : '    i++;',
                '}',
            ];
        }
        return [
            'for (int i = 1; i <= 5; i++) {',
            jumpMode === 'continue'
                ? '    if (i == 3) continue; // Skip lap 3'
                : jumpMode === 'break'
                ? '    if (i == 3) break;    // Exit loop!'
                : '    // Normal execution',
            '    cout << i << " ";',
            '}',
            `switch (${switchChoice.key}) { /* -> ${switchChoice.out} */ }`,
        ];
    })();

    const activeLine = (() => {
        if (activeTab === 'decision') return decisionAnimIdx + 2;
        if (activeTab === 'loop') {
            if (infiniteBug) return 4;
            return loopType === 'for' ? 2 : 3;
        }
        if ((jumpMode === 'break' || jumpMode === 'continue') && jumpLap === 3) return 2;
        return 3;
    })();

    const isErrorLine =
        (activeTab === 'decision' && orderBug && matchedBranchIdx === 0 && score >= 90) ||
        (activeTab === 'loop' && infiniteBug) ||
        (activeTab === 'jump' && jumpMode === 'break' && jumpLap === 3);

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const jumpOutputTokens = [1, 2, 3, 4, 5].filter((n) => {
        if (n > jumpLap) return false;
        if (jumpMode === 'continue' && n === 3) return false;
        if (jumpMode === 'break' && n >= 3) return false;
        return true;
    });

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 1.3
                    </span>
                    {[
                        { id: 'decision', label: '1. Decision Track (if / else if / else)', icon: <GitFork className="w-3.5 h-3.5" /> },
                        { id: 'loop', label: '2. Loop Machine (for / while)', icon: <Repeat className="w-3.5 h-3.5" /> },
                        { id: 'jump', label: '3. Jump Gates: break, continue & switch', icon: <SkipForward className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingLoop(false);
                                setIsPlayingJump(false);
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
                {/* Left Panel: macOS C++ Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ control_flow.cpp</span>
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

                {/* Right Panel */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'decision' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="text-xs font-mono font-bold">score = {score}</span>
                                    {SCORE_PRESETS.map((val) => (
                                        <button
                                            key={val}
                                            type="button"
                                            onClick={() => {
                                                setScore(val);
                                                setDecisionAnimIdx(0);
                                                appendTrace(`Set score = ${val}. Click Run Track to trace!`);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-xs font-mono font-semibold border ${
                                                score === val
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {val}
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setDecisionAnimIdx(matchedBranchIdx);
                                            appendTrace(`score=${score} -> Entered "${branches[matchedBranchIdx].out}"`);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Run Track
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !orderBug;
                                        setOrderBug(next);
                                        setDecisionAnimIdx(0);
                                        appendTrace(
                                            next
                                                ? 'Ordering Bug ON! score >= 50 moved above >= 90.'
                                                : 'Restored proper descending order.'
                                        );
                                    }}
                                    className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                                        orderBug
                                            ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-500/15 dark:text-rose-300'
                                            : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    <AlertTriangle className="w-3 h-3" /> {orderBug ? 'Fix Order ✅' : 'Ordering Bug 🐛'}
                                </button>
                            </div>

                            <div className="space-y-1.5 text-xs font-mono">
                                {branches.map((b, idx) => {
                                    const isMatch = idx === matchedBranchIdx;
                                    const isSkipped = idx > matchedBranchIdx;
                                    return (
                                        <div
                                            key={b.cond}
                                            className={`flex items-center justify-between rounded-lg border px-3 py-2 ${
                                                isMatch
                                                    ? orderBug && idx === 0 && score >= 90
                                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B] opacity-55'
                                            }`}
                                        >
                                            <span>{b.cond}</span>
                                            <span className="font-bold">
                                                {isMatch
                                                    ? `TRUE — ENTERED (${b.out})`
                                                    : isSkipped
                                                    ? 'SKIPPED'
                                                    : 'FALSE'}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {activeTab === 'loop' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {['for', 'while'].map((t) => (
                                        <button
                                            key={t}
                                            type="button"
                                            onClick={() => {
                                                setLoopType(t);
                                                setInfiniteBug(false);
                                                resetLoop();
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border ${
                                                loopType === t
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                    <label className="text-xs font-mono flex items-center gap-1 ml-1">
                                        N={targetLaps}
                                        <input
                                            type="range"
                                            min="1"
                                            max="6"
                                            value={targetLaps}
                                            onChange={(e) => {
                                                setTargetLaps(Number(e.target.value));
                                                resetLoop();
                                            }}
                                            className="w-16"
                                        />
                                    </label>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={stepLoopOnce}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingLoop((p) => !p)}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingLoop ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                                        {isPlayingLoop ? 'Pause' : 'Play'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={resetLoop}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                    {loopType === 'while' && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const next = !infiniteBug;
                                                resetLoop();
                                                setInfiniteBug(next);
                                                if (next) setIsPlayingLoop(true);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                infiniteBug
                                                    ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-500/15 dark:text-rose-300'
                                                    : 'bg-rose-50/60 text-rose-700 border-rose-200 dark:bg-rose-500/10 dark:text-rose-300'
                                            }`}
                                        >
                                            {infiniteBug ? 'Fix i++' : 'Infinite Bug'}
                                        </button>
                                    )}
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono mb-2">
                                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-[#0D181B]">
                                    Counter i = <strong>{infiniteBug ? 1 : lapCounter}</strong>
                                </span>
                                <span
                                    className={`px-2.5 py-1 rounded font-bold ${
                                        infiniteBug || lapCounter <= targetLaps
                                            ? 'bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                            : 'bg-slate-100 text-slate-500 dark:bg-[#0D181B]'
                                    }`}
                                >
                                    Check ({infiniteBug ? 1 : lapCounter} &lt;= {targetLaps}) →{' '}
                                    {infiniteBug || lapCounter <= targetLaps ? 'true' : 'false'}
                                </span>
                            </div>

                            <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2.5 text-xs font-mono">
                                Output Tokens:{' '}
                                {loopOutputs.length > 0 ? loopOutputs.join('  ') : 'Click Step or Play to run laps!'}
                            </div>

                            {infiniteBug && infinitePulses >= 5 && (
                                <div className="mt-2 rounded-lg border border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300 p-2 text-xs font-mono">
                                    🛑 Stopped safely! Without updating <code>i++</code>, a <code>while</code> loop runs forever!
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'jump' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3 space-y-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {[
                                        { id: 'normal', label: 'Normal' },
                                        { id: 'continue', label: 'continue at i==3' },
                                        { id: 'break', label: 'break at i==3' },
                                    ].map((m) => (
                                        <button
                                            key={m.id}
                                            type="button"
                                            onClick={() => {
                                                setJumpMode(m.id);
                                                setJumpLap(0);
                                                setIsPlayingJump(false);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border ${
                                                jumpMode === m.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {m.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (jumpLap >= 5 || (jumpMode === 'break' && jumpLap >= 3)) setJumpLap(0);
                                            setIsPlayingJump(true);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Play
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingJump(false);
                                            setJumpLap(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-5 gap-1.5 text-center text-xs font-mono">
                                {[1, 2, 3, 4, 5].map((n) => {
                                    const visited = n <= jumpLap;
                                    const skipped = visited && jumpMode === 'continue' && n === 3;
                                    const stopped = visited && jumpMode === 'break' && n >= 3;
                                    return (
                                        <div
                                            key={n}
                                            className={`rounded-lg border p-2 font-bold ${
                                                stopped
                                                    ? 'border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300'
                                                    : skipped
                                                    ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300'
                                                    : visited
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B] opacity-55'
                                            }`}
                                        >
                                            i={n}
                                            <div className="text-[10px]">
                                                {stopped && n === 3 ? 'BREAK' : skipped ? 'SKIP' : visited ? 'PRINT' : '—'}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
                                Printed: {jumpOutputTokens.length > 0 ? jumpOutputTokens.join(' ') : 'Click Play ▶'}
                            </div>

                            <div className="pt-2 border-t border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="text-xs font-semibold mb-1.5">Quick switch Menu Picker:</div>
                                <div className="flex flex-wrap gap-1.5 mb-1.5">
                                    {SWITCH_ITEMS.map((item) => (
                                        <button
                                            key={item.key}
                                            type="button"
                                            onClick={() => {
                                                setSwitchChoice(item);
                                                appendTrace(`switch(${item.key}) -> ${item.out}`);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border ${
                                                switchChoice.key === item.key
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-50 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {item.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono">
                                    {switchChoice.out}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Control Flow</th>
                                    <th className="px-3 py-1.5 font-semibold">Purpose</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.item}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.item}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.detail}</td>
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
