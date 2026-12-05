import React, { useState } from 'react';
import {
    AlertTriangle,
    Boxes,
    Check,
    Copy,
    Ruler,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int main() {',
    '    // 5 contiguous 4-byte integers in RAM (Base = 2000)',
    '    int arr[5] = {12, 27, 35, 48, 63};',
    '',
    '    int len = sizeof(arr) / sizeof(arr[0]); // 20 / 4 = 5',
    '    cout << "Length = " << len << endl;',
    '    cout << "arr[2] = " << arr[2] << endl; // 2000 + 2*4 = 2008',
    '    return 0;',
    '}',
];

const ARRAY_DATA = [12, 27, 35, 48, 63];

const QUICK_REF_ROWS = [
    {
        concept: 'Contiguous RAM',
        formula: 'Base + i × sizeof(T)',
        note: 'Elements sit side-by-side with zero gaps',
    },
    {
        concept: '0-Based Index',
        formula: 'Valid: 0 .. N - 1',
        note: 'Index i = offset steps from Base Address',
    },
    {
        concept: 'Array Length',
        formula: 'sizeof(arr) / sizeof(arr[0])',
        note: '20 bytes / 4 bytes = 5 elements',
    },
    {
        concept: 'Fixed Capacity',
        formula: 'Cannot resize in-place',
        note: 'Out-of-bounds arr[5] causes Undefined Behavior',
    },
];

export default function ArrayIntroVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [selectedIdx, setSelectedIdx] = useState(2);
    const [trapActive, setTrapActive] = useState(false);
    const [showLengthCalc, setShowLengthCalc] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Array arr[5] = {12, 27, 35, 48, 63} allocated at Base Address 2000.',
        'Click any locker (0-4) to compute Base + i × 4 in O(1) time!',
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

    const activeAddr = 2000 + selectedIdx * 4;
    const activeCppLine = trapActive ? null : showLengthCalc ? 8 : 10;
    const errorLine = trapActive ? 10 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Screen Pill Header */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 2.1
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Boxes className="w-3.5 h-3.5" />
                        Introduction to Arrays (Row of Contiguous Lockers in RAM)
                    </span>
                </div>
            </div>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS Reference Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ array_intro.cpp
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
                            const isError = errorLine === lineNum;
                            const isActive = !isError && activeCppLine === lineNum;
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

                    <div className="px-3 py-2 bg-[#111E22] border-t border-[#1E2E33] flex items-center justify-between text-[11px] font-mono text-slate-400">
                        <span>Base = 2000 | int = 4B</span>
                        <span className="text-[#2DD4BF]">Total = 20 Bytes</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        {/* Action Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <button
                                type="button"
                                onClick={() => {
                                    setTrapActive(false);
                                    const next = !showLengthCalc;
                                    setShowLengthCalc(next);
                                    appendTrace(
                                        next
                                            ? 'Length Calculator: sizeof(arr) = 20 bytes / sizeof(arr[0]) = 4 bytes = 5 elements.'
                                            : 'Closed length calculator.'
                                    );
                                }}
                                className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
                                    showLengthCalc
                                        ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                <Ruler className="w-3.5 h-3.5" />
                                sizeof(arr) / sizeof(arr[0]) Calculator
                            </button>

                            <button
                                type="button"
                                onClick={() => {
                                    const next = !trapActive;
                                    setTrapActive(next);
                                    setShowLengthCalc(false);
                                    appendTrace(
                                        next
                                            ? 'TRAP: Out-of-bounds arr[5] reads garbage RAM at 2020! Arrays have fixed capacity (indices 0..4).'
                                            : 'Cleared Out-of-Bounds & Capacity Overflow trap.'
                                    );
                                }}
                                className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
                                    trapActive
                                        ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                <AlertTriangle className="w-3.5 h-3.5" />
                                {trapActive ? 'Hide arr[5] Overflow Trap' : 'Out-of-Bounds arr[5] Trap'}
                            </button>
                        </div>

                        {/* Locker Row */}
                        <div className="grid grid-cols-5 gap-2">
                            {ARRAY_DATA.map((val, idx) => {
                                const isSelected = !trapActive && selectedIdx === idx;
                                const addr = 2000 + idx * 4;
                                return (
                                    <button
                                        key={`locker-${idx}`}
                                        type="button"
                                        onClick={() => {
                                            setTrapActive(false);
                                            setShowLengthCalc(false);
                                            setSelectedIdx(idx);
                                            appendTrace(
                                                `O(1) Address: arr[${idx}] = ${val} at 2000 + (${idx} × 4) = ${addr}.`
                                            );
                                        }}
                                        className={`rounded-xl border p-2.5 text-center transition-all ${
                                            isSelected
                                                ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF] scale-[1.03]'
                                                : 'border-[#E2E8F0] bg-slate-50 text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#F8FAFC]'
                                        }`}
                                    >
                                        <div className="font-mono text-[10px] opacity-75">idx {idx}</div>
                                        <div className="font-mono text-base font-bold my-0.5">{val}</div>
                                        <div className="font-mono text-[10px] opacity-75">@{addr}</div>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Trap / Length Calc / O(1) Address Output */}
                        {trapActive ? (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-3 text-xs text-rose-700 dark:text-rose-300 space-y-1">
                                <div className="font-bold">
                                    Out-of-Bounds arr[5] &amp; Fixed Capacity Overflow!
                                </div>
                                <div>
                                    Slot <span className="font-mono">arr[5]</span> at address{' '}
                                    <span className="font-mono">2020</span> does NOT belong to{' '}
                                    <span className="font-mono">arr</span>. Fixed-size arrays cannot grow past 5 slots!
                                </div>
                            </div>
                        ) : showLengthCalc ? (
                            <div className="rounded-xl border border-emerald-200 dark:border-emerald-400/30 bg-[#ECFDF5] dark:bg-emerald-400/15 p-3 font-mono text-xs text-[#047857] dark:text-emerald-300 flex flex-wrap items-center justify-between gap-2">
                                <span>sizeof(arr) = 5 × 4B = 20B</span>
                                <span>sizeof(arr[0]) = 4B</span>
                                <span className="font-bold">len = 20 / 4 = 5</span>
                            </div>
                        ) : (
                            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                                <span>
                                    Address(arr[{selectedIdx}]) = 2000 + ({selectedIdx} × 4) ={' '}
                                    <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">{activeAddr}</span>
                                </span>
                                <span className="text-[#475569] dark:text-[#94A3B8]">
                                    Value: {ARRAY_DATA[selectedIdx]} (O(1) jump)
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Concept</span>
                            <span className="col-span-4">Formula / Rule</span>
                            <span className="col-span-5">Why It Matters</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.concept} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.concept}
                                    </span>
                                    <span className="col-span-4 font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        {row.formula}
                                    </span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">{row.note}</span>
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
                            &gt;_ DSA Module 2.1 Contiguous Array RAM Trace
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
