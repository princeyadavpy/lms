import React, { useState, useEffect, useMemo } from 'react';
import {
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Gauge,
    Hand,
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
    { id: 1, title: 'Playing-Card Hand Playground', subtitle: 'Lift key, Shift Right, Drop in Gap!', icon: Hand, badge: '1 of 3' },
    { id: 2, title: 'Nearly-Sorted Superpower', subtitle: 'O(N) Instant Speed vs. O(N²)', icon: Zap, badge: '2 of 3' },
    { id: 3, title: '1-Write Shift & Stability', subtitle: 'Why Shifts Beat Swaps & Stay Stable', icon: Gauge, badge: '3 of 3' }
];

function buildInsertionTrace(initialArr) {
    const arr = [...initialArr];
    const n = arr.length;
    const steps = [];
    let shifts = 0;
    let comparisons = 0;

    for (let i = 1; i < n; i++) {
        const key = arr[i];
        let j = i - 1;
        steps.push({
            arr: [...arr],
            i,
            j,
            key,
            gapIdx: i,
            sortedUntil: i,
            done: false,
            shifts,
            comparisons,
            tag: 'LIFT',
            note: `Pass i=${i}: Lifted card key=${key} into hand! Looking left at j=${j}.`
        });

        while (j >= 0) {
            comparisons += 1;
            if (arr[j] > key) {
                const moved = arr[j];
                arr[j + 1] = arr[j];
                shifts += 1;
                steps.push({
                    arr: [...arr],
                    i,
                    j: j - 1,
                    key,
                    gapIdx: j,
                    sortedUntil: i,
                    done: false,
                    shifts,
                    comparisons,
                    tag: 'SHIFT',
                    note: `${moved} > ${key} — Slide ${moved} right into [${j + 1}] to open gap at [${j}]!`
                });
                j -= 1;
            } else {
                break;
            }
        }

        arr[j + 1] = key;
        steps.push({
            arr: [...arr],
            i,
            j,
            key: null,
            gapIdx: -1,
            sortedUntil: i + 1,
            done: false,
            shifts,
            comparisons,
            tag: 'DROP',
            note: `Dropped key=${key} neatly into gap [${j + 1}]! Sorted hand now has ${i + 1} cards.`
        });
    }

    steps.push({
        arr: [...arr],
        i: n,
        j: -1,
        key: null,
        gapIdx: -1,
        sortedUntil: n,
        done: true,
        shifts,
        comparisons,
        tag: 'DONE',
        note: `All ${n} cards sorted! (${comparisons} comparisons, ${shifts} shifts).`
    });
    return steps;
}

const QUIZ_QUESTIONS = [
    {
        id: 'q1',
        question: 'In Insertion Sort, why is the current card (key = arr[i]) lifted into a temporary variable?',
        options: [
            'So larger cards on the left can slide right into arr[j + 1] without erasing key',
            'To delete it from the array',
            'To sort in descending order',
            'Because arrays cannot store integers'
        ],
        correctIndex: 0,
        explanation: 'Shifting bigger cards right overwrites arr[i], so holding key in a variable keeps it safe until we drop it into the gap!'
    },
    {
        id: 'q2',
        question: 'What is Insertion Sort’s Best-Case time complexity on an already-sorted or nearly-sorted array?',
        options: ['O(N²)', 'O(N log N)', 'O(N)', 'O(1)'],
        correctIndex: 2,
        explanation: 'When cards are already in order, the inner while loop stops after 1 comparison per card -> O(N)!'
    },
    {
        id: 'q3',
        question: 'Why does Python and Java’s Timsort use Insertion Sort for small subarrays?',
        options: [
            'Because Insertion Sort is adaptive, stable, in-place O(1) space, and uses fast 1-write shifts',
            'Because it uses O(N²) memory',
            'Because it is unstable',
            'Because it only works on strings'
        ],
        correctIndex: 0,
        explanation: 'Insertion Sort has tiny overhead, is stable, and flies on small or nearly-sorted chunks!'
    }
];

