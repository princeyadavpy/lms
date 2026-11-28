import React, { useState, useEffect, useMemo } from 'react';
import {
    AlertTriangle,
    ArrowLeftRight,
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
    { id: 1, title: 'Hunt the Smallest Playground', subtitle: 'Scan, Crown minIdx, Swap Once!', icon: Crown, badge: '1 of 3' },
    { id: 2, title: 'Selection vs. Bubble Swap Race', subtitle: 'At Most N - 1 Physical Swaps', icon: ArrowLeftRight, badge: '2 of 3' },
    { id: 3, title: 'Unstable & Always O(N²)', subtitle: 'Long-Jump Swap & Complexity', icon: Gauge, badge: '3 of 3' }
];

function buildSelectionTrace(initialArr) {
    const arr = [...initialArr];
    const n = arr.length;
    const steps = [];
    let comparisons = 0;
    let swaps = 0;

    for (let i = 0; i < n - 1; i++) {
        let minIdx = i;
        for (let j = i + 1; j < n; j++) {
            comparisons += 1;
            const foundSmaller = arr[j] < arr[minIdx];
            if (foundSmaller) {
                const prevMin = arr[minIdx];
                minIdx = j;
                steps.push({
                    arr: [...arr],
                    i,
                    j,
                    minIdx,
                    lockedUntil: i,
                    swappedNow: false,
                    done: false,
                    comparisons,
                    swaps,
                    tag: 'MIN_UPDATE',
                    note: `Found smaller ${arr[j]} < ${prevMin} at index ${j}! Moved minIdx crown here.`
                });
            } else {
                steps.push({
                    arr: [...arr],
                    i,
                    j,
                    minIdx,
                    lockedUntil: i,
                    swappedNow: false,
                    done: false,
                    comparisons,
                    swaps,
                    tag: 'SCAN',
                    note: `Checking index ${j}: ${arr[j]} >= ${arr[minIdx]}. Keep minIdx at ${minIdx}.`
                });
            }
        }

        if (minIdx !== i) {
            const a = arr[i];
            const b = arr[minIdx];
            [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]];
            swaps += 1;
            steps.push({
                arr: [...arr],
                i,
                j: -1,
                minIdx,
                lockedUntil: i + 1,
                swappedNow: true,
                done: false,
                comparisons,
                swaps,
                tag: 'SWAP',
                note: `End of Pass ${i}: Swapped ${a} (seat ${i}) with smallest ${b} (index ${minIdx})!`
            });
        } else {
            steps.push({
                arr: [...arr],
                i,
                j: -1,
                minIdx,
                lockedUntil: i + 1,
                swappedNow: false,
                done: false,
                comparisons,
                swaps,
                tag: 'SWAP',
                note: `End of Pass ${i}: ${arr[i]} is already in place — 0 swaps needed!`
            });
        }
    }

    steps.push({
        arr: [...arr],
        i: n - 1,
        j: -1,
        minIdx: n - 1,
        lockedUntil: n,
        swappedNow: false,
        done: true,
        comparisons,
        swaps,
        tag: 'DONE',
        note: `Sorting Complete! ${comparisons} comparisons, only ${swaps} total swaps.`
    });
    return steps;
}

const QUIZ_QUESTIONS = [
    {
        id: 'q1',
        question: 'How many swaps does Selection Sort perform at MOST on an array of N elements?',
        options: ['N² swaps', 'N(N-1)/2 swaps', 'N - 1 swaps (1 per pass!)', '0 swaps'],
        correctIndex: 2,
        explanation: 'Selection Sort only does at most ONE swap at the end of each pass — at most N - 1 swaps total!'
    },
    {
        id: 'q2',
        question: 'Why is Selection Sort considered "Unstable" on [5a, 5b, 2, 8]?',
        options: [
            'It uses extra O(N) memory',
            'A long-distance swap moves 5a past 5b into index 2, flipping their relative order',
            'It skips index 0',
            'It fails on negative numbers'
        ],
        correctIndex: 1,
        explanation: 'Swapping arr[0] (5a) with the minimum 2 jumps 5a over 5b, resulting in [2, 5b, 5a, 8]!'
    },
    {
        id: 'q3',
        question: 'What is Selection Sort’s Best-Case time complexity on an already-sorted array?',
        options: ['O(1)', 'O(N)', 'O(N log N)', 'O(N²) — it still scans everything!'],
        correctIndex: 3,
        explanation: 'Selection Sort has no early-exit check — it must scan the remaining unsorted suffix every pass to be sure nothing smaller is hiding.'
    }
];

