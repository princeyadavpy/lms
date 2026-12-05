import React, { useEffect, useState } from 'react';
import {
    AlertTriangle,
    Box,
    Check,
    Copy,
    Pause,
    Play,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    recursion: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'void openDoll(int n) {',
        '    if (n == 0) { cout << "Base Doll 0!\\n"; return; }',
        '    cout << "Opening Doll " << n << endl;',
        '    openDoll(n - 1); // Shrink problem: n -> n - 1!',
        '    cout << "Closing Doll " << n << endl;',
        '}',
    ],
    loop: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'void openDollsLoop(int n) {',
        '    for (int i = n; i >= 1; i--) {',
        '        cout << "Opening Doll " << i << endl;',
        '    }',
        '    cout << "Base Doll 0!\\n";',
        '}',
    ],
};

const DOLL_SEQUENCE = [
    { doll: 4, dir: 'down', line: 6, msg: 'Opening Doll 4 -> calling openDoll(3)...' },
    { doll: 3, dir: 'down', line: 6, msg: 'Opening Doll 3 -> calling openDoll(2)...' },
    { doll: 2, dir: 'down', line: 6, msg: 'Opening Doll 2 -> calling openDoll(1)...' },
    { doll: 1, dir: 'down', line: 6, msg: 'Opening Doll 1 -> calling openDoll(0)...' },
    { doll: 0, dir: 'base', line: 5, msg: 'Base Doll 0 reached! Stopping recursion & snapping back...' },
    { doll: 1, dir: 'up', line: 8, msg: 'Closing Doll 1 (snapping back up).' },
    { doll: 2, dir: 'up', line: 8, msg: 'Closing Doll 2.' },
    { doll: 3, dir: 'up', line: 8, msg: 'Closing Doll 3.' },
    { doll: 4, dir: 'up', line: 8, msg: 'Closing Doll 4 — all nesting dolls reassembled!' },
];

const QUICK_REF_ROWS = [
    {
        aspect: 'How It Repeats',
        iter: 'for / while loop with counter',
        rec: 'Function calls itself on smaller input (n - 1)',
    },
    {
        aspect: 'Stop Condition',
        iter: 'Loop condition (i >= 1)',
        rec: 'Base Case (if (n == 0) return;)',
    },
    {
        aspect: 'Memory Used',
        iter: 'O(1) single loop variable',
        rec: 'O(N) Call Stack frames',
    },
];

