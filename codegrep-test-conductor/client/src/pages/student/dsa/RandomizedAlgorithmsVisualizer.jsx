import React, { useState } from 'react';
import {
    Check,
    Copy,
    Dice5,
    RotateCcw,
    Shuffle,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    lasVegas: [
        '// Las Vegas: Always EXACT, expected O(N log N)',
        'int randomPartition(vector<int>& a, int l, int r) {',
        '    int pivotIdx = l + rand() % (r - l + 1);',
        '    swap(a[pivotIdx], a[r]); // Shatters sorted worst case!',
        '    return partition(a, l, r);',
        '}',
    ],
    monteCarlo: [
        '// Monte Carlo: Fixed time, approximate Pi = 4 * (inside / total)',
        'double estimatePi(int darts) {',
        '    int inside = 0;',
        '    for (int i = 0; i < darts; i++) {',
        '        double x = rand01(), y = rand01();',
        '        if (x * x + y * y <= 1.0) inside++;',
        '    }',
        '    return 4.0 * inside / darts;',
        '}',
    ],
};

const QUICK_REF_ROWS = [
    { type: 'Las Vegas (Rand QuickSort)', detail: 'Always 100% exact answer; expected O(N log N) even on sorted input' },
    { type: 'Monte Carlo (Pi Darts)', detail: 'Strict time budget; accuracy improves as total random samples grow' },
];

function generateDarts(count) {
    const batch = [];
    for (let i = 0; i < count; i++) {
        const x = Math.random();
        const y = Math.random();
        batch.push({ x, y, inside: x * x + y * y <= 1 });
    }
    return batch;
}

export default function RandomizedAlgorithmsVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('lasVegas');
    const [copied, setCopied] = useState(false);

    // Tab 1: Las Vegas
    const [pivotMode, setPivotMode] = useState('random'); // 'deterministic' | 'random'

    // Tab 2: Monte Carlo
    const [darts, setDarts] = useState([]); // { x, y, inside }

    const [traceLogs, setTraceLogs] = useState([
        'Randomized QuickSort vs. Adversarial Sorted Input [1, 2, 3, 4, 5, 6] loaded.',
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

    const throwDarts = (count) => {
        const batch = generateDarts(count);
        setDarts((prev) => {
            const merged = [...prev, ...batch];
            const insideCount = merged.filter((d) => d.inside).length;
            const piEst = ((4 * insideCount) / merged.length).toFixed(4);
            appendTrace(`Threw +${count} darts (total=${merged.length}, inside=${insideCount}) -> π ≈ ${piEst}`);
            return merged;
        });
    };

    const insideTotal = darts.filter((d) => d.inside).length;
    const piEstimate = darts.length ? ((4 * insideTotal) / darts.length).toFixed(4) : '—';

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill Bar (2 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 10.10
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('lasVegas');
                            appendTrace('Switched to Las Vegas (Randomized QuickSort).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'lasVegas'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Shuffle className="w-3.5 h-3.5" />
                        1. Las Vegas (Randomized QuickSort — Exact, Expected Fast)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('monteCarlo');
                            appendTrace('Switched to Monte Carlo (Estimating π With Random Darts).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'monteCarlo'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Dice5 className="w-3.5 h-3.5" />
                        2. Monte Carlo (Estimating π With Random Darts)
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
                                &gt;_ {activeTab === 'lasVegas' ? 'las_vegas_qsort.cpp' : 'monte_carlo_pi.cpp'}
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
                                <span className={line.includes('rand()') || line.includes('4.0 * inside') ? 'text-[#2DD4BF]' : ''}>
                                    {line || ' '}
                                </span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'lasVegas' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center gap-2 mb-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setPivotMode('random');
                                        appendTrace('Random Pivot on [1..6]: picked pivot=3 -> balanced splits [1,2] & [4,5,6] -> O(N log N)!');
                                    }}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                                        pivotMode === 'random'
                                            ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                            : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    Random Pivot (Expected O(N log N))
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setPivotMode('deterministic');
                                        appendTrace('Deterministic First-Element Pivot on [1..6]: unbalanced 0 vs 5 split -> O(N²)!');
                                    }}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                                        pivotMode === 'deterministic'
                                            ? 'bg-rose-600 text-white'
                                            : 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300'
                                    }`}
                                >
                                    Deterministic Pivot (Worst O(N²))
                                </button>
                            </div>

                            <div
                                className={`rounded-lg border p-3 text-xs font-mono ${
                                    pivotMode === 'random'
                                        ? 'border-emerald-300 bg-[#ECFDF5] text-[#047857] dark:bg-emerald-950/30 dark:text-emerald-300 dark:border-emerald-800'
                                        : 'border-rose-300 bg-rose-50 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-800'
                                }`}
                            >
                                {pivotMode === 'random' ? (
                                    <span>
                                        Input <b>[1, 2, 3, 4, 5, 6]</b> → Random Pivot = <b>3</b> → Balanced Partition:{' '}
                                        <b>[1, 2]</b> | 3 | <b>[4, 5, 6]</b> (Depth = 3, <b>O(N log N)</b>)!
                                    </span>
                                ) : (
                                    <span>
                                        Input <b>[1, 2, 3, 4, 5, 6]</b> → Always picks <b>1</b> → Skewed Partition:{' '}
                                        <b>[]</b> | 1 | <b>[2, 3, 4, 5, 6]</b> (Depth = 6, <b>O(N²)</b>)!
                                    </span>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                <div className="text-xs font-mono">
                                    Darts: <b>{darts.length}</b> | Inside: <b>{insideTotal}</b> | π ≈{' '}
                                    <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">{piEstimate}</span>
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {[10, 100, 500].map((cnt) => (
                                        <button
                                            key={cnt}
                                            type="button"
                                            onClick={() => throwDarts(cnt)}
                                            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            +{cnt} Darts
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setDarts([]);
                                            appendTrace('Cleared Monte Carlo dartboard.');
                                        }}
                                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>

                            <svg viewBox="0 0 120 120" className="w-36 h-36 mx-auto border border-[#E2E8F0] dark:border-[#1E2E33] rounded-lg bg-slate-50 dark:bg-[#0D181B]">
                                <path d="M 0 120 L 0 0 A 120 120 0 0 1 120 120 Z" className="fill-teal-100/60 dark:fill-[#134E4A]/40" />
                                {darts.slice(-400).map((d, i) => (
                                    <circle
                                        key={i}
                                        cx={d.x * 120}
                                        cy={(1 - d.y) * 120}
                                        r="1.5"
                                        className={d.inside ? 'fill-emerald-500' : 'fill-rose-500'}
                                    />
                                ))}
                            </svg>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Family</th>
                                    <th className="px-3 py-1.5 font-semibold">Guarantee</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.type}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.type}</td>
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
