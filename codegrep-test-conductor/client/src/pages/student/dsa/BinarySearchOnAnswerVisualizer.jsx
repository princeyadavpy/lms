import React, { useState } from 'react';
import {
    Check,
    Copy,
    Gauge,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    '#include <cmath>',
    'using namespace std;',
    '',
    'bool canFinish(int piles[], int n, int k, int H) {',
    '    int hrs = 0;',
    '    for (int i = 0; i < n; i++) hrs += (piles[i] + k - 1) / k;',
    '    return hrs <= H;',
    '}',
    'int minEatingSpeed(int piles[], int n, int H) {',
    '    int low = 1, high = 11, ans = 11;',
    '    while (low <= high) {',
    '        int mid = low + (high - low) / 2;',
    '        if (canFinish(piles, n, mid, H)) { ans = mid; high = mid - 1; }',
    '        else low = mid + 1;',
    '    }',
    '    return ans; // First True = 4!',
    '}',
];

const PILES = [3, 6, 7, 11];
const H_LIMIT = 8;
const SPEEDS = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];

function calcHours(k) {
    return PILES.reduce((sum, p) => sum + Math.ceil(p / k), 0);
}

const QUICK_REF_ROWS = [
    {
        step: 'Monotonic Space',
        detail: 'Speeds 1..11 map to [F, F, F, T, T, T, T, T, T, T, T]',
    },
    {
        step: 'canFinish(mid) == true',
        detail: 'Save ans = mid, shrink high = mid - 1 (try slower speed!)',
    },
    {
        step: 'canFinish(mid) == false',
        detail: 'Too slow! Raise low = mid + 1',
    },
];

export default function BinarySearchOnAnswerVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [low, setLow] = useState(1);
    const [high, setHigh] = useState(11);
    const [ans, setAns] = useState(11);
    const [lastMid, setLastMid] = useState(null);
    const [done, setDone] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Koko Eating Bananas: piles = [3, 6, 7, 11], H = 8 hours.',
        'Click Step Binary Search on k ▶ to find the First True speed!',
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

    const handleReset = () => {
        setLow(1);
        setHigh(11);
        setAns(11);
        setLastMid(null);
        setDone(false);
        appendTrace('Reset Answer Space: low = 1, high = 11.');
    };

    const handleStep = () => {
        if (done || low > high) {
            handleReset();
            return;
        }
        const mid = Math.floor(low + (high - low) / 2);
        const hrs = calcHours(mid);
        const ok = hrs <= H_LIMIT;
        setLastMid(mid);
        if (ok) {
            setAns(mid);
            const nextH = mid - 1;
            setHigh(nextH);
            if (low > nextH) setDone(true);
            appendTrace(`mid k = ${mid}: ${hrs} hrs <= 8 (TRUE) -> ans = ${mid}, high = ${nextH}.`);
        } else {
            const nextL = mid + 1;
            setLow(nextL);
            if (nextL > high) setDone(true);
            appendTrace(`mid k = ${mid}: ${hrs} hrs > 8 (FALSE) -> too slow! low = ${nextL}.`);
        }
    };

    const activeCppLine = done ? 17 : lastMid === null ? 11 : calcHours(lastMid) <= H_LIMIT ? 14 : 15;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 6.3
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Gauge className="w-3.5 h-3.5" />
                        Binary Search on Answer (Koko Eating Bananas)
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
                                &gt;_ bs_on_answer.cpp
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
                        <span className="text-[#2DD4BF]">Best k = {ans}</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handleStep}
                                    className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <SkipForward className="w-3.5 h-3.5" />
                                    {done ? 'Restart' : 'Step Binary Search on k ▶'}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Reset
                                </button>
                            </div>
                            <span className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                                Piles: [3, 6, 7, 11] | H = 8
                            </span>
                        </div>

                        {/* Monotonic Answer Space */}
                        <div className="grid grid-cols-6 sm:grid-cols-11 gap-1">
                            {SPEEDS.map((k) => {
                                const inRange = k >= low && k <= high;
                                const isMid = k === lastMid;
                                const ok = calcHours(k) <= H_LIMIT;
                                return (
                                    <div
                                        key={k}
                                        className={`rounded-lg border p-1.5 text-center font-mono transition-all ${
                                            isMid
                                                ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-400/40 dark:bg-amber-400/20 dark:text-amber-300 scale-105'
                                                : done && k === ans
                                                  ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/25 dark:text-[#2DD4BF]'
                                                  : inRange
                                                    ? 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                                    : 'opacity-35 border-slate-200 dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        <div className="text-[11px] font-bold">k={k}</div>
                                        <div
                                            className={`text-[10px] font-bold ${
                                                ok ? 'text-emerald-600 dark:text-[#2DD4BF]' : 'text-rose-500'
                                            }`}
                                        >
                                            {ok ? 'T' : 'F'}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {lastMid !== null && (
                            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] px-3 py-2 font-mono text-xs flex flex-wrap items-center justify-between gap-2">
                                <span>
                                    At k = {lastMid}: {PILES.map((p) => `⌈${p}/${lastMid}⌉=${Math.ceil(p / lastMid)}`).join(' + ')} ={' '}
                                    <span className="font-bold">{calcHours(lastMid)} hrs</span>
                                </span>
                                <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                    {done ? `Answer = ${ans}` : `ans = ${ans}`}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Condition</span>
                            <span className="col-span-8">Binary Search Action</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.step} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-mono font-semibold text-[#047857] dark:text-[#2DD4BF]">
                                        {row.step}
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
                            &gt;_ DSA Module 6.3 Binary Search on Answer Trace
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
