import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowDown,
    ArrowUp,
    Check,
    Copy,
    Database,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '#define MAX 5',
    '',
    'int arr[MAX];',
    'int top = -1;                 // -1 means empty!',
    '',
    'void push(int x) {',
    '    if (top == MAX - 1) return; // Stack Overflow!',
    '    arr[++top] = x;',
    '}',
    'int pop() {',
    '    if (top == -1) return -1;   // Stack Underflow!',
    '    return arr[top--];',
    '}',
];

const QUICK_REF_ROWS = [
    {
        state: 'Empty Stack',
        cond: 'top == -1',
        effect: 'pop() triggers Stack Underflow',
    },
    {
        state: 'Full Stack (MAX=5)',
        cond: 'top == MAX - 1 (4)',
        effect: 'push() triggers Stack Overflow',
    },
    {
        state: 'Push / Pop',
        cond: 'arr[++top] = x / arr[top--]',
        effect: 'O(1) time, fixed O(MAX) array RAM',
    },
];

export default function StackArrayVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [arr, setArr] = useState([10, 20, null, null, null]);
    const [top, setTop] = useState(1);
    const [pushVal, setPushVal] = useState(30);
    const [trapMode, setTrapMode] = useState(null); // null | 'overflow' | 'underflow'

    const [traceLogs, setTraceLogs] = useState([
        'Array Stack arr[5] initialized: [10, 20, _, _, _], top = 1.',
        'Push, Pop, or trigger Stack Overflow / Stack Underflow traps!',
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

    const handlePush = () => {
        if (top >= 4) {
            setTrapMode('overflow');
            appendTrace('OVERFLOW TRAP: top == 4 (MAX - 1)! Fixed array capacity (5) is full.');
            return;
        }
        setTrapMode(null);
        const nextTop = top + 1;
        const val = Number(pushVal) || 0;
        const next = [...arr];
        next[nextTop] = val;
        setArr(next);
        setTop(nextTop);
        setPushVal(val + 10);
        appendTrace(`arr[++top] = ${val} -> top is now ${nextTop}.`);
    };

    const handlePop = () => {
        if (top <= -1) {
            setTrapMode('underflow');
            appendTrace('UNDERFLOW TRAP: top == -1! Cannot pop from empty stack.');
            return;
        }
        setTrapMode(null);
        const removed = arr[top];
        const next = [...arr];
        next[top] = null;
        const nextTop = top - 1;
        setArr(next);
        setTop(nextTop);
        appendTrace(`pop() returned ${removed} (arr[top--]) -> top is now ${nextTop}.`);
    };

    const activeCppLine = trapMode ? null : 10;
    const errorLine = trapMode === 'overflow' ? 9 : trapMode === 'underflow' ? 13 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 4.2
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Database className="w-3.5 h-3.5" />
                        Stack Implementation Using Arrays (top = {top})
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
                                &gt;_ stack_array.cpp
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
                        <span>MAX = 5</span>
                        <span className={trapMode ? 'text-rose-400' : 'text-[#2DD4BF]'}>top = {top}</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    value={pushVal}
                                    onChange={(e) => setPushVal(Number(e.target.value))}
                                    className="w-16 px-2 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] font-mono text-xs"
                                />
                                <button
                                    type="button"
                                    onClick={handlePush}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <ArrowDown className="w-3.5 h-3.5" />
                                    Push
                                </button>
                                <button
                                    type="button"
                                    onClick={handlePop}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#0D181B]"
                                >
                                    <ArrowUp className="w-3.5 h-3.5" />
                                    Pop
                                </button>
                            </div>

                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setArr([10, 20, 30, 40, 50]);
                                        setTop(4);
                                        setTrapMode('overflow');
                                        appendTrace('Stack Overflow Trap: top == 4 (MAX - 1). Cannot push!');
                                    }}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-rose-300 dark:border-rose-400/30 bg-rose-50 dark:bg-rose-400/15 text-rose-700 dark:text-rose-300"
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    Overflow Trap
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setArr([null, null, null, null, null]);
                                        setTop(-1);
                                        setTrapMode('underflow');
                                        appendTrace('Stack Underflow Trap: top == -1. Cannot pop!');
                                    }}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-rose-300 dark:border-rose-400/30 bg-rose-50 dark:bg-rose-400/15 text-rose-700 dark:text-rose-300"
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    Underflow Trap
                                </button>
                            </div>
                        </div>

                        {/* 5-Slot Fixed Array */}
                        <div className="grid grid-cols-5 gap-2">
                            {arr.map((val, idx) => {
                                const isTop = idx === top;
                                return (
                                    <div
                                        key={`sarr-${idx}`}
                                        className={`rounded-xl border p-2.5 text-center font-mono transition-all ${
                                            isTop
                                                ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                : val !== null
                                                  ? 'border-[#E2E8F0] bg-slate-50 text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#F8FAFC]'
                                                  : 'border-dashed border-slate-300 bg-slate-50/40 text-slate-400 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                        }`}
                                    >
                                        <div className="text-[10px]">arr[{idx}]</div>
                                        <div className="text-base font-bold my-0.5">{val === null ? '—' : val}</div>
                                        <div className="text-[10px] font-bold h-4">{isTop ? '▲ top' : ''}</div>
                                    </div>
                                );
                            })}
                        </div>

                        {trapMode === 'overflow' && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">Stack Overflow!</span> Fixed array capacity (5) is full (
                                <span className="font-mono">top == MAX - 1</span>).
                            </div>
                        )}
                        {trapMode === 'underflow' && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">Stack Underflow!</span> Cannot pop from empty stack (
                                <span className="font-mono">top == -1</span>).
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">State</span>
                            <span className="col-span-4">Condition</span>
                            <span className="col-span-5">Effect</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.state} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.state}
                                    </span>
                                    <span className="col-span-4 font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        {row.cond}
                                    </span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">{row.effect}</span>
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
                            &gt;_ DSA Module 4.2 Array Stack Trace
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
