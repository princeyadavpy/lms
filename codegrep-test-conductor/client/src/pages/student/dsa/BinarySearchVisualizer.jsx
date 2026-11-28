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
    Rocket,
    RotateCcw,
    Search,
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
    { id: 1, title: 'The Guessing Game', subtitle: 'Chop Array in Half (low, mid, high)', icon: Search, badge: '1 of 3' },
    { id: 2, title: 'Linear vs. Binary Race', subtitle: '1,000,000 Items in 20 Guesses!', icon: Rocket, badge: '2 of 3' },
    { id: 3, title: 'Sorted Rule & Overflow Trap', subtitle: 'Unsorted Bug & Safe Mid Formula', icon: AlertTriangle, badge: '3 of 3' }
];

const SORTED_ARRAY = [4, 11, 18, 25, 33, 42, 56, 68, 74, 89, 95];

function buildBinaryTrace(arr, target) {
    const steps = [];
    let low = 0;
    let high = arr.length - 1;
    let stepNum = 0;

    while (low <= high) {
        stepNum += 1;
        const mid = low + Math.floor((high - low) / 2);
        const midVal = arr[mid];

        if (midVal === target) {
            steps.push({
                low,
                high,
                mid,
                stepNum,
                found: true,
                done: true,
                result: mid,
                tag: 'FOUND',
                note: `Jackpot! Found ${target} at index ${mid} in just ${stepNum} step${stepNum === 1 ? '' : 's'}!`
            });
            return steps;
        } else if (midVal < target) {
            steps.push({
                low,
                high,
                mid,
                stepNum,
                found: false,
                done: false,
                result: null,
                tag: 'LEFT',
                note: `${midVal} is too small! Throw away everything on the left -> move low = mid + 1 (${mid + 1}).`
            });
            low = mid + 1;
        } else {
            steps.push({
                low,
                high,
                mid,
                stepNum,
                found: false,
                done: false,
                result: null,
                tag: 'RIGHT',
                note: `${midVal} is too big! Throw away everything on the right -> move high = mid - 1 (${mid - 1}).`
            });
            high = mid - 1;
        }
    }

    steps.push({
        low,
        high,
        mid: null,
        stepNum,
        found: false,
        done: true,
        result: -1,
        tag: 'NOT_FOUND',
        note: `Search window closed (low ${low} > high ${high}) — ${target} is not in the array -> return -1.`
    });
    return steps;
}

const QUIZ_QUESTIONS = [
    {
        id: 'q1',
        question: 'What MUST be true about an array before you can run Binary Search on it?',
        options: [
            'It must have an even length',
            'It must be sorted in order',
            'All numbers must be positive',
            'It must be stored in a Linked List'
        ],
        correctIndex: 1,
        explanation: 'Binary Search relies on sorted order so comparing arr[mid] tells you which half can be safely thrown away.'
    },
    {
        id: 'q2',
        question: 'In the worst case, about how many guesses does Binary Search need for 1,000,000 sorted items?',
        options: ['500,000 guesses', '1,000 guesses', 'At most 20 guesses', '1,000,000 guesses'],
        correctIndex: 2,
        explanation: '2^20 = 1,048,576! Cutting 1,000,000 items in half 20 times narrows it down to 1 item.'
    },
    {
        id: 'q3',
        question: 'Why do programmers write mid = low + (high - low) / 2 instead of (low + high) / 2?',
        options: [
            'It prevents integer overflow when low + high exceeds INT_MAX',
            'It makes the array sorted',
            'It runs in O(1) space',
            'Division is faster than addition'
        ],
        correctIndex: 0,
        explanation: 'If low and high are both huge (near 2 billion), low + high overflows 32-bit int! Subtracting first keeps the math safe.'
    }
];

