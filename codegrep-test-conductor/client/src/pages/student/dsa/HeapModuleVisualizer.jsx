import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    AlertTriangle,
    ArrowDown,
    ArrowUp,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Gauge,
    GitBranch,
    HelpCircle,
    Hospital,
    Layers,
    Pause,
    Play,
    Plus,
    RotateCcw,
    ShieldCheck,
    Shuffle,
    SkipBack,
    SkipForward,
    Sparkles,
    Terminal,
    XCircle
} from 'lucide-react';

const SEC1_MAX_HEAP = [90, 72, 65, 45, 38, 50, 21];
const SEC1_MIN_HEAP = [12, 24, 18, 45, 38, 50, 31];
const SEC2_INITIAL_MAX = [85, 62, 70, 35, 48, 25, 40];
const SEC2_INITIAL_MIN = [10, 25, 18, 45, 38, 30, 52];
const SEC3_INITIAL = [14, 29, 8, 42, 19, 3, 25];

const ER_PRESET_MAX = [
    { val: 95, tag: 'ER-95 (Critical)' },
    { val: 72, tag: 'ER-72 (Urgent)' },
    { val: 80, tag: 'ER-80 (Severe)' },
    { val: 30, tag: 'ER-30 (Mild)' },
    { val: 55, tag: 'ER-55 (Moderate)' },
    { val: 40, tag: 'ER-40 (Standard)' }
];

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const HEAP_MODULE_SNIPPETS = {
    cpp: [
        { tag: 'index-math', text: 'int parent = (i - 1) / 2, left = 2 * i + 1, right = 2 * i + 2;' },
        { tag: 'sift-up', text: 'while (i > 0 && heap[parent] < heap[i]) { swap(heap[parent], heap[i]); i = parent; }' },
        { tag: 'pop-root', text: 'heap[0] = heap.back(); heap.pop_back(); heapifyDown(0, n);' },
        { tag: 'build-heap', text: 'for (int i = n / 2 - 1; i >= 0; i--) heapifyDown(i, n); // O(N)' },
        { tag: 'heapsort-loop', text: 'for (int end = n - 1; end > 0; end--) { swap(arr[0], arr[end]); heapifyDown(0, end); }' }
    ],
    python: [
        { tag: 'index-math', text: 'parent, left, right = (i - 1) // 2, 2 * i + 1, 2 * i + 2' },
        { tag: 'sift-up', text: 'while i > 0 and heap[parent] < heap[i]: heap[parent], heap[i] = heap[i], heap[parent]; i = parent' },
        { tag: 'pop-root', text: 'heap[0] = heap.pop(); heapify_down(0, len(heap))' },
        { tag: 'build-heap', text: 'for i in range(n // 2 - 1, -1, -1): heapify_down(i, n)  # O(N)' },
        { tag: 'heapsort-loop', text: 'for end in range(n - 1, 0, -1): arr[0], arr[end] = arr[end], arr[0]; heapify_down(0, end)' }
    ],
    js: [
        { tag: 'index-math', text: 'const parent = Math.floor((i - 1) / 2), left = 2 * i + 1, right = 2 * i + 2;' },
        { tag: 'sift-up', text: 'while (i > 0 && heap[parent] < heap[i]) { [heap[parent], heap[i]] = [heap[i], heap[parent]]; i = parent; }' },
        { tag: 'pop-root', text: 'heap[0] = heap.pop(); heapifyDown(0, heap.length);' },
        { tag: 'build-heap', text: 'for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapifyDown(i, n); // O(N)' },
        { tag: 'heapsort-loop', text: 'for (let end = n - 1; end > 0; end--) { [arr[0], arr[end]] = [arr[end], arr[0]]; heapifyDown(0, end); }' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'int parent = (i - 1) / 2; int left = 2 * i + 1; int right = 2 * i + 2;',
        meaning: 'Tree-to-Array index navigation with zero pointers.'
    },
    {
        code: 'while (i > 0 && heap[parent] < heap[i]) swap(...)',
        meaning: 'Sift-Up (bubbleUp) after push() to promote a new node up the pyramid.'
    },
    {
        code: 'heap[0] = heap.back(); heap.pop_back(); heapifyDown(0, n);',
        meaning: 'pop() root replacement & Sift-Down so the Complete Tree never has a hole.'
    },
    {
        code: 'for (int i = n / 2 - 1; i >= 0; i--) heapifyDown(i, n);',
        meaning: 'Bottom-Up O(N) buildHeap starting at the last non-leaf parent.'
    },
    {
        code: 'for (int end = n - 1; end > 0; end--) { swap(arr[0], arr[end]); heapifyDown(0, end); }',
        meaning: 'In-Place HeapSort extraction loop locking the max element at the right end.'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'In a 0-indexed Binary Heap array, if node i is at index 4, what is its Parent index?',
        options: [
            '1 — because floor((4 - 1) / 2) = 1',
            '2 — because 4 / 2 = 2',
            '9 — because 2 * 4 + 1 = 9'
        ],
        correctIdx: 0,
        explanation: 'For 0-based arrays, parent(i) = Math.floor((i - 1) / 2). At i = 4, floor(3 / 2) = 1!'
    },
    {
        question: 'When pop() removes the top root heap[0], why do we move the LAST element heap[n - 1] into heap[0] first?',
        options: [
            'Because heap[n - 1] is always the second-largest element',
            'To keep the Complete Binary Tree shape intact with no holes before running Sift-Down',
            'To make HeapSort a stable sorting algorithm'
        ],
        correctIdx: 1,
        explanation: 'Removing from the end preserves the Complete Binary Tree shape in O(1), and then Sift-Down restores heap order in O(log N).'
    },
    {
        question: 'What is the time complexity of Bottom-Up buildHeap vs. building a heap by N repeated Insert() calls?',
        options: [
            'Bottom-Up buildHeap is O(N), while N repeated Insert() calls take O(N log N)',
            'Both take O(N log N)',
            'Bottom-Up buildHeap takes O(N²)'
        ],
        correctIdx: 0,
        explanation: 'Half the nodes are leaves (0 work) and most parents are near the bottom, so the geometric sum converges to O(N)!'
    }
];

function getTreeCoords(count) {
    // Supports up to 11 nodes cleanly across 4 levels in a 440x235 viewBox
    const coords = [];
    for (let i = 0; i < count; i++) {
        const level = Math.floor(Math.log2(i + 1));
        const levelStart = Math.pow(2, level) - 1;
        const posInLevel = i - levelStart;
        const slotsInLevel = Math.pow(2, level);
        const y = 34 + level * 62;
        const x = ((posInLevel + 0.5) / slotsInLevel) * 420 + 10;
        coords.push({ x, y });
    }
    return coords;
}

function JargonTip({ term, meaning }) {
    const [open, setOpen] = useState(false);
    return (
        <span className="relative inline-flex items-center">
            <button
                type="button"
                onClick={() => setOpen(v => !v)}
                onMouseEnter={() => setOpen(true)}
                onMouseLeave={() => setOpen(false)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#ECFDF5] text-[#0F766E] border border-[#99F6E4] font-semibold text-[11px] hover:bg-[#CCFBF1] transition-colors cursor-pointer"
            >
                <span>{term}</span>
                <HelpCircle size={11} className="shrink-0" />
            </button>
            {open && (
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-30 w-60 p-2.5 rounded-xl bg-white border border-slate-200 text-[#0F172A] text-[11px] leading-snug shadow-lg pointer-events-none">
                    <strong className="text-[#134E4A] block mb-0.5">{term}:</strong>
                    {meaning}
                </span>
            )}
        </span>
    );
}

function ReferenceCodeCard({ title, badge, codeLang, onChangeLang, activeTag }) {
    const [copied, setCopied] = useState(false);
    const lines = HEAP_MODULE_SNIPPETS[codeLang] || HEAP_MODULE_SNIPPETS.cpp;

    const handleCopy = () => {
        if (!navigator?.clipboard) return;
        navigator.clipboard.writeText(lines.map(l => l.text).join('\n')).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        }).catch(() => {});
    };

    return (
        <div className="bg-[#0F172A] rounded-2xl border border-slate-800 shadow-sm overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 mr-1">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <Terminal size={14} className="text-teal-400" />
                    <span className="text-xs font-bold text-slate-100">{title}</span>
                    {badge && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-200 border border-teal-500/30 font-semibold">
                            {badge}
                        </span>
                    )}
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="flex items-center bg-slate-800 rounded-lg p-0.5 border border-slate-700">
                        {LANG_OPTIONS.map(lang => (
                            <button
                                key={lang.id}
                                type="button"
                                onClick={() => onChangeLang(lang.id)}
                                className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-colors ${
                                    codeLang === lang.id
                                        ? 'bg-[#134E4A] text-white'
                                        : 'text-slate-400 hover:text-slate-200'
                                }`}
                            >
                                {lang.label}
                            </button>
                        ))}
                    </div>
                    <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-semibold border border-slate-700 transition-colors"
                    >
                        {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                        {copied ? 'Copied' : 'Copy Code'}
                    </button>
                </div>
            </div>
            <div className="p-3 font-mono text-[11px] leading-relaxed overflow-x-auto">
                {lines.map((line, idx) => {
                    const isActive = activeTag && line.tag === activeTag;
                    return (
                        <div
                            key={`${line.tag}-${idx}`}
                            className={`flex items-center gap-3 px-2 py-0.5 rounded transition-colors ${
                                isActive
                                    ? 'bg-teal-500/20 border-l-2 border-teal-400 text-teal-100 font-semibold'
                                    : 'text-slate-300 border-l-2 border-transparent'
                            }`}
                        >
                            <span className="text-slate-500 select-none w-4 text-right shrink-0">{idx + 1}</span>
                            <pre className="whitespace-pre">{highlightCodeLine(line.text, codeLang)}</pre>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function buildInsertTrace(startHeap, newVal, isMax) {
    const arr = [...startHeap, newVal];
    let i = arr.length - 1;
    const steps = [
        {
            arr: [...arr],
            activeIdx: i,
            compareIdx: null,
            swappedPair: null,
            tag: 'sift-up',
            bubble: `Append ${newVal} at end index [${i}] so the Complete Binary Tree keeps zero gaps!`
        }
    ];

    while (i > 0) {
        const parent = Math.floor((i - 1) / 2);
        const shouldSwap = isMax ? arr[parent] < arr[i] : arr[parent] > arr[i];
        steps.push({
            arr: [...arr],
            activeIdx: i,
            compareIdx: parent,
            swappedPair: null,
            tag: 'index-math',
            bubble: `Compare node [${i}]=${arr[i]} with parent [${parent}]=${arr[parent]} using floor((${i}-1)/2)=${parent}.`
        });
        if (shouldSwap) {
            [arr[parent], arr[i]] = [arr[i], arr[parent]];
            steps.push({
                arr: [...arr],
                activeIdx: parent,
                compareIdx: i,
                swappedPair: [parent, i],
                tag: 'sift-up',
                bubble: `Promote ${arr[parent]} up! Swap [${i}] and [${parent}]. Continue Sift-Up at index ${parent}.`
            });
            i = parent;
        } else {
            steps.push({
                arr: [...arr],
                activeIdx: i,
                compareIdx: null,
                swappedPair: null,
                tag: 'sift-up',
                bubble: `${isMax ? `${arr[i]} <= ${arr[parent]}` : `${arr[i]} >= ${arr[parent]}`} — Heap rule satisfied! Sift-Up complete.`
            });
            break;
        }
    }
    return steps;
}

function buildExtractTrace(startHeap, isMax) {
    if (startHeap.length === 0) {
        return [{ arr: [], activeIdx: null, compareIdx: null, swappedPair: null, tag: 'pop-root', bubble: 'Heap is empty!' }];
    }
    if (startHeap.length === 1) {
        return [{ arr: [], activeIdx: null, compareIdx: null, swappedPair: null, tag: 'pop-root', bubble: `Extracted top element ${startHeap[0]}. Heap is now empty.` }];
    }

    const popped = startHeap[0];
    const arr = [...startHeap];
    const lastVal = arr.pop();
    arr[0] = lastVal;

    const steps = [
        {
            arr: [...arr],
            activeIdx: 0,
            compareIdx: null,
            swappedPair: null,
            tag: 'pop-root',
            bubble: `Popped top ${popped}! Moved last leaf (${lastVal}) to root [0] so the Complete Tree has no hole.`
        }
    ];

    let i = 0;
    const n = arr.length;
    while (i < n) {
        const left = 2 * i + 1;
        const right = 2 * i + 2;
        let best = i;
        if (left < n && (isMax ? arr[left] > arr[best] : arr[left] < arr[best])) best = left;
        if (right < n && (isMax ? arr[right] > arr[best] : arr[right] < arr[best])) best = right;

        steps.push({
            arr: [...arr],
            activeIdx: i,
            compareIdx: best !== i ? best : null,
            swappedPair: null,
            tag: 'index-math',
            bubble: `Sift-Down at [${i}]=${arr[i]}: left=${left < n ? `[${left}]=${arr[left]}` : '—'}, right=${right < n ? `[${right}]=${arr[right]}` : '—'}.`
        });

        if (best !== i) {
            [arr[i], arr[best]] = [arr[best], arr[i]];
            steps.push({
                arr: [...arr],
                activeIdx: best,
                compareIdx: i,
                swappedPair: [i, best],
                tag: 'pop-root',
                bubble: `Swap [${i}] and [${best}] so ${arr[i]} moves up! Continue Sift-Down at [${best}].`
            });
            i = best;
        } else {
            steps.push({
                arr: [...arr],
                activeIdx: i,
                compareIdx: null,
                swappedPair: null,
                tag: 'pop-root',
                bubble: `Node [${i}]=${arr[i]} satisfies the ${isMax ? 'Max' : 'Min'}-Heap rule! Sift-Down complete.`
            });
            break;
        }
    }
    return steps;
}

function buildSection3Trace(initialArr) {
    const arr = [...initialArr];
    const n = arr.length;
    const locked = new Set();
    const steps = [];
    let comparisons = 0;
    let swaps = 0;

    const pushStep = (payload) => {
        steps.push({
            arr: [...arr],
            locked: new Set(locked),
            comparisons,
            swaps,
            ...payload
        });
    };

    pushStep({
        phase: 'PHASE 1: BUILD HEAP (O(N))',
        heapSize: n,
        activeIdx: null,
        compareIdx: null,
        swappedPair: null,
        leafBadge: true,
        tag: 'build-heap',
        bubble: `Leaves [${Math.floor(n / 2)}..${n - 1}] have 0 children — already valid 1-node heaps! Start bottom-up at i = ${Math.floor(n / 2) - 1}.`
    });

    const siftDown = (heapSize, startI, phaseLabel, tagName) => {
        let i = startI;
        while (i < heapSize) {
            const left = 2 * i + 1;
            const right = 2 * i + 2;
            let largest = i;
            if (left < heapSize) {
                comparisons += 1;
                if (arr[left] > arr[largest]) largest = left;
            }
            if (right < heapSize) {
                comparisons += 1;
                if (arr[right] > arr[largest]) largest = right;
            }
            if (largest !== i) {
                [arr[i], arr[largest]] = [arr[largest], arr[i]];
                swaps += 1;
                pushStep({
                    phase: phaseLabel,
                    heapSize,
                    activeIdx: largest,
                    compareIdx: i,
                    swappedPair: [i, largest],
                    leafBadge: false,
                    tag: tagName,
                    bubble: `heapifyDown(${i}): swapped [${i}] and [${largest}] (bigger child ${arr[i]} rises).`
                });
                i = largest;
            } else {
                break;
            }
        }
    };

    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        siftDown(n, i, 'PHASE 1: BUILD HEAP (O(N))', 'build-heap');
    }

    pushStep({
        phase: 'PHASE 1 COMPLETE',
        heapSize: n,
        activeIdx: 0,
        compareIdx: null,
        swappedPair: null,
        leafBadge: false,
        tag: 'build-heap',
        bubble: `Bottom-Up buildHeap finished in O(N)! Max value ${arr[0]} sits at root [0].`
    });

    for (let end = n - 1; end > 0; end--) {
        const top = arr[0];
        [arr[0], arr[end]] = [arr[end], arr[0]];
        swaps += 1;
        locked.add(end);

        pushStep({
            phase: 'PHASE 2: EXTRACT & SHRINK',
            heapSize: end,
            activeIdx: 0,
            compareIdx: end,
            swappedPair: [0, end],
            leafBadge: false,
            tag: 'heapsort-loop',
            bubble: `Swap root ${top} into Sorted Zone [${end}], shrink heapSize to ${end}, and siftDown(0).`
        });

        if (end > 1) {
            siftDown(end, 0, 'PHASE 2: EXTRACT & SHRINK', 'heapsort-loop');
        }
    }

    locked.add(0);
    pushStep({
        phase: 'SORTED IN O(1) EXTRA RAM',
        heapSize: 0,
        activeIdx: null,
        compareIdx: null,
        swappedPair: null,
        leafBadge: false,
        tag: 'heapsort-loop',
        bubble: `Complete! All ${n} elements sorted in-place with ${comparisons} comparisons and ${swaps} swaps.`
    });

    return steps;
}

export default function HeapModuleVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1 state
    const [sec1HeapType, setSec1HeapType] = useState('max'); // 'max' | 'min'
    const [sec1Broken, setSec1Broken] = useState(false);
    const [selectedIdx, setSelectedIdx] = useState(2);

    // Section 2 state
    const [sec2HeapType, setSec2HeapType] = useState('max');
    const [sec2Heap, setSec2Heap] = useState(SEC2_INITIAL_MAX);
    const [insertVal, setInsertVal] = useState(92);
    const [sec2Trace, setSec2Trace] = useState([
        {
            arr: SEC2_INITIAL_MAX,
            activeIdx: 0,
            compareIdx: null,
            swappedPair: null,
            tag: 'index-math',
            bubble: 'Click Insert (Sift-Up) or Extract-Top (Sift-Down) to watch Priority Queue operations step-by-step!'
        }
    ]);
    const [sec2Idx, setSec2Idx] = useState(0);
    const [sec2Playing, setSec2Playing] = useState(false);
    const [sec2Speed, setSec2Speed] = useState(1);
    const [erMode, setErMode] = useState(false);

    // Section 3 state
    const [sec3Array, setSec3Array] = useState(SEC3_INITIAL);
    const sec3Steps = useMemo(() => buildSection3Trace(sec3Array), [sec3Array]);
    const [sec3Idx, setSec3Idx] = useState(0);
    const [sec3Playing, setSec3Playing] = useState(false);

    // Quiz state
    const [quizAnswers, setQuizAnswers] = useState({});

    // Auto-play Section 2
    useEffect(() => {
        if (!sec2Playing) return undefined;
        if (sec2Idx >= sec2Trace.length - 1) {
            const t = setTimeout(() => setSec2Playing(false), 0);
            return () => clearTimeout(t);
        }
        const delay = sec2Speed === 4 ? 250 : sec2Speed === 2 ? 500 : 900;
        const timer = setTimeout(() => setSec2Idx(i => Math.min(i + 1, sec2Trace.length - 1)), delay);
        return () => clearTimeout(timer);
    }, [sec2Playing, sec2Idx, sec2Trace.length, sec2Speed]);

    // Auto-play Section 3
    useEffect(() => {
        if (!sec3Playing) return undefined;
        if (sec3Idx >= sec3Steps.length - 1) {
            const t = setTimeout(() => setSec3Playing(false), 0);
            return () => clearTimeout(t);
        }
        const timer = setTimeout(() => setSec3Idx(i => Math.min(i + 1, sec3Steps.length - 1)), 850);
        return () => clearTimeout(timer);
    }, [sec3Playing, sec3Idx, sec3Steps.length]);

    // Section 1 derived array & violations
    const sec1Arr = useMemo(() => {
        const base = sec1HeapType === 'max' ? [...SEC1_MAX_HEAP] : [...SEC1_MIN_HEAP];
        if (sec1Broken) {
            base[2] = sec1HeapType === 'max' ? 10 : 99;
        }
        return base;
    }, [sec1HeapType, sec1Broken]);

    const sec1Violations = useMemo(() => {
        const badEdges = new Set();
        for (let i = 1; i < sec1Arr.length; i++) {
            const p = Math.floor((i - 1) / 2);
            const broken = sec1HeapType === 'max' ? sec1Arr[i] > sec1Arr[p] : sec1Arr[i] < sec1Arr[p];
            if (broken) badEdges.add(`${p}-${i}`);
        }
        return badEdges;
    }, [sec1Arr, sec1HeapType]);

    const selParent = selectedIdx > 0 ? Math.floor((selectedIdx - 1) / 2) : null;
    const selLeft = 2 * selectedIdx + 1 < sec1Arr.length ? 2 * selectedIdx + 1 : null;
    const selRight = 2 * selectedIdx + 2 < sec1Arr.length ? 2 * selectedIdx + 2 : null;
    const sec1Coords = useMemo(() => getTreeCoords(sec1Arr.length), [sec1Arr.length]);

    const sec2Current = sec2Trace[Math.min(sec2Idx, sec2Trace.length - 1)] || sec2Trace[0];
    const sec2Coords = useMemo(() => getTreeCoords(sec2Current.arr.length), [sec2Current.arr.length]);

    const sec3Current = sec3Steps[Math.min(sec3Idx, sec3Steps.length - 1)] || sec3Steps[0];
    const sec3Coords = useMemo(() => getTreeCoords(sec3Current.arr.length), [sec3Current.arr.length]);

    const handleInsertSec2 = () => {
        if (sec2Heap.length >= 11) {
            onLog?.('Heap reached display capacity (11 nodes). Extract-Top first!');
            return;
        }
        const val = Number(insertVal);
        if (Number.isNaN(val)) return;
        const trace = buildInsertTrace(sec2Heap, val, sec2HeapType === 'max');
        setSec2Trace(trace);
        setSec2Idx(0);
        setSec2Playing(true);
        setSec2Heap(trace[trace.length - 1].arr);
        onLog?.(`Heap Insert(${val}) started Sift-Up.`);
    };

    const handleExtractSec2 = () => {
        if (sec2Heap.length === 0) return;
        const trace = buildExtractTrace(sec2Heap, sec2HeapType === 'max');
        setSec2Trace(trace);
        setSec2Idx(0);
        setSec2Playing(true);
        setSec2Heap(trace[trace.length - 1].arr);
        onLog?.('Heap Extract-Top() started Sift-Down.');
    };

    const handleToggleSec2Type = (nextType) => {
        setSec2Playing(false);
        setSec2HeapType(nextType);
        setErMode(false);
        const initArr = nextType === 'max' ? SEC2_INITIAL_MAX : SEC2_INITIAL_MIN;
        setSec2Heap(initArr);
        setSec2Trace([
            {
                arr: initArr,
                activeIdx: 0,
                compareIdx: null,
                swappedPair: null,
                tag: 'index-math',
                bubble: `Switched to ${nextType === 'max' ? 'Max-Heap' : 'Min-Heap'}! Try Insert or Extract-Top.`
            }
        ]);
        setSec2Idx(0);
    };

    const handleToggleER = () => {
        const nextEr = !erMode;
        setErMode(nextEr);
        setSec2Playing(false);
        setSec2HeapType('max');
        const arr = nextEr ? ER_PRESET_MAX.map(x => x.val) : SEC2_INITIAL_MAX;
        setSec2Heap(arr);
        setSec2Trace([
            {
                arr,
                activeIdx: 0,
                compareIdx: null,
                swappedPair: null,
                tag: 'index-math',
                bubble: nextEr
                    ? 'Hospital ER Priority Queue loaded! Highest severity (95) is always treated first at root [0].'
                    : 'Standard Max-Heap restored.'
            }
        ]);
        setSec2Idx(0);
    };

    const handleShuffleSec3 = () => {
        const next = [...SEC3_INITIAL];
        for (let k = next.length - 1; k > 0; k--) {
            const r = Math.floor(Math.random() * (k + 1));
            [next[k], next[r]] = [next[r], next[k]];
        }
        setSec3Playing(false);
        setSec3Idx(0);
        setSec3Array(next);
        onLog?.(`Module 7.3 HeapSort: shuffled array to [${next.join(', ')}]`);
    };

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'Dual-View Binary Heap Machine',
            subtitle: 'Tree View + Array Index Math',
            icon: GitBranch
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'Insert & Extract-Top Lab',
            subtitle: 'Sift-Up & Sift-Down Priority Queue',
            icon: Layers
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'Bottom-Up O(N) & HeapSort',
            subtitle: '2-Phase In-Place Sorting Pipeline',
            icon: Gauge
        }
    ];

    return (
        <div className="bg-[#F8FAFC] rounded-3xl p-4 sm:p-6 border border-[#E2E8F0] space-y-6 text-[#0F172A]">
            {/* Light-First Header Card */}
            <div className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#99F6E4] text-[#0F766E] text-xs font-bold">
                        <Sparkles size={13} />
                        Module 7.3 • Heaps &amp; HeapSort
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                        How a Flat Array Pretends to Be a Pyramid Tree
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed">
                        A Binary Heap is a{' '}
                        <JargonTip
                            term="Complete Binary Tree"
                            meaning="Filled top-to-bottom, left-to-right with zero gaps so it fits inside a flat array."
                        />{' '}
                        obeying the{' '}
                        <JargonTip
                            term="Max-Heap vs. Min-Heap"
                            meaning="Max-Heap puts the largest key at root [0]; Min-Heap puts the smallest key at root [0]."
                        />{' '}
                        rule using{' '}
                        <JargonTip
                            term="Array Index Math 2i+1 / 2i+2"
                            meaning="parent = floor((i-1)/2), left = 2*i + 1, right = 2*i + 2 — zero pointers needed!"
                        />.
                    </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs space-y-1">
                    <div className="text-[#475569] font-bold">Complexity Snapshot</div>
                    <div className="font-mono text-[#047857] font-bold">push / pop: O(log N)</div>
                    <div className="font-mono text-[#1D4ED8] font-bold">buildHeap: O(N)</div>
                    <div className="font-mono text-[#134E4A] font-bold">HeapSort: O(N log N) • O(1) RAM</div>
                </div>
            </div>

            {/* 3 Clean White Section Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {sections.map(sec => {
                    const Icon = sec.icon;
                    const active = activeSection === sec.id;
                    return (
                        <button
                            key={sec.id}
                            type="button"
                            onClick={() => {
                                setActiveSection(sec.id);
                                setSec2Playing(false);
                                setSec3Playing(false);
                            }}
                            className={`text-left p-4 rounded-2xl border transition-all cursor-pointer bg-white ${
                                active
                                    ? 'border-[#134E4A] ring-2 ring-[#CCFBF1] shadow-sm'
                                    : 'border-[#E2E8F0] hover:border-[#99F6E4]'
                            }`}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                                    active
                                        ? 'bg-[#134E4A] text-white'
                                        : 'bg-[#ECFDF5] text-[#0F766E]'
                                }`}>
                                    {sec.badge}
                                </span>
                                <Icon size={17} className={active ? 'text-[#134E4A]' : 'text-[#475569]'} />
                            </div>
                            <div className="font-extrabold text-sm text-[#0F172A]">{sec.title}</div>
                            <div className="text-xs text-[#475569] mt-0.5">{sec.subtitle}</div>
                        </button>
                    );
                })}
            </div>

            {/* SECTION 1: DUAL-VIEW BINARY HEAP MACHINE */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    1. Split-Screen Tree View + Array Index Math Inspector
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Click any node <code className="font-mono font-bold">i</code> to highlight its Parent, Left Child, and Right Child in both views!
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <div className="flex items-center bg-[#F8FAFC] p-1 rounded-xl border border-[#E2E8F0]">
                                    <button
                                        type="button"
                                        onClick={() => { setSec1HeapType('max'); setSec1Broken(false); }}
                                        className={`px-3 py-1 rounded-lg text-xs font-bold ${
                                            sec1HeapType === 'max' ? 'bg-[#134E4A] text-white' : 'text-[#475569]'
                                        }`}
                                    >
                                        Max-Heap (Biggest Top)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => { setSec1HeapType('min'); setSec1Broken(false); }}
                                        className={`px-3 py-1 rounded-lg text-xs font-bold ${
                                            sec1HeapType === 'min' ? 'bg-[#134E4A] text-white' : 'text-[#475569]'
                                        }`}
                                    >
                                        Min-Heap (Smallest Top)
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setSec1Broken(b => !b)}
                                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                        sec1Broken
                                            ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                            : 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                                    }`}
                                >
                                    {sec1Broken ? <ShieldCheck size={14} /> : <AlertTriangle size={14} />}
                                    {sec1Broken ? 'Validate Heap' : 'Break Heap Rule'}
                                </button>
                            </div>
                        </div>

                        {/* Split Screen */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                            <div className="lg:col-span-6 p-4 rounded-2xl bg-white border border-[#E2E8F0] space-y-2">
                                <div className="text-[11px] text-[#475569] border border-dashed border-[#CBD5E1] rounded-lg px-3 py-1.5 text-center">
                                    Complete Binary Tree Rule: Fill Top-to-Bottom, Left-to-Right (No Gaps!)
                                </div>
                                <svg viewBox="0 0 440 205" className="w-full max-w-[440px] mx-auto select-none">
                                    {sec1Arr.map((_, idx) => {
                                        if (idx === 0) return null;
                                        const p = Math.floor((idx - 1) / 2);
                                        const isBad = sec1Violations.has(`${p}-${idx}`);
                                        return (
                                            <line
                                                key={`s1-e-${p}-${idx}`}
                                                x1={sec1Coords[p].x}
                                                y1={sec1Coords[p].y}
                                                x2={sec1Coords[idx].x}
                                                y2={sec1Coords[idx].y}
                                                stroke={isBad ? '#BE123C' : '#CBD5E1'}
                                                strokeWidth={isBad ? 3.5 : 2}
                                            />
                                        );
                                    })}
                                    {sec1Arr.map((val, idx) => {
                                        const { x, y } = sec1Coords[idx];
                                        const isSel = idx === selectedIdx;
                                        const isPar = idx === selParent;
                                        const isLeft = idx === selLeft;
                                        const isRight = idx === selRight;
                                        const isBadNode = sec1Broken && idx === 2;

                                        let fill = '#FFFFFF';
                                        let stroke = '#CBD5E1';
                                        let text = '#0F172A';
                                        if (isBadNode) { fill = '#FFF1F2'; stroke = '#BE123C'; text = '#BE123C'; }
                                        else if (isSel) { fill = '#EFF6FF'; stroke = '#1D4ED8'; text = '#1D4ED8'; }
                                        else if (isPar) { fill = '#FEF3C7'; stroke = '#B45309'; text = '#B45309'; }
                                        else if (isLeft) { fill = '#ECFDF5'; stroke = '#047857'; text = '#047857'; }
                                        else if (isRight) { fill = '#F0F9FF'; stroke = '#0369A1'; text = '#0369A1'; }

                                        return (
                                            <g key={`s1-n-${idx}`} onClick={() => setSelectedIdx(idx)} className="cursor-pointer">
                                                <circle cx={x} cy={y} r={20} fill={fill} stroke={stroke} strokeWidth={2.5} />
                                                <text x={x} y={y + 4} textAnchor="middle" fontSize="13" fontWeight="800" fill={text}>
                                                    {val}
                                                </text>
                                                <text x={x} y={y + 32} textAnchor="middle" fontSize="10" fontFamily="monospace" fill="#475569">
                                                    [{idx}]
                                                </text>
                                            </g>
                                        );
                                    })}
                                </svg>
                            </div>

                            <div className="lg:col-span-6 p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-4">
                                <div className="text-xs font-extrabold text-[#0F172A]">
                                    Underlying <code className="font-mono">vector&lt;int&gt; heap</code> Array
                                </div>
                                <div className="flex flex-wrap items-center gap-2">
                                    {sec1Arr.map((val, idx) => {
                                        const isSel = idx === selectedIdx;
                                        const isPar = idx === selParent;
                                        const isLeft = idx === selLeft;
                                        const isRight = idx === selRight;
                                        const isBadNode = sec1Broken && idx === 2;

                                        let cls = 'bg-white border-[#CBD5E1] text-[#0F172A]';
                                        if (isBadNode) cls = 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]';
                                        else if (isSel) cls = 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]';
                                        else if (isPar) cls = 'bg-[#FEF3C7] border-[#B45309] text-[#B45309]';
                                        else if (isLeft) cls = 'bg-[#ECFDF5] border-[#047857] text-[#047857]';
                                        else if (isRight) cls = 'bg-[#F0F9FF] border-[#0369A1] text-[#0369A1]';

                                        return (
                                            <button
                                                key={`s1-arr-${idx}`}
                                                type="button"
                                                onClick={() => setSelectedIdx(idx)}
                                                className={`w-13 h-14 rounded-xl border-2 flex flex-col items-center justify-center font-extrabold cursor-pointer ${cls}`}
                                            >
                                                <span className="text-sm">{val}</span>
                                                <span className="text-[10px] font-mono">[{idx}]</span>
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Live Formula Badges */}
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs">
                                    <div className="p-2.5 rounded-xl bg-[#FEF3C7] border border-[#FCD34D] text-[#B45309] font-bold">
                                        Parent: {selParent !== null ? `floor((${selectedIdx}-1)/2) = ${selParent}` : 'None (Root)'}
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] font-bold">
                                        Left: {selLeft !== null ? `2(${selectedIdx})+1 = ${selLeft}` : 'None (Leaf)'}
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-[#F0F9FF] border border-[#BAE6FD] text-[#0369A1] font-bold">
                                        Right: {selRight !== null ? `2(${selectedIdx})+2 = ${selRight}` : 'None (Leaf)'}
                                    </div>
                                </div>

                                {sec1Violations.size > 0 && (
                                    <div className="p-3 rounded-xl bg-[#FFF1F2] border border-[#BE123C] text-[#BE123C] text-xs font-bold">
                                        Heap Rule Violation! Node [2] = {sec1Arr[2]} breaks the {sec1HeapType === 'max' ? 'Max-Heap' : 'Min-Heap'} rule against its child [5] = {sec1Arr[5]}!
                                    </div>
                                )}
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Zero-Pointer Array Index Math"
                            badge={`i = ${selectedIdx}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="index-math"
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => setActiveSection(2)}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold"
                        >
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 2: INSERT & EXTRACT-TOP LAB */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    2. Priority Queue Engine: <code className="font-mono">Insert</code> (Sift-Up) &amp; <code className="font-mono">Extract-Top</code> (Sift-Down)
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Practice{' '}
                                    <JargonTip
                                        term="Sift-Up / Bubble-Up"
                                        meaning="After appending to the end, swap upward with parent (i-1)/2 until the heap rule holds."
                                    />{' '}
                                    and{' '}
                                    <JargonTip
                                        term="Sift-Down / Heapify"
                                        meaning="After moving the last leaf to root [0], swap downward with the winning child until settled."
                                    />.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => handleToggleSec2Type('max')}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                        sec2HeapType === 'max' ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-white text-[#475569] border-[#E2E8F0]'
                                    }`}
                                >
                                    Max-Heap
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleToggleSec2Type('min')}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                        sec2HeapType === 'min' ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-white text-[#475569] border-[#E2E8F0]'
                                    }`}
                                >
                                    Min-Heap
                                </button>
                                <button
                                    type="button"
                                    onClick={handleToggleER}
                                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                        erMode ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]' : 'bg-white border-[#E2E8F0] text-[#475569]'
                                    }`}
                                >
                                    <Hospital size={13} /> ER Priority Queue
                                </button>
                            </div>
                        </div>

                        {/* Action Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <div className="flex flex-wrap items-center gap-2">
                                <input
                                    type="number"
                                    value={insertVal}
                                    onChange={(e) => setInsertVal(e.target.value)}
                                    className="w-20 px-2.5 py-1.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-bold text-[#0F172A]"
                                />
                                <button
                                    type="button"
                                    onClick={handleInsertSec2}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-bold"
                                >
                                    <Plus size={13} /> <ArrowUp size={13} /> Insert (Sift-Up)
                                </button>
                                <button
                                    type="button"
                                    onClick={handleExtractSec2}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#EFF6FF] border border-[#1D4ED8] text-[#1D4ED8] text-xs font-bold"
                                >
                                    <ArrowDown size={13} /> Extract-Top (Sift-Down)
                                </button>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => { setSec2Playing(false); setSec2Idx(i => Math.max(0, i - 1)); }}
                                    disabled={sec2Idx === 0}
                                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs font-bold"
                                >
                                    <SkipBack size={13} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setSec2Playing(p => !p)}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                                >
                                    {sec2Playing ? <Pause size={13} /> : <Play size={13} />}
                                    {sec2Playing ? 'Pause' : 'Play'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setSec2Playing(false); setSec2Idx(i => Math.min(sec2Trace.length - 1, i + 1)); }}
                                    disabled={sec2Idx >= sec2Trace.length - 1}
                                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs font-bold"
                                >
                                    <SkipForward size={13} />
                                </button>
                                <div className="flex items-center bg-white rounded-xl p-0.5 border border-[#E2E8F0]">
                                    {[1, 2, 4].map(spd => (
                                        <button
                                            key={spd}
                                            type="button"
                                            onClick={() => setSec2Speed(spd)}
                                            className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                                                sec2Speed === spd ? 'bg-[#134E4A] text-white' : 'text-[#475569]'
                                            }`}
                                        >
                                            {spd}x
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => handleToggleSec2Type(sec2HeapType)}
                                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold"
                                >
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                        </div>

                        {/* Visual Tree + Array */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                            <div className="lg:col-span-6 p-4 rounded-2xl bg-white border border-[#E2E8F0]">
                                <svg viewBox="0 0 440 235" className="w-full max-w-[440px] mx-auto select-none">
                                    {sec2Current.arr.map((_, idx) => {
                                        if (idx === 0) return null;
                                        const p = Math.floor((idx - 1) / 2);
                                        return (
                                            <line
                                                key={`s2-e-${p}-${idx}`}
                                                x1={sec2Coords[p].x}
                                                y1={sec2Coords[p].y}
                                                x2={sec2Coords[idx].x}
                                                y2={sec2Coords[idx].y}
                                                stroke="#CBD5E1"
                                                strokeWidth={2}
                                            />
                                        );
                                    })}
                                    {sec2Current.arr.map((val, idx) => {
                                        const { x, y } = sec2Coords[idx];
                                        const isAct = idx === sec2Current.activeIdx;
                                        const isCmp = idx === sec2Current.compareIdx;
                                        const fill = isAct ? '#EFF6FF' : isCmp ? '#FEF3C7' : '#FFFFFF';
                                        const stroke = isAct ? '#1D4ED8' : isCmp ? '#B45309' : '#CBD5E1';
                                        const text = isAct ? '#1D4ED8' : isCmp ? '#B45309' : '#0F172A';
                                        return (
                                            <g key={`s2-n-${idx}`}>
                                                <circle cx={x} cy={y} r={19} fill={fill} stroke={stroke} strokeWidth={2.5} />
                                                <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill={text}>
                                                    {val}
                                                </text>
                                            </g>
                                        );
                                    })}
                                </svg>
                            </div>

                            <div className="lg:col-span-6 space-y-3">
                                <div className="flex flex-wrap gap-2">
                                    {sec2Current.arr.map((val, idx) => {
                                        const isAct = idx === sec2Current.activeIdx;
                                        const isCmp = idx === sec2Current.compareIdx;
                                        return (
                                            <div
                                                key={`s2-a-${idx}`}
                                                className={`w-12 h-13 rounded-xl border-2 flex flex-col items-center justify-center font-extrabold ${
                                                    isAct
                                                        ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]'
                                                        : isCmp
                                                            ? 'bg-[#FEF3C7] border-[#B45309] text-[#B45309]'
                                                            : 'bg-white border-[#CBD5E1] text-[#0F172A]'
                                                }`}
                                            >
                                                <span className="text-sm">{val}</span>
                                                <span className="text-[10px] font-mono">[{idx}]</span>
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]">
                                    <span className="px-2 py-0.5 rounded bg-[#ECFDF5] text-[#047857] text-[10px] font-extrabold mr-2">
                                        Step {sec2Idx + 1}/{sec2Trace.length}
                                    </span>
                                    {sec2Current.bubble}
                                </div>
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Priority Queue Operations (push & pop)"
                            badge={sec2HeapType === 'max' ? 'Max-Heap' : 'Min-Heap'}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={sec2Current.tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => { setActiveSection(3); setSec2Playing(false); }}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold"
                        >
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 3: BOTTOM-UP O(N) BUILDHEAP & IN-PLACE HEAPSORT */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    3. Bottom-Up O(N) BuildHeap &amp; In-Place HeapSort
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Starts at{' '}
                                    <JargonTip
                                        term="Last Non-Leaf Node n/2 - 1"
                                        meaning="Leaf nodes (n/2 .. n-1) have 0 children, so Bottom-Up buildHeap runs in O(N) instead of O(N log N)!"
                                    />{' '}
                                    and sorts in{' '}
                                    <JargonTip
                                        term="In-Place O(1) Auxiliary Space"
                                        meaning="Swaps root [0] into the sorted suffix on the right without allocating any temp[] buffer."
                                    />.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handleShuffleSec3}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#EFF6FF] border border-[#1D4ED8] text-[#1D4ED8] text-xs font-bold"
                                >
                                    <Shuffle size={13} /> New Random Array
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setSec3Playing(false); setSec3Idx(i => Math.max(0, i - 1)); }}
                                    disabled={sec3Idx === 0}
                                    className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] disabled:opacity-40 text-xs font-bold"
                                >
                                    <SkipBack size={13} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setSec3Playing(p => !p)}
                                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                                >
                                    {sec3Playing ? <Pause size={13} /> : <Play size={13} />}
                                    {sec3Playing ? 'Pause' : 'Auto-Play'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setSec3Playing(false); setSec3Idx(i => Math.min(sec3Steps.length - 1, i + 1)); }}
                                    disabled={sec3Idx >= sec3Steps.length - 1}
                                    className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] disabled:opacity-40 text-xs font-bold"
                                >
                                    <SkipForward size={13} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setSec3Playing(false); setSec3Idx(0); }}
                                    className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold"
                                >
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                        </div>

                        {/* Light Stat Pills */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                                <div className="text-[10px] font-bold text-[#475569] uppercase">Comparisons</div>
                                <div className="text-sm font-extrabold font-mono text-[#0F172A]">{sec3Current.comparisons}</div>
                            </div>
                            <div className="p-3 rounded-xl bg-[#FEF3C7] border border-[#FCD34D]">
                                <div className="text-[10px] font-bold text-[#B45309] uppercase">Swaps</div>
                                <div className="text-sm font-extrabold font-mono text-[#B45309]">{sec3Current.swaps}</div>
                            </div>
                            <div className="p-3 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE]">
                                <div className="text-[10px] font-bold text-[#1D4ED8] uppercase">Active Heap Size</div>
                                <div className="text-sm font-extrabold font-mono text-[#1D4ED8]">{sec3Current.heapSize}</div>
                            </div>
                            <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0]">
                                <div className="text-[10px] font-bold text-[#047857] uppercase">Sorted Suffix Size</div>
                                <div className="text-sm font-extrabold font-mono text-[#047857]">{sec3Current.locked.size}</div>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                            <div className="lg:col-span-6 p-4 rounded-2xl bg-white border border-[#E2E8F0]">
                                <svg viewBox="0 0 440 205" className="w-full max-w-[440px] mx-auto select-none">
                                    {sec3Current.arr.map((_, idx) => {
                                        if (idx === 0) return null;
                                        const p = Math.floor((idx - 1) / 2);
                                        const dim = idx >= sec3Current.heapSize || sec3Current.locked.has(idx);
                                        return (
                                            <line
                                                key={`s3-e-${p}-${idx}`}
                                                x1={sec3Coords[p].x}
                                                y1={sec3Coords[p].y}
                                                x2={sec3Coords[idx].x}
                                                y2={sec3Coords[idx].y}
                                                stroke={dim ? '#E2E8F0' : '#CBD5E1'}
                                                strokeDasharray={dim ? '4 4' : undefined}
                                                strokeWidth={2}
                                            />
                                        );
                                    })}
                                    {sec3Current.arr.map((val, idx) => {
                                        const { x, y } = sec3Coords[idx];
                                        const isLocked = sec3Current.locked.has(idx);
                                        const isAct = idx === sec3Current.activeIdx && !isLocked;
                                        const isCmp = idx === sec3Current.compareIdx && !isLocked;
                                        const fill = isLocked ? '#ECFDF5' : isAct ? '#EFF6FF' : isCmp ? '#FEF3C7' : '#FFFFFF';
                                        const stroke = isLocked ? '#047857' : isAct ? '#1D4ED8' : isCmp ? '#B45309' : '#CBD5E1';
                                        const text = isLocked ? '#047857' : isAct ? '#1D4ED8' : isCmp ? '#B45309' : '#0F172A';
                                        return (
                                            <g key={`s3-n-${idx}`} opacity={idx >= sec3Current.heapSize && !isLocked ? 0.35 : 1}>
                                                <circle cx={x} cy={y} r={19} fill={fill} stroke={stroke} strokeWidth={2.5} />
                                                <text x={x} y={y + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill={text}>
                                                    {val}
                                                </text>
                                            </g>
                                        );
                                    })}
                                </svg>
                            </div>

                            <div className="lg:col-span-6 space-y-3">
                                <div className="flex flex-wrap items-center gap-2">
                                    {sec3Current.arr.map((val, idx) => {
                                        const isLocked = sec3Current.locked.has(idx);
                                        const isAct = idx === sec3Current.activeIdx && !isLocked;
                                        const isLeaf = sec3Current.leafBadge && idx >= Math.floor(sec3Current.arr.length / 2);
                                        return (
                                            <div key={`s3-a-${idx}`} className="flex flex-col items-center gap-1">
                                                <div
                                                    className={`w-12 h-13 rounded-xl border-2 flex flex-col items-center justify-center font-extrabold ${
                                                        isLocked
                                                            ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                                            : isAct
                                                                ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]'
                                                                : isLeaf
                                                                    ? 'bg-[#F8FAFC] border-[#CBD5E1] text-[#475569]'
                                                                    : 'bg-white border-[#CBD5E1] text-[#0F172A]'
                                                    }`}
                                                >
                                                    <span className="text-sm">{val}</span>
                                                    <span className="text-[10px] font-mono">[{idx}]</span>
                                                </div>
                                                {isLocked && <span className="text-[9px] font-bold text-[#047857]">Sorted</span>}
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] text-xs font-bold">
                                    Why Bottom-Up buildHeap is O(N): Half the nodes are leaves (0 work), so total work converges to linear O(N) instead of O(N log N)!
                                </div>

                                <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]">
                                    <span className="px-2 py-0.5 rounded bg-[#134E4A] text-white text-[10px] font-extrabold mr-2">
                                        {sec3Current.phase}
                                    </span>
                                    {sec3Current.bubble}
                                </div>
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Bottom-Up buildHeap & In-Place HeapSort"
                            badge={`Step ${sec3Idx + 1}/${sec3Steps.length}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={sec3Current.tag}
                        />
                    </div>
                </div>
            )}

            {/* Crisp Light Referencing Code Table */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-3">
                <h3 className="text-sm font-extrabold text-[#0F172A]">
                    Referencing Code &amp; Line-by-Line Lookup Table
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left border-collapse">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[#475569] border-b border-[#E2E8F0]">
                                <th className="p-2.5 font-extrabold">Code Line</th>
                                <th className="p-2.5 font-extrabold">What It Does Visually</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                            {CODE_LOOKUP_ROWS.map((row, idx) => (
                                <tr key={`lookup-${idx}`} className="bg-white hover:bg-[#F8FAFC]">
                                    <td className="p-2.5 font-mono text-[11px] text-[#134E4A] font-semibold whitespace-nowrap">
                                        {row.code}
                                    </td>
                                    <td className="p-2.5 text-[#475569]">{row.meaning}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Light Mini-Quiz */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-4">
                <h3 className="text-sm font-extrabold text-[#0F172A]">
                    Check Your Understanding (Module 7.3 Mini-Quiz)
                </h3>
                <div className="space-y-4">
                    {QUIZ_QUESTIONS.map((q, qIdx) => {
                        const chosen = quizAnswers[qIdx];
                        const answered = chosen !== undefined;
                        return (
                            <div key={`quiz-${qIdx}`} className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2.5">
                                <div className="text-xs font-extrabold text-[#0F172A]">
                                    {qIdx + 1}. {q.question}
                                </div>
                                <div className="grid grid-cols-1 gap-1.5">
                                    {q.options.map((opt, oIdx) => {
                                        const isSelected = chosen === oIdx;
                                        const isCorrect = oIdx === q.correctIdx;
                                        let btnStyle = 'bg-white border-[#E2E8F0] text-[#0F172A] hover:border-[#134E4A]';
                                        if (answered) {
                                            if (isCorrect) btnStyle = 'bg-[#ECFDF5] border-[#047857] text-[#047857] font-bold';
                                            else if (isSelected) btnStyle = 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]';
                                        }
                                        return (
                                            <button
                                                key={`opt-${oIdx}`}
                                                type="button"
                                                onClick={() => setQuizAnswers(prev => ({ ...prev, [qIdx]: oIdx }))}
                                                className={`text-left px-3 py-2 rounded-lg border text-xs flex items-center justify-between transition-colors ${btnStyle}`}
                                            >
                                                <span>{opt}</span>
                                                {answered && isCorrect && <CheckCircle2 size={14} className="text-[#047857] shrink-0" />}
                                                {answered && isSelected && !isCorrect && <XCircle size={14} className="text-[#BE123C] shrink-0" />}
                                            </button>
                                        );
                                    })}
                                </div>
                                {answered && (
                                    <div className="text-[11px] text-[#475569] bg-white px-3 py-2 rounded-lg border border-[#E2E8F0]">
                                        {q.explanation}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
