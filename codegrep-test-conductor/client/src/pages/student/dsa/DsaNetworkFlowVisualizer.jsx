import React, { useEffect, useMemo, useState } from 'react';
import {
    Check,
    Copy,
    Droplets,
    Pause,
    Play,
    RotateCcw,
    Scissors,
    Terminal,
    Undo2,
} from 'lucide-react';

const QUICK_REF_ROWS = [
    {
        topic: 'Max Flow',
        rule: 'Push water from Source (S) to Sink (T) along augmenting paths',
    },
    {
        topic: 'Bottleneck',
        rule: 'Each path can only push min(remaining capacity) on its edges',
    },
    {
        topic: 'Residual Graph',
        rule: 'Add reverse edge (+flow) so the algorithm can "undo" a bad choice!',
    },
    {
        topic: 'Max-Flow Min-Cut Theorem',
        rule: 'Max Water Pushed == Smallest Total Cut Separating S from T',
    },
];

const EDMONDS_KARP_CODE = [
    'int maxFlow(int S, int T) {',
    '    int totalFlow = 0;',
    '    while (bfsAugmentingPath(S, T, parent)) { // find S -> T path',
    '        int bottleneck = findMinRemaining(parent);',
    '        pushWaterAlongPath(parent, bottleneck); // +flow / -undo',
    '        totalFlow += bottleneck;',
    '    }',
    '    return totalFlow; // Equals Min-Cut capacity!',
    '}',
];

const RESIDUAL_CODE = [
    '// Forward pipe has spare capacity: cap - flow',
    '// Reverse UNDO pipe has capacity: +flow',
    'void pushFlow(Edge& e, int f) {',
    '    e.flow += f;          // fill forward pipe',
    '    e.reverse.flow -= f;  // add +f to UNDO pipe!',
    '}',
    '// Pushing across UNDO pipe cancels the greedy mistake!',
];

const MIN_CUT_CODE = [
    '// After Max Flow finishes, run BFS from S on residual graph:',
    'bfsResidual(S, reachable);',
    'int minCutCap = 0;',
    'for (Edge e : allEdges) {',
    '    if (reachable[e.u] && !reachable[e.v]) // S-side -> T-side',
    '        minCutCap += e.capacity;           // saturated cut edge!',
    '} // minCutCap == totalFlow!',
];

const CLASSIC_NODES = [
    { id: 'S', x: 52, y: 105 },
    { id: 'A', x: 170, y: 46 },
    { id: 'B', x: 170, y: 164 },
    { id: 'C', x: 315, y: 46 },
    { id: 'D', x: 315, y: 164 },
    { id: 'T', x: 435, y: 105 },
];

const CLASSIC_EDGES = [
    { id: 'SA', u: 'S', v: 'A', cap: 16 },
    { id: 'SB', u: 'S', v: 'B', cap: 13 },
    { id: 'AC', u: 'A', v: 'C', cap: 12 },
    { id: 'BD', u: 'B', v: 'D', cap: 14 },
    { id: 'DC', u: 'D', v: 'C', cap: 7 },
    { id: 'CT', u: 'C', v: 'T', cap: 20 },
    { id: 'DT', u: 'D', v: 'T', cap: 4 },
];

const DIAMOND_NODES = [
    { id: 'S', x: 60, y: 105 },
    { id: 'A', x: 185, y: 48 },
    { id: 'B', x: 185, y: 162 },
    { id: 'C', x: 315, y: 48 },
    { id: 'D', x: 315, y: 162 },
    { id: 'T', x: 430, y: 105 },
];

const DIAMOND_EDGES = [
    { id: 'SA', u: 'S', v: 'A', cap: 10 },
    { id: 'SB', u: 'S', v: 'B', cap: 8 },
    { id: 'AC', u: 'A', v: 'C', cap: 7 },
    { id: 'BD', u: 'B', v: 'D', cap: 8 },
    { id: 'CT', u: 'C', v: 'T', cap: 10 },
    { id: 'DT', u: 'D', v: 'T', cap: 10 },
];

const RES_NODES = [
    { id: 'S', x: 65, y: 105 },
    { id: 'A', x: 225, y: 42 },
    { id: 'B', x: 225, y: 168 },
    { id: 'T', x: 395, y: 105 },
];

const MIN_CUT_EDGE_IDS = ['AC', 'DC', 'DT'];

