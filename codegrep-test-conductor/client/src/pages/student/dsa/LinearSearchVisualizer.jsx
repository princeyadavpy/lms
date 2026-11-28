import React, { useState, useEffect, useMemo } from 'react';
import {
    AlertTriangle,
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
    Search,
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
    { id: 1, title: 'The Flashlight Locker Search', subtitle: 'Checking Boxes Left to Right', icon: Search, badge: '1 of 3' },
    { id: 2, title: 'Best Case vs. Worst Case Lab', subtitle: 'Lucky First Guess vs. Not Found', icon: Gauge, badge: '2 of 3' },
    { id: 3, title: 'Variants & Why It Matters', subtitle: 'Find All Matches & Unsorted Lists', icon: Sparkles, badge: '3 of 3' }
];

function buildLinearTrace(arr, target) {
    const steps = [];
    for (let i = 0; i < arr.length; i++) {
        const match = arr[i] === target;
        steps.push({
            i,
            comparisons: i + 1,
            found: match,
            done: match,
            result: match ? i : null,
            tag: match ? 'FOUND' : 'CHECK',
            note: match
                ? `Index ${i}: Is ${arr[i]} == ${target}? YES! Match found — stop early and return ${i}!`
                : `Index ${i}: Is ${arr[i]} == ${target}? Nope, keep walking right!`
        });
        if (match) return steps;
    }
    steps.push({
        i: arr.length,
        comparisons: arr.length,
        found: false,
        done: true,
        result: -1,
        tag: 'NOT_FOUND',
        note: `Reached the end (i == ${arr.length})! ${target} is not in the array -> return -1.`
    });
    return steps;
}

const QUIZ_QUESTIONS = [
    {
        id: 'q1',
        question: 'When searching [42, 17, 89, 5] for 17, how many comparisons does Linear Search make?',
        options: ['1 comparison', '2 comparisons (stops early at index 1!)', '4 comparisons', '0 comparisons'],
        correctIndex: 1,
        explanation: 'It checks index 0 (42 != 17), then index 1 (17 == 17), and immediately returns 1 without checking 89 or 5!'
    },
    {
        id: 'q2',
        question: 'What does Linear Search return by convention when the target is NOT found anywhere in the array?',
        options: ['0', 'null', '-1', 'The array length'],
        correctIndex: 2,
        explanation: 'Since valid array indices start at 0, returning -1 clearly signals "not found".'
    },
    {
        id: 'q3',
        question: 'Why do we still use Linear Search when Binary Search is faster (O(log N) vs O(N))?',
        options: [
            'Linear Search works on unsorted arrays without sorting first',
            'Linear Search uses more RAM',
            'Binary Search cannot find numbers',
            'Linear Search only checks index 0'
        ],
        correctIndex: 0,
        explanation: 'Binary Search requires a sorted array! For unsorted data (or tiny arrays), Linear Search works right away.'
    }
];

