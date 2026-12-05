import React, { useState } from 'react';
import {
    AlertTriangle,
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
    'int maxWindowSum(int arr[], int n, int k) {',
    '    int winSum = 0;',
    '    for (int i = 0; i < k; i++) winSum += arr[i];',
    '    int best = winSum;',
    '    for (int r = k; r < n; r++) {',
    '        winSum += arr[r] - arr[r - k]; // Slide in O(1)!',
    '        if (winSum > best) best = winSum;',
    '    }',
    '    return best;',
    '}',
];

const DATA = [4, 2, 7, 1, 9, 3, 6];

const QUICK_REF_ROWS = [
    {
        approach: 'Brute Force Nested Loop',
        formula: 'Re-sum all k items every step',
        complexity: 'O(N × k)',
    },
    {
        approach: 'Sliding Window',
        formula: 'winSum += arr[r] - arr[r - k]',
        complexity: 'O(N) — 1 add + 1 sub per slide',
    },
];

export default function SlidingWindowVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [k, setK] = useState(3);
    const [startIdx, setStartIdx] = useState(0);
    const [bruteTrap, setBruteTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Sliding Window loaded on [4, 2, 7, 1, 9, 3, 6] with k = 3.',
        'Initial window [0..2] sum = 4 + 2 + 7 = 13.',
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

    const maxStart = DATA.length - k;
    const clampedStart = Math.min(startIdx, maxStart);
    const currentSum = DATA.slice(clampedStart, clampedStart + k).reduce((a, b) => a + b, 0);

    let bestSum = -Infinity;
    for (let s = 0; s <= clampedStart; s++) {
        const val = DATA.slice(s, s + k).reduce((a, b) => a + b, 0);
        if (val > bestSum) bestSum = val;
    }

    const handleSlide = () => {
        setBruteTrap(false);
        if (clampedStart >= maxStart) {
            setStartIdx(0);
            const s0 = DATA.slice(0, k).reduce((a, b) => a + b, 0);
            appendTrace(`Restarted window at [0..${k - 1}] with sum = ${s0}.`);
            return;
        }
        const next = clampedStart + 1;
        const outVal = DATA[clampedStart];
        const inVal = DATA[next + k - 1];
        const nextSum = currentSum - outVal + inVal;
        setStartIdx(next);
        appendTrace(`Slide [${next}..${next + k - 1}]: ${currentSum} - ${outVal} (out) + ${inVal} (in) = ${nextSum}.`);
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 2.10
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <MoveHorizontal className="w-3.5 h-3.5" />
                        Sliding Window Technique (Fixed-Size Window k)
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
                                &gt;_ sliding_window.cpp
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
                            const isError = bruteTrap && lineNum === 9;
                            const isActive = !bruteTrap && lineNum === (clampedStart === 0 ? 6 : 9);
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
                        <span>Window k = {k}</span>
                        <span className="text-[#2DD4BF]">Best Sum = {bestSum}</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                                {[2, 3, 4].map((size) => (
                                    <button
                                        key={size}
                                        type="button"
                                        onClick={() => {
                                            setK(size);
                                            setStartIdx(0);
                                            setBruteTrap(false);
                                            appendTrace(`Window size set to k = ${size}.`);
                                        }}
                                        className={`font-mono text-xs px-2.5 py-1 rounded-lg border ${
                                            k === size
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        k = {size}
                                    </button>
                                ))}
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={handleSlide}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <SkipForward className="w-3.5 h-3.5" />
                                    {clampedStart >= maxStart ? 'Restart' : 'Slide Next ▶'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setStartIdx(0);
                                        setBruteTrap(false);
                                        appendTrace('Reset window to [0..' + (k - 1) + '].');
                                    }}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !bruteTrap;
                                        setBruteTrap(next);
                                        appendTrace(
                                            next
                                                ? 'TRAP: Re-summing k elements inside every step degrades to O(N×k) instead of O(N)!'
                                                : 'Closed O(N×k) trap.'
                                        );
                                    }}
                                    className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border ${
                                        bruteTrap
                                            ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    O(N·k) Trap
                                </button>
                            </div>
                        </div>

                        {/* Array Boxes with Window Frame */}
                        <div className="grid grid-cols-7 gap-1.5">
                            {DATA.map((val, idx) => {
                                const inWindow = idx >= clampedStart && idx < clampedStart + k;
                                return (
                                    <div
                                        key={`sw-${idx}`}
                                        className={`rounded-xl border p-2.5 text-center transition-all ${
                                            inWindow
                                                ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF] scale-[1.03]'
                                                : 'border-[#E2E8F0] bg-slate-50 text-[#475569] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#94A3B8]'
                                        }`}
                                    >
                                        <div className="font-mono text-[10px] opacity-75">[{idx}]</div>
                                        <div className="font-mono text-base font-bold">{val}</div>
                                    </div>
                                );
                            })}
                        </div>

                        {bruteTrap ? (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">O(N·k) Nested Loop Trap:</span> Re-adding all{' '}
                                <span className="font-mono">k</span> elements wastes overlapping work. Subtracting the outgoing
                                element and adding the incoming element keeps every slide <span className="font-mono">O(1)</span>!
                            </div>
                        ) : (
                            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] px-3 py-2 font-mono text-xs flex flex-wrap items-center justify-between gap-2">
                                <span>
                                    Window [{clampedStart}..{clampedStart + k - 1}] Sum ={' '}
                                    <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">{currentSum}</span>
                                </span>
                                <span className="font-bold">Best Seen = {bestSum}</span>
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Approach</span>
                            <span className="col-span-5">Update Rule</span>
                            <span className="col-span-3">Complexity</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.approach} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.approach}
                                    </span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">{row.formula}</span>
                                    <span className="col-span-3 font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        {row.complexity}
                                    </span>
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
                            &gt;_ DSA Module 2.10 Sliding Window Trace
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
