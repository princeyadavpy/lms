import React, { useEffect, useState } from 'react';
import {
    AlertTriangle,
    ArrowLeftRight,
    Check,
    Copy,
    Pause,
    Play,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'bool twoSumSorted(int arr[], int n, int target) {',
    '    int L = 0, R = n - 1;',
    '    while (L < R) {',
    '        int sum = arr[L] + arr[R];',
    '        if (sum == target) return true; // Found!',
    '        if (sum < target) L++;          // Need larger sum',
    '        else R--;                       // Need smaller sum',
    '    }',
    '    return false;',
    '}',
];

const SORTED_ARR = [2, 5, 7, 11, 15, 20];
const UNSORTED_ARR = [15, 2, 20, 5, 11, 7];

const QUICK_REF_ROWS = [
    {
        rule: 'Precondition',
        detail: 'Array MUST be sorted for converging L & R',
        complexity: 'O(N log N) if unsorted',
    },
    {
        rule: 'Move Rule',
        detail: 'sum < target -> L++; sum > target -> R--',
        complexity: 'O(N) single pass',
    },
    {
        rule: 'Space Used',
        detail: 'Only 2 index variables (L, R)',
        complexity: 'O(1) auxiliary space',
    },
];

export default function TwoPointerVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [target, setTarget] = useState(18);
    const [left, setLeft] = useState(0);
    const [right, setRight] = useState(SORTED_ARR.length - 1);
    const [found, setFound] = useState(false);
    const [done, setDone] = useState(false);
    const [playing, setPlaying] = useState(false);
    const [unsortedTrap, setUnsortedTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Two-Pointer loaded on [2, 5, 7, 11, 15, 20] with target = 18.',
        'L = 0 (2), R = 5 (20) -> sum = 22 > 18 -> move R--.',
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

    const resetPointers = (nextTarget = target) => {
        setUnsortedTrap(false);
        setPlaying(false);
        setLeft(0);
        setRight(SORTED_ARR.length - 1);
        setFound(false);
        setDone(false);
        appendTrace(`Reset pointers: L = 0, R = 5, target = ${nextTarget}.`);
    };

    const stepOnce = () => {
        setUnsortedTrap(false);
        if (done || found) {
            resetPointers();
            return;
        }
        if (left >= right) {
            setDone(true);
            setPlaying(false);
            appendTrace(`L (${left}) >= R (${right}) -> Target ${target} not found.`);
            return;
        }
        const sum = SORTED_ARR[left] + SORTED_ARR[right];
        if (sum === target) {
            setFound(true);
            setDone(true);
            setPlaying(false);
            appendTrace(`FOUND! arr[${left}] (${SORTED_ARR[left]}) + arr[${right}] (${SORTED_ARR[right]}) == ${target}.`);
        } else if (sum < target) {
            const nextL = left + 1;
            setLeft(nextL);
            appendTrace(`${SORTED_ARR[left]} + ${SORTED_ARR[right]} = ${sum} < ${target} -> L++ (${nextL}).`);
            if (nextL >= right) {
                setDone(true);
                setPlaying(false);
            }
        } else {
            const nextR = right - 1;
            setRight(nextR);
            appendTrace(`${SORTED_ARR[left]} + ${SORTED_ARR[right]} = ${sum} > ${target} -> R-- (${nextR}).`);
            if (left >= nextR) {
                setDone(true);
                setPlaying(false);
            }
        }
    };

    useEffect(() => {
        if (!playing || done || found || unsortedTrap) return undefined;
        const timer = setTimeout(() => {
            stepOnce();
        }, 700);
        return () => clearTimeout(timer);
    });

    const activeArr = unsortedTrap ? UNSORTED_ARR : SORTED_ARR;
    const currentSum = activeArr[left] + activeArr[right];
    const activeCppLine = unsortedTrap
        ? null
        : found
          ? 8
          : currentSum < target
            ? 9
            : 10;
    const errorLine = unsortedTrap ? 9 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 2.9
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <ArrowLeftRight className="w-3.5 h-3.5" />
                        Two-Pointer Technique (Converging L &amp; R Pointers)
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
                                &gt;_ two_pointer.cpp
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
                        <span>L = {left} | R = {right}</span>
                        <span className="text-[#2DD4BF]">Sum = {currentSum} (Target {target})</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        {/* Controls */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                                {[18, 22, 26, 12].map((preset) => (
                                    <button
                                        key={preset}
                                        type="button"
                                        onClick={() => {
                                            setTarget(preset);
                                            resetPointers(preset);
                                        }}
                                        className={`font-mono text-xs px-2.5 py-1 rounded-lg border ${
                                            target === preset
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        Target {preset}
                                    </button>
                                ))}
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={stepOnce}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <SkipForward className="w-3.5 h-3.5" />
                                    {done || found ? 'Restart' : 'Step'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setUnsortedTrap(false);
                                        setPlaying((p) => !p);
                                    }}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#0D181B]"
                                >
                                    {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    {playing ? 'Pause' : 'Auto'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => resetPointers()}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !unsortedTrap;
                                        setUnsortedTrap(next);
                                        setPlaying(false);
                                        appendTrace(
                                            next
                                                ? 'TRAP: Unsorted array! Moving L++ or R-- can skip the valid pair completely!'
                                                : 'Restored sorted array.'
                                        );
                                    }}
                                    className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border ${
                                        unsortedTrap
                                            ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    Unsorted Trap
                                </button>
                            </div>
                        </div>

                        {/* Array Boxes */}
                        <div className="grid grid-cols-6 gap-2">
                            {activeArr.map((val, idx) => {
                                const isL = idx === left;
                                const isR = idx === right;
                                return (
                                    <div
                                        key={`tp-${idx}`}
                                        className={`rounded-xl border p-2.5 text-center transition-all ${
                                            found && (isL || isR)
                                                ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                : isL || isR
                                                  ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                  : 'border-[#E2E8F0] bg-slate-50 text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#F8FAFC]'
                                        }`}
                                    >
                                        <div className="font-mono text-[10px] font-bold h-4">
                                            {isL && isR ? 'L,R' : isL ? 'L ▲' : isR ? 'R ▲' : `[${idx}]`}
                                        </div>
                                        <div className="font-mono text-base font-bold">{val}</div>
                                    </div>
                                );
                            })}
                        </div>

                        {unsortedTrap ? (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">Unsorted Array Trap:</span> Without sorted order,{' '}
                                <span className="font-mono">L++</span> does not guarantee a larger sum and{' '}
                                <span className="font-mono">R--</span> does not guarantee a smaller sum!
                            </div>
                        ) : (
                            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] px-3 py-2 font-mono text-xs flex items-center justify-between">
                                <span>
                                    arr[{left}] ({activeArr[left]}) + arr[{right}] ({activeArr[right]}) ={' '}
                                    <span className="font-bold">{currentSum}</span>
                                </span>
                                <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                    {found
                                        ? 'MATCH FOUND!'
                                        : currentSum < target
                                          ? 'Too small -> L++'
                                          : 'Too big -> R--'}
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Aspect</span>
                            <span className="col-span-5">Rule</span>
                            <span className="col-span-4">Complexity</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.rule} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.rule}
                                    </span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">{row.detail}</span>
                                    <span className="col-span-4 font-mono text-[#047857] dark:text-[#2DD4BF]">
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
                            &gt;_ DSA Module 2.9 Two-Pointer Trace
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
