import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    MoveRight,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'void insertLinear(int t[], int key) {',
    '    int idx = key % 7;',
    '    while (t[idx] != -1 && t[idx] != -2) { // -1:EMPTY, -2:TOMBSTONE',
    '        idx = (idx + 1) % 7;               // Linear Probe +1!',
    '    }',
    '    t[idx] = key;',
    '}',
];

const KEYS_TO_INSERT = [7, 14, 21, 28];

const QUICK_REF_ROWS = [
    {
        concept: 'Probe Formula',
        detail: '(h(k) + i) % M (+1, +2, +3...)',
    },
    {
        concept: 'Primary Clustering',
        detail: 'Colliding keys form a contiguous traffic jam block',
    },
    {
        concept: 'TOMBSTONE (-2)',
        detail: 'Must mark deleted slots so searches keep probing past them!',
    },
];

export default function LinearProbingVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [table, setTable] = useState([7, 14, 21, null, null, null, null]);
    const [stepCount, setStepCount] = useState(3);
    const [tombstoneTrap, setTombstoneTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Inserted 7, 14, 21 (all % 7 == 0) -> Primary Cluster formed at slots [0, 1, 2]!',
        'Insert 28 or test the Missing TOMBSTONE delete trap!',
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

    const handleInsertNext = () => {
        setTombstoneTrap(false);
        if (stepCount >= KEYS_TO_INSERT.length) {
            setTable([null, null, null, null, null, null, null]);
            setStepCount(0);
            appendTrace('Cleared table[7].');
            return;
        }
        const key = KEYS_TO_INSERT[stepCount];
        let idx = key % 7;
        let hops = 0;
        const next = [...table];
        while (next[idx] !== null && next[idx] !== 'TOMB' && hops < 7) {
            idx = (idx + 1) % 7;
            hops++;
        }
        next[idx] = key;
        setTable(next);
        setStepCount(stepCount + 1);
        appendTrace(`Inserted ${key} (${key} % 7 = 0): probed ${hops} hop(s) -> landed at Slot ${idx}!`);
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 8.6
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <MoveRight className="w-3.5 h-3.5" />
                        Linear Probing ((h(k) + i) % M &amp; Primary Clustering)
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
                                &gt;_ linear_probing.cpp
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
                            const isError = tombstoneTrap && lineNum === 6;
                            const isActive = !tombstoneTrap && lineNum === 7;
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
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handleInsertNext}
                                    className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    {stepCount >= KEYS_TO_INSERT.length
                                        ? 'Clear Table'
                                        : `Insert ${KEYS_TO_INSERT[stepCount]} (h=0) ▶`}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setTable([7, 14, 21, null, null, null, null]);
                                        setStepCount(3);
                                        setTombstoneTrap(false);
                                    }}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Reset
                                </button>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    const next = !tombstoneTrap;
                                    setTombstoneTrap(next);
                                    if (next) {
                                        setTable([7, null, 21, null, null, null, null]);
                                        appendTrace(
                                            'TRAP: Deleted 14 WITHOUT TOMBSTONE -> Search(21) stops at empty Slot 1 and falsely returns Not Found!'
                                        );
                                    } else {
                                        setTable([7, 14, 21, null, null, null, null]);
                                    }
                                }}
                                className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border ${
                                    tombstoneTrap
                                        ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                <AlertTriangle className="w-3.5 h-3.5" />
                                Delete Without TOMBSTONE Trap
                            </button>
                        </div>

                        <div className="grid grid-cols-7 gap-1.5 font-mono text-xs">
                            {table.map((val, idx) => (
                                <div
                                    key={`lp-${idx}`}
                                    className={`rounded-xl border p-2 text-center ${
                                        tombstoneTrap && idx === 1
                                            ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300'
                                            : val !== null
                                              ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                              : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                    }`}
                                >
                                    <div className="text-[10px] opacity-70">[{idx}]</div>
                                    <div className="font-bold">
                                        {tombstoneTrap && idx === 1 ? 'EMPTY!' : val === null ? '—' : val}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {tombstoneTrap && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">
                                    Deleting an Element Without a TOMBSTONE / DELETED Marker Breaks Searches Behind It!
                                </span>{' '}
                                Searching for <span className="font-mono">21</span> probes Slot 0 → Slot 1 (EMPTY!) and quits
                                early!
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Concept</span>
                            <span className="col-span-8">Detail</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.concept} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.concept}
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
                            &gt;_ DSA Module 8.6 Linear Probing Trace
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