export default function LinearSearchVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [showAllSections, setShowAllSections] = useState(false);
    const [codeLang, setCodeLang] = useState('cpp');

    // ── SECTION 1: FLASHLIGHT LOCKER SEARCH ──────────────────────────────
    const [arr1, setArr1] = useState([42, 17, 89, 5, 23, 64, 11, 30]);
    const [targetInput, setTargetInput] = useState('23');
    const [stepIdx, setStepIdx] = useState(0);
    const [autoPlay, setAutoPlay] = useState(false);
    const [speed, setSpeed] = useState(1);

    const targetNum = Number(targetInput);
    const trace1 = useMemo(() => buildLinearTrace(arr1, Number.isNaN(targetNum) ? 23 : targetNum), [arr1, targetNum]);
    const curStep = trace1[Math.min(stepIdx, trace1.length - 1)] || trace1[0];

    useEffect(() => {
        if (!autoPlay) return;
        const t = setInterval(() => {
            setStepIdx(p => {
                if (p >= trace1.length - 1) {
                    setAutoPlay(false);
                    return p;
                }
                return p + 1;
            });
        }, Math.round(750 / speed));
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

    // ── SECTION 2: BEST VS WORST CASE LAB ────────────────────────────────
    const caseArr = [12, 45, 7, 33, 19, 88, 54, 21, 67, 90];
    const [caseMode, setCaseMode] = useState('best'); // 'best' | 'avg' | 'worst'
    const caseChecks = caseMode === 'best' ? 1 : caseMode === 'avg' ? 5 : 10;
    const caseTarget = caseMode === 'best' ? 12 : caseMode === 'avg' ? 19 : 99;

    // ── SECTION 3: VARIANTS ──────────────────────────────────────────────
    const [varTab, setVarTab] = useState('duplicates'); // 'duplicates' | 'unsorted'
    const dupArr = [7, 3, 7, 9, 2, 7, 5];
    const [dupScanIdx, setDupScanIdx] = useState(-1);
    const [dupMatches, setDupMatches] = useState([]);

    const runDupScan = () => {
        setDupScanIdx(0);
        setDupMatches([]);
        dupArr.forEach((v, i) => {
            setTimeout(() => {
                setDupScanIdx(i);
                if (v === 7) setDupMatches(prev => [...prev, i]);
            }, i * 260);
        });
        onLog?.('Find All Occurrences scan run for 7.');
    };

    const section1Snippets = {
        cpp: `int linearSearch(int arr[], int n, int target) {\n    for (int i = 0; i < n; i++) {          // [LOOP] Walk left to right\n        if (arr[i] == target)              // [CHECK] Look inside box\n            return i;                      // [FOUND] Stop early & return index!\n    }\n    return -1;                             // [NOT_FOUND] Searched everywhere\n}`,
        python: `def linear_search(arr, target):\n    for i in range(len(arr)):              # [LOOP] Walk left to right\n        if arr[i] == target:               # [CHECK] Look inside box\n            return i                       # [FOUND] Stop early & return index!\n    return -1                              # [NOT_FOUND] Searched everywhere`,
        js: `function linearSearch(arr, target) {\n    for (let i = 0; i < arr.length; i++) { // [LOOP] Walk left to right\n        if (arr[i] === target)             // [CHECK] Look inside box\n            return i;                      // [FOUND] Stop early & return index!\n    }\n    return -1;                             // [NOT_FOUND] Searched everywhere\n}`
    };

    const section2Snippets = {
        cpp: `// Best Case: O(1) — target is at arr[0] (1 check)\n// Average Case: O(N/2) -> O(N)\n// Worst Case: O(N) — target at last index or missing (N checks)\n// Extra Space: O(1) — only uses loop variable 'i'`,
        python: `# Best Case: O(1) — target is at arr[0] (1 check)\n# Average Case: O(N/2) -> O(N)\n# Worst Case: O(N) — target at last index or missing (N checks)\n# Extra Space: O(1) — only uses loop variable 'i'`,
        js: `// Best Case: O(1) — target is at arr[0] (1 check)\n// Average Case: O(N/2) -> O(N)\n// Worst Case: O(N) — target at last index or missing (N checks)\n// Extra Space: O(1) — only uses loop variable 'i'`
    };

    const section3Snippets = varTab === 'duplicates'
        ? {
            cpp: `// Find ALL matching indices (like Ctrl+F):\nvector<int> matches;\nfor (int i = 0; i < n; i++) {\n    if (arr[i] == 7) matches.push_back(i); // Keep scanning!\n}`,
            python: `# Find ALL matching indices (like Ctrl+F):\nmatches = [i for i, v in enumerate(arr) if v == 7]`,
            js: `// Find ALL matching indices (like Ctrl+F):\nconst matches = [];\narr.forEach((v, i) => { if (v === 7) matches.push(i); });`
        }
        : {
            cpp: `// Unsorted array [50, 12, 99, 4, 31]:\n// Binary Search FAILS (assumes sorted order)!\n// Linear Search succeeds without sorting first.`,
            python: `# Unsorted list [50, 12, 99, 4, 31]:\nidx = linear_search(arr, 4)  # Works on ANY order!`,
            js: `// Unsorted array [50, 12, 99, 4, 31]:\nconst idx = arr.indexOf(4); // Built-in Linear Search!`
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
                            Module 5.1 Interactive Visualizations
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
                SECTION 1: THE FLASHLIGHT LOCKER SEARCH
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(1) && (
                <section className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 1 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">The Flashlight Locker Search: Step-by-Step Sequential Scan</h3>
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                            <JargonTip term="Sequential Scan" meaning="Checking items one after another from index 0 to the end." />
                            <JargonTip term="Early Exit" meaning="Stopping the loop the instant a match is found instead of checking the rest." />
                            <JargonTip term="Return -1 Convention" meaning="Returning -1 when not found, since valid indices are 0 or higher." />
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                            <label className="text-xs font-bold text-slate-700">Target:</label>
                            <input
                                type="number"
                                value={targetInput}
                                onChange={e => { setAutoPlay(false); setTargetInput(e.target.value); setStepIdx(0); }}
                                className="w-20 px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white font-mono text-xs font-bold"
                            />
                            <button type="button" onClick={shuffleArr1} className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer">
                                <Shuffle size={12} />
                                <span>Shuffle</span>
                            </button>
                            <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5">
                                {[0.5, 1, 2].map(sp => (
                                    <button key={sp} type="button" onClick={() => setSpeed(sp)} className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${speed === sp ? 'bg-blue-600 text-white' : 'text-slate-600'}`}>
                                        {sp}x
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center gap-1.5">
                            <button type="button" onClick={() => { setAutoPlay(false); setStepIdx(s => Math.max(0, s - 1)); }} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 cursor-pointer">
                                <SkipBack size={13} />
                            </button>
                            <button type="button" onClick={() => { setAutoPlay(false); setStepIdx(s => Math.min(trace1.length - 1, s + 1)); }} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                                <SkipForward size={13} />
                                <span>Step Forward</span>
                            </button>
                            <button type="button" onClick={() => { setAutoPlay(v => !v); onLog?.(`Linear Search for ${targetInput}.`); }} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white cursor-pointer">
                                {autoPlay ? <Pause size={13} /> : <Play size={13} />}
                                <span>{autoPlay ? 'Pause' : 'Auto-Play'}</span>
                            </button>
                            <button type="button" onClick={() => { setAutoPlay(false); setStepIdx(0); }} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 cursor-pointer">
                                <RotateCcw size={14} />
                            </button>
                        </div>
                    </div>

                    {/* 8-Box Locker Strip */}
                    <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                        <div className="flex flex-wrap gap-3 text-xs font-mono font-bold">
                            <span>Index i = <strong className="text-blue-700">{curStep.i}</strong></span>
                            <span>Comparisons = <strong className="text-slate-900">{curStep.comparisons}</strong></span>
                            <span>Result = <strong className={curStep.result === -1 ? 'text-rose-600' : 'text-emerald-700'}>{curStep.result ?? '...'}</strong></span>
                        </div>

                        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                            {arr1.map((val, idx) => {
                                const isCurr = curStep.i === idx;
                                const isMatch = isCurr && curStep.found;
                                const isChecked = idx < curStep.i;
                                const isSkipped = curStep.found && idx > curStep.i;
                                return (
                                    <div key={idx} className={`p-3 rounded-2xl border-2 text-center font-mono transition-all ${
                                        isMatch
                                            ? 'bg-emerald-500 text-white border-emerald-600 scale-105 ring-4 ring-emerald-200'
                                            : isCurr
                                            ? 'bg-amber-400 text-slate-950 border-amber-500 scale-105'
                                            : isChecked
                                            ? 'bg-rose-50 border-rose-200 text-rose-400'
                                            : isSkipped
                                            ? 'bg-slate-100 border-slate-200 text-slate-400 opacity-50'
                                            : 'bg-white border-slate-300 text-slate-800'
                                    }`}>
                                        <div className="text-[9px] font-bold min-h-[14px]">
                                            {isMatch ? '✓ FOUND' : isCurr ? '🔍 i' : isChecked ? '✗' : isSkipped ? 'SKIP' : ''}
                                        </div>
                                        <div className="text-base font-extrabold">{val}</div>
                                        <div className="text-[9px] opacity-75">[{idx}]</div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className={`p-3 rounded-xl border text-xs font-semibold flex items-start gap-2 ${
                        curStep.found ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : curStep.result === -1 ? 'bg-amber-50 border-amber-300 text-amber-950' : 'bg-blue-50/70 border-blue-200 text-blue-950'
                    }`}>
                        <Sparkles size={15} className="shrink-0 mt-0.5" />
                        <span>{curStep.note}</span>
                    </div>

                    {/* Referencing Code & Step Lookup Table */}
                    <div className="p-4 rounded-2xl border border-slate-200 bg-white overflow-x-auto">
                        <div className="text-xs font-extrabold text-slate-900 mb-2">Referencing Code &amp; Step Lookup Table</div>
                        <table className="w-full text-left text-xs">
                            <thead>
                                <tr className="border-b border-slate-200 text-slate-500">
                                    <th className="py-1 pr-3">Code Line</th>
                                    <th className="py-1">Visual Action</th>
                                </tr>
                            </thead>
                            <tbody className="font-mono text-[11px]">
                                <tr className="border-b border-slate-100"><td className="py-1 pr-3 text-blue-700">for (int i = 0; i &lt; n; i++)</td><td className="py-1 font-sans">Walk boxes left-to-right</td></tr>
                                <tr className="border-b border-slate-100"><td className="py-1 pr-3 text-blue-700">if (arr[i] == target)</td><td className="py-1 font-sans">Shine flashlight inside box i</td></tr>
                                <tr className="border-b border-slate-100"><td className="py-1 pr-3 text-emerald-700">return i;</td><td className="py-1 font-sans">Stop early &amp; hand back matching index</td></tr>
                                <tr><td className="py-1 pr-3 text-rose-700">return -1;</td><td className="py-1 font-sans">Searched everywhere, not found</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Linear Search"
                        badge={curStep.tag}
                        snippets={section1Snippets}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                        activeTag={curStep.tag}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(2)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Best vs. Worst Case Lab</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 2: BEST CASE VS WORST CASE LAB
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(2) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 2 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Best Case vs. Worst Case Lab: O(1) Best, O(N) Worst</h3>
                        </div>
                        <JargonTip term="Best / Worst Case" meaning="Best Case = found at index 0 in 1 step O(1); Worst Case = at the end or missing, taking all N steps O(N)." />
                    </div>

                    <div className="flex flex-wrap gap-2 p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                        {[
                            { id: 'best', label: 'Best Case: Target at Index 0 (O(1))' },
                            { id: 'avg', label: 'Average Case: Middle (O(N/2))' },
                            { id: 'worst', label: 'Worst Case: Missing / End (O(N))' }
                        ].map(c => (
                            <button key={c.id} type="button" onClick={() => setCaseMode(c.id)} className={`px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                                caseMode === c.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                            }`}>
                                {c.label}
                            </button>
                        ))}
                    </div>

                    <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                        <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
                            {caseArr.map((v, i) => {
                                const checked = i < caseChecks;
                                const hit = v === caseTarget;
                                return (
                                    <div key={i} className={`p-2 rounded-xl border text-center font-mono text-xs font-bold ${
                                        hit ? 'bg-emerald-500 text-white border-emerald-600' : checked ? 'bg-amber-100 border-amber-300 text-amber-900' : 'bg-white border-slate-200 text-slate-400'
                                    }`}>
                                        <div>{v}</div>
                                        <div className="text-[8px]">[{i}]</div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className="space-y-1">
                            <div className="flex justify-between text-xs font-mono font-bold">
                                <span>Target: {caseTarget}</span>
                                <span>{caseChecks} / 10 Comparisons</span>
                            </div>
                            <div className="w-full h-3 bg-white border border-slate-200 rounded-full overflow-hidden">
                                <div className={`h-full transition-all duration-300 ${caseMode === 'best' ? 'bg-emerald-500' : caseMode === 'avg' ? 'bg-amber-500' : 'bg-rose-500'}`} style={{ width: `${caseChecks * 10}%` }} />
                            </div>
                        </div>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Complexity Breakdown"
                        badge={caseMode === 'best' ? 'O(1)' : 'O(N)'}
                        snippets={section2Snippets}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(3)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Variants &amp; Why It Still Matters</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 3: VARIANTS & WHY IT STILL MATTERS
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(3) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 3 of 3</span>
                        <h3 className="text-base font-extrabold text-slate-900">Linear Search Superpowers &amp; Variants</h3>
                    </div>

                    <div className="inline-flex flex-wrap rounded-xl bg-slate-100 p-1 gap-1">
                        {[
                            { id: 'duplicates', label: 'Tab A: Find All Occurrences (Ctrl+F)' },
                            { id: 'unsorted', label: 'Tab B: Why Unsorted Lists Need Linear Search' }
                        ].map(t => (
                            <button key={t.id} type="button" onClick={() => setVarTab(t.id)} className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                                varTab === t.id ? 'bg-slate-900 text-white' : 'text-slate-600'
                            }`}>
                                {t.label}
                            </button>
                        ))}
                    </div>

                    {varTab === 'duplicates' ? (
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-bold text-slate-800">Find every &quot;7&quot; in [7, 3, 7, 9, 2, 7, 5]</span>
                                <button type="button" onClick={runDupScan} className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                                    Scan All Boxes
                                </button>
                            </div>
                            <div className="grid grid-cols-7 gap-2">
                                {dupArr.map((v, i) => {
                                    const matched = dupMatches.includes(i);
                                    const active = dupScanIdx === i;
                                    return (
                                        <div key={i} className={`p-2.5 rounded-xl border-2 text-center font-mono text-xs font-extrabold ${
                                            matched ? 'bg-emerald-500 text-white border-emerald-600' : active ? 'bg-amber-400 border-amber-500' : 'bg-white border-slate-200'
                                        }`}>
                                            {v}
                                            <div className="text-[9px] opacity-75">[{i}]</div>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="text-xs font-mono font-bold text-emerald-800">
                                Collected Matches: [{dupMatches.join(', ')}]
                            </div>
                        </div>
                    ) : (
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 rounded-2xl border border-rose-200 bg-rose-50/50 space-y-2 text-xs">
                                <div className="font-extrabold text-rose-900 flex items-center gap-1.5">
                                    <AlertTriangle size={14} className="text-rose-600" />
                                    Binary Search on Unsorted [50, 12, 99, 4, 31]
                                </div>
                                <p className="text-rose-800">Looking for <strong>4</strong>: Middle is 99. Since 4 &lt; 99, Binary Search goes LEFT to [50, 12] — and completely misses 4 on the right!</p>
                            </div>
                            <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/50 space-y-2 text-xs">
                                <div className="font-extrabold text-emerald-900 flex items-center gap-1.5">
                                    <CheckCircle2 size={14} className="text-emerald-600" />
                                    Linear Search on Unsorted [50, 12, 99, 4, 31]
                                </div>
                                <p className="text-emerald-800">Checks 50 → 12 → 99 → <strong>4 (Found at index 3!)</strong>. Works reliably on ANY order without sorting first.</p>
                            </div>
                        </div>
                    )}

                    <ReferenceCodeCard
                        title={`Reference Code: ${varTab === 'duplicates' ? 'Find All Occurrences' : 'Unsorted Safe Search'}`}
                        badge={varTab}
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
