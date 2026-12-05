import React, { useState } from 'react';
import {
    Check,
    Copy,
    Grid,
    Plus,
    RotateCcw,
    Sigma,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    diff: [
        '// O(1) Range Update [L..R] += val:',
        'diff[L] += val;',
        'if (R + 1 < n) diff[R + 1] -= val;',
        '',
        '// Single O(N) Prefix Sum sweep at the end:',
        'for (int i = 0; i < n; i++) {',
        '    running += diff[i];',
        '    arr[i] += running;',
        '}',
    ],
    prefix2d: [
        '// 2D Prefix Sum Inclusion-Exclusion in O(1):',
        'int sum = P[r2][c2]',
        '        - P[r1 - 1][c2]',
        '        - P[r2][c1 - 1]',
        '        + P[r1 - 1][c1 - 1]; // Add back overlap!',
    ],
};

const QUICK_REF_ROWS = [
    { item: 'Difference Array', detail: 'Q range updates take O(Q + N) instead of O(Q · N)!' },
    { item: '2D Prefix Sum', detail: 'Precompute P in O(R·C), answer any submatrix sum query in O(1)!' },
];

const GRID = [
    [1, 2, 3, 4],
    [5, 6, 7, 8],
    [9, 1, 2, 3],
    [4, 5, 6, 7],
];

export default function PrefixDifferenceArrayVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('diff');
    const [copied, setCopied] = useState(false);

    // Tab 1: Difference Array
    const [diffArr, setDiffArr] = useState([0, 0, 0, 0, 0, 0]);
    const [swept, setSwept] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Difference Array [0, 0, 0, 0, 0, 0] ready. Apply O(1) range updates, then Sweep!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
        if (onLog) onLog(msg);
    };

    const codeLines = TAB_CODES[activeTab];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const applyRange = (l, r, val) => {
        setSwept(false);
        const next = [...diffArr];
        next[l] += val;
        if (r + 1 < next.length) next[r + 1] -= val;
        setDiffArr(next);
        appendTrace(`Range [${l}..${r}] +${val} in O(1): diff[${l}]+=${val}, diff[${r + 1}]-=${val}.`);
    };

    const reconstructed = [];
    let run = 0;
    for (let i = 0; i < diffArr.length; i++) {
        run += diffArr[i];
        reconstructed.push(run);
    }

    // Tab 2: 2D Prefix Sum for submatrix (1,1) to (2,2) -> [6,7] and [1,2] = 16
    const subSum = GRID[1][1] + GRID[1][2] + GRID[2][1] + GRID[2][2];

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill Bar (2 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 10.7
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('diff');
                            appendTrace('Switched to Difference Array (O(1) Range Updates).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'diff'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Sigma className="w-3.5 h-3.5" />
                        1. Difference Array (O(1) Range Updates [L..R] + Val)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('prefix2d');
                            appendTrace('Switched to 2D Prefix Sum Inclusion-Exclusion.');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'prefix2d'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Grid className="w-3.5 h-3.5" />
                        2. 2D Prefix Sum Submatrix Query
                    </button>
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ {activeTab === 'diff' ? 'difference_array.cpp' : 'prefix_2d.cpp'}
                            </span>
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
                        {codeLines.map((line, i) => (
                            <div key={i} className="flex gap-3">
                                <span className="w-4 text-right select-none text-slate-600">{i + 1}</span>
                                <span className={line.includes('diff[') || line.includes('P[r1 - 1][c1 - 1]') ? 'text-[#2DD4BF]' : ''}>
                                    {line || ' '}
                                </span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'diff' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center gap-1.5 mb-3">
                                <button
                                    type="button"
                                    onClick={() => applyRange(1, 3, 5)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <Plus className="w-3 h-3" /> [1..3] += 5
                                </button>
                                <button
                                    type="button"
                                    onClick={() => applyRange(2, 4, 3)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <Plus className="w-3 h-3" /> [2..4] += 3
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSwept(true);
                                        appendTrace(`Prefix Sweep complete -> Final Array: [${reconstructed.join(', ')}]!`);
                                    }}
                                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    Run Final Prefix Sweep
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setDiffArr([0, 0, 0, 0, 0, 0]);
                                        setSwept(false);
                                        appendTrace('Reset difference array.');
                                    }}
                                    className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                </button>
                            </div>

                            <div className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8] mb-1">diff[] markers:</div>
                            <div className="grid grid-cols-6 gap-1.5 mb-2.5">
                                {diffArr.map((v, i) => (
                                    <div
                                        key={i}
                                        className={`rounded-lg border p-2 text-center font-mono ${
                                            v !== 0
                                                ? 'border-amber-400 bg-amber-50 dark:bg-amber-400/15'
                                                : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0D181B]'
                                        }`}
                                    >
                                        <div className="text-[10px]">i={i}</div>
                                        <div className="text-sm font-bold">{v >= 0 ? `+${v}` : v}</div>
                                    </div>
                                ))}
                            </div>

                            {swept && (
                                <>
                                    <div className="text-[11px] font-mono text-[#047857] dark:text-[#2DD4BF] mb-1">
                                        Reconstructed arr[] (Prefix Sum of diff[]):
                                    </div>
                                    <div className="grid grid-cols-6 gap-1.5">
                                        {reconstructed.map((v, i) => (
                                            <div
                                                key={i}
                                                className="rounded-lg border border-[#047857] bg-[#ECFDF5] dark:bg-[#134E4A] dark:border-[#2DD4BF] p-2 text-center font-mono font-bold text-sm"
                                            >
                                                {v}
                                            </div>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="text-xs font-mono mb-2">
                                Submatrix <code className="font-bold">(1,1)..(2,2)</code> Sum ={' '}
                                <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">{subSum}</span>{' '}
                                <span className="text-[#475569] dark:text-[#94A3B8]">
                                    (P[2][2] - P[0][2] - P[2][0] + P[0][0])
                                </span>
                            </div>
                            <div className="grid grid-cols-4 gap-1.5 max-w-xs">
                                {GRID.map((row, r) =>
                                    row.map((val, c) => {
                                        const inBox = r >= 1 && r <= 2 && c >= 1 && c <= 2;
                                        const overlap = r === 0 && c === 0;
                                        return (
                                            <div
                                                key={`${r}-${c}`}
                                                className={`rounded-lg border p-2 text-center font-mono text-xs font-bold ${
                                                    inBox
                                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] dark:border-[#2DD4BF]'
                                                        : overlap
                                                        ? 'border-amber-400 bg-amber-50 dark:bg-amber-400/15'
                                                        : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0D181B]'
                                                }`}
                                            >
                                                {val}
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Technique</th>
                                    <th className="px-3 py-1.5 font-semibold">Speedup</th>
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
