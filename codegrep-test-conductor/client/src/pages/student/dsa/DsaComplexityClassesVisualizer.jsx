import React, { useEffect, useMemo, useState } from 'react';
import {
    Check,
    Copy,
    GitBranch,
    Pause,
    Play,
    RotateCcw,
    ShieldCheck,
    Sparkles,
    Terminal,
    Timer,
} from 'lucide-react';

const QUICK_REF_ROWS = [
    {
        topic: 'P',
        rule: 'Fast to SOLVE (O(n), O(n log n), O(n²))',
    },
    {
        topic: 'NP',
        rule: 'Fast to CHECK a given answer (Sudoku, Subset Sum, SAT)',
    },
    {
        topic: 'NP-Complete',
        rule: 'Hardest problems in NP — solve ONE fast, solve ALL fast!',
    },
    {
        topic: 'Approximation',
        rule: 'Fast polynomial shortcut with guaranteed quality (e.g., Vertex Cover ≤ 2 × OPT)',
    },
];

const P_VS_NP_CODE = [
    '// P: Fast to SOLVE from scratch -> O(n)',
    'int findMax(vector<int>& arr) {',
    '    int mx = arr[0]; for (int x : arr) mx = max(mx, x); return mx;',
    '}',
    '// NP: Hard to SOLVE (2^n), but O(n) to CHECK a certificate!',
    'bool checkSubsetSum(vector<int>& cert, int target) {',
    '    int sum = 0; for (int x : cert) sum += x;',
    '    return sum == target; // 1 instant O(n) check!',
    '}',
];

const REDUCTION_CODE = [
    '// Polynomial-Time Reduction: A <=p B',
    '// Translate Problem A into Problem B in O(n^k) time',
    'bool solveA_via_B(ProblemA input) {',
    '    ProblemB translated = fastTranslate(input); // <=p',
    '    return magicFastSolverForB(translated);     // domino falls!',
    '}',
    '// If Vertex Cover is in P, then 3-SAT, Clique & TSP -> P == NP!',
];

const APPROX_CODE = [
    '// 2-Approximation for Vertex Cover (O(V + E))',
    'vector<int> approxVertexCover(Edges& E) {',
    '    vector<int> cover;',
    '    while (existsUncoveredEdge(E, cover)) {',
    '        auto [u, v] = pickAnyUncoveredEdge(E, cover);',
    '        cover.push_back(u); cover.push_back(v); // hire BOTH!',
    '    }',
    '    return cover; // Guaranteed: |cover| <= 2 * OPT!',
    '}',
];

const SUBSET_ARR = [3, 7, 1, 8, 4];
const SUBSET_TARGET = 12;

const CHAIN_NODES = ['3-SAT', 'Clique', 'Vertex Cover', 'TSP'];

const VC_NODES = [
    { id: 0, x: 75, y: 45 },
    { id: 1, x: 185, y: 45 },
    { id: 2, x: 305, y: 45 },
    { id: 3, x: 75, y: 145 },
    { id: 4, x: 185, y: 145 },
    { id: 5, x: 305, y: 145 },
];

const VC_EDGES = [
    { id: 'e01', u: 0, v: 1 },
    { id: 'e12', u: 1, v: 2 },
    { id: 'e14', u: 1, v: 4 },
    { id: 'e34', u: 3, v: 4 },
    { id: 'e45', u: 4, v: 5 },
];

const OPT_COVER = [1, 4];

