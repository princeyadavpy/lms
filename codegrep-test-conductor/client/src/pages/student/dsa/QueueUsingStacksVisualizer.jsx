import React, { useState } from 'react';
import {
    ArrowRight,
    Check,
    Copy,
    Layers,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <stack>',
    'using namespace std;',
    '',
    'stack<int> inStack, outStack;',
    'void enqueue(int x) { inStack.push(x); } // O(1)',
    'int dequeue() {',
    '    if (outStack.empty()) {',
    '        while (!inStack.empty()) {       // Pour & reverse!',
    '            outStack.push(inStack.top());',
    '            inStack.pop();',
    '        }',
    '    }',
    '    int front = outStack.top(); outStack.pop();',
    '    return front; // Amortized O(1)!',
    '}',
];

const QUICK_REF_ROWS = [
    {
        op: 'enqueue(x)',
        action: 'Push directly onto inStack',
        complexity: 'O(1) always',
    },
    {
        op: 'dequeue()',
        action: 'Pour inStack -> outStack only when outStack is empty, then pop',
        complexity: 'Amortized O(1)',
    },
];

export default function QueueUsingStacksVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [inStack, setInStack] = useState([10, 20, 30]);
    const [outStack, setOutStack] = useState([]);
    const [nextVal, setNextVal] = useState(40);
    const [lastOp, setLastOp] = useState('enqueue'); // 'enqueue' | 'pour' | 'dequeue'

    const [traceLogs, setTraceLogs] = useState([
        'inStack = [10, 20, 30] (TOP = 30), outStack = [].',
        'Click dequeue() to see inStack pour into outStack, turning LIFO into FIFO!',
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

    const handleEnqueue = () => {
        if (inStack.length >= 5) {
            appendTrace('inStack demo max (5) reached — dequeue() first!');
            return;
        }
        const v = Number(nextVal) || 40;
        setInStack((p) => [...p, v]);
        setNextVal(v + 10);
        setLastOp('enqueue');
        appendTrace(`enqueue(${v}) -> pushed onto inStack in O(1).`);
    };

    const handleDequeue = () => {
        if (outStack.length === 0) {
            if (inStack.length === 0) {
                appendTrace('Both stacks are empty!');
                return;
            }
            const poured = [...inStack].reverse();
            const frontVal = poured[poured.length - 1];
            const remainingOut = poured.slice(0, -1);
            setInStack([]);
            setOutStack(remainingOut);
            setLastOp('pour');
            appendTrace(
                `Poured inStack -> outStack [${poured.join(', ')}] (reversed!), then popped ${frontVal} (FIFO!).`
            );
            return;
        }
        const frontVal = outStack[outStack.length - 1];
        setOutStack((p) => p.slice(0, -1));
        setLastOp('dequeue');
        appendTrace(`dequeue() -> popped ${frontVal} directly from outStack in O(1)!`);
    };

    const activeCppLine = lastOp === 'enqueue' ? 5 : lastOp === 'pour' ? 9 : 13;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 4.13
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Layers className="w-3.5 h-3.5" />
                        Queue Implementation Using Two Stacks (inStack → outStack)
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
                                &gt;_ queue_two_stacks.cpp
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
                            const isActive = activeCppLine === lineNum;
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
                        <span>in: {inStack.length} | out: {outStack.length}</span>
                        <span className="text-[#2DD4BF]">Amortized O(1)</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                            <input
                                type="number"
                                value={nextVal}
                                onChange={(e) => setNextVal(Number(e.target.value))}
                                className="w-16 px-2 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] font-mono text-xs"
                            />
                            <button
                                type="button"
                                onClick={handleEnqueue}
                                className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                            >
                                enqueue({nextVal}) → inStack
                            </button>
                            <button
                                type="button"
                                onClick={handleDequeue}
                                className="text-xs font-medium px-3 py-1.5 rounded-lg border border-amber-300 dark:border-amber-400/30 bg-amber-50 dark:bg-amber-400/15 text-amber-800 dark:text-amber-300"
                            >
                                dequeue() ← outStack
                            </button>
                        </div>

                        {/* 2-Tube Visualizer */}
                        <div className="grid grid-cols-11 gap-2 items-center">
                            <div className="col-span-5 rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2.5">
                                <div className="text-[11px] font-mono font-bold text-center mb-1.5 text-[#475569] dark:text-[#94A3B8]">
                                    inStack (Push Here)
                                </div>
                                <div className="space-y-1 min-h-[110px] flex flex-col justify-end">
                                    {inStack.length === 0 ? (
                                        <div className="text-center font-mono text-[11px] text-slate-400 py-6">empty</div>
                                    ) : (
                                        [...inStack].reverse().map((v, i) => (
                                            <div
                                                key={`in-${i}-${v}`}
                                                className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] py-1 text-center font-mono text-xs font-bold"
                                            >
                                                {v} {i === 0 ? '(TOP)' : ''}
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>

                            <div className="col-span-1 flex justify-center">
                                <ArrowRight className="w-5 h-5 text-[#047857] dark:text-[#2DD4BF]" />
                            </div>

                            <div className="col-span-5 rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2.5">
                                <div className="text-[11px] font-mono font-bold text-center mb-1.5 text-[#047857] dark:text-[#2DD4BF]">
                                    outStack (Pop FIFO Here)
                                </div>
                                <div className="space-y-1 min-h-[110px] flex flex-col justify-end">
                                    {outStack.length === 0 ? (
                                        <div className="text-center font-mono text-[11px] text-slate-400 py-6">empty</div>
                                    ) : (
                                        [...outStack].reverse().map((v, i) => (
                                            <div
                                                key={`out-${i}-${v}`}
                                                className={`rounded-lg border py-1 text-center font-mono text-xs font-bold ${
                                                    i === 0
                                                        ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                        : 'border-[#E2E8F0] bg-white dark:border-[#1E2E33] dark:bg-[#111E22]'
                                                }`}
                                            >
                                                {v} {i === 0 ? '(FRONT)' : ''}
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Operation</span>
                            <span className="col-span-6">Stack Action</span>
                            <span className="col-span-3">Complexity</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.op} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-mono font-semibold text-[#047857] dark:text-[#2DD4BF]">
                                        {row.op}
                                    </span>
                                    <span className="col-span-6 text-[#475569] dark:text-[#94A3B8]">{row.action}</span>
                                    <span className="col-span-3 font-mono text-[#0F172A] dark:text-[#F8FAFC]">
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
                            &gt;_ DSA Module 4.13 Two-Stack Queue Trace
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
