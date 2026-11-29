import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    AlertTriangle,
    Check,
    CheckCircle2,
    ChevronRight,
    Coins,
    Copy,
    Gauge,
    HelpCircle,
    Layers,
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

const SECTION1_INITIAL = [4, 2, 2, 5, 3, 0, 2, 3];
const SECTION2_INITIAL = [
    { id: '4', val: 4, label: '4', tone: 'slate' },
    { id: '2a', val: 2, label: '2ₐ', tone: 'blue' },
    { id: '0', val: 0, label: '0', tone: 'slate' },
    { id: '2b', val: 2, label: '2ᵦ', tone: 'amber' },
    { id: '3', val: 3, label: '3', tone: 'slate' },
    { id: '2c', val: 2, label: '2꜀', tone: 'emerald' },
    { id: '1', val: 1, label: '1', tone: 'slate' }
];

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const COUNTING_SNIPPETS = {
    cpp: [
        { tag: 'alloc-count', text: 'vector<int> count(maxVal + 1, 0); // 0..K tally buckets' },
        { tag: 'tally', text: 'for (int x : arr) count[x]++; // Phase 1: Drop into bucket' },
        { tag: 'prefix', text: 'for (int i = 1; i <= maxVal; i++) count[i] += count[i - 1]; // Phase 2' },
        { tag: 'backward-loop', text: 'for (int i = n - 1; i >= 0; i--) // Phase 3: Walk backward' },
        { tag: 'place-output', text: '    output[--count[arr[i]]] = arr[i]; // Place & decrement' }
    ],
    python: [
        { tag: 'alloc-count', text: 'count = [0] * (max_val + 1)  # 0..K tally buckets' },
        { tag: 'tally', text: 'for x in arr: count[x] += 1  # Phase 1: Drop into bucket' },
        { tag: 'prefix', text: 'for i in range(1, max_val + 1): count[i] += count[i - 1]  # Phase 2' },
        { tag: 'backward-loop', text: 'for i in range(len(arr) - 1, -1, -1):  # Phase 3: Walk backward' },
        { tag: 'place-output', text: '    count[arr[i]] -= 1; output[count[arr[i]]] = arr[i]' }
    ],
    js: [
        { tag: 'alloc-count', text: 'const count = new Array(maxVal + 1).fill(0); // 0..K buckets' },
        { tag: 'tally', text: 'for (const x of arr) count[x]++; // Phase 1: Drop into bucket' },
        { tag: 'prefix', text: 'for (let i = 1; i <= maxVal; i++) count[i] += count[i - 1]; // Phase 2' },
        { tag: 'backward-loop', text: 'for (let i = arr.length - 1; i >= 0; i--) // Phase 3: Backward' },
        { tag: 'place-output', text: '    output[--count[arr[i]]] = arr[i]; // Place & decrement' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'vector<int> count(maxVal + 1, 0);',
        meaning: 'Create 0..K tally buckets initialized to 0.',
        tag: 'alloc-count'
    },
    {
        code: 'for (int x : arr) count[x]++;',
        meaning: 'Phase 1: Drop each item into its numbered bucket with 0 element comparisons.',
        tag: 'tally'
    },
    {
        code: 'for (int i = 1; i <= maxVal; i++) count[i] += count[i - 1];',
        meaning: 'Phase 2: Prefix sum converts counts into exact ending seat positions.',
        tag: 'prefix'
    },
    {
        code: 'for (int i = n - 1; i >= 0; i--)',
        meaning: 'Phase 3: Walk backward (right-to-left) so equal elements keep their original order.',
        tag: 'backward-loop'
    },
    {
        code: 'output[--count[arr[i]]] = arr[i];',
        meaning: 'Place item into its exact seat (count[val] - 1) and decrement the bucket.',
        tag: 'place-output'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'How many element-to-element comparisons does Counting Sort perform to sort N numbers?',
        options: [
            'O(N log N) comparisons',
            '0 comparisons — it counts frequencies directly into numbered buckets!',
            'O(N²) comparisons'
        ],
        correctIdx: 1,
        explanation: 'Counting Sort is a non-comparison sort: it uses each value as an array index instead of comparing arr[i] < arr[j].'
    },
    {
        question: 'Why does Phase 3 walk backward from i = n - 1 down to 0 instead of left-to-right?',
        options: [
            'To make the algorithm stable — the rightmost duplicate lands at the last seat of its group first',
            'Because JavaScript arrays only iterate backward',
            'To reduce time complexity from O(N + K) to O(1)'
        ],
        correctIdx: 0,
        explanation: 'Since count[x] stores the ending position of value x, placing items from right to left keeps 2ₐ before 2ᵦ before 2꜀.'
    },
    {
        question: 'When does Counting Sort become impractical in practice?',
        options: [
            'When the input array has duplicate numbers',
            'When the max value range K is huge (e.g., K = 1,000,000 for 3 numbers), wasting massive RAM',
            'When N is smaller than 10'
        ],
        correctIdx: 1,
        explanation: 'Counting Sort takes O(N + K) time and space, so a huge range K creates millions of empty wasted buckets.'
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

function buildSection1Trace(arr) {
    const buckets = [0, 0, 0, 0, 0, 0];
    const steps = [
        {
            scanIdx: null,
            activeBucket: null,
            buckets: [...buckets],
            unrolled: [],
            tag: 'alloc-count',
            bubble: 'Create 6 empty Tally Buckets (0..5). Zero element comparisons will be made!'
        }
    ];

    arr.forEach((val, idx) => {
        buckets[val] += 1;
        steps.push({
            scanIdx: idx,
            activeBucket: val,
            buckets: [...buckets],
            unrolled: [],
            tag: 'tally',
            bubble: `Scanner reads arr[${idx}] = ${val} and drops 1 coin directly into Bucket ${val} (count[${val}] = ${buckets[val]}). 0 comparisons!`
        });
    });

    const unrolled = [];
    buckets.forEach((cnt, bIdx) => {
        for (let c = 0; c < cnt; c++) unrolled.push(bIdx);
    });
    steps.push({
        scanIdx: null,
        activeBucket: null,
        buckets: [...buckets],
        unrolled,
        tag: 'tally',
        bubble: `Simple Unroll Mode: pour buckets 0..5 back out -> [${unrolled.join(', ')}]! Now imagine if 2ₐ and 2ᵦ had names attached — unrolling forgets who came first!`
    });

    return steps;
}

function buildFullCountingTrace(inputItems, direction = 'backward') {
    const maxVal = 4;
    const count = new Array(maxVal + 1).fill(0);
    const output = new Array(inputItems.length).fill(null);
    const steps = [];

    steps.push({
        phase: 'PHASE 1: TALLY',
        inputIdx: null,
        countIdx: null,
        outputIdx: null,
        count: [...count],
        output: [...output],
        tag: 'alloc-count',
        bubble: `Allocate count[0..${maxVal}] = [0, 0, 0, 0, 0] and empty output[0..${inputItems.length - 1}].`
    });

    // Phase 1: Tally
    inputItems.forEach((item, idx) => {
        count[item.val] += 1;
        steps.push({
            phase: 'PHASE 1: TALLY',
            inputIdx: idx,
            countIdx: item.val,
            outputIdx: null,
            count: [...count],
            output: [...output],
            tag: 'tally',
            bubble: `Tally input[${idx}] = ${item.label}: increment count[${item.val}] to ${count[item.val]}.`
        });
    });

    // Phase 2: Prefix Sum
    for (let i = 1; i <= maxVal; i++) {
        const prev = count[i - 1];
        const cur = count[i];
        count[i] = cur + prev;
        steps.push({
            phase: 'PHASE 2: PREFIX SUM',
            inputIdx: null,
            countIdx: i,
            outputIdx: null,
            count: [...count],
            output: [...output],
            tag: 'prefix',
            bubble: i === 2
                ? `Prefix Sum count[2] = ${cur} + ${prev} = ${count[2]}! This means all numbers <= 2 end at seat ${count[2]} (so the last 2 goes into output[${count[2]} - 1] = output[${count[2] - 1}]!).`
                : `Prefix Sum count[${i}] = ${cur} + count[${i - 1}] (${prev}) = ${count[i]}.`
        });
    }

    // Phase 3: Placement (Backward = stable, Forward = unstable)
    const indices =
        direction === 'backward'
            ? Array.from({ length: inputItems.length }, (_, k) => inputItems.length - 1 - k)
            : Array.from({ length: inputItems.length }, (_, k) => k);

    indices.forEach((i) => {
        const item = inputItems[i];
        count[item.val] -= 1;
        const seat = count[item.val];
        output[seat] = item;
        steps.push({
            phase: direction === 'backward' ? 'PHASE 3: BACKWARD PLACE' : 'PHASE 3: FORWARD (UNSTABLE)',
            inputIdx: i,
            countIdx: item.val,
            outputIdx: seat,
            count: [...count],
            output: [...output],
            tag: 'place-output',
            bubble: `${direction === 'backward' ? 'Walk backward' : 'Walk forward'} at input[${i}] = ${item.label}: decrement count[${item.val}] -> ${seat}, place ${item.label} into output[${seat}]!`
        });
    });

    steps.push({
        phase: 'DONE',
        inputIdx: null,
        countIdx: null,
        outputIdx: null,
        count: [...count],
        output: [...output],
        tag: 'place-output',
        bubble:
            direction === 'backward'
                ? 'Sorted & STABLE! Notice 2ₐ, 2ᵦ, 2꜀ stayed in their exact original left-to-right order!'
                : 'Sorted, but UNSTABLE! Walking forward flipped 2꜀ before 2ᵦ before 2ₐ!'
    });

    return steps;
}

function itemBadgeClass(tone) {
    if (tone === 'blue') return 'bg-blue-100 border-blue-500 text-blue-900';
    if (tone === 'amber') return 'bg-amber-100 border-amber-500 text-amber-900';
    if (tone === 'emerald') return 'bg-emerald-100 border-emerald-500 text-emerald-900';
    return 'bg-white border-slate-300 text-slate-800';
}

export default function CountingSortVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1 state
    const sec1Steps = useMemo(() => buildSection1Trace(SECTION1_INITIAL), []);
    const [sec1Idx, setSec1Idx] = useState(0);
    const [sec1Playing, setSec1Playing] = useState(false);

    // Section 2 state
    const [sec2Input, setSec2Input] = useState(SECTION2_INITIAL);
    const sec2Steps = useMemo(() => buildFullCountingTrace(sec2Input, 'backward'), [sec2Input]);
    const [sec2Idx, setSec2Idx] = useState(0);
    const [sec2Playing, setSec2Playing] = useState(false);
    const [sec2Speed, setSec2Speed] = useState(1);

    // Section 3 state
    const [loopDirection, setLoopDirection] = useState('backward'); // 'backward' | 'forward'
    const dirSteps = useMemo(() => buildFullCountingTrace(SECTION2_INITIAL, loopDirection), [loopDirection]);
    const [dirIdx, setDirIdx] = useState(dirSteps.length - 1);
    const [rangeK, setRangeK] = useState(10); // 10..1000000

    // Quiz state
    const [quizAnswers, setQuizAnswers] = useState({});

    // Auto-play Section 1
    useEffect(() => {
        if (!sec1Playing) return undefined;
        if (sec1Idx >= sec1Steps.length - 1) {
            const t = setTimeout(() => setSec1Playing(false), 0);
            return () => clearTimeout(t);
        }
        const timer = setTimeout(() => setSec1Idx(i => Math.min(i + 1, sec1Steps.length - 1)), 850);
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
    const dirCurrent = dirSteps[Math.min(dirIdx, dirSteps.length - 1)] || dirSteps[dirSteps.length - 1];

    const handleShuffleSec2 = () => {
        const next = [...SECTION2_INITIAL];
        for (let k = next.length - 1; k > 0; k--) {
            const r = Math.floor(Math.random() * (k + 1));
            [next[k], next[r]] = [next[r], next[k]];
        }
        setSec2Playing(false);
        setSec2Idx(0);
        setSec2Input(next);
        onLog?.(`Counting Sort: shuffled tagged input to [${next.map(x => x.label).join(', ')}]`);
    };

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'The Tally-Bucket Machine',
            subtitle: 'Sorting Without Comparing Any Two Numbers!',
            icon: Coins
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'Full 3-Array Counting Sort',
            subtitle: 'input[] -> count[] Prefix Sum -> Backward output[]',
            icon: Layers
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'Backward Stability & Range K Limit',
            subtitle: 'Why K = 1,000,000 Wastes RAM & Negative Offset',
            icon: Gauge
        }
    ];

    const wastedBuckets = rangeK <= 10 ? 6 : rangeK - 3;

    return (
        <div className="space-y-6">
            {/* Hero Header */}
            <div className="bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 rounded-2xl p-5 border border-purple-800/40 text-white shadow-lg">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1.5 max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-200 text-xs font-bold">
                            <Sparkles size={13} />
                            Module 6.7 • Counting Sort (Non-Comparison Sorting)
                        </div>
                        <h2 className="text-xl font-extrabold tracking-tight">
                            Break the O(N log N) Speed Limit Without Comparing Any Numbers!
                        </h2>
                        <p className="text-xs text-slate-300 leading-relaxed">
                            Counting Sort is a{' '}
                            <JargonTip
                                term="Non-Comparison Sort"
                                meaning="Instead of asking if A < B, it uses each number directly as an index into a tally bucket."
                            />{' '}
                            that uses a{' '}
                            <JargonTip
                                term="Frequency Tally count[]"
                                meaning="An array of buckets 0..K where count[x] counts how many times value x appeared."
                            />{' '}
                            and{' '}
                            <JargonTip
                                term="Prefix Sum / Cumulative Count"
                                meaning="Adding left neighbors (count[i] += count[i - 1]) so each bucket tells you the exact final seat index!"
                            />{' '}
                            to run in{' '}
                            <JargonTip
                                term="Linear Time O(N + K)"
                                meaning="Total work is proportional to N items plus K bucket range — linear when K is small!"
                            />.
                        </p>
                    </div>
                    <div className="bg-slate-900/70 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs space-y-1">
                        <div className="text-slate-400 font-semibold">Complexity Snapshot</div>
                        <div className="font-mono text-emerald-300 font-bold">Time: O(N + K)</div>
                        <div className="font-mono text-sky-300 font-bold">Aux Space: O(N + K)</div>
                        <div className="font-mono text-purple-300 font-bold">Stability: Stable (backward loop)</div>
                    </div>
                </div>
            </div>

            {/* 3 Section Cards */}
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

            {/* SECTION 1: THE TALLY-BUCKET MACHINE */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-slate-900">
                                    1. The Tally-Bucket Machine (Zero Comparisons Needed!)
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Drop each number straight into its matching bucket <code className="font-mono">count[x]++</code>.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="px-3 py-1 rounded-full bg-emerald-100 border border-emerald-400 text-emerald-900 text-xs font-extrabold shadow-xs">
                                    0 Comparisons Made!
                                </span>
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
                                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-purple-600 text-white text-xs font-bold"
                                >
                                    {sec1Playing ? <Pause size={14} /> : <Play size={14} />}
                                    {sec1Playing ? 'Pause' : 'Auto-Play'}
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

                        {/* Input Row */}
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-5">
                            <div>
                                <div className="text-[11px] font-extrabold text-slate-600 mb-2">
                                    Unsorted Small Integer Boxes (Range 0..5)
                                </div>
                                <div className="flex flex-wrap items-center justify-center gap-2.5">
                                    {SECTION1_INITIAL.map((val, idx) => {
                                        const isScanned = sec1Current.scanIdx === idx;
                                        const alreadyDone = sec1Current.scanIdx !== null && idx < sec1Current.scanIdx;
                                        return (
                                            <div
                                                key={`s1-in-${idx}`}
                                                className={`w-12 h-12 rounded-xl border-2 flex flex-col items-center justify-center font-extrabold transition-all ${
                                                    isScanned
                                                        ? 'bg-amber-400 border-amber-600 text-slate-950 scale-110 shadow-md'
                                                        : alreadyDone
                                                            ? 'bg-emerald-50 border-emerald-300 text-emerald-700 opacity-60'
                                                            : 'bg-white border-slate-300 text-slate-800'
                                                }`}
                                            >
                                                <span className="text-sm">{val}</span>
                                                <span className="text-[9px] font-mono">[{idx}]</span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* 6 Tally Buckets */}
                            <div>
                                <div className="text-[11px] font-extrabold text-slate-600 mb-2">
                                    6 Labeled Tally Buckets (Coins = Frequency)
                                </div>
                                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                                    {sec1Current.buckets.map((cnt, bIdx) => {
                                        const isActive = sec1Current.activeBucket === bIdx;
                                        return (
                                            <div
                                                key={`bucket-${bIdx}`}
                                                className={`p-3 rounded-xl border-2 flex flex-col items-center justify-between min-h-[112px] transition-all ${
                                                    isActive
                                                        ? 'bg-purple-50 border-purple-500 shadow-md scale-105'
                                                        : 'bg-white border-slate-200'
                                                }`}
                                            >
                                                <span className="text-[11px] font-extrabold text-slate-700">
                                                    Bucket {bIdx}
                                                </span>
                                                <div className="flex flex-wrap items-center justify-center gap-1 my-1">
                                                    {Array.from({ length: cnt }).map((_, cIdx) => (
                                                        <span
                                                            key={`coin-${bIdx}-${cIdx}`}
                                                            className="w-4 h-4 rounded-full bg-amber-400 border border-amber-600 shadow-xs"
                                                        />
                                                    ))}
                                                    {cnt === 0 && <span className="text-[10px] text-slate-400">empty</span>}
                                                </div>
                                                <span className="text-xs font-mono font-extrabold text-purple-700">
                                                    count={cnt}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {sec1Current.unrolled.length > 0 && (
                                <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-300 space-y-1.5">
                                    <div className="text-xs font-extrabold text-emerald-900">
                                        Simple Unrolled Output: [{sec1Current.unrolled.join(', ')}]
                                    </div>
                                    <p className="text-[11px] text-emerald-800">
                                        Beginner Hook: What if these numbers are attached to student objects like <strong>2ₐ</strong> and <strong>2ᵦ</strong>? Simple unrolling forgets who came first — that&apos;s why we use Prefix Sums in Section 2!
                                    </p>
                                </div>
                            )}

                            <div className="bg-white border border-purple-200 rounded-xl p-3 text-xs font-semibold text-slate-800">
                                <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-800 text-[10px] font-extrabold mr-2">
                                    Step {sec1Idx + 1}/{sec1Steps.length}
                                </span>
                                {sec1Current.bubble}
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Counting Sort Core (Tally Phase Highlight)"
                            badge="0 Comparisons"
                            snippets={COUNTING_SNIPPETS}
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

            {/* SECTION 2: FULL 3-ARRAY COUNTING SORT PLAYGROUND */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-slate-900">
                                    2. Full 3-Array Counting Sort Playground (Prefix Sum + Stable Backward Placement)
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Watch <code className="font-mono">2ₐ</code>, <code className="font-mono">2ᵦ</code>, <code className="font-mono">2꜀</code> preserve their exact original order!
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handleShuffleSec2}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-bold"
                                >
                                    <Shuffle size={13} /> Shuffle Input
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

                        {/* 3 Synchronized Horizontal Arrays */}
                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                            <div className="flex items-center justify-between">
                                <span className="px-3 py-1 rounded-full bg-purple-600 text-white text-[11px] font-extrabold">
                                    {sec2Current.phase}
                                </span>
                                <span className="text-xs font-mono text-slate-500">
                                    Step {sec2Idx + 1} / {sec2Steps.length}
                                </span>
                            </div>

                            {/* Row 1: input[] */}
                            <div>
                                <div className="text-[11px] font-extrabold text-slate-600 mb-1.5">
                                    1. input[0..6] (Tagged Duplicates)
                                </div>
                                <div className="flex flex-wrap items-center gap-2">
                                    {sec2Input.map((item, idx) => (
                                        <div
                                            key={`in2-${item.id}`}
                                            className={`w-13 h-13 rounded-xl border-2 flex flex-col items-center justify-center font-extrabold transition-all ${itemBadgeClass(item.tone)} ${
                                                sec2Current.inputIdx === idx ? 'ring-4 ring-purple-400 scale-105' : ''
                                            }`}
                                        >
                                            <span className="text-sm">{item.label}</span>
                                            <span className="text-[9px] font-mono opacity-75">[{idx}]</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Row 2: count[] */}
                            <div>
                                <div className="text-[11px] font-extrabold text-slate-600 mb-1.5">
                                    2. count[0..4] (Tally -&gt; Prefix Sum Seats -&gt; Decrementing)
                                </div>
                                <div className="flex flex-wrap items-center gap-2">
                                    {sec2Current.count.map((val, idx) => (
                                        <div
                                            key={`cnt2-${idx}`}
                                            className={`w-14 h-13 rounded-xl border-2 flex flex-col items-center justify-center font-extrabold transition-all ${
                                                sec2Current.countIdx === idx
                                                    ? 'bg-amber-100 border-amber-500 text-amber-950 scale-105'
                                                    : 'bg-white border-slate-300 text-slate-800'
                                            }`}
                                        >
                                            <span className="text-sm font-mono">{val}</span>
                                            <span className="text-[9px] font-mono text-slate-500">val={idx}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Row 3: output[] */}
                            <div>
                                <div className="text-[11px] font-extrabold text-slate-600 mb-1.5">
                                    3. output[0..6] (Final Sorted Seats)
                                </div>
                                <div className="flex flex-wrap items-center gap-2">
                                    {sec2Current.output.map((item, idx) => (
                                        <div
                                            key={`out2-${idx}`}
                                            className={`w-13 h-13 rounded-xl border-2 flex flex-col items-center justify-center font-extrabold transition-all ${
                                                item ? itemBadgeClass(item.tone) : 'bg-slate-100 border-dashed border-slate-300 text-slate-400'
                                            } ${sec2Current.outputIdx === idx ? 'ring-4 ring-emerald-400 scale-105' : ''}`}
                                        >
                                            <span className="text-sm">{item ? item.label : '—'}</span>
                                            <span className="text-[9px] font-mono opacity-75">[{idx}]</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="bg-white border border-purple-200 rounded-xl p-3 text-xs font-semibold text-slate-800">
                                {sec2Current.bubble}
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Full 3-Phase Counting Sort (Live Highlight)"
                            badge={sec2Current.phase}
                            snippets={COUNTING_SNIPPETS}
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

            {/* SECTION 3: BACKWARD STABILITY & RANGE K LIMIT */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    {/* Lab A: Forward vs Backward */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-slate-900">
                                    Lab A — What If We Walked Left-to-Right (i = 0 to n - 1) Instead?
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Compare{' '}
                                    <JargonTip
                                        term="Backward Loop Stability"
                                        meaning="Iterating n - 1 down to 0 puts the last duplicate in the last slot of its group, preserving original order."
                                    />{' '}
                                    against a naive forward loop.
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => { setLoopDirection('backward'); setDirIdx(dirSteps.length - 1); }}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                        loopDirection === 'backward'
                                            ? 'bg-emerald-600 text-white border-emerald-700'
                                            : 'bg-slate-100 text-slate-700 border-slate-200'
                                    }`}
                                >
                                    Backward (Stable)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setLoopDirection('forward'); setDirIdx(dirSteps.length - 1); }}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                        loopDirection === 'forward'
                                            ? 'bg-rose-600 text-white border-rose-700'
                                            : 'bg-slate-100 text-slate-700 border-slate-200'
                                    }`}
                                >
                                    Forward (Unstable)
                                </button>
                            </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                            <div className="text-xs font-bold text-slate-700">
                                Resulting <code className="font-mono">output[0..6]</code>:
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                {dirCurrent.output.map((item, idx) => (
                                    <div
                                        key={`dir-out-${idx}`}
                                        className={`w-13 h-13 rounded-xl border-2 flex flex-col items-center justify-center font-extrabold ${
                                            item ? itemBadgeClass(item.tone) : 'bg-white border-slate-300'
                                        }`}
                                    >
                                        <span className="text-sm">{item ? item.label : '—'}</span>
                                        <span className="text-[9px] font-mono">[{idx}]</span>
                                    </div>
                                ))}
                            </div>
                            <p className="text-xs font-semibold text-slate-700 bg-white p-3 rounded-xl border border-slate-200">
                                {dirCurrent.bubble}
                            </p>
                        </div>

                        <ReferenceCodeCard
                            title="Backward Loop Stability"
                            badge={loopDirection === 'backward' ? 'Stable Order' : 'Flipped Order'}
                            snippets={COUNTING_SNIPPETS}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="backward-loop"
                        />
                    </div>

                    {/* Lab B: Range K Memory Explosion + Negative Offset */}
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="inline-flex items-center gap-2 text-sm font-extrabold text-slate-900">
                                <AlertTriangle size={15} className="text-amber-600" />
                                Lab B — The Range K Memory Explosion (O(N + K)) &amp; Negative Offset
                            </div>
                            <div className="flex items-center gap-1.5">
                                <JargonTip
                                    term="Range K"
                                    meaning="The maximum value (maxVal - minVal + 1) that determines the size of count[]."
                                />
                                <JargonTip
                                    term="Min-Offset Shift for Negatives"
                                    meaning="For negative numbers like [-5, 2, -1], shift every value by -minVal (+5) -> [0, 7, 4] before counting, then shift back!"
                                />
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            {[
                                { k: 10, label: 'K = 10 ([2, 9, 4, 1])' },
                                { k: 1000, label: 'K = 1,000' },
                                { k: 1000000, label: 'K = 1,000,000 ([2, 1000000, 4])' }
                            ].map(preset => (
                                <button
                                    key={preset.k}
                                    type="button"
                                    onClick={() => setRangeK(preset.k)}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                        rangeK === preset.k
                                            ? 'bg-purple-600 text-white border-purple-700'
                                            : 'bg-slate-100 text-slate-700 border-slate-200'
                                    }`}
                                >
                                    {preset.label}
                                </button>
                            ))}
                        </div>

                        <div className={`p-4 rounded-xl border text-xs space-y-1.5 ${
                            rangeK <= 10 ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-rose-50 border-rose-200 text-rose-950'
                        }`}>
                            <div className="font-extrabold">
                                Bucket Array Size: <span className="font-mono">{(rangeK + 1).toLocaleString()}</span> buckets | Empty Wasted Buckets:{' '}
                                <span className="font-mono">{wastedBuckets.toLocaleString()}</span>
                            </div>
                            <p>
                                {rangeK <= 10
                                    ? 'Tiny 11-bucket array — blazing fast O(N + K) linear time!'
                                    : `To sort just 3 numbers, Counting Sort had to allocate ${(rangeK + 1).toLocaleString()} buckets and scan ${wastedBuckets.toLocaleString()} empty zeros! Use Merge/Quick Sort instead when K >> N.`}
                            </p>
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
                    Check Your Understanding (Counting Sort Mini-Quiz)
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
