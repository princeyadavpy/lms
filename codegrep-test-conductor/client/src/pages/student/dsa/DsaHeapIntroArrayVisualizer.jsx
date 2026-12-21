import React, { useEffect, useState } from 'react';
import {
    Calculator,
    Check,
    Copy,
    Crown,
    Pause,
    Play,
    RotateCcw,
    ShieldCheck,
    Terminal,
} from 'lucide-react';

const NODE_COORDS = [
    { idx: 0, x: 180, y: 26, parent: null },
    { idx: 1, x: 100, y: 78, parent: 0 },
    { idx: 2, x: 260, y: 78, parent: 0 },
    { idx: 3, x: 55, y: 132, parent: 1 },
    { idx: 4, x: 145, y: 132, parent: 1 },
    { idx: 5, x: 215, y: 132, parent: 2 },
    { idx: 6, x: 305, y: 132, parent: 2 },
];

const HEAP_PRESETS = {
    max: [50, 30, 40, 10, 20, 35, 25],
    min: [10, 20, 15, 30, 40, 50, 25],
};

const CHECKER_CHALLENGES = [
    { id: 'valid', label: 'Valid Max-Heap', arr: [50, 30, 40, 10, 20, 35, 25] },
    { id: 'order', label: 'Order Broken', arr: [50, 65, 40, 10, 20, 35, 25] },
    { id: 'shape', label: 'Shape Broken (Gap!)', arr: [50, 30, 40, null, 20, 35, 25] },
];

const QUICK_REF_ROWS = [
    { item: 'Complete Tree', detail: 'Filled top-to-bottom, left-to-right with zero gaps in array' },
    { item: 'Max-Heap / Min-Heap', detail: 'Parent >= Children (Max on top) | Parent <= Children (Min on top)' },
    { item: '0-Based Formulas', detail: 'parent = (i - 1) / 2, left = 2i + 1, right = 2i + 2' },
    { item: '1-Based Formulas', detail: 'parent = i / 2, left = 2i, right = 2i + 1 (Peek Top: O(1))' },
];

function buildEdgeChecks(arr, isMax) {
    const checks = [];
    for (let i = 0; i < arr.length; i += 1) {
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        if (l < arr.length) {
            const ok = isMax ? arr[i] >= arr[l] : arr[i] <= arr[l];
            checks.push({ p: i, c: l, ok, op: isMax ? '>=' : '<=' });
        }
        if (r < arr.length) {
            const ok = isMax ? arr[i] >= arr[r] : arr[i] <= arr[r];
            checks.push({ p: i, c: r, ok, op: isMax ? '>=' : '<=' });
        }
    }
    return checks;
}

function checkHeapHealth(arr) {
    let seenNull = false;
    let gapIdx = -1;
    for (let i = 0; i < arr.length; i += 1) {
        if (arr[i] === null) seenNull = true;
        else if (seenNull && gapIdx === -1) gapIdx = i;
    }
    let brokenOrderIdx = -1;
    for (let i = 1; i < arr.length; i += 1) {
        if (arr[i] === null) continue;
        const p = Math.floor((i - 1) / 2);
        if (arr[p] === null || arr[p] < arr[i]) {
            brokenOrderIdx = i;
            break;
        }
    }
    return { shapeOk: gapIdx === -1, gapIdx, orderOk: brokenOrderIdx === -1, brokenOrderIdx };
}

