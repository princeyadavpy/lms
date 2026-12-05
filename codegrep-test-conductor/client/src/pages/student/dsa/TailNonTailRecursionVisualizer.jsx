import React, { useState } from 'react';
import {
    Check,
    Copy,
    Layers,
    RotateCcw,
    SkipForward,
    Terminal,
    Zap,
} from 'lucide-react';

const TAB_CODES = {
    nontail: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int fact(int n) {',
        '    if (n <= 1) return 1;',
        '    return n * fact(n - 1); // Work (n *) happens AFTER call!',
        '}',
        '// Must keep ALL N stack frames alive: O(N) space!',
    ],
    tail: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int factTail(int n, int acc = 1) {',
        '    if (n <= 1) return acc;',
        '    return factTail(n - 1, n * acc); // Last action IS the call!',
        '}',
        '// Compiler can reuse 1 frame (Tail Call Optimization -> O(1))!',
    ],
};

const NONTAIL_STEPS = [
    { frames: ['fact(4) -> 4 * ?'], line: 6, msg: 'fact(4) must stay on stack waiting for 4 * fact(3).' },
    { frames: ['fact(4) -> 4 * ?', 'fact(3) -> 3 * ?'], line: 6, msg: 'fact(3) pushed, waiting for 3 * fact(2).' },
    { frames: ['fact(4) -> 4 * ?', 'fact(3) -> 3 * ?', 'fact(2) -> 2 * ?'], line: 6, msg: 'fact(2) pushed, waiting for 2 * fact(1).' },
    { frames: ['fact(4) -> 4 * ?', 'fact(3) -> 3 * ?', 'fact(2) -> 2 * ?', 'fact(1) == 1'], line: 5, msg: 'Base case! Now 4 frames must unwind & multiply.' },
];

const TAIL_STEPS = [
    { frame: 'factTail(4, acc = 1)', line: 6, msg: 'Start: factTail(4, acc=1). Zero pending work!' },
    { frame: 'factTail(3, acc = 4)', line: 6, msg: 'TCO reuses frame: factTail(3, 4*1 = 4).' },
    { frame: 'factTail(2, acc = 12)', line: 6, msg: 'TCO reuses frame: factTail(2, 3*4 = 12).' },
    { frame: 'factTail(1, acc = 24) -> returns 24!', line: 5, msg: 'Base case! Returns acc = 24 immediately (1 frame!).' },
];

const QUICK_REF_ROWS = [
    {
        aspect: 'Pending Work After Call?',
        nontail: 'YES (n * fact(n - 1))',
        tail: 'NO (answer carried in acc)',
    },
    {
        aspect: 'Stack Space',
        nontail: 'O(N) stack frames',
        tail: 'O(1) with Tail Call Optimization (TCO)',
    },
];

export default function TailNonTailRecursionVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('nontail');
    const [copied, setCopied] = useState(false);
    const [stepIdx, setStepIdx] = useState(0);

    const [traceLogs, setTraceLogs] = useState([
        'Non-Tail Recursion: fact(4) keeps pending multiplications on the Call Stack.',
        'Switch to Tab 2 (Tail Recursion) to see Tail Call Optimization (TCO)!',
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

    const handleStep = () => {
        const list = activeTab === 'nontail' ? NONTAIL_STEPS : TAIL_STEPS;
        const next = stepIdx >= list.length - 1 ? 0 : stepIdx + 1;
        setStepIdx(next);
        appendTrace(list[next].msg);
    };

    const activeCppLine =
        activeTab === 'nontail' ? NONTAIL_STEPS[stepIdx].line : TAIL_STEPS[stepIdx].line;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 5.5
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => {
                                setActiveTab('nontail');
                                setStepIdx(0);
                                appendTrace('Switched to Tab 1: Non-Tail Recursion (Work After Call).');
                            }}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'nontail'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Layers className="w-3.5 h-3.5" />
                            1. Non-Tail Recursion (Work After Call)
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setActiveTab('tail');
                                setStepIdx(0);
                                appendTrace('Switched to Tab 2: Tail Recursion (Last Action Is the Call).');
                            }}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'tail'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Zap className="w-3.5 h-3.5" />
                            2. Tail Recursion (Last Action Is the Call)
                        </button>
                    </div>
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
                                &gt;_ tail_vs_nontail.cpp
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
                        {codeLines.map((line, index) => {
                            const lineNum = index + 1;
                            const isActive = activeCppLine === lineNum;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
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
                        <span>{activeTab === 'nontail' ? 'O(N) Stack Frames' : 'TCO: O(1) Frame'}</span>
                        <span className="text-[#2DD4BF]">Step {stepIdx + 1} / 4</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={handleStep}
                                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                            >
                                <SkipForward className="w-3.5 h-3.5" />
                                Step ▶
                            </button>
                            <button
                                type="button"
                                onClick={() => setStepIdx(0)}
                                className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Reset
                            </button>
                        </div>

                        {activeTab === 'nontail' ? (
                            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-3 space-y-1.5">
                                {[...NONTAIL_STEPS[stepIdx].frames].reverse().map((frame, i) => (
                                    <div
                                        key={frame}
                                        className={`rounded-lg border px-3 py-2 font-mono text-xs ${
                                            i === 0
                                                ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300 font-bold'
                                                : 'border-[#E2E8F0] bg-white dark:border-[#1E2E33] dark:bg-[#111E22]'
                                        }`}
                                    >
                                        {frame}
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="rounded-xl border border-emerald-400 dark:border-[#2DD4BF] bg-[#ECFDF5] dark:bg-[#2DD4BF]/15 p-3 font-mono text-xs font-bold text-[#047857] dark:text-[#2DD4BF]">
                                Single Reused TCO Frame: {TAIL_STEPS[stepIdx].frame}
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Aspect</span>
                            <span className="col-span-4">Non-Tail</span>
                            <span className="col-span-4">Tail Recursion</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.aspect} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.aspect}
                                    </span>
                                    <span className="col-span-4 text-[#475569] dark:text-[#94A3B8]">{row.nontail}</span>
                                    <span className="col-span-4 text-[#047857] dark:text-[#2DD4BF]">{row.tail}</span>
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
                            &gt;_ DSA Module 5.5 Tail vs. Non-Tail Trace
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
