import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Crown,
    Gauge,
    GitBranch,
    HelpCircle,
    Lock,
    Pause,
    Play,
    RotateCcw,
    Shuffle,
    SkipBack,
    SkipForward,
    Sparkles,
    Terminal,
    XCircle
} from 'lucide-react';

const SECTION1_INITIAL = [14, 48, 25, 62, 19, 81, 33];
const SECTION2_INITIAL = [24, 15, 72, 9, 53, 41, 60];
const INSTABILITY_INITIAL = [
    { id: '30a', val: 30, label: '30ₐ', tone: 'blue' },
    { id: '30b', val: 30, label: '30ᵦ', tone: 'amber' },
    { id: '10', val: 10, label: '10', tone: 'slate' }
];

// Coordinates for a 7-node complete binary tree in a 420x210 SVG viewBox
const TREE_COORDS = [
    { x: 210, y: 34 },  // 0 (root)
    { x: 112, y: 104 }, // 1 (left)
    { x: 308, y: 104 }, // 2 (right)
    { x: 60, y: 176 },  // 3
    { x: 164, y: 176 }, // 4
    { x: 256, y: 176 }, // 5
    { x: 360, y: 176 }  // 6
];

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const HEAPIFY_SNIPPETS = {
    cpp: [
        { tag: 'children', text: 'int largest = i, left = 2 * i + 1, right = 2 * i + 2;' },
        { tag: 'compare-left', text: 'if (left < heapSize && arr[left] > arr[largest]) largest = left;' },
        { tag: 'compare-right', text: 'if (right < heapSize && arr[right] > arr[largest]) largest = right;' },
        { tag: 'sink-swap', text: 'if (largest != i) { swap(arr[i], arr[largest]); heapify(arr, heapSize, largest); }' }
    ],
    python: [
        { tag: 'children', text: 'largest, left, right = i, 2 * i + 1, 2 * i + 2' },
        { tag: 'compare-left', text: 'if left < heap_size and arr[left] > arr[largest]: largest = left' },
        { tag: 'compare-right', text: 'if right < heap_size and arr[right] > arr[largest]: largest = right' },
        { tag: 'sink-swap', text: 'if largest != i: arr[i], arr[largest] = arr[largest], arr[i]; heapify(arr, heap_size, largest)' }
    ],
    js: [
        { tag: 'children', text: 'let largest = i, left = 2 * i + 1, right = 2 * i + 2;' },
        { tag: 'compare-left', text: 'if (left < heapSize && arr[left] > arr[largest]) largest = left;' },
        { tag: 'compare-right', text: 'if (right < heapSize && arr[right] > arr[largest]) largest = right;' },
        { tag: 'sink-swap', text: 'if (largest !== i) { [arr[i], arr[largest]] = [arr[largest], arr[i]]; heapify(arr, heapSize, largest); }' }
    ]
};

