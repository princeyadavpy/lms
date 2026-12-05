import React, { useState } from 'react';
import {
    BarChart3,
    Check,
    Copy,
    Play,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '// Choosing the Right Sorting Algorithm:',
    '// 1) Nearly Sorted   -> Insertion Sort (O(N) best!)',
    '// 2) General Random  -> Quick Sort (fast cache, O(N log N) avg)',
    '// 3) Guaranteed NlogN-> Merge Sort or Heap Sort',
    '// 4) Small Ints [0..9]-> Counting / Radix Sort (O(N + k))',
];

const SCENARIOS = {
    nearly: {
        label: 'Nearly Sorted',
        winner: 'Insertion Sort',
        reason: 'Adaptive O(N) best case — almost zero shifts!',
        ops: { Insertion: 12, Merge: 64, Quick: 78, Heap: 95, Counting: 35 },
    },
    random: {
        label: 'Random Array',
        winner: 'Quick Sort',
        reason: 'Cache-friendly in-place partitioning (O(N log N) avg)!',
        ops: { Insertion: 240, Merge: 64, Quick: 48, Heap: 84, Counting: 90 },
    },
    reverse: {
        label: 'Reverse Sorted',
        winner: 'Merge / Heap Sort',
        reason: 'Guaranteed O(N log N) worst case (Insertion/Naive Quick hit O(N²))!',
        ops: { Insertion: 495, Merge: 64, Quick: 450, Heap: 82, Counting: 90 },
    },
    small: {
        label: 'Small Integers [0..9]',
        winner: 'Counting / Radix Sort',
        reason: 'Non-comparative O(N + k) beats O(N log N)!',
        ops: { Insertion: 210, Merge: 64, Quick: 56, Heap: 84, Counting: 20 },
    },
};

const COMPARE_ROWS = [
    { name: 'Insertion Sort', best: 'O(N)', avg: 'O(N²)', worst: 'O(N²)', space: 'O(1)', stable: 'Yes' },
    { name: 'Merge Sort', best: 'O(N log N)', avg: 'O(N log N)', worst: 'O(N log N)', space: 'O(N)', stable: 'Yes' },
    { name: 'Quick Sort', best: 'O(N log N)', avg: 'O(N log N)', worst: 'O(N²)', space: 'O(log N)', stable: 'No' },
    { name: 'Heap Sort', best: 'O(N log N)', avg: 'O(N log N)', worst: 'O(N log N)', space: 'O(1)', stable: 'No' },
    { name: 'Counting Sort', best: 'O(N + k)', avg: 'O(N + k)', worst: 'O(N + k)', space: 'O(k)', stable: 'Yes' },
];

export default function SortingComparisonVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [scenario, setScenario] = useState('nearly');
    const [raced, setRaced] = useState(true);

    const [traceLogs, setTraceLogs] = useState([
        'Scenario: Nearly Sorted -> Winner: Insertion Sort (12 ops, O(N) adaptive!).',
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

    const active = SCENARIOS[scenario];

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 7.12
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <BarChart3 className="w-3.5 h-3.5" />
                        Comparison of Sorting Algorithms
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
                                &gt;_ sort_cheat_sheet.cpp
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
                            const isActive =
                                (scenario === 'nearly' && lineNum === 2) ||
                                (scenario === 'random' && lineNum === 3) ||
                                (scenario === 'reverse' && lineNum === 4) ||
                                (scenario === 'small' && lineNum === 5);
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
                        <span>{active.label}</span>
                        <span className="text-[#2DD4BF]">Winner: {active.winner}</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                                {Object.entries(SCENARIOS).map(([key, sc]) => (
                                    <button
                                        key={key}
                                        type="button"
                                        onClick={() => {
                                            setScenario(key);
                                            setRaced(true);
                                            appendTrace(`Scenario: ${sc.label} -> Winner: ${sc.winner} (${sc.reason})`);
                                        }}
                                        className={`text-xs font-medium px-2.5 py-1.5 rounded-lg border ${
                                            scenario === key
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {sc.label}
                                    </button>
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setRaced(true);
                                    appendTrace(`Raced algorithms on ${active.label}: ${active.winner} won!`);
                                }}
                                className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                            >
                                <Play className="w-3.5 h-3.5" />
                                Race ▶
                            </button>
                        </div>

                        {raced && (
                            <div className="space-y-1.5">
                                {Object.entries(active.ops).map(([algo, ops]) => {
                                    const pct = Math.min(100, Math.max(5, Math.round((ops / 500) * 100)));
                                    const isBest = ops === Math.min(...Object.values(active.ops));
                                    return (
                                        <div key={algo} className="space-y-0.5">
                                            <div className="flex justify-between font-mono text-xs">
                                                <span className={isBest ? 'font-bold text-[#047857] dark:text-[#2DD4BF]' : ''}>
                                                    {algo} {isBest ? '★ WINNER' : ''}
                                                </span>
                                                <span>{ops} ops</span>
                                            </div>
                                            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-[#1E2E33] overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full ${
                                                        isBest ? 'bg-[#047857] dark:bg-[#2DD4BF]' : ops > 300 ? 'bg-rose-500' : 'bg-amber-500'
                                                    }`}
                                                    style={{ width: `${pct}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Comparison Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Algorithm</span>
                            <span className="col-span-2">Best</span>
                            <span className="col-span-3">Worst</span>
                            <span className="col-span-2">Space</span>
                            <span className="col-span-2">Stable</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {COMPARE_ROWS.map((row) => (
                                <div key={row.name} className="grid grid-cols-12 px-3 py-1.5 gap-1 items-center font-mono">
                                    <span className="col-span-3 font-sans font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.name}
                                    </span>
                                    <span className="col-span-2 text-[#047857] dark:text-[#2DD4BF]">{row.best}</span>
                                    <span className="col-span-3 text-[#475569] dark:text-[#94A3B8]">{row.worst}</span>
                                    <span className="col-span-2">{row.space}</span>
                                    <span className="col-span-2">{row.stable}</span>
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
                            &gt;_ DSA Module 7.12 Sorting Comparison Trace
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
