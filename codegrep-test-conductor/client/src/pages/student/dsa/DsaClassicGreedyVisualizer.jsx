import React, { useEffect, useMemo, useState } from 'react';
import {
    Backpack,
    Binary,
    Calendar,
    Check,
    Copy,
    Pause,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const ACTIVITY_PRESETS = [
    {
        id: 'std6',
        label: 'Standard 6 Meetings',
        items: [
            { id: 'M1', start: 1, end: 4 },
            { id: 'M2', start: 3, end: 5 },
            { id: 'M3', start: 0, end: 6 },
            { id: 'M4', start: 5, end: 7 },
            { id: 'M5', start: 8, end: 9 },
            { id: 'M6', start: 5, end: 9 },
        ],
    },
    {
        id: 'trap',
        label: 'Long Early Meeting Trap',
        items: [
            { id: 'Long', start: 0, end: 10 },
            { id: 'A', start: 1, end: 3 },
            { id: 'B', start: 3, end: 5 },
            { id: 'C', start: 6, end: 8 },
            { id: 'D', start: 8, end: 11 },
        ],
    },
];

const KNAPSACK_PRESETS = [
    {
        id: 'treasure',
        label: 'Gold / Silver / Bronze',
        items: [
            { id: 'Gold Dust', weight: 10, value: 60, color: '#F59E0B' },
            { id: 'Silver Bars', weight: 20, value: 100, color: '#64748B' },
            { id: 'Bronze Ore', weight: 30, value: 120, color: '#D97706' },
        ],
    },
    {
        id: 'spices',
        label: '4-Spice Market',
        items: [
            { id: 'Saffron', weight: 5, value: 50, color: '#E11D48' },
            { id: 'Vanilla', weight: 15, value: 90, color: '#8B5CF6' },
            { id: 'Cinnamon', weight: 20, value: 100, color: '#0D9488' },
            { id: 'Pepper', weight: 25, value: 75, color: '#2563EB' },
        ],
    },
];

const HUFFMAN_PRESETS = [
    {
        id: 'classic6',
        label: '6-Letter Classic',
        freqs: [
            { ch: 'a', freq: 5 },
            { ch: 'b', freq: 9 },
            { ch: 'c', freq: 12 },
            { ch: 'd', freq: 13 },
            { ch: 'e', freq: 16 },
            { ch: 'f', freq: 45 },
        ],
    },
    {
        id: 'word',
        label: 'Short Word: "abbcccdddd"',
        freqs: [
            { ch: 'a', freq: 1 },
            { ch: 'b', freq: 2 },
            { ch: 'c', freq: 3 },
            { ch: 'd', freq: 4 },
        ],
    },
];

const QUICK_REF_ROWS = [
    { topic: 'Activity Selection', rule: 'Sort by End Time → Pick Non-Overlapping, O(n log n)' },
    { topic: 'Fractional Knapsack', rule: 'Sort by Value/Weight Ratio → Slice Last Item, O(n log n)' },
    { topic: 'Huffman Coding', rule: 'Repeatedly Merge 2 Smallest Frequencies (Min-Heap), O(n log n)' },
];

function buildActivityTrace(preset, sortByEnd) {
    const list = sortByEnd ? [...preset.items].sort((a, b) => a.end - b.end) : [...preset.items];
    const booked = [];
    const skipped = [];
    let lastEnd = 0;

    const steps = [
        {
            list,
            idx: -1,
            booked: [],
            skipped: [],
            lastEnd: 0,
            line: sortByEnd ? 1 : 2,
            msg: sortByEnd
                ? 'Sorted meetings by END time! Earliest finisher frees the room fastest.'
                : 'Unsorted order — watch how picking a long early meeting can block others!',
        },
    ];

    list.forEach((act, i) => {
        if (act.start >= lastEnd) {
            booked.push(act.id);
            lastEnd = act.end;
            steps.push({
                list,
                idx: i,
                booked: [...booked],
                skipped: [...skipped],
                lastEnd,
                line: 4,
                msg: `BOOK IT! ${act.id} [${act.start}, ${act.end}] starts >= lastEnd. New lastEnd = ${lastEnd}.`,
            });
        } else {
            skipped.push(act.id);
            steps.push({
                list,
                idx: i,
                booked: [...booked],
                skipped: [...skipped],
                lastEnd,
                line: 3,
                msg: `Overlap! ${act.id} [${act.start}, ${act.end}] starts before ${lastEnd} -> Skip.`,
            });
        }
    });

    return steps;
}

function buildKnapsackTrace(preset, capacity) {
    const sorted = [...preset.items]
        .map((it) => ({ ...it, ratio: +(it.value / it.weight).toFixed(2) }))
        .sort((a, b) => b.ratio - a.ratio);

    let rem = capacity;
    let totalVal = 0;
    const bag = [];

    const steps = [
        {
            sorted,
            idx: -1,
            rem,
            totalVal: 0,
            bag: [],
            line: 1,
            msg: `Sorted ${sorted.length} items by $/kg ratio (highest first). Bag capacity = ${capacity} kg.`,
        },
    ];

    for (let i = 0; i < sorted.length; i += 1) {
        const item = sorted[i];
        if (rem <= 0) break;
        if (item.weight <= rem) {
            rem -= item.weight;
            totalVal += item.value;
            bag.push({ ...item, takenWeight: item.weight, pct: 100, gained: item.value });
            steps.push({
                sorted,
                idx: i,
                rem,
                totalVal,
                bag: [...bag],
                line: 4,
                msg: `Take 100% of ${item.id} (${item.weight} kg, +$${item.value}). Remaining = ${rem} kg.`,
            });
        } else {
            const frac = rem / item.weight;
            const pct = Math.round(frac * 100);
            const gained = +(item.value * frac).toFixed(1);
            totalVal = +(totalVal + gained).toFixed(1);
            bag.push({ ...item, takenWeight: rem, pct, gained });
            rem = 0;
            steps.push({
                sorted,
                idx: i,
                rem: 0,
                totalVal,
                bag: [...bag],
                line: 6,
                msg: `Slice ${pct}% of ${item.id} (${bag[bag.length - 1].takenWeight} kg, +$${gained}) — Bag 100% FULL!`,
            });
        }
    }
    return steps;
}

function buildHuffmanTrace(preset) {
    let heap = preset.freqs.map((f, idx) => ({
        id: `n-${idx}`,
        label: f.ch,
        freq: f.freq,
        isLeaf: true,
        left: null,
        right: null,
    }));

    let nextId = preset.freqs.length;
    const steps = [
        {
            heap: [...heap].sort((a, b) => a.freq - b.freq),
            mergedNode: null,
            codes: null,
            line: 1,
            msg: `Loaded ${heap.length} letter bubbles into Min-Heap. Always merge the 2 smallest!`,
        },
    ];

    let curHeap = [...heap].sort((a, b) => a.freq - b.freq);
    while (curHeap.length > 1) {
        const left = curHeap.shift();
        const right = curHeap.shift();
        const parent = {
            id: `n-${nextId}`,
            label: `${left.label}+${right.label}`,
            freq: left.freq + right.freq,
            isLeaf: false,
            left,
            right,
        };
        nextId += 1;
        curHeap.push(parent);
        curHeap.sort((a, b) => a.freq - b.freq);

        let codes = null;
        if (curHeap.length === 1) {
            codes = {};
            const walk = (node, prefix) => {
                if (!node) return;
                if (node.isLeaf) {
                    codes[node.label] = prefix || '0';
                    return;
                }
                walk(node.left, `${prefix}0`);
                walk(node.right, `${prefix}1`);
            };
            walk(curHeap[0], '');
        }

        steps.push({
            heap: [...curHeap],
            mergedNode: parent,
            codes,
            line: curHeap.length === 1 ? 6 : 4,
            msg:
                curHeap.length === 1
                    ? `Final merge (${left.freq} + ${right.freq} = ${parent.freq})! Huffman Tree & 0/1 codes complete!`
                    : `Popped 2 smallest (${left.label}:${left.freq}, ${right.label}:${right.freq}) -> glued into ${parent.freq}.`,
        });
    }

    return steps;
}

function layoutHuffmanTree(root) {
    if (!root) return { nodes: [], edges: [] };
    const nodes = [];
    const edges = [];
    let leafX = 0;

    function assign(node, depth) {
        if (!node) return 0;
        if (node.isLeaf) {
            const x = 35 + leafX * 56;
            const y = 26 + depth * 36;
            leafX += 1;
            nodes.push({ ...node, x, y });
            return x;
        }
        const lx = assign(node.left, depth + 1);
        const rx = assign(node.right, depth + 1);
        const x = (lx + rx) / 2;
        const y = 26 + depth * 36;
        nodes.push({ ...node, x, y });
        if (node.left) edges.push({ x1: x, y1: y, x2: lx, y2: 26 + (depth + 1) * 36, bit: '0' });
        if (node.right) edges.push({ x1: x, y1: y, x2: rx, y2: 26 + (depth + 1) * 36, bit: '1' });
        return x;
    }

    assign(root, 0);
    return { nodes, edges };
}

export default function DsaClassicGreedyVisualizer() {
    const [activeTab, setActiveTab] = useState('activity');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 13.2 ready: Earliest Finish (Activity), Best $/kg (Knapsack), & Rarest Pairs (Huffman)!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: Activity Selection
    const [actPreset, setActPreset] = useState(ACTIVITY_PRESETS[0]);
    const [sortByEnd, setSortByEnd] = useState(true);
    const [actStep, setActStep] = useState(0);
    const [isPlayingAct, setIsPlayingAct] = useState(false);

    const actTrace = useMemo(() => buildActivityTrace(actPreset, sortByEnd), [actPreset, sortByEnd]);
    const curAct = actTrace[Math.min(actStep, actTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingAct) return undefined;
        const t = setTimeout(() => {
            if (actStep < actTrace.length - 1) {
                const next = actStep + 1;
                setActStep(next);
                appendTrace(actTrace[next].msg);
            } else {
                setIsPlayingAct(false);
            }
        }, 900);
        return () => clearTimeout(t);
    }, [isPlayingAct, actStep, actTrace]);

    // Tab 2: Fractional Knapsack
    const [knapPreset, setKnapPreset] = useState(KNAPSACK_PRESETS[0]);
    const [capacity, setCapacity] = useState(50);
    const [knapStep, setKnapStep] = useState(0);
    const [isPlayingKnap, setIsPlayingKnap] = useState(false);

    const knapTrace = useMemo(() => buildKnapsackTrace(knapPreset, capacity), [knapPreset, capacity]);
    const curKnap = knapTrace[Math.min(knapStep, knapTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingKnap) return undefined;
        const t = setTimeout(() => {
            if (knapStep < knapTrace.length - 1) {
                const next = knapStep + 1;
                setKnapStep(next);
                appendTrace(knapTrace[next].msg);
            } else {
                setIsPlayingKnap(false);
            }
        }, 950);
        return () => clearTimeout(t);
    }, [isPlayingKnap, knapStep, knapTrace]);

    // Tab 3: Huffman Coding
    const [huffPreset, setHuffPreset] = useState(HUFFMAN_PRESETS[0]);
    const [huffStep, setHuffStep] = useState(0);
    const [isPlayingHuff, setIsPlayingHuff] = useState(false);

    const huffTrace = useMemo(() => buildHuffmanTrace(huffPreset), [huffPreset]);
    const curHuff = huffTrace[Math.min(huffStep, huffTrace.length - 1)];
    const huffTreeRoot = curHuff.mergedNode || curHuff.heap[0];
    const huffSvg = useMemo(() => layoutHuffmanTree(huffTreeRoot), [huffTreeRoot]);

    useEffect(() => {
        if (!isPlayingHuff) return undefined;
        const t = setTimeout(() => {
            if (huffStep < huffTrace.length - 1) {
                const next = huffStep + 1;
                setHuffStep(next);
                appendTrace(huffTrace[next].msg);
            } else {
                setIsPlayingHuff(false);
            }
        }, 1000);
        return () => clearTimeout(t);
    }, [isPlayingHuff, huffStep, huffTrace]);

    // Huffman savings stats
    const huffStats = useMemo(() => {
        if (!curHuff.codes) return null;
        const fixedBitsPerChar = Math.ceil(Math.log2(huffPreset.freqs.length));
        let fixedTotal = 0;
        let huffTotal = 0;
        huffPreset.freqs.forEach(({ ch, freq }) => {
            fixedTotal += freq * fixedBitsPerChar;
            huffTotal += freq * curHuff.codes[ch].length;
        });
        const savedPct = Math.round(((fixedTotal - huffTotal) / fixedTotal) * 100);
        return { fixedBitsPerChar, fixedTotal, huffTotal, savedPct };
    }, [curHuff.codes, huffPreset]);

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'activity') {
            return [
                'sort(acts.begin(), acts.end(), byEndTime);',
                'int lastEnd = 0, count = 0;',
                'for (auto &[s, e] : acts) {',
                '    if (s >= lastEnd) { count++; lastEnd = e; }',
                '}',
                'return count; // Max non-overlapping meetings!',
            ];
        }
        if (activeTab === 'knapsack') {
            return [
                'sort(items.begin(), items.end(), byValuePerKg);',
                'double total = 0.0; int rem = W;',
                'for (auto &[v, w] : items) {',
                '    if (w <= rem) { rem -= w; total += v; }',
                '    else {',
                '        total += v * ((double)rem / w); break; // Slice!',
                '    }',
                '}',
            ];
        }
        return [
            'priority_queue<Node*, vector<Node*>, MinFreq> pq;',
            'while (pq.size() > 1) {',
            '    Node *L = pq.top(); pq.pop();',
            '    Node *R = pq.top(); pq.pop();',
            '    pq.push(new Node(L->freq + R->freq, L, R));',
            '}',
            'return pq.top(); // Root of Huffman Tree!',
        ];
    })();

    const activeLine =
        activeTab === 'activity' ? curAct.line : activeTab === 'knapsack' ? curKnap.line : curHuff.line;
    const isErrorLine = activeTab === 'activity' && curAct.line === 3;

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
                        MODULE 13.2
                    </span>
                    {[
                        { id: 'activity', label: '1. Activity Selection (Book More!)', icon: <Calendar className="w-3.5 h-3.5" /> },
                        { id: 'knapsack', label: '2. Fractional Knapsack (Best $/kg)', icon: <Backpack className="w-3.5 h-3.5" /> },
                        { id: 'huffman', label: '3. Huffman Coding (Shortest Bits)', icon: <Binary className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingAct(false);
                                setIsPlayingKnap(false);
                                setIsPlayingHuff(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ classic_greedy.cpp</span>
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
                    {activeTab === 'activity' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {ACTIVITY_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setActPreset(p);
                                                setActStep(0);
                                                setIsPlayingAct(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                actPreset.id === p.id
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
                                            setSortByEnd((s) => !s);
                                            setActStep(0);
                                            setIsPlayingAct(false);
                                        }}
                                        className="px-2 py-1 rounded-lg text-[11px] font-semibold border border-teal-500/40 bg-teal-50 text-[#134E4A] dark:bg-[#0D181B] dark:text-[#2DD4BF]"
                                    >
                                        {sortByEnd ? 'Sorted by End Time' : 'Unsorted Order'}
                                    </button>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = actStep >= actTrace.length - 1 ? 0 : actStep + 1;
                                            setActStep(next);
                                            appendTrace(actTrace[next].msg);
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({actStep + 1}/{actTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingAct((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingAct ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingAct(false);
                                            setActStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Gantt Timeline (0..12) */}
                            <div className="relative space-y-1.5 py-1">
                                <div className="flex justify-between text-[10px] font-mono text-slate-400 px-14">
                                    {[0, 3, 6, 9, 12].map((t) => (
                                        <span key={t}>{t}</span>
                                    ))}
                                </div>
                                {curAct.list.map((act, i) => {
                                    const isBooked = curAct.booked.includes(act.id);
                                    const isSkipped = curAct.skipped.includes(act.id);
                                    const isCur = curAct.idx === i;
                                    const leftPct = (act.start / 12) * 100;
                                    const widthPct = ((act.end - act.start) / 12) * 100;
                                    return (
                                        <div key={act.id} className="flex items-center gap-2">
                                            <span className="w-12 text-[11px] font-mono font-semibold truncate">{act.id}</span>
                                            <div className="relative flex-1 h-5 rounded bg-slate-100 dark:bg-[#0D181B]">
                                                {/* lastEnd Cutoff Line */}
                                                {curAct.lastEnd > 0 && (
                                                    <div
                                                        className="absolute top-0 bottom-0 w-0.5 bg-teal-500 z-10"
                                                        style={{ left: `${(curAct.lastEnd / 12) * 100}%` }}
                                                    />
                                                )}
                                                <div
                                                    style={{ left: `${leftPct}%`, width: `${widthPct}%` }}
                                                    className={`absolute top-0.5 bottom-0.5 rounded px-1.5 flex items-center justify-center text-[10px] font-mono font-bold transition-all ${
                                                        isBooked
                                                            ? 'bg-[#047857] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                            : isSkipped
                                                            ? 'bg-rose-200/70 text-rose-800 line-through dark:bg-rose-500/20 dark:text-rose-300'
                                                            : isCur
                                                            ? 'bg-amber-400 text-slate-900'
                                                            : 'bg-slate-300 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                                                    }`}
                                                >
                                                    [{act.start}-{act.end}]
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div
                                className={`mt-2 rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curAct.line === 3
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                Booked: {curAct.booked.length} | lastEnd = {curAct.lastEnd} | {curAct.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'knapsack' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {KNAPSACK_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setKnapPreset(p);
                                                setKnapStep(0);
                                                setIsPlayingKnap(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                knapPreset.id === p.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                    <label className="inline-flex items-center gap-1.5 text-[11px] font-mono ml-1">
                                        W={capacity}kg
                                        <input
                                            type="range"
                                            min="20"
                                            max="70"
                                            step="5"
                                            value={capacity}
                                            onChange={(e) => {
                                                setCapacity(Number(e.target.value));
                                                setKnapStep(0);
                                                setIsPlayingKnap(false);
                                            }}
                                            className="w-20 accent-[#134E4A] dark:accent-[#2DD4BF]"
                                        />
                                    </label>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = knapStep >= knapTrace.length - 1 ? 0 : knapStep + 1;
                                            setKnapStep(next);
                                            appendTrace(knapTrace[next].msg);
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({knapStep + 1}/{knapTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingKnap((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingKnap ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingKnap(false);
                                            setKnapStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Item Ratio Cards */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mb-2.5">
                                {curKnap.sorted.map((it, i) => {
                                    const inBag = curKnap.bag.find((b) => b.id === it.id);
                                    const isCur = curKnap.idx === i;
                                    return (
                                        <div
                                            key={it.id}
                                            className={`rounded-lg border p-2 text-xs font-mono ${
                                                inBag
                                                    ? 'border-[#047857] bg-[#ECFDF5] dark:bg-[#134E4A]/50'
                                                    : isCur
                                                    ? 'border-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            <div className="flex items-center justify-between font-bold">
                                                <span>{it.id}</span>
                                                <span className="px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300 text-[10px]">
                                                    ${it.ratio}/kg
                                                </span>
                                            </div>
                                            <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                                {it.weight}kg | ${it.value}
                                            </div>
                                            {inBag && (
                                                <div className="text-[10px] font-bold text-[#047857] dark:text-[#2DD4BF] mt-0.5">
                                                    {inBag.pct < 100 ? `Sliced: ${inBag.pct}% (+$${inBag.gained})` : `100% (+$${inBag.gained})`}
                                                </div>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Backpack Fill Meter */}
                            <div className="mb-2">
                                <div className="flex justify-between text-xs font-mono font-semibold mb-1">
                                    <span>Backpack Fill: {capacity - curKnap.rem} / {capacity} kg</span>
                                    <span className="text-[#047857] dark:text-[#2DD4BF]">Total Value: ${curKnap.totalVal}</span>
                                </div>
                                <div className="w-full h-5 rounded-lg bg-slate-200 dark:bg-[#0D181B] overflow-hidden flex">
                                    {curKnap.bag.map((chunk) => (
                                        <div
                                            key={chunk.id}
                                            style={{
                                                width: `${(chunk.takenWeight / capacity) * 100}%`,
                                                backgroundColor: chunk.color,
                                                backgroundImage:
                                                    chunk.pct < 100
                                                        ? 'repeating-linear-gradient(45deg, transparent, transparent 4px, rgba(255,255,255,0.3) 4px, rgba(255,255,255,0.3) 8px)'
                                                        : undefined,
                                            }}
                                            className="h-full flex items-center justify-center text-[10px] font-mono font-bold text-white truncate px-1"
                                        >
                                            {chunk.pct < 100 ? `${chunk.pct}%` : chunk.id}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curKnap.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'huffman' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {HUFFMAN_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setHuffPreset(p);
                                                setHuffStep(0);
                                                setIsPlayingHuff(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                huffPreset.id === p.id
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
                                            const next = huffStep >= huffTrace.length - 1 ? 0 : huffStep + 1;
                                            setHuffStep(next);
                                            appendTrace(huffTrace[next].msg);
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({huffStep + 1}/{huffTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingHuff((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingHuff ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingHuff(false);
                                            setHuffStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Min-Heap Bubble Queue */}
                            <div className="flex flex-wrap items-center gap-1.5 mb-2">
                                <span className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8]">Min-Heap:</span>
                                {curHuff.heap.map((node, idx) => (
                                    <span
                                        key={node.id}
                                        className={`px-2 py-0.5 rounded-full text-[11px] font-mono font-bold border ${
                                            idx < 2 && curHuff.heap.length > 1
                                                ? 'bg-amber-50 border-amber-400 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300'
                                                : 'bg-slate-50 border-[#E2E8F0] dark:bg-[#0D181B] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {node.label}:{node.freq}
                                    </span>
                                ))}
                            </div>

                            {/* Live Huffman SVG Tree */}
                            {huffSvg.nodes.length > 1 && (
                                <svg viewBox="0 0 365 165" className="w-full max-w-[365px] mx-auto select-none">
                                    {huffSvg.edges.map((e, i) => (
                                        <g key={i}>
                                            <line x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="#94A3B8" strokeWidth="2" />
                                            <text
                                                x={(e.x1 + e.x2) / 2 + (e.bit === '0' ? -6 : 6)}
                                                y={(e.y1 + e.y2) / 2}
                                                fontSize="10"
                                                fontFamily="monospace"
                                                fontWeight="bold"
                                                fill="#2DD4BF"
                                            >
                                                {e.bit}
                                            </text>
                                        </g>
                                    ))}
                                    {huffSvg.nodes.map((n) => (
                                        <g key={n.id}>
                                            <circle
                                                cx={n.x}
                                                cy={n.y}
                                                r="13"
                                                fill={n.isLeaf ? '#047857' : '#0D181B'}
                                                stroke="#2DD4BF"
                                                strokeWidth="2"
                                            />
                                            <text x={n.x} y={n.y + 3.5} textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
                                                {n.isLeaf ? `${n.label}:${n.freq}` : n.freq}
                                            </text>
                                        </g>
                                    ))}
                                </svg>
                            )}

                            {/* Generated Code Table */}
                            {curHuff.codes && huffStats && (
                                <div className="mt-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] overflow-hidden text-xs font-mono">
                                    <div className="flex items-center justify-between px-2.5 py-1.5 bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] font-bold">
                                        <span>Fixed: {huffStats.fixedTotal} bits vs. Huffman: {huffStats.huffTotal} bits</span>
                                        <span>Saved {huffStats.savedPct}% Space!</span>
                                    </div>
                                    <div className="flex flex-wrap gap-2 p-2 bg-slate-50 dark:bg-[#0D181B]">
                                        {huffPreset.freqs.map(({ ch, freq }) => (
                                            <span key={ch} className="px-2 py-0.5 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22]">
                                                {ch} ({freq}): <strong className="text-[#134E4A] dark:text-[#2DD4BF]">{curHuff.codes[ch]}</strong>
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curHuff.msg}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Problem</th>
                                    <th className="px-3 py-1.5 font-semibold">Greedy Strategy &amp; Complexity</th>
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
