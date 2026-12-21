import React, { useEffect, useState } from 'react';
import {
    BookOpen,
    Check,
    Copy,
    Mountain,
    Pause,
    Play,
    RotateCcw,
    Search,
    ShieldCheck,
    Terminal,
} from 'lucide-react';

const PEAK_PRESETS = [
    { id: 'p1', label: '[1, 3, 20, 4, 1, 0]', arr: [1, 3, 20, 4, 1, 0] },
    { id: 'p2', label: '[1, 2, 3, 4, 3, 2]', arr: [1, 2, 3, 4, 3, 2] },
    { id: 'p3', label: '[10, 20, 15, 2, 23, 90, 67]', arr: [10, 20, 15, 2, 23, 90, 67] },
];

const NEARLY_ARR = [10, 3, 40, 20, 50, 80, 70];
const NEARLY_TARGETS = [40, 20, 70, 99];

const BOOK_PRESETS = [
    { id: 'b1', label: '[12, 34, 67, 90]', arr: [12, 34, 67, 90] },
    { id: 'b2', label: '[15, 17, 20]', arr: [15, 17, 20] },
];

const COW_PRESETS = [
    { id: 'c1', label: '[1, 2, 4, 8, 9]', arr: [1, 2, 4, 8, 9] },
    { id: 'c2', label: '[1, 2, 8, 4, 9] (sorted)', arr: [1, 2, 4, 8, 9] },
];

const QUICK_REF_ROWS = [
    { topic: 'Peak Element', detail: 'Compare arr[mid] vs arr[mid+1]: climb uphill in O(log n)' },
    { topic: 'Nearly Sorted', detail: 'Check mid, mid-1, mid+1; then jump by mid ± 2' },
    { topic: 'Allocate Books', detail: 'Binary search page cap -> minimize maximum pages per student' },
    { topic: 'Aggressive Cows', detail: 'Binary search min gap -> maximize minimum distance between cows' },
];

function buildPeakTrace(arr) {
    const steps = [];
    let l = 0;
    let r = arr.length - 1;
    while (l < r) {
        const mid = Math.floor((l + r) / 2);
        const goRight = arr[mid] < arr[mid + 1];
        steps.push({
            l,
            r,
            mid,
            found: false,
            dir: goRight ? 'right' : 'left',
            msg: `l=${l}, r=${r}, mid=${mid} (${arr[mid]}): ${
                goRight ? `arr[${mid + 1}]=${arr[mid + 1]} is higher -> go RIGHT` : `left slope/peak -> go LEFT`
            }`,
        });
        if (goRight) l = mid + 1;
        else r = mid;
    }
    steps.push({
        l,
        r,
        mid: l,
        found: true,
        dir: 'peak',
        msg: `Peak Found at index ${l} (value ${arr[l]})!`,
    });
    return steps;
}

function buildNearlyTrace(arr, target) {
    const steps = [];
    let l = 0;
    let r = arr.length - 1;
    while (l <= r) {
        const mid = Math.floor((l + r) / 2);
        const hitMid = arr[mid] === target;
        const hitLeft = mid - 1 >= l && arr[mid - 1] === target;
        const hitRight = mid + 1 <= r && arr[mid + 1] === target;
        if (hitMid || hitLeft || hitRight) {
            const foundIdx = hitMid ? mid : hitLeft ? mid - 1 : mid + 1;
            steps.push({
                l,
                r,
                mid,
                foundIdx,
                done: true,
                msg: `Found ${target} inside 3-seat window at index ${foundIdx}!`,
            });
            return steps;
        }
        const goLeft = target < arr[mid];
        steps.push({
            l,
            r,
            mid,
            foundIdx: null,
            done: false,
            msg: `Checked [${mid - 1}, ${mid}, ${mid + 1}] -> not ${target}. Jumping ${goLeft ? 'LEFT (mid-2)' : 'RIGHT (mid+2)'}!`,
        });
        if (goLeft) r = mid - 2;
        else l = mid + 2;
    }
    steps.push({ l, r, mid: -1, foundIdx: null, done: true, msg: `${target} not found in array.` });
    return steps;
}

