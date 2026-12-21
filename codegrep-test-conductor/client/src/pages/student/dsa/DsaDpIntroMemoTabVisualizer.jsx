import React, { useEffect, useMemo, useState } from 'react';
import {
    Check,
    Copy,
    GitFork,
    Pause,
    Play,
    RotateCcw,
    StickyNote,
    Table,
    Terminal,
} from 'lucide-react';

const QUICK_REF_ROWS = [
    { topic: 'Pure Recursion', rule: 'O(2^n) Time — Repeats Same Work!' },
    { topic: 'Memoization (Top-Down)', rule: 'Recursion + Cache → O(n) Time, O(n) Stack+Cache' },
    { topic: 'Tabulation (Bottom-Up)', rule: 'Loop + DP Array → O(n) Time, O(n) Array (No Stack Overflow!)' },
    { topic: '2 DP Rules', rule: 'Overlapping Subproblems + Optimal Substructure' },
];

function buildFibTree(n, useMemoCache) {
    const nodes = [];
    const edges = [];
    const memo = {};
    const seenCounts = {};
    let nextId = 0;

    function build(k, parentId) {
        const id = nextId;
        nextId += 1;
        seenCounts[k] = (seenCounts[k] || 0) + 1;

        const isCacheHit = useMemoCache && k in memo;
        const isRepeat = !useMemoCache && k >= 2 && seenCounts[k] > 1;
        const node = {
            id,
            k,
            parentId,
            isCacheHit,
            isRepeat,
            children: [],
        };
        nodes.push(node);
        if (parentId !== null) edges.push({ from: parentId, to: id });

        if (isCacheHit) {
            node.val = memo[k];
            return node;
        }
        if (k <= 1) {
            node.val = k;
            if (useMemoCache) memo[k] = k;
            return node;
        }
        const left = build(k - 1, id);
        const right = build(k - 2, id);
        node.children = [left, right];
        node.val = left.val + right.val;
        if (useMemoCache) memo[k] = node.val;
        return node;
    }

    const root = build(n, null);

    // Assign x, y coordinates
    let leafIdx = 0;
    const totalLeaves = nodes.filter((nd) => nd.children.length === 0).length;
    const width = 350;
    const stepX = totalLeaves > 1 ? (width - 40) / (totalLeaves - 1) : 0;

    function layout(node, depth) {
        node.y = 22 + depth * 28;
        if (node.children.length === 0) {
            node.x = totalLeaves === 1 ? width / 2 : 20 + leafIdx * stepX;
            leafIdx += 1;
            return node.x;
        }
        const lx = layout(node.children[0], depth + 1);
        const rx = layout(node.children[1], depth + 1);
        node.x = (lx + rx) / 2;
        return node.x;
    }

    layout(root, 0);

    // Build step-by-step trace
    const steps = [
        {
            visibleCount: 1,
            activeNode: 0,
            memoSnap: {},
            line: 1,
            msg: `Start fib(${n})! Watch every function call appear.`,
        },
    ];

    const runningMemo = {};
    for (let i = 0; i < nodes.length; i += 1) {
        const nd = nodes[i];
        if (useMemoCache && !nd.isCacheHit) {
            runningMemo[nd.k] = nd.val;
        }
        steps.push({
            visibleCount: i + 1,
            activeNode: nd.id,
            memoSnap: { ...runningMemo },
            line: nd.isCacheHit ? 3 : nd.k <= 1 ? 2 : 4,
            msg: nd.isCacheHit
                ? `CACHE HIT! fib(${nd.k}) = ${nd.val} read from sticky note in O(1)!`
                : nd.isRepeat
                ? `REPEATED WORK! Computing fib(${nd.k}) all over again!`
                : `Call fib(${nd.k}) -> ${nd.val}`,
        });
    }

    return { nodes, edges, steps };
}

function buildTabulationTrace(n) {
    const dp = Array(n + 1).fill(null);
    dp[0] = 0;
    dp[1] = 1;
    const steps = [
        {
            dp: [...dp],
            activeIdx: 1,
            prev2: 0,
            prev1: 1,
            line: 2,
            msg: 'Base cases filled: dp[0] = 0, dp[1] = 1. Now walk forward!',
        },
    ];
    for (let i = 2; i <= n; i += 1) {
        dp[i] = dp[i - 1] + dp[i - 2];
        steps.push({
            dp: [...dp],
            activeIdx: i,
            prev2: dp[i - 2],
            prev1: dp[i - 1],
            line: 4,
            msg: `dp[${i}] = dp[${i - 1}] (${dp[i - 1]}) + dp[${i - 2}] (${dp[i - 2]}) = ${dp[i]}!`,
        });
    }
    return steps;
}

