import React, { useState } from 'react';
import {
    Check,
    Copy,
    RotateCcw,
    SkipForward,
    Split,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int ternarySearch(int a[], int low, int high, int target) {',
    '    while (low <= high) {',
    '        int mid1 = low + (high - low) / 3;',
    '        int mid2 = high - (high - low) / 3;',
    '        if (a[mid1] == target) return mid1;',
    '        if (a[mid2] == target) return mid2;',
    '        if (target < a[mid1]) high = mid1 - 1;      // Left 1/3',
    '        else if (target > a[mid2]) low = mid2 + 1;  // Right 1/3',
    '        else { low = mid1 + 1; high = mid2 - 1; }   // Middle 1/3',
    '    }',
    '    return -1;',
    '}',
];

const ARR = [5, 12, 19, 24, 31, 38, 45, 52, 60];

const QUICK_REF_ROWS = [
    {
        algo: 'Binary Search',
        splits: '2 halves (1 comparison/step)',
        cost: '~log₂ N (fewer comparisons on sorted arrays!)',
    },
    {
        algo: 'Ternary Search',
        splits: '3 thirds (2 comparisons/step)',
        cost: '~2 log₃ N ≈ 1.26 log₂ N (best for unimodal peaks!)',
    },
];

export default function TernarySearchVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [target, setTarget] = useState(38);
    const [low, setLow] = useState(0);
    const [high, setHigh] = useState(ARR.length - 1);
    const [comps, setComps] = useState(0);
    const [foundIdx, setFoundIdx] = useState(null);
    const [done, setDone] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Ternary Search on 9 sorted elements: [5, 12, 19, 24, 31, 38, 45, 52, 60].',
        'Click Step ▶ to split into Left 1/3, Middle 1/3, and Right 1/3!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
        if (onLog) onLog(msg);
    };

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(CODE_LINES.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const resetSearch = (nextTarget = target) => {
        setTarget(nextTarget);
        setLow(0);
        setHigh(ARR.length - 1);
        setComps(0);
        setFoundIdx(null);
        setDone(false);
        appendTrace(`Reset Ternary Search for target ${nextTarget}: low = 0, high = 8.`);
    };

    const mid1 = Math.floor(low + (high - low) / 3);
    const mid2 = Math.floor(high - (high - low) / 3);

    const handleStep = () => {
        if (done || low > high) {
            resetSearch();
            return;
        }
        if (ARR[mid1] === target) {
            setComps((c) => c + 1);
            setFoundIdx(mid1);
            setDone(true);
            appendTrace(`FOUND ${target} at mid1 = ${mid1} (${comps + 1} comparisons).`);
            return;
        }
        if (ARR[mid2] === target) {
            setComps((c) => c + 2);
            setFoundIdx(mid2);
            setDone(true);
            appendTrace(`FOUND ${target} at mid2 = ${mid2} (${comps + 2} comparisons).`);
            return;
        }
        setComps((c) => c + 2);
        if (target < ARR[mid1]) {
            const nextH = mid1 - 1;
            setHigh(nextH);
            if (low > nextH) setDone(true);
            appendTrace(`${target} < a[${mid1}] (${ARR[mid1]}) -> Left 1/3 [0..${nextH}].`);
        } else if (target > ARR[mid2]) {
            const nextL = mid2 + 1;
            setLow(nextL);
            if (nextL > high) setDone(true);
            appendTrace(`${target} > a[${mid2}] (${ARR[mid2]}) -> Right 1/3 [${nextL}..${high}].`);
        } else {
            const nextL = mid1 + 1;
            const nextH = mid2 - 1;
            setLow(nextL);
            setHigh(nextH);
            if (nextL > nextH) setDone(true);
            appendTrace(`${target} between mid1 & mid2 -> Middle 1/3 [${nextL}..${nextH}].`);
        }
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 6.6
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Split className="w-3.5 h-3.5" />
                        Ternary Search (mid1 &amp; mid2 — 3-Way Split)
                    </span>
                </div>
            </div>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ ternary_search.cpp
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B1416] text-[#2DD4BF] border border-[#1E2E33]">
                                C++17
                            </span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-[#18282D] hover:bg-[#1E3238] text-slate-200 border border-[#1E2E33] transition-colors"
                            >
                                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    <div className="py-2.5 text-[11.5px] leading-relaxed font-mono overflow-x-auto flex-1">
                        {CODE_LINES.map((line, index) => {
                            const lineNum = index + 1;
                            const isActive = lineNum === 6 || lineNum === 7;
                            return (
                                <div
                                    key={lineNum}
                                    style={
                                        isActive
                                            ? {
                                                  backgroundColor: 'rgba(45, 212, 191, 0.14)',
                                                  borderLeft: '3px solid #2DD4BF',
                                              }
                                            : { borderLeft: '3px solid transparent' }
                                    }
                                    className="flex items-start px-3 py-0.5"
                                >
                                    <span className="w-6 shrink-0 select-none text-right pr-3 text-slate-500">
                                        {lineNum}
                                    </span>
                                    <span className="whitespace-pre text-slate-200">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="px-3 py-2 bg-[#111E22] border-t border-[#1E2E33] flex items-center justify-between text-[11px] font-mono text-slate-400">
                        <span>mid1={mid1} | mid2={mid2}</span>
                        <span className="text-[#2DD4BF]">Comparisons: {comps}</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                                {[38, 12, 52, 99].map((val) => (
                                    <button
                                        key={val}
                                        type="button"
                                        onClick={() => resetSearch(val)}
                                        className={`font-mono text-xs px-2.5 py-1 rounded-lg border ${
                                            target === val
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        Find {val}
                                    </button>
                                ))}
                            </div>

                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={handleStep}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <SkipForward className="w-3.5 h-3.5" />
                                    {done ? 'Restart' : 'Step ▶'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => resetSearch()}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>

                        {/* 9 Elements */}
                        <div className="grid grid-cols-9 gap-1">
                            {ARR.map((val, idx) => {
                                const inRange = idx >= low && idx <= high;
                                const isM1 = idx === mid1 && inRange;
                                const isM2 = idx === mid2 && inRange;
                                const isFound = idx === foundIdx;
                                return (
                                    <div
                                        key={`ts-${idx}`}
                                        className={`rounded-xl border p-1.5 text-center font-mono ${
                                            isFound
                                                ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/25 dark:text-[#2DD4BF]'
                                                : isM1 || isM2
                                                  ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-400/40 dark:bg-amber-400/15 dark:text-amber-300'
                                                  : inRange
                                                    ? 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                                    : 'opacity-35 border-slate-200 dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        <div className="text-[9px] font-bold h-3">
                                            {isM1 ? 'm1' : isM2 ? 'm2' : `[${idx}]`}
                                        </div>
                                        <div className="text-xs font-bold">{val}</div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Algorithm</span>
                            <span className="col-span-4">Splits</span>
                            <span className="col-span-5">Comparison Cost</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.algo} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.algo}
                                    </span>
                                    <span className="col-span-4 text-[#475569] dark:text-[#94A3B8]">{row.splits}</span>
                                    <span className="col-span-5 text-[#047857] dark:text-[#2DD4BF]">{row.cost}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="px-3 pb-3">
                <div className="rounded-xl border border-slate-200 dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-200 dark:border-[#1E2E33]">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                            <Terminal className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                            &gt;_ DSA Module 6.6 Ternary Search Trace
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#111E22] border border-slate-200 dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                            Real-Time Output
                        </span>
                    </div>
                    <div className="p-2.5 space-y-1 font-mono text-[11px] text-[#475569] dark:text-slate-300 max-h-28 overflow-y-auto">
                        {traceLogs.map((entry, idx) => (
                            <div key={`${idx}-${entry.slice(0, 16)}`} className="flex items-start gap-2">
                                <span className="text-[#047857] dark:text-[#2DD4BF] select-none">$</span>
                                <span>{entry}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
