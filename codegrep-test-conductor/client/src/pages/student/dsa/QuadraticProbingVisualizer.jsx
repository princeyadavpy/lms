import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    RotateCcw,
    Sparkles,
    Terminal,
    TrendingUp,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    '// Quadratic Probing: (h(k) + i^2) % M',
    'int insertQuadratic(int t[], int M, int key) {',
    '    int h = key % M;',
    '    for (int i = 0; i < M; i++) {',
    '        int idx = (h + i * i) % M; // +0, +1, +4, +9...',
    '        if (t[idx] == -1) { t[idx] = key; return idx; }',
    '    }',
    '    return -1; // Non-prime M can fail even with empty slots!',
    '}',
];

const QUICK_REF_ROWS = [
    {
        concept: 'Probe Formula',
        detail: '(h(k) + i²) % M -> hops +1, +4, +9, +16...',
    },
    {
        concept: 'Primary Clustering',
        detail: 'Eliminated! Keys with different h(k) do not merge into one block',
    },
    {
        concept: 'Secondary Clustering',
        detail: 'Keys with the SAME h(k) (e.g. 7, 14, 21) still follow the same +1, +4, +9 path',
    },
    {
        concept: 'Table Size Rule',
        detail: 'Keep M Prime and α ≤ 0.5 so probing is guaranteed to find an empty slot',
    },
];

const DEFAULT_KEYS = [7, 14, 21, 28];

