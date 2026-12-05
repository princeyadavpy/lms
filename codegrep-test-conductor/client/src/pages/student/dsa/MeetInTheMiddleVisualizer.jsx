import React, { useState } from 'react';
import {
    Check,
    Copy,
    GitMerge,
    Search,
    Sparkles,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '// Meet in the Middle: O(2^(N/2) * log(2^(N/2)))',
    'vector<int> leftSums  = getSubsetSums(arr, 0, N/2);',
    'vector<int> rightSums = getSubsetSums(arr, N/2, N);',
    'sort(rightSums.begin(), rightSums.end());',
    '',
    'for (int ls : leftSums) {',
    '    int need = target - ls;',
    '    if (binary_search(rightSums.begin(), rightSums.end(), need))',
    '        return true; // 15 - 3 = 12 FOUND!',
    '}',
];

const LEFT_SUMS = [0, 3, 5, 8];
const RIGHT_SUMS = [0, 8, 12, 20];

const QUICK_REF_ROWS = [
    { metric: 'Brute Force (N=40)', detail: '2⁴⁰ ≈ 1,099,511,627,776 ops (Time Limit Exceeded!)' },
    { metric: 'Meet in the Middle', detail: '2²⁰ ≈ 1,048,576 ops per half (~1,000,000x faster!)' },
    { metric: 'Lookup Step', detail: 'Sort Right sums, then binary-search (target - leftSum)' },
];

export default function MeetInTheMiddleVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [selectedLeft, setSelectedLeft] = useState(3);
    const target = 15;
    const [traceLogs, setTraceLogs] = useState([
        'Array [3, 5, 8, 12], target = 15. Click any Left Sum to binary-search (15 - leftSum) in Right Sums!',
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

    const need = target - selectedLeft;
    const found = RIGHT_SUMS.includes(need);

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 10.9
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <GitMerge className="w-3.5 h-3.5" />
                        Meet in the Middle (2ⁿ → 2^(n/2))
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ meet_in_middle.cpp</span>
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

                    <pre className="p-3 text-[11.5px] leading-5 font-mono overflow-x-auto text-slate-200 flex-1">
                        {CODE_LINES.map((line, i) => (
                            <div key={i} className="flex gap-3">
                                <span className="w-4 text-right select-none text-slate-600">{i + 1}</span>
                                <span className={line.includes('binary_search') ? 'text-[#2DD4BF]' : ''}>{line || ' '}</span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3 text-xs font-mono">
                            <span>
                                Array: <b>[3, 5 | 8, 12]</b>, Target = <b>15</b>
                            </span>
                            <span
                                className={`inline-flex items-center gap-1 px-2.5 py-1 rounded font-bold ${
                                    found
                                        ? 'bg-[#ECFDF5] text-[#047857] dark:bg-emerald-950/30 dark:text-emerald-300'
                                        : 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300'
                                }`}
                            >
                                {found ? <Sparkles className="w-3.5 h-3.5" /> : <Search className="w-3.5 h-3.5" />}
                                15 - {selectedLeft} = {need} → {found ? 'MATCH IN RIGHT!' : 'Not in Right'}
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                            <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/60 dark:bg-[#0D181B] p-2.5">
                                <div className="text-[11px] font-mono font-bold text-[#134E4A] dark:text-[#2DD4BF] mb-1.5">
                                    Left Half [3, 5] Subset Sums (Click):
                                </div>
                                <div className="grid grid-cols-4 gap-1.5">
                                    {LEFT_SUMS.map((ls) => (
                                        <button
                                            key={ls}
                                            type="button"
                                            onClick={() => {
                                                setSelectedLeft(ls);
                                                const n = target - ls;
                                                appendTrace(
                                                    `Left=${ls}: binary_search(Right, ${target}-${ls}=${n}) -> ${
                                                        RIGHT_SUMS.includes(n) ? 'FOUND!' : 'Miss'
                                                    }`
                                                );
                                            }}
                                            className={`py-1.5 rounded border font-mono text-xs font-bold ${
                                                ls === selectedLeft
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] dark:border-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22]'
                                            }`}
                                        >
                                            {ls}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/60 dark:bg-[#0D181B] p-2.5">
                                <div className="text-[11px] font-mono font-bold text-[#134E4A] dark:text-[#2DD4BF] mb-1.5">
                                    Right Half [8, 12] Sorted Sums:
                                </div>
                                <div className="grid grid-cols-4 gap-1.5">
                                    {RIGHT_SUMS.map((rs) => (
                                        <div
                                            key={rs}
                                            className={`py-1.5 rounded border text-center font-mono text-xs font-bold ${
                                                rs === need
                                                    ? 'border-emerald-500 bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22]'
                                            }`}
                                        >
                                            {rs}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Approach</th>
                                    <th className="px-3 py-1.5 font-semibold">Operations (N = 40)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.metric}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.metric}</td>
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
