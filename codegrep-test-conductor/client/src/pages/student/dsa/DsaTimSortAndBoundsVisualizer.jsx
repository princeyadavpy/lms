import React, { useEffect, useState } from 'react';
import {
    Check,
    Copy,
    Layers,
    Pause,
    Play,
    RotateCcw,
    Scale,
    Terminal,
    Users,
} from 'lucide-react';

const TIM_PRESETS = [
    { id: 't1', label: 'Nearly Sorted: [1,2,5,4,7,8,10,9]', arr: [1, 2, 5, 4, 7, 8, 10, 9] },
    { id: 't2', label: 'Reverse Run: [9,7,5,3,2,4,6,8]', arr: [9, 7, 5, 3, 2, 4, 6, 8] },
    { id: 't3', label: 'Mixed: [6,2,8,1,7,3,5,4]', arr: [6, 2, 8, 1, 7, 3, 5, 4] },
];

const STUDENTS = [
    { name: 'Aarav', marks: 88, age: 19, origIdx: 0 },
    { name: 'Diya', marks: 95, age: 18, origIdx: 1 },
    { name: 'Kabir', marks: 88, age: 20, origIdx: 2 },
    { name: 'Meera', marks: 76, age: 17, origIdx: 3 },
    { name: 'Rohan', marks: 95, age: 21, origIdx: 4 },
];

const ALL_3_PERMS = [
    { id: 'ABC', order: ['A', 'B', 'C'] },
    { id: 'ACB', order: ['A', 'C', 'B'] },
    { id: 'BAC', order: ['B', 'A', 'C'] },
    { id: 'BCA', order: ['B', 'C', 'A'] },
    { id: 'CAB', order: ['C', 'A', 'B'] },
    { id: 'CBA', order: ['C', 'B', 'A'] },
];

const QUICK_REF_ROWS = [
    { topic: 'TimSort', detail: 'Insertion Sort on tiny runs (minRun) + Merge Sort on sorted runs' },
    { topic: 'Complexity', detail: 'Best O(n) on nearly sorted | Avg & Worst O(n log n) | Stable' },
    { topic: 'Custom Comparator', detail: 'Lambda rule: [](auto& a, auto& b) { return a.marks > b.marks; }' },
    { topic: 'Lower Bound Ω(n log n)', detail: 'n! permutations need at least ⌈log₂(n!)⌉ comparisons (Counting/Radix bypass)' },
];

function factorial(n) {
    let f = 1;
    for (let i = 2; i <= n; i += 1) f *= i;
    return f;
}

function buildTimTrace(arr) {
    const run1 = arr.slice(0, 4);
    const run2 = arr.slice(4, 8);
    const sortedRun1 = [...run1].sort((a, b) => a - b);
    const sortedRun2 = [...run2].sort((a, b) => a - b);
    const merged = [...arr].sort((a, b) => a - b);
    return [
        { phase: 'slice', arr: [...arr], msg: 'Step 1: Sliced array into Run 1 (0..3) and Run 2 (4..7) with minRun=4.' },
        { phase: 'ins1', arr: [...sortedRun1, ...run2], msg: `Step 2: Insertion-sorted Run 1 -> [${sortedRun1.join(', ')}].` },
        { phase: 'ins2', arr: [...sortedRun1, ...sortedRun2], msg: `Step 3: Insertion-sorted Run 2 -> [${sortedRun2.join(', ')}].` },
        { phase: 'merge', arr: merged, msg: `Step 4: Merged Run 1 & Run 2 -> [${merged.join(', ')}] ✅` },
    ];
}

