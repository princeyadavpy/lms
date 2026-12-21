import React, { useEffect, useMemo, useState } from 'react';
import {
    Car,
    Check,
    Copy,
    Footprints,
    Fuel,
    Pause,
    Play,
    RotateCcw,
    Scale,
    Terminal,
    Trophy,
} from 'lucide-react';

const GAS_PRESETS = [
    {
        id: 'valid',
        label: 'Valid Loop (Start #3)',
        gas: [1, 2, 3, 4, 5],
        cost: [3, 4, 5, 1, 2],
    },
    {
        id: 'impossible',
        label: 'Impossible Loop (-1)',
        gas: [2, 3, 4],
        cost: [3, 4, 3],
    },
];

const JUMP_PRESETS = [
    {
        id: 'reach',
        label: 'Reachable [2,3,1,1,4]',
        nums: [2, 3, 1, 1, 4],
    },
    {
        id: 'trap',
        label: 'Zero Trap [3,2,1,0,4]',
        nums: [3, 2, 1, 0, 4],
    },
];

const SHOWDOWNS = [
    {
        id: 'coins',
        label: 'Showdown A: Coin Change ([4,3,1] → 6)',
        greedySteps: ['Grab 4 (rem 2)', 'Grab 1 (rem 1)', 'Grab 1 (rem 0)'],
        greedyResult: '3 coins (4 + 1 + 1) — SUBOPTIMAL!',
        dpSteps: ['Test 4+1+1 = 3 coins', 'Test 3+3 = 2 coins'],
        dpResult: '2 coins (3 + 3) — TRUE BEST!',
    },
    {
        id: 'knapsack01',
        label: 'Showdown B: 0/1 Items (W=50, No Slicing!)',
        greedySteps: ['Pick Gold 30kg/$120 ($4/kg)', '20kg left — 25kg items do NOT fit!'],
        greedyResult: '$120 total (20kg wasted!) — SUBOPTIMAL!',
        dpSteps: ['Skip 30kg/$120', 'Pick Silver 25kg/$95 + Bronze 25kg/$95'],
        dpResult: '$190 total (50/50 kg!) — TRUE BEST!',
    },
];

const QUICK_REF_ROWS = [
    { topic: 'Gas Station', rule: 'If totalGas < totalCost → Impossible (-1), else reset start when tank < 0 (O(n))' },
    { topic: 'Jump Game', rule: 'Track farthest = max(farthest, i + nums[i]) (O(n))' },
    { topic: 'Greedy vs DP', rule: 'Greedy Makes 1 Choice Forward; DP Compares All Subproblems' },
];

function buildGasTrace(preset) {
    const { gas, cost } = preset;
    let total = 0;
    let tank = 0;
    let start = 0;
    const steps = [
        {
            idx: -1,
            tank: 0,
            total: 0,
            start: 0,
            outOfGas: false,
            done: false,
            line: 1,
            msg: `Start at Station #0 with empty tank (0). Check net = gas[i] - cost[i] at each stop.`,
        },
    ];

    for (let i = 0; i < gas.length; i += 1) {
        const net = gas[i] - cost[i];
        total += net;
        tank += net;
        if (tank < 0) {
            const nextStart = i + 1;
            steps.push({
                idx: i,
                tank,
                total,
                start: nextStart,
                outOfGas: true,
                done: false,
                line: 5,
                msg: `Station #${i}: net ${net >= 0 ? `+${net}` : net} -> OUT OF GAS! Reset tank = 0, start -> #${nextStart}.`,
            });
            tank = 0;
            start = nextStart;
        } else {
            steps.push({
                idx: i,
                tank,
                total,
                start,
                outOfGas: false,
                done: false,
                line: 4,
                msg: `Station #${i}: net ${net >= 0 ? `+${net}` : net} -> tank = ${tank} (start = #${start}).`,
            });
        }
    }

    steps.push({
        idx: gas.length - 1,
        tank,
        total,
        start: total >= 0 ? start : -1,
        outOfGas: total < 0,
        done: true,
        line: 7,
        msg:
            total >= 0
                ? `WINNING START: Station #${start}! (Total net = +${total} >= 0)`
                : `IMPOSSIBLE (-1)! Total net = ${total} < 0 — not enough gas in the whole circle!`,
    });

    return steps;
}