export default function InsertionSortVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [showAllSections, setShowAllSections] = useState(false);
    const [codeLang, setCodeLang] = useState('cpp');

    // ── SECTION 1: PLAYING-CARD HAND PLAYGROUND ──────────────────────────
    const [arr1, setArr1] = useState([42, 19, 68, 12, 55, 27, 35]);
    const [stepIdx, setStepIdx] = useState(0);
    const [autoPlay, setAutoPlay] = useState(false);
    const [speed, setSpeed] = useState(1);

    const trace1 = useMemo(() => buildInsertionTrace(arr1), [arr1]);
    const curStep = trace1[Math.min(stepIdx, trace1.length - 1)] || trace1[0];

    useEffect(() => {
        if (!autoPlay) return;
        const ms = speed === 4 ? 180 : speed === 2 ? 380 : 750;
        const t = setInterval(() => {
            setStepIdx(p => {
                if (p >= trace1.length - 1) {
                    setAutoPlay(false);
                    return p;
                }
                return p + 1;
            });
        }, ms);
        return () => clearInterval(t);
    }, [autoPlay, speed, trace1.length]);

    const shuffleArr1 = () => {
        setAutoPlay(false);
        const copy = [...arr1];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        setArr1(copy);
        setStepIdx(0);
    };

    // ── SECTION 2: NEARLY-SORTED SUPERPOWER LAB ──────────────────────────
    const [caseMode, setCaseMode] = useState('nearly'); // 'nearly' | 'avg' | 'worst'
    const caseData = {
        nearly: { label: 'Nearly Sorted (O(N) Best)', arr: [10, 20, 30, 25, 40, 50, 60, 70], shifts: 1, comps: 8 },
        avg: { label: 'Random Unsorted (O(N²) Avg)', arr: [45, 12, 68, 23, 55, 19, 72, 31], shifts: 13, comps: 18 },
        worst: { label: 'Reverse Sorted (O(N²) Worst)', arr: [80, 70, 60, 50, 40, 30, 20, 10], shifts: 28, comps: 28 }
    };
    const curCase = caseData[caseMode];

    // ── SECTION 3: STABILITY PROOF ───────────────────────────────────────
    const [stableSorted, setStableSorted] = useState(false);
    const stableInitial = [
        { v: 40, t: '' },
        { v: 25, t: 'a' },
        { v: 10, t: '' },
        { v: 25, t: 'b' },
        { v: 30, t: '' }
    ];
    const stableFinal = [
        { v: 10, t: '' },
        { v: 25, t: 'a' },
        { v: 25, t: 'b' },
        { v: 30, t: '' },
        { v: 40, t: '' }
    ];

    const section1Snippets = {
        cpp: `for (int i = 1; i < n; i++) {\n    int key = arr[i], j = i - 1;           // [LIFT] Hold card in hand\n    while (j >= 0 && arr[j] > key) {\n        arr[j + 1] = arr[j]; j--;          // [SHIFT] Slide bigger card right\n    }\n    arr[j + 1] = key;                      // [DROP] Drop key into gap!\n}                                          // [DONE]`,
        python: `for i in range(1, len(arr)):\n    key, j = arr[i], i - 1                 # [LIFT] Hold card in hand\n    while j >= 0 and arr[j] > key:\n        arr[j + 1] = arr[j]; j -= 1        # [SHIFT] Slide bigger card right\n    arr[j + 1] = key                       # [DROP] Drop key into gap!`,
        js: `for (let i = 1; i < arr.length; i++) {\n    const key = arr[i]; let j = i - 1;     // [LIFT] Hold card in hand\n    while (j >= 0 && arr[j] > key) {\n        arr[j + 1] = arr[j]; j--;          // [SHIFT] Slide bigger card right\n    }\n    arr[j + 1] = key;                      // [DROP] Drop key into gap!\n}`
    };

    const section2Snippets = {
        cpp: `// On Nearly Sorted [10, 20, 30, 25, 40, 50, 60, 70]:\n// Inner while loop barely runs -> 8 comparisons, 1 shift -> O(N)!\n// Used inside Timsort (Python & Java) for small/nearly-sorted chunks!`,
        python: `# On Nearly Sorted [10, 20, 30, 25, 40, 50, 60, 70]:\n# Inner while loop barely runs -> 8 comparisons, 1 shift -> O(N)!\n# Timsort (Python's built-in .sort()) uses Insertion Sort under the hood!`,
        js: `// On Nearly Sorted [10, 20, 30, 25, 40, 50, 60, 70]:\n// Inner while loop barely runs -> 8 comparisons, 1 shift -> O(N)!\n// Timsort (V8 / Java) uses Insertion Sort for small/nearly-sorted runs!`
    };

    const section3Snippets = {
        cpp: `// 1-Write Shift (fast!) vs 3-Write Swap:\narr[j + 1] = arr[j]; // Only 1 write!\n// Strict '>' keeps 25a before 25b (Stable!)`,
        python: `# 1-Write Shift vs 3-Write Swap:\narr[j + 1] = arr[j]  # Only 1 write!\n# Strict '>' keeps 25a before 25b (Stable!)`,
        js: `// 1-Write Shift vs 3-Write Swap:\narr[j + 1] = arr[j]; // Only 1 write!\n// Strict '>' keeps 25a before 25b (Stable!)`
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
                            Module 6.3 Interactive Visualizations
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
                SECTION 1: PLAYING-CARD HAND PLAYGROUND
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(1) && (
                <section className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 1 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">The Playing-Card Hand Playground: Lift, Shift &amp; Drop</h3>
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                            <JargonTip term="key Temporary Holder" meaning="Holds the lifted card in your hand while bigger cards shift right." />
                            <JargonTip term="Right-Shift arr[j+1] = arr[j]" meaning="Slides a bigger card one slot right in 1 single write." />
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold">
                            <span>i = <strong className="text-blue-700">{curStep.i}</strong></span>
                            <span>key = <strong className="text-purple-700">{curStep.key ?? 'none'}</strong></span>
                            <span>j = <strong className="text-amber-700">{curStep.j}</strong></span>
                            <span>Shifts = <strong className="text-rose-700">{curStep.shifts}</strong></span>
                            <span>Comps = <strong className="text-slate-900">{curStep.comparisons}</strong></span>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                            <button type="button" onClick={shuffleArr1} className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white border border-slate-200 cursor-pointer">
                                <Shuffle size={12} />
                                <span>Shuffle</span>
                            </button>
                            <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5">
                                {[1, 2, 4].map(sp => (
                                    <button key={sp} type="button" onClick={() => setSpeed(sp)} className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${speed === sp ? 'bg-blue-600 text-white' : 'text-slate-600'}`}>
                                        {sp}x
                                    </button>
                                ))}
                            </div>
                            <button type="button" onClick={() => { setAutoPlay(false); setStepIdx(s => Math.max(0, s - 1)); }} className="p-2 rounded-xl bg-white border border-slate-200 cursor-pointer"><SkipBack size={13} /></button>
                            <button type="button" onClick={() => { setAutoPlay(false); setStepIdx(s => Math.min(trace1.length - 1, s + 1)); }} className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white cursor-pointer">
                                <SkipForward size={13} />
                                <span>Step</span>
                            </button>
                            <button type="button" onClick={() => { setAutoPlay(v => !v); onLog?.('Insertion Sort auto-play toggled.'); }} className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white cursor-pointer">
                                {autoPlay ? <Pause size={13} /> : <Play size={13} />}
                                <span>{autoPlay ? 'Pause' : 'Auto'}</span>
                            </button>
                            <button type="button" onClick={() => { setAutoPlay(false); setStepIdx(0); }} className="p-2 rounded-xl bg-white border border-slate-200 cursor-pointer"><RotateCcw size={14} /></button>
                        </div>
                    </div>

                    {/* Floating Key + Card Array */}
                    <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-4">
                        <div className="flex justify-center min-h-[40px]">
                            {curStep.key !== null ? (
                                <div className="px-4 py-1.5 rounded-xl bg-purple-600 text-white font-mono text-xs font-extrabold shadow-md flex items-center gap-2">
                                    <Hand size={14} />
                                    <span>HELD IN HAND: key = {curStep.key}</span>
                                </div>
                            ) : (
                                <div className="px-4 py-1.5 rounded-xl bg-slate-100 text-slate-500 font-mono text-xs">
                                    Hand Empty (key dropped)
                                </div>
                            )}
                        </div>

                        <div className="grid grid-cols-7 gap-2">
                            {curStep.arr.map((val, idx) => {
                                const isGap = curStep.gapIdx === idx;
                                const isSorted = idx < curStep.sortedUntil && !isGap;
                                const isJ = idx === curStep.j;
                                return (
                                    <div key={idx} className={`p-3 rounded-2xl border-2 text-center font-mono transition-all ${
                                        isGap
                                            ? 'bg-purple-50 border-dashed border-purple-400 text-purple-600'
                                            : isJ
                                            ? 'bg-amber-400 text-slate-950 border-amber-500 scale-105'
                                            : isSorted
                                            ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                                            : 'bg-white border-slate-300 text-slate-800'
                                    }`}>
                                        <div className="text-[8px] font-bold min-h-[14px]">
                                            {isGap ? 'GAP' : isJ ? 'j' : isSorted ? 'HAND' : 'DECK'}
                                        </div>
                                        <div className="text-base font-extrabold">{isGap ? '?' : val}</div>
                                        <div className="text-[9px] opacity-75">[{idx}]</div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className={`p-3 rounded-xl border text-xs font-semibold flex items-start gap-2 ${
                        curStep.done ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : 'bg-blue-50/70 border-blue-200 text-blue-950'
                    }`}>
                        <Sparkles size={15} className="shrink-0 mt-0.5" />
                        <span>{curStep.note}</span>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Insertion Sort"
                        badge={curStep.tag}
                        snippets={section1Snippets}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                        activeTag={curStep.tag}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(2)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Nearly-Sorted Superpower</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 2: NEARLY-SORTED SUPERPOWER LAB
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(2) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 2 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Why Insertion Sort Loves Nearly-Sorted Lists (Best O(N) vs. Worst O(N²))</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="Adaptive Sort" meaning="Automatically runs faster when the input is already partially sorted!" />
                            <JargonTip term="Timsort Hybrid" meaning="Python & Java’s built-in sort that uses Insertion Sort on small/nearly-sorted chunks." />
                        </div>
                    </div>

                    <div className="flex flex-wrap gap-2 p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                        {Object.entries(caseData).map(([k, info]) => (
                            <button key={k} type="button" onClick={() => setCaseMode(k)} className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                                caseMode === k ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'
                            }`}>
                                {info.label}
                            </button>
                        ))}
                    </div>

                    <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                            {curCase.arr.map((v, i) => (
                                <div key={i} className="p-2 rounded-xl bg-white border border-slate-200 text-center font-mono text-xs font-bold">{v}</div>
                            ))}
                        </div>
                        <div className="space-y-1">
                            <div className="flex justify-between text-xs font-mono font-bold">
                                <span>Comparisons: {curCase.comps}</span>
                                <span>Total Shifts: {curCase.shifts} / 28 max</span>
                            </div>
                            <div className="w-full h-3 bg-white border border-slate-200 rounded-full overflow-hidden">
                                <div className={`h-full transition-all duration-300 ${caseMode === 'nearly' ? 'bg-emerald-500' : caseMode === 'avg' ? 'bg-amber-500' : 'bg-rose-500'}`} style={{ width: `${Math.max(4, Math.round((curCase.shifts / 28) * 100))}%` }} />
                            </div>
                        </div>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Adaptive Best Case"
                        badge={caseMode === 'nearly' ? 'O(N)' : 'O(N²)'}
                        snippets={section2Snippets}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(3)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Shifting vs. Swapping &amp; Stability</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 3: SHIFTING VS SWAPPING & STABILITY
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(3) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 3 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">1-Write Shifts vs. 3-Write Swaps &amp; Stability Proof</h3>
                        </div>
                        <JargonTip term="Stable Sort" meaning="Equal items (25a and 25b) keep their original relative order after sorting." />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2 text-xs">
                            <div className="font-extrabold text-slate-900">Lab A: 1-Write Shift vs. 3-Write Swap</div>
                            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200">
                                <strong className="text-emerald-900 block">Insertion Sort Shift: 1 Array Write</strong>
                                <span className="font-mono text-[11px]">arr[j + 1] = arr[j];</span>
                            </div>
                            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200">
                                <strong className="text-amber-900 block">Bubble/Selection Swap: 3 Writes</strong>
                                <span className="font-mono text-[11px]">temp = a; a = b; b = temp;</span>
                            </div>
                        </div>

                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-extrabold text-slate-900">Lab B: Stability Proof (25a vs 25b)</span>
                                <button type="button" onClick={() => setStableSorted(v => !v)} className="px-3 py-1 rounded-xl text-xs font-bold bg-blue-600 text-white cursor-pointer">
                                    {stableSorted ? 'Reset' : 'Sort Array'}
                                </button>
                            </div>
                            <div className="grid grid-cols-5 gap-2">
                                {(stableSorted ? stableFinal : stableInitial).map((item, i) => (
                                    <div key={i} className={`p-3 rounded-xl border-2 text-center font-mono text-sm font-extrabold ${
                                        item.t === 'a' ? 'bg-blue-600 text-white border-blue-700' : item.t === 'b' ? 'bg-purple-600 text-white border-purple-700' : 'bg-white border-slate-200'
                                    }`}>
                                        {item.v}{item.t}
                                    </div>
                                ))}
                            </div>
                            <p className="text-[11px] text-slate-600">Strict <code>arr[j] &gt; key</code> stops <strong>25b</strong> right after <strong>25a</strong> — 100% Stable!</p>
                        </div>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Fast Shifts & Stability"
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