export default function SelectionSortVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [showAllSections, setShowAllSections] = useState(false);
    const [codeLang, setCodeLang] = useState('cpp');

    // ── SECTION 1: HUNT THE SMALLEST ─────────────────────────────────────
    const [arr1, setArr1] = useState([64, 25, 12, 22, 11, 45, 30]);
    const [stepIdx, setStepIdx] = useState(0);
    const [autoPlay, setAutoPlay] = useState(false);
    const [speed, setSpeed] = useState(1);

    const trace1 = useMemo(() => buildSelectionTrace(arr1), [arr1]);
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

    // ── SECTION 2: SELECTION VS BUBBLE SWAP RACE ─────────────────────────
    const [raceRan, setRaceRan] = useState(false);

    // ── SECTION 3: INSTABILITY & ALWAYS O(N^2) ───────────────────────────
    const [unstableDone, setUnstableDone] = useState(false);
    const [sortedScanDone, setSortedScanDone] = useState(false);

    const section1Snippets = {
        cpp: `for (int i = 0; i < n - 1; i++) {\n    int minIdx = i;\n    for (int j = i + 1; j < n; j++) {        // [SCAN] Check suffix\n        if (arr[j] < arr[minIdx]) minIdx = j; // [MIN_UPDATE] New crown!\n    }\n    if (minIdx != i) swap(arr[i], arr[minIdx]); // [SWAP] 1 swap per pass!\n}                                            // [DONE]`,
        python: `for i in range(n - 1):\n    min_idx = i\n    for j in range(i + 1, n):                # [SCAN] Check suffix\n        if arr[j] < arr[min_idx]: min_idx = j # [MIN_UPDATE] New crown!\n    if min_idx != i: arr[i], arr[min_idx] = arr[min_idx], arr[i] # [SWAP]`,
        js: `for (let i = 0; i < n - 1; i++) {\n    let minIdx = i;\n    for (let j = i + 1; j < n; j++) {        // [SCAN] Check suffix\n        if (arr[j] < arr[minIdx]) minIdx = j; // [MIN_UPDATE] New crown!\n    }\n    if (minIdx !== i) [arr[i], arr[minIdx]] = [arr[minIdx], arr[i]]; // [SWAP]\n}`
    };

    const section2Snippets = {
        cpp: `// On reverse-sorted 7 items [70, 60, 50, 40, 30, 20, 10]:\n// Bubble Sort:    21 comparisons, 21 swaps!\n// Selection Sort: 21 comparisons, only 3 swaps (at most N-1)!`,
        python: `# On reverse-sorted 7 items [70, 60, 50, 40, 30, 20, 10]:\n# Bubble Sort:    21 comparisons, 21 swaps!\n# Selection Sort: 21 comparisons, only 3 swaps (at most N-1)!`,
        js: `// On reverse-sorted 7 items [70, 60, 50, 40, 30, 20, 10]:\n// Bubble Sort:    21 comparisons, 21 swaps!\n// Selection Sort: 21 comparisons, only 3 swaps (at most N-1)!`
    };

    const section3Snippets = {
        cpp: `// 1. Unstable: swapping arr[0] (5a) with 2 jumps 5a past 5b!\n// 2. Always O(N^2): no early-exit flag — scans all n*(n-1)/2 pairs even if sorted!`,
        python: `# 1. Unstable: swapping arr[0] (5a) with 2 jumps 5a past 5b!\n# 2. Always O(N^2): scans all n*(n-1)//2 pairs even if already sorted!`,
        js: `// 1. Unstable: swapping arr[0] (5a) with 2 jumps 5a past 5b!\n// 2. Always O(N^2): scans all n*(n-1)/2 pairs even if already sorted!`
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
                            Module 6.2 Interactive Visualizations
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
                SECTION 1: HUNT THE SMALLEST PLAYGROUND
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(1) && (
                <section className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 1 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Hunt the Smallest Playground: Sorted Prefix vs. Unsorted Suffix</h3>
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                            <JargonTip term="Sorted Prefix vs. Unsorted Suffix" meaning="Left of the wall (0..i-1) is permanently sorted; right of the wall (i..n-1) is still being searched." />
                            <JargonTip term="minIdx Tracker" meaning="Remembers the index of the smallest number seen so far during the current pass." />
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-3 text-xs font-mono font-bold">
                            <span>Pass i = <strong className="text-blue-700">{curStep.i}</strong></span>
                            <span>minIdx = <strong className="text-purple-700">{curStep.minIdx}</strong></span>
                            <span>Comparisons = <strong className="text-slate-900">{curStep.comparisons}</strong></span>
                            <span>Swaps = <strong className="text-emerald-700">{curStep.swaps}</strong></span>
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
                            <button type="button" onClick={() => { setAutoPlay(v => !v); onLog?.('Selection Sort auto-play toggled.'); }} className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white cursor-pointer">
                                {autoPlay ? <Pause size={13} /> : <Play size={13} />}
                                <span>{autoPlay ? 'Pause' : 'Auto'}</span>
                            </button>
                            <button type="button" onClick={() => { setAutoPlay(false); setStepIdx(0); }} className="p-2 rounded-xl bg-white border border-slate-200 cursor-pointer"><RotateCcw size={14} /></button>
                        </div>
                    </div>

                    <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 grid grid-cols-7 gap-2 items-end min-h-[170px]">
                        {curStep.arr.map((val, idx) => {
                            const isLocked = idx < curStep.lockedUntil;
                            const isTargetSeat = idx === curStep.i && !curStep.done;
                            const isMin = idx === curStep.minIdx && !curStep.done;
                            const isScanner = idx === curStep.j && !curStep.done;
                            return (
                                <div key={idx} className="flex flex-col items-center gap-1.5">
                                    <div
                                        style={{ height: `${Math.max(40, val * 1.4)}px` }}
                                        className={`w-full rounded-t-xl border-2 flex items-end justify-center pb-1.5 font-mono text-xs font-extrabold transition-all ${
                                            isLocked
                                                ? 'bg-emerald-500 text-white border-emerald-600'
                                                : isMin
                                                ? 'bg-purple-600 text-white border-purple-700 scale-105'
                                                : isScanner
                                                ? 'bg-amber-400 text-slate-950 border-amber-500 scale-105'
                                                : isTargetSeat
                                                ? 'bg-blue-600 text-white border-blue-700'
                                                : 'bg-white text-slate-800 border-slate-300'
                                        }`}
                                    >
                                        {val}
                                    </div>
                                    <span className="text-[9px] font-mono font-bold text-slate-600">
                                        {isLocked ? 'LOCKED' : isMin ? '👑 min' : isScanner ? '🔍 j' : isTargetSeat ? 'seat i' : `[${idx}]`}
                                    </span>
                                </div>
                            );
                        })}
                    </div>

                    <div className={`p-3 rounded-xl border text-xs font-semibold flex items-start gap-2 ${
                        curStep.done ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : curStep.swappedNow ? 'bg-purple-50 border-purple-300 text-purple-950' : 'bg-blue-50/70 border-blue-200 text-blue-950'
                    }`}>
                        <Sparkles size={15} className="shrink-0 mt-0.5" />
                        <span>{curStep.note}</span>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Selection Sort"
                        badge={curStep.tag}
                        snippets={section1Snippets}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                        activeTag={curStep.tag}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(2)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Selection vs. Bubble Swap Race</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 2: SELECTION VS BUBBLE SWAP RACE
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(2) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 2 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Selection Sort vs. Bubble Sort Swap Race (7 Reverse Items)</h3>
                        </div>
                        <JargonTip term="O(N) Maximum Swaps" meaning="Selection Sort performs at most N - 1 swaps total, making it ideal when memory writes are expensive!" />
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-slate-700">Input: [70, 60, 50, 40, 30, 20, 10]</span>
                        <button type="button" onClick={() => setRaceRan(true)} className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                            Run Swap Race
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-2xl border border-rose-200 bg-rose-50/50 space-y-2">
                            <div className="text-xs font-extrabold text-rose-900">Bubble Sort (Adjacent Swaps)</div>
                            <div className="text-2xl font-mono font-extrabold text-rose-700">{raceRan ? '21 Swaps' : '0 Swaps'}</div>
                            <div className="text-[11px] text-rose-800">Comparisons: {raceRan ? '21' : '0'} | Writes to memory on almost every pair!</div>
                        </div>
                        <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/50 space-y-2">
                            <div className="text-xs font-extrabold text-emerald-900">Selection Sort (1 Swap Per Pass)</div>
                            <div className="text-2xl font-mono font-extrabold text-emerald-700">{raceRan ? '3 Swaps' : '0 Swaps'}</div>
                            <div className="text-[11px] text-emerald-800">Comparisons: {raceRan ? '21' : '0'} | At most N - 1 = 6 swaps! Great for Flash/EEPROM memory.</div>
                        </div>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Swap Count Comparison"
                        badge="Max N-1 Swaps"
                        snippets={section2Snippets}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(3)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Instability &amp; Always O(N²)</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 3: UNSTABLE & ALWAYS O(N^2)
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(3) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 3 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">2 Must-Know Facts: Unstable Long-Jump Swap &amp; Always O(N²)</h3>
                        </div>
                        <JargonTip term="Unstable Long-Distance Swap" meaning="Swapping across multiple elements can jump 5a over 5b, breaking duplicate order." />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-extrabold text-slate-900">Lab A: Instability Proof (5a vs 5b)</span>
                                <button type="button" onClick={() => setUnstableDone(v => !v)} className="px-3 py-1 rounded-xl text-xs font-bold bg-blue-600 text-white cursor-pointer">
                                    {unstableDone ? 'Reset' : 'Run Pass 0 Swap'}
                                </button>
                            </div>
                            <div className="grid grid-cols-4 gap-2">
                                {(unstableDone
                                    ? [{ v: 2 }, { v: 5, t: 'b' }, { v: 5, t: 'a' }, { v: 8 }]
                                    : [{ v: 5, t: 'a' }, { v: 5, t: 'b' }, { v: 2 }, { v: 8 }]
                                ).map((item, i) => (
                                    <div key={i} className={`p-3 rounded-xl border-2 text-center font-mono text-sm font-extrabold ${
                                        item.t === 'a' ? 'bg-blue-600 text-white border-blue-700' : item.t === 'b' ? 'bg-purple-600 text-white border-purple-700' : 'bg-white border-slate-200'
                                    }`}>
                                        {item.v}{item.t || ''}
                                    </div>
                                ))}
                            </div>
                            <p className="text-[11px] text-rose-800 font-medium">
                                {unstableDone ? 'Swapped 5a with 2 — now 5b sits BEFORE 5a! Original order broken (Unstable).' : '5a (Blue) starts ahead of 5b (Purple). Click Run Pass 0 Swap!'}
                            </p>
                        </div>

                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-extrabold text-slate-900">Lab B: Already Sorted [10..60]</span>
                                <button type="button" onClick={() => setSortedScanDone(true)} className="px-3 py-1 rounded-xl text-xs font-bold bg-slate-900 text-white cursor-pointer">
                                    Scan Sorted Array
                                </button>
                            </div>
                            <div className="p-3 rounded-xl bg-amber-50 border border-amber-200 text-xs text-amber-950">
                                {sortedScanDone
                                    ? 'Even though [10, 20, 30, 40, 50, 60] was ALREADY sorted, Selection Sort still ran all 15 comparisons (O(N²) Best = Average = Worst)!'
                                    : 'Click Scan Sorted Array to see why Selection Sort has no early-exit optimization.'}
                            </div>
                        </div>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Instability & O(N²) Complexity"
                        badge="Unstable + O(1) Space"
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
