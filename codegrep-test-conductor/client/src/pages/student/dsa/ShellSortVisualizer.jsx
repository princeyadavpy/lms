import React, { useState } from 'react';
import {
    Check,
    Copy,
    MoveHorizontal,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'void shellSort(int a[], int n) {',
    '    for (int gap = n / 2; gap > 0; gap /= 2) {',
    '        for (int i = gap; i < n; i++) {',
    '            int temp = a[i], j = i;',
    '            while (j >= gap && a[j - gap] > temp) {',
    '                a[j] = a[j - gap]; j -= gap;',
    '            }',
    '            a[j] = temp;',
    '        }',
    '    }',
    '}',
];

const INITIAL_ARR = [35, 33, 42, 10, 14, 19, 27, 44];
const GAPS = [4, 2, 1];

function applyGapPass(arr, gap) {
    const a = [...arr];
    let shifts = 0;
    for (let i = gap; i < a.length; i++) {
        const temp = a[i];
        let j = i;
        while (j >= gap && a[j - gap] > temp) {
            a[j] = a[j - gap];
            j -= gap;
            shifts++;
        }
        a[j] = temp;
    }
    return { arr: a, shifts };
}

const QUICK_REF_ROWS = [
    {
        gap: 'gap = 4 -> 2',
        purpose: 'Far-apart elements leap close to home early',
    },
    {
        gap: 'gap = 1 (Final)',
        purpose: 'Standard Insertion Sort finishes with minimal shifts (~O(N log² N))',
    },
];

export default function ShellSortVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [arr, setArr] = useState(INITIAL_ARR);
    const [gapIdx, setGapIdx] = useState(0); // 0..3 (3 = sorted)
    const [lastShifts, setLastShifts] = useState(0);

    const [traceLogs, setTraceLogs] = useState([
        'Shell Sort ready on [35, 33, 42, 10, 14, 19, 27, 44].',
        'Click Step Gap Pass ▶ to run gap = 4 -> gap = 2 -> gap = 1!',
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
        setArr(INITIAL_ARR);
        setGapIdx(0);
        setLastShifts(0);
        appendTrace('Reset Shell Sort.');
    };

    const handleStep = () => {
        if (gapIdx >= GAPS.length) {
            handleReset();
            return;
        }
        const g = GAPS[gapIdx];
        const res = applyGapPass(arr, g);
        setArr(res.arr);
        setLastShifts(res.shifts);
        setGapIdx(gapIdx + 1);
        appendTrace(`Pass gap = ${g}: ${res.shifts} jump shifts -> [${res.arr.join(', ')}].`);
    };

    const activeGap = gapIdx < GAPS.length ? GAPS[gapIdx] : 1;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 7.10
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <MoveHorizontal className="w-3.5 h-3.5" />
                        Shell Sort (Diminishing Gap Jumps: 4 → 2 → 1)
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
                                &gt;_ shell_sort.cpp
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
                            const isActive = lineNum === 5 || lineNum === 9;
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
                        <span>Next Gap = {activeGap}</span>
                        <span className="text-[#2DD4BF]">Last Shifts: {lastShifts}</span>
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
                                    {gapIdx >= GAPS.length ? 'Restart' : `Run gap = ${activeGap} ▶`}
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
                            <span className="font-mono text-xs text-[#047857] dark:text-[#2DD4BF]">
                                {gapIdx >= GAPS.length ? 'Sorted!' : `Comparing pairs (i, i - ${activeGap})`}
                            </span>
                        </div>

                        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                            {arr.map((v, idx) => {
                                const groupColor = idx % activeGap === 0;
                                return (
                                    <div
                                        key={`sh-${idx}-${v}`}
                                        className={`rounded-xl border p-2 text-center font-mono ${
                                            gapIdx >= GAPS.length
                                                ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                : groupColor
                                                  ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                  : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                        }`}
                                    >
                                        <div className="text-[10px] opacity-70">[{idx}]</div>
                                        <div className="text-sm font-bold">{v}</div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Gap Phase</span>
                            <span className="col-span-8">Why It Accelerates Insertion Sort</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.gap} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-mono font-semibold text-[#047857] dark:text-[#2DD4BF]">
                                        {row.gap}
                                    </span>
                                    <span className="col-span-8 text-[#475569] dark:text-[#94A3B8]">{row.purpose}</span>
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
                            &gt;_ DSA Module 7.10 Shell Sort Trace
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