function allocateBooksGroups(books, limit) {
    const groups = [[]];
    let curSum = 0;
    for (let i = 0; i < books.length; i += 1) {
        if (books[i] > limit) return { fits: false, groups: [], needed: 999 };
        if (curSum + books[i] <= limit) {
            groups[groups.length - 1].push(books[i]);
            curSum += books[i];
        } else {
            groups.push([books[i]]);
            curSum = books[i];
        }
    }
    return { fits: true, groups, needed: groups.length };
}

function buildBooksTrace(books, m) {
    const steps = [];
    let low = Math.max(...books);
    let high = books.reduce((a, b) => a + b, 0);
    let best = high;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const res = allocateBooksGroups(books, mid);
        const ok = res.fits && res.needed <= m;
        if (ok) best = mid;
        steps.push({
            low,
            high,
            mid,
            ok,
            best,
            groups: res.groups,
            needed: res.needed,
            msg: `Limit=${mid}: needed ${res.needed} student(s) (M=${m}) -> ${ok ? 'FITS! Try smaller' : 'OVERFLOW! Raise limit'}`,
        });
        if (ok) high = mid - 1;
        else low = mid + 1;
    }
    return steps;
}

function placeCows(stalls, minGap, k) {
    const placed = [stalls[0]];
    let last = stalls[0];
    for (let i = 1; i < stalls.length; i += 1) {
        if (stalls[i] - last >= minGap) {
            placed.push(stalls[i]);
            last = stalls[i];
            if (placed.length === k) break;
        }
    }
    return { ok: placed.length >= k, placed };
}

function buildCowsTrace(stalls, k) {
    const steps = [];
    let low = 1;
    let high = stalls[stalls.length - 1] - stalls[0];
    let best = 1;
    while (low <= high) {
        const mid = Math.floor((low + high) / 2);
        const res = placeCows(stalls, mid, k);
        if (res.ok) best = mid;
        steps.push({
            low,
            high,
            mid,
            ok: res.ok,
            best,
            placed: res.placed,
            msg: `Gap=${mid}: placed ${res.placed.length}/${k} cows at [${res.placed.join(', ')}] -> ${
                res.ok ? 'HAPPY! Try bigger gap' : 'TOO WIDE! Shrink gap'
            }`,
        });
        if (res.ok) low = mid + 1;
        else high = mid - 1;
    }
    return steps;
}

