import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Gauge,
    GitBranch,
    HelpCircle,
    Layers,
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

const SECTION1_INITIAL = [45, 19, 72, 11, 63, 28, 35];
const SECTION2_INITIAL = [50, 23, 9, 18, 61, 32, 44, 29];
const SORTED_TRAP_ARRAY = [10, 20, 30, 40, 50, 60, 70];
const INSTABILITY_INITIAL = [
    { id: '25a', val: 25, label: '25ₐ', tone: 'blue' },
    { id: '25b', val: 25, label: '25ᵦ', tone: 'amber' },
    { id: '10', val: 10, label: '10', tone: 'slate' }
];

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const PARTITION_SNIPPETS = {
    cpp: [
        { tag: 'choose-pivot', text: 'int pivot = arr[high]; int i = low - 1;' },
        { tag: 'scan', text: 'for (int j = low; j < high; j++) {' },
        { tag: 'check', text: '    if (arr[j] <= pivot) {' },
        { tag: 'pull-left', text: '        i++; swap(arr[i], arr[j]);' },
        { tag: 'loop-end', text: '    }' },
        { tag: 'loop-close', text: '}' },
        { tag: 'lock-pivot', text: 'swap(arr[i + 1], arr[high]); return i + 1;' }
    ],
    python: [
        { tag: 'choose-pivot', text: 'pivot = arr[high]; i = low - 1' },
        { tag: 'scan', text: 'for j in range(low, high):' },
        { tag: 'check', text: '    if arr[j] <= pivot:' },
        { tag: 'pull-left', text: '        i += 1; arr[i], arr[j] = arr[j], arr[i]' },
        { tag: 'lock-pivot', text: 'arr[i + 1], arr[high] = arr[high], arr[i + 1]' },
        { tag: 'return-pivot', text: 'return i + 1' }
    ],
    js: [
        { tag: 'choose-pivot', text: 'const pivot = arr[high]; let i = low - 1;' },
        { tag: 'scan', text: 'for (let j = low; j < high; j++) {' },
        { tag: 'check', text: '    if (arr[j] <= pivot) {' },
        { tag: 'pull-left', text: '        i++; [arr[i], arr[j]] = [arr[j], arr[i]];' },
        { tag: 'loop-end', text: '    }' },
        { tag: 'loop-close', text: '}' },
        { tag: 'lock-pivot', text: '[arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]; return i + 1;' }
    ]
};

const QUICKSORT_SNIPPETS = {
    cpp: [
        { tag: 'base-case', text: 'if (low >= high) return;' },
        { tag: 'choose-pivot', text: 'int pivot = arr[high]; int i = low - 1;' },
        { tag: 'scan', text: 'for (int j = low; j < high; j++)' },
        { tag: 'pull-left', text: '    if (arr[j] <= pivot) { i++; swap(arr[i], arr[j]); }' },
        { tag: 'lock-pivot', text: 'swap(arr[i + 1], arr[high]); int p = i + 1;' },
        { tag: 'recurse-left', text: 'quickSort(arr, low, p - 1);' },
        { tag: 'recurse-right', text: 'quickSort(arr, p + 1, high);' }
    ],
    python: [
        { tag: 'base-case', text: 'if low >= high: return' },
        { tag: 'choose-pivot', text: 'pivot = arr[high]; i = low - 1' },
        { tag: 'scan', text: 'for j in range(low, high):' },
        { tag: 'pull-left', text: '    if arr[j] <= pivot: i += 1; arr[i], arr[j] = arr[j], arr[i]' },
        { tag: 'lock-pivot', text: 'arr[i + 1], arr[high] = arr[high], arr[i + 1]; p = i + 1' },
        { tag: 'recurse-left', text: 'quick_sort(arr, low, p - 1)' },
        { tag: 'recurse-right', text: 'quick_sort(arr, p + 1, high)' }
    ],
    js: [
        { tag: 'base-case', text: 'if (low >= high) return;' },
        { tag: 'choose-pivot', text: 'const pivot = arr[high]; let i = low - 1;' },
        { tag: 'scan', text: 'for (let j = low; j < high; j++)' },
        { tag: 'pull-left', text: '    if (arr[j] <= pivot) { i++; [arr[i], arr[j]] = [arr[j], arr[i]]; }' },
        { tag: 'lock-pivot', text: '[arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]; const p = i + 1;' },
        { tag: 'recurse-left', text: 'quickSort(arr, low, p - 1);' },
        { tag: 'recurse-right', text: 'quickSort(arr, p + 1, high);' }
    ]
};

