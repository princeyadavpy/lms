import React, { useEffect, useState } from 'react';
import {
    ArrowDown,
    ArrowUp,
    Check,
    Copy,
    Layers,
    Pause,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const NODE_COORDS = [
    { idx: 0, x: 180, y: 24, parent: null },
    { idx: 1, x: 100, y: 74, parent: 0 },
    { idx: 2, x: 260, y: 74, parent: 0 },
    { idx: 3, x: 55, y: 126, parent: 1 },
    { idx: 4, x: 145, y: 126, parent: 1 },
    { idx: 5, x: 215, y: 126, parent: 2 },
    { idx: 6, x: 305, y: 126, parent: 2 },
    { idx: 7, x: 32, y: 168, parent: 3 },
];

const BUILD_PRESETS = [
    { id: 'b1', label: '[10, 20, 15, 30, 40, 50, 25]', arr: [10, 20, 15, 30, 40, 50, 25] },
    { id: 'b2', label: '[4, 1, 3, 2, 16, 9, 10, 14]', arr: [4, 1, 3, 2, 16, 9, 10, 14] },
    { id: 'b3', label: '[1, 2, 3, 4, 5, 6, 7]', arr: [1, 2, 3, 4, 5, 6, 7] },
];

const QUICK_REF_ROWS = [
    { op: 'Insert (Bubble Up)', detail: 'Put at end of array -> swap upward while beating parent | O(log n)' },
    { op: 'Delete Top (Sink Down)', detail: 'Swap root w/ last -> pop -> heapify(0) downward | O(log n)' },
    { op: 'Heapify(i)', detail: 'Fix one broken parent by swapping with stronger child downward' },
    { op: 'Build Heap', detail: 'Skip leaves; run heapify(i) from n/2 - 1 down to 0 -> O(n) total!' },
];

function buildInsertTrace(startArr, val, isMax) {
    const arr = [...startArr, val];
    const steps = [{ arr: [...arr], cur: arr.length - 1, cmp: null, done: false, msg: `Inserted ${val} at index ${arr.length - 1}.` }];
    let i = arr.length - 1;
    while (i > 0) {
        const p = Math.floor((i - 1) / 2);
        const better = isMax ? arr[i] > arr[p] : arr[i] < arr[p];
        if (!better) {
            steps.push({ arr: [...arr], cur: i, cmp: p, done: true, msg: `${arr[i]} settled below parent ${arr[p]} ✅` });
            return steps;
        }
        const tmp = arr[p];
        arr[p] = arr[i];
        arr[i] = tmp;
        steps.push({ arr: [...arr], cur: p, cmp: i, done: p === 0, msg: `Bubbled Up! Swapped ${arr[p]} with ${arr[i]} -> idx ${p}` });
        i = p;
    }
    steps[steps.length - 1].done = true;
    return steps;
}

function buildDeleteTrace(startArr, isMax) {
    if (startArr.length === 0) return [];
    const arr = [...startArr];
    const popped = arr[0];
    if (arr.length === 1) {
        return [{ arr: [], popped, cur: -1, cmp: null, done: true, msg: `Removed ${popped}. Heap is now empty.` }];
    }
    arr[0] = arr.pop();
    const steps = [{ arr: [...arr], popped, cur: 0, cmp: null, done: false, msg: `Extracted ${popped}; moved last (${arr[0]}) to root.` }];
    let i = 0;
    const n = arr.length;
    while (true) {
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        let best = i;
        if (l < n && (isMax ? arr[l] > arr[best] : arr[l] < arr[best])) best = l;
        if (r < n && (isMax ? arr[r] > arr[best] : arr[r] < arr[best])) best = r;
        if (best === i) {
            steps.push({ arr: [...arr], popped, cur: i, cmp: null, done: true, msg: `Settled at index ${i} ✅` });
            break;
        }
        const tmp = arr[i];
        arr[i] = arr[best];
        arr[best] = tmp;
        steps.push({ arr: [...arr], popped, cur: best, cmp: i, done: false, msg: `Sunk Down! Swapped ${arr[i]} with ${arr[best]} -> idx ${best}` });
        i = best;
    }
    return steps;
}

function buildBottomUpTrace(startArr) {
    const arr = [...startArr];
    const n = arr.length;
    let swaps = 0;
    const steps = [{ arr: [...arr], active: -1, swaps: 0, done: false, msg: `Start from last non-leaf index ${Math.floor(n / 2) - 1} (skip leaves!).` }];
    for (let start = Math.floor(n / 2) - 1; start >= 0; start -= 1) {
        let i = start;
        while (true) {
            const l = 2 * i + 1;
            const r = 2 * i + 2;
            let best = i;
            if (l < n && arr[l] > arr[best]) best = l;
            if (r < n && arr[r] > arr[best]) best = r;
            if (best === i) break;
            const tmp = arr[i];
            arr[i] = arr[best];
            arr[best] = tmp;
            swaps += 1;
            steps.push({
                arr: [...arr],
                active: best,
                swaps,
                done: false,
                msg: `heapify(${start}): swapped ${arr[i]} <-> ${arr[best]} (swaps=${swaps})`,
            });
            i = best;
        }
    }
    steps.push({ arr: [...arr], active: -1, swaps, done: true, msg: `VALID HEAP BUILT in ${swaps} swap(s)!` });
    return steps;
}

export default function DsaHeapOperationsVisualizer() {
    const [activeTab, setActiveTab] = useState('insert'); // 'insert' | 'delete' | 'build'
    const [copied, setCopied] = useState(false);

    // Tab 1: Insert
    const [isMax, setIsMax] = useState(true);
    const [insBase, setInsBase] = useState([50, 30, 40, 10, 20, 35]);
    const [insTrace, setInsTrace] = useState(() => buildInsertTrace([50, 30, 40, 10, 20, 35], 60, true));
    const [insStep, setInsStep] = useState(0);
    const [isPlayingIns, setIsPlayingIns] = useState(false);

    // Tab 2: Delete Top
    const [delArr, setDelArr] = useState([60, 30, 50, 10, 20, 35, 40]);
    const [extracted, setExtracted] = useState([]);
    const [delTrace, setDelTrace] = useState(() => buildDeleteTrace([60, 30, 50, 10, 20, 35, 40], true));
    const [delStep, setDelStep] = useState(0);
    const [isPlayingDel, setIsPlayingDel] = useState(false);

    // Tab 3: Build Heap
    const [buildPreset, setBuildPreset] = useState(BUILD_PRESETS[0]);
    const [buildStep, setBuildStep] = useState(0);
    const [isPlayingBuild, setIsPlayingBuild] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Heap Operations ready! Insert bubbles up, Delete sinks down, Build Heap works bottom-up.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const curIns = insTrace[Math.min(insStep, insTrace.length - 1)];
    const curDel = delTrace[Math.min(delStep, Math.max(0, delTrace.length - 1))];
    const buildTrace = buildBottomUpTrace(buildPreset.arr);
    const curBuild = buildTrace[Math.min(buildStep, buildTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingIns || activeTab !== 'insert') return undefined;
        const t = setTimeout(() => {
            if (insStep >= insTrace.length - 1) {
                setIsPlayingIns(false);
                return;
            }
            const next = insStep + 1;
            setInsStep(next);
            appendTrace(insTrace[next].msg);
        }, 650);
        return () => clearTimeout(t);
    }, [isPlayingIns, activeTab, insStep, insTrace]);

    useEffect(() => {
        if (!isPlayingDel || activeTab !== 'delete') return undefined;
        const t = setTimeout(() => {
            if (delStep >= delTrace.length - 1) {
                setIsPlayingDel(false);
                return;
            }
            const next = delStep + 1;
            setDelStep(next);
            appendTrace(delTrace[next].msg);
        }, 650);
        return () => clearTimeout(t);
    }, [isPlayingDel, activeTab, delStep, delTrace]);

    useEffect(() => {
        if (!isPlayingBuild || activeTab !== 'build') return undefined;
        const t = setTimeout(() => {
            if (buildStep >= buildTrace.length - 1) {
                setIsPlayingBuild(false);
                return;
            }
            const next = buildStep + 1;
            setBuildStep(next);
            appendTrace(buildTrace[next].msg);
        }, 650);
        return () => clearTimeout(t);
    }, [isPlayingBuild, activeTab, buildStep, buildTrace]);

    const triggerInsert = (val) => {
        const base = isMax ? [50, 30, 40, 10, 20, 35] : [10, 20, 15, 30, 40, 50];
        setInsBase(base);
        const tr = buildInsertTrace(base, val, isMax);
        setInsTrace(tr);
        setInsStep(0);
        setIsPlayingIns(true);
        appendTrace(tr[0].msg);
    };

    const triggerPopTop = () => {
        const current = curDel?.arr?.length ? curDel.arr : delArr;
        if (current.length === 0) return;
        const tr = buildDeleteTrace(current, true);
        setDelArr(current);
        setDelTrace(tr);
        setDelStep(0);
        setExtracted((e) => [...e, current[0]]);
        setIsPlayingDel(true);
        appendTrace(tr[0].msg);
    };

    const codeLines = (() => {
        if (activeTab === 'insert') {
            return [
                'arr.push_back(val); int i = arr.size() - 1;',
                'while (i > 0) {',
                '    int p = (i - 1) / 2;',
                isMax ? '    if (arr[i] > arr[p]) { swap(arr[i], arr[p]); i = p; }' : '    if (arr[i] < arr[p]) { swap(arr[i], arr[p]); i = p; }',
                '    else break;',
                '}',
            ];
        }
        if (activeTab === 'delete') {
            return [
                'int top = arr[0]; arr[0] = arr.back(); arr.pop_back();',
                'heapify(arr, 0); // Sink down to restore heap!',
            ];
        }
        return [
            'for (int i = n / 2 - 1; i >= 0; i--) {',
            '    heapify(arr, n, i); // O(n) total!',
            '}',
        ];
    })();

    const activeLine = activeTab === 'insert' ? 4 : activeTab === 'delete' ? 2 : 2;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const renderHeapSvgAndArray = (arr, highlightIdx = -1, leafStartIdx = 999) => (
        <div className="space-y-2">
            <svg viewBox="0 0 360 180" className="w-full max-w-[360px] mx-auto">
                {NODE_COORDS.map((nc) => {
                    if (nc.idx >= arr.length || nc.parent === null) return null;
                    return (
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
                    );
                })}
                {NODE_COORDS.map((nc) => {
                    if (nc.idx >= arr.length) return null;
                    const isAct = nc.idx === highlightIdx;
                    const isLeaf = nc.idx >= leafStartIdx;
                    return (
                        <g key={`n-${nc.idx}`} opacity={isLeaf ? 0.6 : 1}>
                            <circle
                                cx={nc.x}
                                cy={nc.y}
                                r="15"
                                fill={isAct ? '#047857' : '#0D181B'}
                                stroke={isAct ? '#2DD4BF' : '#334155'}
                                strokeWidth="2.5"
                            />
                            <text x={nc.x} y={nc.y + 4} textAnchor="middle" fill="#F8FAFC" fontSize="11" fontFamily="monospace" fontWeight="bold">
                                {arr[nc.idx]}
                            </text>
                        </g>
                    );
                })}
            </svg>
            <div className="flex flex-wrap gap-1 justify-center font-mono text-xs">
                {arr.map((v, idx) => (
                    <div
                        key={idx}
                        className={`w-10 rounded border p-1 text-center font-bold ${
                            idx === highlightIdx
                                ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                : 'border-[#E2E8F0] dark:border-[#1E2E33]'
                        }`}
                    >
                        <div className="text-[9px] opacity-65">[{idx}]</div>
                        {v}
                    </div>
                ))}
            </div>
        </div>
    );

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 11.2
                    </span>
                    {[
                        { id: 'insert', label: '1. Insert (Bubble Up!)', icon: <ArrowUp className="w-3.5 h-3.5" /> },
                        { id: 'delete', label: '2. Delete Top (Sink Down!)', icon: <ArrowDown className="w-3.5 h-3.5" /> },
                        { id: 'build', label: '3. Build Heap (Bottom-Up Magic)', icon: <Layers className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingIns(false);
                                setIsPlayingDel(false);
                                setIsPlayingBuild(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ heap_operations.cpp</span>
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

                {/* Right Panel */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'insert' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const nextMax = !isMax;
                                            setIsMax(nextMax);
                                            const base = nextMax ? [50, 30, 40, 10, 20, 35] : [10, 20, 15, 30, 40, 50];
                                            setInsBase(base);
                                            setInsTrace(buildInsertTrace(base, nextMax ? 60 : 5, nextMax));
                                            setInsStep(0);
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isMax ? 'Max-Heap' : 'Min-Heap'}
                                    </button>
                                    {[60, 45, 12, 99].map((v) => (
                                        <button
                                            key={v}
                                            type="button"
                                            onClick={() => triggerInsert(v)}
                                            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            +{v}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setInsStep((s) => (s >= insTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2 py-1 rounded-lg text-xs font-semibold border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        Step ({insStep + 1}/{insTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingIns((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingIns ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingIns(false);
                                            setInsTrace(buildInsertTrace(insBase, isMax ? 60 : 5, isMax));
                                            setInsStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                            {renderHeapSvgAndArray(curIns.arr, curIns.cur)}
                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curIns.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'delete' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <button
                                    type="button"
                                    onClick={triggerPopTop}
                                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    Pop Top (Extract Max)
                                </button>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setDelStep((s) => (s >= delTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2 py-1 rounded-lg text-xs font-semibold border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        Step ({delStep + 1}/{Math.max(1, delTrace.length)})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingDel((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingDel ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingDel(false);
                                            const init = [60, 30, 50, 10, 20, 35, 40];
                                            setDelArr(init);
                                            setExtracted([]);
                                            setDelTrace(buildDeleteTrace(init, true));
                                            setDelStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                            {renderHeapSvgAndArray(curDel?.arr || [], curDel?.cur ?? -1)}
                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curDel?.msg || 'Heap empty!'} | Extracted: [{extracted.join(', ')}]
                            </div>
                        </div>
                    )}

                    {activeTab === 'build' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {BUILD_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setBuildPreset(p);
                                                setBuildStep(0);
                                                setIsPlayingBuild(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                buildPreset.id === p.id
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
                                        onClick={() => setBuildStep((s) => (s >= buildTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({buildStep + 1}/{buildTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingBuild((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingBuild ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingBuild(false);
                                            setBuildStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                            {renderHeapSvgAndArray(
                                curBuild.arr,
                                curBuild.active,
                                curBuild.done ? 999 : Math.floor(curBuild.arr.length / 2)
                            )}
                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curBuild.msg} (Swaps: {curBuild.swaps})
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Operation</th>
                                    <th className="px-3 py-1.5 font-semibold">How It Works &amp; Complexity</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.op}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.op}</td>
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
