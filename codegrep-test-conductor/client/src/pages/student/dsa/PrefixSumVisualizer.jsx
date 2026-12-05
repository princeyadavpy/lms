import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Sigma,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int main() {',
    '    int arr[6] = {3, 1, 4, 2, 5, 2};',
    '    int pref[6];',
    '    pref[0] = arr[0];',
    '    for (int i = 1; i < 6; i++) pref[i] = pref[i - 1] + arr[i];',
    '',
    '    int L = 1, R = 4;',
    '    int rangeSum = (L == 0) ? pref[R] : pref[R] - pref[L - 1];',
    '    cout << rangeSum << endl; // O(1) query!',
    '    return 0;',
    '}',
];

const BASE_ARR = [3, 1, 4, 2, 5, 2];
const PREFIX_ARR = BASE_ARR.reduce((acc, val, idx) => {
    acc.push(idx === 0 ? val : acc[idx - 1] + val);
    return acc;
}, []);

const QUICK_REF_ROWS = [
    {
        step: 'Build Prefix Array',
        formula: 'pref[i] = pref[i - 1] + arr[i]',
        complexity: 'O(N) once',
    },
    {
        step: 'Range Query [L..R]',
        formula: 'pref[R] - pref[L - 1] (or pref[R] if L == 0)',
        complexity: 'O(1) per query',
    },
];

export default function PrefixSumVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [rangeL, setRangeL] = useState(1);
    const [rangeR, setRangeR] = useState(4);
    const [offByOneTrap, setOffByOneTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Prefix array built: pref = [3, 4, 8, 10, 15, 17].',
        'Query [1..4] = pref[4] (15) - pref[0] (3) = 12 in O(1)!',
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

    const L = Math.max(0, Math.min(5, rangeL));
    const R = Math.max(L, Math.min(5, rangeR));
    const correctSum = L === 0 ? PREFIX_ARR[R] : PREFIX_ARR[R] - PREFIX_ARR[L - 1];
    const buggySum = PREFIX_ARR[R] - PREFIX_ARR[L];

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 2.11
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Sigma className="w-3.5 h-3.5" />
                        Prefix Sum &amp; Subarrays (O(1) Range Queries)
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
                                &gt;_ prefix_sum.cpp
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
                            const isError = offByOneTrap && lineNum === 11;
                            const isActive = !offByOneTrap && lineNum === 11;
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
                        <span>Query [{L}..{R}]</span>
                        <span className="text-[#2DD4BF]">Sum = {correctSum}</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-3">
                                <label className="text-xs font-semibold flex items-center gap-1.5">
                                    <span>L:</span>
                                    <input
                                        type="number"
                                        min={0}
                                        max={5}
                                        value={L}
                                        onChange={(e) => {
                                            const val = Math.max(0, Math.min(5, Number(e.target.value) || 0));
                                            setRangeL(val);
                                            if (val > R) setRangeR(val);
                                            setOffByOneTrap(false);
                                        }}
                                        className="w-14 px-2 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] font-mono text-xs"
                                    />
                                </label>
                                <label className="text-xs font-semibold flex items-center gap-1.5">
                                    <span>R:</span>
                                    <input
                                        type="number"
                                        min={L}
                                        max={5}
                                        value={R}
                                        onChange={(e) => {
                                            const val = Math.max(L, Math.min(5, Number(e.target.value) || 0));
                                            setRangeR(val);
                                            setOffByOneTrap(false);
                                        }}
                                        className="w-14 px-2 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] font-mono text-xs"
                                    />
                                </label>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    const next = !offByOneTrap;
                                    setOffByOneTrap(next);
                                    appendTrace(
                                        next
                                            ? `TRAP: Using pref[R] - pref[L] gave ${buggySum} instead of ${correctSum} (missed arr[${L}])!`
                                            : 'Restored correct formula pref[R] - pref[L - 1].'
                                    );
                                }}
                                className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                    offByOneTrap
                                        ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                <AlertTriangle className="w-3.5 h-3.5" />
                                Off-by-One pref[L] Trap
                            </button>
                        </div>

                        {/* Original Array */}
                        <div className="space-y-1">
                            <div className="text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8]">
                                Original Array arr[0..5]
                            </div>
                            <div className="grid grid-cols-6 gap-2">
                                {BASE_ARR.map((val, idx) => {
                                    const inRange = idx >= L && idx <= R;
                                    return (
                                        <div
                                            key={`base-${idx}`}
                                            className={`rounded-xl border p-2 text-center ${
                                                inRange
                                                    ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] bg-slate-50 text-[#475569] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#94A3B8]'
                                            }`}
                                        >
                                            <div className="font-mono text-[10px]">arr[{idx}]</div>
                                            <div className="font-mono text-sm font-bold">{val}</div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Prefix Array */}
                        <div className="space-y-1">
                            <div className="text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8]">
                                Prefix Sum Array pref[0..5]
                            </div>
                            <div className="grid grid-cols-6 gap-2">
                                {PREFIX_ARR.map((val, idx) => {
                                    const isR = idx === R;
                                    const isLMinus1 = L > 0 && idx === L - 1;
                                    return (
                                        <div
                                            key={`pref-${idx}`}
                                            className={`rounded-xl border p-2 text-center ${
                                                isR
                                                    ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                    : isLMinus1
                                                      ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                      : 'border-[#E2E8F0] bg-slate-50 text-[#475569] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#94A3B8]'
                                            }`}
                                        >
                                            <div className="font-mono text-[10px]">pref[{idx}]</div>
                                            <div className="font-mono text-sm font-bold">{val}</div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {offByOneTrap ? (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">Off-by-One Trap:</span> Subtracting{' '}
                                <span className="font-mono">pref[{L}]</span> gives{' '}
                                <span className="font-mono">{buggySum}</span> instead of{' '}
                                <span className="font-mono">{correctSum}</span> because it drops{' '}
                                <span className="font-mono">arr[{L}]</span>! Always subtract{' '}
                                <span className="font-mono">pref[L - 1]</span>.
                            </div>
                        ) : (
                            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] px-3 py-2 font-mono text-xs flex flex-wrap items-center justify-between gap-2">
                                <span>
                                    {L === 0
                                        ? `pref[${R}] = ${PREFIX_ARR[R]}`
                                        : `pref[${R}] (${PREFIX_ARR[R]}) - pref[${L - 1}] (${PREFIX_ARR[L - 1]})`}
                                </span>
                                <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                    Subarray Sum [{L}..{R}] = {correctSum}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Step</span>
                            <span className="col-span-5">Formula</span>
                            <span className="col-span-3">Complexity</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.step} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.step}
                                    </span>
                                    <span className="col-span-5 font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        {row.formula}
                                    </span>
                                    <span className="col-span-3 text-[#475569] dark:text-[#94A3B8]">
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
                            &gt;_ DSA Module 2.11 Prefix Sum &amp; Subarray Trace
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