export default function DsaHeapIntroArrayVisualizer() {
    const [activeTab, setActiveTab] = useState('boss'); // 'boss' | 'formulas' | 'checker'
    const [copied, setCopied] = useState(false);

    // Tab 1: Min vs Max Heap
    const [heapKind, setHeapKind] = useState('max'); // 'max' | 'min'
    const [edgeStep, setEdgeStep] = useState(0);
    const [isPlayingEdge, setIsPlayingEdge] = useState(false);

    // Tab 2: Tree <-> Array Formulas
    const [oneBased, setOneBased] = useState(false);
    const [selectedZeroIdx, setSelectedZeroIdx] = useState(1);

    // Tab 3: Playable Heap Checker
    const [checkerArr, setCheckerArr] = useState(CHECKER_CHALLENGES[1].arr);
    const [selectedCheckIdx, setSelectedCheckIdx] = useState(1);

    const [traceLogs, setTraceLogs] = useState([
        'Heap Pyramid ready! Every row fills left-to-right so no pointers are needed.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const bossArr = HEAP_PRESETS[heapKind];
    const edgeChecks = buildEdgeChecks(bossArr, heapKind === 'max');
    const curEdge = edgeChecks[Math.min(edgeStep, edgeChecks.length - 1)];

    useEffect(() => {
        if (!isPlayingEdge || activeTab !== 'boss') return undefined;
        const t = setTimeout(() => {
            if (edgeStep >= edgeChecks.length - 1) {
                setIsPlayingEdge(false);
                return;
            }
            const next = edgeStep + 1;
            setEdgeStep(next);
            const c = edgeChecks[next];
            appendTrace(`Check ${bossArr[c.p]} ${c.op} ${bossArr[c.c]} -> ${c.ok ? 'OK ✓' : 'VIOLATION ❌'}`);
        }, 600);
        return () => clearTimeout(t);
    }, [isPlayingEdge, activeTab, edgeStep, edgeChecks, bossArr]);

    const dispIdx = oneBased ? selectedZeroIdx + 1 : selectedZeroIdx;
    const pZero = selectedZeroIdx === 0 ? null : Math.floor((selectedZeroIdx - 1) / 2);
    const lZero = 2 * selectedZeroIdx + 1 < 7 ? 2 * selectedZeroIdx + 1 : null;
    const rZero = 2 * selectedZeroIdx + 2 < 7 ? 2 * selectedZeroIdx + 2 : null;

    const health = checkHeapHealth(checkerArr);

    const codeLines = (() => {
        if (activeTab === 'boss') {
            return heapKind === 'max'
                ? [
                      '// Max-Heap: Parent >= Children',
                      'int topBoss = arr[0]; // Instant O(1) Peek!',
                      'bool ok = (arr[p] >= arr[left]) && (arr[p] >= arr[right]);',
                  ]
                : [
                      '// Min-Heap: Parent <= Children',
                      'int topBoss = arr[0]; // Instant O(1) Peek!',
                      'bool ok = (arr[p] <= arr[left]) && (arr[p] <= arr[right]);',
                  ];
        }
        if (activeTab === 'formulas') {
            return oneBased
                ? [
                      '// 1-Based Indexing (index 1..n)',
                      'int parent(int i) { return i / 2; }',
                      'int left(int i)   { return 2 * i; }',
                      'int right(int i)  { return 2 * i + 1; }',
                  ]
                : [
                      '// 0-Based Indexing (index 0..n-1)',
                      'int parent(int i) { return (i - 1) / 2; }',
                      'int left(int i)   { return 2 * i + 1; }',
                      'int right(int i)  { return 2 * i + 2; }',
                  ];
        }
        return [
            '// Valid Max-Heap = Complete Tree + Order Rule',
            'if (arr[i] == NULL && arr[i+1] != NULL) return false; // Gap!',
            'if (arr[(i - 1) / 2] < arr[i]) return false; // Order broken!',
        ];
    })();

    const activeLine = activeTab === 'checker' && !health.orderOk ? 3 : 2;
    const isErrorLine = activeTab === 'checker' && (!health.shapeOk || !health.orderOk);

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
                        MODULE 11.1
                    </span>
                    {[
                        { id: 'boss', label: '1. Min vs Max Heap (Who Is the Boss?)', icon: <Crown className="w-3.5 h-3.5" /> },
                        { id: 'formulas', label: '2. Tree ↔ Array Magic Formulas', icon: <Calculator className="w-3.5 h-3.5" /> },
                        { id: 'checker', label: '3. Playable Heap Checker', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingEdge(false);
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
                {/* Left Panel */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ heap_array_intro.cpp</span>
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
                    {activeTab === 'boss' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex gap-1.5">
                                    {['max', 'min'].map((k) => (
                                        <button
                                            key={k}
                                            type="button"
                                            onClick={() => {
                                                setHeapKind(k);
                                                setEdgeStep(0);
                                                setIsPlayingEdge(false);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                                                heapKind === k
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {k === 'max' ? 'Max-Heap' : 'Min-Heap'}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setEdgeStep((s) => (s >= edgeChecks.length - 1 ? 0 : s + 1))}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({edgeStep + 1}/{edgeChecks.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingEdge((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingEdge ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingEdge(false);
                                            setEdgeStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <svg viewBox="0 0 360 154" className="w-full max-w-[360px] mx-auto">
                                {NODE_COORDS.map((nc) =>
                                    nc.parent !== null ? (
                                        <line
                                            key={`e-${nc.idx}`}
                                            x1={NODE_COORDS[nc.parent].x}
                                            y1={NODE_COORDS[nc.parent].y}
                                            x2={nc.x}
                                            y2={nc.y}
                                            stroke="currentColor"
                                            strokeOpacity="0.25"
                                            strokeWidth="2"
                                        />
                                    ) : null
                                )}
                                {NODE_COORDS.map((nc) => {
                                    const active = curEdge.p === nc.idx || curEdge.c === nc.idx;
                                    return (
                                        <g key={`n-${nc.idx}`}>
                                            <circle
                                                cx={nc.x}
                                                cy={nc.y}
                                                r="16"
                                                fill={active ? '#047857' : '#0D181B'}
                                                stroke={active ? '#2DD4BF' : '#334155'}
                                                strokeWidth="2.5"
                                            />
                                            <text
                                                x={nc.x}
                                                y={nc.y + 4}
                                                textAnchor="middle"
                                                fill="#F8FAFC"
                                                fontSize="11"
                                                fontFamily="monospace"
                                                fontWeight="bold"
                                            >
                                                {bossArr[nc.idx]}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>

                            <div className="grid grid-cols-7 gap-1 mb-2 font-mono text-xs text-center">
                                {bossArr.map((v, idx) => (
                                    <div
                                        key={idx}
                                        className={`rounded border p-1 font-bold ${
                                            idx === 0
                                                ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                : 'border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        <div className="text-[9px] opacity-65">[{idx}]</div>
                                        {v}
                                    </div>
                                ))}
                            </div>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                👑 Top Boss arr[0] = {bossArr[0]} (O(1) Peek!) | Check: {bossArr[curEdge.p]} {curEdge.op} {bossArr[curEdge.c]} ✓
                            </div>
                        </div>
                    )}

                    {activeTab === 'formulas' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <span className="text-xs font-semibold text-[#134E4A] dark:text-[#2DD4BF]">
                                    Click Any Node or Array Cell:
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setOneBased((o) => !o)}
                                    className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    {oneBased ? 'Mode: 1-Based Indexing' : 'Mode: 0-Based Indexing'}
                                </button>
                            </div>

                            <svg viewBox="0 0 360 154" className="w-full max-w-[360px] mx-auto select-none">
                                {NODE_COORDS.map((nc) =>
                                    nc.parent !== null ? (
                                        <line
                                            key={`fe-${nc.idx}`}
                                            x1={NODE_COORDS[nc.parent].x}
                                            y1={NODE_COORDS[nc.parent].y}
                                            x2={nc.x}
                                            y2={nc.y}
                                            stroke="currentColor"
                                            strokeOpacity="0.25"
                                            strokeWidth="2"
                                        />
                                    ) : null
                                )}
                                {NODE_COORDS.map((nc) => {
                                    const fill =
                                        nc.idx === selectedZeroIdx
                                            ? '#134E4A'
                                            : nc.idx === pZero
                                            ? '#D97706'
                                            : nc.idx === lZero
                                            ? '#0284C7'
                                            : nc.idx === rZero
                                            ? '#047857'
                                            : '#0D181B';
                                    return (
                                        <g
                                            key={`fn-${nc.idx}`}
                                            onClick={() => setSelectedZeroIdx(nc.idx)}
                                            className="cursor-pointer"
                                        >
                                            <circle cx={nc.x} cy={nc.y} r="16" fill={fill} stroke="#2DD4BF" strokeWidth={nc.idx === selectedZeroIdx ? '2.5' : '1'} />
                                            <text x={nc.x} y={nc.y + 4} textAnchor="middle" fill="#F8FAFC" fontSize="11" fontFamily="monospace" fontWeight="bold">
                                                {HEAP_PRESETS.max[nc.idx]}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>

                            <div className="grid grid-cols-7 gap-1 mb-2 font-mono text-xs text-center">
                                {HEAP_PRESETS.max.map((v, idx) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => setSelectedZeroIdx(idx)}
                                        className={`rounded border p-1 font-bold ${
                                            idx === selectedZeroIdx
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        <div className="text-[9px] opacity-65">[{oneBased ? idx + 1 : idx}]</div>
                                        {v}
                                    </button>
                                ))}
                            </div>

                            <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2 text-xs font-mono">
                                i = {dispIdx} → Parent:{' '}
                                <strong>{pZero !== null ? (oneBased ? pZero + 1 : pZero) : 'None (Root)'}</strong> | Left:{' '}
                                <strong>{lZero !== null ? (oneBased ? lZero + 1 : lZero) : 'Out of bounds'}</strong> | Right:{' '}
                                <strong>{rZero !== null ? (oneBased ? rZero + 1 : rZero) : 'Out of bounds'}</strong>
                            </div>
                        </div>
                    )}

                    {activeTab === 'checker' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {CHECKER_CHALLENGES.map((ch) => (
                                        <button
                                            key={ch.id}
                                            type="button"
                                            onClick={() => {
                                                setCheckerArr([...ch.arr]);
                                                setSelectedCheckIdx(1);
                                            }}
                                            className="px-2 py-1 rounded-lg text-[11px] font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        >
                                            {ch.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex gap-1 text-xs font-mono">
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setCheckerArr((prev) => {
                                                const next = [...prev];
                                                if (next[selectedCheckIdx] !== null) next[selectedCheckIdx] -= 5;
                                                return next;
                                            })
                                        }
                                        className="px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        -5
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setCheckerArr((prev) => {
                                                const next = [...prev];
                                                if (next[selectedCheckIdx] !== null) next[selectedCheckIdx] += 5;
                                                return next;
                                            })
                                        }
                                        className="px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        +5
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (selectedCheckIdx === 0) return;
                                            const p = Math.floor((selectedCheckIdx - 1) / 2);
                                            setCheckerArr((prev) => {
                                                const next = [...prev];
                                                const tmp = next[p];
                                                next[p] = next[selectedCheckIdx];
                                                next[selectedCheckIdx] = tmp;
                                                return next;
                                            });
                                        }}
                                        className="px-2 py-1 rounded font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Swap Parent
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-7 gap-1 mb-2.5 font-mono text-xs text-center">
                                {checkerArr.map((v, idx) => (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => setSelectedCheckIdx(idx)}
                                        className={`rounded-lg border-2 p-2 font-bold ${
                                            idx === selectedCheckIdx
                                                ? 'border-[#2DD4BF] bg-[#134E4A] text-white dark:text-[#2DD4BF]'
                                                : 'border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        <div className="text-[9px] opacity-65">[{idx}]</div>
                                        {v ?? 'GAP'}
                                    </button>
                                ))}
                            </div>

                            <div
                                className={`rounded-lg border p-2 text-xs font-mono font-bold ${
                                    health.shapeOk && health.orderOk
                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                        : 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                }`}
                            >
                                {health.shapeOk && health.orderOk
                                    ? '✅ VALID HEAP! Shape: OK | Order: OK'
                                    : !health.shapeOk
                                    ? `❌ SHAPE BROKEN: Gap before index ${health.gapIdx}!`
                                    : `❌ ORDER BROKEN at index ${health.brokenOrderIdx} (${checkerArr[health.brokenOrderIdx]} > parent ${checkerArr[Math.floor((health.brokenOrderIdx - 1) / 2)]})!`}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Heap Rule</th>
                                    <th className="px-3 py-1.5 font-semibold">Formula &amp; Meaning</th>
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
