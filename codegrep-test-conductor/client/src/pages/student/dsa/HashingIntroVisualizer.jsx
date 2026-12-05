import React, { useState } from 'react';
import {
    Check,
    Copy,
    Hash,
    Terminal,
    Zap,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int hashKey(int key) { return key % 7; } // Magic Locker Key!',
    '',
    'int main() {',
    '    int table[7] = {14, -1, 42, -1, 25, 31, 53};',
    '    int key = 25;',
    '    int slot = hashKey(key); // 25 % 7 = 4 -> 1 direct jump O(1)!',
    '    cout << "Found at slot " << slot << endl;',
    '    return 0;',
    '}',
];

const TABLE_SLOTS = [14, null, 42, null, 25, 31, 53];
const QUICK_KEYS = [14, 25, 31, 42, 53];

const QUICK_REF_ROWS = [
    {
        method: 'Array Linear Search',
        steps: 'Checks slot 0 -> 1 -> 2 -> ...',
        complexity: 'O(N)',
    },
    {
        method: 'Direct Hash Lookup',
        steps: 'Computes key % 7 -> jumps straight to slot',
        complexity: 'O(1) average',
    },
];

export default function HashingIntroVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [selectedKey, setSelectedKey] = useState(25);

    const [traceLogs, setTraceLogs] = useState([
        'Magic Locker Key (key % 7): key = 25 -> 25 % 7 = Slot 4 -> 1 Step O(1)!',
        'Pick any key (14, 25, 31, 42, 53) to race Linear Search vs Hash Lookup!',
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

    const targetSlot = selectedKey % 7;
    const linearChecks = TABLE_SLOTS.indexOf(selectedKey) + 1;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 8.1
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Hash className="w-3.5 h-3.5" />
                        Introduction to Hashing (Magic Locker Key: key % 7)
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
                                &gt;_ hashing_intro.cpp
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
                            const isActive = lineNum === 9;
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
                        <span>{selectedKey} % 7 = {targetSlot}</span>
                        <span className="text-[#2DD4BF]">1 Jump O(1)</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-xs font-semibold mr-1">Pick Key:</span>
                            {QUICK_KEYS.map((k) => (
                                <button
                                    key={k}
                                    type="button"
                                    onClick={() => {
                                        setSelectedKey(k);
                                        const s = k % 7;
                                        const lin = TABLE_SLOTS.indexOf(k) + 1;
                                        appendTrace(
                                            `Key ${k}: Hash Lookup = ${k} % 7 = Slot ${s} (1 step!) vs Linear Search (${lin} checks).`
                                        );
                                    }}
                                    className={`font-mono text-xs px-3 py-1.5 rounded-lg border ${
                                        selectedKey === k
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    {k}
                                </button>
                            ))}
                        </div>

                        {/* Locker Grid */}
                        <div className="grid grid-cols-7 gap-1.5">
                            {TABLE_SLOTS.map((val, idx) => {
                                const isHit = idx === targetSlot;
                                return (
                                    <div
                                        key={`ht-${idx}`}
                                        className={`rounded-xl border p-2 text-center font-mono ${
                                            isHit
                                                ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF] scale-[1.04]'
                                                : 'border-[#E2E8F0] bg-slate-50 text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#F8FAFC]'
                                        }`}
                                    >
                                        <div className="text-[10px] opacity-70">slot {idx}</div>
                                        <div className="text-sm font-bold">{val === null ? '—' : val}</div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* Race Comparison */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                            <div className="rounded-xl border border-amber-300 dark:border-amber-400/30 bg-amber-50/70 dark:bg-amber-400/10 p-2.5">
                                <div className="text-[11px] font-semibold text-amber-800 dark:text-amber-300">
                                    Array Linear Search (O(N))
                                </div>
                                <div className="font-bold mt-0.5">{linearChecks} comparisons to reach {selectedKey}</div>
                            </div>
                            <div className="rounded-xl border border-emerald-300 dark:border-emerald-400/30 bg-[#ECFDF5] dark:bg-emerald-400/15 p-2.5">
                                <div className="text-[11px] font-semibold text-[#047857] dark:text-emerald-300 flex items-center gap-1">
                                    <Zap className="w-3.5 h-3.5" /> Direct Hash Lookup (O(1))
                                </div>
                                <div className="font-bold mt-0.5">
                                    {selectedKey} % 7 = {targetSlot} → 1 step!
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Method</span>
                            <span className="col-span-5">How It Finds Key</span>
                            <span className="col-span-3">Complexity</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.method} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.method}
                                    </span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">{row.steps}</span>
                                    <span className="col-span-3 font-mono text-[#047857] dark:text-[#2DD4BF]">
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
                            &gt;_ DSA Module 8.1 Direct Hash Lookup Trace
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