export default function BinarySearchVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [showAllSections, setShowAllSections] = useState(false);
    const [codeLang, setCodeLang] = useState('cpp');

    // ── SECTION 1: DICTIONARY / NUMBER GUESSING GAME ─────────────────────
    const [targetInput, setTargetInput] = useState('74');
    const [stepIdx, setStepIdx] = useState(0);
    const [autoPlay, setAutoPlay] = useState(false);
    const [speed, setSpeed] = useState(1);

    const targetNum = Number(targetInput);
    const trace1 = useMemo(
        () => buildBinaryTrace(SORTED_ARRAY, Number.isNaN(targetNum) ? 74 : targetNum),
        [targetNum]
    );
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
        }, Math.round(900 / speed));
        return () => clearInterval(t);
    }, [autoPlay, speed, trace1.length]);

    // ── SECTION 2: LINEAR VS BINARY SPEED RACE ───────────────────────────
    const [raceN, setRaceN] = useState(1024);
    const [raceRunning, setRaceRunning] = useState(false);
    const [linearDone, setLinearDone] = useState(0);
    const [binaryDone, setBinaryDone] = useState(0);
    const binaryMax = Math.ceil(Math.log2(raceN));

    useEffect(() => {
        if (!raceRunning) return;
        const linStep = Math.max(1, Math.ceil(raceN / 25));
        const t = setInterval(() => {
            setLinearDone(l => {
                const nextL = Math.min(raceN, l + linStep);
                if (nextL >= raceN) setRaceRunning(false);
                return nextL;
            });
            setBinaryDone(b => Math.min(binaryMax, b + 1));
        }, 120);
        return () => clearInterval(t);
    }, [raceRunning, raceN, binaryMax]);

    const halvingLadder = useMemo(() => {
        const list = [];
        let cur = raceN;
        while (cur > 1) {
            list.push(cur);
            cur = Math.floor(cur / 2);
        }
        list.push(1);
        return list;
    }, [raceN]);

    // ── SECTION 3: SORTED PREREQUISITE & OVERFLOW ────────────────────────
    const [isSortedSec3, setIsSortedSec3] = useState(false);
    const [implStyle, setImplStyle] = useState('iterative'); // 'iterative' | 'recursive'
    const sec3Arr = isSortedSec3 ? [4, 12, 25, 56, 74, 89] : [89, 12, 56, 4, 74, 25];

    const section1Snippets = {
        cpp: `int binarySearch(int arr[], int n, int target) {\n    int low = 0, high = n - 1;\n    while (low <= high) {\n        int mid = low + (high - low) / 2;   // [MID] Pick middle box\n        if (arr[mid] == target) return mid;  // [FOUND] Jackpot!\n        else if (arr[mid] < target) low = mid + 1;  // [LEFT] Discard left half\n        else high = mid - 1;                 // [RIGHT] Discard right half\n    }\n    return -1;                               // [NOT_FOUND] Window empty\n}`,
        python: `def binary_search(arr, target):\n    low, high = 0, len(arr) - 1\n    while low <= high:\n        mid = low + (high - low) // 2       # [MID] Pick middle box\n        if arr[mid] == target: return mid    # [FOUND] Jackpot!\n        elif arr[mid] < target: low = mid + 1 # [LEFT] Discard left half\n        else: high = mid - 1                 # [RIGHT] Discard right half\n    return -1                                # [NOT_FOUND] Window empty`,
        js: `function binarySearch(arr, target) {\n    let low = 0, high = arr.length - 1;\n    while (low <= high) {\n        const mid = low + Math.floor((high - low) / 2); // [MID]\n        if (arr[mid] === target) return mid;            // [FOUND]\n        else if (arr[mid] < target) low = mid + 1;      // [LEFT]\n        else high = mid - 1;                            // [RIGHT]\n    }\n    return -1;                                          // [NOT_FOUND]\n}`
    };

    const section2Snippets = {
        cpp: `// At N = ${raceN.toLocaleString()}:\n// Linear Search (Worst Case): ${raceN.toLocaleString()} steps -> O(N)\n// Binary Search (Worst Case): ${binaryMax} steps -> O(log N)`,
        python: `# At N = ${raceN.toLocaleString()}:\n# Linear Search (Worst Case): ${raceN.toLocaleString()} steps -> O(N)\n# Binary Search (Worst Case): ${binaryMax} steps -> O(log N)`,
        js: `// At N = ${raceN.toLocaleString()}:\n// Linear Search (Worst Case): ${raceN.toLocaleString()} steps -> O(N)\n// Binary Search (Worst Case): ${binaryMax} steps -> O(log N)`
    };

    const section3Snippets = implStyle === 'recursive'
        ? {
            cpp: `// Recursive Binary Search: O(log N) Call Stack Space\nint bSearch(int arr[], int low, int high, int target) {\n    if (low > high) return -1;\n    int mid = low + (high - low) / 2; // Overflow-safe!\n    if (arr[mid] == target) return mid;\n    return arr[mid] < target ? bSearch(arr, mid + 1, high, target) : bSearch(arr, low, mid - 1, target);\n}`,
            python: `# Recursive Binary Search: O(log N) Call Stack Space\ndef b_search(arr, low, high, target):\n    if low > high: return -1\n    mid = low + (high - low) // 2\n    if arr[mid] == target: return mid\n    return b_search(arr, mid + 1, high, target) if arr[mid] < target else b_search(arr, low, mid - 1, target)`,
            js: `// Recursive Binary Search: O(log N) Call Stack Space\nfunction bSearch(arr, low, high, target) {\n    if (low > high) return -1;\n    const mid = low + Math.floor((high - low) / 2);\n    if (arr[mid] === target) return mid;\n    return arr[mid] < target ? bSearch(arr, mid + 1, high, target) : bSearch(arr, low, mid - 1, target);\n}`
        }
        : {
            cpp: `// Iterative While-Loop: O(1) Extra Space!\nint mid = low + (high - low) / 2; // Safe against INT_MAX overflow!`,
            python: `# Iterative While-Loop: O(1) Extra Space!\nmid = low + (high - low) // 2`,
            js: `// Iterative While-Loop: O(1) Extra Space!\nconst mid = low + Math.floor((high - low) / 2);`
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
                            Module 5.2 Interactive Visualizations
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
                SECTION 1: DICTIONARY / NUMBER GUESSING GAME
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(1) && (
                <section className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 1 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">The Guessing Game: Chopping the Array With low, mid, high</h3>
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                            <JargonTip term="Divide and Conquer" meaning="Cutting a problem in half repeatedly until only the answer remains." />
                            <JargonTip term="Search Window [low..high]" meaning="The active slice of the array where the target could still be hiding." />
                            <JargonTip term="O(log N)" meaning="Logarithmic time: doubling the array size only adds 1 extra guess!" />
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                                {[
                                    { val: '74', label: 'Find 74 (Right)' },
                                    { val: '11', label: 'Find 11 (Left)' },
                                    { val: '42', label: 'Find 42 (1st Mid)' },
                                    { val: '50', label: 'Find 50 (Missing)' }
                                ].map(p => (
                                    <button key={p.val} type="button" onClick={() => { setAutoPlay(false); setTargetInput(p.val); setStepIdx(0); }} className={`px-2.5 py-1 rounded-lg text-xs font-bold border cursor-pointer ${
                                        targetInput === p.val ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'
                                    }`}>
                                        {p.label}
                                    </button>
                                ))}
                            </div>

                            <div className="flex items-center gap-1.5">
                                <label className="text-xs font-bold text-slate-700">Target:</label>
                                <input
                                    type="number"
                                    value={targetInput}
                                    onChange={e => { setAutoPlay(false); setTargetInput(e.target.value); setStepIdx(0); }}
                                    className="w-16 px-2 py-1 rounded-lg border border-slate-300 bg-white font-mono text-xs font-bold"
                                />
                                <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5 ml-1">
                                    {[0.5, 1, 2].map(sp => (
                                        <button key={sp} type="button" onClick={() => setSpeed(sp)} className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${speed === sp ? 'bg-blue-600 text-white' : 'text-slate-600'}`}>
                                            {sp}x
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="flex items-center justify-between gap-2">
                            <div className="text-xs font-mono font-bold text-slate-700">
                                {curStep.mid !== null
                                    ? `mid = ${curStep.low} + (${curStep.high} - ${curStep.low}) / 2 = ${curStep.mid}`
                                    : `low (${curStep.low}) > high (${curStep.high})`}
                            </div>

                            <div className="flex items-center gap-1.5">
                                <button type="button" onClick={() => { setAutoPlay(false); setStepIdx(s => Math.max(0, s - 1)); }} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 cursor-pointer">
                                    <SkipBack size={13} />
                                </button>
                                <button type="button" onClick={() => { setAutoPlay(false); setStepIdx(s => Math.min(trace1.length - 1, s + 1)); }} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                                    <SkipForward size={13} />
                                    <span>Step Forward</span>
                                </button>
                                <button type="button" onClick={() => { setAutoPlay(v => !v); onLog?.(`Binary Search for ${targetInput}.`); }} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white cursor-pointer">
                                    {autoPlay ? <Pause size={13} /> : <Play size={13} />}
                                    <span>{autoPlay ? 'Pause' : 'Auto-Play'}</span>
                                </button>
                                <button type="button" onClick={() => { setAutoPlay(false); setStepIdx(0); }} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 cursor-pointer">
                                    <RotateCcw size={14} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* 11-Box Sorted Array */}
                    <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                        <div className="grid grid-cols-4 sm:grid-cols-11 gap-1.5">
                            {SORTED_ARRAY.map((val, idx) => {
                                const inWindow = idx >= curStep.low && idx <= curStep.high;
                                const isMid = curStep.mid === idx;
                                const isFound = isMid && curStep.found;
                                const isLow = curStep.low === idx;
                                const isHigh = curStep.high === idx;
                                return (
                                    <div key={idx} className={`p-2 rounded-xl border-2 text-center font-mono transition-all ${
                                        isFound
                                            ? 'bg-emerald-500 text-white border-emerald-600 scale-105 ring-4 ring-emerald-200'
                                            : isMid
                                            ? 'bg-amber-400 text-slate-950 border-amber-500 scale-105'
                                            : inWindow
                                            ? 'bg-white border-blue-400 text-slate-900'
                                            : 'bg-slate-100 border-slate-200 text-slate-400 opacity-45 line-through'
                                    }`}>
                                        <div className="flex justify-center gap-0.5 min-h-[14px]">
                                            {isLow && <span className="px-1 rounded bg-blue-600 text-white text-[7px] font-bold">L</span>}
                                            {isMid && <span className="px-1 rounded bg-slate-900 text-white text-[7px] font-bold">MID</span>}
                                            {isHigh && <span className="px-1 rounded bg-purple-600 text-white text-[7px] font-bold">H</span>}
                                        </div>
                                        <div className="text-sm font-extrabold">{val}</div>
                                        <div className="text-[9px] opacity-75">[{idx}]</div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className={`p-3 rounded-xl border text-xs font-semibold flex items-start gap-2 ${
                        curStep.found ? 'bg-emerald-50 border-emerald-300 text-emerald-950' : curStep.result === -1 ? 'bg-rose-50 border-rose-300 text-rose-900' : 'bg-blue-50/70 border-blue-200 text-blue-950'
                    }`}>
                        <Sparkles size={15} className="shrink-0 mt-0.5" />
                        <span>Step {curStep.stepNum}: {curStep.note}</span>
                    </div>

                    {/* Referencing Code & Line Lookup Table */}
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
                                <tr className="border-b border-slate-100"><td className="py-1 pr-3 text-blue-700">while (low &lt;= high)</td><td className="py-1 font-sans">Keep searching while window isn&apos;t empty</td></tr>
                                <tr className="border-b border-slate-100"><td className="py-1 pr-3 text-blue-700">mid = low + (high - low) / 2</td><td className="py-1 font-sans">Pick middle box safely</td></tr>
                                <tr className="border-b border-slate-100"><td className="py-1 pr-3 text-emerald-700">if (arr[mid] == target) return mid</td><td className="py-1 font-sans">Match found!</td></tr>
                                <tr className="border-b border-slate-100"><td className="py-1 pr-3 text-blue-700">low = mid + 1</td><td className="py-1 font-sans">Discard entire left half</td></tr>
                                <tr><td className="py-1 pr-3 text-purple-700">high = mid - 1</td><td className="py-1 font-sans">Discard entire right half</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Binary Search"
                        badge={curStep.tag}
                        snippets={section1Snippets}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                        activeTag={curStep.tag}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(2)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Linear vs. Binary Race</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 2: LINEAR VS BINARY SEARCH RACE
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(2) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 2 of 3</span>
                        <h3 className="text-base font-extrabold text-slate-900">Linear Search vs. Binary Search Race: O(N) vs. O(log N)</h3>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-xs font-bold text-slate-700 mr-1">Array Size (N):</span>
                            {[16, 64, 1024, 1000000].map(n => (
                                <button key={n} type="button" onClick={() => { setRaceRunning(false); setRaceN(n); setLinearDone(0); setBinaryDone(0); }} className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${
                                    raceN === n ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'
                                }`}>
                                    {n.toLocaleString()}
                                </button>
                            ))}
                        </div>

                        <button type="button" onClick={() => { setLinearDone(0); setBinaryDone(0); setRaceRunning(true); }} className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                            <Gauge size={14} />
                            <span>Search Worst-Case Target</span>
                        </button>
                    </div>

                    <div className="space-y-3 p-4 rounded-2xl border border-slate-200 bg-slate-50/50">
                        <div className="space-y-1">
                            <div className="flex justify-between text-xs font-bold">
                                <span>🐢 Linear Search (Checks 1 by 1)</span>
                                <span className="font-mono text-rose-700">{linearDone.toLocaleString()} / {raceN.toLocaleString()} steps</span>
                            </div>
                            <div className="w-full h-3.5 bg-white border border-slate-200 rounded-full overflow-hidden">
                                <div className="h-full bg-rose-500 transition-all duration-100" style={{ width: `${Math.round((linearDone / raceN) * 100)}%` }} />
                            </div>
                        </div>

                        <div className="space-y-1">
                            <div className="flex justify-between text-xs font-bold">
                                <span>🚀 Binary Search (Halves Every Step)</span>
                                <span className="font-mono text-emerald-700">{binaryDone} / {binaryMax} steps</span>
                            </div>
                            <div className="w-full h-3.5 bg-white border border-slate-200 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500 transition-all duration-100" style={{ width: `${Math.round((binaryDone / binaryMax) * 100)}%` }} />
                            </div>
                        </div>

                        <div className="pt-2">
                            <div className="text-[11px] font-bold text-slate-700 mb-1">Halving Ladder (log₂({raceN.toLocaleString()}) ≈ {binaryMax} steps):</div>
                            <div className="flex flex-wrap items-center gap-1 font-mono text-[10px]">
                                {halvingLadder.slice(0, 12).map((v, i) => (
                                    <span key={i} className="px-2 py-0.5 rounded bg-white border border-slate-200 font-bold">{v.toLocaleString()}</span>
                                ))}
                                {halvingLadder.length > 12 && <span className="text-slate-500">... → 1</span>}
                            </div>
                        </div>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: O(N) vs O(log N)"
                        badge={`${binaryMax} steps`}
                        snippets={section2Snippets}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(3)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Sorted Rule &amp; Overflow Trap</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 3: SORTED PREREQUISITE & OVERFLOW TRAP
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(3) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 3 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">2 Classic Traps: Unsorted Arrays &amp; Integer Overflow</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="Sorted Prerequisite" meaning="Binary Search ONLY works on sorted arrays; unsorted arrays trick it into discarding the wrong half." />
                            <JargonTip term="Integer Overflow" meaning="When low + high exceeds 2,147,483,647 (INT_MAX), wrapping negative and crashing!" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {/* Trap A: Unsorted Array */}
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-extrabold text-slate-900">Trap A: Searching for 12</span>
                                <button type="button" onClick={() => setIsSortedSec3(v => !v)} className={`px-3 py-1 rounded-xl text-xs font-bold border cursor-pointer ${
                                    isSortedSec3 ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-rose-600 text-white border-rose-700'
                                }`}>
                                    Sort Array: {isSortedSec3 ? 'ON' : 'OFF'}
                                </button>
                            </div>
                            <div className="grid grid-cols-6 gap-1.5">
                                {sec3Arr.map((v, i) => (
                                    <div key={i} className={`p-2 rounded-xl border text-center font-mono text-xs font-bold ${
                                        v === 12 ? 'bg-blue-600 text-white border-blue-700' : 'bg-white border-slate-200'
                                    }`}>
                                        {v}
                                    </div>
                                ))}
                            </div>
                            <div className={`p-2.5 rounded-xl text-xs font-semibold ${
                                isSortedSec3 ? 'bg-emerald-50 text-emerald-900 border border-emerald-200' : 'bg-rose-50 text-rose-900 border border-rose-200'
                            }`}>
                                {isSortedSec3
                                    ? 'Sorted ON: mid=25 > 12 -> goes left -> finds 12 at index 1!'
                                    : 'Sorted OFF: mid=4 < 12 -> Binary Search goes RIGHT [74, 25] and wrongly returns -1 even though 12 is at index 1!'}
                            </div>
                        </div>

                        {/* Trap B: Overflow & Iterative vs Recursive */}
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-extrabold text-slate-900">Trap B: Overflow &amp; Space</span>
                                <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5">
                                    {[
                                        { id: 'iterative', label: 'While-Loop O(1)' },
                                        { id: 'recursive', label: 'Recursive O(log N)' }
                                    ].map(m => (
                                        <button key={m.id} type="button" onClick={() => setImplStyle(m.id)} className={`px-2.5 py-1 rounded text-[11px] font-bold cursor-pointer ${
                                            implStyle === m.id ? 'bg-slate-900 text-white' : 'text-slate-600'
                                        }`}>
                                            {m.label}
                                        </button>
                                    ))}
                                </div>
                            </div>
                            <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 font-mono text-[11px] text-rose-900">
                                Unsafe: (2,000,000,000 + 2,000,000,000) / 2 → OVERFLOWS INT_MAX!
                            </div>
                            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 font-mono text-[11px] text-emerald-900">
                                Safe: low + (high - low) / 2 → Subtract first, zero overflow!
                            </div>
                        </div>
                    </div>

                    <ReferenceCodeCard
                        title={`Reference Code: ${implStyle === 'recursive' ? 'Recursive Binary Search' : 'Safe Iterative Mid'}`}
                        badge={implStyle}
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
