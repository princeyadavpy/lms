import React, { useEffect, useState } from 'react';
import {
    Check,
    Copy,
    GitMerge,
    Pause,
    Play,
    RotateCcw,
    Scissors,
    SlidersHorizontal,
    Terminal,
} from 'lucide-react';

const PAIR_PRESETS = [
    { id: 'p1', label: '[1, 3] & [2]', a: [1, 3], b: [2] },
    { id: 'p2', label: '[1, 2] & [3, 4]', a: [1, 2], b: [3, 4] },
    { id: 'p3', label: '[1,3,8,9,15] & [7,11,18,19,21,25]', a: [1, 3, 8, 9, 15], b: [7, 11, 18, 19, 21, 25] },
];

const TESTER_PRESETS = [
    ...PAIR_PRESETS,
    { id: 'p4', label: 'Edge: [] & [5]', a: [], b: [5] },
];

const QUICK_REF_ROWS = [
    { item: 'Merge Approach', detail: 'O(m + n) Time, O(m + n) Space — zip both arrays then pick middle' },
    { item: 'Binary Search Cut', detail: 'O(log(min(m, n))) Time, O(1) Space — binary search cut on shorter array' },
    { item: 'Valid Cut Rule', detail: 'maxLeftA <= minRightB && maxLeftB <= minRightA' },
    { item: 'Median Formula', detail: 'Odd: max(leftA, leftB) | Even: (max(leftA, leftB) + min(rightA, rightB)) / 2' },
];

function fmtBound(val) {
    if (val === -Infinity) return '-∞';
    if (val === Infinity) return '+∞';
    return String(val);
}

function buildMergeTrace(a, b) {
    const steps = [];
    const merged = [];
    let i = 0;
    let j = 0;
    while (i < a.length && j < b.length) {
        if (a[i] <= b[j]) {
            merged.push(a[i]);
            i += 1;
        } else {
            merged.push(b[j]);
            j += 1;
        }
        steps.push({ i, j, merged: [...merged], msg: `Merged [${merged.join(', ')}]` });
    }
    while (i < a.length) {
        merged.push(a[i]);
        i += 1;
        steps.push({ i, j, merged: [...merged], msg: `Merged [${merged.join(', ')}]` });
    }
    while (j < b.length) {
        merged.push(b[j]);
        j += 1;
        steps.push({ i, j, merged: [...merged], msg: `Merged [${merged.join(', ')}]` });
    }
    return steps;
}

function evalCut(a, b, cutA) {
    const m = a.length;
    const n = b.length;
    const half = Math.floor((m + n + 1) / 2);
    const cutB = half - cutA;
    const leftA = cutA === 0 ? -Infinity : a[cutA - 1];
    const rightA = cutA === m ? Infinity : a[cutA];
    const leftB = cutB === 0 ? -Infinity : b[cutB - 1];
    const rightB = cutB === n ? Infinity : b[cutB];
    const ok1 = leftA <= rightB;
    const ok2 = leftB <= rightA;
    const isOdd = (m + n) % 2 === 1;
    const median = isOdd
        ? Math.max(leftA, leftB)
        : (Math.max(leftA, leftB) + Math.min(rightA, rightB)) / 2;
    let hint = 'PERFECT CUT! Both left maxima <= opposite right minima.';
    if (!ok1) hint = 'leftA is too big -> move cutA LEFT!';
    else if (!ok2) hint = 'leftB is too big -> move cutA RIGHT!';
    return { cutA, cutB, leftA, rightA, leftB, rightB, ok1, ok2, valid: ok1 && ok2, median, hint, isOdd };
}

function buildCutTrace(aIn, bIn) {
    const a = aIn.length <= bIn.length ? aIn : bIn;
    const b = aIn.length <= bIn.length ? bIn : aIn;
    const steps = [];
    let low = 0;
    let high = a.length;
    while (low <= high) {
        const cutA = Math.floor((low + high) / 2);
        const ev = evalCut(a, b, cutA);
        steps.push({ ...ev, low, high, a, b, msg: `cutA=${cutA}, cutB=${ev.cutB}: ${ev.hint}` });
        if (ev.valid) break;
        if (!ev.ok1) high = cutA - 1;
        else low = cutA + 1;
    }
    return steps;
}

