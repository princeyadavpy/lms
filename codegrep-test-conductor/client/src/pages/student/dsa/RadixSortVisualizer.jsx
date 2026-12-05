import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Layers,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'void countingPass(int a[], int n, int exp) {',
    '    int out[8], cnt[10] = {0};',
    '    for (int i = 0; i < n; i++) cnt[(a[i] / exp) % 10]++;',
    '    for (int d = 1; d < 10; d++) cnt[d] += cnt[d - 1];',
    '    for (int i = n - 1; i >= 0; i--) // STABLE!',
    '        out[--cnt[(a[i] / exp) % 10]] = a[i];',
    '    for (int i = 0; i < n; i++) a[i] = out[i];',
    '}',
    'void radixSort(int a[], int n) {',
    '    for (int exp = 1; 802 / exp > 0; exp *= 10) countingPass(a, n, exp);',
    '}',
];

const INITIAL_ARR = [170, 45, 75, 90, 802, 24, 2, 66];

const QUICK_REF_ROWS = [
    {
        aspect: 'Pass Order',
        detail: 'Least Significant Digit (1s) -> 10s -> 100s',
    },
    {
        aspect: 'Stability Requirement',
        detail: 'Sub-sort MUST be stable so earlier digit order is preserved!',
    },
    {
        aspect: 'Complexity',
        detail: 'O(d · (N + k)) where d = digits, k = 10',
    },
];

export default function RadixSortVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [arr, setArr] = useState(INITIAL_ARR);
    const [passIdx, setPassIdx] = useState(0); // 0: ready, 1: 1s, 2: 10s, 3: 100s
    const [buckets, setBuckets] = useState(Array.from({ length: 10 }, () => []));
    const [unstableTrap, setUnstableTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Radix Sort ready on [170, 45, 75, 90, 802, 24, 2, 66].',
        'Click Step Digit Pass ▶ to bucket by 1s -> 10s -> 100s!',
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
        setPassIdx(0);
        setBuckets(Array.from({ length: 10 }, () => []));
        setUnstableTrap(false);
        appendTrace('Reset Radix Sort to initial array.');
    };

    const handleStepPass = () => {
        setUnstableTrap(false);
        if (passIdx >= 3) {
            handleReset();
            return;
        }
        const nextPass = passIdx + 1;
        const exp = Math.pow(10, nextPass - 1);
        const nextBuckets = Array.from({ length: 10 }, () => []);
        arr.forEach((num) => {
            const digit = Math.floor(num / exp) % 10;
            nextBuckets[digit].push(num);
        });
        const collected = nextBuckets.flat();
        setBuckets(nextBuckets);
        setArr(collected);
        setPassIdx(nextPass);
        appendTrace(`Pass ${nextPass} (${exp}s place): Collected [${collected.join(', ')}].`);
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 7.8
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Layers className="w-3.5 h-3.5" />
                        Radix Sort (Digit-by-Digit 0..9 Buckets)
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
                                &gt;_ radix_sort.cpp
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
                            const isError = unstableTrap && lineNum === 8;
                            const isActive = !unstableTrap && lineNum === (passIdx === 0 ? 13 : 9);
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
                        <span>Pass: {passIdx} / 3</span>
                        <span className="text-[#2DD4BF]">
                            {passIdx === 0 ? 'Ready' : passIdx === 1 ? '1s Place' : passIdx === 2 ? '10s Place' : '100s Place (Sorted)'}
                        </span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handleStepPass}
                                    className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <SkipForward className="w-3.5 h-3.5" />
                                    {passIdx >= 3 ? 'Restart' : 'Step Digit Pass ▶'}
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

                            <button
                                type="button"
                                onClick={() => {
                                    const next = !unstableTrap;
                                    setUnstableTrap(next);
                                    appendTrace(
                                        next
                                            ? 'TRAP: Unstable bucket collection scrambles earlier 1s/10s digits!'
                                            : 'Restored stable FIFO bucket collection.'
                                    );
                                }}
                                className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border ${
                                    unstableTrap
                                        ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                <AlertTriangle className="w-3.5 h-3.5" />
                                Unstable Sub-Sort Trap
                            </button>
                        </div>

                        {/* Array Row */}
                        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                            {arr.map((num, idx) => (
                                <div
                                    key={`rx-${idx}-${num}`}
                                    className={`rounded-lg border py-1.5 text-center font-mono text-xs font-bold ${
                                        passIdx === 3
                                            ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                            : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                    }`}
                                >
                                    {num}
                                </div>
                            ))}
                        </div>

                        {/* 0..9 Buckets */}
                        <div className="grid grid-cols-5 sm:grid-cols-10 gap-1">
                            {buckets.map((b, d) => (
                                <div
                                    key={`b-${d}`}
                                    className={`rounded-lg border p-1 min-h-[58px] text-center font-mono text-[10px] ${
                                        b.length > 0
                                            ? 'border-amber-300 bg-amber-50/70 dark:border-amber-400/30 dark:bg-amber-400/10'
                                            : 'border-[#E2E8F0] bg-slate-50/50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                    }`}
                                >
                                    <div className="font-bold opacity-70 mb-0.5">[{d}]</div>
                                    {b.map((v) => (
                                        <div key={v} className="font-bold text-[10px]">
                                            {v}
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>

                        {unstableTrap && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">
                                    Why Radix Sort MUST Use a Stable Sub-Sort:
                                </span>{' '}
                                If numbers with the same 10s digit (like <span className="font-mono">24</span> and{' '}
                                <span className="font-mono">2</span>) flip order during Pass 2, the 1s-digit work from Pass 1
                                is destroyed!
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Aspect</span>
                            <span className="col-span-8">Detail</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.aspect} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.aspect}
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
                            &gt;_ DSA Module 7.8 Radix Sort Trace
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
