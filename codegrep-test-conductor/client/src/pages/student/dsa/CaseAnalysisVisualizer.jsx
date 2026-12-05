import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Search,
    SkipForward,
    Terminal,
    RotateCcw,
} from 'lucide-react';

const SAMPLE_ARRAY = [15, 42, 7, 89, 23, 64, 11, 50];

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int linearSearch(int arr[], int n, int target) {',
    '    for (int i = 0; i < n; i++) {',
    '        if (arr[i] == target) {   // 1 comparison per step',
    '            return i;             // Found! Stop early',
    '        }',
    '    }',
    '    return -1;                    // Scanned all N -> Not Found',
    '}',
];

const QUICK_REF_ROWS = [
    {
        caseName: 'Best Case (Ω)',
        meaning: 'Minimum comparisons possible (target at index 0)',
        complexity: 'Ω(1) — 1 step',
    },
    {
        caseName: 'Average Case (Θ)',
        meaning: 'Expected comparisons over random inputs (~N/2)',
        complexity: 'Θ(N/2) = Θ(N)',
    },
    {
        caseName: 'Worst Case (O)',
        meaning: 'Maximum comparisons (last element or not in array)',
        complexity: 'O(N) — N steps',
    },
];

export default function CaseAnalysisVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [target, setTarget] = useState(15);
    const [scenario, setScenario] = useState('best'); // 'best' | 'average' | 'worst' | 'custom'
    const [stepIdx, setStepIdx] = useState(0); // current index inspected
    const [finished, setFinished] = useState(true);
    const [foundIndex, setFoundIndex] = useState(0);
    const [trapOpen, setTrapOpen] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Best Case loaded: Target = 15 at index 0 -> Found on Step 1 (Omega(1))!',
        'Try Average Case (89), Worst Case (50 or 99), or click any array cell.',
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

    const runInstantPreset = (nextTarget, nextScenario) => {
        setTrapOpen(false);
        setTarget(nextTarget);
        setScenario(nextScenario);
        const idx = SAMPLE_ARRAY.indexOf(nextTarget);
        if (idx >= 0) {
            setStepIdx(idx);
            setFoundIndex(idx);
            setFinished(true);
            appendTrace(
                `${nextScenario.toUpperCase()} CASE: Target ${nextTarget} found at index ${idx} in ${idx + 1} comparison${idx === 0 ? '' : 's'}.`
            );
        } else {
            setStepIdx(SAMPLE_ARRAY.length - 1);
            setFoundIndex(-1);
            setFinished(true);
            appendTrace(
                `WORST CASE: Target ${nextTarget} not present -> Scanned all ${SAMPLE_ARRAY.length} elements (returned -1).`
            );
        }
    };

    const handleResetStepMode = () => {
        setTrapOpen(false);
        setStepIdx(0);
        const match = SAMPLE_ARRAY[0] === target;
        setFoundIndex(match ? 0 : -1);
        setFinished(match);
        appendTrace(
            `Step 1: Checking arr[0] = ${SAMPLE_ARRAY[0]} against target ${target} -> ${match ? 'MATCH!' : 'Not equal.'}`
        );
    };

    const handleStepNext = () => {
        setTrapOpen(false);
        if (finished) {
            handleResetStepMode();
            return;
        }
        const nextIdx = stepIdx + 1;
        if (nextIdx >= SAMPLE_ARRAY.length) {
            setFinished(true);
            setFoundIndex(-1);
            appendTrace(`Reached end of array (${SAMPLE_ARRAY.length} checks). Target ${target} -> Not Found (-1).`);
            return;
        }
        setStepIdx(nextIdx);
        const match = SAMPLE_ARRAY[nextIdx] === target;
        if (match) {
            setFoundIndex(nextIdx);
            setFinished(true);
            appendTrace(
                `Step ${nextIdx + 1}: arr[${nextIdx}] == ${target} -> FOUND! Stopped after ${nextIdx + 1} checks.`
            );
        } else if (nextIdx === SAMPLE_ARRAY.length - 1) {
            setFoundIndex(-1);
            setFinished(true);
            appendTrace(
                `Step ${nextIdx + 1}: arr[${nextIdx}] = ${SAMPLE_ARRAY[nextIdx]} != ${target}. All 8 checked -> -1.`
            );
        } else {
            appendTrace(`Step ${nextIdx + 1}: arr[${nextIdx}] = ${SAMPLE_ARRAY[nextIdx]} != ${target}. Continuing...`);
        }
    };

    const checksDone = stepIdx + 1;
    const activeCppLine = trapOpen ? null : finished ? (foundIndex >= 0 ? 7 : 10) : 6;
    const errorLine = trapOpen ? 7 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Screen Header Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 1.6
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Search className="w-3.5 h-3.5" />
                        Best, Average &amp; Worst Case Analysis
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
                                &gt;_ case_analysis.cpp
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
                        <span>Array N = 8 | Target = {target}</span>
                        <span className="text-[#2DD4BF]">Checks: {checksDone} / 8</span>
                    </div>
                </div>

                {/* Right Column: Linear Search Detective Game */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        {/* 3 One-Click Scenario Presets */}
                        <div className="flex flex-wrap items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => runInstantPreset(15, 'best')}
                                className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
                                    scenario === 'best'
                                        ? 'bg-[#ECFDF5] text-[#047857] border-emerald-400 dark:bg-emerald-400/15 dark:text-emerald-300 dark:border-emerald-400/40'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                Best Case Ω(1): 15
                            </button>
                            <button
                                type="button"
                                onClick={() => runInstantPreset(89, 'average')}
                                className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
                                    scenario === 'average'
                                        ? 'bg-amber-50 text-amber-800 border-amber-400 dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/40'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                Average Case Θ(N): 89
                            </button>
                            <button
                                type="button"
                                onClick={() => runInstantPreset(50, 'worst')}
                                className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
                                    scenario === 'worst' && target === 50
                                        ? 'bg-rose-50 text-rose-700 border-rose-400 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/40'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                Worst Case O(N): 50
                            </button>
                            <button
                                type="button"
                                onClick={() => runInstantPreset(99, 'worst')}
                                className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
                                    scenario === 'worst' && target === 99
                                        ? 'bg-rose-50 text-rose-700 border-rose-400 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/40'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                Missing O(N): 99
                            </button>
                        </div>

                        {/* Custom Target + Step Controls */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <span className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
                                    Custom Target:
                                </span>
                                <input
                                    type="number"
                                    value={target}
                                    onChange={(e) => {
                                        const val = Number(e.target.value) || 0;
                                        setTarget(val);
                                        setScenario('custom');
                                        setStepIdx(0);
                                        setFoundIndex(SAMPLE_ARRAY[0] === val ? 0 : -1);
                                        setFinished(SAMPLE_ARRAY[0] === val);
                                    }}
                                    className="w-20 px-2.5 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] font-mono text-xs"
                                />
                                <button
                                    type="button"
                                    onClick={handleStepNext}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <SkipForward className="w-3.5 h-3.5" />
                                    {finished ? 'Step From Start' : 'Next Index'}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleResetStepMode}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Reset
                                </button>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    const next = !trapOpen;
                                    setTrapOpen(next);
                                    appendTrace(
                                        next
                                            ? 'TRAP: Designing servers for Best Case (O(1)) causes timeouts/crashes when Worst Case inputs arrive!'
                                            : 'Closed engineering worst-case trap.'
                                    );
                                }}
                                className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border transition-colors ${
                                    trapOpen
                                        ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                <AlertTriangle className="w-3.5 h-3.5" />
                                Why Design for Worst Case?
                            </button>
                        </div>

                        {/* Array Cards */}
                        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
                            {SAMPLE_ARRAY.map((val, idx) => {
                                const isChecked = idx <= stepIdx;
                                const isMatch = finished && foundIndex === idx;
                                const isCurrent = idx === stepIdx && !isMatch;
                                return (
                                    <button
                                        key={`${idx}-${val}`}
                                        type="button"
                                        onClick={() =>
                                            runInstantPreset(
                                                val,
                                                idx === 0 ? 'best' : idx >= 6 ? 'worst' : 'average'
                                            )
                                        }
                                        className={`rounded-xl border p-2 text-center transition-all ${
                                            isMatch
                                                ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF] scale-[1.03]'
                                                : isCurrent && finished && foundIndex === -1
                                                  ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-400/50 dark:bg-rose-400/15 dark:text-rose-300'
                                                  : isChecked
                                                    ? 'border-amber-300 bg-amber-50/70 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                    : 'border-[#E2E8F0] bg-slate-50 text-[#475569] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#94A3B8]'
                                        }`}
                                    >
                                        <div className="font-mono text-[10px] opacity-70">[{idx}]</div>
                                        <div className="font-mono text-sm font-bold">{val}</div>
                                        <div className="text-[10px] mt-0.5">
                                            {isMatch ? 'FOUND' : isChecked ? `step ${idx + 1}` : 'idle'}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Status / Beginner Trap */}
                        {trapOpen ? (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">Why Engineers Design for Worst Case, Not Best Case:</span>{' '}
                                Best Case (<span className="font-mono">Ω(1)</span>) only happens if you get lucky on index 0.
                                Real production traffic and adversarial inputs trigger the Worst Case (
                                <span className="font-mono">O(N)</span>) — so SLAs, timeouts, and memory budgets must guarantee
                                safety under the upper limit!
                            </div>
                        ) : (
                            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                                <span>
                                    {finished
                                        ? foundIndex >= 0
                                            ? `Found ${target} at index ${foundIndex} after ${checksDone} comparison${checksDone === 1 ? '' : 's'}.`
                                            : `Target ${target} not in array — scanned all 8 elements (Upper Limit).`
                                        : `Checking index ${stepIdx} (value ${SAMPLE_ARRAY[stepIdx]})...`}
                                </span>
                                <span className="font-mono font-bold text-[#047857] dark:text-[#2DD4BF]">
                                    {foundIndex === 0
                                        ? 'Best Case: Ω(1)'
                                        : foundIndex > 0 && foundIndex < 6
                                          ? 'Average Case: Θ(N)'
                                          : 'Worst Case: O(N)'}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Case</span>
                            <span className="col-span-6">When It Happens</span>
                            <span className="col-span-3">Bound</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.caseName} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.caseName}
                                    </span>
                                    <span className="col-span-6 text-[#475569] dark:text-[#94A3B8]">{row.meaning}</span>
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
                            &gt;_ DSA Module 1.6 Best, Average &amp; Worst Case Trace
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