export default function DsaMedianSortedArraysVisualizer() {
    const [activeTab, setActiveTab] = useState('merge'); // 'merge' | 'cut' | 'tester'
    const [copied, setCopied] = useState(false);

    // Tab 1 & 2 Preset
    const [pair, setPair] = useState(PAIR_PRESETS[2]);
    const [mergeStep, setMergeStep] = useState(0);
    const [isPlayingMerge, setIsPlayingMerge] = useState(false);

    const [cutStep, setCutStep] = useState(0);
    const [isPlayingCut, setIsPlayingCut] = useState(false);

    // Tab 3 Tester
    const [testerPair, setTesterPair] = useState(TESTER_PRESETS[2]);
    const [manualCutA, setManualCutA] = useState(2);

    const [traceLogs, setTraceLogs] = useState([
        'Median Cut ready! Find the balanced partition where left maxima <= right minima.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const mergeTrace = buildMergeTrace(pair.a, pair.b);
    const curMerge = mergeTrace[Math.min(mergeStep, mergeTrace.length - 1)];
    const mLen = curMerge.merged.length;
    const mergeDone = mergeStep >= mergeTrace.length - 1;
    const mergeMedian =
        mLen % 2 === 1
            ? curMerge.merged[Math.floor(mLen / 2)]
            : (curMerge.merged[mLen / 2 - 1] + curMerge.merged[mLen / 2]) / 2;

    const cutTrace = buildCutTrace(pair.a, pair.b);
    const curCut = cutTrace[Math.min(cutStep, cutTrace.length - 1)];

    const testerShort = testerPair.a.length <= testerPair.b.length ? testerPair.a : testerPair.b;
    const testerLong = testerPair.a.length <= testerPair.b.length ? testerPair.b : testerPair.a;
    const safeManualCutA = Math.min(manualCutA, testerShort.length);
    const curTester = evalCut(testerShort, testerLong, safeManualCutA);

    useEffect(() => {
        if (!isPlayingMerge || activeTab !== 'merge') return undefined;
        const t = setTimeout(() => {
            if (mergeStep >= mergeTrace.length - 1) {
                setIsPlayingMerge(false);
                return;
            }
            const next = mergeStep + 1;
            setMergeStep(next);
            appendTrace(mergeTrace[next].msg);
        }, 450);
        return () => clearTimeout(t);
    }, [isPlayingMerge, activeTab, mergeStep, mergeTrace]);

    useEffect(() => {
        if (!isPlayingCut || activeTab !== 'cut') return undefined;
        const t = setTimeout(() => {
            if (cutStep >= cutTrace.length - 1) {
                setIsPlayingCut(false);
                return;
            }
            const next = cutStep + 1;
            setCutStep(next);
            appendTrace(cutTrace[next].msg);
        }, 750);
        return () => clearTimeout(t);
    }, [isPlayingCut, activeTab, cutStep, cutTrace]);

    const codeLines = (() => {
        if (activeTab === 'merge') {
            return [
                '// Merge Approach: O(m + n)',
                'while (i < m && j < n) merged.push(a[i] <= b[j] ? a[i++] : b[j++]);',
                '// Append remaining elements...',
                'return (total % 2) ? merged[total/2] : (merged[mid-1]+merged[mid])/2.0;',
            ];
        }
        return [
            'int cutA = (low + high) / 2;',
            'int cutB = (m + n + 1) / 2 - cutA;',
            'if (leftA <= rightB && leftB <= rightA) return median;',
            'else if (leftA > rightB) high = cutA - 1; else low = cutA + 1;',
        ];
    })();

    const activeLine = (() => {
        if (activeTab === 'merge') return mergeDone ? 4 : 2;
        const ev = activeTab === 'cut' ? curCut : curTester;
        return ev.valid ? 3 : 4;
    })();

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const renderCutCard = (ev, arrA, arrB) => (
        <div className="space-y-2 text-xs font-mono">
            <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2">
                <div className="mb-1">
                    <strong>Array A (cutA={ev.cutA}):</strong>{' '}
                    [{arrA.slice(0, ev.cutA).join(', ')}] <span className="text-rose-500 font-bold">|</span> [{arrA.slice(ev.cutA).join(', ')}]
                </div>
                <div>
                    <strong>Array B (cutB={ev.cutB}):</strong>{' '}
                    [{arrB.slice(0, ev.cutB).join(', ')}] <span className="text-rose-500 font-bold">|</span> [{arrB.slice(ev.cutB).join(', ')}]
                </div>
            </div>

            <div className="grid grid-cols-2 gap-2">
                <div
                    className={`rounded-lg border p-2 ${
                        ev.ok1
                            ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                            : 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                    }`}
                >
                    leftA ({fmtBound(ev.leftA)}) &lt;= rightB ({fmtBound(ev.rightB)}) → {ev.ok1 ? '✅' : '❌'}
                </div>
                <div
                    className={`rounded-lg border p-2 ${
                        ev.ok2
                            ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                            : 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                    }`}
                >
                    leftB ({fmtBound(ev.leftB)}) &lt;= rightA ({fmtBound(ev.rightA)}) → {ev.ok2 ? '✅' : '❌'}
                </div>
            </div>

            <div
                className={`rounded-lg border p-2 font-bold ${
                    ev.valid
                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                        : 'border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300'
                }`}
            >
                {ev.valid ? `🎉 ${ev.hint} Median = ${ev.median}` : `⚡ ${ev.hint}`}
            </div>
        </div>
    );

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 7.10
                    </span>
                    {[
                        { id: 'merge', label: '1. Merge Way (Slow & Simple)', icon: <GitMerge className="w-3.5 h-3.5" /> },
                        { id: 'cut', label: '2. Smart Knife Cut (Binary Search)', icon: <Scissors className="w-3.5 h-3.5" /> },
                        { id: 'tester', label: '3. Playable Cut Tester (Try It!)', icon: <SlidersHorizontal className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingMerge(false);
                                setIsPlayingCut(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ median_two_arrays.cpp</span>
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
                    {activeTab === 'merge' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {PAIR_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setPair(p);
                                                setMergeStep(0);
                                                setCutStep(0);
                                                setIsPlayingMerge(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                pair.id === p.id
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
                                            const next = mergeStep >= mergeTrace.length - 1 ? 0 : mergeStep + 1;
                                            setMergeStep(next);
                                            appendTrace(mergeTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({mergeStep + 1}/{mergeTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingMerge((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingMerge ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingMerge(false);
                                            setMergeStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-1.5 mb-2 font-mono text-xs">
                                {curMerge.merged.map((v, idx) => {
                                    const isMid =
                                        mergeDone &&
                                        (mLen % 2 === 1
                                            ? idx === Math.floor(mLen / 2)
                                            : idx === mLen / 2 - 1 || idx === mLen / 2);
                                    return (
                                        <div
                                            key={idx}
                                            className={`px-2.5 py-1.5 rounded-lg border font-bold ${
                                                isMid
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            {v}
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
                                {mergeDone
                                    ? `Done in ${mergeTrace.length} merge steps! Median = ${mergeMedian}`
                                    : `Merging pointers i=${curMerge.i}, j=${curMerge.j}...`}
                            </div>
                        </div>
                    )}

                    {activeTab === 'cut' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {PAIR_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setPair(p);
                                                setCutStep(0);
                                                setIsPlayingCut(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                pair.id === p.id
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
                                            const next = cutStep >= cutTrace.length - 1 ? 0 : cutStep + 1;
                                            setCutStep(next);
                                            appendTrace(cutTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({cutStep + 1}/{cutTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingCut((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingCut ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingCut(false);
                                            setCutStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>
                            {renderCutCard(curCut, curCut.a, curCut.b)}
                        </div>
                    )}

                    {activeTab === 'tester' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap gap-1.5 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                {TESTER_PRESETS.map((p) => (
                                    <button
                                        key={p.id}
                                        type="button"
                                        onClick={() => {
                                            setTesterPair(p);
                                            setManualCutA(0);
                                        }}
                                        className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                            testerPair.id === p.id
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {p.label}
                                    </button>
                                ))}
                            </div>

                            <div className="flex items-center gap-2 text-xs font-mono mb-2.5">
                                <span>Slide cutA ({safeManualCutA}):</span>
                                <input
                                    type="range"
                                    min="0"
                                    max={testerShort.length}
                                    value={safeManualCutA}
                                    onChange={(e) => setManualCutA(Number(e.target.value))}
                                    className="flex-1"
                                />
                            </div>
                            {renderCutCard(curTester, testerShort, testerLong)}
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Concept</th>
                                    <th className="px-3 py-1.5 font-semibold">Rule &amp; Complexity</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.item}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.item}</td>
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