export default function DsaTimSortAndBoundsVisualizer() {
    const [activeTab, setActiveTab] = useState('tim'); // 'tim' | 'custom' | 'bounds'
    const [copied, setCopied] = useState(false);

    // Tab 1: TimSort
    const [timPreset, setTimPreset] = useState(TIM_PRESETS[0]);
    const [timStep, setTimStep] = useState(0);
    const [isPlayingTim, setIsPlayingTim] = useState(false);

    // Tab 2: Custom Object Sort
    const [sortRule, setSortRule] = useState('marks_desc'); // 'marks_desc' | 'marks_asc' | 'tie_name' | 'age_asc'
    const [stableMode, setStableMode] = useState(true);

    // Tab 3: Lower Bound
    const [boundN, setBoundN] = useState(4);
    const [askedQs, setAskedQs] = useState([]); // 'AB', 'BC', 'AC' (secret: B < C < A)

    const [traceLogs, setTraceLogs] = useState([
        'TimSort & Bounds ready! See how hybrid sorting & Ω(n log n) lower bounds work.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const timTrace = buildTimTrace(timPreset.arr);
    const curTim = timTrace[Math.min(timStep, timTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingTim || activeTab !== 'tim') return undefined;
        const t = setTimeout(() => {
            if (timStep >= timTrace.length - 1) {
                setIsPlayingTim(false);
                return;
            }
            const next = timStep + 1;
            setTimStep(next);
            appendTrace(timTrace[next].msg);
        }, 750);
        return () => clearTimeout(t);
    }, [isPlayingTim, activeTab, timStep, timTrace]);

    const sortedStudents = (() => {
        const list = [...STUDENTS];
        list.sort((a, b) => {
            if (sortRule === 'marks_desc') {
                if (b.marks !== a.marks) return b.marks - a.marks;
                return stableMode ? a.origIdx - b.origIdx : b.origIdx - a.origIdx;
            }
            if (sortRule === 'marks_asc') {
                if (a.marks !== b.marks) return a.marks - b.marks;
                return stableMode ? a.origIdx - b.origIdx : b.origIdx - a.origIdx;
            }
            if (sortRule === 'tie_name') {
                if (b.marks !== a.marks) return b.marks - a.marks;
                return a.name.localeCompare(b.name);
            }
            return a.age - b.age;
        });
        return list;
    })();

    // Secret order: B < C < A -> so A<B is false, B<C is true, A<C is false
    const remainingPerms = ALL_3_PERMS.filter((p) => {
        const pos = { A: p.order.indexOf('A'), B: p.order.indexOf('B'), C: p.order.indexOf('C') };
        if (askedQs.includes('AB') && pos.A < pos.B) return false;
        if (askedQs.includes('BC') && pos.B > pos.C) return false;
        if (askedQs.includes('AC') && pos.A < pos.C) return false;
        return true;
    });

    const nFact = factorial(boundN);
    const minQuestions = Math.ceil(Math.log2(nFact));

    const codeLines = (() => {
        if (activeTab === 'tim') {
            return [
                '// TimSort Hybrid Strategy',
                'for (int i = 0; i < n; i += 4) insertionSort(arr, i, min(i+3, n-1));',
                'for (int size = 4; size < n; size *= 2)',
                '    mergeRuns(arr, size);',
            ];
        }
        if (activeTab === 'custom') {
            const cmp =
                sortRule === 'marks_desc'
                    ? 'return a.marks > b.marks;'
                    : sortRule === 'marks_asc'
                    ? 'return a.marks < b.marks;'
                    : sortRule === 'tie_name'
                    ? 'return (a.marks != b.marks) ? a.marks > b.marks : a.name < b.name;'
                    : 'return a.age < b.age;';
            return [
                `${stableMode ? 'stable_sort' : 'sort'}(students.begin(), students.end(),`,
                '    [](const Student& a, const Student& b) {',
                `        ${cmp}`,
                '    });',
            ];
        }
        return [
            `int n = ${boundN}; // ${nFact.toLocaleString()} permutations`,
            `int minComparisons = ceil(log2(${nFact})); // ${minQuestions}`,
            '// Lower bound: Ω(n log n) for comparison sorts!',
        ];
    })();

    const activeLine = (() => {
        if (activeTab === 'tim') return curTim.phase === 'merge' ? 4 : 2;
        if (activeTab === 'custom') return 3;
        return 2;
    })();

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 8.13
                    </span>
                    {[
                        { id: 'tim', label: '1. TimSort (Smart Hybrid)', icon: <Layers className="w-3.5 h-3.5" /> },
                        { id: 'custom', label: '2. Custom Object Sorting', icon: <Users className="w-3.5 h-3.5" /> },
                        { id: 'bounds', label: '3. Why O(n log n) Is the Limit', icon: <Scale className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingTim(false);
                                appendTrace(`Switched to ${tab.label}.`);
                            }}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                                activeTab === tab.id
                                    ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                            }`}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Panel */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ timsort_custom_sort.cpp</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B1416] text-[#2DD4BF] border border-[#1E2E33]">
                                C++17
                            </span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-[#1E2E33] hover:bg-slate-700 text-slate-200"
                            >
                                {copied ? <Check className="w-3 h-3 text-[#2DD4BF]" /> : <Copy className="w-3 h-3" />}
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    <div className="py-2 text-[11.5px] leading-5 font-mono overflow-x-auto text-slate-200 flex-1">
                        {codeLines.map((line, i) => {
                            const lineNum = i + 1;
                            const isAct = lineNum === activeLine;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isAct
                                            ? { backgroundColor: 'rgba(45, 212, 191, 0.16)', borderLeft: '3px solid #2DD4BF' }
                                            : { borderLeft: '3px solid transparent' }
                                    }
                                    className="flex items-start px-3 py-0.5"
                                >
                                    <span className="w-5 shrink-0 select-none text-slate-500 text-right pr-2">{lineNum}</span>
                                    <span className="whitespace-pre text-slate-200">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Right Panel */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'tim' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {TIM_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setTimPreset(p);
                                                setTimStep(0);
                                                setIsPlayingTim(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                timPreset.id === p.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = timStep >= timTrace.length - 1 ? 0 : timStep + 1;
                                            setTimStep(next);
                                            appendTrace(timTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({timStep + 1}/{timTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingTim((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingTim ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingTim(false);
                                            setTimStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-1.5 mb-2.5 font-mono text-xs">
                                {curTim.arr.map((val, idx) => {
                                    const isMerged = curTim.phase === 'merge';
                                    const isRun1 = idx < 4;
                                    return (
                                        <div
                                            key={idx}
                                            className={`w-10 rounded-lg border-2 p-1.5 text-center font-bold ${
                                                isMerged
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : isRun1
                                                    ? 'border-sky-300 bg-sky-50 dark:bg-sky-500/15'
                                                    : 'border-amber-300 bg-amber-50 dark:bg-amber-500/15'
                                            }`}
                                        >
                                            <div className="text-[9px] opacity-65">{isMerged ? 'OK' : isRun1 ? 'R1' : 'R2'}</div>
                                            <div>{val}</div>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="text-xs font-mono text-[#047857] dark:text-[#2DD4BF] font-bold">
                                {curTim.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'custom' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-1.5 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {[
                                        { id: 'marks_desc', label: 'Marks (High→Low)' },
                                        { id: 'marks_asc', label: 'Marks (Low→High)' },
                                        { id: 'tie_name', label: 'Marks + Tie Name' },
                                        { id: 'age_asc', label: 'Age (Youngest)' },
                                    ].map((r) => (
                                        <button
                                            key={r.id}
                                            type="button"
                                            onClick={() => {
                                                setSortRule(r.id);
                                                appendTrace(`Sorted students by ${r.label}.`);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                sortRule === r.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {r.label}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setStableMode((s) => !s)}
                                    className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border ${
                                        stableMode
                                            ? 'bg-[#ECFDF5] text-[#047857] border-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                            : 'bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-500/15 dark:text-amber-300'
                                    }`}
                                >
                                    {stableMode ? 'Stable ✓' : 'Unstable'}
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-5 gap-1.5 text-xs font-mono">
                                {sortedStudents.map((st, idx) => (
                                    <div
                                        key={st.name}
                                        className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2 text-center"
                                    >
                                        <div className="text-[10px] opacity-65">#{idx + 1}</div>
                                        <div className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">{st.name}</div>
                                        <div>Marks: {st.marks}</div>
                                        <div className="text-[10px] opacity-75">Age: {st.age}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'bounds' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3 space-y-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33] text-xs font-mono">
                                <label className="flex items-center gap-2">
                                    n = <strong>{boundN}</strong>
                                    <input
                                        type="range"
                                        min="3"
                                        max="8"
                                        value={boundN}
                                        onChange={(e) => setBoundN(Number(e.target.value))}
                                        className="w-24"
                                    />
                                </label>
                                <span>
                                    n! = <strong>{nFact.toLocaleString()}</strong> | Min Questions ={' '}
                                    <strong>{minQuestions}</strong>
                                </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                                <span>3-Card Game:</span>
                                {[
                                    { id: 'AB', label: 'Ask: A < B?' },
                                    { id: 'BC', label: 'Ask: B < C?' },
                                    { id: 'AC', label: 'Ask: A < C?' },
                                ].map((q) => (
                                    <button
                                        key={q.id}
                                        type="button"
                                        onClick={() => {
                                            if (!askedQs.includes(q.id)) {
                                                setAskedQs((prev) => [...prev, q.id]);
                                                appendTrace(`Asked "${q.label}" -> narrowed possibilities!`);
                                            }
                                        }}
                                        className={`px-2.5 py-1 rounded-lg font-semibold border ${
                                            askedQs.includes(q.id)
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {q.label}
                                    </button>
                                ))}
                                <button
                                    type="button"
                                    onClick={() => setAskedQs([])}
                                    className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <div className="grid grid-cols-6 gap-1.5 text-center text-xs font-mono">
                                {ALL_3_PERMS.map((p) => {
                                    const alive = remainingPerms.some((r) => r.id === p.id);
                                    return (
                                        <div
                                            key={p.id}
                                            className={`rounded-lg border p-1.5 font-bold ${
                                                alive
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B] line-through opacity-35'
                                            }`}
                                        >
                                            {p.id}
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
                                {remainingPerms.length === 1
                                    ? `✅ Found secret order ${remainingPerms[0].id} in ${askedQs.length} questions! (⌈log₂(6)⌉ = 3). Non-comparison sorts like Counting/Radix bypass this!`
                                    : `Remaining possible orders: ${remainingPerms.length} / 6`}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Concept</th>
                                    <th className="px-3 py-1.5 font-semibold">Key Takeaway</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.topic}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.topic}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.detail}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Bottom Console */}
            <div className="mx-3 mb-3 rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-200 px-3 py-2">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#2DD4BF] mb-1">
                    <Terminal className="w-3.5 h-3.5" />
                    Real-Time Output
                </div>
                <div className="space-y-0.5 font-mono text-[11px] text-slate-300">
                    {traceLogs.map((log, i) => (
                        <div key={i} className="truncate">
                            <span className="text-slate-500 mr-1.5">&gt;</span>
                            {log}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