const RANDOM_SNIPPETS = {
    cpp: [
        { tag: 'base-case', text: 'if (low >= high) return;' },
        { tag: 'random-pivot', text: 'int r = low + rand() % (high - low + 1); swap(arr[r], arr[high]);' },
        { tag: 'choose-pivot', text: 'int pivot = arr[high]; int i = low - 1;' },
        { tag: 'pull-left', text: 'for (int j = low; j < high; j++) if (arr[j] <= pivot) swap(arr[++i], arr[j]);' },
        { tag: 'lock-pivot', text: 'swap(arr[i + 1], arr[high]); int p = i + 1;' },
        { tag: 'recurse-left', text: 'quickSort(arr, low, p - 1); quickSort(arr, p + 1, high);' }
    ],
    python: [
        { tag: 'base-case', text: 'if low >= high: return' },
        { tag: 'random-pivot', text: 'r = random.randint(low, high); arr[r], arr[high] = arr[high], arr[r]' },
        { tag: 'choose-pivot', text: 'pivot = arr[high]; i = low - 1' },
        { tag: 'pull-left', text: 'for j in range(low, high): ... # pull <= pivot left' },
        { tag: 'lock-pivot', text: 'arr[i + 1], arr[high] = arr[high], arr[i + 1]; p = i + 1' },
        { tag: 'recurse-left', text: 'quick_sort(arr, low, p - 1); quick_sort(arr, p + 1, high)' }
    ],
    js: [
        { tag: 'base-case', text: 'if (low >= high) return;' },
        { tag: 'random-pivot', text: 'const r = low + Math.floor(Math.random() * (high - low + 1)); swap(r, high);' },
        { tag: 'choose-pivot', text: 'const pivot = arr[high]; let i = low - 1;' },
        { tag: 'pull-left', text: 'for (let j = low; j < high; j++) if (arr[j] <= pivot) swap(++i, j);' },
        { tag: 'lock-pivot', text: 'swap(i + 1, high); const p = i + 1;' },
        { tag: 'recurse-left', text: 'quickSort(arr, low, p - 1); quickSort(arr, p + 1, high);' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'if (low >= high) return;',
        meaning: 'Base case: 0 or 1 element is already sorted in its seat.',
        tag: 'base-case'
    },
    {
        code: 'int pivot = arr[high]; int i = low - 1;',
        meaning: 'Choose pivot (rightmost box) & place the green smaller-zone wall just before low.',
        tag: 'choose-pivot'
    },
    {
        code: 'if (arr[j] <= pivot) { i++; swap(arr[i], arr[j]); }',
        meaning: 'Pull smaller-or-equal element inside the green wall on the left.',
        tag: 'pull-left'
    },
    {
        code: 'swap(arr[i + 1], arr[high]); return i + 1;',
        meaning: 'Drop pivot right after the green wall into its permanent sorted seat.',
        tag: 'lock-pivot'
    },
    {
        code: 'quickSort(arr, low, p - 1); quickSort(arr, p + 1, high);',
        meaning: 'Recursively sort the left side (< pivot) and right side (> pivot) in-place.',
        tag: 'recurse-left'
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

function buildLomutoPartitionTrace(initialArr) {
    const arr = [...initialArr];
    const low = 0;
    const high = arr.length - 1;
    const pivot = arr[high];
    let i = low - 1;

    const steps = [
        {
            arr: [...arr],
            i,
            j: null,
            pivotIdx: high,
            lockedIdx: null,
            swappedPair: null,
            bubble: `Pick the rightmost box (${pivot}) as the Purple PIVOT. Green wall i starts at -1 (empty smaller zone).`,
            tag: 'choose-pivot',
            comparisons: 0,
            swaps: 0
        }
    ];

    let comparisons = 0;
    let swaps = 0;

    for (let j = low; j < high; j++) {
        comparisons += 1;
        const val = arr[j];
        steps.push({
            arr: [...arr],
            i,
            j,
            pivotIdx: high,
            lockedIdx: null,
            swappedPair: null,
            bubble: `Amber scanner j checks box [${j}] = ${val} against PIVOT ${pivot}.`,
            tag: 'check',
            comparisons,
            swaps
        });

        if (val <= pivot) {
            i += 1;
            const swapped = i !== j;
            if (swapped) {
                [arr[i], arr[j]] = [arr[j], arr[i]];
                swaps += 1;
            }
            steps.push({
                arr: [...arr],
                i,
                j,
                pivotIdx: high,
                lockedIdx: null,
                swappedPair: swapped ? [i, j] : null,
                bubble: swapped
                    ? `${val} <= ${pivot} — Advance wall i to ${i} and swap ${arr[j]} with ${val} to pull ${val} inside the green smaller zone!`
                    : `${val} <= ${pivot} — Advance wall i to ${i}. ${val} is already inside the green smaller zone!`,
                tag: 'pull-left',
                comparisons,
                swaps
            });
        } else {
            steps.push({
                arr: [...arr],
                i,
                j,
                pivotIdx: high,
                lockedIdx: null,
                swappedPair: null,
                bubble: `${val} > ${pivot} — Keep ${val} on the bigger right side! Green wall i stays at ${i}.`,
                tag: 'scan',
                comparisons,
                swaps
            });
        }
    }

    const finalPivotIdx = i + 1;
    if (finalPivotIdx !== high) {
        [arr[finalPivotIdx], arr[high]] = [arr[high], arr[finalPivotIdx]];
        swaps += 1;
    }

    steps.push({
        arr: [...arr],
        i,
        j: null,
        pivotIdx: finalPivotIdx,
        lockedIdx: finalPivotIdx,
        swappedPair: finalPivotIdx !== high ? [finalPivotIdx, high] : null,
        bubble: `Loop finished! Swap PIVOT ${pivot} into seat [${finalPivotIdx}] (right after green wall i). Every box left is <= ${pivot} and every box right is > ${pivot} — ${pivot} is LOCKED FOREVER!`,
        tag: 'lock-pivot',
        comparisons,
        swaps
    });

    return steps;
}

function buildQuickSortTrace(initialArr, useRandomPivot = false, randomSeedList = []) {
    const arr = [...initialArr];
    const locked = new Set();
    const steps = [];
    let comparisons = 0;
    let swaps = 0;
    let seedIdx = 0;
    const partitionSummary = [];

    const pushStep = (payload) => {
        steps.push({
            arr: [...arr],
            locked: new Set(locked),
            comparisons,
            swaps,
            partitionSummary: [...partitionSummary],
            ...payload
        });
    };

    pushStep({
        low: 0,
        high: arr.length - 1,
        i: -1,
        j: null,
        pivotIdx: null,
        swappedPair: null,
        callStack: [`quickSort(0, ${arr.length - 1})`],
        tag: 'choose-pivot',
        bubble: `Ready to sort [${arr.join(', ')}] completely in-place with zero extra arrays!`
    });

    const solve = (low, high, stack) => {
        if (low > high) return;

        if (low === high) {
            locked.add(low);
            pushStep({
                low,
                high,
                i: low - 1,
                j: null,
                pivotIdx: low,
                swappedPair: null,
                callStack: [...stack],
                tag: 'base-case',
                bubble: `Base case: range [${low}..${high}] has only 1 element (${arr[low]}), so it's already in its final seat!`
            });
            return;
        }

        if (useRandomPivot) {
            const span = high - low + 1;
            const offset = randomSeedList.length > 0
                ? randomSeedList[seedIdx % randomSeedList.length] % span
                : Math.floor(span / 2);
            seedIdx += 1;
            const r = low + offset;
            if (r !== high) {
                [arr[r], arr[high]] = [arr[high], arr[r]];
                swaps += 1;
            }
            pushStep({
                low,
                high,
                i: low - 1,
                j: null,
                pivotIdx: high,
                swappedPair: r !== high ? [r, high] : null,
                callStack: [...stack],
                tag: 'random-pivot',
                bubble: `Random pivot picked index ${r} (${arr[high]}) and moved it to end [${high}] to avoid lopsided splits!`
            });
        }

        const pivot = arr[high];
        let i = low - 1;
        let partComps = 0;

        pushStep({
            low,
            high,
            i,
            j: null,
            pivotIdx: high,
            swappedPair: null,
            callStack: [...stack],
            tag: 'choose-pivot',
            bubble: `Partitioning [${low}..${high}] around PIVOT ${pivot} at index ${high}.`
        });

        for (let j = low; j < high; j++) {
            comparisons += 1;
            partComps += 1;
            const val = arr[j];
            if (val <= pivot) {
                i += 1;
                const swapped = i !== j;
                if (swapped) {
                    [arr[i], arr[j]] = [arr[j], arr[i]];
                    swaps += 1;
                }
                pushStep({
                    low,
                    high,
                    i,
                    j,
                    pivotIdx: high,
                    swappedPair: swapped ? [i, j] : null,
                    callStack: [...stack],
                    tag: 'pull-left',
                    bubble: swapped
                        ? `${val} <= ${pivot}: move wall i -> ${i} and swap [${i}] & [${j}].`
                        : `${val} <= ${pivot}: move wall i -> ${i} (already left of wall).`
                });
            } else {
                pushStep({
                    low,
                    high,
                    i,
                    j,
                    pivotIdx: high,
                    swappedPair: null,
                    callStack: [...stack],
                    tag: 'scan',
                    bubble: `${val} > ${pivot}: leave ${val} on the right side.`
                });
            }
        }

        const p = i + 1;
        if (p !== high) {
            [arr[p], arr[high]] = [arr[high], arr[p]];
            swaps += 1;
        }
        locked.add(p);
        partitionSummary.push({
            range: `[${low}..${high}]`,
            pivot,
            pivotPos: p,
            leftSize: p - low,
            rightSize: high - p,
            comps: partComps
        });

        pushStep({
            low,
            high,
            i,
            j: null,
            pivotIdx: p,
            swappedPair: p !== high ? [p, high] : null,
            callStack: [...stack],
            tag: 'lock-pivot',
            bubble: `Pivot ${pivot} locked forever at index ${p}! Left [${low}..${p - 1}] (${p - low} items), Right [${p + 1}..${high}] (${high - p} items).`
        });

        const nextCalls = [];
        if (p + 1 <= high) nextCalls.push(`quickSort(${p + 1}, ${high})`);
        if (low <= p - 1) nextCalls.push(`quickSort(${low}, ${p - 1})`);

        if (low <= p - 1) {
            pushStep({
                low,
                high,
                i,
                j: null,
                pivotIdx: p,
                swappedPair: null,
                callStack: [...stack.slice(0, -1), ...nextCalls],
                tag: 'recurse-left',
                bubble: `Recurse LEFT on [${low}..${p - 1}] while [${p + 1}..${high}] waits on the Call Stack.`
            });
            solve(low, p - 1, [...stack.slice(0, -1), ...(p + 1 <= high ? [`quickSort(${p + 1}, ${high})`] : []), `quickSort(${low}, ${p - 1})`]);
        }

        if (p + 1 <= high) {
            pushStep({
                low,
                high,
                i,
                j: null,
                pivotIdx: p,
                swappedPair: null,
                callStack: [...stack.slice(0, -1), `quickSort(${p + 1}, ${high})`],
                tag: 'recurse-right',
                bubble: `Recurse RIGHT on [${p + 1}..${high}].`
            });
            solve(p + 1, high, [...stack.slice(0, -1), `quickSort(${p + 1}, ${high})`]);
        }
    };

    solve(0, arr.length - 1, [`quickSort(0, ${arr.length - 1})`]);

    for (let k = 0; k < arr.length; k++) locked.add(k);
    pushStep({
        low: 0,
        high: arr.length - 1,
        i: -1,
        j: null,
        pivotIdx: null,
        swappedPair: null,
        callStack: [],
        tag: 'base-case',
        bubble: `All elements locked! Quick Sort finished in-place with ${comparisons} comparisons and ${swaps} swaps.`
    });

    return steps;
}

const QUIZ_QUESTIONS = [
    {
        question: 'After one Lomuto partition pass finishes and places the Pivot at index p, what is guaranteed?',
        options: [
            'The entire array is completely sorted',
            'Every element left of p is <= Pivot, every element right of p is > Pivot, and p is in its final seat',
            'The Pivot is always at index 0'
        ],
        correctIdx: 1,
        explanation: 'Partitioning locks the Pivot into its permanent sorted position with smaller items on the left and larger items on the right.'
    },
    {
        question: 'Why does picking the last element as Pivot on an already-sorted array cause O(N²) worst-case time?',
        options: [
            'Every pivot is the largest element, leaving N - 1 items on one side and 0 on the other (lopsided tree)',
            'Quick Sort allocates N temporary arrays like Merge Sort',
            'Swapping two numbers takes O(N) time'
        ],
        correctIdx: 0,
        explanation: 'Without balanced splits, recursion depth becomes N instead of log N, doing N + (N-1) + ... + 1 = O(N²) work.'
    },
    {
        question: 'How does Quick Sort compare to Merge Sort in auxiliary heap memory and stability?',
        options: [
            'Quick Sort uses O(N) temp arrays and is Stable',
            'Quick Sort sorts in-place (O(log N) stack space) and is Unstable, while Merge Sort uses O(N) temp space and is Stable',
            'Both are Stable and use O(1) stack space'
        ],
        correctIdx: 1,
        explanation: 'Quick Sort swaps elements in-place (which can reorder equal keys, making it unstable), whereas Merge Sort needs an O(N) auxiliary buffer.'
    }
];

export default function QuickSortVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1 state
    const sec1Steps = useMemo(() => buildLomutoPartitionTrace(SECTION1_INITIAL), []);
    const [sec1Idx, setSec1Idx] = useState(0);
    const [sec1Playing, setSec1Playing] = useState(false);

    // Section 2 state
    const [sec2Array, setSec2Array] = useState(SECTION2_INITIAL);
    const sec2Steps = useMemo(() => buildQuickSortTrace(sec2Array, false), [sec2Array]);
    const [sec2Idx, setSec2Idx] = useState(0);
    const [sec2Playing, setSec2Playing] = useState(false);
    const [sec2Speed, setSec2Speed] = useState(1);

    // Section 3 state (Lab A: Sorted Trap vs Random Pivot, Lab B: Instability)
    const [trapMode, setTrapMode] = useState('last'); // 'last' | 'random'
    const [randomSeed, setRandomSeed] = useState([3, 1, 2, 0, 1]);
    const trapSteps = useMemo(
        () => buildQuickSortTrace(SORTED_TRAP_ARRAY, trapMode === 'random', randomSeed),
        [trapMode, randomSeed]
    );
    const [trapIdx, setTrapIdx] = useState(0);

    const [instabStep, setInstabStep] = useState(0);

    // Mini quiz state
    const [quizAnswers, setQuizAnswers] = useState({});

    // Auto-play Section 1
    useEffect(() => {
        if (!sec1Playing) return undefined;
        if (sec1Idx >= sec1Steps.length - 1) {
            const t = setTimeout(() => setSec1Playing(false), 0);
            return () => clearTimeout(t);
        }
        const timer = setTimeout(() => setSec1Idx(i => Math.min(i + 1, sec1Steps.length - 1)), 900);
        return () => clearTimeout(timer);
    }, [sec1Playing, sec1Idx, sec1Steps.length]);

    // Auto-play Section 2
    useEffect(() => {
        if (!sec2Playing) return undefined;
        if (sec2Idx >= sec2Steps.length - 1) {
            const t = setTimeout(() => setSec2Playing(false), 0);
            return () => clearTimeout(t);
        }
        const delay = sec2Speed === 4 ? 200 : sec2Speed === 2 ? 450 : 850;
        const timer = setTimeout(() => setSec2Idx(i => Math.min(i + 1, sec2Steps.length - 1)), delay);
        return () => clearTimeout(timer);
    }, [sec2Playing, sec2Idx, sec2Steps.length, sec2Speed]);

    const sec1Current = sec1Steps[sec1Idx] || sec1Steps[0];
    const sec2Current = sec2Steps[sec2Idx] || sec2Steps[0];
    const trapCurrent = trapSteps[Math.min(trapIdx, trapSteps.length - 1)] || trapSteps[0];

    const handleShuffleSec2 = () => {
        const next = [...SECTION2_INITIAL];
        for (let k = next.length - 1; k > 0; k--) {
            const r = Math.floor(Math.random() * (k + 1));
            [next[k], next[r]] = [next[r], next[k]];
        }
        setSec2Playing(false);
        setSec2Idx(0);
        setSec2Array(next);
        onLog?.(`Quick Sort: shuffled array to [${next.join(', ')}]`);
    };

    const handleRerollRandom = () => {
        const seeds = Array.from({ length: 6 }, () => Math.floor(Math.random() * 100));
        setRandomSeed(seeds);
        setTrapIdx(0);
        onLog?.('Quick Sort Lab A: rolled a new random pivot sequence.');
    };

    const instabFrames = [
        {
            items: INSTABILITY_INITIAL,
            caption: 'Start with [25ₐ, 25ᵦ, 10]. Notice 25ₐ sits BEFORE 25ᵦ. Pivot is rightmost element 10.'
        },
        {
            items: INSTABILITY_INITIAL,
            caption: 'Scanner j checks 25ₐ > 10 and 25ᵦ > 10. Both stay right of green wall i = -1.'
        },
        {
            items: [INSTABILITY_INITIAL[2], INSTABILITY_INITIAL[1], INSTABILITY_INITIAL[0]],
            caption: 'Final pivot swap: swap arr[i + 1] (25ₐ) with pivot (10) -> [10, 25ᵦ, 25ₐ]. 25ₐ jumped behind 25ᵦ — Quick Sort is UNSTABLE!'
        }
    ];
    const instabCurrent = instabFrames[instabStep];

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'The Pivot & Partition Engine',
            subtitle: 'Smaller Left, Pivot Middle, Bigger Right!',
            icon: Layers
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'Full Recursive Quick Sort',
            subtitle: 'Watch Subarrays Shrink & Lock In-Place',
            icon: GitBranch
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'Pivot Traps & vs. Merge Sort',
            subtitle: 'O(N²) Sorted Trap, Random Pivot & Instability',
            icon: Gauge
        }
    ];

    return (
        <div className="space-y-6">
            {/* Top-Level Hero Banner */}
            <div className="bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 rounded-2xl p-5 border border-purple-800/40 text-white shadow-lg">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1.5 max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-200 text-xs font-bold">
                            <Sparkles size={13} />
                            Module 6.5 • Quick Sort (Divide &amp; Conquer via Partitioning)
                        </div>
                        <h2 className="text-xl font-extrabold tracking-tight">
                            Pick a Pivot, Split the Room, Lock It Forever!
                        </h2>
                        <p className="text-xs text-slate-300 leading-relaxed">
                            Quick Sort picks one{' '}
                            <JargonTip
                                term="Pivot"
                                meaning="A chosen reference number used to split a range into smaller items on the left and bigger items on the right."
                            />
                            , runs{' '}
                            <JargonTip
                                term="Lomuto Partition"
                                meaning="A single left-to-right scan with green wall i and amber scanner j that moves <= pivot items left and drops the pivot in its final seat."
                            />
                            , and sorts both sides{' '}
                            <JargonTip
                                term="In-Place Sorting"
                                meaning="Sorting directly inside the original array by swapping elements, without allocating a second O(N) temp[] array."
                            />.
                        </p>
                    </div>
                    <div className="bg-slate-900/70 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs space-y-1">
                        <div className="text-slate-400 font-semibold">Quick Complexity Snapshot</div>
                        <div className="font-mono text-emerald-300 font-bold">Average: O(N log N)</div>
                        <div className="font-mono text-rose-300 font-bold">Worst (Sorted): O(N²)</div>
                        <div className="font-mono text-sky-300 font-bold">Extra Space: O(log N) stack</div>
                    </div>
                </div>
            </div>

            {/* 3 Prominent Visual Section Cards */}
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

            {/* SECTION 1: THE PIVOT & PARTITION ENGINE */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-slate-900">
                                    1. Step-by-Step Lomuto Partition Engine
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Master one single <code className="px-1 py-0.5 rounded bg-slate-100 font-mono">partition(arr, 0, 6)</code> pass before adding recursion.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => { setSec1Playing(false); setSec1Idx(i => Math.max(0, i - 1)); }}
                                    disabled={sec1Idx === 0}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-xs font-bold text-slate-700"
                                >
                                    <SkipBack size={14} /> Step Back
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setSec1Playing(p => !p)}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold shadow-sm"
                                >
                                    {sec1Playing ? <Pause size={14} /> : <Play size={14} />}
                                    {sec1Playing ? 'Pause' : 'Auto-Play'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setSec1Playing(false); setSec1Idx(i => Math.min(sec1Steps.length - 1, i + 1)); }}
                                    disabled={sec1Idx >= sec1Steps.length - 1}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-xs font-bold text-slate-700"
                                >
                                    Step Forward <SkipForward size={14} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setSec1Playing(false); setSec1Idx(0); }}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700"
                                >
                                    <RotateCcw size={14} /> Reset
                                </button>
                            </div>
                        </div>

                        {/* Legend */}
                        <div className="flex flex-wrap items-center gap-3 text-xs">
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-purple-50 border border-purple-200 text-purple-800 font-bold">
                                <span className="w-2.5 h-2.5 rounded-full bg-purple-600" /> Purple = PIVOT ({SECTION1_INITIAL[SECTION1_INITIAL.length - 1]})
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800 font-bold">
                                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500" /> i = Green Wall (End of &lt;= Pivot Zone)
                            </span>
                            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-amber-50 border border-amber-200 text-amber-800 font-bold">
                                <span className="w-2.5 h-2.5 rounded-full bg-amber-500" /> j = Amber Scanner
                            </span>
                        </div>

                        {/* Boxes Visual */}
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                            <div className="flex flex-wrap items-center justify-center gap-3 pt-4 pb-2">
                                {sec1Current.arr.map((val, idx) => {
                                    const isPivot = idx === sec1Current.pivotIdx;
                                    const isLocked = idx === sec1Current.lockedIdx;
                                    const isJ = idx === sec1Current.j;
                                    const inSmallerZone = idx <= sec1Current.i && !isLocked;
                                    const isSwapped = sec1Current.swappedPair && sec1Current.swappedPair.includes(idx);

                                    return (
                                        <div key={`s1-box-${idx}`} className="flex flex-col items-center gap-1.5 relative">
                                            {/* Pointer badges */}
                                            <div className="h-5 flex items-center gap-1">
                                                {isLocked && (
                                                    <span className="px-2 py-0.5 rounded-full bg-emerald-600 text-white text-[10px] font-extrabold inline-flex items-center gap-1">
                                                        <Lock size={10} /> LOCKED
                                                    </span>
                                                )}
                                                {!isLocked && isPivot && (
                                                    <span className="px-2 py-0.5 rounded-full bg-purple-600 text-white text-[10px] font-extrabold">
                                                        PIVOT
                                                    </span>
                                                )}
                                                {isJ && (
                                                    <span className="px-2 py-0.5 rounded-full bg-amber-500 text-white text-[10px] font-extrabold">
                                                        j
                                                    </span>
                                                )}
                                            </div>

                                            <div
                                                className={`w-14 h-14 rounded-xl border-2 flex items-center justify-center font-extrabold text-base transition-all ${
                                                    isLocked
                                                        ? 'bg-emerald-500 border-emerald-700 text-white shadow-md scale-105'
                                                        : isPivot
                                                            ? 'bg-purple-600 border-purple-800 text-white shadow-md'
                                                            : isJ
                                                                ? 'bg-amber-100 border-amber-500 text-amber-950 scale-105'
                                                                : inSmallerZone
                                                                    ? 'bg-emerald-100 border-emerald-500 text-emerald-900'
                                                                    : 'bg-white border-slate-300 text-slate-800'
                                                } ${isSwapped ? 'ring-4 ring-sky-300' : ''}`}
                                            >
                                                {val}
                                            </div>

                                            <div className="text-[11px] font-mono text-slate-500">
                                                [{idx}]
                                                {idx === sec1Current.i && (
                                                    <span className="ml-1 px-1.5 py-0.5 rounded bg-emerald-600 text-white text-[10px] font-bold">
                                                        i={sec1Current.i}
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {sec1Current.lockedIdx !== null && (
                                <div className="flex justify-center">
                                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-600 text-white text-xs font-extrabold shadow-sm">
                                        <Lock size={13} />
                                        LOCKED FOREVER IN FINAL SORTED SEAT (index {sec1Current.lockedIdx})!
                                    </div>
                                </div>
                            )}

                            {/* Speech Bubble */}
                            <div className="bg-white border border-purple-200 rounded-xl p-3.5 flex items-start gap-3 shadow-xs">
                                <div className="px-2 py-1 rounded-lg bg-purple-100 text-purple-800 text-[11px] font-extrabold shrink-0">
                                    Step {sec1Idx + 1}/{sec1Steps.length}
                                </div>
                                <p className="text-xs font-semibold text-slate-800 leading-relaxed">
                                    {sec1Current.bubble}
                                </p>
                            </div>
                        </div>

                        {/* Synchronized Code Card */}
                        <ReferenceCodeCard
                            title="Lomuto Partition Code (Live Execution)"
                            badge={`i = ${sec1Current.i} • Comparisons: ${sec1Current.comparisons} • Swaps: ${sec1Current.swaps}`}
                            snippets={PARTITION_SNIPPETS}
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

            {/* SECTION 2: FULL RECURSIVE QUICK SORT PLAYGROUND */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-slate-900">
                                    2. Full Recursive Quick Sort Playground (In-Place Divide &amp; Conquer)
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Inactive subarrays dim out so you can watch the active <code className="px-1 rounded bg-slate-100 font-mono">[low .. high]</code> window shrink and lock pivots!
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handleShuffleSec2}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 hover:bg-indigo-100 border border-indigo-200 text-indigo-700 text-xs font-bold"
                                >
                                    <Shuffle size={13} /> Shuffle Array
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setSec2Playing(false); setSec2Idx(i => Math.max(0, i - 1)); }}
                                    disabled={sec2Idx === 0}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-xs font-bold text-slate-700"
                                >
                                    <SkipBack size={14} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setSec2Playing(p => !p)}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-bold"
                                >
                                    {sec2Playing ? <Pause size={14} /> : <Play size={14} />}
                                    {sec2Playing ? 'Pause' : 'Auto-Play'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setSec2Playing(false); setSec2Idx(i => Math.min(sec2Steps.length - 1, i + 1)); }}
                                    disabled={sec2Idx >= sec2Steps.length - 1}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 disabled:opacity-40 text-xs font-bold text-slate-700"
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
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs font-bold text-slate-700"
                                >
                                    <RotateCcw size={14} />
                                </button>
                            </div>
                        </div>

                        {/* Live Counters */}
                        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                            <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200">
                                <div className="text-[10px] font-bold text-slate-500 uppercase">Active Range</div>
                                <div className="text-sm font-extrabold font-mono text-slate-900">
                                    [{sec2Current.low}..{sec2Current.high}]
                                </div>
                            </div>
                            <div className="p-2.5 rounded-xl bg-purple-50 border border-purple-200">
                                <div className="text-[10px] font-bold text-purple-600 uppercase">Current Pivot</div>
                                <div className="text-sm font-extrabold font-mono text-purple-900">
                                    {sec2Current.pivotIdx !== null ? sec2Current.arr[sec2Current.pivotIdx] : '—'}
                                </div>
                            </div>
                            <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">
                                <div className="text-[10px] font-bold text-amber-700 uppercase">Comparisons</div>
                                <div className="text-sm font-extrabold font-mono text-amber-900">
                                    {sec2Current.comparisons}
                                </div>
                            </div>
                            <div className="p-2.5 rounded-xl bg-sky-50 border border-sky-200">
                                <div className="text-[10px] font-bold text-sky-700 uppercase">Swaps</div>
                                <div className="text-sm font-extrabold font-mono text-sky-900">
                                    {sec2Current.swaps}
                                </div>
                            </div>
                            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
                                <div className="text-[10px] font-bold text-emerald-700 uppercase">Locked Pivots</div>
                                <div className="text-sm font-extrabold font-mono text-emerald-900">
                                    {sec2Current.locked.size} / {sec2Current.arr.length}
                                </div>
                            </div>
                        </div>

                        {/* Bar Chart + Call Stack Side-by-Side */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div className="lg:col-span-8 p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col justify-between space-y-4">
                                <div className="h-52 flex items-end justify-center gap-2.5 pt-6">
                                    {sec2Current.arr.map((val, idx) => {
                                        const isLocked = sec2Current.locked.has(idx);
                                        const inActive = idx >= sec2Current.low && idx <= sec2Current.high;
                                        const isPivot = idx === sec2Current.pivotIdx && !isLocked;
                                        const isJ = idx === sec2Current.j;
                                        const isWall = idx <= sec2Current.i && inActive && !isLocked;
                                        const maxVal = Math.max(...sec2Current.arr, 70);
                                        const heightPct = Math.max(18, Math.round((val / maxVal) * 100));

                                        return (
                                            <div
                                                key={`s2-bar-${idx}`}
                                                className={`flex-1 max-w-[54px] flex flex-col items-center gap-1 transition-opacity ${
                                                    inActive || isLocked ? 'opacity-100' : 'opacity-30'
                                                }`}
                                            >
                                                <span className="text-[11px] font-extrabold text-slate-700">{val}</span>
                                                <div
                                                    style={{ height: `${heightPct}%` }}
                                                    className={`w-full rounded-t-xl border-2 transition-all flex items-end justify-center pb-1 ${
                                                        isLocked
                                                            ? 'bg-emerald-500 border-emerald-700 text-white'
                                                            : isPivot
                                                                ? 'bg-purple-600 border-purple-800 text-white'
                                                                : isJ
                                                                    ? 'bg-amber-400 border-amber-600 text-slate-900'
                                                                    : isWall
                                                                        ? 'bg-emerald-200 border-emerald-500 text-emerald-950'
                                                                        : 'bg-white border-slate-300 text-slate-700'
                                                    }`}
                                                >
                                                    {isLocked && <Lock size={11} />}
                                                </div>
                                                <span className="text-[10px] font-mono text-slate-500">[{idx}]</span>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="bg-white border border-slate-200 rounded-xl p-3 text-xs font-semibold text-slate-800 flex items-center gap-2">
                                    <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-800 text-[10px] font-extrabold shrink-0">
                                        {sec2Idx + 1}/{sec2Steps.length}
                                    </span>
                                    <span>{sec2Current.bubble}</span>
                                </div>
                            </div>

                            {/* Call Stack Mini-Tracker */}
                            <div className="lg:col-span-4 p-4 rounded-2xl bg-slate-900 text-white border border-slate-800 flex flex-col justify-between space-y-3">
                                <div>
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-extrabold text-purple-300 flex items-center gap-1.5">
                                            <Layers size={14} /> Recursion Call Stack
                                        </span>
                                        <JargonTip
                                            term="Call Stack Space O(log N)"
                                            meaning="Quick Sort only stores pending [low..high] bounds on the call stack instead of copying array elements."
                                        />
                                    </div>
                                    <p className="text-[11px] text-slate-400 mb-3">
                                        In-place: zero <code className="text-emerald-300">temp[]</code> array needed! Only pending sub-calls wait here:
                                    </p>
                                    <div className="space-y-1.5 max-h-40 overflow-y-auto">
                                        {sec2Current.callStack.length === 0 ? (
                                            <div className="text-xs text-emerald-400 font-bold py-4 text-center border border-dashed border-slate-700 rounded-xl">
                                                Call Stack Empty — All Sorted!
                                            </div>
                                        ) : (
                                            [...sec2Current.callStack].reverse().map((frame, fIdx) => (
                                                <div
                                                    key={`frame-${fIdx}-${frame}`}
                                                    className={`px-3 py-1.5 rounded-lg font-mono text-xs border ${
                                                        fIdx === 0
                                                            ? 'bg-purple-600/30 border-purple-400 text-purple-100 font-bold'
                                                            : 'bg-slate-800 border-slate-700 text-slate-300'
                                                    }`}
                                                >
                                                    {fIdx === 0 ? '▶ ' : '• '}
                                                    {frame}
                                                </div>
                                            ))
                                        )}
                                    </div>
                                </div>
                                <div className="text-[10px] text-slate-400 border-t border-slate-800 pt-2">
                                    Stack depth: <strong className="text-white">{sec2Current.callStack.length}</strong> frame(s)
                                </div>
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Recursive Quick Sort (Live Highlight)"
                            badge={`Range [${sec2Current.low}..${sec2Current.high}]`}
                            snippets={QUICKSORT_SNIPPETS}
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

            {/* SECTION 3: PIVOT CHOICE TRAPS, INSTABILITY & VS MERGE SORT */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    {/* Lab A: Already-Sorted O(N^2) Trap vs Random Pivot */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <div className="inline-flex items-center gap-1.5 text-xs font-extrabold text-rose-600 mb-1">
                                    <AlertTriangle size={14} /> Lab A — Already-Sorted Array [10, 20, 30, 40, 50, 60, 70]
                                </div>
                                <h3 className="text-base font-extrabold text-slate-900">
                                    Why Sorted Input Triggers O(N²) &amp; How Random Pivots Save the Day
                                </h3>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => { setTrapMode('last'); setTrapIdx(0); }}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                                        trapMode === 'last'
                                            ? 'bg-rose-600 text-white border-rose-700'
                                            : 'bg-slate-100 text-slate-700 border-slate-200'
                                    }`}
                                >
                                    Always Last Element (Worst O(N²))
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setTrapMode('random'); setTrapIdx(0); }}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors ${
                                        trapMode === 'random'
                                            ? 'bg-emerald-600 text-white border-emerald-700'
                                            : 'bg-slate-100 text-slate-700 border-slate-200'
                                    }`}
                                >
                                    Randomized Pivot (Avg O(N log N))
                                </button>
                                {trapMode === 'random' && (
                                    <button
                                        type="button"
                                        onClick={handleRerollRandom}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-bold"
                                    >
                                        <Shuffle size={12} /> Re-Roll
                                    </button>
                                )}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div className="lg:col-span-7 p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold text-slate-700">
                                        Partition Splits ({trapMode === 'last' ? 'Lopsided Staircase' : 'Balanced Halving'})
                                    </span>
                                    <JargonTip
                                        term="Worst-Case Lopsided Tree O(N²)"
                                        meaning="If every pivot is the min or max element, one side has N - 1 items and the other has 0, creating N recursion levels."
                                    />
                                </div>
                                <div className="space-y-1.5">
                                    {(trapSteps[trapSteps.length - 1]?.partitionSummary || []).map((row, idx) => (
                                        <div
                                            key={`split-${idx}`}
                                            className={`flex items-center justify-between px-3 py-1.5 rounded-lg text-xs font-mono border ${
                                                trapMode === 'last'
                                                    ? 'bg-rose-50 border-rose-200 text-rose-900'
                                                    : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                                            }`}
                                        >
                                            <span>{row.range} pivot={row.pivot}</span>
                                            <span>
                                                Left: <strong>{row.leftSize}</strong> | Right: <strong>{row.rightSize}</strong> ({row.comps} comps)
                                            </span>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex items-center justify-between pt-2 border-t border-slate-200 text-xs font-bold">
                                    <span>Total Comparisons: <strong className={trapMode === 'last' ? 'text-rose-600' : 'text-emerald-600'}>{trapSteps[trapSteps.length - 1]?.comparisons}</strong></span>
                                    <div className="flex items-center gap-1.5">
                                        <button
                                            type="button"
                                            onClick={() => setTrapIdx(i => Math.max(0, i - 1))}
                                            disabled={trapIdx === 0}
                                            className="px-2 py-1 rounded bg-white border border-slate-300 disabled:opacity-40"
                                        >
                                            <SkipBack size={12} />
                                        </button>
                                        <span className="font-mono text-[11px]">{trapIdx + 1}/{trapSteps.length}</span>
                                        <button
                                            type="button"
                                            onClick={() => setTrapIdx(i => Math.min(trapSteps.length - 1, i + 1))}
                                            disabled={trapIdx >= trapSteps.length - 1}
                                            className="px-2 py-1 rounded bg-white border border-slate-300 disabled:opacity-40"
                                        >
                                            <SkipForward size={12} />
                                        </button>
                                    </div>
                                </div>
                                <div className="text-[11px] text-slate-600 bg-white p-2.5 rounded-lg border border-slate-200">
                                    {trapCurrent.bubble}
                                </div>
                            </div>

                            <div className="lg:col-span-5">
                                <ReferenceCodeCard
                                    title="Randomized Quick Sort"
                                    badge={trapMode === 'random' ? 'Random Fix Active' : 'Last-Element Trap'}
                                    snippets={RANDOM_SNIPPETS}
                                    codeLang={codeLang}
                                    onChangeLang={setCodeLang}
                                    activeTag={trapCurrent.tag}
                                />
                            </div>
                        </div>
                    </div>

                    {/* Lab B: Instability Proof & Cheat-Card vs Merge Sort */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                        <div className="lg:col-span-5 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                            <div className="flex items-center justify-between">
                                <h4 className="text-sm font-extrabold text-slate-900">
                                    Lab B — Instability Proof on [25ₐ, 25ᵦ, 10]
                                </h4>
                                <JargonTip
                                    term="Unstable Sort"
                                    meaning="Equal values (like 25ₐ and 25ᵦ) can swap past each other and lose their original relative order."
                                />
                            </div>
                            <div className="flex items-center justify-center gap-3 py-4 bg-slate-50 rounded-xl border border-slate-200">
                                {instabCurrent.items.map(item => (
                                    <div
                                        key={item.id}
                                        className={`w-16 h-14 rounded-xl border-2 flex items-center justify-center font-extrabold text-sm ${
                                            item.tone === 'blue'
                                                ? 'bg-blue-100 border-blue-500 text-blue-900'
                                                : item.tone === 'amber'
                                                    ? 'bg-amber-100 border-amber-500 text-amber-900'
                                                    : 'bg-purple-600 border-purple-800 text-white'
                                        }`}
                                    >
                                        {item.label}
                                    </div>
                                ))}
                            </div>
                            <p className="text-xs font-semibold text-slate-700 leading-relaxed bg-slate-50 p-3 rounded-xl border border-slate-200">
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

                        <div className="lg:col-span-7 bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                            <h4 className="text-sm font-extrabold text-slate-900">
                                Quick Sort vs. Merge Sort Cheat-Card
                            </h4>
                            <div className="overflow-x-auto">
                                <table className="w-full text-xs text-left border-collapse">
                                    <thead>
                                        <tr className="bg-slate-100 text-slate-700">
                                            <th className="p-2.5 rounded-tl-lg font-extrabold">Property</th>
                                            <th className="p-2.5 font-extrabold text-purple-700">Quick Sort</th>
                                            <th className="p-2.5 rounded-tr-lg font-extrabold text-blue-700">Merge Sort</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-slate-200">
                                        <tr>
                                            <td className="p-2.5 font-bold text-slate-700">Average Time</td>
                                            <td className="p-2.5 font-mono text-emerald-700 font-bold">O(N log N)</td>
                                            <td className="p-2.5 font-mono text-emerald-700 font-bold">O(N log N)</td>
                                        </tr>
                                        <tr>
                                            <td className="p-2.5 font-bold text-slate-700">Worst-Case Time</td>
                                            <td className="p-2.5 font-mono text-rose-600 font-bold">O(N²) (fix w/ Random Pivot)</td>
                                            <td className="p-2.5 font-mono text-emerald-700 font-bold">O(N log N) guaranteed</td>
                                        </tr>
                                        <tr>
                                            <td className="p-2.5 font-bold text-slate-700">Auxiliary Heap Space</td>
                                            <td className="p-2.5 font-mono text-emerald-700 font-bold">O(1) in-place (+ O(log N) stack)</td>
                                            <td className="p-2.5 font-mono text-amber-700 font-bold">O(N) temp[] buffer</td>
                                        </tr>
                                        <tr>
                                            <td className="p-2.5 font-bold text-slate-700">Stability</td>
                                            <td className="p-2.5 font-bold text-rose-600">Unstable</td>
                                            <td className="p-2.5 font-bold text-emerald-700">Stable (via &lt;=)</td>
                                        </tr>
                                        <tr>
                                            <td className="p-2.5 font-bold text-slate-700">Cache Locality</td>
                                            <td className="p-2.5 font-semibold text-slate-700">Excellent (in-place array scans)</td>
                                            <td className="p-2.5 font-semibold text-slate-700">Good (copies to temp[])</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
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

            {/* 3-Question Check Your Understanding Mini-Quiz */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                <h3 className="text-sm font-extrabold text-slate-900">
                    Check Your Understanding (Quick Sort Mini-Quiz)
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
