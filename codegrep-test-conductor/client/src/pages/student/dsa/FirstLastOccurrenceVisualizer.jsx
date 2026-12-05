import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Locate,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int findBound(int arr[], int n, int target, bool findFirst) {',
    '    int low = 0, high = n - 1, ans = -1;',
    '    while (low <= high) {',
    '        int mid = low + (high - low) / 2;',
    '        if (arr[mid] == target) {',
    '            ans = mid; // Save & KEEP SEARCHING!',
    '            if (findFirst) high = mid - 1; // Slide Left',
    '            else low = mid + 1;            // Slide Right',
    '        } else if (arr[mid] < target) low = mid + 1;',
    '        else high = mid - 1;',
    '    }',
    '    return ans;',
    '}',
];

const ARR = [2, 4, 8, 8, 8, 8, 12, 15];
const TARGET = 8;

const QUICK_REF_ROWS = [
    {
        bound: 'First Occurrence (Lower)',
        rule: 'ans = mid; high = mid - 1;',
        result: 'Index 2',
    },
    {
        bound: 'Last Occurrence (Upper)',
        rule: 'ans = mid; low = mid + 1;',
        result: 'Index 5',
    },
    {
        bound: 'Total Count',
        rule: 'Last - First + 1',
        result: '5 - 2 + 1 = 4 (O(log N))',
    },
];

export default function FirstLastOccurrenceVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [mode, setMode] = useState('first'); // 'first' | 'last'
    const [low, setLow] = useState(0);
    const [high, setHigh] = useState(ARR.length - 1);
    const [ans, setAns] = useState(-1);
    const [lastMid, setLastMid] = useState(null);
    const [done, setDone] = useState(false);
    const [earlyStopTrap, setEarlyStopTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Sorted Array with duplicates: [2, 4, 8, 8, 8, 8, 12, 15], target = 8.',
        'Click Step ▶ to find First Occurrence (index 2) or Last Occurrence (index 5)!',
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

    const resetSearch = (nextMode = mode) => {
        setMode(nextMode);
        setLow(0);
        setHigh(ARR.length - 1);
        setAns(-1);
        setLastMid(null);
        setDone(false);
        setEarlyStopTrap(false);
        appendTrace(`Reset (${nextMode === 'first' ? 'First' : 'Last'} Occurrence): low = 0, high = 7.`);
    };

    const handleStep = () => {
        setEarlyStopTrap(false);
        if (done || low > high) {
            resetSearch();
            return;
        }
        const mid = Math.floor(low + (high - low) / 2);
        setLastMid(mid);
        if (ARR[mid] === TARGET) {
            setAns(mid);
            if (mode === 'first') {
                const nextH = mid - 1;
                setHigh(nextH);
                if (low > nextH) setDone(true);
                appendTrace(`arr[${mid}] == 8 -> Saved ans = ${mid}, sliding LEFT (high = ${nextH}).`);
            } else {
                const nextL = mid + 1;
                setLow(nextL);
                if (nextL > high) setDone(true);
                appendTrace(`arr[${mid}] == 8 -> Saved ans = ${mid}, sliding RIGHT (low = ${nextL}).`);
            }
        } else if (ARR[mid] < TARGET) {
            const nextL = mid + 1;
            setLow(nextL);
            if (nextL > high) setDone(true);
            appendTrace(`arr[${mid}] (${ARR[mid]}) < 8 -> low = ${nextL}.`);
        } else {
            const nextH = mid - 1;
            setHigh(nextH);
            if (low > nextH) setDone(true);
            appendTrace(`arr[${mid}] (${ARR[mid]}) > 8 -> high = ${nextH}.`);
        }
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 6.4
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Locate className="w-3.5 h-3.5" />
                        First and Last Occurrence (Lower &amp; Upper Bounds)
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
                                &gt;_ first_last_occurrence.cpp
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
                            const isError = earlyStopTrap && lineNum === 9;
                            const isActive =
                                !earlyStopTrap && lineNum === (mode === 'first' ? 10 : 11);
                            return (
                                <div
                                    key={lineNum}
                                    style={
                                        isError
                                            ? {
                                                  backgroundColor: 'rgba(244, 63, 94, 0.16)',
                                                  borderLeft: '3px solid #FB7185',
                                              }
                                            : isActive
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
                        <span>Count(8) = 5 - 2 + 1 = 4</span>
                        <span className="text-[#2DD4BF]">ans = {ans}</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => resetSearch('first')}
                                    className={`text-xs font-medium px-2.5 py-1.5 rounded-lg border ${
                                        mode === 'first'
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    Find First (Lower Bound)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => resetSearch('last')}
                                    className={`text-xs font-medium px-2.5 py-1.5 rounded-lg border ${
                                        mode === 'last'
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    Find Last (Upper Bound)
                                </button>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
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
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !earlyStopTrap;
                                        setEarlyStopTrap(next);
                                        setLastMid(3);
                                        appendTrace(
                                            next
                                                ? 'TRAP: Stopping immediately on arr[3] == 8 returned index 3 instead of First Index 2!'
                                                : 'Cleared early-stop trap.'
                                        );
                                    }}
                                    className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border ${
                                        earlyStopTrap
                                            ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    Early-Stop Trap
                                </button>
                            </div>
                        </div>

                        {/* Array Boxes */}
                        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                            {ARR.map((val, idx) => {
                                const inRange = idx >= low && idx <= high;
                                const isMid = idx === lastMid;
                                const isAns = idx === ans;
                                return (
                                    <div
                                        key={`fl-${idx}`}
                                        className={`rounded-xl border p-2 text-center font-mono ${
                                            earlyStopTrap && idx === 3
                                                ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300'
                                                : isAns && done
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

                        {earlyStopTrap && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">
                                    Stopping Immediately on arr[mid] == target Returns Index 3 Instead of First Index 2!
                                </span>{' '}
                                Always save <span className="font-mono">ans = mid</span> and keep sliding{' '}
                                <span className="font-mono">high = mid - 1</span> (or <span className="font-mono">low = mid + 1</span>)!
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Bound</span>
                            <span className="col-span-5">Update Rule</span>
                            <span className="col-span-3">Result</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.bound} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.bound}
                                    </span>
                                    <span className="col-span-5 font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        {row.rule}
                                    </span>
                                    <span className="col-span-3 text-[#475569] dark:text-[#94A3B8]">{row.result}</span>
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
                            &gt;_ DSA Module 6.4 First &amp; Last Occurrence Trace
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
