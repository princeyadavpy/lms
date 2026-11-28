import React, { useState, useEffect, useMemo } from 'react';
import {
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Gauge,
    GitBranch,
    HelpCircle,
    Layers,
    Merge,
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
    { id: 1, title: 'Two-Finger Merge Machine', subtitle: 'Zip Two Sorted Lines in O(N)', icon: Merge, badge: '1 of 3' },
    { id: 2, title: 'Divide & Conquer Tree', subtitle: 'Split to Singles, Merge to Sorted!', icon: GitBranch, badge: '2 of 3' },
    { id: 3, title: 'Guaranteed O(N log N) & Stability', subtitle: 'Memory Trade-off & <= Stability', icon: Gauge, badge: '3 of 3' }
];

const LEFT_LIST = [12, 27, 43, 82];
const RIGHT_LIST = [3, 9, 38, 90];

function buildTwoFingerTrace(L, R) {
    const steps = [];
    const temp = [];
    let i = 0;
    let j = 0;

    while (i < L.length && j < R.length) {
        if (L[i] <= R[j]) {
            temp.push(L[i]);
            steps.push({
                i: i + 1,
                j,
                temp: [...temp],
                tailSide: null,
                tag: 'COMPARE_LEFT',
                note: `${L[i]} <= ${R[j]}: Left card ${L[i]} is smaller! Copy ${L[i]} into temp[${temp.length - 1}] and advance i++.`
            });
            i += 1;
        } else {
            temp.push(R[j]);
            steps.push({
                i,
                j: j + 1,
                temp: [...temp],
                tailSide: null,
                tag: 'COMPARE_RIGHT',
                note: `${L[i]} > ${R[j]}: Right card ${R[j]} is smaller! Copy ${R[j]} into temp[${temp.length - 1}] and advance j++.`
            });
            j += 1;
        }
    }

    while (i < L.length) {
        temp.push(L[i]);
        steps.push({
            i: i + 1,
            j,
            temp: [...temp],
            tailSide: 'left',
            tag: 'TAIL',
            note: `Right list empty! Copy leftover Left tail ${L[i]} directly without comparing.`
        });
        i += 1;
    }

    while (j < R.length) {
        temp.push(R[j]);
        steps.push({
            i,
            j: j + 1,
            temp: [...temp],
            tailSide: 'right',
            tag: 'TAIL',
            note: `Left list empty! Copy leftover Right tail ${R[j]} directly without comparing.`
        });
        j += 1;
    }

    return steps;
}

function buildMergeSortTrace(initialArr) {
    const arr = [...initialArr];
    const steps = [];
    let comps = 0;
    let writes = 0;

    function sort(low, high, depth) {
        if (low >= high) {
            steps.push({
                arr: [...arr],
                phase: 'BASE',
                depth,
                leftRange: [low, high],
                rightRange: null,
                comps,
                writes,
                tag: 'BASE',
                note: `Base Case (size == 1) at [${low}]: ${arr[low]} is already sorted! (0 comparisons)`
            });
            return;
        }
        const mid = low + Math.floor((high - low) / 2);
        steps.push({
            arr: [...arr],
            phase: 'DIVIDE',
            depth,
            leftRange: [low, mid],
            rightRange: [mid + 1, high],
            comps,
            writes,
            tag: 'DIVIDE',
            note: `Divide [${low}..${high}] at mid=${mid} into Left [${low}..${mid}] & Right [${mid + 1}..${high}].`
        });

        sort(low, mid, depth + 1);
        sort(mid + 1, high, depth + 1);

        const L = arr.slice(low, mid + 1);
        const R = arr.slice(mid + 1, high + 1);
        let i = 0;
        let j = 0;
        let k = low;
        while (i < L.length && j < R.length) {
            comps += 1;
            writes += 1;
            if (L[i] <= R[j]) arr[k++] = L[i++];
            else arr[k++] = R[j++];
        }
        while (i < L.length) { writes += 1; arr[k++] = L[i++]; }
        while (j < R.length) { writes += 1; arr[k++] = R[j++]; }

        steps.push({
            arr: [...arr],
            phase: 'MERGE',
            depth,
            leftRange: [low, mid],
            rightRange: [mid + 1, high],
            comps,
            writes,
            tag: 'MERGE',
            note: `Merged [${low}..${mid}] + [${mid + 1}..${high}] -> [${arr.slice(low, high + 1).join(', ')}]!`
        });
    }

    sort(0, arr.length - 1, 0);
    steps.push({
        arr: [...arr],
        phase: 'DONE',
        depth: 0,
        leftRange: [0, arr.length - 1],
        rightRange: null,
        comps,
        writes,
        tag: 'DONE',
        note: `Merge Sort Complete! Guaranteed O(N log N) (${comps} comparisons, ${writes} aux writes).`
    });
    return steps;
}

