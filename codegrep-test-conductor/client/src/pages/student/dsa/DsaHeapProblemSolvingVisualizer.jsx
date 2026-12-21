import React, { useEffect, useState } from 'react';
import {
    Check,
    Copy,
    Crown,
    GitMerge,
    Pause,
    Play,
    RotateCcw,
    Scale,
    Terminal,
} from 'lucide-react';

const TOPK_PRESETS = [
    { id: 't1', label: '[3, 2, 1, 5, 6, 4]', arr: [3, 2, 1, 5, 6, 4] },
    { id: 't2', label: '[12, 5, 787, 1, 23, 99, 45]', arr: [12, 5, 787, 1, 23, 99, 45] },
];

const MERGEK_PRESETS = [
    { id: 'm1', label: '[1,4,5] [1,3,4] [2,6]', lists: [[1, 4, 5], [1, 3, 4], [2, 6]] },
    { id: 'm2', label: '[2,7,10] [1,5,9] [3,4,8]', lists: [[2, 7, 10], [1, 5, 9], [3, 4, 8]] },
];

const STREAM_PRESET = [5, 15, 1, 3, 8, 7];

const QUICK_REF_ROWS = [
    { pattern: 'Top K Largest', detail: 'Keep Min-Heap of size k -> kick weakest if newcomer > top | O(n log k)' },
    { pattern: 'Merge K Lists', detail: 'Min-Heap of k lane heads; pop winner & push next from same lane | O(N log k)' },
    { pattern: 'Two Heaps Median', detail: 'Left Max-Heap (smaller half) + Right Min-Heap (larger half) | O(log n) / O(1)' },
];

function buildTopKTrace(arr, k) {
    const steps = [];
    const heap = [];
    for (let i = 0; i < arr.length; i += 1) {
        const val = arr[i];
        let kicked = null;
        if (heap.length < k) {
            heap.push(val);
            heap.sort((a, b) => a - b);
        } else if (val > heap[0]) {
            kicked = heap[0];
            heap[0] = val;
            heap.sort((a, b) => a - b);
        }
        steps.push({
            i,
            val,
            heap: [...heap],
            kicked,
            msg:
                kicked !== null
                    ? `i=${i} (${val}): Beat weakest VIP ${kicked} -> Kicked ${kicked}, entered club!`
                    : heap.length <= k && kicked === null && i < k
                    ? `i=${i} (${val}): Entered VIP club (${heap.length}/${k}).`
                    : `i=${i} (${val}): Did not beat weakest VIP ${heap[0]} -> Skipped.`,
        });
    }
    return steps;
}

function buildMergeKTrace(lists) {
    const ptrs = [0, 0, 0];
    const heap = [];
    for (let l = 0; l < lists.length; l += 1) {
        if (lists[l].length > 0) heap.push({ val: lists[l][0], lane: l });
    }
    heap.sort((a, b) => a.val - b.val);
    const out = [];
    const steps = [{ ptrs: [...ptrs], heap: [...heap], out: [], msg: 'Initialized Min-Heap with front of each lane.' }];
    while (heap.length > 0) {
        const winner = heap.shift();
        out.push(winner.val);
        ptrs[winner.lane] += 1;
        const nextIdx = ptrs[winner.lane];
        if (nextIdx < lists[winner.lane].length) {
            heap.push({ val: lists[winner.lane][nextIdx], lane: winner.lane });
        }
        heap.sort((a, b) => a.val - b.val);
        steps.push({
            ptrs: [...ptrs],
            heap: [...heap],
            out: [...out],
            msg: `Popped ${winner.val} (Lane ${winner.lane + 1}) -> Output [${out.join(', ')}]`,
        });
    }
    return steps;
}

function insertIntoTwoHeaps(leftIn, rightIn, val) {
    const left = [...leftIn];
    const right = [...rightIn];
    if (left.length === 0 || val <= left[0]) {
        left.push(val);
    } else {
        right.push(val);
    }
    left.sort((a, b) => b - a);
    right.sort((a, b) => a - b);
    if (left.length > right.length + 1) {
        right.push(left.shift());
    } else if (right.length > left.length + 1) {
        left.push(right.shift());
    }
    left.sort((a, b) => b - a);
    right.sort((a, b) => a - b);
    let median = 0;
    if (left.length === right.length) median = (left[0] + right[0]) / 2;
    else if (left.length > right.length) median = left[0];
    else median = right[0];
    return { left, right, median };
}

