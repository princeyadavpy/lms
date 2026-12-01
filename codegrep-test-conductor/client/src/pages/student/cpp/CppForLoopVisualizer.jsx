import React, { useState, useEffect, useMemo } from 'react';
import {
    Play,
    Pause,
    RotateCcw,
    SkipForward,
    SkipBack,
    Copy,
    Check,
    Terminal,
    Repeat,
    Layers
} from 'lucide-react';

// ─── Synchronized Reference C++ Program ───────────────────────────────────────
const FOR_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int main() {',
    '    for (int i = 1; i <= 6; i++) {',
    '        if (i == 3) {',
    '            continue;   // Skip lap 3, jump straight to i++!',
    '        }',
    '        if (i == 5) {',
    '            break;      // Emergency exit! Stop the entire loop now!',
    '        }',
    '        cout << i << " ";',
    '    }',
    '    cout << "\\nLoop Finished!" << endl;',
    '    return 0;',
    '}'
];

function buildForSteps(useContinue, useBreak) {
    const steps = [];
    const printed = [];
    const lapStatus = {}; // 1..6 -> 'printed' | 'skipped' | 'broken'

    steps.push({
        phase: 'init',
        i: 1,
        line: 5,
        printed: [],
        lapStatus: {},
        tone: 'normal',
        msg: 'INIT: int i = 1 runs ONCE before the loop starts.'
    });

    for (let i = 1; i <= 6; i++) {
        steps.push({
            phase: 'cond',
            i,
            line: 5,
            printed: [...printed],
            lapStatus: { ...lapStatus },
            tone: 'normal',
            msg: `CONDITION: Is i (${i}) <= 6? TRUE -> enter loop body for lap ${i}.`
        });

        if (useContinue && i === 3) {
            lapStatus[i] = 'skipped';
            steps.push({
                phase: 'body',
                i,
                line: 7,
                printed: [...printed],
                lapStatus: { ...lapStatus },
                tone: 'continue',
                msg: 'CONTINUE! i == 3 matched: skip cout and jump straight to Update (i++)!'
            });
        } else if (useBreak && i === 5) {
            lapStatus[i] = 'broken';
            steps.push({
                phase: 'body',
                i,
                line: 10,
                printed: [...printed],
                lapStatus: { ...lapStatus },
                tone: 'break',
                msg: 'BREAK! i == 5 matched: emergency exit out of the entire for loop!'
            });
            break;
        } else {
            printed.push(i);
            lapStatus[i] = 'printed';
            steps.push({
                phase: 'body',
                i,
                line: 12,
                printed: [...printed],
                lapStatus: { ...lapStatus },
                tone: 'normal',
                msg: `BODY: cout prints ${i} to the terminal.`
            });
        }

        steps.push({
            phase: 'update',
            i: i + 1,
            line: 5,
            printed: [...printed],
            lapStatus: { ...lapStatus },
            tone: 'normal',
            msg: `UPDATE: i++ increments counter from ${i} to ${i + 1}.`
        });
    }

    if (!useBreak) {
        steps.push({
            phase: 'cond',
            i: 7,
            line: 5,
            printed: [...printed],
            lapStatus: { ...lapStatus },
            tone: 'normal',
            msg: 'CONDITION: Is i (7) <= 6? FALSE -> loop ends naturally.'
        });
    }

    steps.push({
        phase: 'done',
        i: useBreak ? 5 : 7,
        line: 14,
        printed: [...printed],
        lapStatus: { ...lapStatus },
        tone: 'normal',
        msg: `FINISHED: Printed [${printed.join(' ')}] and exited with "Loop Finished!".`
    });

    return steps;
}