const QUIZ_QUESTIONS = [
    {
        id: 'q1',
        question: 'What is the Base Case where Merge Sort stops splitting an array?',
        options: [
            'When the subarray has size 1 (low >= high)',
            'When the array is reverse sorted',
            'When pivot == mid',
            'After 2 comparisons'
        ],
        correctIndex: 0,
        explanation: 'A 1-element array is automatically sorted! Once low >= high, Merge Sort stops dividing and begins merging.'
    },
    {
        id: 'q2',
        question: 'Why does Merge Sort require O(N) extra Auxiliary Space?',
        options: [
            'For the recursion stack only',
            'Because merge() uses a temporary array temp[] to zip two sorted halves together cleanly',
            'Because it duplicates the array 10 times',
            'It actually uses O(1) space'
        ],
        correctIndex: 1,
        explanation: 'Standard array Merge Sort allocates a temporary buffer of size N during merging (O(N) auxiliary space).'
    },
    {
        id: 'q3',
        question: 'Which comparison inside merge() guarantees Merge Sort is STABLE (25a stays before 25b)?',
        options: [
            'L[i] < R[j]',
            'L[i] <= R[j] (picks from Left half on ties!)',
            'L[i] > R[j]',
            'L[i] != R[j]'
        ],
        correctIndex: 1,
        explanation: 'Using <= means when L[i] == R[j], we always pick from the Left subarray first, preserving original order!'
    }
];

