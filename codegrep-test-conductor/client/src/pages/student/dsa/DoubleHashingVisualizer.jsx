import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    GitFork,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int h1(int k) { return k % 7; }',
    'int h2(int k) { return 5 - (k % 5); } // NEVER returns 0!',
    '',
    'int insertDoubleHash(int t[], int key) {',
    '    int start = h1(key);',
    '    int step  = h2(key);              // Custom stride per key!',
    '    for (int i = 0; i < 7; i++) {',
    '        int idx = (start + i * step) % 7;',
    '        if (t[idx] == -1) { t[idx] = key; return idx; }',
    '    }',
    '    return -1;',
    '}',
];

const QUICK_REF_ROWS = [
    {
        concept: 'Probe Formula',
        detail: '(h₁(k) + i · h₂(k)) % M',
    },
    {
        concept: 'Custom Stride',
        detail: '7 and 14 both have h₁ = 0, yet h₂(7)=3 vs h₂(14)=1 -> NO secondary clustering!',
    },
    {
        concept: 'Zero-Step Trap',
        detail: 'h₂(k) MUST NEVER return 0 (otherwise i · 0 = 0 and it loops on the same slot forever!)',
    },
];

const DEFAULT_KEYS = [7, 14, 21, 28];

export default function DoubleHashingVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [table, setTable] = useState([7, null, null, null, null, null, null]);
    const [stepIdx, setStepIdx] = useState(1);
    const [activeCalc, setActiveCalc] = useState({ key: 7, h1: 0, h2: 3, slot: 0 });
    const [zeroTrap, setZeroTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Inserted 7: h1(7)=0, h2(7)=5-(7%5)=3 -> Slot 0.',
        'Insert 14 to see why h2(14)=1 gives it a different stride!',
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
        setTable([null, null, null, null, null, null, null]);
        setStepIdx(0);
        setActiveCalc(null);
        setZeroTrap(false);
        appendTrace('Cleared table[7].');
    };

    const handleInsertNext = () => {
        setZeroTrap(false);
        if (stepIdx >= DEFAULT_KEYS.length) {
            handleReset();
            return;
        }
        const key = DEFAULT_KEYS[stepIdx];
        const start = key % 7;
        const step = 5 - (key % 5);
        const next = [...table];
        let placed = -1;
        const path = [];

        for (let i = 0; i < 7; i++) {
            const idx = (start + i * step) % 7;
            path.push(idx);
            if (next[idx] === null) {
                next[idx] = key;
                placed = idx;
                break;
            }
        }

        setTable(next);
        setStepIdx(stepIdx + 1);
        setActiveCalc({ key, h1: start, h2: step, slot: placed });
        appendTrace(
            `Insert ${key}: h1(${key})=${start}, h2(${key})=${step}, path=[${path.join(' -> ')}] -> Slot ${placed}!`
        );
    };

    const handleZeroTrap = () => {
        setZeroTrap(true);
        setActiveCalc({ key: 10, h1: 3, h2: 0, slot: -1 });
        appendTrace(
            'TRAP: Bad h2(k) = k % 5 returns 0 for k=10! (3 + i * 0) % 7 stays stuck on Slot 3 FOREVER!'
        );
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 8.8
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <GitFork className="w-3.5 h-3.5" />
                        Double Hashing ((h₁(k) + i · h₂(k)) % M)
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
                                &gt;_ double_hashing.cpp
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
                                <span className={line.includes('h2(') ? 'text-[#2DD4BF]' : ''}>{line || ' '}</span>
                            </div>
                        ))}
                    </pre>

                    <div className="px-3 py-2 bg-[#111E22] border-t border-[#1E2E33] text-[11px] text-slate-300">
                        <span className="text-[#2DD4BF] font-semibold">Personalized Stride:</span>{' '}
                        <code className="font-mono">h₂(k) = R - (k % R)</code> (with prime <code className="font-mono">R=5 &lt; M=7</code>)
                        guarantees <code className="font-mono">1 ≤ h₂(k) ≤ 5</code>!
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <div>
                                <div className="text-xs font-bold uppercase tracking-wider text-[#134E4A] dark:text-[#2DD4BF]">
                                    Dual-Hash Stride Simulator (M = 7, R = 5)
                                </div>
                                <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                    Compare <code className="font-mono">7 (h₂=3)</code> vs <code className="font-mono">14 (h₂=1)</code>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={handleInsertNext}
                                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    {stepIdx < DEFAULT_KEYS.length ? `+ Insert ${DEFAULT_KEYS[stepIdx]}` : 'Reset & Replay'}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleZeroTrap}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-950/50 dark:text-amber-300"
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    h₂(k)=0 Trap
                                </button>
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] dark:border-[#1E2E33] hover:bg-slate-50 dark:hover:bg-[#0D181B]"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                    Reset
                                </button>
                            </div>
                        </div>

                        {/* Live Stride Formula Box */}
                        {activeCalc && (
                            <div
                                className={`rounded-lg border p-2.5 mb-3 text-xs font-mono ${
                                    zeroTrap
                                        ? 'border-rose-300 bg-rose-50/70 text-rose-800 dark:bg-rose-950/30 dark:border-rose-800 dark:text-rose-200'
                                        : 'border-teal-200 bg-teal-50/60 text-[#0F172A] dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-slate-200'
                                }`}
                            >
                                {zeroTrap ? (
                                    <span>
                                        TRAP! Bad <code className="font-bold">h₂(10) = 10 % 5 = 0</code> →{' '}
                                        <code className="font-bold">(3 + i·0) % 7 = 3</code> (infinite loop on Slot 3!).
                                    </span>
                                ) : (
                                    <span>
                                        Key <b>{activeCalc.key}</b>: h₁({activeCalc.key}) = <b>{activeCalc.h1}</b>, h₂(
                                        {activeCalc.key}) = 5 - ({activeCalc.key} % 5) ={' '}
                                        <b className="text-[#134E4A] dark:text-[#2DD4BF]">+{activeCalc.h2} stride</b> → Placed
                                        at <b>Slot {activeCalc.slot}</b>
                                    </span>
                                )}
                            </div>
                        )}

                        {/* Table Slots */}
                        <div className="grid grid-cols-7 gap-1.5">
                            {table.map((val, idx) => (
                                <div
                                    key={idx}
                                    className={`rounded-lg border p-2 text-center transition-all ${
                                        val !== null
                                            ? 'border-teal-500 bg-teal-50 dark:bg-[#0D181B] dark:border-[#2DD4BF]'
                                            : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/50 dark:bg-[#0D181B]/60'
                                    }`}
                                >
                                    <div className="text-[10px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                        Slot {idx}
                                    </div>
                                    <div className="text-sm font-mono font-bold mt-1">{val !== null ? val : '—'}</div>
                                    {val !== null && (
                                        <div className="text-[10px] font-mono text-[#134E4A] dark:text-[#2DD4BF]">
                                            h₂={5 - (val % 5)}
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Rule</th>
                                    <th className="px-3 py-1.5 font-semibold">Double Hashing Guarantee</th>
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