export default function CppForLoopVisualizer() {
    const [useContinue, setUseContinue] = useState(true);
    const [useBreak, setUseBreak] = useState(true);
    const [stepIdx, setStepIdx] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [copied, setCopied] = useState(false);

    const steps = useMemo(() => buildForSteps(useContinue, useBreak), [useContinue, useBreak]);
    const cur = steps[Math.min(stepIdx, steps.length - 1)];

    useEffect(() => {
        if (!isPlaying || stepIdx >= steps.length - 1) return undefined;
        const timer = setTimeout(() => {
            setStepIdx((idx) => {
                const next = Math.min(idx + 1, steps.length - 1);
                if (next >= steps.length - 1) setIsPlaying(false);
                return next;
            });
        }, 800);
        return () => clearTimeout(timer);
    }, [isPlaying, stepIdx, steps.length]);

    const displayedLines = FOR_LINES.map((line, i) => {
        const lineNum = i + 1;
        if (!useContinue && lineNum === 7) return '            // continue; (disabled)';
        if (!useBreak && lineNum === 10) return '            // break;    (disabled)';
        return line;
    });

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(displayedLines.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    const recentLogs = steps
        .slice(Math.max(0, stepIdx - 4), stepIdx + 1)
        .reverse()
        .map((s) => s.msg);

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Header Strip Only */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 3.2
                </span>
                <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold">
                    <Repeat className="w-3.5 h-3.5" />
                    <span>for Loop, break &amp; continue</span>
                </div>
            </div>

            {/* Single Unified Two-Column Studio */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* LEFT COLUMN (5 cols): macOS Reference Code Window */}
                <div className="lg:col-span-5 bg-[#0D181B] rounded-2xl border border-[#1E2E33] shadow-lg overflow-hidden flex flex-col">
                    <div className="px-4 py-2.5 bg-[#111E22] border-b border-[#1E2E33] flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1.5 mr-1">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                                <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" />
                            </div>
                            <Terminal className="w-3.5 h-3.5 text-[#2DD4BF]" />
                            <span className="font-mono text-xs font-semibold text-slate-200">
                                &gt;_ for_loop_lab.cpp
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-[#2DD4BF]/15 text-[#5EEAD4] border border-[#2DD4BF]/30">
                                C++17
                            </span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#142327] text-slate-200 hover:bg-[#1E2E33] border border-[#263B42]"
                            >
                                {copied ? <Check className="w-3 h-3 text-[#2DD4BF]" /> : <Copy className="w-3 h-3" />}
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    <div className="p-3.5 font-mono text-[11.5px] leading-relaxed overflow-x-auto">
                        {displayedLines.map((line, idx) => {
                            const lineNum = idx + 1;
                            const isActive = cur.line === lineNum;
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isActive
                                            ? cur.tone === 'continue'
                                                ? 'bg-amber-500/20 border-l-2 border-amber-400 text-amber-200'
                                                : cur.tone === 'break'
                                                    ? 'bg-rose-500/20 border-l-2 border-rose-400 text-rose-200'
                                                    : 'bg-[#2DD4BF]/15 border-l-2 border-[#2DD4BF] text-white'
                                            : 'text-slate-300 border-l-2 border-transparent'
                                    }`}
                                >
                                    <span className="w-6 shrink-0 select-none text-slate-500 text-right mr-3">
                                        {lineNum}
                                    </span>
                                    <span className="whitespace-pre">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="px-4 py-2 bg-[#111E22] border-t border-[#1E2E33] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                        <span className="text-slate-400">
                            Counter i: <span className="text-[#2DD4BF] font-semibold">{cur.i}</span>
                        </span>
                        <span className="text-slate-400">
                            Printed: <span className="text-[#2DD4BF] font-semibold">{cur.printed.join(' ') || '—'}</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Loop Race Track */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    {/* Playback + Toggle Controls */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => {
                                    setIsPlaying(false);
                                    setStepIdx((i) => Math.max(0, i - 1));
                                }}
                                disabled={stepIdx <= 0}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] disabled:opacity-40"
                            >
                                <SkipBack className="w-3.5 h-3.5" />
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsPlaying((p) => !p)}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white dark:bg-[#2DD4BF] dark:hover:bg-[#5EEAD4] dark:text-[#091315]"
                            >
                                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                {isPlaying ? 'Pause' : 'Auto-Play'}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsPlaying(false);
                                    setStepIdx((i) => Math.min(steps.length - 1, i + 1));
                                }}
                                disabled={stepIdx >= steps.length - 1}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] disabled:opacity-40"
                            >
                                Step
                                <SkipForward className="w-3.5 h-3.5" />
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsPlaying(false);
                                    setStepIdx(0);
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] text-[#475569] dark:text-[#94A3B8]"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                            <button
                                type="button"
                                onClick={() => {
                                    setIsPlaying(false);
                                    setUseContinue((v) => !v);
                                    setStepIdx(0);
                                }}
                                className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold border ${
                                    useContinue
                                        ? 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A] dark:bg-amber-400/20 dark:text-amber-300 dark:border-amber-400/30'
                                        : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] opacity-60'
                                }`}
                            >
                                continue (i==3): {useContinue ? 'ON' : 'OFF'}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsPlaying(false);
                                    setUseBreak((v) => !v);
                                    setStepIdx(0);
                                }}
                                className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold border ${
                                    useBreak
                                        ? 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3] dark:bg-rose-400/20 dark:text-rose-300 dark:border-rose-400/30'
                                        : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] opacity-60'
                                }`}
                            >
                                break (i==5): {useBreak ? 'ON' : 'OFF'}
                            </button>
                        </div>
                    </div>

                    {/* 4-Phase Loop Anatomy Strip */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center font-mono text-[11px]">
                        {[
                            { id: 'init', label: '1. Init (i = 1)' },
                            { id: 'cond', label: '2. Cond (i <= 6)' },
                            { id: 'body', label: '3. Body' },
                            { id: 'update', label: '4. Update (i++)' }
                        ].map((ph) => (
                            <div
                                key={ph.id}
                                className={`p-2 rounded-xl border font-bold ${
                                    cur.phase === ph.id
                                        ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                        : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]'
                                }`}
                            >
                                {ph.label}
                            </div>
                        ))}
                    </div>

                    {/* 6-Lap Race Track */}
                    <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                        {[1, 2, 3, 4, 5, 6].map((lap) => {
                            const st = cur.lapStatus[lap];
                            const isCurrent = cur.i === lap && cur.phase !== 'done';
                            let cls = 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]';
                            if (st === 'printed') {
                                cls = 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF] dark:text-[#5EEAD4]';
                            } else if (st === 'skipped') {
                                cls = 'bg-[#FEF3C7] border-[#B45309] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400 dark:text-amber-300';
                            } else if (st === 'broken') {
                                cls = 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C] dark:bg-rose-400/15 dark:border-rose-400 dark:text-rose-300';
                            } else if (isCurrent) {
                                cls = 'bg-white dark:bg-[#142327] border-[#134E4A] dark:border-[#2DD4BF] ring-2 ring-[#2DD4BF]/25';
                            }
                            return (
                                <div key={lap} className={`p-2.5 rounded-xl border text-center font-mono ${cls}`}>
                                    <div className="text-xs font-bold">i = {lap}</div>
                                    <div className="text-[10px] mt-0.5 font-sans font-semibold">
                                        {st === 'printed'
                                            ? 'Printed'
                                            : st === 'skipped'
                                                ? 'continue'
                                                : st === 'broken'
                                                    ? 'break!'
                                                    : isCurrent
                                                        ? 'Active'
                                                        : 'Pending'}
                                    </div>
                                </div>
                            );
                        })}
                    </div>

                    {/* Live Terminal Output */}
                    <div className="p-3 rounded-xl bg-[#0D181B] border border-[#1E2E33] font-mono text-xs text-[#2DD4BF]">
                        <span className="text-slate-400 mr-2">$ ./for_loop &rarr;</span>
                        {cur.printed.join(' ')}
                        {cur.phase === 'done' ? '  |  Loop Finished!' : ''}
                    </div>

                    {/* Quick Anatomy Reference */}
                    <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="inline-flex items-center gap-1.5 font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                            <Layers className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" />
                            Jump Rule:
                        </span>
                        <span className="text-[#475569] dark:text-[#94A3B8]">
                            <strong className="text-[#B45309] dark:text-amber-300">continue</strong> skips 1 lap &rarr; <code className="font-mono">i++</code> |{' '}
                            <strong className="text-[#BE123C] dark:text-rose-300">break</strong> exits the entire loop!
                        </span>
                    </div>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="rounded-2xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-slate-300 p-4 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1E2E33] pb-1.5 mb-1.5">
                    <span className="font-bold text-[#0F172A] dark:text-[#2DD4BF]">
                        &gt;_ C++ Module 3.2 Loop Cycle &amp; Jump Trace
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">Real-Time Output</span>
                </div>
                {recentLogs.map((entry, idx) => (
                    <div key={idx} className={idx === 0 ? 'font-semibold text-[#0F172A] dark:text-white' : 'opacity-75'}>
                        &gt; {entry}
                    </div>
                ))}
            </div>
        </div>
    );
}
