import React, { useState } from 'react';
import {
    Check,
    Copy,
    GitFork,
    Layers,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '// Divide & Conquer: Find Max in O(N), T(n) = 2T(n/2) + O(1)',
    'int findMax(int arr[], int l, int r) {',
    '    if (l == r) return arr[l];          // Base (Leaf)',
    '    int mid = l + (r - l) / 2;          // 1. DIVIDE',
    '    int leftMax  = findMax(arr, l, mid);    // 2. CONQUER Left',
    '    int rightMax = findMax(arr, mid + 1, r);// 2. CONQUER Right',
    '    return max(leftMax, rightMax);      // 3. COMBINE',
    '}',
];

const QUICK_REF_ROWS = [
    { phase: '1. Divide', detail: 'Split [38,27,43,3,9,82,10,19] into halves until 1-element leaves' },
    { phase: '2. Conquer', detail: 'Solve independent left & right subproblems recursively' },
    { phase: '3. Combine', detail: 'Bubble winners up: max(43, 82) = 82 (Master Theorem: O(N log N) for Merge)' },
    { phase: 'D&C vs. DP', detail: 'D&C solves independent halves; DP caches overlapping subproblems!' },
];

const PHASES = [
    { label: 'Initial Array [38, 27, 43, 3, 9, 82, 10, 19]', level: 0, msg: 'Start with 8 elements -> ready to Divide in half!' },
    { label: 'DIVIDE -> [38,27,43,3]  |  [9,82,10,19]', level: 1, msg: 'Phase 1 (Divide): split at mid into 2 halves of size 4.' },
    { label: 'DIVIDE -> [38,27] [43,3]  |  [9,82] [10,19]', level: 2, msg: 'Phase 1 (Divide): split into 4 pairs of size 2.' },
    { label: 'BASE LEAVES -> [38] [27] [43] [3] [9] [82] [10] [19]', level: 3, msg: 'Phase 2 (Conquer): reached 8 single-element base leaves!' },
    { label: 'COMBINE Pairs -> [38]  [43]  |  [82]  [19]', level: 4, msg: 'Phase 3 (Combine): pair winners = 38, 43, 82, 19!' },
    { label: 'COMBINE Halves -> [43]  |  [82]  => WINNER: 82!', level: 5, msg: 'Phase 3 (Combine): max(43, 82) = 82! Divide & Conquer complete!' },
];

export default function DivideAndConquerVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [stepIdx, setStepIdx] = useState(0);
    const [showDpCompare, setShowDpCompare] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'Loaded [38, 27, 43, 3, 9, 82, 10, 19]. Click "Step D&C" to Divide, Conquer & Combine!',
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

    const handleStep = () => {
        const next = stepIdx + 1 >= PHASES.length ? 0 : stepIdx + 1;
        setStepIdx(next);
        appendTrace(PHASES[next].msg);
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 10.1
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <GitFork className="w-3.5 h-3.5" />
                        Divide and Conquer (Divide → Conquer → Combine)
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS Code */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ divide_conquer.cpp</span>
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
                                <span className={line.includes('DIVIDE') || line.includes('COMBINE') ? 'text-[#2DD4BF]' : ''}>
                                    {line || ' '}
                                </span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <div className="text-xs font-mono">
                                Step <b>{stepIdx + 1}/{PHASES.length}</b>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={handleStep}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <Play className="w-3.5 h-3.5" />
                                    {stepIdx + 1 >= PHASES.length ? 'Reset & Replay' : 'Step D&C'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !showDpCompare;
                                        setShowDpCompare(next);
                                        appendTrace(
                                            next
                                                ? 'D&C = independent subproblems (no overlap); DP = overlapping subproblems cached in memo table!'
                                                : 'Hid D&C vs DP comparison.'
                                        );
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <Layers className="w-3.5 h-3.5" /> D&amp;C vs. DP
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setStepIdx(0);
                                        appendTrace('Reset D&C to initial 8-element array.');
                                    }}
                                    className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                </button>
                            </div>
                        </div>

                        {/* Visual Phase Tree */}
                        <div className="space-y-1.5 font-mono text-xs">
                            {PHASES.map((p, idx) => (
                                <div
                                    key={idx}
                                    className={`rounded-lg border px-3 py-1.5 transition-all ${
                                        idx === stepIdx
                                            ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] font-bold dark:bg-[#134E4A] dark:text-[#2DD4BF] dark:border-[#2DD4BF]'
                                            : idx < stepIdx
                                            ? 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] text-[#0F172A] dark:text-slate-200'
                                            : 'border-dashed border-slate-200 dark:border-[#1E2E33] text-slate-400 dark:text-slate-600'
                                    }`}
                                >
                                    {p.label}
                                </div>
                            ))}
                        </div>

                        {showDpCompare && (
                            <div className="mt-2.5 grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                                <div className="rounded-lg border border-teal-300 dark:border-[#2DD4BF]/40 bg-teal-50/60 dark:bg-[#0D181B] p-2">
                                    <div className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">Divide &amp; Conquer</div>
                                    <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                        Subproblems are <b>independent</b> (e.g. Merge Sort halves never overlap).
                                    </div>
                                </div>
                                <div className="rounded-lg border border-amber-300 dark:border-amber-400/40 bg-amber-50/60 dark:bg-amber-400/15 p-2">
                                    <div className="font-bold text-amber-800 dark:text-amber-300">Dynamic Programming</div>
                                    <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                        Subproblems <b>overlap</b> (e.g. `fib(3)` reused multiple times → memoize!).
                                    </div>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Phase</th>
                                    <th className="px-3 py-1.5 font-semibold">What Happens</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.phase}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.phase}</td>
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
