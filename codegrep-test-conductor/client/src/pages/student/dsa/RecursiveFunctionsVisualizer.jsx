import React, { useState } from 'react';
import {
    ArrowDown,
    ArrowUp,
    Check,
    Copy,
    Layers,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int sumN(int n) {',
    '    if (n <= 1) return 1;        // Base case',
    '    int sub = sumN(n - 1);       // Winding: pause & push frame!',
    '    return n + sub;              // Unwinding: resume & return!',
    '}',
    '',
    'int main() {',
    '    cout << sumN(4) << endl;     // 4+3+2+1 = 10',
    '    return 0;',
    '}',
];

const STEPS = [
    { phase: 'winding', frames: ['sumN(4): waits for 4 + sumN(3)'], line: 6, msg: 'Winding: Called sumN(4) -> paused waiting for sumN(3).' },
    { phase: 'winding', frames: ['sumN(4): waits for 4 + sumN(3)', 'sumN(3): waits for 3 + sumN(2)'], line: 6, msg: 'Winding: Pushed sumN(3) -> paused waiting for sumN(2).' },
    { phase: 'winding', frames: ['sumN(4): waits for 4 + sumN(3)', 'sumN(3): waits for 3 + sumN(2)', 'sumN(2): waits for 2 + sumN(1)'], line: 6, msg: 'Winding: Pushed sumN(2) -> paused waiting for sumN(1).' },
    { phase: 'base', frames: ['sumN(4): waits for 4 + sumN(3)', 'sumN(3): waits for 3 + sumN(2)', 'sumN(2): waits for 2 + sumN(1)', 'sumN(1): Base Case -> returns 1!'], line: 5, msg: 'Base Case hit at sumN(1)! Returning 1 up the stack.' },
    { phase: 'unwinding', frames: ['sumN(4): waits for 4 + sumN(3)', 'sumN(3): waits for 3 + sumN(2)', 'sumN(2): 2 + 1 = returns 3!'], line: 7, msg: 'Unwinding: sumN(2) resumed -> 2 + 1 = 3.' },
    { phase: 'unwinding', frames: ['sumN(4): waits for 4 + sumN(3)', 'sumN(3): 3 + 3 = returns 6!'], line: 7, msg: 'Unwinding: sumN(3) resumed -> 3 + 3 = 6.' },
    { phase: 'done', frames: ['sumN(4): 4 + 6 = returns 10!'], line: 11, msg: 'Unwinding complete: sumN(4) returned 10!' },
];

const QUICK_REF_ROWS = [
    {
        phase: 'Winding Phase',
        action: 'Frames push onto Call Stack until base case is reached',
    },
    {
        phase: 'Unwinding Phase',
        action: 'Frames pop in LIFO order, passing return values back up',
    },
];

export default function RecursiveFunctionsVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [stepIdx, setStepIdx] = useState(0);

    const [traceLogs, setTraceLogs] = useState([
        'Call Stack ready for sumN(4). Click Step Call Stack ▶ to watch Winding & Unwinding!',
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

    const current = STEPS[stepIdx];

    const handleStep = () => {
        const next = stepIdx >= STEPS.length - 1 ? 0 : stepIdx + 1;
        setStepIdx(next);
        appendTrace(STEPS[next].msg);
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 5.2
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Layers className="w-3.5 h-3.5" />
                        Recursive Functions (Winding &amp; Unwinding Call Stack)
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
                                &gt;_ recursive_sum.cpp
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
                            const isActive = current.line === lineNum;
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
                        <span>Phase: {current.phase.toUpperCase()}</span>
                        <span className="text-[#2DD4BF]">Frames: {current.frames.length}</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handleStep}
                                    className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <SkipForward className="w-3.5 h-3.5" />
                                    {stepIdx >= STEPS.length - 1 ? 'Restart sumN(4)' : 'Step Call Stack ▶'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setStepIdx(0);
                                        appendTrace('Reset to sumN(4) initial call.');
                                    }}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Reset
                                </button>
                            </div>

                            <span
                                className={`inline-flex items-center gap-1 font-mono text-xs font-bold px-2.5 py-1 rounded-full border ${
                                    current.phase === 'winding'
                                        ? 'bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30'
                                        : 'bg-[#ECFDF5] text-[#047857] border-emerald-300 dark:bg-emerald-400/15 dark:text-emerald-300 dark:border-emerald-400/30'
                                }`}
                            >
                                {current.phase === 'winding' ? (
                                    <ArrowDown className="w-3 h-3" />
                                ) : (
                                    <ArrowUp className="w-3 h-3" />
                                )}
                                {current.phase.toUpperCase()}
                            </span>
                        </div>

                        {/* Call Stack Frames */}
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-3 space-y-1.5">
                            {[...current.frames].reverse().map((frame, i) => {
                                const isTop = i === 0;
                                return (
                                    <div
                                        key={frame}
                                        className={`rounded-lg border px-3 py-2 font-mono text-xs transition-all ${
                                            isTop
                                                ? current.phase === 'winding'
                                                    ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300 font-bold'
                                                    : 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF] font-bold'
                                                : 'border-[#E2E8F0] bg-white text-[#475569] dark:border-[#1E2E33] dark:bg-[#111E22] dark:text-[#94A3B8]'
                                        }`}
                                    >
                                        {frame}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Phase</span>
                            <span className="col-span-8">What Happens on the Call Stack</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.phase} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.phase}
                                    </span>
                                    <span className="col-span-8 text-[#475569] dark:text-[#94A3B8]">{row.action}</span>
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
                            &gt;_ DSA Module 5.2 Call Stack Winding &amp; Unwinding Trace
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