const HEAPSORT_SNIPPETS = {
    cpp: [
        { tag: 'build-loop', text: 'for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i); // Phase 1' },
        { tag: 'children', text: 'int largest = i, left = 2 * i + 1, right = 2 * i + 2;' },
        { tag: 'compare-left', text: 'if (left < heapSize && arr[left] > arr[largest]) largest = left;' },
        { tag: 'compare-right', text: 'if (right < heapSize && arr[right] > arr[largest]) largest = right;' },
        { tag: 'sink-swap', text: 'if (largest != i) { swap(arr[i], arr[largest]); heapify(arr, heapSize, largest); }' },
        { tag: 'extract-max', text: 'for (int end = n - 1; end > 0; end--) { swap(arr[0], arr[end]); heapify(arr, end, 0); } // Phase 2' }
    ],
    python: [
        { tag: 'build-loop', text: 'for i in range(n // 2 - 1, -1, -1): heapify(arr, n, i)  # Phase 1' },
        { tag: 'children', text: 'largest, left, right = i, 2 * i + 1, 2 * i + 2' },
        { tag: 'compare-left', text: 'if left < heap_size and arr[left] > arr[largest]: largest = left' },
        { tag: 'compare-right', text: 'if right < heap_size and arr[right] > arr[largest]: largest = right' },
        { tag: 'sink-swap', text: 'if largest != i: arr[i], arr[largest] = arr[largest], arr[i]; heapify(arr, heap_size, largest)' },
        { tag: 'extract-max', text: 'for end in range(n - 1, 0, -1): arr[0], arr[end] = arr[end], arr[0]; heapify(arr, end, 0)  # Phase 2' }
    ],
    js: [
        { tag: 'build-loop', text: 'for (let i = Math.floor(n / 2) - 1; i >= 0; i--) heapify(arr, n, i); // Phase 1' },
        { tag: 'children', text: 'let largest = i, left = 2 * i + 1, right = 2 * i + 2;' },
        { tag: 'compare-left', text: 'if (left < heapSize && arr[left] > arr[largest]) largest = left;' },
        { tag: 'compare-right', text: 'if (right < heapSize && arr[right] > arr[largest]) largest = right;' },
        { tag: 'sink-swap', text: 'if (largest !== i) { [arr[i], arr[largest]] = [arr[largest], arr[i]]; heapify(arr, heapSize, largest); }' },
        { tag: 'extract-max', text: 'for (let end = n - 1; end > 0; end--) { [arr[0], arr[end]] = [arr[end], arr[0]]; heapify(arr, end, 0); } // Phase 2' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'int left = 2 * i + 1, right = 2 * i + 2;',
        meaning: 'Locate left and right children directly inside the flat array with zero pointers.',
        tag: 'children'
    },
    {
        code: 'if (left < heapSize && arr[left] > arr[largest])',
        meaning: 'Find the biggest boss among parent i and its left/right children.',
        tag: 'compare-left'
    },
    {
        code: 'swap(arr[i], arr[largest]); heapify(arr, heapSize, largest);',
        meaning: 'Sink the smaller parent down the tree until the Max-Heap rule holds.',
        tag: 'sink-swap'
    },
    {
        code: 'for (int i = n / 2 - 1; i >= 0; i--) heapify(arr, n, i);',
        meaning: 'Phase 1: Build Max-Heap bottom-up starting from the last non-leaf node.',
        tag: 'build-loop'
    },
    {
        code: 'swap(arr[0], arr[end]); heapify(arr, end, 0);',
        meaning: 'Phase 2: Lock the max root at the end, shrink heapSize, and fix the new root.',
        tag: 'extract-max'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'In a 0-indexed flat array representing a Binary Heap, where are the Left and Right children of node i?',
        options: [
            'i + 1 and i + 2',
            '2*i + 1 and 2*i + 2',
            'i / 2 and i * 2'
        ],
        correctIdx: 1,
        explanation: 'Every level doubles in size, so node i jumps to 2*i + 1 (left) and 2*i + 2 (right) without any pointers!'
    },
    {
        question: 'Why does Phase 1 (buildMaxHeap) start at index n/2 - 1 instead of n - 1?',
        options: [
            'Indices n/2 through n - 1 are Leaf Nodes with no children, so each is already a valid 1-node heap',
            'Indices n/2 through n - 1 are already sorted',
            'Because heapify() crashes on odd indices'
        ],
        correctIdx: 0,
        explanation: 'About half the nodes in a complete binary tree are leaves, so Phase 1 skips them and starts at the last non-leaf parent.'
    },
    {
        question: 'Which statement accurately compares Heap Sort with Merge Sort and Quick Sort?',
        options: [
            'Heap Sort is Stable and takes O(N) extra space',
            'Heap Sort guarantees O(N log N) worst-case time AND O(1) in-place auxiliary space, but is Unstable',
            'Heap Sort degrades to O(N²) on already-sorted arrays'
        ],
        correctIdx: 1,
        explanation: 'Heap Sort combines O(N log N) worst-case safety with O(1) in-place memory, though long-range root swaps make it unstable.'
    }
];

function JargonTip({ term, meaning }) {
    const [open, setOpen] = useState(false);
    return (
        <span className="relative inline-flex items-center">
            <button
                type="button"
                onClick={() => setOpen(v => !v)}
                onMouseEnter={() => setOpen(true)}
                onMouseLeave={() => setOpen(false)}
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200 font-semibold text-[11px] hover:bg-blue-100 transition-colors cursor-pointer"
            >
                <span>{term}</span>
                <HelpCircle size={11} className="shrink-0" />
            </button>
            {open && (
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-30 w-60 p-2.5 rounded-xl bg-slate-900 text-white text-[11px] leading-snug shadow-lg pointer-events-none">
                    <strong className="text-blue-300 block mb-0.5">{term}:</strong>
                    {meaning}
                </span>
            )}
        </span>
    );
}

function ReferenceCodeCard({ title, badge, snippets, codeLang, onChangeLang, activeTag }) {
    const [copied, setCopied] = useState(false);
    const lines = snippets?.[codeLang] || snippets?.cpp || [];

    const handleCopy = () => {
        if (!navigator?.clipboard) return;
        const fullText = lines.map(l => l.text).join('\n');
        navigator.clipboard.writeText(fullText).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        }).catch(() => {});
    };

    return (
        <div className="bg-slate-950 rounded-2xl border border-slate-800 shadow-md overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 mr-1">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <Terminal size={14} className="text-purple-400" />
                    <span className="text-xs font-bold text-slate-200">{title}</span>
                    {badge && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 font-semibold">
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
                                        ? 'bg-purple-600 text-white'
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
                                    ? 'bg-purple-500/25 border-l-2 border-purple-400 text-purple-100 font-semibold'
                                    : 'text-slate-300 border-l-2 border-transparent'
                            }`}
                        >
                            <span className="text-slate-600 select-none w-4 text-right shrink-0">{idx + 1}</span>
                            <pre className="whitespace-pre">{highlightCodeLine(line.text, codeLang)}</pre>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function buildSingleHeapifyTrace(initialArr, startIdx) {
    const arr = [...initialArr];
    const n = arr.length;
    const steps = [
        {
            arr: [...arr],
            currentI: startIdx,
            leftIdx: 2 * startIdx + 1 < n ? 2 * startIdx + 1 : null,
            rightIdx: 2 * startIdx + 2 < n ? 2 * startIdx + 2 : null,
            largestIdx: startIdx,
            swappedPair: null,
            tag: 'children',
            bubble: `Starting heapify(${startIdx}) on node [${startIdx}] = ${arr[startIdx]}. Compute left = ${2 * startIdx + 1} and right = ${2 * startIdx + 2}.`
        }
    ];

    let i = startIdx;
    while (i < n) {
        const left = 2 * i + 1;
        const right = 2 * i + 2;
        let largest = i;

        if (left < n) {
            const leftWins = arr[left] > arr[largest];
            if (leftWins) largest = left;
            steps.push({
                arr: [...arr],
                currentI: i,
                leftIdx: left,
                rightIdx: right < n ? right : null,
                largestIdx: largest,
                swappedPair: null,
                tag: 'compare-left',
                bubble: leftWins
                    ? `Left child [${left}] = ${arr[left]} > ${arr[i]}! New largest boss is [${left}].`
                    : `Left child [${left}] = ${arr[left]} <= ${arr[largest]}, so [${largest}] stays largest.`
            });
        }

        if (right < n) {
            const rightWins = arr[right] > arr[largest];
            if (rightWins) largest = right;
            steps.push({
                arr: [...arr],
                currentI: i,
                leftIdx: left < n ? left : null,
                rightIdx: right,
                largestIdx: largest,
                swappedPair: null,
                tag: 'compare-right',
                bubble: rightWins
                    ? `Right child [${right}] = ${arr[right]} > ${arr[left < n && arr[left] > arr[i] ? left : i]}! New largest boss is [${right}].`
                    : `Right child [${right}] = ${arr[right]} <= ${arr[largest]}, so [${largest}] stays largest.`
            });
        }

        if (largest !== i) {
            [arr[i], arr[largest]] = [arr[largest], arr[i]];
            steps.push({
                arr: [...arr],
                currentI: i,
                leftIdx: left < n ? left : null,
                rightIdx: right < n ? right : null,
                largestIdx: i,
                swappedPair: [i, largest],
                tag: 'sink-swap',
                bubble: `Swap parent [${i}] with bigger child [${largest}]! Now sink down and check node [${largest}] = ${arr[largest]} next.`
            });
            i = largest;
        } else {
            steps.push({
                arr: [...arr],
                currentI: i,
                leftIdx: left < n ? left : null,
                rightIdx: right < n ? right : null,
                largestIdx: i,
                swappedPair: null,
                tag: 'sink-swap',
                bubble: `Parent [${i}] = ${arr[i]} is already >= both children! Max-Heap rule restored.`
            });
            break;
        }
    }

    return steps;
}

function buildHeapSortTrace(initialArr) {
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
        phase: 'BUILD HEAP',
        heapSize: n,
        currentI: null,
        leftIdx: null,
        rightIdx: null,
        largestIdx: null,
        swappedPair: null,
        leafNotice: true,
        tag: 'build-loop',
        bubble: `Phase 1: Leaf nodes [3..6] have no children — each is already a valid 1-node heap! Start heapify() at last non-leaf index ${Math.floor(n / 2) - 1}.`
    });

    const runHeapify = (heapSize, rootIdx, phaseLabel) => {
        let i = rootIdx;
        while (i < heapSize) {
            const left = 2 * i + 1;
            const right = 2 * i + 2;
            let largest = i;

            pushStep({
                phase: phaseLabel,
                heapSize,
                currentI: i,
                leftIdx: left < heapSize ? left : null,
                rightIdx: right < heapSize ? right : null,
                largestIdx: largest,
                swappedPair: null,
                leafNotice: false,
                tag: 'children',
                bubble: `heapify(${i}) inside active heapSize=${heapSize}: checking children left=${left < heapSize ? left : '—'}, right=${right < heapSize ? right : '—'}.`
            });

            if (left < heapSize) {
                comparisons += 1;
                if (arr[left] > arr[largest]) largest = left;
                pushStep({
                    phase: phaseLabel,
                    heapSize,
                    currentI: i,
                    leftIdx: left,
                    rightIdx: right < heapSize ? right : null,
                    largestIdx: largest,
                    swappedPair: null,
                    leafNotice: false,
                    tag: 'compare-left',
                    bubble: `Compare left [${left}]=${arr[left]} vs [${i}]=${arr[i]} -> largest is [${largest}]=${arr[largest]}.`
                });
            }

            if (right < heapSize) {
                comparisons += 1;
                if (arr[right] > arr[largest]) largest = right;
                pushStep({
                    phase: phaseLabel,
                    heapSize,
                    currentI: i,
                    leftIdx: left < heapSize ? left : null,
                    rightIdx: right,
                    largestIdx: largest,
                    swappedPair: null,
                    leafNotice: false,
                    tag: 'compare-right',
                    bubble: `Compare right [${right}]=${arr[right]} -> largest boss is [${largest}]=${arr[largest]}.`
                });
            }

            if (largest !== i) {
                [arr[i], arr[largest]] = [arr[largest], arr[i]];
                swaps += 1;
                pushStep({
                    phase: phaseLabel,
                    heapSize,
                    currentI: i,
                    leftIdx: left < heapSize ? left : null,
                    rightIdx: right < heapSize ? right : null,
                    largestIdx: i,
                    swappedPair: [i, largest],
                    leafNotice: false,
                    tag: 'sink-swap',
                    bubble: `Swap [${i}] and [${largest}] so bigger boss ${arr[i]} moves up! Continue sinking at [${largest}].`
                });
                i = largest;
            } else {
                break;
            }
        }
    };

    // Phase 1: Build Max-Heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        runHeapify(n, i, 'BUILD HEAP');
    }

    pushStep({
        phase: 'BUILD HEAP',
        heapSize: n,
        currentI: 0,
        leftIdx: 1,
        rightIdx: 2,
        largestIdx: 0,
        swappedPair: null,
        leafNotice: false,
        tag: 'build-loop',
        bubble: `Phase 1 Complete! The biggest boss (${arr[0]}) now sits proudly on the Purple ROOT THRONE (arr[0])!`
    });

    // Phase 2: Extract Max & Shrink
    for (let end = n - 1; end > 0; end--) {
        const harvested = arr[0];
        [arr[0], arr[end]] = [arr[end], arr[0]];
        swaps += 1;
        locked.add(end);

        pushStep({
            phase: 'SORT & SHRINK',
            heapSize: end,
            currentI: 0,
            leftIdx: null,
            rightIdx: null,
            largestIdx: null,
            swappedPair: [0, end],
            leafNotice: false,
            tag: 'extract-max',
            bubble: `Phase 2: Swap ROOT THRONE (${harvested}) into sorted seat [${end}]! Lock [${end}] emerald green and shrink heapSize to ${end}.`
        });

        if (end > 1) {
            runHeapify(end, 0, 'SORT & SHRINK');
        }
    }

    locked.add(0);
    pushStep({
        phase: 'SORT & SHRINK',
        heapSize: 0,
        currentI: null,
        leftIdx: null,
        rightIdx: null,
        largestIdx: null,
        swappedPair: null,
        leafNotice: false,
        tag: 'extract-max',
        bubble: `All ${n} elements locked in sorted order! Finished in ${comparisons} comparisons and ${swaps} in-place swaps.`
    });

    return steps;
}

function BinaryHeapTreeSvg({
    arr,
    heapSize,
    lockedSet,
    selectedIdx,
    currentI,
    leftIdx,
    rightIdx,
    largestIdx,
    swappedPair,
    onSelectNode
}) {
    const selLeft = selectedIdx !== null && 2 * selectedIdx + 1 < heapSize ? 2 * selectedIdx + 1 : null;
    const selRight = selectedIdx !== null && 2 * selectedIdx + 2 < heapSize ? 2 * selectedIdx + 2 : null;
    const selParent = selectedIdx !== null && selectedIdx > 0 ? Math.floor((selectedIdx - 1) / 2) : null;

    return (
        <svg viewBox="0 0 420 215" className="w-full max-w-[460px] mx-auto select-none">
            {/* Edges */}
            {arr.map((_, idx) => {
                if (idx === 0) return null;
                const parent = Math.floor((idx - 1) / 2);
                const pCoord = TREE_COORDS[parent];
                const cCoord = TREE_COORDS[idx];
                const isDisconnected = idx >= heapSize || lockedSet?.has(idx);

                const isHighlightedArc =
                    (selectedIdx !== null && ((parent === selectedIdx && (idx === selLeft || idx === selRight)) || (idx === selectedIdx && parent === selParent))) ||
                    (currentI !== null && parent === currentI && (idx === leftIdx || idx === rightIdx));

                return (
                    <line
                        key={`edge-${parent}-${idx}`}
                        x1={pCoord.x}
                        y1={pCoord.y}
                        x2={cCoord.x}
                        y2={cCoord.y}
                        stroke={isHighlightedArc ? '#7c3aed' : isDisconnected ? '#e2e8f0' : '#94a3b8'}
                        strokeWidth={isHighlightedArc ? 3.2 : 2}
                        strokeDasharray={isDisconnected ? '4 4' : undefined}
                        className="transition-all"
                    />
                );
            })}

            {/* Nodes */}
            {arr.map((val, idx) => {
                const { x, y } = TREE_COORDS[idx];
                const isLocked = lockedSet?.has(idx);
                const isDisconnected = idx >= heapSize && !isLocked;
                const isRoot = idx === 0 && !isLocked;
                const isCurrent = idx === currentI;
                const isChild = idx === leftIdx || idx === rightIdx || idx === selLeft || idx === selRight;
                const isLargest = idx === largestIdx && idx !== currentI;
                const isSwapped = swappedPair && swappedPair.includes(idx);
                const isSelected = idx === selectedIdx;

                let fill = '#ffffff';
                let stroke = '#64748b';
                let textFill = '#0f172a';

                if (isLocked) {
                    fill = '#10b981';
                    stroke = '#047857';
                    textFill = '#ffffff';
                } else if (isRoot) {
                    fill = '#7c3aed';
                    stroke = '#5b21b6';
                    textFill = '#ffffff';
                } else if (isCurrent) {
                    fill = '#f59e0b';
                    stroke = '#b45309';
                    textFill = '#ffffff';
                } else if (isLargest) {
                    fill = '#ede9fe';
                    stroke = '#7c3aed';
                    textFill = '#4c1d95';
                } else if (isChild) {
                    fill = '#e0f2fe';
                    stroke = '#0284c7';
                    textFill = '#0c4a6e';
                }

                return (
                    <g
                        key={`node-${idx}`}
                        onClick={() => onSelectNode?.(idx)}
                        onMouseEnter={() => onSelectNode?.(idx)}
                        className="cursor-pointer"
                        opacity={isDisconnected ? 0.3 : 1}
                    >
                        {(isSelected || isSwapped) && (
                            <circle
                                cx={x}
                                cy={y}
                                r={25}
                                fill="none"
                                stroke={isSwapped ? '#0ea5e9' : '#a855f7'}
                                strokeWidth={3}
                            />
                        )}
                        <circle
                            cx={x}
                            cy={y}
                            r={20}
                            fill={fill}
                            stroke={stroke}
                            strokeWidth={2.5}
                        />
                        <text
                            x={x}
                            y={y + 4}
                            textAnchor="middle"
                            fontSize="13"
                            fontWeight="800"
                            fill={textFill}
                        >
                            {val}
                        </text>
                        <text
                            x={x}
                            y={y + 32}
                            textAnchor="middle"
                            fontSize="10"
                            fontFamily="monospace"
                            fontWeight="700"
                            fill="#64748b"
                        >
                            [{idx}]
                        </text>
                    </g>
                );
            })}
        </svg>
    );
}

export default function HeapSortVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1 state: Array-as-a-Tree + heapify(i) sink-down
    const [selectedNode, setSelectedNode] = useState(0);
    const [heapifyRoot, setHeapifyRoot] = useState(0);
    const sec1Steps = useMemo(
        () => buildSingleHeapifyTrace(SECTION1_INITIAL, heapifyRoot),
        [heapifyRoot]
    );
    const [sec1Idx, setSec1Idx] = useState(0);
    const [sec1Playing, setSec1Playing] = useState(false);

    // Section 2 state: Full 2-Phase Heap Sort
    const [sec2Array, setSec2Array] = useState(SECTION2_INITIAL);
    const sec2Steps = useMemo(() => buildHeapSortTrace(sec2Array), [sec2Array]);
    const [sec2Idx, setSec2Idx] = useState(0);
    const [sec2Playing, setSec2Playing] = useState(false);
    const [sec2Speed, setSec2Speed] = useState(1);

    // Section 3 state
    const [labAInput, setLabAInput] = useState('sorted'); // 'sorted' | 'reverse' | 'random'
    const [instabStep, setInstabStep] = useState(0);
    const [quizAnswers, setQuizAnswers] = useState({});

    // Auto-play Section 1
    useEffect(() => {
        if (!sec1Playing) return undefined;
        if (sec1Idx >= sec1Steps.length - 1) {
            const t = setTimeout(() => setSec1Playing(false), 0);
            return () => clearTimeout(t);
        }
        const timer = setTimeout(() => setSec1Idx(i => Math.min(i + 1, sec1Steps.length - 1)), 950);
        return () => clearTimeout(timer);
    }, [sec1Playing, sec1Idx, sec1Steps.length]);

    // Auto-play Section 2
    useEffect(() => {
        if (!sec2Playing) return undefined;
        if (sec2Idx >= sec2Steps.length - 1) {
            const t = setTimeout(() => setSec2Playing(false), 0);
            return () => clearTimeout(t);
        }
        const delay = sec2Speed === 4 ? 220 : sec2Speed === 2 ? 480 : 900;
        const timer = setTimeout(() => setSec2Idx(i => Math.min(i + 1, sec2Steps.length - 1)), delay);
        return () => clearTimeout(timer);
    }, [sec2Playing, sec2Idx, sec2Steps.length, sec2Speed]);

    const sec1Current = sec1Steps[sec1Idx] || sec1Steps[0];
    const sec2Current = sec2Steps[sec2Idx] || sec2Steps[0];

    const handleShuffleSec2 = () => {
        const next = [...SECTION2_INITIAL];
        for (let k = next.length - 1; k > 0; k--) {
            const r = Math.floor(Math.random() * (k + 1));
            [next[k], next[r]] = [next[r], next[k]];
        }
        setSec2Playing(false);
        setSec2Idx(0);
        setSec2Array(next);
        onLog?.(`Heap Sort: shuffled array to [${next.join(', ')}]`);
    };

    const selLeft = 2 * selectedNode + 1 < SECTION1_INITIAL.length ? 2 * selectedNode + 1 : null;
    const selRight = 2 * selectedNode + 2 < SECTION1_INITIAL.length ? 2 * selectedNode + 2 : null;
    const selParent = selectedNode > 0 ? Math.floor((selectedNode - 1) / 2) : null;

    const instabFrames = [
        {
            items: INSTABILITY_INITIAL,
            caption: 'Start with valid Max-Heap [30ₐ, 30ᵦ, 10]. Notice 30ₐ sits BEFORE 30ᵦ on the Root Throne.'
        },
        {
            items: [INSTABILITY_INITIAL[2], INSTABILITY_INITIAL[1], INSTABILITY_INITIAL[0]],
            caption: 'Phase 2 Extract Max: swap Root 30ₐ with last heap element 10 -> [10, 30ᵦ, 30ₐ] and lock 30ₐ at the end!'
        },
        {
            items: [INSTABILITY_INITIAL[2], INSTABILITY_INITIAL[1], INSTABILITY_INITIAL[0]],
            caption: 'Next extract locks 30ᵦ at index 1 -> [10, 30ᵦ, 30ₐ]. 30ₐ jumped behind 30ᵦ — Heap Sort is UNSTABLE!'
        }
    ];
    const instabCurrent = instabFrames[instabStep];

    const labAMetrics = {
        sorted: {
            label: 'Already Sorted [10..70]',
            heap: 'O(N log N) • ~24 comps • O(1) temp',
            merge: 'O(N log N) • ~12 comps • O(N) temp[]',
            quick: 'O(N²) Trap! • 21 comps (lopsided)'
        },
        reverse: {
            label: 'Reverse Sorted [70..10]',
            heap: 'O(N log N) • ~22 comps • O(1) temp',
            merge: 'O(N log N) • ~12 comps • O(N) temp[]',
            quick: 'O(N²) Trap! • 21 comps (lopsided)'
        },
        random: {
            label: 'Random Unsorted [24, 15, 72, 9, 53, 41, 60]',
            heap: 'O(N log N) • Guaranteed • O(1) temp',
            merge: 'O(N log N) • Guaranteed • O(N) temp[]',
            quick: 'O(N log N) avg • Cache-fastest • O(log N) stack'
        }
    }[labAInput];

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'Array-as-a-Tree & Max-Heapify',
            subtitle: 'Zero-Pointer Tree Math + Sink-Down Helper',
            icon: GitBranch
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'Full 2-Phase Heap Sort',
            subtitle: 'Build Max-Heap -> Crown & Harvest Root!',
            icon: Crown
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'Superpowers & Trade-Offs',
            subtitle: 'O(N log N) + O(1) Space & Instability Proof',
            icon: Gauge
        }
    ];

    return (
        <div className="space-y-6">
            {/* Hero Header */}
            <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 rounded-2xl p-5 border border-indigo-800/40 text-white shadow-lg">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1.5 max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-200 text-xs font-bold">
                            <Sparkles size={13} />
                            Module 6.6 • Heap Sort (Binary Max-Heap)
                        </div>
                        <h2 className="text-xl font-extrabold tracking-tight">
                            King of the Hill: Turn Any Flat Array Into a Max-Heap Tree!
                        </h2>
                        <p className="text-xs text-slate-300 leading-relaxed">
                            Heap Sort treats a flat array as a{' '}
                            <JargonTip
                                term="Complete Binary Tree"
                                meaning="A binary tree filled level-by-level from left to right, which maps cleanly onto arr[0..n-1] with zero pointers."
                            />{' '}
                            using the{' '}
                            <JargonTip
                                term="Max-Heap Property"
                                meaning="Every parent node must be >= both of its children, guaranteeing the largest number always sits at root index 0."
                            />
                            , sorting completely{' '}
                            <JargonTip
                                term="In-Place O(1) Space"
                                meaning="Uses zero extra temp[] arrays — all swaps happen inside the original array."
                            />.
                        </p>
                    </div>
                    <div className="bg-slate-900/70 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs space-y-1">
                        <div className="text-slate-400 font-semibold">Complexity Guarantee</div>
                        <div className="font-mono text-emerald-300 font-bold">Best/Avg/Worst: O(N log N)</div>
                        <div className="font-mono text-sky-300 font-bold">Aux Space: O(1) In-Place</div>
                        <div className="font-mono text-amber-300 font-bold">Stability: Unstable</div>
                    </div>
                </div>
            </div>

            {/* 3 Prominent Section Cards */}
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
                                setSec1Playing(false);
                                setSec2Playing(false);
                            }}
                            className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                                active
                                    ? 'bg-purple-50 border-purple-500 shadow-md'
                                    : 'bg-white border-slate-200 hover:border-purple-300 hover:bg-slate-50'
                            }`}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                                    active ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-600'
                                }`}>
                                    {sec.badge}
                                </span>
                                <Icon size={17} className={active ? 'text-purple-600' : 'text-slate-400'} />
                            </div>
                            <div className="font-extrabold text-sm text-slate-900">{sec.title}</div>
                            <div className="text-xs text-slate-500 mt-0.5">{sec.subtitle}</div>
                        </button>
                    );
                })}
            </div>

            {/* SECTION 1: ARRAY-AS-A-TREE & MAX-HEAPIFY LAB */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-slate-900">
                                    1. Dual View: Zero-Pointer Tree Math + <code className="text-purple-700">heapify(i)</code> Sink-Down
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Click or hover any node <code className="font-mono">i</code> to see its{' '}
                                    <JargonTip
                                        term="Child Index Formula 2i+1 / 2i+2"
                                        meaning="Left child = 2*i + 1, Right child = 2*i + 2, Parent = Math.floor((i - 1) / 2)."
                                    />{' '}
                                    and run{' '}
                                    <JargonTip
                                        term="heapify Sink-Down"
                                        meaning="Compares a parent with its left & right children and swaps downward with the bigger child until Max-Heap order holds."
                                    />.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                {[0, 1, 2].map(rootOpt => (
                                    <button
                                        key={rootOpt}
                                        type="button"
                                        onClick={() => { setSec1Playing(false); setHeapifyRoot(rootOpt); setSec1Idx(0); }}
                                        className={`px-2.5 py-1.5 rounded-xl text-xs font-bold border ${
                                            heapifyRoot === rootOpt
                                                ? 'bg-purple-600 text-white border-purple-700'
                                                : 'bg-slate-100 text-slate-700 border-slate-200'
                                        }`}
                                    >
                                        heapify({rootOpt})
                                    </button>
                                ))}
                                <button
                                    type="button"
                                    onClick={() => { setSec1Playing(false); setSec1Idx(i => Math.max(0, i - 1)); }}
                                    disabled={sec1Idx === 0}
                                    className="px-2.5 py-1.5 rounded-xl bg-slate-100 disabled:opacity-40 text-xs font-bold"
                                >
                                    <SkipBack size={14} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setSec1Playing(p => !p)}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-bold"
                                >
                                    {sec1Playing ? <Pause size={14} /> : <Play size={14} />}
                                    {sec1Playing ? 'Pause' : 'Run Sink-Down'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setSec1Playing(false); setSec1Idx(i => Math.min(sec1Steps.length - 1, i + 1)); }}
                                    disabled={sec1Idx >= sec1Steps.length - 1}
                                    className="px-2.5 py-1.5 rounded-xl bg-slate-100 disabled:opacity-40 text-xs font-bold"
                                >
                                    <SkipForward size={14} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setSec1Playing(false); setSec1Idx(0); }}
                                    className="px-2.5 py-1.5 rounded-xl bg-slate-100 text-xs font-bold"
                                >
                                    <RotateCcw size={14} />
                                </button>
                            </div>
                        </div>

                        {/* Dual View Grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                            <div className="lg:col-span-6 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                                <div className="text-[11px] font-extrabold text-slate-600 mb-1 text-center">
                                    Visual Binary Tree (Max-Heap Rule: Parent &gt;= Children)
                                </div>
                                <BinaryHeapTreeSvg
                                    arr={sec1Current.arr}
                                    heapSize={sec1Current.arr.length}
                                    lockedSet={new Set()}
                                    selectedIdx={selectedNode}
                                    currentI={sec1Current.currentI}
                                    leftIdx={sec1Current.leftIdx}
                                    rightIdx={sec1Current.rightIdx}
                                    largestIdx={sec1Current.largestIdx}
                                    swappedPair={sec1Current.swappedPair}
                                    onSelectNode={setSelectedNode}
                                />
                            </div>

                            <div className="lg:col-span-6 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                                <div className="text-[11px] font-extrabold text-slate-600">
                                    Flat RAM Array <code className="font-mono">arr[0..6]</code> (Click/Hover any box)
                                </div>
                                <div className="flex flex-wrap items-center justify-center gap-2">
                                    {sec1Current.arr.map((val, idx) => {
                                        const isSel = idx === selectedNode;
                                        const isCur = idx === sec1Current.currentI;
                                        const isChild = idx === selLeft || idx === selRight;
                                        const isParent = idx === selParent;
                                        return (
                                            <button
                                                key={`s1-arr-${idx}`}
                                                type="button"
                                                onClick={() => setSelectedNode(idx)}
                                                onMouseEnter={() => setSelectedNode(idx)}
                                                className={`w-13 h-14 rounded-xl border-2 flex flex-col items-center justify-center transition-all cursor-pointer ${
                                                    isCur
                                                        ? 'bg-amber-400 border-amber-600 text-slate-950 font-extrabold'
                                                        : isSel
                                                            ? 'bg-purple-600 border-purple-800 text-white font-extrabold'
                                                            : isChild
                                                                ? 'bg-sky-100 border-sky-500 text-sky-950 font-bold'
                                                                : isParent
                                                                    ? 'bg-emerald-100 border-emerald-500 text-emerald-950 font-bold'
                                                                    : 'bg-white border-slate-300 text-slate-800 font-bold'
                                                }`}
                                            >
                                                <span className="text-sm">{val}</span>
                                                <span className="text-[10px] font-mono opacity-80">[{idx}]</span>
                                            </button>
                                        );
                                    })}
                                </div>

                                {/* Live Index Math Readout */}
                                <div className="bg-white rounded-xl border border-slate-200 p-3 text-xs font-mono space-y-1">
                                    <div className="font-sans font-extrabold text-purple-700 text-[11px]">
                                        Live Index Math for Node i = {selectedNode} (value {sec1Current.arr[selectedNode]})
                                    </div>
                                    <div>
                                        Parent: <code>floor(({selectedNode} - 1) / 2)</code> ={' '}
                                        <strong>{selParent !== null ? `[${selParent}] (${sec1Current.arr[selParent]})` : 'None (Root)'}</strong>
                                    </div>
                                    <div>
                                        Left Child: <code>2*{selectedNode} + 1</code> ={' '}
                                        <strong>{selLeft !== null ? `[${selLeft}] (${sec1Current.arr[selLeft]})` : 'None (Leaf)'}</strong>
                                    </div>
                                    <div>
                                        Right Child: <code>2*{selectedNode} + 2</code> ={' '}
                                        <strong>{selRight !== null ? `[${selRight}] (${sec1Current.arr[selRight]})` : 'None (Leaf)'}</strong>
                                    </div>
                                </div>

                                <div className="bg-white rounded-xl border border-purple-200 p-3 text-xs font-semibold text-slate-800">
                                    <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-800 text-[10px] font-extrabold mr-2">
                                        Step {sec1Idx + 1}/{sec1Steps.length}
                                    </span>
                                    {sec1Current.bubble}
                                </div>
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Max-Heapify Sink-Down Helper"
                            badge={`heapify(${heapifyRoot})`}
                            snippets={HEAPIFY_SNIPPETS}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={sec1Current.tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => { setActiveSection(2); setSec1Playing(false); }}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold shadow-sm"
                        >
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 2: FULL 2-PHASE HEAP SORT PLAYGROUND */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-slate-900">
                                    2. Full 2-Phase Heap Sort Playground
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Watch{' '}
                                    <JargonTip
                                        term="Last Non-Leaf Node n/2 - 1"
                                        meaning="In a 7-item array, indices 3..6 are leaves; index 2 (= 7/2 - 1) is the last parent with children."
                                    />{' '}
                                    build the Max-Heap, then harvest the Root Throne into the sorted tail!
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handleShuffleSec2}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold"
                                >
                                    <Shuffle size={13} /> Shuffle Array
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setSec2Playing(false); setSec2Idx(i => Math.max(0, i - 1)); }}
                                    disabled={sec2Idx === 0}
                                    className="px-2.5 py-1.5 rounded-xl bg-slate-100 disabled:opacity-40 text-xs font-bold"
                                >
                                    <SkipBack size={14} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setSec2Playing(p => !p)}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-bold"
                                >
                                    {sec2Playing ? <Pause size={14} /> : <Play size={14} />}
                                    {sec2Playing ? 'Pause' : 'Auto-Play'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setSec2Playing(false); setSec2Idx(i => Math.min(sec2Steps.length - 1, i + 1)); }}
                                    disabled={sec2Idx >= sec2Steps.length - 1}
                                    className="px-2.5 py-1.5 rounded-xl bg-slate-100 disabled:opacity-40 text-xs font-bold"
                                >
                                    <SkipForward size={14} />
                                </button>
                                <div className="flex items-center bg-slate-100 rounded-xl p-0.5 border border-slate-200">
                                    {[1, 2, 4].map(spd => (
                                        <button
                                            key={spd}
                                            type="button"
                                            onClick={() => setSec2Speed(spd)}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-bold ${
                                                sec2Speed === spd ? 'bg-slate-900 text-white' : 'text-slate-600'
                                            }`}
                                        >
                                            {spd}x
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => { setSec2Playing(false); setSec2Idx(0); }}
                                    className="px-2.5 py-1.5 rounded-xl bg-slate-100 text-xs font-bold"
                                >
                                    <RotateCcw size={14} />
                                </button>
                            </div>
                        </div>

                        {/* Live Counters */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            <div className="p-2.5 rounded-xl bg-purple-50 border border-purple-200">
                                <div className="text-[10px] font-bold text-purple-600 uppercase">Active Phase</div>
                                <div className="text-sm font-extrabold text-purple-900">{sec2Current.phase}</div>
                            </div>
                            <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-200">
                                <div className="text-[10px] font-bold text-sky-700 uppercase">Active Heap Size</div>
                                <div className="text-sm font-extrabold font-mono text-sky-900">{sec2Current.heapSize}</div>
                            </div>
                            <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">
                                <div className="text-[10px] font-bold text-amber-700 uppercase">Comparisons</div>
                                <div className="text-sm font-extrabold font-mono text-amber-900">{sec2Current.comparisons}</div>
                            </div>
                            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
                                <div className="text-[10px] font-bold text-emerald-700 uppercase">Swaps</div>
                                <div className="text-sm font-extrabold font-mono text-emerald-900">{sec2Current.swaps}</div>
                            </div>
                        </div>

                        {/* Tree + Array Synchronized View */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                            <div className="lg:col-span-6 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                                <div className="flex items-center justify-between text-[11px] font-extrabold text-slate-600">
                                    <span>Binary Heap Tree</span>
                                    <span className="text-purple-700">Purple = ROOT THRONE (arr[0])</span>
                                </div>
                                <BinaryHeapTreeSvg
                                    arr={sec2Current.arr}
                                    heapSize={sec2Current.heapSize}
                                    lockedSet={sec2Current.locked}
                                    selectedIdx={null}
                                    currentI={sec2Current.currentI}
                                    leftIdx={sec2Current.leftIdx}
                                    rightIdx={sec2Current.rightIdx}
                                    largestIdx={sec2Current.largestIdx}
                                    swappedPair={sec2Current.swappedPair}
                                />
                            </div>

                            <div className="lg:col-span-6 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                                <div className="text-[11px] font-extrabold text-slate-600">
                                    Synchronized Flat Array (Emerald = LOCKED SORTED)
                                </div>
                                <div className="flex flex-wrap items-center justify-center gap-2">
                                    {sec2Current.arr.map((val, idx) => {
                                        const isLocked = sec2Current.locked.has(idx);
                                        const isRoot = idx === 0 && !isLocked;
                                        const isCur = idx === sec2Current.currentI && !isLocked;
                                        const isLeafStamp = sec2Current.leafNotice && idx >= 3;
                                        return (
                                            <div key={`s2-box-${idx}`} className="flex flex-col items-center gap-1">
                                                <div
                                                    className={`w-13 h-14 rounded-xl border-2 flex flex-col items-center justify-center font-extrabold ${
                                                        isLocked
                                                            ? 'bg-emerald-500 border-emerald-700 text-white'
                                                            : isRoot
                                                                ? 'bg-purple-600 border-purple-800 text-white'
                                                                : isCur
                                                                    ? 'bg-amber-400 border-amber-600 text-slate-950'
                                                                    : isLeafStamp
                                                                        ? 'bg-sky-50 border-sky-400 text-sky-900'
                                                                        : 'bg-white border-slate-300 text-slate-800'
                                                    }`}
                                                >
                                                    <span className="text-sm">{val}</span>
                                                    <span className="text-[10px] font-mono opacity-80">[{idx}]</span>
                                                </div>
                                                {isLocked && (
                                                    <span className="text-[9px] font-extrabold text-emerald-700 inline-flex items-center gap-0.5">
                                                        <Lock size={9} /> SORTED
                                                    </span>
                                                )}
                                                {isLeafStamp && (
                                                    <span className="text-[9px] font-bold text-sky-700">Leaf OK</span>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="bg-white rounded-xl border border-slate-200 p-3 text-xs font-semibold text-slate-800">
                                    <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-800 text-[10px] font-extrabold mr-2">
                                        {sec2Idx + 1}/{sec2Steps.length}
                                    </span>
                                    {sec2Current.bubble}
                                </div>
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Full 2-Phase Heap Sort (Live Highlight)"
                            badge={`${sec2Current.phase} • heapSize = ${sec2Current.heapSize}`}
                            snippets={HEAPSORT_SNIPPETS}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={sec2Current.tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => { setActiveSection(3); setSec2Playing(false); }}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold shadow-sm"
                        >
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 3: SUPERPOWERS & TRADE-OFFS */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    {/* Lab A: Best of Both Worlds */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-slate-900">
                                    Lab A — Best of Both Worlds? (Heap Sort vs. Merge Sort vs. Quick Sort)
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Test tricky inputs to see why Heap Sort combines Merge Sort&apos;s O(N log N) safety with Quick Sort&apos;s O(1) memory!
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                {[
                                    { id: 'sorted', label: 'Already Sorted' },
                                    { id: 'reverse', label: 'Reverse Sorted' },
                                    { id: 'random', label: 'Random Array' }
                                ].map(opt => (
                                    <button
                                        key={opt.id}
                                        type="button"
                                        onClick={() => setLabAInput(opt.id)}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                            labAInput === opt.id
                                                ? 'bg-purple-600 text-white border-purple-700'
                                                : 'bg-slate-100 text-slate-700 border-slate-200'
                                        }`}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 space-y-1">
                                <div className="text-xs font-extrabold text-emerald-800">Heap Sort (Winner on Safety + RAM)</div>
                                <div className="text-xs font-mono font-bold text-emerald-950">{labAMetrics.heap}</div>
                                <p className="text-[11px] text-emerald-800">Never degrades to O(N²), needs zero temp[] buffer.</p>
                            </div>
                            <div className="p-4 rounded-2xl bg-blue-50 border border-blue-200 space-y-1">
                                <div className="text-xs font-extrabold text-blue-800">Merge Sort (Winner on Stability)</div>
                                <div className="text-xs font-mono font-bold text-blue-950">{labAMetrics.merge}</div>
                                <p className="text-[11px] text-blue-800">Guaranteed O(N log N) and Stable, but needs O(N) RAM.</p>
                            </div>
                            <div className="p-4 rounded-2xl bg-amber-50 border border-amber-200 space-y-1">
                                <div className="text-xs font-extrabold text-amber-900">Quick Sort (Winner on Cache Speed)</div>
                                <div className="text-xs font-mono font-bold text-amber-950">{labAMetrics.quick}</div>
                                <p className="text-[11px] text-amber-800">Fastest in practice with random pivot, but O(N²) if naive.</p>
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Heap Sort Core (O(N log N) + O(1) Space)"
                            badge={labAMetrics.label}
                            snippets={HEAPSORT_SNIPPETS}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="extract-max"
                        />
                    </div>

                    {/* Lab B: Instability Proof */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="inline-flex items-center gap-2 text-sm font-extrabold text-slate-900">
                                <AlertTriangle size={15} className="text-amber-600" />
                                Lab B — Why Heap Sort Is Unstable ([30ₐ, 30ᵦ, 10])
                            </div>
                            <JargonTip
                                term="Unstable Sort"
                                meaning="Long-range swaps between root index 0 and the end of the heap can flip the original order of equal keys."
                            />
                        </div>

                        <div className="flex items-center justify-center gap-3 py-4 bg-slate-50 rounded-xl border border-slate-200">
                            {instabCurrent.items.map((item, idx) => (
                                <div
                                    key={item.id}
                                    className={`w-16 h-14 rounded-xl border-2 flex flex-col items-center justify-center font-extrabold text-sm ${
                                        item.tone === 'blue'
                                            ? 'bg-blue-100 border-blue-500 text-blue-900'
                                            : item.tone === 'amber'
                                                ? 'bg-amber-100 border-amber-500 text-amber-900'
                                                : 'bg-slate-200 border-slate-400 text-slate-800'
                                    }`}
                                >
                                    <span>{item.label}</span>
                                    <span className="text-[10px] font-mono">[{idx}]</span>
                                </div>
                            ))}
                        </div>
                        <p className="text-xs font-semibold text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                            {instabCurrent.caption}
                        </p>
                        <div className="flex items-center justify-between">
                            <button
                                type="button"
                                onClick={() => setInstabStep(s => Math.max(0, s - 1))}
                                disabled={instabStep === 0}
                                className="px-3 py-1.5 rounded-xl bg-slate-100 disabled:opacity-40 text-xs font-bold"
                            >
                                Prev
                            </button>
                            <span className="text-xs font-mono text-slate-500">Step {instabStep + 1} / 3</span>
                            <button
                                type="button"
                                onClick={() => setInstabStep(s => Math.min(2, s + 1))}
                                disabled={instabStep === 2}
                                className="px-3 py-1.5 rounded-xl bg-purple-600 text-white disabled:opacity-40 text-xs font-bold"
                            >
                                Next <ArrowRight size={12} className="inline ml-1" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Referencing Code & Line-by-Line Lookup Table */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                <h3 className="text-sm font-extrabold text-slate-900">
                    Referencing Code &amp; Line-by-Line Lookup Table
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-100 text-slate-700">
                                <th className="p-2.5 rounded-tl-lg font-extrabold">Code Line</th>
                                <th className="p-2.5 rounded-tr-lg font-extrabold">What It Does Visually</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {CODE_LOOKUP_ROWS.map(row => (
                                <tr key={row.tag} className="hover:bg-purple-50/40">
                                    <td className="p-2.5 font-mono text-[11px] text-purple-900 font-semibold whitespace-nowrap">
                                        {row.code}
                                    </td>
                                    <td className="p-2.5 text-slate-700">{row.meaning}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* 3-Question Mini-Quiz */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                <h3 className="text-sm font-extrabold text-slate-900">
                    Check Your Understanding (Heap Sort Mini-Quiz)
                </h3>
                <div className="space-y-4">
                    {QUIZ_QUESTIONS.map((q, qIdx) => {
                        const chosen = quizAnswers[qIdx];
                        const answered = chosen !== undefined;
                        return (
                            <div key={`quiz-${qIdx}`} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                                <div className="text-xs font-extrabold text-slate-900">
                                    {qIdx + 1}. {q.question}
                                </div>
                                <div className="grid grid-cols-1 gap-1.5">
                                    {q.options.map((opt, oIdx) => {
                                        const isSelected = chosen === oIdx;
                                        const isCorrect = oIdx === q.correctIdx;
                                        let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:border-purple-300';
                                        if (answered) {
                                            if (isCorrect) btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                                            else if (isSelected) btnStyle = 'bg-rose-50 border-rose-400 text-rose-900';
                                        }
                                        return (
                                            <button
                                                key={`opt-${oIdx}`}
                                                type="button"
                                                onClick={() => setQuizAnswers(prev => ({ ...prev, [qIdx]: oIdx }))}
                                                className={`text-left px-3 py-2 rounded-lg border text-xs flex items-center justify-between transition-colors ${btnStyle}`}
                                            >
                                                <span>{opt}</span>
                                                {answered && isCorrect && <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />}
                                                {answered && isSelected && !isCorrect && <XCircle size={14} className="text-rose-500 shrink-0" />}
                                            </button>
                                        );
                                    })}
                                </div>
                                {answered && (
                                    <div className="text-[11px] text-slate-600 bg-white px-3 py-2 rounded-lg border border-slate-200">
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
