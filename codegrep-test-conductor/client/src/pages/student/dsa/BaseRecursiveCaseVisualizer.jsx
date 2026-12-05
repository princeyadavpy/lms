import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    OctagonAlert,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int power2(int n) {',
    '    if (n == 0) return 1;        // BRAKE PEDAL (Base Case)',
    '    return 2 * power2(n - 1);    // GAS PEDAL (Recursive Case)',
    '}',
];

const QUICK_REF_ROWS = [
    {
        part: 'Base Case (Brake Pedal)',
        role: 'if (n == 0) return 1; — Stops recursion cleanly',
    },
    {
        part: 'Recursive Case (Gas Pedal)',
        role: '2 * power2(n - 1) — Shrinks problem toward Base Case',
    },
    {
        part: 'Missing Base Case',
        role: 'Runs past 0 -> -1 -> -2... -> Stack Overflow Crash!',
    },
];

export default function BaseRecursiveCaseVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [hasBaseCase, setHasBaseCase] = useState(true);
    const [frames, setFrames] = useState([3]);
    const [stopped, setStopped] = useState(false);
    const [exploded, setExploded] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'power2(3) loaded WITH Base Case (Brake Pedal). Click Step ▶!',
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

    const resetSim = (baseFlag = hasBaseCase) => {
        setHasBaseCase(baseFlag);
        setFrames([3]);
        setStopped(false);
        setExploded(false);
        appendTrace(
            baseFlag
                ? 'Reset WITH Base Case: if (n == 0) return 1;'
                : 'Reset WITHOUT Base Case (Brake Pedal removed!) — watch it shoot past 0!'
        );
    };

    const handleStep = () => {
        if (stopped || exploded) {
            resetSim();
            return;
        }
        const currN = frames[frames.length - 1];
        if (hasBaseCase && currN === 0) {
            setStopped(true);
            appendTrace('BRAKE PEDAL HIT at n == 0! Returned 1 cleanly (power2(3) = 8).');
            return;
        }
        const nextN = currN - 1;
        const nextFrames = [...frames, nextN];
        setFrames(nextFrames);
        if (!hasBaseCase && nextN <= -3) {
            setExploded(true);
            appendTrace('CRASH: Segmentation Fault — Stack Overflow! (Missing Base Case!)');
        } else if (hasBaseCase && nextN === 0) {
            setStopped(true);
            appendTrace('power2(0) hit Base Case -> Returned 1 cleanly! Result = 8.');
        } else {
            appendTrace(`Gas Pedal: power2(${currN}) called power2(${nextN}).`);
        }
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 5.3
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <OctagonAlert className="w-3.5 h-3.5" />
                        Base Case (Brake) vs. Recursive Case (Gas)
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
                                &gt;_ base_vs_recursive.cpp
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
                            const displayLine = !hasBaseCase && lineNum === 5 ? '    // if (n == 0) return 1;  <-- COMMENTED OUT!' : line;
                            const isError = !hasBaseCase && lineNum === 5;
                            const isActive = hasBaseCase && lineNum === (stopped ? 5 : 6);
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
                                    <span className="whitespace-pre text-slate-200">{displayLine || ' '}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="px-3 py-2 bg-[#111E22] border-t border-[#1E2E33] flex items-center justify-between text-[11px] font-mono text-slate-400">
                        <span>Base Case: {hasBaseCase ? 'ON' : 'COMMENTED OUT'}</span>
                        <span className={exploded ? 'text-rose-400' : 'text-[#2DD4BF]'}>
                            {exploded ? 'STACK OVERFLOW' : stopped ? 'Result = 8' : 'Running'}
                        </span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => resetSim(true)}
                                    className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                        hasBaseCase
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    With Base Case
                                </button>
                                <button
                                    type="button"
                                    onClick={() => resetSim(false)}
                                    className={`inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                        !hasBaseCase
                                            ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    Comment Out Base Case Trap
                                </button>
                            </div>

                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={handleStep}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <SkipForward className="w-3.5 h-3.5" />
                                    {stopped || exploded ? 'Restart' : 'Step ▶'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => resetSim()}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>

                        {/* Frames */}
                        <div className="flex flex-wrap gap-2">
                            {frames.map((n, idx) => (
                                <div
                                    key={`f-${idx}-${n}`}
                                    className={`rounded-xl border px-3 py-2 font-mono text-xs font-bold ${
                                        exploded && n < 0
                                            ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300'
                                            : stopped && n === 0
                                              ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                              : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                    }`}
                                >
                                    power2({n})
                                </div>
                            ))}
                        </div>

                        {exploded && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">
                                    Segmentation Fault: Stack Overflow (Missing Base Case!)
                                </span>{' '}
                                Without a Brake Pedal at <span className="font-mono">n == 0</span>, calls shoot past{' '}
                                <span className="font-mono">0 → -1 → -2 → -3...</span> until Call Stack RAM runs out!
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Component</span>
                            <span className="col-span-8">Role</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.part} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.part}
                                    </span>
                                    <span className="col-span-8 text-[#475569] dark:text-[#94A3B8]">{row.role}</span>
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
                            &gt;_ DSA Module 5.3 Base vs. Recursive Case Trace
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
