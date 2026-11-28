import React, { useState, useEffect, useMemo } from 'react';
import {
    AlertTriangle,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Crown,
    Gauge,
    HelpCircle,
    Layers,
    Pause,
    Play,
    RotateCcw,
    Scissors,
    Shuffle,
    SkipBack,
    SkipForward,
    Sparkles,
    Terminal,
    XCircle
} from 'lucide-react';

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
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-30 w-56 p-2.5 rounded-xl bg-slate-900 text-white text-[11px] leading-snug shadow-lg pointer-events-none">
                    <strong className="text-blue-300 block mb-0.5">{term}:</strong>
                    {meaning}
                </span>
            )}
        </span>
    );
}

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

function ReferenceCodeCard({ title, badge, snippets, codeLang, onChangeLang, activeTag }) {
    const [copied, setCopied] = useState(false);
    const code = snippets?.[codeLang] || snippets?.cpp || '';

    const handleCopy = () => {
        if (!navigator?.clipboard) return;
        navigator.clipboard.writeText(code).then(() => {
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
                    <Terminal size={13} className="text-blue-400 shrink-0" />
                    <span className="font-mono text-xs font-semibold text-slate-200">{title}</span>
                    {badge && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/15 text-blue-300 border border-blue-500/30">
                            {badge}
                        </span>
                    )}
                </div>

                <div className="flex items-center gap-2">
                    <div className="inline-flex rounded-lg bg-slate-800 p-0.5 border border-slate-700">
                        {LANG_OPTIONS.map(lang => (
                            <button
                                key={lang.id}
                                type="button"
                                onClick={() => onChangeLang(lang.id)}
                                className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                                    codeLang === lang.id
                                        ? 'bg-blue-600 text-white'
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
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border transition-all cursor-pointer ${
                            copied
                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                        }`}
                    >
                        {copied ? <Check size={11} /> : <Copy size={11} />}
                        <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                    </button>
                </div>
            </div>

            <div className="p-4 font-mono text-xs overflow-x-auto text-slate-300 leading-relaxed select-text">
                <pre>
                    {code.split('\n').map((line, idx) => {
                        const isHighlighted = activeTag && line.includes(`[${activeTag}]`);
                        return (
                            <div
                                key={idx}
                                className={`flex items-start px-1 rounded ${
                                    isHighlighted ? 'bg-blue-600/30 text-white font-bold' : 'hover:bg-slate-900/60'
                                }`}
                            >
                                <span className="w-6 text-right pr-3 select-none text-slate-600 text-[11px]">{idx + 1}</span>
                                <span className="flex-1 whitespace-pre">{line}</span>
                            </div>
                        );
                    })}
                </pre>
            </div>
        </div>
    );
}

const SECTIONS = [
    { id: 1, title: 'The "VIP Seat" Partition Trick', subtitle: 'How One Pivot Finds Its Final Chair', icon: Crown, badge: '1 of 3' },
    { id: 2, title: 'Live Quick Select Playground', subtitle: 'Find k-th Smallest by Pruning Half', icon: Scissors, badge: '2 of 3' },
    { id: 3, title: 'Full Sort vs. Quick Select', subtitle: 'O(N log N) vs. O(N) & Pivot Traps', icon: Gauge, badge: '3 of 3' }
];

function buildLomutoPartitionTrace(initialArr) {
    const arr = [...initialArr];
    const pivot = arr[arr.length - 1];
    let i = -1;
    const steps = [{
        arr: [...arr],
        i,
        j: -1,
        pivotIdx: arr.length - 1,
        locked: false,
        tag: 'SCAN',
        note: `Start: PIVOT is ${pivot} (rightmost). Green wall i = -1.`
    }];

    for (let j = 0; j < arr.length - 1; j++) {
        if (arr[j] <= pivot) {
            i += 1;
            [arr[i], arr[j]] = [arr[j], arr[i]];
            steps.push({
                arr: [...arr],
                i,
                j,
                pivotIdx: arr.length - 1,
                locked: false,
                tag: 'SWAP',
                note: `j=${j}: ${arr[i]} <= ${pivot}! Moved green wall i=${i} and swapped into smaller section.`
            });
        } else {
            steps.push({
                arr: [...arr],
                i,
                j,
                pivotIdx: arr.length - 1,
                locked: false,
                tag: 'SCAN',
                note: `j=${j}: ${arr[j]} > ${pivot}. Stays on the right side of the green wall.`
            });
        }
    }

    const finalIdx = i + 1;
    [arr[finalIdx], arr[arr.length - 1]] = [arr[arr.length - 1], arr[finalIdx]];
    steps.push({
        arr: [...arr],
        i: finalIdx,
        j: arr.length - 1,
        pivotIdx: finalIdx,
        locked: true,
        tag: 'LOCK',
        note: `LOCKED IN FINAL SORTED SEAT! Swapped PIVOT (${pivot}) to index ${finalIdx} (${finalIdx + 1}th smallest)!`
    });
    return steps;
}

function buildQuickSelectTrace(initialArr, targetIdx) {
    const arr = [...initialArr];
    const steps = [];
    let low = 0;
    let high = arr.length - 1;
    let totalComps = 0;

    while (low <= high) {
        const pivotVal = arr[high];
        let i = low - 1;
        for (let j = low; j < high; j++) {
            totalComps += 1;
            if (arr[j] <= pivotVal) {
                i += 1;
                [arr[i], arr[j]] = [arr[j], arr[i]];
            }
        }
        const pivotIdx = i + 1;
        [arr[pivotIdx], arr[high]] = [arr[high], arr[pivotIdx]];

        if (pivotIdx === targetIdx) {
            steps.push({
                arr: [...arr],
                low,
                high,
                pivotIdx,
                found: true,
                discardedCount: arr.length - 1,
                totalComps,
                tag: 'FOUND',
                note: `Jackpot! Pivot ${arr[pivotIdx]} landed at index ${pivotIdx} == target ${targetIdx} — stop immediately!`
            });
            return steps;
        } else if (pivotIdx > targetIdx) {
            steps.push({
                arr: [...arr],
                low,
                high,
                pivotIdx,
                found: false,
                discardedCount: arr.length - pivotIdx,
                totalComps,
                tag: 'LEFT',
                note: `Pivot ${arr[pivotIdx]} at index ${pivotIdx} > ${targetIdx}. Throw away RIGHT half [${pivotIdx}..${high}] & search LEFT!`
            });
            high = pivotIdx - 1;
        } else {
            steps.push({
                arr: [...arr],
                low,
                high,
                pivotIdx,
                found: false,
                discardedCount: pivotIdx + 1,
                totalComps,
                tag: 'RIGHT',
                note: `Pivot ${arr[pivotIdx]} at index ${pivotIdx} < ${targetIdx}. Throw away LEFT half [${low}..${pivotIdx}] & search RIGHT!`
            });
            low = pivotIdx + 1;
        }
    }
    return steps;
}

const QUIZ_QUESTIONS = [
    {
        id: 'q1',
        question: 'After Partitioning places a Pivot at index 3, what is guaranteed about that Pivot?',
        options: [
            'The entire array is now sorted',
            'The Pivot is in its permanent sorted chair (4th smallest), with <= elements left and > elements right',
            'The Pivot is always the largest element',
            'The Pivot moves again on the next step'
        ],
        correctIndex: 1,
        explanation: 'Partitioning locks the Pivot in its exact final sorted index, even if the left and right sides are still unsorted!'
    },
    {
        id: 'q2',
        question: 'If we want the 2nd smallest element (target index 1) and the Pivot lands at index 4, what does Quick Select do next?',
        options: [
            'Sorts both sides',
            'Throws away the entire right half [4..high] and searches ONLY [low..3]',
            'Throws away the left half',
            'Returns -1'
        ],
        correctIndex: 1,
        explanation: 'Since index 1 is to the left of index 4, the right half can never hold the answer — Quick Select discards it!'
    },
    {
        id: 'q3',
        question: 'What is the Average-Case time complexity of Quick Select vs. Full Quick Sort?',
        options: [
            'Quick Select O(N) vs. Quick Sort O(N log N)',
            'Quick Select O(N²) vs. Quick Sort O(1)',
            'Both are O(log N)',
            'Quick Select O(N log N) vs. Quick Sort O(N)'
        ],
        correctIndex: 0,
        explanation: 'Recursing on only ONE half gives N + N/2 + N/4 + ... ≈ 2N = O(N) average work!'
    }
];

export default function QuickSelectVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [showAllSections, setShowAllSections] = useState(false);
    const [codeLang, setCodeLang] = useState('cpp');

    // ── SECTION 1: LOMUTO PARTITION VIP SEAT ─────────────────────────────
    const [partStepIdx, setPartStepIdx] = useState(0);
    const [autoPart, setAutoPart] = useState(false);
    const partSteps = useMemo(() => buildLomutoPartitionTrace([38, 12, 75, 9, 54, 21, 30]), []);
    const curPart = partSteps[Math.min(partStepIdx, partSteps.length - 1)] || partSteps[0];

    useEffect(() => {
        if (!autoPart) return;
        const t = setInterval(() => {
            setPartStepIdx(p => {
                if (p >= partSteps.length - 1) {
                    setAutoPart(false);
                    return p;
                }
                return p + 1;
            });
        }, 850);
        return () => clearInterval(t);
    }, [autoPart, partSteps.length]);

    // ── SECTION 2: LIVE QUICK SELECT PLAYGROUND ──────────────────────────
    const [qsArr, setQsArr] = useState([38, 12, 75, 9, 54, 21, 30]);
    const [kVal, setKVal] = useState(3);
    const [largestMode, setLargestMode] = useState(false);
    const [qsStepIdx, setQsStepIdx] = useState(0);
    const [autoQs, setAutoQs] = useState(false);
    const [qsSpeed, setQsSpeed] = useState(1);

    const targetIdx = largestMode ? qsArr.length - kVal : kVal - 1;
    const qsSteps = useMemo(() => buildQuickSelectTrace(qsArr, targetIdx), [qsArr, targetIdx]);
    const curQs = qsSteps[Math.min(qsStepIdx, qsSteps.length - 1)] || qsSteps[0];

    useEffect(() => {
        if (!autoQs) return;
        const t = setInterval(() => {
            setQsStepIdx(p => {
                if (p >= qsSteps.length - 1) {
                    setAutoQs(false);
                    return p;
                }
                return p + 1;
            });
        }, Math.round(1000 / qsSpeed));
        return () => clearInterval(t);
    }, [autoQs, qsSpeed, qsSteps.length]);

    const shuffleQsArr = () => {
        setAutoQs(false);
        const copy = [...qsArr];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        setQsArr(copy);
        setQsStepIdx(0);
    };

    // ── SECTION 3: SORT VS QUICK SELECT & PIVOT TRAPS ────────────────────
    const [pivotStrategy, setPivotStrategy] = useState('last'); // 'last' | 'random'

    const section1Snippets = {
        cpp: `int partition(int arr[], int low, int high) {\n    int pivot = arr[high], i = low - 1;\n    for (int j = low; j < high; j++) {        // [SCAN] Check each box\n        if (arr[j] <= pivot) swap(arr[++i], arr[j]); // [SWAP] Move to smaller side\n    }\n    swap(arr[i + 1], arr[high]);             // [LOCK] Lock pivot in final seat!\n    return i + 1;\n}`,
        python: `def partition(arr, low, high):\n    pivot, i = arr[high], low - 1\n    for j in range(low, high):               # [SCAN] Check each box\n        if arr[j] <= pivot:                  # [SWAP] Move to smaller side\n            i += 1; arr[i], arr[j] = arr[j], arr[i]\n    arr[i + 1], arr[high] = arr[high], arr[i + 1] # [LOCK] Lock pivot!\n    return i + 1`,
        js: `function partition(arr, low, high) {\n    const pivot = arr[high]; let i = low - 1;\n    for (let j = low; j < high; j++) {       // [SCAN]\n        if (arr[j] <= pivot) { i++; [arr[i], arr[j]] = [arr[j], arr[i]]; } // [SWAP]\n    }\n    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]]; // [LOCK]\n    return i + 1;\n}`
    };

    const section2Snippets = {
        cpp: `int quickSelect(int arr[], int low, int high, int targetIdx) {\n    int pivotIdx = partition(arr, low, high);          // [PARTITION]\n    if (pivotIdx == targetIdx) return arr[pivotIdx];   // [FOUND] Jackpot!\n    if (pivotIdx > targetIdx) return quickSelect(arr, low, pivotIdx - 1, targetIdx); // [LEFT]\n    return quickSelect(arr, pivotIdx + 1, high, targetIdx); // [RIGHT]\n}`,
        python: `def quick_select(arr, low, high, target_idx):\n    pivot_idx = partition(arr, low, high)            # [PARTITION]\n    if pivot_idx == target_idx: return arr[pivot_idx]  # [FOUND] Jackpot!\n    if pivot_idx > target_idx: return quick_select(arr, low, pivot_idx - 1, target_idx) # [LEFT]\n    return quick_select(arr, pivot_idx + 1, high, target_idx) # [RIGHT]`,
        js: `function quickSelect(arr, low, high, targetIdx) {\n    const pivotIdx = partition(arr, low, high);        // [PARTITION]\n    if (pivotIdx === targetIdx) return arr[pivotIdx];  // [FOUND]\n    if (pivotIdx > targetIdx) return quickSelect(arr, low, pivotIdx - 1, targetIdx); // [LEFT]\n    return quickSelect(arr, pivotIdx + 1, high, targetIdx); // [RIGHT]\n}`
    };

    const section3Snippets = pivotStrategy === 'random'
        ? {
            cpp: `// Randomized Pivot: avoids O(N^2) on sorted arrays!\nint randIdx = low + rand() % (high - low + 1);\nswap(arr[randIdx], arr[high]); // Move random pivot to end before Lomuto!`,
            python: `# Randomized Pivot: avoids O(N^2) on sorted arrays!\nrand_idx = random.randint(low, high)\narr[rand_idx], arr[high] = arr[high], arr[rand_idx]`,
            js: `// Randomized Pivot: avoids O(N^2) on sorted arrays!\nconst randIdx = low + Math.floor(Math.random() * (high - low + 1));\n[arr[randIdx], arr[high]] = [arr[high], arr[randIdx]];`
        }
        : {
            cpp: `// Always Last Pivot on sorted [10, 20, 30, 40, 50, 60]:\n// Shrinks by only 1 box per step -> 6 + 5 + 4 + 3 + 2 + 1 = O(N^2)!`,
            python: `# Always Last Pivot on sorted [10, 20, 30, 40, 50, 60]:\n# Shrinks by only 1 box per step -> O(N^2) worst case!`,
            js: `// Always Last Pivot on sorted [10, 20, 30, 40, 50, 60]:\n// Shrinks by only 1 box per step -> O(N^2) worst case!`
        };

    const [quizAnswers, setQuizAnswers] = useState({});
    const visibleSections = showAllSections ? [1, 2, 3] : [activeSection];

    return (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-6">
            {/* ── TOP-LEVEL SECTION SELECTOR ──────────────────────────────── */}
            <div className="space-y-3 pb-5 border-b border-slate-200/80">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                            Module 5.3 Interactive Visualizations
                        </span>
                        {!showAllSections && (
                            <span className="text-[11px] font-mono font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">
                                {activeSection} of 3
                            </span>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowAllSections(v => !v)}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                            showAllSections
                                ? 'bg-slate-900 text-white border-slate-900'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                    >
                        <Layers size={13} />
                        <span>{showAllSections ? 'Focused View (1 at a time)' : 'Show All 3 Visualizations'}</span>
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {SECTIONS.map(sec => {
                        const Icon = sec.icon;
                        const isCurrent = !showAllSections && activeSection === sec.id;
                        return (
                            <button
                                key={sec.id}
                                type="button"
                                onClick={() => {
                                    setShowAllSections(false);
                                    setActiveSection(sec.id);
                                }}
                                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                                    isCurrent
                                        ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-4 ring-blue-500/15'
                                        : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                                }`}
                            >
                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                                    isCurrent ? 'bg-blue-500 text-white' : 'bg-white text-slate-700 border border-slate-200'
                                }`}>
                                    <Icon size={17} />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <span className={`text-[10px] font-mono font-bold uppercase ${isCurrent ? 'text-blue-300' : 'text-blue-600'}`}>
                                        Section {sec.badge}
                                    </span>
                                    <div className="text-xs font-extrabold truncate">{sec.title}</div>
                                    <div className={`text-[11px] truncate ${isCurrent ? 'text-slate-300' : 'text-slate-500'}`}>
                                        {sec.subtitle}
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* ═════════════════════════════════════════════════════════════
                SECTION 1: VIP SEAT PARTITION TRICK
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(1) && (
                <section className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 1 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">The &quot;VIP Seat&quot; Partition Trick: Smaller Left, Bigger Right</h3>
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                            <JargonTip term="Pivot" meaning="The chosen VIP element (here, the rightmost item 30) that we place into its exact sorted seat." />
                            <JargonTip term="Lomuto Partition" meaning="Walks j from left to right, swapping items <= pivot behind green wall i." />
                            <JargonTip term="In-Place Swap" meaning="Trading two boxes directly inside the same array without allocating extra memory." />
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs font-mono font-bold text-slate-700">
                            Green Wall (i) = {curPart.i} | Scanner (j) = {curPart.j === -1 ? 'start' : curPart.j} | PIVOT = 30
                        </div>
                        <div className="flex items-center gap-1.5">
                            <button type="button" onClick={() => { setAutoPart(false); setPartStepIdx(s => Math.max(0, s - 1)); }} className="p-2 rounded-xl bg-white border border-slate-200 cursor-pointer"><SkipBack size={13} /></button>
                            <button type="button" onClick={() => { setAutoPart(false); setPartStepIdx(s => Math.min(partSteps.length - 1, s + 1)); }} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white cursor-pointer">
                                <SkipForward size={13} />
                                <span>Step Partition</span>
                            </button>
                            <button type="button" onClick={() => setAutoPart(v => !v)} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white cursor-pointer">
                                {autoPart ? <Pause size={13} /> : <Play size={13} />}
                                <span>{autoPart ? 'Pause' : 'Auto-Play'}</span>
                            </button>
                            <button type="button" onClick={() => { setAutoPart(false); setPartStepIdx(0); }} className="p-2 rounded-xl bg-white border border-slate-200 cursor-pointer"><RotateCcw size={14} /></button>
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 grid grid-cols-4 sm:grid-cols-7 gap-2">
                        {curPart.arr.map((val, idx) => {
                            const isPivot = idx === curPart.pivotIdx;
                            const isWall = idx <= curPart.i && !curPart.locked;
                            const isScanner = idx === curPart.j && !curPart.locked;
                            return (
                                <div key={idx} className={`p-3 rounded-2xl border-2 text-center font-mono transition-all ${
                                    isPivot && curPart.locked
                                        ? 'bg-emerald-500 text-white border-emerald-600 scale-105 ring-4 ring-emerald-200'
                                        : isPivot
                                        ? 'bg-purple-600 text-white border-purple-700'
                                        : isScanner
                                        ? 'bg-amber-400 text-slate-950 border-amber-500 scale-105'
                                        : isWall
                                        ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                                        : 'bg-white border-slate-200 text-slate-800'
                                }`}>
                                    <div className="text-[8px] font-bold min-h-[14px]">
                                        {isPivot && curPart.locked ? 'LOCKED!' : isPivot ? 'PIVOT' : isScanner ? 'SCAN j' : idx === curPart.i ? 'WALL i' : ''}
                                    </div>
                                    <div className="text-base font-extrabold">{val}</div>
                                    <div className="text-[9px] opacity-75">[{idx}]</div>
                                </div>
                            );
                        })}
                    </div>

                    <div className={`p-3 rounded-xl border text-xs font-semibold flex items-start gap-2 ${
                        curPart.locked ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-blue-50/70 border-blue-200 text-blue-950'
                    }`}>
                        <Sparkles size={15} className="shrink-0 mt-0.5" />
                        <span>{curPart.note}</span>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Lomuto Partition"
                        badge={curPart.tag}
                        snippets={section1Snippets}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                        activeTag={curPart.tag}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(2)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Live Quick Select Playground</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 2: LIVE QUICK SELECT PLAYGROUND
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(2) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 2 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Live Quick Select Playground: Find the k-th Element</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="1-Based k vs. 0-Based k-1" meaning="The 1st smallest sits at index 0, 3rd smallest at index 2 (k - 1). k-th largest sits at index N - k!" />
                            <JargonTip term="Tail Recursion" meaning="Recursing on only one side (left or right), which can easily be written as a simple while-loop." />
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                                <button type="button" onClick={() => { setAutoQs(false); setLargestMode(v => !v); setQsStepIdx(0); }} className={`px-3 py-1 rounded-xl text-xs font-bold border cursor-pointer ${
                                    largestMode ? 'bg-purple-600 text-white border-purple-700' : 'bg-white text-slate-800 border-slate-300'
                                }`}>
                                    Mode: {largestMode ? 'k-th Largest (N - k)' : 'k-th Smallest (k - 1)'}
                                </button>
                                {[1, 2, 3, 5].map(k => (
                                    <button key={k} type="button" onClick={() => { setAutoQs(false); setKVal(k); setQsStepIdx(0); }} className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold border cursor-pointer ${
                                        kVal === k ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'
                                    }`}>
                                        k = {k}
                                    </button>
                                ))}
                                <button type="button" onClick={shuffleQsArr} className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-white border border-slate-200 cursor-pointer">
                                    <Shuffle size={12} />
                                    <span>Shuffle</span>
                                </button>
                            </div>

                            <div className="flex items-center gap-1.5">
                                <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5 mr-1">
                                    {[0.5, 1, 2].map(sp => (
                                        <button key={sp} type="button" onClick={() => setQsSpeed(sp)} className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${qsSpeed === sp ? 'bg-blue-600 text-white' : 'text-slate-600'}`}>
                                            {sp}x
                                        </button>
                                    ))}
                                </div>
                                <button type="button" onClick={() => { setAutoQs(false); setQsStepIdx(s => Math.max(0, s - 1)); }} className="p-2 rounded-xl bg-white border border-slate-200 cursor-pointer"><SkipBack size={13} /></button>
                                <button type="button" onClick={() => { setAutoQs(false); setQsStepIdx(s => Math.min(qsSteps.length - 1, s + 1)); }} className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white cursor-pointer">
                                    <SkipForward size={13} />
                                    <span>Step</span>
                                </button>
                                <button type="button" onClick={() => { setAutoQs(v => !v); onLog?.(`QuickSelect k=${kVal}`); }} className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white cursor-pointer">
                                    {autoQs ? <Pause size={13} /> : <Play size={13} />}
                                    <span>{autoQs ? 'Pause' : 'Auto'}</span>
                                </button>
                                <button type="button" onClick={() => { setAutoQs(false); setQsStepIdx(0); }} className="p-2 rounded-xl bg-white border border-slate-200 cursor-pointer"><RotateCcw size={14} /></button>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3 text-xs font-mono font-bold">
                            <span>Target Index: <strong className="text-blue-700">{targetIdx}</strong></span>
                            <span>Pivot Index: <strong className="text-purple-700">{curQs.pivotIdx}</strong></span>
                            <span>Discarded: <strong className="text-rose-700">{curQs.discardedCount}</strong></span>
                            <span>Comparisons: <strong className="text-slate-900">{curQs.totalComps}</strong></span>
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 grid grid-cols-4 sm:grid-cols-7 gap-2">
                        {curQs.arr.map((val, idx) => {
                            const inActive = idx >= curQs.low && idx <= curQs.high;
                            const isPivot = idx === curQs.pivotIdx;
                            const isTargetSpot = idx === targetIdx;
                            return (
                                <div key={idx} className={`p-3 rounded-2xl border-2 text-center font-mono transition-all ${
                                    isPivot && curQs.found
                                        ? 'bg-emerald-500 text-white border-emerald-600 scale-105 ring-4 ring-emerald-200'
                                        : isPivot
                                        ? 'bg-purple-600 text-white border-purple-700'
                                        : inActive
                                        ? 'bg-white border-blue-400 text-slate-900'
                                        : 'bg-slate-100 border-slate-200 text-slate-400 opacity-45 line-through'
                                }`}>
                                    <div className="text-[8px] font-bold min-h-[14px]">
                                        {isPivot && curQs.found ? '✓ ANSWER' : isPivot ? 'PIVOT' : isTargetSpot ? 'TARGET' : !inActive ? 'PRUNED' : ''}
                                    </div>
                                    <div className="text-base font-extrabold">{val}</div>
                                    <div className="text-[9px] opacity-75">[{idx}]</div>
                                </div>
                            );
                        })}
                    </div>

                    <div className={`p-3 rounded-xl border text-xs font-semibold flex items-start gap-2 ${
                        curQs.found ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-blue-50/70 border-blue-200 text-blue-950'
                    }`}>
                        <Sparkles size={15} className="shrink-0 mt-0.5" />
                        <span>{curQs.note}</span>
                    </div>

                    {/* Referencing Code Lookup Table */}
                    <div className="p-4 rounded-2xl border border-slate-200 bg-white overflow-x-auto">
                        <div className="text-xs font-extrabold text-slate-900 mb-2">Referencing Code &amp; Line-by-Line Lookup Table</div>
                        <table className="w-full text-left text-xs">
                            <thead>
                                <tr className="border-b border-slate-200 text-slate-500">
                                    <th className="py-1 pr-3">Code Line</th>
                                    <th className="py-1">Visual Action</th>
                                </tr>
                            </thead>
                            <tbody className="font-mono text-[11px]">
                                <tr className="border-b border-slate-100"><td className="py-1 pr-3 text-purple-700">int pivotIdx = partition(arr, low, high);</td><td className="py-1 font-sans">Lock pivot in its final chair</td></tr>
                                <tr className="border-b border-slate-100"><td className="py-1 pr-3 text-emerald-700">if (pivotIdx == targetIdx) return arr[pivotIdx];</td><td className="py-1 font-sans">Found k-th element!</td></tr>
                                <tr className="border-b border-slate-100"><td className="py-1 pr-3 text-blue-700">if (pivotIdx &gt; targetIdx) high = pivotIdx - 1;</td><td className="py-1 font-sans">Discard right half &amp; search left</td></tr>
                                <tr><td className="py-1 pr-3 text-blue-700">else low = pivotIdx + 1;</td><td className="py-1 font-sans">Discard left half &amp; search right</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Quick Select"
                        badge={curQs.tag}
                        snippets={section2Snippets}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                        activeTag={curQs.tag}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(3)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Sort vs. Quick Select &amp; Pivot Traps</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 3: FULL SORT VS QUICK SELECT & PIVOT TRAPS
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(3) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 3 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Full Sort vs. Quick Select &amp; Bad Pivot Trap</h3>
                        </div>
                        <JargonTip term="Average O(N) vs. Worst O(N²)" meaning="Good pivots halve the work (N + N/2 + N/4... ≈ 2N = O(N)); bad pivots shrink by 1 -> O(N²)." />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {/* Lab A: Work Comparison */}
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <div className="text-xs font-extrabold text-slate-900">Lab A: Total Work (Quick Sort vs. Quick Select)</div>
                            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-xs">
                                <strong className="text-rose-900 block">Full Quick Sort: O(N log N)</strong>
                                <span className="text-rose-800">Recurses on BOTH halves every time (even sides you don&apos;t care about!).</span>
                            </div>
                            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
                                <strong className="text-emerald-900 block">Quick Select: O(N) Average</strong>
                                <span className="text-emerald-800">N + N/2 + N/4 + N/8 ≈ <strong>2N</strong> total steps because one half is always thrown away!</span>
                            </div>
                        </div>

                        {/* Lab B: Bad Pivot Trap */}
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-extrabold text-slate-900">Lab B: Sorted Array [10..60] Pivot Trap</span>
                                <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5">
                                    {[
                                        { id: 'last', label: 'Always Last O(N²)' },
                                        { id: 'random', label: 'Random Pivot O(N)' }
                                    ].map(p => (
                                        <button key={p.id} type="button" onClick={() => setPivotStrategy(p.id)} className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                                            pivotStrategy === p.id ? 'bg-slate-900 text-white' : 'text-slate-600'
                                        }`}>
                                            {p.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className={`p-3 rounded-xl border text-xs ${
                                pivotStrategy === 'last' ? 'bg-rose-50 border-rose-200 text-rose-900' : 'bg-emerald-50 border-emerald-200 text-emerald-900'
                            }`}>
                                {pivotStrategy === 'last' ? (
                                    <span><AlertTriangle size={13} className="inline mr-1" /> Picking 60, then 50, then 40 shrinks by only 1 box per step → <strong>O(N²) slow!</strong></span>
                                ) : (
                                    <span><CheckCircle2 size={13} className="inline mr-1" /> Picking a random pivot chops roughly in half even on sorted data → <strong>O(N) fast!</strong></span>
                                )}
                            </div>
                        </div>
                    </div>

                    <ReferenceCodeCard
                        title={`Reference Code: ${pivotStrategy === 'random' ? 'Randomized Pivot' : 'Worst-Case Last Pivot'}`}
                        badge={pivotStrategy === 'random' ? 'O(N) Expected' : 'O(N²) Trap'}
                        snippets={section3Snippets}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                    />
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                CHECK YOUR UNDERSTANDING: 3-QUESTION MINI-QUIZ
               ═════════════════════════════════════════════════════════════ */}
            <div className="pt-5 border-t border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                        <CheckCircle2 size={14} className="text-emerald-600" />
                        Check Your Understanding
                    </h4>
                    {Object.keys(quizAnswers).length > 0 && (
                        <button
                            type="button"
                            onClick={() => setQuizAnswers({})}
                            className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                        >
                            Reset Quiz
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {QUIZ_QUESTIONS.map((q, qIdx) => {
                        const chosen = quizAnswers[q.id];
                        const isAnswered = chosen !== undefined;
                        const isCorrect = chosen === q.correctIndex;
                        return (
                            <div key={q.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                                <div className="text-xs font-bold text-slate-900">
                                    Q{qIdx + 1}. {q.question}
                                </div>
                                <div className="space-y-1.5">
                                    {q.options.map((opt, optIdx) => {
                                        const selected = chosen === optIdx;
                                        const rightOpt = optIdx === q.correctIndex;
                                        let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100';
                                        if (isAnswered) {
                                            if (rightOpt) btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold';
                                            else if (selected) btnStyle = 'bg-rose-50 border-rose-300 text-rose-800';
                                        }
                                        return (
                                            <button
                                                key={optIdx}
                                                type="button"
                                                onClick={() => setQuizAnswers(prev => ({ ...prev, [q.id]: optIdx }))}
                                                className={`w-full text-left px-3 py-2 rounded-xl border text-xs transition-all cursor-pointer flex items-center justify-between gap-2 ${btnStyle}`}
                                            >
                                                <span>{opt}</span>
                                                {isAnswered && rightOpt && <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />}
                                                {isAnswered && selected && !rightOpt && <XCircle size={14} className="text-rose-500 shrink-0" />}
                                            </button>
                                        );
                                    })}
                                </div>
                                {isAnswered && (
                                    <div className={`p-2.5 rounded-xl text-[11px] leading-snug ${
                                        isCorrect ? 'bg-emerald-100/70 text-emerald-900' : 'bg-amber-50 text-amber-900 border border-amber-200'
                                    }`}>
                                        <strong>{isCorrect ? 'Spot on!' : 'Not quite:'}</strong> {q.explanation}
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