export default function DsaBinarySearchAppsVisualizer() {
    const [activeTab, setActiveTab] = useState('peak'); // 'peak' | 'nearly' | 'books' | 'cows'
    const [copied, setCopied] = useState(false);

    // Tab 1: Peak
    const [peakPreset, setPeakPreset] = useState(PEAK_PRESETS[0]);
    const [peakStep, setPeakStep] = useState(0);
    const [isPlayingPeak, setIsPlayingPeak] = useState(false);

    // Tab 2: Nearly Sorted
    const [nearlyTarget, setNearlyTarget] = useState(20);
    const [nearlyStep, setNearlyStep] = useState(0);
    const [isPlayingNearly, setIsPlayingNearly] = useState(false);

    // Tab 3: Allocate Books
    const [bookPreset, setBookPreset] = useState(BOOK_PRESETS[0]);
    const [studentsM, setStudentsM] = useState(2);
    const [bookStep, setBookStep] = useState(0);
    const [manualBookCap, setManualBookCap] = useState(null);
    const [isPlayingBooks, setIsPlayingBooks] = useState(false);

    // Tab 4: Aggressive Cows
    const [cowPreset, setCowPreset] = useState(COW_PRESETS[0]);
    const [cowsK, setCowsK] = useState(3);
    const [cowStep, setCowStep] = useState(0);
    const [manualGap, setManualGap] = useState(null);
    const [isPlayingCows, setIsPlayingCows] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Binary Search Apps ready! Cut the search space in half using a simple YES/NO check.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const peakTrace = buildPeakTrace(peakPreset.arr);
    const curPeak = peakTrace[Math.min(peakStep, peakTrace.length - 1)];

    const nearlyTrace = buildNearlyTrace(NEARLY_ARR, nearlyTarget);
    const curNearly = nearlyTrace[Math.min(nearlyStep, nearlyTrace.length - 1)];

    const booksTrace = buildBooksTrace(bookPreset.arr, studentsM);
    const curBook = booksTrace[Math.min(bookStep, booksTrace.length - 1)];
    const activeBookCap = manualBookCap ?? curBook.mid;
    const manualBookRes = allocateBooksGroups(bookPreset.arr, activeBookCap);

    const cowsTrace = buildCowsTrace(cowPreset.arr, cowsK);
    const curCow = cowsTrace[Math.min(cowStep, cowsTrace.length - 1)];
    const activeCowGap = manualGap ?? curCow.mid;
    const manualCowRes = placeCows(cowPreset.arr, activeCowGap, cowsK);

    useEffect(() => {
        if (!isPlayingPeak || activeTab !== 'peak') return undefined;
        const t = setTimeout(() => {
            if (peakStep >= peakTrace.length - 1) {
                setIsPlayingPeak(false);
                return;
            }
            const next = peakStep + 1;
            setPeakStep(next);
            appendTrace(peakTrace[next].msg);
        }, 700);
        return () => clearTimeout(t);
    }, [isPlayingPeak, activeTab, peakStep, peakTrace]);

    useEffect(() => {
        if (!isPlayingNearly || activeTab !== 'nearly') return undefined;
        const t = setTimeout(() => {
            if (nearlyStep >= nearlyTrace.length - 1) {
                setIsPlayingNearly(false);
                return;
            }
            const next = nearlyStep + 1;
            setNearlyStep(next);
            appendTrace(nearlyTrace[next].msg);
        }, 700);
        return () => clearTimeout(t);
    }, [isPlayingNearly, activeTab, nearlyStep, nearlyTrace]);

    useEffect(() => {
        if (!isPlayingBooks || activeTab !== 'books') return undefined;
        const t = setTimeout(() => {
            if (bookStep >= booksTrace.length - 1) {
                setIsPlayingBooks(false);
                return;
            }
            const next = bookStep + 1;
            setManualBookCap(null);
            setBookStep(next);
            appendTrace(booksTrace[next].msg);
        }, 700);
        return () => clearTimeout(t);
    }, [isPlayingBooks, activeTab, bookStep, booksTrace]);

    useEffect(() => {
        if (!isPlayingCows || activeTab !== 'cows') return undefined;
        const t = setTimeout(() => {
            if (cowStep >= cowsTrace.length - 1) {
                setIsPlayingCows(false);
                return;
            }
            const next = cowStep + 1;
            setManualGap(null);
            setCowStep(next);
            appendTrace(cowsTrace[next].msg);
        }, 700);
        return () => clearTimeout(t);
    }, [isPlayingCows, activeTab, cowStep, cowsTrace]);

    const codeLines = (() => {
        if (activeTab === 'peak') {
            return [
                'while (l < r) {',
                '    int mid = (l + r) / 2;',
                '    if (arr[mid] < arr[mid + 1]) l = mid + 1;',
                '    else r = mid;',
                '}',
                'return l; // Peak index!',
            ];
        }
        if (activeTab === 'nearly') {
            return [
                'if (arr[mid] == target) return mid;',
                'if (mid - 1 >= l && arr[mid - 1] == target) return mid - 1;',
                'if (mid + 1 <= r && arr[mid + 1] == target) return mid + 1;',
                'if (target < arr[mid]) r = mid - 2; else l = mid + 2;',
            ];
        }
        if (activeTab === 'books') {
            return [
                `// Binary search page limit [${curBook.low} .. ${curBook.high}]`,
                `int mid = ${activeBookCap};`,
                `if (studentsNeeded(books, mid) <= ${studentsM}) { ans = mid; high = mid - 1; }`,
                'else low = mid + 1;',
            ];
        }
        return [
            `// Binary search min gap [${curCow.low} .. ${curCow.high}]`,
            `int mid = ${activeCowGap};`,
            `if (canPlaceCows(stalls, ${cowsK}, mid)) { ans = mid; low = mid + 1; }`,
            'else high = mid - 1;',
        ];
    })();

    const activeLine = (() => {
        if (activeTab === 'peak') return curPeak.found ? 6 : curPeak.dir === 'right' ? 3 : 4;
        if (activeTab === 'nearly') return curNearly.foundIdx !== null ? 1 : 4;
        if (activeTab === 'books') return manualBookRes.fits && manualBookRes.needed <= studentsM ? 3 : 4;
        return manualCowRes.ok ? 3 : 4;
    })();

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const peakMax = Math.max(...peakPreset.arr, 1);

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 7.9
                    </span>
                    {[
                        { id: 'peak', label: '1. Peak Element (Hilltop)', icon: <Mountain className="w-3.5 h-3.5" /> },
                        { id: 'nearly', label: '2. Nearly Sorted (±1 Neighbor)', icon: <Search className="w-3.5 h-3.5" /> },
                        { id: 'books', label: '3. Allocate Books (Fair Split)', icon: <BookOpen className="w-3.5 h-3.5" /> },
                        { id: 'cows', label: '4. Aggressive Cows (Max Gap)', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingPeak(false);
                                setIsPlayingNearly(false);
                                setIsPlayingBooks(false);
                                setIsPlayingCows(false);
                                appendTrace(`Switched to ${tab.label}.`);
                            }}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-all ${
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ binary_search_apps.cpp</span>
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
                    {activeTab === 'peak' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {PEAK_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setPeakPreset(p);
                                                setPeakStep(0);
                                                setIsPlayingPeak(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                peakPreset.id === p.id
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
                                            const next = peakStep >= peakTrace.length - 1 ? 0 : peakStep + 1;
                                            setPeakStep(next);
                                            appendTrace(peakTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({peakStep + 1}/{peakTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingPeak((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingPeak ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingPeak(false);
                                            setPeakStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-end gap-1.5 h-24 px-1 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                {peakPreset.arr.map((val, idx) => {
                                    const pct = Math.max(16, Math.round((val / peakMax) * 100));
                                    const isMid = idx === curPeak.mid;
                                    const inRange = idx >= curPeak.l && idx <= curPeak.r;
                                    return (
                                        <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full">
                                            <div
                                                style={{ height: `${pct}%` }}
                                                className={`w-full rounded-t-md flex items-end justify-center pb-0.5 text-[10px] font-mono font-bold ${
                                                    isMid
                                                        ? 'bg-[#047857] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                        : inRange
                                                        ? 'bg-amber-200 dark:bg-amber-500/30'
                                                        : 'bg-slate-200 dark:bg-[#1E2E33] opacity-45'
                                                }`}
                                            >
                                                {val}
                                            </div>
                                            <span className="text-[10px] font-mono mt-0.5">{isMid ? '🥾' : idx}</span>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="text-xs font-mono text-[#047857] dark:text-[#2DD4BF] font-bold">
                                {curPeak.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'nearly' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="text-xs font-mono">Target:</span>
                                    {NEARLY_TARGETS.map((t) => (
                                        <button
                                            key={t}
                                            type="button"
                                            onClick={() => {
                                                setNearlyTarget(t);
                                                setNearlyStep(0);
                                                setIsPlayingNearly(false);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border ${
                                                nearlyTarget === t
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = nearlyStep >= nearlyTrace.length - 1 ? 0 : nearlyStep + 1;
                                            setNearlyStep(next);
                                            appendTrace(nearlyTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({nearlyStep + 1}/{nearlyTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingNearly((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingNearly ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingNearly(false);
                                            setNearlyStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-1.5 mb-2 font-mono text-xs">
                                {NEARLY_ARR.map((val, idx) => {
                                    const inScan =
                                        curNearly.mid >= 0 && Math.abs(idx - curNearly.mid) <= 1;
                                    const isFound = curNearly.foundIdx === idx;
                                    return (
                                        <div
                                            key={idx}
                                            className={`w-11 rounded-lg border-2 p-2 text-center font-bold ${
                                                isFound
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : inScan
                                                    ? 'border-amber-400 bg-amber-50 dark:bg-amber-500/15'
                                                    : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B] opacity-50'
                                            }`}
                                        >
                                            {val}
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
                                {curNearly.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'books' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {BOOK_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setBookPreset(p);
                                                setBookStep(0);
                                                setManualBookCap(null);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                bookPreset.id === p.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                    <label className="text-xs font-mono flex items-center gap-1">
                                        M={studentsM}
                                        <input
                                            type="range"
                                            min="2"
                                            max="3"
                                            value={studentsM}
                                            onChange={(e) => {
                                                setStudentsM(Number(e.target.value));
                                                setBookStep(0);
                                                setManualBookCap(null);
                                            }}
                                            className="w-12"
                                        />
                                    </label>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setManualBookCap(null);
                                            const next = bookStep >= booksTrace.length - 1 ? 0 : bookStep + 1;
                                            setBookStep(next);
                                            appendTrace(booksTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({bookStep + 1}/{booksTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingBooks((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingBooks ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-xs font-mono mb-2">
                                <span>Test Limit: {activeBookCap}</span>
                                <input
                                    type="range"
                                    min={Math.max(...bookPreset.arr)}
                                    max={bookPreset.arr.reduce((a, b) => a + b, 0)}
                                    value={activeBookCap}
                                    onChange={(e) => setManualBookCap(Number(e.target.value))}
                                    className="flex-1"
                                />
                            </div>

                            <div className="flex flex-wrap gap-2 mb-2 text-xs font-mono">
                                {manualBookRes.groups.map((grp, idx) => (
                                    <div
                                        key={idx}
                                        className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] px-2.5 py-1.5"
                                    >
                                        S{idx + 1}: [{grp.join('+')}] = {grp.reduce((a, b) => a + b, 0)}
                                    </div>
                                ))}
                            </div>

                            <div
                                className={`rounded-lg border p-2 text-xs font-mono font-bold ${
                                    manualBookRes.fits && manualBookRes.needed <= studentsM
                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                        : 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                }`}
                            >
                                {manualBookRes.fits && manualBookRes.needed <= studentsM
                                    ? `✅ FITS (${manualBookRes.needed} <= ${studentsM} students) | Best Answer = ${curBook.best}`
                                    : `❌ OVERFLOW (${manualBookRes.needed} > ${studentsM} students)`}
                            </div>
                        </div>
                    )}

                    {activeTab === 'cows' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {COW_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setCowPreset(p);
                                                setCowStep(0);
                                                setManualGap(null);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                cowPreset.id === p.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                    <label className="text-xs font-mono flex items-center gap-1">
                                        K={cowsK}
                                        <input
                                            type="range"
                                            min="2"
                                            max="4"
                                            value={cowsK}
                                            onChange={(e) => {
                                                setCowsK(Number(e.target.value));
                                                setCowStep(0);
                                                setManualGap(null);
                                            }}
                                            className="w-12"
                                        />
                                    </label>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setManualGap(null);
                                            const next = cowStep >= cowsTrace.length - 1 ? 0 : cowStep + 1;
                                            setCowStep(next);
                                            appendTrace(cowsTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({cowStep + 1}/{cowsTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingCows((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingCows ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 text-xs font-mono mb-2">
                                <span>Test Gap: {activeCowGap}</span>
                                <input
                                    type="range"
                                    min="1"
                                    max={cowPreset.arr[cowPreset.arr.length - 1] - cowPreset.arr[0]}
                                    value={activeCowGap}
                                    onChange={(e) => setManualGap(Number(e.target.value))}
                                    className="flex-1"
                                />
                            </div>

                            <div className="flex flex-wrap gap-1.5 mb-2 font-mono text-xs">
                                {cowPreset.arr.map((pos) => {
                                    const hasCow = manualCowRes.placed.includes(pos);
                                    return (
                                        <div
                                            key={pos}
                                            className={`px-3 py-2 rounded-lg border-2 font-bold ${
                                                hasCow
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B] opacity-55'
                                            }`}
                                        >
                                            Stall {pos} {hasCow ? '🐄' : ''}
                                        </div>
                                    );
                                })}
                            </div>

                            <div
                                className={`rounded-lg border p-2 text-xs font-mono font-bold ${
                                    manualCowRes.ok
                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                        : 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                }`}
                            >
                                {manualCowRes.ok
                                    ? `✅ ALL COWS HAPPY (gap >= ${activeCowGap}) | Best Min Gap = ${curCow.best}`
                                    : `❌ NOT ENOUGH ROOM (placed ${manualCowRes.placed.length}/${cowsK})`}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Application</th>
                                    <th className="px-3 py-1.5 font-semibold">Binary Search Trick</th>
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