export default function MergeSortVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [showAllSections, setShowAllSections] = useState(false);
    const [codeLang, setCodeLang] = useState('cpp');

    // ── SECTION 1: TWO-FINGER MERGE MACHINE ──────────────────────────────
    const [mergeStepIdx, setMergeStepIdx] = useState(0);
    const [autoMerge, setAutoMerge] = useState(false);
    const mergeTrace = useMemo(() => buildTwoFingerTrace(LEFT_LIST, RIGHT_LIST), []);
    const curMerge = mergeTrace[Math.min(mergeStepIdx, mergeTrace.length - 1)] || mergeTrace[0];

    useEffect(() => {
        if (!autoMerge) return;
        const t = setInterval(() => {
            setMergeStepIdx(p => {
                if (p >= mergeTrace.length - 1) {
                    setAutoMerge(false);
                    return p;
                }
                return p + 1;
            });
        }, 800);
        return () => clearInterval(t);
    }, [autoMerge, mergeTrace.length]);

    // ── SECTION 2: FULL DIVIDE & CONQUER TREE PLAYGROUND ─────────────────
    const [arr2, setArr2] = useState([38, 27, 43, 3, 9, 82, 10, 19]);
    const [stepIdx2, setStepIdx2] = useState(0);
    const [autoPlay2, setAutoPlay2] = useState(false);
    const [speed2, setSpeed2] = useState(1);

    const trace2 = useMemo(() => buildMergeSortTrace(arr2), [arr2]);
    const curStep2 = trace2[Math.min(stepIdx2, trace2.length - 1)] || trace2[0];

    useEffect(() => {
        if (!autoPlay2) return;
        const ms = speed2 === 4 ? 220 : speed2 === 2 ? 450 : 850;
        const t = setInterval(() => {
            setStepIdx2(p => {
                if (p >= trace2.length - 1) {
                    setAutoPlay2(false);
                    return p;
                }
                return p + 1;
            });
        }, ms);
        return () => clearInterval(t);
    }, [autoPlay2, speed2, trace2.length]);

    const shuffleArr2 = () => {
        setAutoPlay2(false);
        const copy = [...arr2];
        for (let i = copy.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [copy[i], copy[j]] = [copy[j], copy[i]];
        }
        setArr2(copy);
        setStepIdx2(0);
    };

    // ── SECTION 3: STABILITY & CASES ─────────────────────────────────────
    const [stableMerged, setStableMerged] = useState(false);

    const section1Snippets = {
        cpp: `while (i < n1 && j < n2) {\n    if (L[i] <= R[j]) temp[k++] = L[i++];  // [COMPARE_LEFT] Left smaller/tie\n    else temp[k++] = R[j++];               // [COMPARE_RIGHT] Right smaller\n}\nwhile (i < n1) temp[k++] = L[i++];         // [TAIL] Copy leftover tail`,
        python: `while i < len(L) and j < len(R):\n    if L[i] <= R[j]: temp.append(L[i]); i += 1  # [COMPARE_LEFT]\n    else: temp.append(R[j]); j += 1             # [COMPARE_RIGHT]\ntemp.extend(L[i:] or R[j:])                     # [TAIL] Copy leftover tail`,
        js: `while (i < L.length && j < R.length) {\n    if (L[i] <= R[j]) temp.push(L[i++]);   // [COMPARE_LEFT]\n    else temp.push(R[j++]);                // [COMPARE_RIGHT]\n}\nwhile (i < L.length) temp.push(L[i++]);    // [TAIL] Copy leftover tail`
    };

    const section2Snippets = {
        cpp: `void mergeSort(int arr[], int low, int high) {\n    if (low >= high) return;               // [BASE] Size 1 is sorted!\n    int mid = low + (high - low) / 2;      // [DIVIDE] Split in half\n    mergeSort(arr, low, mid);\n    mergeSort(arr, mid + 1, high);\n    merge(arr, low, mid, high);            // [MERGE] Zip sorted halves!\n}`,
        python: `def merge_sort(arr, low, high):\n    if low >= high: return                 # [BASE] Size 1 is sorted!\n    mid = low + (high - low) // 2          # [DIVIDE] Split in half\n    merge_sort(arr, low, mid)\n    merge_sort(arr, mid + 1, high)\n    merge(arr, low, mid, high)             # [MERGE] Zip sorted halves!`,
        js: `function mergeSort(arr, low, high) {\n    if (low >= high) return;               // [BASE] Size 1 is sorted!\n    const mid = low + Math.floor((high - low) / 2); // [DIVIDE]\n    mergeSort(arr, low, mid);\n    mergeSort(arr, mid + 1, high);\n    merge(arr, low, mid, high);            // [MERGE] Zip sorted halves!\n}`
    };

    const section3Snippets = {
        cpp: `// Guaranteed O(N log N) in Best, Average, AND Worst Case!\n// Auxiliary Space: O(N) for temp[]\n// Stable because of <= : if (L[i] <= R[j]) temp[k++] = L[i++];`,
        python: `# Guaranteed O(N log N) in Best, Average, AND Worst Case!\n# Auxiliary Space: O(N) for temp[]\n# Stable because of <= : if L[i] <= R[j]`,
        js: `// Guaranteed O(N log N) in Best, Average, AND Worst Case!\n// Auxiliary Space: O(N) for temp[]\n// Stable because of <= : if (L[i] <= R[j])`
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
                            Module 6.4 Interactive Visualizations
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
                SECTION 1: TWO-FINGER MERGE MACHINE
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(1) && (
                <section className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 1 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">The Two-Finger Merge Machine: Master merge() First</h3>
                        </div>
                        <JargonTip term="Two-Pointer Merge" meaning="Walk two fingers i and j along two already-sorted lists, always picking the smaller front item." />
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="text-xs font-mono font-bold text-slate-700">
                            Left Finger i = {curMerge.i} | Right Finger j = {curMerge.j} | Output k = {curMerge.temp.length}
                        </div>
                        <div className="flex items-center gap-1.5">
                            <button type="button" onClick={() => { setAutoMerge(false); setMergeStepIdx(s => Math.max(0, s - 1)); }} className="p-2 rounded-xl bg-white border border-slate-200 cursor-pointer"><SkipBack size={13} /></button>
                            <button type="button" onClick={() => { setAutoMerge(false); setMergeStepIdx(s => Math.min(mergeTrace.length - 1, s + 1)); }} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white cursor-pointer">
                                <SkipForward size={13} />
                                <span>Step Merge</span>
                            </button>
                            <button type="button" onClick={() => setAutoMerge(v => !v)} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white cursor-pointer">
                                {autoMerge ? <Pause size={13} /> : <Play size={13} />}
                                <span>{autoMerge ? 'Pause' : 'Auto'}</span>
                            </button>
                            <button type="button" onClick={() => { setAutoMerge(false); setMergeStepIdx(0); }} className="p-2 rounded-xl bg-white border border-slate-200 cursor-pointer"><RotateCcw size={14} /></button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-2xl border border-blue-200 bg-blue-50/40 space-y-2">
                            <div className="text-xs font-extrabold text-blue-900">Left Sorted Array (Finger i)</div>
                            <div className="grid grid-cols-4 gap-2">
                                {LEFT_LIST.map((v, idx) => (
                                    <div key={idx} className={`p-2.5 rounded-xl border-2 text-center font-mono text-sm font-extrabold ${
                                        idx < curMerge.i ? 'bg-slate-100 border-slate-200 text-slate-400 opacity-50' : idx === curMerge.i ? 'bg-blue-600 text-white border-blue-700 scale-105' : 'bg-white border-blue-300'
                                    }`}>
                                        {v}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="p-4 rounded-2xl border border-purple-200 bg-purple-50/40 space-y-2">
                            <div className="text-xs font-extrabold text-purple-900">Right Sorted Array (Finger j)</div>
                            <div className="grid grid-cols-4 gap-2">
                                {RIGHT_LIST.map((v, idx) => (
                                    <div key={idx} className={`p-2.5 rounded-xl border-2 text-center font-mono text-sm font-extrabold ${
                                        idx < curMerge.j ? 'bg-slate-100 border-slate-200 text-slate-400 opacity-50' : idx === curMerge.j ? 'bg-purple-600 text-white border-purple-700 scale-105' : 'bg-white border-purple-300'
                                    }`}>
                                        {v}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/40 space-y-2">
                        <div className="text-xs font-extrabold text-emerald-900">temp[] Output Basket (Sorted!)</div>
                        <div className="flex flex-wrap gap-2 min-h-[42px]">
                            {curMerge.temp.map((v, idx) => (
                                <div key={idx} className="px-3.5 py-2 rounded-xl bg-emerald-600 text-white font-mono text-sm font-extrabold">{v}</div>
                            ))}
                        </div>
                    </div>

                    <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs font-semibold text-blue-950 flex items-start gap-2">
                        <Sparkles size={15} className="shrink-0 mt-0.5 text-blue-600" />
                        <span>{curMerge.note}</span>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Two-Finger merge()"
                        badge={curMerge.tag}
                        snippets={section1Snippets}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                        activeTag={curMerge.tag}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(2)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Full Divide &amp; Conquer Tree</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 2: FULL DIVIDE & CONQUER TREE PLAYGROUND
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(2) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 2 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Full Divide &amp; Conquer Playground: Split &amp; Merge</h3>
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                            <JargonTip term="Divide & Conquer" meaning="Split array in half recursively until size 1, then merge sorted halves back up." />
                            <JargonTip term="Base Case low >= high" meaning="A 1-element subarray is already sorted — stop splitting!" />
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap gap-3 text-xs font-mono font-bold">
                            <span>Phase: <strong className="text-blue-700">{curStep2.phase}</strong></span>
                            <span>Depth: <strong className="text-purple-700">{curStep2.depth} / 3</strong></span>
                            <span>Comps: <strong className="text-slate-900">{curStep2.comps}</strong></span>
                            <span>Aux Writes: <strong className="text-emerald-700">{curStep2.writes}</strong></span>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                            <button type="button" onClick={shuffleArr2} className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-bold bg-white border border-slate-200 cursor-pointer">
                                <Shuffle size={12} />
                                <span>Shuffle</span>
                            </button>
                            <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5">
                                {[1, 2, 4].map(sp => (
                                    <button key={sp} type="button" onClick={() => setSpeed2(sp)} className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${speed2 === sp ? 'bg-blue-600 text-white' : 'text-slate-600'}`}>
                                        {sp}x
                                    </button>
                                ))}
                            </div>
                            <button type="button" onClick={() => { setAutoPlay2(false); setStepIdx2(s => Math.max(0, s - 1)); }} className="p-2 rounded-xl bg-white border border-slate-200 cursor-pointer"><SkipBack size={13} /></button>
                            <button type="button" onClick={() => { setAutoPlay2(false); setStepIdx2(s => Math.min(trace2.length - 1, s + 1)); }} className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white cursor-pointer">
                                <SkipForward size={13} />
                                <span>Step</span>
                            </button>
                            <button type="button" onClick={() => { setAutoPlay2(v => !v); onLog?.('MergeSort auto-play toggled.'); }} className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white cursor-pointer">
                                {autoPlay2 ? <Pause size={13} /> : <Play size={13} />}
                                <span>{autoPlay2 ? 'Pause' : 'Auto'}</span>
                            </button>
                            <button type="button" onClick={() => { setAutoPlay2(false); setStepIdx2(0); }} className="p-2 rounded-xl bg-white border border-slate-200 cursor-pointer"><RotateCcw size={14} /></button>
                        </div>
                    </div>

                    <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 grid grid-cols-4 sm:grid-cols-8 gap-2">
                        {curStep2.arr.map((v, idx) => {
                            const inLeft = curStep2.leftRange && idx >= curStep2.leftRange[0] && idx <= curStep2.leftRange[1];
                            const inRight = curStep2.rightRange && idx >= curStep2.rightRange[0] && idx <= curStep2.rightRange[1];
                            return (
                                <div key={idx} className={`p-3 rounded-2xl border-2 text-center font-mono transition-all ${
                                    curStep2.phase === 'DONE'
                                        ? 'bg-emerald-500 text-white border-emerald-600'
                                        : curStep2.phase === 'BASE' && inLeft
                                        ? 'bg-emerald-100 border-emerald-500 text-emerald-950'
                                        : inLeft
                                        ? 'bg-blue-600 text-white border-blue-700'
                                        : inRight
                                        ? 'bg-purple-600 text-white border-purple-700'
                                        : 'bg-white border-slate-200 text-slate-400 opacity-50'
                                }`}>
                                    <div className="text-[8px] font-bold min-h-[12px]">
                                        {curStep2.phase === 'BASE' && inLeft ? 'BASE' : inLeft ? 'L' : inRight ? 'R' : ''}
                                    </div>
                                    <div className="text-base font-extrabold">{v}</div>
                                    <div className="text-[9px] opacity-75">[{idx}]</div>
                                </div>
                            );
                        })}
                    </div>

                    <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs font-semibold text-blue-950 flex items-start gap-2">
                        <Sparkles size={15} className="shrink-0 mt-0.5 text-blue-600" />
                        <span>{curStep2.note}</span>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: mergeSort(low, high)"
                        badge={curStep2.tag}
                        snippets={section2Snippets}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                        activeTag={curStep2.tag}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(3)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Guaranteed O(N log N) &amp; Stability</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 3: GUARANTEED O(N LOG N) & STABILITY LAB
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(3) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 3 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Guaranteed O(N log N), O(N) Auxiliary Space &amp; Stability</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="Auxiliary Space O(N)" meaning="Extra temporary temp[] array needed during merge()." />
                            <JargonTip term="Stable Sort <=" meaning="Ties pick from Left half first (L[i] <= R[j]), keeping 25a ahead of 25b." />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2.5 text-xs">
                            <div className="font-extrabold text-slate-900">Lab A: Best = Average = Worst Case</div>
                            <div className="p-2.5 rounded-xl bg-emerald-50 border border-emerald-200">
                                <strong>Best / Average / Worst Time: O(N log N)</strong> — Always splits cleanly in half (log₂ N levels × O(N) merge per level). Never degrades to O(N²)!
                            </div>
                            <div className="p-2.5 rounded-xl bg-amber-50 border border-amber-200">
                                <strong>Trade-off: O(N) Auxiliary Space</strong> — Needs a temporary <code>temp[]</code> array to zip halves together.
                            </div>
                        </div>

                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-extrabold text-slate-900">Lab B: Stability Proof (25a &lt;= 25b)</span>
                                <button type="button" onClick={() => setStableMerged(v => !v)} className="px-3 py-1 rounded-xl text-xs font-bold bg-blue-600 text-white cursor-pointer">
                                    {stableMerged ? 'Reset' : 'Merge Halves'}
                                </button>
                            </div>
                            {!stableMerged ? (
                                <div className="grid grid-cols-2 gap-2 font-mono text-xs font-bold">
                                    <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-center">L: [10, <span className="text-blue-700">25a</span>, 40]</div>
                                    <div className="p-2.5 rounded-xl bg-purple-50 border border-purple-200 text-center">R: [15, <span className="text-purple-700">25b</span>, 50]</div>
                                </div>
                            ) : (
                                <div className="flex flex-wrap gap-1.5 font-mono text-xs font-extrabold">
                                    {['10', '15', '25a', '25b', '40', '50'].map(v => (
                                        <span key={v} className={`px-2.5 py-1.5 rounded-lg border ${
                                            v === '25a' ? 'bg-blue-600 text-white border-blue-700' : v === '25b' ? 'bg-purple-600 text-white border-purple-700' : 'bg-white border-slate-200'
                                        }`}>{v}</span>
                                    ))}
                                </div>
                            )}
                            <p className="text-[11px] text-slate-600">Using <code>L[i] &lt;= R[j]</code> ensures <strong>25a</strong> from Left is always picked before <strong>25b</strong> from Right!</p>
                        </div>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Complexity & Stability"
                        badge="O(N log N) Stable"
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