export default function RecursionIntroVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [viewMode, setViewMode] = useState('recursion'); // 'recursion' | 'loop'
    const [stepIdx, setStepIdx] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [noShrinkTrap, setNoShrinkTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Russian Nesting Dolls ready: openDoll(4) -> openDoll(3) -> ... -> Base Doll 0!',
        'Click Open Next Smaller Doll ▶ or Auto-Play!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
        if (onLog) onLog(msg);
    };

    const codeLines = TAB_CODES[viewMode];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const current = DOLL_SEQUENCE[stepIdx];

    const handleStep = () => {
        setNoShrinkTrap(false);
        const next = stepIdx >= DOLL_SEQUENCE.length - 1 ? 0 : stepIdx + 1;
        setStepIdx(next);
        appendTrace(DOLL_SEQUENCE[next].msg);
    };

    useEffect(() => {
        if (!playing || noShrinkTrap) return undefined;
        if (stepIdx >= DOLL_SEQUENCE.length - 1) {
            const stopT = setTimeout(() => setPlaying(false), 0);
            return () => clearTimeout(stopT);
        }
        const timer = setTimeout(() => {
            const next = stepIdx + 1;
            setStepIdx(next);
            appendTrace(DOLL_SEQUENCE[next].msg);
        }, 650);
        return () => clearTimeout(timer);
    });

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 5.1
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Box className="w-3.5 h-3.5" />
                        Introduction to Recursion (A Function Calling Itself)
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
                                &gt;_ recursion_intro.cpp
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
                            const isError = viewMode === 'recursion' && noShrinkTrap && lineNum === 7;
                            const isActive = viewMode === 'recursion' && !noShrinkTrap && current.line === lineNum;
                            return (
                                <div
                                    key={`${viewMode}-${lineNum}`}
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
                        <span>{viewMode === 'recursion' ? 'Self-Call (n - 1)' : 'for Loop'}</span>
                        <span className="text-[#2DD4BF]">Active Doll: {current.doll}</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        {/* Controls */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => setViewMode('recursion')}
                                    className={`text-xs font-medium px-2.5 py-1 rounded-lg border ${
                                        viewMode === 'recursion'
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    Recursion (self-call)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setViewMode('loop')}
                                    className={`text-xs font-medium px-2.5 py-1 rounded-lg border ${
                                        viewMode === 'loop'
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    Loop (for)
                                </button>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={handleStep}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <SkipForward className="w-3.5 h-3.5" />
                                    Open Next Smaller Doll ▶
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setNoShrinkTrap(false);
                                        setPlaying((p) => !p);
                                    }}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#0D181B]"
                                >
                                    {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    {playing ? 'Pause' : 'Auto'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setPlaying(false);
                                        setStepIdx(0);
                                        setNoShrinkTrap(false);
                                    }}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setPlaying(false);
                                        const next = !noShrinkTrap;
                                        setNoShrinkTrap(next);
                                        appendTrace(
                                            next
                                                ? 'TRAP: Calling openDoll(n) WITHOUT shrinking n -> Infinite Loop & Stack Overflow!'
                                                : 'Restored openDoll(n - 1) shrinking step.'
                                        );
                                    }}
                                    className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border ${
                                        noShrinkTrap
                                            ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    No-Shrink Trap
                                </button>
                            </div>
                        </div>

                        {/* Nested Dolls */}
                        <div className="flex flex-wrap items-end justify-center gap-2.5 py-2">
                            {[4, 3, 2, 1, 0].map((d) => {
                                const isActive = current.doll === d;
                                const sizePx = 44 + d * 12;
                                return (
                                    <div
                                        key={`doll-${d}`}
                                        style={{ width: sizePx, height: sizePx }}
                                        className={`rounded-2xl border-2 flex flex-col items-center justify-center font-mono transition-all ${
                                            noShrinkTrap && d === 4
                                                ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300'
                                                : isActive
                                                  ? d === 0
                                                    ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/25 dark:text-[#2DD4BF] scale-105'
                                                    : 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-400/40 dark:bg-amber-400/15 dark:text-amber-300 scale-105'
                                                  : 'border-[#E2E8F0] bg-slate-50 text-[#475569] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#94A3B8]'
                                        }`}
                                    >
                                        <span className="text-xs font-bold">{d === 0 ? 'Base 0' : `Doll ${d}`}</span>
                                        {isActive && (
                                            <span className="text-[9px] font-bold">
                                                {current.dir === 'down'
                                                    ? 'OPEN'
                                                    : current.dir === 'up'
                                                      ? 'CLOSE'
                                                      : 'STOP'}
                                            </span>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        {noShrinkTrap && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">
                                    Calling openDoll(n) Without Shrinking n -&gt; Infinite Loop!
                                </span>{' '}
                                <span className="font-mono">openDoll(4)</span> calls{' '}
                                <span className="font-mono">openDoll(4)</span> forever, never reaching Base Doll 0!
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Aspect</span>
                            <span className="col-span-4">Iteration (Loop)</span>
                            <span className="col-span-5">Recursion</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.aspect} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.aspect}
                                    </span>
                                    <span className="col-span-4 text-[#475569] dark:text-[#94A3B8]">{row.iter}</span>
                                    <span className="col-span-5 text-[#047857] dark:text-[#2DD4BF]">{row.rec}</span>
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
                            &gt;_ DSA Module 5.1 Nesting Dolls Recursion Trace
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