function buildJumpTrace(preset) {
    const { nums } = preset;
    let farthest = 0;
    const steps = [
        {
            idx: 0,
            farthest: 0,
            stranded: false,
            reached: false,
            line: 1,
            msg: `Start on tile 0 (max jump ${nums[0]}). Spotlight = [0..0].`,
        },
    ];

    for (let i = 0; i < nums.length; i += 1) {
        if (i > farthest) {
            steps.push({
                idx: i,
                farthest,
                stranded: true,
                reached: false,
                line: 3,
                msg: `STRANDED at tile ${i}! i (${i}) > farthest (${farthest}) — can't cross the 0-gap!`,
            });
            return steps;
        }
        farthest = Math.max(farthest, i + nums[i]);
        const reached = farthest >= nums.length - 1;
        steps.push({
            idx: i,
            farthest: Math.min(farthest, nums.length - 1),
            rawFarthest: farthest,
            stranded: false,
            reached,
            line: reached ? 5 : 4,
            msg: reached
                ? `GOAL REACHED! From tile ${i}, farthest = ${farthest} >= ${nums.length - 1} -> TRUE!`
                : `Tile ${i} (+${nums[i]}): farthest = max(${farthest}) -> Spotlight [0..${farthest}].`,
        });
        if (reached) break;
    }
    return steps;
}