export default function DsaNetworkFlowVisualizer() {
    const [mode, setMode] = useState('pipes'); // 'pipes' | 'residual' | 'mincut'
    const [copied, setCopied] = useState(false);

    // Tab 1 state
    const [preset, setPreset] = useState('classic'); // 'classic' | 'diamond'
    const [playablePipes, setPlayablePipes] = useState(false);
    const [manualFlows, setManualFlows] = useState({});
    const [selectedPathEdges, setSelectedPathEdges] = useState([]);

    // Tab 2 state
    const [showResidual, setShowResidual] = useState(true);
    const [resScenario, setResScenario] = useState('undo'); // 'greedy' | 'undo'

    // Tab 3 state
    const [cutRevealed, setCutRevealed] = useState(false);
    const [guessedCuts, setGuessedCuts] = useState([]);

    const [stepIdx, setStepIdx] = useState(0);
    const [playing, setPlaying] = useState(false);

    const pipesTrace = useMemo(() => {
        if (preset === 'diamond') {
            return [
                {
                    flows: {},
                    activeEdges: [],
                    total: 0,
                    opt: 15,
                    line: 2,
                    msg: 'Diamond Bottleneck ready (OPT = 15). All pipes start at 0 flow.',
                },
                {
                    flows: { SA: 7, AC: 7, CT: 7 },
                    activeEdges: ['SA', 'AC', 'CT'],
                    total: 7,
                    opt: 15,
                    line: 5,
                    msg: 'Path S → A → C → T: bottleneck = min(10, 7, 10) = 7! Pushed 7 (Total = 7).',
                },
                {
                    flows: { SA: 7, AC: 7, CT: 7, SB: 8, BD: 8, DT: 8 },
                    activeEdges: ['SB', 'BD', 'DT'],
                    total: 15,
                    opt: 15,
                    line: 8,
                    msg: 'Path S → B → D → T: bottleneck = min(8, 8, 10) = 8! Total Max Flow = 15 ✓!',
                },
            ];
        }
        return [
            {
                flows: {},
                activeEdges: [],
                total: 0,
                opt: 23,
                line: 2,
                msg: 'Classic 6-Node Network ready (OPT = 23). Find S → T paths with spare capacity.',
            },
            {
                flows: { SA: 12, AC: 12, CT: 12 },
                activeEdges: ['SA', 'AC', 'CT'],
                total: 12,
                opt: 23,
                line: 5,
                msg: 'Path 1 (S → A → C → T): bottleneck = min(16, 12, 20) = 12! Pushed 12 (Total = 12).',
            },
            {
                flows: { SA: 12, AC: 12, CT: 12, SB: 4, BD: 4, DT: 4 },
                activeEdges: ['SB', 'BD', 'DT'],
                total: 16,
                opt: 23,
                line: 5,
                msg: 'Path 2 (S → B → D → T): bottleneck = min(13, 14, 4) = 4! Pushed 4 (Total = 16).',
            },
            {
                flows: { SA: 12, AC: 12, CT: 19, SB: 11, BD: 11, DT: 4, DC: 7 },
                activeEdges: ['SB', 'BD', 'DC', 'CT'],
                total: 23,
                opt: 23,
                line: 8,
                msg: 'Path 3 (S → B → D → C → T): bottleneck = min(9, 10, 7, 8) = 7! Max Flow = 23 ✓!',
            },
        ];
    }, [preset]);

    const residualTrace = useMemo(() => {
        if (resScenario === 'greedy') {
            return [
                {
                    sa: 0,
                    sb: 0,
                    ab: 0,
                    baUndo: 0,
                    at: 0,
                    bt: 0,
                    flow: 0,
                    pulseUndo: false,
                    line: 3,
                    msg: 'Start 4-node diamond: every pipe has capacity 1. Naive greedy picks the middle bridge A → B!',
                },
                {
                    sa: 1,
                    sb: 0,
                    ab: 1,
                    baUndo: 1,
                    at: 0,
                    bt: 1,
                    flow: 1,
                    pulseUndo: false,
                    line: 4,
                    msg: 'Greedy pushed 1 along S → A → B → T! S→A and B→T are now FULL — trapped at Max Flow = 1!',
                },
            ];
        }
        return [
            {
                sa: 0,
                sb: 0,
                ab: 0,
                baUndo: 0,
                at: 0,
                bt: 0,
                flow: 0,
                pulseUndo: false,
                line: 3,
                msg: 'Start with empty pipes (each cap = 1). Step 1 sends 1 unit across S → A → B → T.',
            },
            {
                sa: 1,
                sb: 0,
                ab: 1,
                baUndo: 1,
                at: 0,
                bt: 1,
                flow: 1,
                pulseUndo: false,
                line: 5,
                msg: 'Pushing A → B created a dashed UNDO pipe B → A (cap 1)! Now S → B → (UNDO A) → T is open!',
            },
            {
                sa: 1,
                sb: 1,
                ab: 0,
                baUndo: 0,
                at: 1,
                bt: 1,
                flow: 2,
                pulseUndo: true,
                line: 7,
                msg: 'Used UNDO pipe B → A! Cancelled A → B and routed S→A→T + S→B→T cleanly → Max Flow = 2 ✓!',
            },
        ];
    }, [resScenario]);

    const minCutTrace = useMemo(
        () => [
            {
                reachable: ['S'],
                showCut: false,
                line: 2,
                msg: 'Network is full (Max Flow = 23). Start BFS from S along pipes with spare capacity.',
            },
            {
                reachable: ['S', 'A', 'B', 'D'],
                showCut: true,
                line: 6,
                msg: 'Reachable Side S = {S, A, B, D}; Unreachable Side T = {C, T}. Cut edges AC(12) + DC(7) + DT(4) = 23 ✓!',
            },
        ],
        [],
    );

    const activeTrace = mode === 'pipes' ? pipesTrace : mode === 'residual' ? residualTrace : minCutTrace;
    const clampedStepIdx = Math.min(stepIdx, activeTrace.length - 1);
    const currentStep = activeTrace[clampedStepIdx];
    const isAutoPlaying = playing && clampedStepIdx < activeTrace.length - 1;

    useEffect(() => {
        if (!isAutoPlaying) return undefined;
        const timer = setTimeout(() => {
            setStepIdx((prev) => {
                const next = Math.min(prev + 1, activeTrace.length - 1);
                if (next >= activeTrace.length - 1) setPlaying(false);
                return next;
            });
        }, 950);
        return () => clearTimeout(timer);
    }, [isAutoPlaying, clampedStepIdx, activeTrace.length]);

    const resetPlayback = (target = 0) => {
        setPlaying(false);
        setStepIdx(target);
    };

    const codeLines = mode === 'pipes' ? EDMONDS_KARP_CODE : mode === 'residual' ? RESIDUAL_CODE : MIN_CUT_CODE;

    const handleCopy = () => {
        navigator.clipboard.writeText(codeLines.join('\n'));
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    const activeNodes = preset === 'diamond' ? DIAMOND_NODES : CLASSIC_NODES;
    const activeEdges = preset === 'diamond' ? DIAMOND_EDGES : CLASSIC_EDGES;
    const activeFlows = playablePipes ? manualFlows : currentStep?.flows || {};
    const manualTotal =
        (manualFlows.CT || 0) + (manualFlows.DT || 0);

    const pushSelectedManualPath = () => {
        if (selectedPathEdges.length === 0) return;
        const edgesById = Object.fromEntries(activeEdges.map((e) => [e.id, e]));
        const chain = selectedPathEdges.map((id) => edgesById[id]).filter(Boolean);
        if (chain[0]?.u !== 'S' || chain[chain.length - 1]?.v !== 'T') return;
        for (let i = 0; i < chain.length - 1; i++) {
            if (chain[i].v !== chain[i + 1].u) return;
        }
        const bottleneck = Math.min(
            ...chain.map((e) => e.cap - (manualFlows[e.id] || 0)),
        );
        if (bottleneck <= 0) return;
        setManualFlows((prev) => {
            const next = { ...prev };
            chain.forEach((e) => {
                next[e.id] = (next[e.id] || 0) + bottleneck;
            });
            return next;
        });
        setSelectedPathEdges([]);
    };

    const cutSumGuessed = guessedCuts.reduce((acc, id) => {
        const edge = CLASSIC_EDGES.find((e) => e.id === id);
        return acc + (edge ? edge.cap : 0);
    }, 0);

    return (
        <div className="space-y-4 text-slate-800 dark:text-slate-100">
            {/* Slim Single-Row Mode Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-2.5 shadow-sm dark:border-[#1E2E33] dark:bg-[#111E22]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-slate-600 dark:bg-[#0D181B] dark:text-[#2DD4BF]">
                        MODULE 17.5
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setMode('pipes');
                            resetPlayback(0);
                        }}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                            mode === 'pipes'
                                ? 'bg-[#134E4A] text-white shadow-sm dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:hover:bg-[#17282E]'
                        }`}
                    >
                        <Droplets className="h-3.5 w-3.5" />
                        1. Water Pipes (Max Flow)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setMode('residual');
                            resetPlayback(0);
                        }}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                            mode === 'residual'
                                ? 'bg-[#134E4A] text-white shadow-sm dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:hover:bg-[#17282E]'
                        }`}
                    >
                        <Undo2 className="h-3.5 w-3.5" />
                        2. Residual Graph (Undo Pipe)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setMode('mincut');
                            resetPlayback(0);
                        }}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                            mode === 'mincut'
                                ? 'bg-[#134E4A] text-white shadow-sm dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:hover:bg-[#17282E]'
                        }`}
                    >
                        <Scissors className="h-3.5 w-3.5" />
                        3. Min-Cut Theorem (Bottleneck)
                    </button>
                </div>
            </div>

            {/* Split Workspace */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                {/* Left Panel: macOS Reference Code Window */}
                <div className="flex flex-col overflow-hidden rounded-2xl border border-[#1E2E33] bg-[#0D181B] shadow-sm lg:col-span-5">
                    <div className="flex items-center justify-between border-b border-[#1E2E33] bg-[#091215] px-4 py-2.5">
                        <div className="flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                            <span className="ml-2 font-mono text-[11px] text-slate-400">
                                &gt;_ network_flow.cpp
                            </span>
                        </div>
                        <button
                            type="button"
                            onClick={handleCopy}
                            className="flex items-center gap-1 rounded-lg border border-[#1E2E33] bg-[#111E22] px-2 py-1 text-[11px] font-medium text-slate-300 hover:border-[#2DD4BF]/50 hover:text-white"
                        >
                            {copied ? (
                                <>
                                    <Check className="h-3 w-3 text-[#2DD4BF]" />
                                    Copied
                                </>
                            ) : (
                                <>
                                    <Copy className="h-3 w-3" />
                                    Copy
                                </>
                            )}
                        </button>
                    </div>

                    <div className="flex-1 overflow-x-auto p-3 font-mono text-[12px] leading-relaxed">
                        {codeLines.map((line, idx) => {
                            const lineNum = idx + 1;
                            const isActive = currentStep?.line === lineNum;
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start gap-3 rounded-md px-2 py-0.5 transition-colors ${
                                        isActive
                                            ? 'border-l-2 border-[#2DD4BF] bg-[#2DD4BF]/15 text-[#2DD4BF]'
                                            : 'text-slate-300'
                                    }`}
                                >
                                    <span className="w-5 shrink-0 select-none text-right text-[11px] text-slate-500">
                                        {lineNum}
                                    </span>
                                    <pre className="whitespace-pre">{line}</pre>
                                </div>
                            );
                        })}
                    </div>

                    <div className="border-t border-[#1E2E33] bg-[#091215]/70 px-4 py-3 text-xs text-slate-300">
                        <span className="font-semibold text-[#2DD4BF]">Mental Model: </span>
                        Push water along paths from <code className="text-emerald-300">S → T</code> limited by the
                        skinniest pipe, keep reverse <code className="text-amber-300">UNDO</code> pipes to fix greedy
                        mistakes, and slice the full graph at the Min-Cut!
                    </div>
                </div>

                {/* Right Panel: Play & Learn Stage */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm dark:border-[#1E2E33] dark:bg-[#111E22] lg:col-span-7">
                    <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3 dark:border-[#1E2E33]">
                            <div>
                                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                                    {mode === 'pipes' && 'Water Pipes & Augmenting Paths (Edmonds-Karp BFS)'}
                                    {mode === 'residual' && "Residual Graph — The Magic 'Undo' Pipe!"}
                                    {mode === 'mincut' && 'Max-Flow Min-Cut Theorem — Find the Bottleneck Scissors!'}
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {mode === 'pipes' &&
                                        'Find S → T paths with spare room, push the bottleneck amount, and fill the pipes.'}
                                    {mode === 'residual' &&
                                        'Reverse UNDO pipes (+flow) let you cancel a greedy bridge mistake and unlock Max Flow = 2.'}
                                    {mode === 'mincut' &&
                                        'Reachable nodes form Side S; unreachable form Side T. Saturated S→T edges equal Max Flow!'}
                                </p>
                            </div>

                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (playablePipes) setPlayablePipes(false);
                                        setPlaying(false);
                                        setStepIdx((prev) => Math.min(prev + 1, activeTrace.length - 1));
                                    }}
                                    disabled={!playablePipes && clampedStepIdx >= activeTrace.length - 1}
                                    className="rounded-xl bg-[#134E4A] px-3 py-1.5 text-xs font-semibold text-white transition hover:opacity-90 disabled:opacity-40 dark:bg-[#2DD4BF] dark:text-[#0B1416]"
                                >
                                    Step ▶
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (playablePipes) setPlayablePipes(false);
                                        if (clampedStepIdx >= activeTrace.length - 1) setStepIdx(0);
                                        setPlaying((p) => !p);
                                    }}
                                    className="flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-[#1E2E33] dark:bg-[#0D181B] dark:text-slate-200 dark:hover:bg-[#17282E]"
                                >
                                    {isAutoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                                    {isAutoPlaying ? 'Pause' : 'Play'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        resetPlayback(0);
                                        setManualFlows({});
                                        setSelectedPathEdges([]);
                                        setCutRevealed(false);
                                        setGuessedCuts([]);
                                    }}
                                    className="flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-[#1E2E33] dark:bg-[#0D181B] dark:text-slate-200 dark:hover:bg-[#17282E]"
                                >
                                    <RotateCcw className="h-3.5 w-3.5" />
                                    Reset
                                </button>
                            </div>
                        </div>

                        {/* TAB 1: WATER PIPES */}
                        {mode === 'pipes' && (
                            <div className="space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-2.5 dark:bg-[#0D181B]">
                                    <div className="flex flex-wrap gap-1.5">
                                        {[
                                            { id: 'classic', label: 'Classic 6-Node Network' },
                                            { id: 'diamond', label: 'Diamond Bottleneck' },
                                        ].map((p) => (
                                            <button
                                                key={p.id}
                                                type="button"
                                                onClick={() => {
                                                    setPreset(p.id);
                                                    setManualFlows({});
                                                    setSelectedPathEdges([]);
                                                    resetPlayback(0);
                                                }}
                                                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                                                    preset === p.id
                                                        ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                                        : 'bg-white text-slate-700 ring-1 ring-[#E2E8F0] dark:bg-[#111E22] dark:text-slate-300 dark:ring-[#1E2E33]'
                                                }`}
                                            >
                                                {p.label}
                                            </button>
                                        ))}
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setPlayablePipes((v) => !v);
                                                setPlaying(false);
                                                setManualFlows({});
                                                setSelectedPathEdges([]);
                                            }}
                                            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                                                playablePipes
                                                    ? 'bg-emerald-600 text-white'
                                                    : 'bg-white text-emerald-700 ring-1 ring-emerald-300 dark:bg-[#111E22] dark:text-emerald-300 dark:ring-emerald-700'
                                            }`}
                                        >
                                            {playablePipes ? 'Playable Mode ON' : 'Playable Mode (Click Edges!)'}
                                        </button>
                                    </div>

                                    <span className="rounded-lg bg-[#ECFDF5] px-2.5 py-1 font-mono text-xs font-extrabold text-[#047857] dark:bg-emerald-950/40 dark:text-emerald-300">
                                        Max Flow: {playablePipes ? manualTotal : currentStep?.total} /{' '}
                                        {preset === 'diamond' ? 15 : 23}
                                    </span>
                                </div>

                                {playablePipes && (
                                    <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-teal-200 bg-teal-50/70 px-3 py-2 text-xs dark:border-teal-800/50 dark:bg-teal-950/30">
                                        <span className="font-mono">
                                            Selected Path Edges: [
                                            {selectedPathEdges.length ? selectedPathEdges.join(' → ') : 'click pipes from S to T'}]
                                        </span>
                                        <div className="flex gap-1.5">
                                            <button
                                                type="button"
                                                onClick={pushSelectedManualPath}
                                                className="rounded-lg bg-[#134E4A] px-2.5 py-1 font-bold text-white dark:bg-[#2DD4BF] dark:text-[#0B1416]"
                                            >
                                                Push Bottleneck Water!
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setSelectedPathEdges([])}
                                                className="rounded-lg bg-white px-2 py-1 font-semibold text-slate-700 ring-1 ring-slate-300 dark:bg-[#111E22] dark:text-slate-300"
                                            >
                                                Clear Path
                                            </button>
                                        </div>
                                    </div>
                                )}

                                {/* SVG Pipe Network */}
                                <div className="rounded-xl border border-[#E2E8F0] bg-slate-50/70 p-2 dark:border-[#1E2E33] dark:bg-[#0D181B]">
                                    <svg viewBox="0 0 490 210" className="h-52 w-full">
                                        {activeEdges.map((edge) => {
                                            const n1 = activeNodes.find((n) => n.id === edge.u);
                                            const n2 = activeNodes.find((n) => n.id === edge.v);
                                            const flow = activeFlows[edge.id] || 0;
                                            const full = flow >= edge.cap;
                                            const isPath = playablePipes
                                                ? selectedPathEdges.includes(edge.id)
                                                : currentStep?.activeEdges?.includes(edge.id);
                                            const mx = (n1.x + n2.x) / 2;
                                            const my = (n1.y + n2.y) / 2;
                                            const pipeWidth = Math.max(4, Math.min(12, Math.round(edge.cap / 2)));

                                            return (
                                                <g
                                                    key={edge.id}
                                                    onClick={() => {
                                                        if (!playablePipes || full) return;
                                                        setSelectedPathEdges((prev) =>
                                                            prev.includes(edge.id)
                                                                ? prev.filter((id) => id !== edge.id)
                                                                : [...prev, edge.id],
                                                        );
                                                    }}
                                                    className={playablePipes && !full ? 'cursor-pointer' : ''}
                                                >
                                                    {/* Outer Pipe */}
                                                    <line
                                                        x1={n1.x}
                                                        y1={n1.y}
                                                        x2={n2.x}
                                                        y2={n2.y}
                                                        stroke={isPath ? '#F59E0B' : '#CBD5E1'}
                                                        strokeWidth={pipeWidth}
                                                        strokeLinecap="round"
                                                    />
                                                    {/* Water Fill */}
                                                    {flow > 0 && (
                                                        <line
                                                            x1={n1.x}
                                                            y1={n1.y}
                                                            x2={n2.x}
                                                            y2={n2.y}
                                                            stroke={full ? '#10B981' : '#2DD4BF'}
                                                            strokeWidth={Math.max(3, pipeWidth * (flow / edge.cap))}
                                                            strokeLinecap="round"
                                                        />
                                                    )}
                                                    <rect
                                                        x={mx - 22}
                                                        y={my - 10}
                                                        width="44"
                                                        height="20"
                                                        rx="6"
                                                        fill={full ? '#F59E0B' : '#0F172A'}
                                                        stroke="#334155"
                                                    />
                                                    <text
                                                        x={mx}
                                                        y={my + 4}
                                                        textAnchor="middle"
                                                        fill={full ? '#0F172A' : '#FFFFFF'}
                                                        className="font-mono text-[10px] font-bold"
                                                    >
                                                        {flow}/{edge.cap}
                                                    </text>
                                                </g>
                                            );
                                        })}

                                        {activeNodes.map((node) => (
                                            <g key={node.id}>
                                                <circle
                                                    cx={node.x}
                                                    cy={node.y}
                                                    r="18"
                                                    fill={
                                                        node.id === 'S'
                                                            ? '#134E4A'
                                                            : node.id === 'T'
                                                              ? '#047857'
                                                              : '#1E293B'
                                                    }
                                                    stroke="#2DD4BF"
                                                    strokeWidth="2"
                                                />
                                                <text
                                                    x={node.x}
                                                    y={node.y + 4}
                                                    textAnchor="middle"
                                                    fill="#FFFFFF"
                                                    className="font-mono text-xs font-extrabold"
                                                >
                                                    {node.id}
                                                </text>
                                            </g>
                                        ))}
                                    </svg>
                                </div>
                            </div>
                        )}

                        {/* TAB 2: RESIDUAL GRAPH (UNDO PIPE) */}
                        {mode === 'residual' && (
                            <div className="space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-2.5 dark:bg-[#0D181B]">
                                    <div className="flex flex-wrap gap-1.5">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setResScenario('greedy');
                                                resetPlayback(1);
                                            }}
                                            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                                                resScenario === 'greedy'
                                                    ? 'bg-rose-600 text-white'
                                                    : 'bg-white text-slate-700 ring-1 ring-[#E2E8F0] dark:bg-[#111E22] dark:text-slate-300 dark:ring-[#1E2E33]'
                                            }`}
                                        >
                                            Greedy Trap (Flow = 1)
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setResScenario('undo');
                                                resetPlayback(0);
                                            }}
                                            className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                                                resScenario === 'undo'
                                                    ? 'bg-emerald-600 text-white'
                                                    : 'bg-white text-slate-700 ring-1 ring-[#E2E8F0] dark:bg-[#111E22] dark:text-slate-300 dark:ring-[#1E2E33]'
                                            }`}
                                        >
                                            Use Undo Pipe (Flow = 2)
                                        </button>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setShowResidual((v) => !v)}
                                        className="rounded-lg bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-[#134E4A] ring-1 ring-[#E2E8F0] dark:bg-[#111E22] dark:text-[#2DD4BF] dark:ring-[#1E2E33]"
                                    >
                                        {showResidual ? 'Residual Graph (Undo ON)' : 'Forward Pipe Only'}
                                    </button>
                                </div>

                                <div className="rounded-xl border border-[#E2E8F0] bg-slate-50/70 p-2 dark:border-[#1E2E33] dark:bg-[#0D181B]">
                                    <svg viewBox="0 0 460 210" className="h-48 w-full">
                                        {/* Outer 4 edges */}
                                        {[
                                            { u: 'S', v: 'A', val: currentStep?.sa ?? 0 },
                                            { u: 'S', v: 'B', val: currentStep?.sb ?? 0 },
                                            { u: 'A', v: 'T', val: currentStep?.at ?? 0 },
                                            { u: 'B', v: 'T', val: currentStep?.bt ?? 0 },
                                        ].map((e) => {
                                            const n1 = RES_NODES.find((n) => n.id === e.u);
                                            const n2 = RES_NODES.find((n) => n.id === e.v);
                                            const mx = (n1.x + n2.x) / 2;
                                            const my = (n1.y + n2.y) / 2;
                                            return (
                                                <g key={`${e.u}${e.v}`}>
                                                    <line
                                                        x1={n1.x}
                                                        y1={n1.y}
                                                        x2={n2.x}
                                                        y2={n2.y}
                                                        stroke={e.val === 1 ? '#10B981' : '#94A3B8'}
                                                        strokeWidth="4"
                                                    />
                                                    <rect x={mx - 16} y={my - 9} width="32" height="18" rx="5" fill="#0F172A" />
                                                    <text
                                                        x={mx}
                                                        y={my + 4}
                                                        textAnchor="middle"
                                                        fill="#FFFFFF"
                                                        className="font-mono text-[10px] font-bold"
                                                    >
                                                        {e.val}/1
                                                    </text>
                                                </g>
                                            );
                                        })}

                                        {/* Middle Bridge A -> B */}
                                        <line
                                            x1={216}
                                            y1={60}
                                            x2={216}
                                            y2={150}
                                            stroke={currentStep?.ab === 1 ? '#10B981' : '#94A3B8'}
                                            strokeWidth="3.5"
                                        />
                                        <text x="190" y="108" className="font-mono text-[10px] font-bold" fill="#2DD4BF">
                                            A→B {currentStep?.ab ?? 0}/1
                                        </text>

                                        {/* Reverse UNDO Edge B -> A */}
                                        {showResidual && (currentStep?.baUndo > 0 || currentStep?.pulseUndo) && (
                                            <g>
                                                <line
                                                    x1={236}
                                                    y1={150}
                                                    x2={236}
                                                    y2={60}
                                                    stroke="#F59E0B"
                                                    strokeWidth={currentStep?.pulseUndo ? 5 : 3.5}
                                                    strokeDasharray="6 4"
                                                />
                                                <text x="245" y="108" className="font-mono text-[10px] font-extrabold" fill="#F59E0B">
                                                    UNDO B→A (+1)
                                                </text>
                                            </g>
                                        )}

                                        {RES_NODES.map((node) => (
                                            <g key={node.id}>
                                                <circle
                                                    cx={node.x}
                                                    cy={node.y}
                                                    r="18"
                                                    fill="#134E4A"
                                                    stroke="#2DD4BF"
                                                    strokeWidth="2"
                                                />
                                                <text
                                                    x={node.x}
                                                    y={node.y + 4}
                                                    textAnchor="middle"
                                                    fill="#FFFFFF"
                                                    className="font-mono text-xs font-extrabold"
                                                >
                                                    {node.id}
                                                </text>
                                            </g>
                                        ))}
                                    </svg>
                                </div>

                                <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-[#ECFDF5] px-3 py-2 font-mono text-xs font-bold text-[#047857] dark:border-emerald-800/50 dark:bg-emerald-950/30 dark:text-emerald-300">
                                    <span>Current Flow: {currentStep?.flow ?? 0} / 2</span>
                                    <span>{currentStep?.flow === 2 ? 'Undo Reroute Succeeded ✓' : 'Try Undo Pipe!'}</span>
                                </div>
                            </div>
                        )}

                        {/* TAB 3: MIN-CUT THEOREM */}
                        {mode === 'mincut' && (
                            <div className="space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-2.5 dark:bg-[#0D181B]">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setCutRevealed(true);
                                            setStepIdx(1);
                                        }}
                                        className="flex items-center gap-1.5 rounded-lg bg-rose-600 px-3 py-1 text-xs font-bold text-white"
                                    >
                                        <Scissors className="h-3.5 w-3.5" />
                                        Find Min-Cut Scissors!
                                    </button>
                                    <span className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300">
                                        Guess Sum: {cutSumGuessed} | Max Flow: 23
                                    </span>
                                </div>

                                <div className="rounded-xl border border-[#E2E8F0] bg-slate-50/70 p-2 dark:border-[#1E2E33] dark:bg-[#0D181B]">
                                    <svg viewBox="0 0 490 210" className="h-48 w-full">
                                        {/* Shaded Side S & Side T */}
                                        {(cutRevealed || currentStep?.showCut) && (
                                            <>
                                                <rect
                                                    x="15"
                                                    y="12"
                                                    width="325"
                                                    height="186"
                                                    rx="16"
                                                    fill="rgba(45,212,191,0.08)"
                                                    stroke="#2DD4BF"
                                                    strokeDasharray="4 4"
                                                />
                                                <text x="26" y="28" className="font-mono text-[10px] font-bold" fill="#2DD4BF">
                                                    SIDE S (Reachable)
                                                </text>
                                                <rect
                                                    x="355"
                                                    y="12"
                                                    width="120"
                                                    height="186"
                                                    rx="16"
                                                    fill="rgba(245,158,11,0.08)"
                                                    stroke="#F59E0B"
                                                    strokeDasharray="4 4"
                                                />
                                                <text x="365" y="28" className="font-mono text-[10px] font-bold" fill="#F59E0B">
                                                    SIDE T
                                                </text>
                                            </>
                                        )}

                                        {CLASSIC_EDGES.map((edge) => {
                                            const n1 = CLASSIC_NODES.find((n) => n.id === edge.u);
                                            const n2 = CLASSIC_NODES.find((n) => n.id === edge.v);
                                            const isCut = MIN_CUT_EDGE_IDS.includes(edge.id);
                                            const isGuessed = guessedCuts.includes(edge.id);
                                            const highlightCut =
                                                ((cutRevealed || currentStep?.showCut) && isCut) || isGuessed;
                                            const mx = (n1.x + n2.x) / 2;
                                            const my = (n1.y + n2.y) / 2;

                                            return (
                                                <g
                                                    key={edge.id}
                                                    onClick={() =>
                                                        setGuessedCuts((prev) =>
                                                            prev.includes(edge.id)
                                                                ? prev.filter((id) => id !== edge.id)
                                                                : [...prev, edge.id],
                                                        )
                                                    }
                                                    className="cursor-pointer"
                                                >
                                                    <line
                                                        x1={n1.x}
                                                        y1={n1.y}
                                                        x2={n2.x}
                                                        y2={n2.y}
                                                        stroke={highlightCut ? '#F43F5E' : '#64748B'}
                                                        strokeWidth={highlightCut ? 4.5 : 3}
                                                        strokeDasharray={highlightCut ? '6 4' : undefined}
                                                    />
                                                    <rect
                                                        x={mx - 15}
                                                        y={my - 9}
                                                        width="30"
                                                        height="18"
                                                        rx="5"
                                                        fill={highlightCut ? '#E11D48' : '#0F172A'}
                                                    />
                                                    <text
                                                        x={mx}
                                                        y={my + 4}
                                                        textAnchor="middle"
                                                        fill="#FFFFFF"
                                                        className="font-mono text-[10px] font-bold"
                                                    >
                                                        {edge.cap}
                                                    </text>
                                                </g>
                                            );
                                        })}

                                        {CLASSIC_NODES.map((node) => {
                                            const inS = ['S', 'A', 'B', 'D'].includes(node.id);
                                            return (
                                                <g key={node.id}>
                                                    <circle
                                                        cx={node.x}
                                                        cy={node.y}
                                                        r="17"
                                                        fill={inS ? '#134E4A' : '#B45309'}
                                                        stroke={inS ? '#2DD4BF' : '#F59E0B'}
                                                        strokeWidth="2"
                                                    />
                                                    <text
                                                        x={node.x}
                                                        y={node.y + 4}
                                                        textAnchor="middle"
                                                        fill="#FFFFFF"
                                                        className="font-mono text-xs font-extrabold"
                                                    >
                                                        {node.id}
                                                    </text>
                                                </g>
                                            );
                                        })}
                                    </svg>
                                </div>

                                <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-[#ECFDF5] px-3 py-2 font-mono text-xs font-bold text-[#047857] dark:border-emerald-800/50 dark:bg-emerald-950/30 dark:text-emerald-300">
                                    <span>Click edges to guess Min-Cut, or press Find Min-Cut Scissors!</span>
                                    <span>Max Flow (23) == Min-Cut Capacity (23) ✓</span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Step Progress Bar */}
                    <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-[11px] text-slate-500 dark:border-[#1E2E33] dark:text-slate-400">
                        <span>
                            {playablePipes
                                ? 'Playable Mode: Click pipes to select a path from S to T.'
                                : `Step ${clampedStepIdx + 1} of ${activeTrace.length}`}
                        </span>
                        <div className="flex gap-1">
                            {activeTrace.map((_, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    aria-label={`Jump to step ${idx + 1}`}
                                    onClick={() => {
                                        setPlayablePipes(false);
                                        setPlaying(false);
                                        setStepIdx(idx);
                                    }}
                                    className={`h-1.5 w-4 rounded-full transition-all ${
                                        idx === clampedStepIdx && !playablePipes
                                            ? 'bg-[#134E4A] dark:bg-[#2DD4BF]'
                                            : idx < clampedStepIdx && !playablePipes
                                              ? 'bg-teal-400/60'
                                              : 'bg-slate-200 dark:bg-[#1E2E33]'
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Panel: Real-Time Output + Quick-Reference Cheat Sheet */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm dark:border-[#1E2E33] dark:bg-[#111E22] lg:col-span-5">
                    <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#2DD4BF]">
                        <Terminal className="h-3.5 w-3.5" />
                        Real-Time Output
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-slate-50 p-3 font-mono text-xs leading-relaxed text-slate-800 dark:border-[#1E2E33] dark:bg-[#0D181B] dark:text-slate-200">
                        {playablePipes
                            ? `Playable Mode: Current Max Flow = ${manualTotal}. Click edges from S to T and press "Push Bottleneck Water!".`
                            : currentStep?.msg}
                    </div>
                </div>

                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm dark:border-[#1E2E33] dark:bg-[#111E22] lg:col-span-7">
                    <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#2DD4BF]">
                        Quick-Reference Cheat Sheet
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {QUICK_REF_ROWS.map((row) => (
                            <div
                                key={row.topic}
                                className="rounded-xl border border-[#E2E8F0] bg-slate-50/70 px-3 py-2 dark:border-[#1E2E33] dark:bg-[#0D181B]"
                            >
                                <div className="text-[11px] font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                    {row.topic}
                                </div>
                                <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                                    {row.rule}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
