import React, { useState, useEffect, useMemo } from 'react';
import {
    ArrowLeftRight,
    Check,
    CheckCircle2,
    ChevronRight,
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
    XCircle,
    Zap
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
    { id: 1, title: 'The Adjacent Swap Playground', subtitle: 'Big Numbers Bubble Right Each Pass', icon: ArrowLeftRight, badge: '1 of 3' },
    { id: 2, title: 'The Smart swapped Flag', subtitle: 'Break Early in O(N) Best Case!', icon: Zap, badge: '2 of 3' },
    { id: 3, title: 'Stability & Complexity Lab', subtitle: 'Duplicate Order & Big-O Cases', icon: Gauge, badge: '3 of 3' }
];

function buildBubbleTrace(initialArr, useEarlyExit = false) {
    const arr = [...initialArr];
    const n = arr.length;
    const steps = [];
    let comparisons = 0;
    let swaps = 0;

    for (let i = 0; i < n - 1; i++) {
        let swapped = false;
        for (let j = 0; j < n - 1 - i; j++) {
            comparisons += 1;
            const willSwap = arr[j] > arr[j + 1];
            const leftVal = arr[j];
            const rightVal = arr[j + 1];
            if (willSwap) {
                [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
                swaps += 1;
                swapped = true;
            }
            steps.push({
                arr: [...arr],
                i,
                j,
                lockedFrom: n - i,
                swappedInPass: swapped,
                didSwap: willSwap,
                earlyExit: false,
                done: false,
                comparisons,
                swaps,
                tag: willSwap ? 'SWAP' : 'COMPARE',
                note: willSwap
                    ? `${leftVal} > ${rightVal} — Out of order! Swapped so ${leftVal} bubbles right.`
                    : `${leftVal} <= ${rightVal} — Already in order! Keep both where they are.`
            });
        }

        if (useEarlyExit && !swapped) {
            steps.push({
                arr: [...arr],
                i,
                j: -1,
                lockedFrom: 0,
                swappedInPass: false,
                didSwap: false,
                earlyExit: true,
                done: true,
                comparisons,
                swaps,
                tag: 'BREAK',
                note: `ZERO SWAPS in Pass ${i}! Everything is already sorted — break out early in ${comparisons} comparisons!`
            });
            return steps;
        }
    }

    steps.push({
        arr: [...arr],
        i: n - 1,
        j: -1,
        lockedFrom: 0,
        swappedInPass: false,
        didSwap: false,
        earlyExit: false,
        done: true,
        comparisons,
        swaps,
        tag: 'DONE',
        note: `Sorting Complete! All ${n} elements are locked in ascending order (${comparisons} comparisons, ${swaps} swaps).`
    });
    return steps;
}

const QUIZ_QUESTIONS = [
    {
        id: 'q1',
        question: 'Why does the inner loop of Bubble Sort run up to "n - 1 - i" instead of "n - 1"?',
        options: [
            'To skip the first element',
            'Because the last i elements are already the biggest and locked in their final spots',
            'To make the array unsorted',
            'Because JavaScript arrays start at 1'
        ],
        correctIndex: 1,
        explanation: 'After each pass i, the next largest number is guaranteed to be locked at the end, so we never need to re-check it!'
    },
    {
        id: 'q2',
        question: 'What is the Best-Case time complexity of Optimized Bubble Sort (with the swapped flag) on an already-sorted array?',
        options: ['O(N²)', 'O(N log N)', 'O(N)', 'O(1)'],
        correctIndex: 2,
        explanation: 'It runs 1 pass of N-1 comparisons, sees swapped == false, and breaks out early -> O(N)!'
    },
    {
        id: 'q3',
        question: 'Why is Bubble Sort called a "Stable" sorting algorithm?',
        options: [
            'It uses strict > (not >=), so equal values like 5a and 5b never swap past each other',
            'It never crashes on large arrays',
            'It sorts in O(1) time',
            'It creates a copy of the array'
        ],
        correctIndex: 0,
        explanation: 'Because arr[j] > arr[j + 1] is false when arr[j] == arr[j + 1], duplicates keep their original relative order.'
    }
];

const NEARLY_SORTED = [10, 20, 40, 30, 50, 60, 70];

export default function BubbleSortVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [showAllSections, setShowAllSections] = useState(false);
    const [codeLang, setCodeLang] = useState('cpp');

    // ── SECTION 1: ADJACENT SWAP PLAYGROUND ──────────────────────────────
    const [arr1, setArr1] = useState([52, 18, 74, 9, 41, 63, 14]);
    const [stepIdx1, setStepIdx1] = useState(0);
    const [autoPlay1, setAutoPlay1] = useState(false);
    const [speed1, setSpeed1] = useState(1);

    const trace1 = useMemo(() => buildBubbleTrace(arr1, false), [arr1]);
    const curStep1 = trace1[Math.min(stepIdx1, trace1.length - 1)] || trace1[0];

    useEffect(() => {
        if (!autoPlay1) return;
        const ms = speed1 === 4 ? 180 : speed1 === 2 ? 380 : 750;
        const t = setInterval(() => {
            setStepIdx1(p => {
                if (p >= trace1.length - 1) {
                    setAutoPlay1(false);
                    return p;
                }
                return p + 1;
            });
        }, ms);
        return () => clearInterval(t);
    }, [autoPlay1, speed1, trace1.length]);

    const applyPreset1 = (newArr) => {
        setAutoPlay1(false);
        setArr1(newArr);
        setStepIdx1(0);
    };

    const shuffleArr1 = () => {
        const copy = [...arr1];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        applyPreset1(copy);
    };

    // ── SECTION 2: SWAPPED FLAG OPTIMIZATION ─────────────────────────────
    const [useFlag, setUseFlag] = useState(true);
    const [stepIdx2, setStepIdx2] = useState(0);
    const [autoPlay2, setAutoPlay2] = useState(false);

    const trace2 = useMemo(() => buildBubbleTrace(NEARLY_SORTED, useFlag), [useFlag]);
    const curStep2 = trace2[Math.min(stepIdx2, trace2.length - 1)] || trace2[0];

    useEffect(() => {
        if (!autoPlay2) return;
        const t = setInterval(() => {
            setStepIdx2(p => {
                if (p >= trace2.length - 1) {
                    setAutoPlay2(false);
                    return p;
                }
                return p + 1;
            });
        }, 420);
        return () => clearInterval(t);
    }, [autoPlay2, trace2.length]);

    // ── SECTION 3: STABILITY PROOF ───────────────────────────────────────
    const [stableSorted, setStableSorted] = useState(false);
    const stableInitial = [
        { val: 30, tag: '' },
        { val: 5, tag: 'a' },
        { val: 10, tag: '' },
        { val: 5, tag: 'b' },
        { val: 20, tag: '' }
    ];
    const stableFinal = [
        { val: 5, tag: 'a' },
        { val: 5, tag: 'b' },
        { val: 10, tag: '' },
        { val: 20, tag: '' },
        { val: 30, tag: '' }
    ];

    const section1Snippets = {
        cpp: `for (int i = 0; i < n - 1; i++) {            // Outer pass counter\n    for (int j = 0; j < n - 1 - i; j++) {    // Scan unlocked prefix\n        if (arr[j] > arr[j + 1]) {           // [COMPARE] Check pair\n            swap(arr[j], arr[j + 1]);        // [SWAP] Bubble right!\n        }\n    }\n}                                            // [DONE] Sorted!`,
        python: `for i in range(n - 1):                       # Outer pass counter\n    for j in range(n - 1 - i):               # Scan unlocked prefix\n        if arr[j] > arr[j + 1]:              # [COMPARE] Check pair\n            arr[j], arr[j+1] = arr[j+1], arr[j] # [SWAP] Bubble right!`,
        js: `for (let i = 0; i < n - 1; i++) {            // Outer pass counter\n    for (let j = 0; j < n - 1 - i; j++) {    // Scan unlocked prefix\n        if (arr[j] > arr[j + 1]) {           // [COMPARE] Check pair\n            [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]]; // [SWAP]\n        }\n    }\n}`
    };

    const section2Snippets = {
        cpp: `for (int i = 0; i < n - 1; i++) {\n    bool swapped = false;                    // [RESET_FLAG] Track pass\n    for (int j = 0; j < n - 1 - i; j++) {\n        if (arr[j] > arr[j + 1]) { swap(arr[j], arr[j + 1]); swapped = true; } // [SWAP]\n    }\n    if (!swapped) break;                     // [BREAK] Early exit O(N)!\n}`,
        python: `for i in range(n - 1):\n    swapped = False                          # [RESET_FLAG] Track pass\n    for j in range(n - 1 - i):\n        if arr[j] > arr[j + 1]: arr[j], arr[j+1] = arr[j+1], arr[j]; swapped = True # [SWAP]\n    if not swapped: break                    # [BREAK] Early exit O(N)!`,
        js: `for (let i = 0; i < n - 1; i++) {\n    let swapped = false;                     // [RESET_FLAG] Track pass\n    for (let j = 0; j < n - 1 - i; j++) {\n        if (arr[j] > arr[j + 1]) { [arr[j], arr[j+1]] = [arr[j+1], arr[j]]; swapped = true; } // [SWAP]\n    }\n    if (!swapped) break;                     // [BREAK] Early exit O(N)!\n}`
    };

    const section3Snippets = {
        cpp: `// Strict '>' keeps duplicates 5a before 5b (Stable!)\nif (arr[j] > arr[j + 1]) swap(arr[j], arr[j + 1]);\n// Space: O(1) In-Place (only 1 temp variable)`,
        python: `# Strict '>' keeps duplicates 5a before 5b (Stable!)\nif arr[j] > arr[j + 1]: arr[j], arr[j + 1] = arr[j + 1], arr[j]\n# Space: O(1) In-Place`,
        js: `// Strict '>' keeps duplicates 5a before 5b (Stable!)\nif (arr[j] > arr[j + 1]) [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];\n// Space: O(1) In-Place`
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
                            Module 6.1 Interactive Visualizations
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
                SECTION 1: ADJACENT SWAP PLAYGROUND
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(1) && (
                <section className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 1 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">The Adjacent Swap Playground: Step-by-Step Pass &amp; Pair Comparator</h3>
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                            <JargonTip term="Adjacent Pair" meaning="Two neighboring boxes right next to each other: arr[j] and arr[j + 1]." />
                            <JargonTip term="Pass" meaning="One full left-to-right sweep that locks the next largest number at the right end." />
                            <JargonTip term="In-Place O(1) Space" meaning="Sorts inside the existing array using only 1 temporary swap variable." />
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                                <button type="button" onClick={() => applyPreset1([52, 18, 74, 9, 41, 63, 14])} className="px-2.5 py-1 rounded-lg text-xs font-bold bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer">Random Unsorted</button>
                                <button type="button" onClick={() => applyPreset1([70, 60, 50, 40, 30, 20, 10])} className="px-2.5 py-1 rounded-lg text-xs font-bold bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer">Reverse (Worst)</button>
                                <button type="button" onClick={() => applyPreset1([10, 20, 40, 30, 50, 60, 70])} className="px-2.5 py-1 rounded-lg text-xs font-bold bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer">Nearly Sorted</button>
                                <button type="button" onClick={shuffleArr1} className="flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-bold bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer">
                                    <Shuffle size={12} />
                                    <span>Shuffle</span>
                                </button>
                            </div>

                            <div className="flex items-center gap-1.5">
                                <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5 mr-1">
                                    {[1, 2, 4].map(sp => (
                                        <button key={sp} type="button" onClick={() => setSpeed1(sp)} className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${speed1 === sp ? 'bg-blue-600 text-white' : 'text-slate-600'}`}>
                                            {sp}x
                                        </button>
                                    ))}
                                </div>
                                <button type="button" onClick={() => { setAutoPlay1(false); setStepIdx1(s => Math.max(0, s - 1)); }} className="p-2 rounded-xl bg-white border border-slate-200 cursor-pointer"><SkipBack size={13} /></button>
                                <button type="button" onClick={() => { setAutoPlay1(false); setStepIdx1(s => Math.min(trace1.length - 1, s + 1)); }} className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white cursor-pointer">
                                    <SkipForward size={13} />
                                    <span>Step</span>
                                </button>
                                <button type="button" onClick={() => { setAutoPlay1(v => !v); onLog?.('Bubble Sort auto-play toggled.'); }} className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white cursor-pointer">
                                    {autoPlay1 ? <Pause size={13} /> : <Play size={13} />}
                                    <span>{autoPlay1 ? 'Pause' : 'Auto'}</span>
                                </button>
                                <button type="button" onClick={() => { setAutoPlay1(false); setStepIdx1(0); }} className="p-2 rounded-xl bg-white border border-slate-200 cursor-pointer"><RotateCcw size={14} /></button>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-3 text-xs font-mono font-bold">
                            <span>Pass i = <strong className="text-blue-700">{curStep1.i}</strong></span>
                            <span>Index j = <strong className="text-amber-700">{curStep1.j === -1 ? 'done' : curStep1.j}</strong></span>
                            <span>Comparisons = <strong className="text-slate-900">{curStep1.comparisons}</strong></span>
                            <span>Swaps = <strong className="text-rose-700">{curStep1.swaps}</strong></span>
                        </div>
                    </div>

                    {/* 7 Vertical Bars / Boxes */}
                    <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 grid grid-cols-7 gap-2 items-end min-h-[170px]">
                        {curStep1.arr.map((val, idx) => {
                            const isPair = curStep1.j !== -1 && (idx === curStep1.j || idx === curStep1.j + 1);
                            const isLocked = idx >= curStep1.lockedFrom;
                            return (
                                <div key={idx} className="flex flex-col items-center gap-1.5">
                                    <div
                                        style={{ height: `${Math.max(40, val * 1.4)}px` }}
                                        className={`w-full rounded-t-xl border-2 flex items-end justify-center pb-1.5 font-mono text-xs font-extrabold transition-all ${
                                            isLocked
                                                ? 'bg-emerald-500 text-white border-emerald-600'
                                                : isPair && curStep1.didSwap
                                                ? 'bg-amber-400 text-slate-950 border-amber-500 scale-105'
                                                : isPair
                                                ? 'bg-blue-600 text-white border-blue-700 scale-105'
                                                : 'bg-white text-slate-800 border-slate-300'
                                        }`}
                                    >
                                        {val}
                                    </div>
                                    <span className="text-[9px] font-mono font-bold text-slate-500">
                                        {isLocked ? 'LOCKED' : idx === curStep1.j ? 'j' : idx === curStep1.j + 1 ? 'j+1' : `[${idx}]`}
                                    </span>
                                </div>
                            );
                        })}
                    </div>

                    <div className={`p-3 rounded-xl border text-xs font-semibold flex items-start gap-2 ${
                        curStep1.done ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : curStep1.didSwap ? 'bg-amber-50 border-amber-300 text-amber-950' : 'bg-blue-50/70 border-blue-200 text-blue-950'
                    }`}>
                        <Sparkles size={15} className="shrink-0 mt-0.5" />
                        <span>{curStep1.note}</span>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Bubble Sort"
                        badge={curStep1.tag}
                        snippets={section1Snippets}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                        activeTag={curStep1.tag}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(2)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Smart swapped Flag</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 2: SMART SWAPPED FLAG OPTIMIZATION
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(2) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 2 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">The Smart swapped Flag: Standard vs. Optimized O(N)</h3>
                        </div>
                        <JargonTip term="Early-Exit swapped Flag" meaning="Tracks if any swap happened in a pass. Zero swaps means the array is already sorted!" />
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex rounded-xl bg-white border border-slate-200 p-1">
                            <button type="button" onClick={() => { setAutoPlay2(false); setUseFlag(false); setStepIdx2(0); }} className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${!useFlag ? 'bg-rose-600 text-white' : 'text-slate-600'}`}>
                                Standard (No Flag)
                            </button>
                            <button type="button" onClick={() => { setAutoPlay2(false); setUseFlag(true); setStepIdx2(0); }} className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${useFlag ? 'bg-emerald-600 text-white' : 'text-slate-600'}`}>
                                Optimized (swapped Flag)
                            </button>
                        </div>

                        <div className="flex items-center gap-2">
                            <span className={`px-2.5 py-1 rounded-lg font-mono text-xs font-extrabold border ${
                                curStep2.swappedInPass ? 'bg-amber-100 text-amber-900 border-amber-300' : 'bg-emerald-100 text-emerald-900 border-emerald-300'
                            }`}>
                                SWAPPED THIS PASS? = {curStep2.swappedInPass ? 'TRUE' : 'FALSE'}
                            </span>
                            <button type="button" onClick={() => setAutoPlay2(v => !v)} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white cursor-pointer">
                                {autoPlay2 ? <Pause size={13} /> : <Play size={13} />}
                                <span>{autoPlay2 ? 'Pause' : 'Run Demo'}</span>
                            </button>
                            <button type="button" onClick={() => { setAutoPlay2(false); setStepIdx2(0); }} className="p-2 rounded-xl bg-white border border-slate-200 cursor-pointer"><RotateCcw size={14} /></button>
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                        <div className="grid grid-cols-7 gap-2">
                            {curStep2.arr.map((v, i) => (
                                <div key={i} className={`p-2.5 rounded-xl border-2 text-center font-mono text-xs font-extrabold ${
                                    curStep2.earlyExit ? 'bg-emerald-500 text-white border-emerald-600' : i === curStep2.j || i === curStep2.j + 1 ? 'bg-blue-600 text-white border-blue-700' : 'bg-white border-slate-200'
                                }`}>
                                    {v}
                                </div>
                            ))}
                        </div>
                        <div className="text-xs font-mono font-bold text-slate-700">
                            Pass: {curStep2.i} | Comparisons: {curStep2.comparisons} | Swaps: {curStep2.swaps}
                        </div>
                    </div>

                    <div className={`p-3 rounded-xl border text-xs font-semibold ${
                        curStep2.earlyExit ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-blue-50/70 border-blue-200 text-blue-950'
                    }`}>
                        {curStep2.note}
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Optimized Bubble Sort"
                        badge={curStep2.tag}
                        snippets={section2Snippets}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                        activeTag={curStep2.tag}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(3)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Stability &amp; Complexity Lab</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 3: STABILITY & COMPLEXITY LAB
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(3) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 3 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Stability &amp; Complexity Lab: Why Bubble Sort Is In-Place &amp; Stable</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="Stable Sort" meaning="Equal items (5a and 5b) keep their original relative order after sorting." />
                            <JargonTip term="Quadratic O(N²)" meaning="Doubling the array size makes worst-case comparisons 4× larger." />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {/* Lab A: Stability */}
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-extrabold text-slate-900">Lab A: Stability Proof (5ₐ vs 5ᵦ)</span>
                                <button type="button" onClick={() => setStableSorted(v => !v)} className="px-3 py-1 rounded-xl text-xs font-bold bg-blue-600 text-white cursor-pointer">
                                    {stableSorted ? 'Reset Unsorted' : 'Sort Array'}
                                </button>
                            </div>
                            <div className="grid grid-cols-5 gap-2">
                                {(stableSorted ? stableFinal : stableInitial).map((item, i) => (
                                    <div key={i} className={`p-3 rounded-xl border-2 text-center font-mono text-sm font-extrabold ${
                                        item.tag === 'a' ? 'bg-blue-600 text-white border-blue-700' : item.tag === 'b' ? 'bg-purple-600 text-white border-purple-700' : 'bg-white border-slate-200'
                                    }`}>
                                        {item.val}{item.tag}
                                    </div>
                                ))}
                            </div>
                            <p className="text-[11px] text-slate-600">
                                Because <code>if (arr[j] &gt; arr[j + 1])</code> uses strict <code>&gt;</code> (not <code>&gt;=</code>), <strong>5a</strong> stays in front of <strong>5b</strong>!
                            </p>
                        </div>

                        {/* Lab B: Complexity Cards */}
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 grid grid-cols-2 gap-2.5 text-xs">
                            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                                <strong className="text-emerald-900 block">Best Case: O(N)</strong>
                                <span className="text-[11px] text-emerald-800">Already sorted + swapped flag</span>
                            </div>
                            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                                <strong className="text-amber-900 block">Average: O(N²)</strong>
                                <span className="text-[11px] text-amber-800">Randomly shuffled items</span>
                            </div>
                            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200">
                                <strong className="text-rose-900 block">Worst Case: O(N²)</strong>
                                <span className="text-[11px] text-rose-800">Reverse-sorted array</span>
                            </div>
                            <div className="p-3 rounded-xl bg-blue-50 border border-blue-200">
                                <strong className="text-blue-900 block">Space: O(1)</strong>
                                <span className="text-[11px] text-blue-800">In-place (1 temp variable)</span>
                            </div>
                        </div>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Stability & In-Place Swap"
                        badge="Stable + O(1)"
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