export default function QuadraticProbingVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [tableSize, setTableSize] = useState(7);
    const [table, setTable] = useState([7, null, null, null, null, null, null]);
    const [stepIdx, setStepIdx] = useState(1);
    const [lastProbePath, setLastProbePath] = useState([0]);
    const [nonPrimeTrap, setNonPrimeTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Inserted 7 into Prime table[7] -> 7 % 7 = 0 (Slot 0).',
        'Click "+ Insert Next" to watch +1², +2², +3² leaps!',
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

    const handleReset = (newM = 7) => {
        setTableSize(newM);
        setTable(Array(newM).fill(null));
        setStepIdx(0);
        setLastProbePath([]);
        setNonPrimeTrap(false);
        appendTrace(`Reset table[${newM}] (${newM === 7 ? 'Prime M=7' : 'Non-Prime M=6'}).`);
    };

    const handleInsertNext = () => {
        setNonPrimeTrap(false);
        if (tableSize !== 7) {
            handleReset(7);
            return;
        }
        if (stepIdx >= DEFAULT_KEYS.length) {
            handleReset(7);
            return;
        }
        const key = DEFAULT_KEYS[stepIdx];
        const h = key % 7;
        const next = [...table];
        const path = [];
        let placed = -1;

        for (let i = 0; i < 7; i++) {
            const idx = (h + i * i) % 7;
            path.push(idx);
            if (next[idx] === null) {
                next[idx] = key;
                placed = idx;
                break;
            }
        }

        setTable(next);
        setStepIdx(stepIdx + 1);
        setLastProbePath(path);
        appendTrace(
            `Insert ${key}: h=${h}, path=[${path.join(' -> ')}] -> landed at Slot ${placed} (Secondary cluster on h=0)!`
        );
    };

    const handleNonPrimeTrap = () => {
        // M = 6 with slots 0, 1, 3, 4 occupied -> inserting key=6 (h=0) loops on {0, 1, 4, 3}
        // Better: occupy 0, 1, 3, 4 -> (0 + i^2) % 6 only visits {0, 1, 4, 3}! Slots 2 and 5 are EMPTY forever!
        const trapTable = [6, 12, null, 18, 24, null];
        setTableSize(6);
        setTable(trapTable);
        setStepIdx(4);
        setLastProbePath([0, 1, 4, 3, 4, 1]);
        setNonPrimeTrap(true);
        appendTrace(
            'TRAP (M=6 Non-Prime): i² % 6 only ever produces {0, 1, 4, 3}! Insert 30 (h=0) loops forever and MISSES empty Slots 2 & 5!'
        );
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 8.7
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <TrendingUp className="w-3.5 h-3.5" />
                        Quadratic Probing ((h(k) + i²) % M)
                    </span>
                </div>
            </div>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS C++17 Code */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ quadratic_probing.cpp
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B1416] text-[#2DD4BF] border border-[#1E2E33]">
                                C++17
                            </span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-[#1E2E33] hover:bg-slate-700 text-slate-200 transition-colors"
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
                                <span className={line.includes('i * i') ? 'text-[#2DD4BF]' : ''}>{line || ' '}</span>
                            </div>
                        ))}
                    </pre>

                    <div className="px-3 py-2 bg-[#111E22] border-t border-[#1E2E33] text-[11px] text-slate-300">
                        <span className="text-[#2DD4BF] font-semibold">Escape Traffic Jams:</span> Instead of crawling{' '}
                        <code className="font-mono">+1, +2, +3</code>, jump <code className="font-mono">+1, +4, +9</code>!
                    </div>
                </div>

                {/* Right Column: Interactive Quadratic Table */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <div>
                                <div className="text-xs font-bold uppercase tracking-wider text-[#134E4A] dark:text-[#2DD4BF]">
                                    Quadratic Leaps: +0, +1, +4, +9 (M = {tableSize})
                                </div>
                                <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                    Insert <code className="font-mono font-semibold">7, 14, 21, 28</code> (all{' '}
                                    <code className="font-mono">h(k) = 0</code>)
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={handleInsertNext}
                                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    {stepIdx < DEFAULT_KEYS.length && tableSize === 7
                                        ? `+ Insert ${DEFAULT_KEYS[stepIdx]}`
                                        : 'Reset & Replay'}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleNonPrimeTrap}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-950/50 dark:text-amber-300"
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    Non-Prime M=6 Trap
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleReset(7)}
                                    className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] dark:border-[#1E2E33] hover:bg-slate-50 dark:hover:bg-[#0D181B]"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                    Reset
                                </button>
                            </div>
                        </div>

                        {/* Table Slots */}
                        <div className="grid grid-cols-7 gap-1.5 mb-3">
                            {table.map((val, idx) => {
                                const inPath = lastProbePath.includes(idx);
                                const isMissedEmpty = nonPrimeTrap && val === null;
                                return (
                                    <div
                                        key={idx}
                                        className={`rounded-lg border p-2 text-center transition-all ${
                                            isMissedEmpty
                                                ? 'border-rose-400 bg-rose-50 dark:bg-rose-950/30 dark:border-rose-700'
                                                : val !== null
                                                ? 'border-teal-500 bg-teal-50 dark:bg-[#0D181B] dark:border-[#2DD4BF]'
                                                : inPath
                                                ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/20'
                                                : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/50 dark:bg-[#0D181B]/60'
                                        }`}
                                    >
                                        <div className="text-[10px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                            Slot {idx}
                                        </div>
                                        <div className="text-sm font-mono font-bold mt-1">
                                            {val !== null ? val : isMissedEmpty ? 'MISSED' : '—'}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Secondary Clustering vs Non-Prime Trap Note */}
                        {nonPrimeTrap ? (
                            <div className="rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/30 p-2.5 text-xs text-rose-800 dark:text-rose-200">
                                <span className="font-bold">Non-Prime M=6 Failure:</span> Inserting{' '}
                                <code className="font-mono">30</code> (<code className="font-mono">30 % 6 = 0</code>) checks{' '}
                                <code className="font-mono">(0 + i²) % 6</code> →{' '}
                                <code className="font-mono font-bold">0, 1, 4, 3, 4, 1...</code> Slots{' '}
                                <code className="font-mono font-bold">2</code> and{' '}
                                <code className="font-mono font-bold">5</code> are EMPTY, yet never reached! Always use a{' '}
                                <strong>Prime M</strong>.
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                                <div className="rounded-lg border border-emerald-200 dark:border-emerald-900 bg-emerald-50/60 dark:bg-emerald-950/20 p-2">
                                    <div className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                                        <Sparkles className="w-3.5 h-3.5" /> Primary Clustering Eliminated
                                    </div>
                                    <div className="text-[11px] text-[#475569] dark:text-[#94A3B8] mt-0.5">
                                        Keys with different <code className="font-mono">h(k)</code> take different leap sequences.
                                    </div>
                                </div>
                                <div className="rounded-lg border border-amber-200 dark:border-amber-900 bg-amber-50/60 dark:bg-amber-950/20 p-2">
                                    <div className="font-bold text-amber-700 dark:text-amber-300">
                                        Secondary Clustering Remains
                                    </div>
                                    <div className="text-[11px] text-[#475569] dark:text-[#94A3B8] mt-0.5">
                                        Keys with identical <code className="font-mono">h(k)=0</code> still probe{' '}
                                        <code className="font-mono">0 → 1 → 4 → 2</code>.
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
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Concept</th>
                                    <th className="px-3 py-1.5 font-semibold">Quadratic Probing Behavior</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.concept}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.concept}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.detail}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Bottom Real-Time Output Console */}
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