export default function DsaHeapProblemSolvingVisualizer() {
    const [activeTab, setActiveTab] = useState('topk'); // 'topk' | 'mergek' | 'median'
    const [copied, setCopied] = useState(false);

    // Tab 1: Top K
    const [topKPreset, setTopKPreset] = useState(TOPK_PRESETS[0]);
    const [kVal, setKVal] = useState(3);
    const [topKStep, setTopKStep] = useState(0);
    const [isPlayingTopK, setIsPlayingTopK] = useState(false);

    // Tab 2: Merge K
    const [mergePreset, setMergePreset] = useState(MERGEK_PRESETS[0]);
    const [mergeStep, setMergeStep] = useState(0);
    const [isPlayingMerge, setIsPlayingMerge] = useState(false);

    // Tab 3: Two Heaps Median
    const [streamHist, setStreamHist] = useState([5, 15]);
    const [leftMaxHeap, setLeftMaxHeap] = useState([5]);
    const [rightMinHeap, setRightMinHeap] = useState([15]);
    const [curMedian, setCurMedian] = useState(10);
    const [autoStreamIdx, setAutoStreamIdx] = useState(0);
    const [isPlayingStream, setIsPlayingStream] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Heap Patterns ready! Use Min-Heap for Top K, Min-Heap for Merge K, Two Heaps for Median.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const topKTrace = buildTopKTrace(topKPreset.arr, kVal);
    const curTopK = topKTrace[Math.min(topKStep, topKTrace.length - 1)];

    const mergeTrace = buildMergeKTrace(mergePreset.lists);
    const curMerge = mergeTrace[Math.min(mergeStep, mergeTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingTopK || activeTab !== 'topk') return undefined;
        const t = setTimeout(() => {
            if (topKStep >= topKTrace.length - 1) {
                setIsPlayingTopK(false);
                return;
            }
            const next = topKStep + 1;
            setTopKStep(next);
            appendTrace(topKTrace[next].msg);
        }, 650);
        return () => clearTimeout(t);
    }, [isPlayingTopK, activeTab, topKStep, topKTrace]);

    useEffect(() => {
        if (!isPlayingMerge || activeTab !== 'mergek') return undefined;
        const t = setTimeout(() => {
            if (mergeStep >= mergeTrace.length - 1) {
                setIsPlayingMerge(false);
                return;
            }
            const next = mergeStep + 1;
            setMergeStep(next);
            appendTrace(mergeTrace[next].msg);
        }, 650);
        return () => clearTimeout(t);
    }, [isPlayingMerge, activeTab, mergeStep, mergeTrace]);

    useEffect(() => {
        if (!isPlayingStream || activeTab !== 'median') return undefined;
        const t = setTimeout(() => {
            if (autoStreamIdx >= STREAM_PRESET.length) {
                setIsPlayingStream(false);
                return;
            }
            const val = STREAM_PRESET[autoStreamIdx];
            const res = insertIntoTwoHeaps(leftMaxHeap, rightMinHeap, val);
            setLeftMaxHeap(res.left);
            setRightMinHeap(res.right);
            setCurMedian(res.median);
            setStreamHist((s) => [...s, val]);
            setAutoStreamIdx((i) => i + 1);
            appendTrace(`Stream +${val} -> Left:[${res.left.join(',')}] Right:[${res.right.join(',')}] | Median=${res.median}`);
        }, 650);
        return () => clearTimeout(t);
    }, [isPlayingStream, activeTab, autoStreamIdx, leftMaxHeap, rightMinHeap]);

    const addStreamVal = (val) => {
        const res = insertIntoTwoHeaps(leftMaxHeap, rightMinHeap, val);
        setLeftMaxHeap(res.left);
        setRightMinHeap(res.right);
        setCurMedian(res.median);
        setStreamHist((s) => [...s, val]);
        appendTrace(`Added ${val} -> Median is now ${res.median}.`);
    };

    const codeLines = (() => {
        if (activeTab === 'topk') {
            return [
                `priority_queue<int, vector<int>, greater<int>> minH; // size <= ${kVal}`,
                'for (int x : nums) {',
                '    minH.push(x);',
                `    if (minH.size() > ${kVal}) minH.pop(); // Kick weakest!`,
                '}',
            ];
        }
        if (activeTab === 'mergek') {
            return [
                'priority_queue<Node, vector<Node>, greater<Node>> pq;',
                'for (auto l : lists) if (l) pq.push(l);',
                'while (!pq.empty()) {',
                '    auto cur = pq.top(); pq.pop(); ans.push(cur);',
                '    if (cur->next) pq.push(cur->next);',
                '}',
            ];
        }
        return [
            'priority_queue<int> leftMax; // Smaller half',
            'priority_queue<int, vector<int>, greater<int>> rightMin;',
            '// Rebalance so |left.size() - right.size()| <= 1',
            'double median = (left.size()==right.size()) ? (L+R)/2.0 : biggerTop;',
        ];
    })();

    const activeLine = activeTab === 'topk' ? (curTopK.kicked !== null ? 4 : 3) : activeTab === 'mergek' ? 4 : 4;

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
                        MODULE 11.4
                    </span>
                    {[
                        { id: 'topk', label: '1. Top K (VIP Min-Heap)', icon: <Crown className="w-3.5 h-3.5" /> },
                        { id: 'mergek', label: '2. Merge K Lists (Lane Race)', icon: <GitMerge className="w-3.5 h-3.5" /> },
                        { id: 'median', label: '3. Median Stream (Two Heaps)', icon: <Scale className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingTopK(false);
                                setIsPlayingMerge(false);
                                setIsPlayingStream(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ heap_problem_solving.cpp</span>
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
                    {activeTab === 'topk' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {TOPK_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setTopKPreset(p);
                                                setTopKStep(0);
                                                setIsPlayingTopK(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                topKPreset.id === p.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                    <label className="text-xs font-mono flex items-center gap-1">
                                        k={kVal}
                                        <input
                                            type="range"
                                            min="2"
                                            max="4"
                                            value={kVal}
                                            onChange={(e) => {
                                                setKVal(Number(e.target.value));
                                                setTopKStep(0);
                                                setIsPlayingTopK(false);
                                            }}
                                            className="w-14"
                                        />
                                    </label>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = topKStep >= topKTrace.length - 1 ? 0 : topKStep + 1;
                                            setTopKStep(next);
                                            appendTrace(topKTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({topKStep + 1}/{topKTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingTopK((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingTopK ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingTopK(false);
                                            setTopKStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-1.5 mb-2 font-mono text-xs">
                                {topKPreset.arr.map((v, idx) => (
                                    <div
                                        key={idx}
                                        className={`px-2.5 py-1 rounded-lg border font-bold ${
                                            idx === curTopK.i
                                                ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                : 'border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {v}
                                    </div>
                                ))}
                            </div>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5 text-xs font-mono font-bold">
                                VIP Min-Heap (size {curTopK.heap.length}/{kVal}): [{curTopK.heap.join(', ')}] | Door Bouncer (top) = {curTopK.heap[0]}
                                {curTopK.kicked !== null ? ` — Kicked ${curTopK.kicked}!` : ''}
                            </div>
                        </div>
                    )}

                    {activeTab === 'mergek' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {MERGEK_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setMergePreset(p);
                                                setMergeStep(0);
                                                setIsPlayingMerge(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                mergePreset.id === p.id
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
                                            const next = mergeStep >= mergeTrace.length - 1 ? 0 : mergeStep + 1;
                                            setMergeStep(next);
                                            appendTrace(mergeTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({mergeStep + 1}/{mergeTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingMerge((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingMerge ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingMerge(false);
                                            setMergeStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-1 text-xs font-mono mb-2">
                                {mergePreset.lists.map((lane, lIdx) => (
                                    <div key={lIdx} className="flex items-center gap-1.5">
                                        <span className="w-14 opacity-70">Lane {lIdx + 1}:</span>
                                        {lane.map((v, idx) => (
                                            <span
                                                key={idx}
                                                className={`px-2 py-0.5 rounded border font-bold ${
                                                    idx === curMerge.ptrs[lIdx]
                                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                        : idx < curMerge.ptrs[lIdx]
                                                        ? 'opacity-35 border-[#E2E8F0] dark:border-[#1E2E33]'
                                                        : 'border-[#E2E8F0] dark:border-[#1E2E33]'
                                                }`}
                                            >
                                                {v}
                                            </span>
                                        ))}
                                    </div>
                                ))}
                            </div>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                Min-Heap: [{curMerge.heap.map((h) => `${h.val}(L${h.lane + 1})`).join(', ')}] → Output: [{curMerge.out.join(', ')}]
                            </div>
                        </div>
                    )}

                    {activeTab === 'median' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-1.5 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1">
                                    {[5, 15, 1, 3, 10, 20].map((v) => (
                                        <button
                                            key={v}
                                            type="button"
                                            onClick={() => addStreamVal(v)}
                                            className="px-2 py-1 rounded-lg text-xs font-mono font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            +{v}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setLeftMaxHeap([]);
                                            setRightMinHeap([]);
                                            setStreamHist([]);
                                            setAutoStreamIdx(0);
                                            setIsPlayingStream(true);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <Play className="w-3 h-3" /> Auto Stream
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingStream(false);
                                            setLeftMaxHeap([5]);
                                            setRightMinHeap([15]);
                                            setStreamHist([5, 15]);
                                            setCurMedian(10);
                                            setAutoStreamIdx(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-2 text-xs font-mono mb-2">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2">
                                    <div className="font-bold">⚖️ Left Max-Heap ({leftMaxHeap.length})</div>
                                    <div>[{leftMaxHeap.join(', ')}] (top: {leftMaxHeap[0] ?? '—'})</div>
                                </div>
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2">
                                    <div className="font-bold">⚖️ Right Min-Heap ({rightMinHeap.length})</div>
                                    <div>[{rightMinHeap.join(', ')}] (top: {rightMinHeap[0] ?? '—'})</div>
                                </div>
                            </div>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                Live Median = {curMedian} | Stream: [{streamHist.join(', ')}]
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Pattern</th>
                                    <th className="px-3 py-1.5 font-semibold">Heap Strategy &amp; Complexity</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.pattern}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.pattern}</td>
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
