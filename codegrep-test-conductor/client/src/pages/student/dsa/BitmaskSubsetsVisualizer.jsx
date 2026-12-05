import React, { useState } from 'react';
import {
    Check,
    Copy,
    Grid,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '// Subset Generation via Bitmasks: O(N * 2^N), ZERO recursion!',
    'vector<string> items = {"A", "B", "C"};',
    'int N = items.size();',
    '',
    'for (int mask = 0; mask < (1 << N); mask++) {',
    '    cout << "{ ";',
    '    for (int j = 0; j < N; j++) {',
    '        if ((mask & (1 << j)) != 0)',
    '            cout << items[j] << " ";',
    '    }',
    '    cout << "}\\n";',
    '}',
];

const ITEMS = ['A', 'B', 'C'];

const QUICK_REF_ROWS = [
    { item: 'Total Subsets', detail: '1 << N = 2^N masks (for N=3: 000 through 111 = 8 subsets)' },
    { item: 'Bit Check', detail: '(mask & (1 << j)) != 0 picks item[j] into the cart' },
    { item: 'Complexity', detail: 'O(N · 2^N) time, O(1) extra recursion stack space!' },
];

export default function BitmaskSubsetsVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [mask, setMask] = useState(0);
    const [traceLogs, setTraceLogs] = useState([
        'items = ["A", "B", "C"], N = 3 -> 2³ = 8 masks (000..111). Click "Next Mask"!',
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

    const currentSubset = ITEMS.filter((_, j) => (mask & (1 << j)) !== 0);

    const handleNext = () => {
        const next = (mask + 1) % 8;
        setMask(next);
        const sub = ITEMS.filter((_, j) => (next & (1 << j)) !== 0);
        appendTrace(
            `mask = ${next} (${next.toString(2).padStart(3, '0')}) -> Subset { ${sub.join(', ')} }`
        );
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 10.4
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Grid className="w-3.5 h-3.5" />
                        Subset Generation Using Bitmasks (0 to 2ⁿ - 1)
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ bitmask_subsets.cpp</span>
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
                                <span className={line.includes('1 << j') ? 'text-[#2DD4BF]' : ''}>{line || ' '}</span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <div className="text-xs font-mono">
                                mask = <b>{mask}</b> ({mask.toString(2).padStart(3, '0')}) → Subset:{' '}
                                <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                    {`{ ${currentSubset.join(', ')} }`}
                                </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={handleNext}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <Play className="w-3.5 h-3.5" /> Next Mask (mask++)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setMask(0);
                                        appendTrace('Reset mask = 0 (000) -> {}.');
                                    }}
                                    className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                </button>
                            </div>
                        </div>

                        {/* Bit-to-Item Switches */}
                        <div className="grid grid-cols-3 gap-2 mb-3">
                            {ITEMS.map((item, j) => {
                                const on = (mask & (1 << j)) !== 0;
                                return (
                                    <div
                                        key={item}
                                        className={`rounded-lg border p-2 text-center font-mono ${
                                            on
                                                ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] dark:border-[#2DD4BF]'
                                                : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/50 dark:bg-[#0D181B]'
                                        }`}
                                    >
                                        <div className="text-[10px]">
                                            bit {j} (1&lt;&lt;{j}={1 << j})
                                        </div>
                                        <div className="text-sm font-bold mt-0.5">
                                            {on ? `1 -> Pick '${item}'` : `0 -> Skip '${item}'`}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* All 8 Masks Grid */}
                        <div className="grid grid-cols-4 gap-1.5 font-mono text-[11px]">
                            {[0, 1, 2, 3, 4, 5, 6, 7].map((m) => {
                                const sub = ITEMS.filter((_, j) => (m & (1 << j)) !== 0);
                                return (
                                    <button
                                        key={m}
                                        type="button"
                                        onClick={() => {
                                            setMask(m);
                                            appendTrace(`Jumped to mask=${m} (${m.toString(2).padStart(3, '0')}) -> {${sub.join(', ')}}`);
                                        }}
                                        className={`rounded border px-2 py-1 text-left ${
                                            m === mask
                                                ? 'border-[#047857] bg-[#ECFDF5] font-bold dark:bg-[#134E4A] dark:border-[#2DD4BF]'
                                                : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0D181B]'
                                        }`}
                                    >
                                        {m.toString(2).padStart(3, '0')} → {`{${sub.join(',')}}`}
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Concept</th>
                                    <th className="px-3 py-1.5 font-semibold">Bitmask Rule</th>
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