export default function DsaDpIntroMemoTabVisualizer() {
    const [activeTab, setActiveTab] = useState('recursion');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 14.1 ready: See Pure Recursion explode, prune it with Memoization, or build bottom-up!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1 & 2 shared n (4, 5, 6)
    const [fibN, setFibN] = useState(5);
    const [recStep, setRecStep] = useState(0);
    const [isPlayingRec, setIsPlayingRec] = useState(false);

    const [memoStep, setMemoStep] = useState(0);
    const [isPlayingMemo, setIsPlayingMemo] = useState(false);

    const recData = useMemo(() => buildFibTree(fibN, false), [fibN]);
    const memoData = useMemo(() => buildFibTree(fibN, true), [fibN]);

    const curRec = recData.steps[Math.min(recStep, recData.steps.length - 1)];
    const curMemo = memoData.steps[Math.min(memoStep, memoData.steps.length - 1)];

    useEffect(() => {
        if (!isPlayingRec) return undefined;
        const t = setTimeout(() => {
            if (recStep < recData.steps.length - 1) {
                const next = recStep + 1;
                setRecStep(next);
                appendTrace(recData.steps[next].msg);
            } else {
                setIsPlayingRec(false);
            }
        }, 550);
        return () => clearTimeout(t);
    }, [isPlayingRec, recStep, recData]);

    useEffect(() => {
        if (!isPlayingMemo) return undefined;
        const t = setTimeout(() => {
            if (memoStep < memoData.steps.length - 1) {
                const next = memoStep + 1;
                setMemoStep(next);
                appendTrace(memoData.steps[next].msg);
            } else {
                setIsPlayingMemo(false);
            }
        }, 650);
        return () => clearTimeout(t);
    }, [isPlayingMemo, memoStep, memoData]);

    // Tab 3: Tabulation
    const [tabN, setTabN] = useState(6);
    const [tabStep, setTabStep] = useState(0);
    const [isPlayingTab, setIsPlayingTab] = useState(false);
    const [playableFill, setPlayableFill] = useState(false);
    const [userDp, setUserDp] = useState(() => {
        const arr = Array(7).fill(null);
        arr[0] = 0;
        arr[1] = 1;
        return arr;
    });

    const tabTrace = useMemo(() => buildTabulationTrace(tabN), [tabN]);
    const curTab = tabTrace[Math.min(tabStep, tabTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingTab || playableFill) return undefined;
        const t = setTimeout(() => {
            if (tabStep < tabTrace.length - 1) {
                const next = tabStep + 1;
                setTabStep(next);
                appendTrace(tabTrace[next].msg);
            } else {
                setIsPlayingTab(false);
            }
        }, 850);
        return () => clearTimeout(t);
    }, [isPlayingTab, playableFill, tabStep, tabTrace]);

    const resetTabulation = (nextN = tabN) => {
        setIsPlayingTab(false);
        setTabStep(0);
        const arr = Array(nextN + 1).fill(null);
        arr[0] = 0;
        arr[1] = 1;
        setUserDp(arr);
    };

    const handleUserBoxClick = (idx) => {
        if (!playableFill) return;
        const nextEmpty = userDp.findIndex((v) => v === null);
        if (idx !== nextEmpty) {
            appendTrace(`Fill left-to-right! Click dp[${nextEmpty}] next.`);
            return;
        }
        const nextVal = userDp[idx - 1] + userDp[idx - 2];
        const nextArr = [...userDp];
        nextArr[idx] = nextVal;
        setUserDp(nextArr);
        appendTrace(`Filled dp[${idx}] = ${userDp[idx - 1]} + ${userDp[idx - 2]} = ${nextVal}!`);
    };

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'recursion') {
            return [
                'int fib(int n) {',
                '    if (n <= 1) return n;',
                '    // No memory! Recomputes same subtrees:',
                '    return fib(n - 1) + fib(n - 2);',
                '}',
            ];
        }
        if (activeTab === 'memo') {
            return [
                'int fibMemo(int n, vector<int>& memo) {',
                '    if (n <= 1) return n;',
                '    if (memo[n] != -1) return memo[n]; // CACHE HIT!',
                '    return memo[n] = fibMemo(n-1, memo) + fibMemo(n-2, memo);',
                '}',
            ];
        }
        return [
            'vector<int> dp(n + 1, 0);',
            'dp[0] = 0; dp[1] = 1; // Base cases',
            'for (int i = 2; i <= n; i++)',
            '    dp[i] = dp[i - 1] + dp[i - 2]; // Bottom-up!',
            'return dp[n];',
        ];
    })();

    const activeLine =
        activeTab === 'recursion' ? curRec.line : activeTab === 'memo' ? curMemo.line : curTab.line;
    const isErrorLine =
        activeTab === 'recursion' && recData.nodes[curRec.activeNode]?.isRepeat;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const dispDp = playableFill ? userDp : curTab.dp;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 14.1
                    </span>
                    {[
                        { id: 'recursion', label: '1. Slow Recursion (Repeat Trap!)', icon: <GitFork className="w-3.5 h-3.5" /> },
                        { id: 'memo', label: '2. Memoization (Sticky-Note Cache)', icon: <StickyNote className="w-3.5 h-3.5" /> },
                        { id: 'tabulation', label: '3. Tabulation (Bottom-Up Table)', icon: <Table className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingRec(false);
                                setIsPlayingMemo(false);
                                setIsPlayingTab(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ dp_intro_memo_tab.cpp</span>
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
                    {activeTab === 'recursion' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex items-center gap-1.5">
                                    <span className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8]">Compute fib(n):</span>
                                    {[4, 5, 6].map((n) => (
                                        <button
                                            key={n}
                                            type="button"
                                            onClick={() => {
                                                setFibN(n);
                                                setRecStep(0);
                                                setMemoStep(0);
                                                setIsPlayingRec(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                fibN === n
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            n = {n}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setRecStep((s) => (s >= recData.steps.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({recStep + 1}/{recData.steps.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingRec((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingRec ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingRec(false);
                                            setRecStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <svg viewBox="0 0 350 185" className="w-full max-w-[360px] mx-auto select-none">
                                {recData.edges
                                    .filter((e) => e.to < curRec.visibleCount)
                                    .map((e, idx) => {
                                        const p = recData.nodes[e.from];
                                        const c = recData.nodes[e.to];
                                        return (
                                            <line key={idx} x1={p.x} y1={p.y} x2={c.x} y2={c.y} stroke="#94A3B8" strokeOpacity="0.5" strokeWidth="1.5" />
                                        );
                                    })}
                                {recData.nodes.slice(0, curRec.visibleCount).map((nd) => {
                                    const isAct = nd.id === curRec.activeNode;
                                    return (
                                        <g key={nd.id}>
                                            <circle
                                                cx={nd.x}
                                                cy={nd.y}
                                                r="10"
                                                fill={nd.isRepeat ? '#E11D48' : isAct ? '#134E4A' : '#0D181B'}
                                                stroke={isAct ? '#2DD4BF' : nd.isRepeat ? '#FDA4AF' : '#94A3B8'}
                                                strokeWidth={isAct ? '2.5' : '1.5'}
                                            />
                                            <text x={nd.x} y={nd.y + 3} textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                                                f({nd.k})
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>

                            <div className="mt-2 flex flex-wrap items-center justify-between gap-2 text-xs font-mono font-bold">
                                <span className="px-2.5 py-1 rounded-lg bg-rose-50 text-rose-800 border border-rose-300 dark:bg-rose-500/15 dark:text-rose-300">
                                    Total Calls: {curRec.visibleCount} / {recData.nodes.length}
                                </span>
                                <span className="text-[#475569] dark:text-[#94A3B8]">{curRec.msg}</span>
                            </div>
                        </div>
                    )}

                    {activeTab === 'memo' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex items-center gap-1.5">
                                    {[4, 5, 6].map((n) => (
                                        <button
                                            key={n}
                                            type="button"
                                            onClick={() => {
                                                setFibN(n);
                                                setMemoStep(0);
                                                setRecStep(0);
                                                setIsPlayingMemo(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                fibN === n
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            n = {n}
                                        </button>
                                    ))}
                                    <span className="px-2 py-1 rounded-lg text-[11px] font-mono font-bold bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]">
                                        {recData.nodes.length} calls → {memoData.nodes.length} calls!
                                    </span>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setMemoStep((s) => (s >= memoData.steps.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({memoStep + 1}/{memoData.steps.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingMemo((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingMemo ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingMemo(false);
                                            setMemoStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <svg viewBox="0 0 350 155" className="w-full max-w-[350px] mx-auto select-none">
                                {memoData.edges
                                    .filter((e) => e.to < curMemo.visibleCount)
                                    .map((e, idx) => {
                                        const p = memoData.nodes[e.from];
                                        const c = memoData.nodes[e.to];
                                        return (
                                            <line key={idx} x1={p.x} y1={p.y} x2={c.x} y2={c.y} stroke="#94A3B8" strokeOpacity="0.5" strokeWidth="1.5" />
                                        );
                                    })}
                                {memoData.nodes.slice(0, curMemo.visibleCount).map((nd) => {
                                    const isAct = nd.id === curMemo.activeNode;
                                    return (
                                        <g key={nd.id}>
                                            <circle
                                                cx={nd.x}
                                                cy={nd.y}
                                                r="11"
                                                fill={nd.isCacheHit ? '#047857' : isAct ? '#134E4A' : '#0D181B'}
                                                stroke={nd.isCacheHit || isAct ? '#2DD4BF' : '#94A3B8'}
                                                strokeWidth="2"
                                            />
                                            <text x={nd.x} y={nd.y + 3} textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontFamily="monospace" fontWeight="bold">
                                                f({nd.k})
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>

                            {/* Sticky-Note Cache Strip */}
                            <div className="flex flex-wrap items-center gap-1.5 mt-2 p-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] text-xs font-mono">
                                <span className="text-[#475569] dark:text-[#94A3B8]">memo[] Sticky Notes:</span>
                                {Array.from({ length: fibN + 1 }, (_, k) => (
                                    <span
                                        key={k}
                                        className={`px-2 py-0.5 rounded border font-bold ${
                                            k in curMemo.memoSnap
                                                ? 'bg-amber-50 border-amber-400 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                                                : 'bg-white dark:bg-[#111E22] border-[#E2E8F0] dark:border-[#1E2E33] text-slate-400'
                                        }`}
                                    >
                                        [{k}]: {k in curMemo.memoSnap ? curMemo.memoSnap[k] : '?'}
                                    </span>
                                ))}
                            </div>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curMemo.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'tabulation' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {[4, 5, 6, 7].map((n) => (
                                        <button
                                            key={n}
                                            type="button"
                                            onClick={() => {
                                                setTabN(n);
                                                resetTabulation(n);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                tabN === n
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
                                            setPlayableFill((f) => !f);
                                            resetTabulation(tabN);
                                        }}
                                        className="px-2 py-1 rounded-lg text-[11px] font-semibold border border-teal-500/40 bg-teal-50 text-[#134E4A] dark:bg-[#0D181B] dark:text-[#2DD4BF]"
                                    >
                                        {playableFill ? 'Switch: Auto-Step' : 'Playable Fill Mode'}
                                    </button>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    {!playableFill && (
                                        <>
                                            <button
                                                type="button"
                                                onClick={() => setTabStep((s) => (s >= tabTrace.length - 1 ? 0 : s + 1))}
                                                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                            >
                                                Step ({tabStep + 1}/{tabTrace.length})
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setIsPlayingTab((p) => !p)}
                                                className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                            >
                                                {isPlayingTab ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                            </button>
                                        </>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => resetTabulation(tabN)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Horizontal dp[] Table */}
                            <div className="flex flex-wrap gap-2 my-3 justify-center">
                                {dispDp.map((val, idx) => {
                                    const isCur = !playableFill && curTab.activeIdx === idx;
                                    const isSrc = !playableFill && (idx === curTab.activeIdx - 1 || idx === curTab.activeIdx - 2);
                                    return (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => handleUserBoxClick(idx)}
                                            className={`w-12 rounded-xl border-2 p-1.5 text-center font-mono transition-all ${
                                                isCur
                                                    ? 'border-[#2DD4BF] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : isSrc
                                                    ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300'
                                                    : val !== null
                                                    ? 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                                    : 'border-dashed border-slate-300 dark:border-slate-700 opacity-75 hover:border-[#2DD4BF]'
                                            } ${playableFill ? 'cursor-pointer' : 'cursor-default'}`}
                                        >
                                            <div className="text-[10px] opacity-70">dp[{idx}]</div>
                                            <div className="text-sm font-bold">{val === null ? '?' : val}</div>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Space Optimization Bonus */}
                            <div className="rounded-lg border border-amber-300 dark:border-amber-500/40 bg-amber-50/70 dark:bg-amber-500/10 p-2 text-xs font-mono mb-2">
                                <strong>Space Optimization Bonus (O(1) Space):</strong> Only keep 2 vars: <code>prev2 = {curTab.prev2}</code>, <code>prev1 = {curTab.prev1}</code>!
                            </div>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {playableFill
                                    ? 'Click the next "?" box to add the 2 previous numbers!'
                                    : curTab.msg}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Approach</th>
                                    <th className="px-3 py-1.5 font-semibold">Complexity &amp; Key Idea</th>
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