export default function DsaGreedyApplicationsVisualizer() {
    const [activeTab, setActiveTab] = useState('gas');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 13.3 ready: Gas Station reset trick, Jump Game spotlight, and Greedy vs. DP!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: Gas Station
    const [gasPreset, setGasPreset] = useState(GAS_PRESETS[0]);
    const [gasStep, setGasStep] = useState(0);
    const [isPlayingGas, setIsPlayingGas] = useState(false);

    const gasTrace = useMemo(() => buildGasTrace(gasPreset), [gasPreset]);
    const curGas = gasTrace[Math.min(gasStep, gasTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingGas) return undefined;
        const t = setTimeout(() => {
            if (gasStep < gasTrace.length - 1) {
                const next = gasStep + 1;
                setGasStep(next);
                appendTrace(gasTrace[next].msg);
            } else {
                setIsPlayingGas(false);
            }
        }, 900);
        return () => clearTimeout(t);
    }, [isPlayingGas, gasStep, gasTrace]);

    // Tab 2: Jump Game
    const [jumpPreset, setJumpPreset] = useState(JUMP_PRESETS[0]);
    const [jumpStep, setJumpStep] = useState(0);
    const [isPlayingJump, setIsPlayingJump] = useState(false);

    const jumpTrace = useMemo(() => buildJumpTrace(jumpPreset), [jumpPreset]);
    const curJump = jumpTrace[Math.min(jumpStep, jumpTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingJump) return undefined;
        const t = setTimeout(() => {
            if (jumpStep < jumpTrace.length - 1) {
                const next = jumpStep + 1;
                setJumpStep(next);
                appendTrace(jumpTrace[next].msg);
            } else {
                setIsPlayingJump(false);
            }
        }, 900);
        return () => clearTimeout(t);
    }, [isPlayingJump, jumpStep, jumpTrace]);

    // Tab 3: Greedy vs DP Showdown
    const [showdownIdx, setShowdownIdx] = useState(0);
    const [raceRan, setRaceRan] = useState(false);
    const curShowdown = SHOWDOWNS[showdownIdx];

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'gas') {
            return [
                'int total = 0, tank = 0, start = 0;',
                'for (int i = 0; i < gas.size(); i++) {',
                '    int net = gas[i] - cost[i];',
                '    total += net; tank += net;',
                '    if (tank < 0) { start = i + 1; tank = 0; }',
                '}',
                'return total >= 0 ? start : -1;',
            ];
        }
        if (activeTab === 'jump') {
            return [
                'int farthest = 0;',
                'for (int i = 0; i < nums.size(); i++) {',
                '    if (i > farthest) return false; // Stranded!',
                '    farthest = max(farthest, i + nums[i]);',
                '    if (farthest >= nums.size() - 1) return true;',
                '}',
            ];
        }
        return [
            '// Greedy: 1 fast pass, no look-back',
            'int greedyChoice = pickBestLocal(items);',
            '// Dynamic Programming: tests every subproblem',
            'for (int w = 0; w <= W; w++)',
            '    dp[w] = max(dp[w], dp[w - wt] + val);',
            '// Use Greedy if proven; use DP if choices interact!',
        ];
    })();

    const activeLine =
        activeTab === 'gas'
            ? curGas.line
            : activeTab === 'jump'
            ? curJump.line
            : raceRan
            ? 5
            : 2;
    const isErrorLine =
        (activeTab === 'gas' && curGas.outOfGas) ||
        (activeTab === 'jump' && curJump.stranded);

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 13.3
                    </span>
                    {[
                        { id: 'gas', label: '1. Gas Station (Circular Tank)', icon: <Fuel className="w-3.5 h-3.5" /> },
                        { id: 'jump', label: '2. Jump Game (Farthest Reach)', icon: <Footprints className="w-3.5 h-3.5" /> },
                        { id: 'showdown', label: '3. Greedy vs DP (Showdown)', icon: <Scale className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingGas(false);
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
                {/* Left Panel: macOS Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ greedy_applications.cpp</span>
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
                    {activeTab === 'gas' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {GAS_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setGasPreset(p);
                                                setGasStep(0);
                                                setIsPlayingGas(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                gasPreset.id === p.id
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
                                        onClick={() => {
                                            const next = gasStep >= gasTrace.length - 1 ? 0 : gasStep + 1;
                                            setGasStep(next);
                                            appendTrace(gasTrace[next].msg);
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({gasStep + 1}/{gasTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingGas((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingGas ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingGas(false);
                                            setGasStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Circular Track SVG */}
                            <svg viewBox="0 0 340 156" className="w-full max-w-[340px] mx-auto select-none">
                                <circle cx="170" cy="78" r="52" fill="none" stroke="currentColor" strokeOpacity="0.2" strokeWidth="4" strokeDasharray="6 4" />
                                {gasPreset.gas.map((g, i) => {
                                    const angle = (i / gasPreset.gas.length) * Math.PI * 2 - Math.PI / 2;
                                    const x = 170 + Math.cos(angle) * 52;
                                    const y = 78 + Math.sin(angle) * 52;
                                    const net = g - gasPreset.cost[i];
                                    const isCur = curGas.idx === i;
                                    const isStart = curGas.start === i;
                                    return (
                                        <g key={i}>
                                            <circle
                                                cx={x}
                                                cy={y}
                                                r="16"
                                                fill={
                                                    isCur && curGas.outOfGas
                                                        ? '#E11D48'
                                                        : isStart
                                                        ? '#047857'
                                                        : isCur
                                                        ? '#134E4A'
                                                        : '#0D181B'
                                                }
                                                stroke={isCur ? '#2DD4BF' : '#94A3B8'}
                                                strokeWidth="2.5"
                                            />
                                            <text x={x} y={y - 1} textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
                                                #{i}
                                            </text>
                                            <text x={x} y={y + 10} textAnchor="middle" fill={net >= 0 ? '#34D399' : '#FB7185'} fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                                                {net >= 0 ? `+${net}` : net}
                                            </text>
                                        </g>
                                    );
                                })}
                                <text x="170" y="75" textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="bold" fill="currentColor">
                                    Tank: {curGas.tank}
                                </text>
                                <text x="170" y="89" textAnchor="middle" fontSize="9" fontFamily="monospace" fill="currentColor" opacity="0.75">
                                    Start: {curGas.start === -1 ? '-1' : `#${curGas.start}`}
                                </text>
                            </svg>

                            {/* Fuel Gauge Bar */}
                            <div className="mt-1 mb-2">
                                <div className="flex justify-between text-[11px] font-mono mb-1">
                                    <span className="inline-flex items-center gap-1"><Car className="w-3.5 h-3.5" /> Current Tank: {curGas.tank}</span>
                                    <span>Total Net: {curGas.total >= 0 ? `+${curGas.total}` : curGas.total}</span>
                                </div>
                                <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-[#0D181B] overflow-hidden">
                                    <div
                                        className={`h-full transition-all ${curGas.tank < 0 ? 'bg-rose-500' : 'bg-[#047857] dark:bg-[#2DD4BF]'}`}
                                        style={{ width: `${Math.max(8, Math.min(100, (Math.max(0, curGas.tank) / 6) * 100))}%` }}
                                    />
                                </div>
                            </div>

                            <div
                                className={`rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curGas.outOfGas
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {curGas.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'jump' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {JUMP_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setJumpPreset(p);
                                                setJumpStep(0);
                                                setIsPlayingJump(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                jumpPreset.id === p.id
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
                                        onClick={() => {
                                            const next = jumpStep >= jumpTrace.length - 1 ? 0 : jumpStep + 1;
                                            setJumpStep(next);
                                            appendTrace(jumpTrace[next].msg);
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({jumpStep + 1}/{jumpTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingJump((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingJump ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingJump(false);
                                            setJumpStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Stone Tiles & Reach Spotlight */}
                            <div className="my-3">
                                <div className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8] mb-2">
                                    Reach Spotlight: [0 .. {curJump.farthest}] (Goal: Tile {jumpPreset.nums.length - 1})
                                </div>
                                <div className="grid grid-cols-5 gap-2">
                                    {jumpPreset.nums.map((val, i) => {
                                        const inSpotlight = i <= curJump.farthest;
                                        const isCur = curJump.idx === i;
                                        const isGoal = i === jumpPreset.nums.length - 1;
                                        return (
                                            <div
                                                key={i}
                                                className={`rounded-xl border-2 p-2.5 text-center font-mono transition-all ${
                                                    isCur && curJump.stranded
                                                        ? 'border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200'
                                                        : inSpotlight
                                                        ? 'border-[#2DD4BF] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                        : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-100 dark:bg-[#0D181B] opacity-55'
                                                }`}
                                            >
                                                <div className="text-[10px] opacity-75">
                                                    Tile {i} {isGoal ? '🏁' : ''}
                                                </div>
                                                <div className="text-lg font-bold">{val}</div>
                                                <div className="text-[10px]">
                                                    {isCur ? '🐸 Here' : inSpotlight ? 'Lit' : 'Dark'}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            <div
                                className={`rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curJump.stranded
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {curJump.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'showdown' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3 space-y-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {SHOWDOWNS.map((s, idx) => (
                                        <button
                                            key={s.id}
                                            type="button"
                                            onClick={() => {
                                                setShowdownIdx(idx);
                                                setRaceRan(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                showdownIdx === idx
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {s.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setRaceRan(true);
                                            appendTrace(`${curShowdown.label}: ${curShowdown.dpResult}`);
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Run Race ▶
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setRaceRan(false)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div className="rounded-lg border border-rose-300 dark:border-rose-500/40 bg-rose-50/60 dark:bg-rose-500/10 p-2.5 text-xs font-mono">
                                    <div className="font-bold text-rose-800 dark:text-rose-300 mb-1">Greedy Lane</div>
                                    <ul className="space-y-1 text-[11px]">
                                        {curShowdown.greedySteps.map((st, i) => (
                                            <li key={i}>• {st}</li>
                                        ))}
                                    </ul>
                                    {raceRan && (
                                        <div className="mt-2 px-2 py-1 rounded bg-rose-600 text-white font-bold text-[11px]">
                                            {curShowdown.greedyResult}
                                        </div>
                                    )}
                                </div>

                                <div className="rounded-lg border border-[#047857]/40 bg-[#ECFDF5]/80 dark:bg-[#134E4A]/40 p-2.5 text-xs font-mono">
                                    <div className="font-bold text-[#047857] dark:text-[#2DD4BF] mb-1 flex items-center gap-1">
                                        <Trophy className="w-3.5 h-3.5" /> DP Lane
                                    </div>
                                    <ul className="space-y-1 text-[11px]">
                                        {curShowdown.dpSteps.map((st, i) => (
                                            <li key={i}>• {st}</li>
                                        ))}
                                    </ul>
                                    {raceRan && (
                                        <div className="mt-2 px-2 py-1 rounded bg-[#047857] text-white dark:bg-[#2DD4BF] dark:text-[#091315] font-bold text-[11px]">
                                            {curShowdown.dpResult}
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Decision Cheat Table */}
                            <div className="grid grid-cols-2 gap-2 text-[11px] font-mono">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] p-2 bg-slate-50 dark:bg-[#0D181B]">
                                    <div className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">Greedy</div>
                                    <div>Speed: O(n) / O(n log n)</div>
                                    <div>Memory: O(1)</div>
                                    <div>Looks Ahead?: No</div>
                                    <div>Use When: Local best = Global best</div>
                                </div>
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] p-2 bg-slate-50 dark:bg-[#0D181B]">
                                    <div className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">Dynamic Programming</div>
                                    <div>Speed: O(n·W) or O(n²)</div>
                                    <div>Memory: DP Table</div>
                                    <div>Looks Ahead?: Yes</div>
                                    <div>Use When: Choices overlap / interact</div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Application</th>
                                    <th className="px-3 py-1.5 font-semibold">Core Rule &amp; Complexity</th>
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