export default function DsaComplexityClassesVisualizer() {
    const [mode, setMode] = useState('pnp'); // 'pnp' | 'npc' | 'approx'
    const [copied, setCopied] = useState(false);

    // Tab 1 state
    const [pnpType, setPnpType] = useState('np'); // 'p' | 'np'
    const [pickedIndices, setPickedIndices] = useState([1, 2, 4]); // {7, 1, 4} = 12

    // Tab 2 state
    const [selectedChainIdx, setSelectedChainIdx] = useState(2); // Vertex Cover
    const [magicDropped, setMagicDropped] = useState(true);

    // Tab 3 state
    const [approxView, setApproxView] = useState('approx'); // 'approx' | 'opt' | 'manual'
    const [manualGuards, setManualGuards] = useState([]);

    const [stepIdx, setStepIdx] = useState(0);
    const [playing, setPlaying] = useState(false);

    const pnpTrace = useMemo(() => {
        if (pnpType === 'p') {
            return [
                {
                    solveOps: 1,
                    checkOps: 1,
                    phase: 'Solve Fast in P',
                    line: 3,
                    msg: 'Find Max scans 5 numbers once (O(n) = 5 ops). Both SOLVE and CHECK are fast in P!',
                },
                {
                    solveOps: 5,
                    checkOps: 5,
                    phase: 'P Verified ✓',
                    line: 3,
                    msg: 'Max = 8 found in 5 operations! Problems in P are fast to solve AND fast to verify.',
                },
            ];
        }
        return [
            {
                solveOps: 32,
                checkOps: 0,
                phase: 'Brute Force Solve (2ⁿ)',
                line: 5,
                msg: 'Solving Subset Sum from scratch tries up to 2⁵ = 32 subsets! Exponentially slow as n grows.',
            },
            {
                solveOps: 32,
                checkOps: 3,
                phase: 'Instant Certificate Check (O(n))',
                line: 8,
                msg: 'Friend hands you certificate {7, 1, 4}! Sum = 7 + 1 + 4 = 12 == Target in 1 instant O(n) check!',
            },
        ];
    }, [pnpType]);

    const npcTrace = useMemo(() => {
        if (!magicDropped) {
            return [
                {
                    crackedFrom: -1,
                    crackedList: [],
                    line: 4,
                    msg: `All 4 bosses (3-SAT → Clique → Vertex Cover → TSP) are linked by fast ≤p translators. Drop the Magic Solver on ${CHAIN_NODES[selectedChainIdx]}!`,
                },
            ];
        }
        const steps = [
            {
                crackedFrom: selectedChainIdx,
                crackedList: [selectedChainIdx],
                line: 5,
                msg: `Dropped O(n²) Magic Solver onto ${CHAIN_NODES[selectedChainIdx]}! It is solved in P!`,
            },
        ];
        const cracked = [selectedChainIdx];
        for (let i = selectedChainIdx - 1; i >= 0; i--) {
            cracked.push(i);
            steps.push({
                crackedFrom: i,
                crackedList: [...cracked],
                line: 4,
                msg: `≤p Translator carries the fast solver upstream: ${CHAIN_NODES[i]} is NOW SOLVED IN P!`,
            });
        }
        for (let i = selectedChainIdx + 1; i < CHAIN_NODES.length; i++) {
            cracked.push(i);
            steps.push({
                crackedFrom: i,
                crackedList: [...cracked],
                line: 7,
                msg: `Domino wave hits ${CHAIN_NODES[i]}! All NP-Complete problems collapse into P → P == NP!`,
            });
        }
        return steps;
    }, [selectedChainIdx, magicDropped]);

    const approxTrace = useMemo(() => {
        if (approxView === 'opt') {
            return [
                {
                    guards: [],
                    pickedEdge: null,
                    line: 2,
                    msg: 'Optimal (Exact) checks combinations to find the smallest possible guard set.',
                },
                {
                    guards: [1, 4],
                    pickedEdge: null,
                    line: 8,
                    msg: 'Optimal found {1, 4} (just 2 guards!) covering all 5 edges — but takes O(2ⁿ) in general!',
                },
            ];
        }
        return [
            {
                guards: [],
                pickedEdge: null,
                line: 3,
                msg: 'Start 2-Approximation with empty guard set. Pick any uncovered edge and hire BOTH endpoints!',
            },
            {
                guards: [0, 1],
                pickedEdge: 'e01',
                line: 6,
                msg: 'Picked uncovered edge (0, 1) → hired BOTH guards 0 and 1! Covers edges (0,1), (1,2), (1,4).',
            },
            {
                guards: [0, 1, 3, 4],
                pickedEdge: 'e34',
                line: 8,
                msg: 'Picked remaining edge (3, 4) → hired BOTH 3 and 4! All 5 edges covered! 4 guards ≤ 2 × OPT (2) ✓',
            },
        ];
    }, [approxView]);

    const activeTrace = mode === 'pnp' ? pnpTrace : mode === 'npc' ? npcTrace : approxTrace;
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

    const codeLines = mode === 'pnp' ? P_VS_NP_CODE : mode === 'npc' ? REDUCTION_CODE : APPROX_CODE;

    const handleCopy = () => {
        navigator.clipboard.writeText(codeLines.join('\n'));
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    const pickedSum = pickedIndices.reduce((acc, idx) => acc + SUBSET_ARR[idx], 0);
    const subsetMatched = pickedSum === SUBSET_TARGET;

    const activeGuards =
        mode === 'approx'
            ? approxView === 'manual'
                ? manualGuards
                : currentStep?.guards || []
            : [];

    const isEdgeCovered = (edge) =>
        activeGuards.includes(edge.u) || activeGuards.includes(edge.v);

    const allEdgesCovered = VC_EDGES.every(isEdgeCovered);

    return (
        <div className="space-y-4 text-slate-800 dark:text-slate-100">
            {/* Slim Single-Row Mode Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-2.5 shadow-sm dark:border-[#1E2E33] dark:bg-[#111E22]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-slate-600 dark:bg-[#0D181B] dark:text-[#2DD4BF]">
                        MODULE 17.4
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setMode('pnp');
                            resetPlayback(0);
                        }}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                            mode === 'pnp'
                                ? 'bg-[#134E4A] text-white shadow-sm dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:hover:bg-[#17282E]'
                        }`}
                    >
                        <Timer className="h-3.5 w-3.5" />
                        1. P vs. NP (Solve vs. Check)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setMode('npc');
                            resetPlayback(0);
                        }}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                            mode === 'npc'
                                ? 'bg-[#134E4A] text-white shadow-sm dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:hover:bg-[#17282E]'
                        }`}
                    >
                        <GitBranch className="h-3.5 w-3.5" />
                        2. NP-Complete (Reductions)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setMode('approx');
                            resetPlayback(0);
                        }}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                            mode === 'approx'
                                ? 'bg-[#134E4A] text-white shadow-sm dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:hover:bg-[#17282E]'
                        }`}
                    >
                        <Sparkles className="h-3.5 w-3.5" />
                        3. Approximation (2x Rule)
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
                                &gt;_ complexity_approx.cpp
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
                        P = easy to solve; NP = easy to check; NP-Complete = linked Final Bosses; Approximation =
                        fast shortcut guaranteed within <code className="text-emerald-300">2 × OPT</code>!
                    </div>
                </div>

                {/* Right Panel: Play & Learn Stage */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm dark:border-[#1E2E33] dark:bg-[#111E22] lg:col-span-7">
                    <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3 dark:border-[#1E2E33]">
                            <div>
                                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                                    {mode === 'pnp' && 'P vs. NP — Solve Fast vs. Check Fast!'}
                                    {mode === 'npc' && 'NP-Complete & Reductions — The Domino Boss Fight!'}
                                    {mode === 'approx' && 'Approximation Algorithms — 2× Vertex Cover Shortcut!'}
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {mode === 'pnp' &&
                                        'Compare brute-force solving (2ⁿ) vs. verifying a certificate in O(n).'}
                                    {mode === 'npc' &&
                                        'Drop a fast solver onto any NP-Complete boss and watch ≤p reductions crack the chain.'}
                                    {mode === 'approx' &&
                                        'Hire BOTH endpoints of an uncovered edge to guarantee ≤ 2 × OPT in polynomial time.'}
                                </p>
                            </div>

                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setPlaying(false);
                                        setStepIdx((prev) => Math.min(prev + 1, activeTrace.length - 1));
                                    }}
                                    disabled={clampedStepIdx >= activeTrace.length - 1}
                                    className="rounded-xl bg-[#134E4A] px-3 py-1.5 text-xs font-semibold text-white transition hover:opacity-90 disabled:opacity-40 dark:bg-[#2DD4BF] dark:text-[#0B1416]"
                                >
                                    Step ▶
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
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
                                        if (mode === 'approx' && approxView === 'manual') setManualGuards([]);
                                    }}
                                    className="flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-[#1E2E33] dark:bg-[#0D181B] dark:text-slate-200 dark:hover:bg-[#17282E]"
                                >
                                    <RotateCcw className="h-3.5 w-3.5" />
                                    Reset
                                </button>
                            </div>
                        </div>

                        {/* TAB 1: P vs. NP */}
                        {mode === 'pnp' && (
                            <div className="space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-2.5 dark:bg-[#0D181B]">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setPnpType((t) => (t === 'p' ? 'np' : 'p'));
                                            resetPlayback(0);
                                        }}
                                        className="rounded-lg bg-[#134E4A] px-3 py-1 text-xs font-bold text-white dark:bg-[#2DD4BF] dark:text-[#0B1416]"
                                    >
                                        {pnpType === 'p'
                                            ? 'P Example (Find Max) ↔ Switch to NP'
                                            : 'NP Example (Subset Sum) ↔ Switch to P'}
                                    </button>
                                    <span className="rounded-lg bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-slate-700 ring-1 ring-[#E2E8F0] dark:bg-[#111E22] dark:text-slate-200 dark:ring-[#1E2E33]">
                                        Operations: Solve ({currentStep?.solveOps}) vs. Check ({currentStep?.checkOps})
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                    {/* Interactive Subset Picker / P Demo */}
                                    <div className="space-y-2.5 rounded-xl border border-[#E2E8F0] bg-slate-50/70 p-3 dark:border-[#1E2E33] dark:bg-[#0D181B]">
                                        <div className="flex items-center justify-between text-xs font-bold">
                                            <span>
                                                {pnpType === 'p'
                                                    ? 'Find Max in [3, 7, 1, 8, 4]'
                                                    : `Verify Subset (Target = ${SUBSET_TARGET})`}
                                            </span>
                                            {pnpType === 'np' && (
                                                <button
                                                    type="button"
                                                    onClick={() => {
                                                        setPickedIndices([1, 2, 4]);
                                                        setStepIdx(1);
                                                    }}
                                                    className="rounded-md bg-emerald-600 px-2 py-0.5 text-[10px] font-bold text-white"
                                                >
                                                    Hand Me a Certificate
                                                </button>
                                            )}
                                        </div>

                                        <div className="flex flex-wrap gap-1.5">
                                            {SUBSET_ARR.map((num, idx) => {
                                                const picked = pickedIndices.includes(idx);
                                                return (
                                                    <button
                                                        key={idx}
                                                        type="button"
                                                        onClick={() => {
                                                            if (pnpType === 'p') return;
                                                            setPickedIndices((prev) =>
                                                                prev.includes(idx)
                                                                    ? prev.filter((i) => i !== idx)
                                                                    : [...prev, idx],
                                                            );
                                                        }}
                                                        className={`h-10 w-10 rounded-xl border font-mono text-xs font-extrabold transition ${
                                                            pnpType === 'p'
                                                                ? num === 8
                                                                    ? 'border-emerald-500 bg-emerald-500 text-white'
                                                                    : 'border-[#E2E8F0] bg-white text-slate-700 dark:border-[#1E2E33] dark:bg-[#111E22] dark:text-slate-200'
                                                                : picked
                                                                  ? 'border-emerald-500 bg-emerald-500 text-white'
                                                                  : 'border-[#E2E8F0] bg-white text-slate-700 hover:border-teal-400 dark:border-[#1E2E33] dark:bg-[#111E22] dark:text-slate-200'
                                                        }`}
                                                    >
                                                        {num}
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        {pnpType === 'np' && (
                                            <div
                                                className={`rounded-lg px-2.5 py-1.5 font-mono text-xs font-bold ${
                                                    subsetMatched
                                                        ? 'bg-[#ECFDF5] text-[#047857] dark:bg-emerald-950/40 dark:text-emerald-300'
                                                        : 'bg-amber-50 text-amber-800 dark:bg-amber-950/40 dark:text-amber-300'
                                                }`}
                                            >
                                                Picked Sum = {pickedSum} {subsetMatched ? '== 12 ✓ (1 Check!)' : '≠ 12'}
                                            </div>
                                        )}
                                    </div>

                                    {/* SVG Venn Diagram */}
                                    <div className="flex flex-col items-center justify-center rounded-xl border border-[#E2E8F0] bg-slate-50/70 p-2 dark:border-[#1E2E33] dark:bg-[#0D181B]">
                                        <svg viewBox="0 0 240 135" className="h-32 w-full">
                                            {/* NP-Hard outer */}
                                            <ellipse
                                                cx="120"
                                                cy="68"
                                                rx="108"
                                                ry="58"
                                                fill="rgba(244,63,94,0.08)"
                                                stroke="#F43F5E"
                                                strokeWidth="1.5"
                                                strokeDasharray="4 3"
                                            />
                                            <text x="172" y="25" className="font-mono text-[9px] font-bold" fill="#F43F5E">
                                                NP-Hard
                                            </text>

                                            {/* NP */}
                                            <ellipse
                                                cx="102"
                                                cy="72"
                                                rx="80"
                                                ry="46"
                                                fill={pnpType === 'np' ? 'rgba(45,212,191,0.18)' : 'rgba(148,163,184,0.08)'}
                                                stroke="#2DD4BF"
                                                strokeWidth={pnpType === 'np' ? 2.5 : 1.5}
                                            />
                                            <text x="44" y="45" className="font-mono text-[10px] font-bold" fill="#2DD4BF">
                                                NP
                                            </text>

                                            {/* P */}
                                            <ellipse
                                                cx="78"
                                                cy="80"
                                                rx="42"
                                                ry="26"
                                                fill={pnpType === 'p' ? 'rgba(16,185,129,0.3)' : 'rgba(16,185,129,0.12)'}
                                                stroke="#10B981"
                                                strokeWidth={pnpType === 'p' ? 2.5 : 1.5}
                                            />
                                            <text x="78" y="83" textAnchor="middle" className="font-mono text-[10px] font-extrabold" fill="#10B981">
                                                P (Max)
                                            </text>

                                            {/* NP-Complete */}
                                            <ellipse
                                                cx="148"
                                                cy="75"
                                                rx="28"
                                                ry="22"
                                                fill="rgba(245,158,11,0.18)"
                                                stroke="#F59E0B"
                                                strokeWidth="1.5"
                                            />
                                            <text x="148" y="73" textAnchor="middle" className="font-mono text-[8px] font-bold" fill="#F59E0B">
                                                NP-C
                                            </text>
                                            <text x="148" y="83" textAnchor="middle" className="font-mono text-[8px]" fill="#F59E0B">
                                                (Subset)
                                            </text>
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* TAB 2: NP-COMPLETE & REDUCTIONS */}
                        {mode === 'npc' && (
                            <div className="space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-2.5 dark:bg-[#0D181B]">
                                    <div className="flex flex-wrap gap-1.5">
                                        {CHAIN_NODES.map((label, idx) => (
                                            <button
                                                key={label}
                                                type="button"
                                                onClick={() => {
                                                    setSelectedChainIdx(idx);
                                                    resetPlayback(0);
                                                }}
                                                className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold transition ${
                                                    selectedChainIdx === idx
                                                        ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                                        : 'bg-white text-slate-700 ring-1 ring-[#E2E8F0] dark:bg-[#111E22] dark:text-slate-300 dark:ring-[#1E2E33]'
                                                }`}
                                            >
                                                {label}
                                            </button>
                                        ))}
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => {
                                            setMagicDropped((v) => !v);
                                            resetPlayback(0);
                                        }}
                                        className={`rounded-lg px-3 py-1 font-mono text-xs font-bold transition ${
                                            magicDropped
                                                ? 'bg-emerald-600 text-white'
                                                : 'bg-amber-400 text-slate-900'
                                        }`}
                                    >
                                        {magicDropped
                                            ? `Magic Solver Dropped on ${CHAIN_NODES[selectedChainIdx]} ✓`
                                            : `Drop Magic Solver on ${CHAIN_NODES[selectedChainIdx]}`}
                                    </button>
                                </div>

                                {/* SVG Reduction Chain */}
                                <div className="rounded-xl border border-[#E2E8F0] bg-slate-50/70 p-3 dark:border-[#1E2E33] dark:bg-[#0D181B]">
                                    <svg viewBox="0 0 540 130" className="h-32 w-full">
                                        {CHAIN_NODES.map((label, idx) => {
                                            const x = 68 + idx * 135;
                                            const isCracked = currentStep?.crackedList?.includes(idx);
                                            const isOrigin = magicDropped && idx === selectedChainIdx;

                                            return (
                                                <g key={label}>
                                                    {idx < CHAIN_NODES.length - 1 && (
                                                        <g>
                                                            <line
                                                                x1={x + 48}
                                                                y1={60}
                                                                x2={x + 87}
                                                                y2={60}
                                                                stroke={isCracked ? '#10B981' : '#94A3B8'}
                                                                strokeWidth="2.5"
                                                            />
                                                            <polygon
                                                                points={`${x + 87},55 ${x + 95},60 ${x + 87},65`}
                                                                fill={isCracked ? '#10B981' : '#94A3B8'}
                                                            />
                                                            <text
                                                                x={x + 68}
                                                                y={48}
                                                                textAnchor="middle"
                                                                fill="#2DD4BF"
                                                                className="font-mono text-[10px] font-bold"
                                                            >
                                                                ≤p
                                                            </text>
                                                        </g>
                                                    )}
                                                    <g
                                                        onClick={() => {
                                                            setSelectedChainIdx(idx);
                                                            resetPlayback(0);
                                                        }}
                                                        className="cursor-pointer"
                                                    >
                                                        <rect
                                                            x={x - 48}
                                                            y={34}
                                                            width="96"
                                                            height="52"
                                                            rx="12"
                                                            fill={isCracked ? '#10B981' : '#1E293B'}
                                                            stroke={isOrigin ? '#F59E0B' : '#2DD4BF'}
                                                            strokeWidth={isOrigin ? 3 : 1.5}
                                                        />
                                                        <text
                                                            x={x}
                                                            y={58}
                                                            textAnchor="middle"
                                                            fill="#FFFFFF"
                                                            className="font-mono text-[11px] font-extrabold"
                                                        >
                                                            {label}
                                                        </text>
                                                        <text
                                                            x={x}
                                                            y={74}
                                                            textAnchor="middle"
                                                            fill={isCracked ? '#ECFDF5' : '#94A3B8'}
                                                            className="font-mono text-[9px] font-bold"
                                                        >
                                                            {isCracked ? 'SOLVED IN P!' : 'NP-Complete'}
                                                        </text>
                                                    </g>
                                                </g>
                                            );
                                        })}
                                    </svg>
                                </div>
                            </div>
                        )}

                        {/* TAB 3: 2x APPROXIMATION (VERTEX COVER) */}
                        {mode === 'approx' && (
                            <div className="space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-2.5 dark:bg-[#0D181B]">
                                    <div className="flex flex-wrap gap-1.5">
                                        {[
                                            { id: 'approx', label: 'Run 2-Approx (Greedy Edge)' },
                                            { id: 'opt', label: 'Run Optimal (Exact)' },
                                            { id: 'manual', label: 'Playable (Click an Edge!)' },
                                        ].map((btn) => (
                                            <button
                                                key={btn.id}
                                                type="button"
                                                onClick={() => {
                                                    setApproxView(btn.id);
                                                    setManualGuards([]);
                                                    resetPlayback(0);
                                                }}
                                                className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                                                    approxView === btn.id
                                                        ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                                        : 'bg-white text-slate-700 ring-1 ring-[#E2E8F0] dark:bg-[#111E22] dark:text-slate-300 dark:ring-[#1E2E33]'
                                                }`}
                                            >
                                                {btn.label}
                                            </button>
                                        ))}
                                    </div>

                                    <span className="rounded-lg bg-[#ECFDF5] px-2.5 py-1 font-mono text-[11px] font-extrabold text-[#047857] dark:bg-emerald-950/40 dark:text-emerald-300">
                                        Ratio: {activeGuards.length} / {OPT_COVER.length} ={' '}
                                        {(activeGuards.length / OPT_COVER.length).toFixed(1)}× ≤ 2.0× ✓
                                    </span>
                                </div>

                                {/* 6-Node SVG Graph */}
                                <div className="rounded-xl border border-[#E2E8F0] bg-slate-50/70 p-2 dark:border-[#1E2E33] dark:bg-[#0D181B]">
                                    <svg viewBox="0 0 380 190" className="h-44 w-full">
                                        {VC_EDGES.map((edge) => {
                                            const n1 = VC_NODES[edge.u];
                                            const n2 = VC_NODES[edge.v];
                                            const covered = isEdgeCovered(edge);
                                            const isPicked = currentStep?.pickedEdge === edge.id;
                                            return (
                                                <line
                                                    key={edge.id}
                                                    x1={n1.x}
                                                    y1={n1.y}
                                                    x2={n2.x}
                                                    y2={n2.y}
                                                    onClick={() => {
                                                        if (approxView !== 'manual' || covered) return;
                                                        setManualGuards((prev) =>
                                                            Array.from(new Set([...prev, edge.u, edge.v])),
                                                        );
                                                    }}
                                                    stroke={
                                                        isPicked
                                                            ? '#F59E0B'
                                                            : covered
                                                              ? '#10B981'
                                                              : '#64748B'
                                                    }
                                                    strokeWidth={isPicked ? 5 : covered ? 2.5 : 4}
                                                    strokeDasharray={covered ? '5 4' : undefined}
                                                    className={
                                                        approxView === 'manual' && !covered
                                                            ? 'cursor-pointer hover:opacity-80'
                                                            : ''
                                                    }
                                                />
                                            );
                                        })}

                                        {VC_NODES.map((node) => {
                                            const isGuard = activeGuards.includes(node.id);
                                            const isOpt = OPT_COVER.includes(node.id);
                                            return (
                                                <g key={node.id}>
                                                    {isOpt && (
                                                        <circle
                                                            cx={node.x}
                                                            cy={node.y}
                                                            r="22"
                                                            fill="none"
                                                            stroke="#2DD4BF"
                                                            strokeWidth="2"
                                                            strokeDasharray="4 3"
                                                        />
                                                    )}
                                                    <circle
                                                        cx={node.x}
                                                        cy={node.y}
                                                        r="16"
                                                        fill={isGuard ? '#10B981' : '#1E293B'}
                                                        stroke={isGuard ? '#047857' : '#475569'}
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

                                <div className="flex items-center justify-between rounded-xl border border-[#E2E8F0] bg-slate-50 px-3 py-2 font-mono text-xs dark:border-[#1E2E33] dark:bg-[#0D181B]">
                                    <span>
                                        Dashed Teal Ring = Optimal (2 guards) | Emerald = Chosen Guards (
                                        {activeGuards.length})
                                    </span>
                                    <span className="flex items-center gap-1 font-bold text-emerald-600 dark:text-emerald-400">
                                        <ShieldCheck className="h-3.5 w-3.5" />
                                        {allEdgesCovered ? 'All 5 Edges Covered!' : 'Uncovered Edges Left'}
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Step Progress Bar */}
                    <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-[11px] text-slate-500 dark:border-[#1E2E33] dark:text-slate-400">
                        <span>
                            Step {clampedStepIdx + 1} of {activeTrace.length}
                        </span>
                        <div className="flex gap-1">
                            {activeTrace.map((_, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    aria-label={`Jump to step ${idx + 1}`}
                                    onClick={() => {
                                        setPlaying(false);
                                        setStepIdx(idx);
                                    }}
                                    className={`h-1.5 w-4 rounded-full transition-all ${
                                        idx === clampedStepIdx
                                            ? 'bg-[#134E4A] dark:bg-[#2DD4BF]'
                                            : idx < clampedStepIdx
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
                        {mode === 'approx' && approxView === 'manual'
                            ? `Manual mode: Hired [${manualGuards.join(', ')}]. ${allEdgesCovered ? `All edges covered in ${manualGuards.length} guards!` : 'Click any gray uncovered edge to hire both endpoints!'}`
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
