import React, { useState } from 'react';
import {
    Check,
    Copy,
    RefreshCw,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int searchRotated(int a[], int n, int target) {',
    '    int low = 0, high = n - 1;',
    '    while (low <= high) {',
    '        int mid = low + (high - low) / 2;',
    '        if (a[mid] == target) return mid;',
    '        if (a[low] <= a[mid]) { // Left half is sorted!',
    '            if (target >= a[low] && target < a[mid]) high = mid - 1;',
    '            else low = mid + 1;',
    '        } else {                // Right half is sorted!',
    '            if (target > a[mid] && target <= a[high]) low = mid + 1;',
    '            else high = mid - 1;',
    '        }',
    '    }',
    '    return -1;',
    '}',
];

const ARR = [40, 50, 60, 70, 10, 20, 30];

const QUICK_REF_ROWS = [
    {
        rule: 'Key Property',
        detail: 'At least ONE half ([low..mid] or [mid..high]) is ALWAYS sorted!',
    },
    {
        rule: 'Complexity',
        detail: 'O(log N) time, O(1) space — halves search space every step',
    },
];

export default function RotatedSortedSearchVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [target, setTarget] = useState(20);
    const [low, setLow] = useState(0);
    const [high, setHigh] = useState(ARR.length - 1);
    const [lastMid, setLastMid] = useState(null);
    const [foundIdx, setFoundIdx] = useState(null);
    const [done, setDone] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Rotated Sorted Array: [40, 50, 60, 70, 10, 20, 30], target = 20.',
        'Click Step ▶ to identify the sorted half and narrow down in O(log N)!',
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
        setLastMid(null);
        setFoundIdx(null);
        setDone(false);
        appendTrace(`Reset Rotated Search for target ${nextTarget}: low = 0, high = 6.`);
    };

    const handleStep = () => {
        if (done || low > high) {
            resetSearch();
            return;
        }
        const mid = Math.floor(low + (high - low) / 2);
        setLastMid(mid);
        if (ARR[mid] === target) {
            setFoundIdx(mid);
            setDone(true);
            appendTrace(`FOUND target ${target} at index ${mid}!`);
            return;
        }
        if (ARR[low] <= ARR[mid]) {
            if (target >= ARR[low] && target < ARR[mid]) {
                const nextH = mid - 1;
                setHigh(nextH);
                if (low > nextH) setDone(true);
                appendTrace(`Left [${low}..${mid}] sorted & contains ${target} -> high = ${nextH}.`);
            } else {
                const nextL = mid + 1;
                setLow(nextL);
                if (nextL > high) setDone(true);
                appendTrace(`Left [${low}..${mid}] sorted, ${target} not inside -> jump right (low = ${nextL}).`);
            }
        } else {
            if (target > ARR[mid] && target <= ARR[high]) {
                const nextL = mid + 1;
                setLow(nextL);
                if (nextL > high) setDone(true);
                appendTrace(`Right [${mid}..${high}] sorted & contains ${target} -> low = ${nextL}.`);
            } else {
                const nextH = mid - 1;
                setHigh(nextH);
                if (low > nextH) setDone(true);
                appendTrace(`Right [${mid}..${high}] sorted, ${target} not inside -> jump left (high = ${nextH}).`);
            }
        }
    };

    const leftSorted = ARR[low] <= ARR[Math.floor(low + (high - low) / 2)];
    const activeCppLine = foundIdx !== null ? 8 : done ? 17 : leftSorted ? 10 : 13;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 6.5
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <RefreshCw className="w-3.5 h-3.5" />
                        Search in Rotated Sorted Array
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
                                &gt;_ rotated_search.cpp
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
                            const isActive = activeCppLine === lineNum;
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
                        <span>low={low} | high={high}</span>
                        <span className="text-[#2DD4BF]">
                            {foundIdx !== null ? `Found [${foundIdx}]` : done ? 'Not Found (-1)' : 'O(log N)'}
                        </span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                                {[20, 50, 60, 99].map((val) => (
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
                                        Target {val}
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

                        {/* Array Boxes */}
                        <div className="grid grid-cols-7 gap-1.5">
                            {ARR.map((val, idx) => {
                                const inRange = idx >= low && idx <= high;
                                const isMid = idx === lastMid;
                                const isFound = idx === foundIdx;
                                return (
                                    <div
                                        key={`rot-${idx}`}
                                        className={`rounded-xl border p-2 text-center font-mono ${
                                            isFound
                                                ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/25 dark:text-[#2DD4BF]'
                                                : isMid
                                                  ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-400/40 dark:bg-amber-400/15 dark:text-amber-300'
                                                  : inRange
                                                    ? 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                                    : 'opacity-35 border-slate-200 dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        <div className="text-[10px] opacity-70">[{idx}]</div>
                                        <div className="text-sm font-bold">{val}</div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Concept</span>
                            <span className="col-span-8">Why It Works</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.rule} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.rule}
                                    </span>
                                    <span className="col-span-8 text-[#475569] dark:text-[#94A3B8]">{row.detail}</span>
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
                            &gt;_ DSA Module 6.5 Rotated Sorted Search Trace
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
