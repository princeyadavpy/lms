import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    ListOrdered,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '#define MAX 5',
    '',
    'int q[MAX], front = 0, rear = -1;',
    'void enqueue(int x) {',
    '    if (rear == MAX - 1) return; // FALSE OVERFLOW if front > 0!',
    '    q[++rear] = x;',
    '}',
    'int dequeue() {',
    '    if (front > rear) return -1;',
    '    return q[front++];           // Leaves empty slots behind!',
    '}',
];

const QUICK_REF_ROWS = [
    {
        issue: 'Normal Enqueue',
        rule: 'q[++rear] = x',
        outcome: 'O(1) until rear == MAX - 1',
    },
    {
        issue: 'False Overflow',
        rule: 'rear == 4 while front > 0',
        outcome: 'Slots 0..front-1 wasted! (Solved by Circular Queue)',
    },
];

export default function LinearQueueVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [q, setQ] = useState([10, 20, 30, 40, 50]);
    const [front, setFront] = useState(3);
    const [rear, setRear] = useState(4);
    const [nextVal, setNextVal] = useState(99);
    const [falseOverflow, setFalseOverflow] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Demo preloaded at False Overflow threshold: front = 3, rear = 4 (slots 0, 1, 2 were dequeued!).',
        'Click Enqueue(99) to see the False Overflow bug!',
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

    const handleEnqueue = (val = nextVal) => {
        if (rear >= 4) {
            setFalseOverflow(true);
            appendTrace(
                `FALSE OVERFLOW! rear == 4 (MAX - 1) even though slots 0..${Math.max(0, front - 1)} are empty!`
            );
            return;
        }
        setFalseOverflow(false);
        const nextRear = rear + 1;
        const copy = [...q];
        copy[nextRear] = val;
        setQ(copy);
        setRear(nextRear);
        appendTrace(`enqueue(${val}) -> q[${nextRear}] = ${val}, rear = ${nextRear}.`);
    };

    const handleDequeue = () => {
        setFalseOverflow(false);
        if (front > rear) {
            appendTrace('Queue Underflow (front > rear).');
            return;
        }
        const removed = q[front];
        const nextFront = front + 1;
        setFront(nextFront);
        appendTrace(`dequeue() -> returned ${removed}, front advanced to ${nextFront}.`);
    };

    const handleReset = () => {
        setQ([null, null, null, null, null]);
        setFront(0);
        setRear(-1);
        setFalseOverflow(false);
        appendTrace('Reset empty Linear Queue: front = 0, rear = -1.');
    };

    const activeCppLine = falseOverflow ? null : 8;
    const errorLine = falseOverflow ? 7 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 4.9
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <ListOrdered className="w-3.5 h-3.5" />
                        Linear Queue (front={front}, rear={rear} &amp; False Overflow)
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
                                &gt;_ linear_queue.cpp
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
                        <span>front = {front}</span>
                        <span className={falseOverflow ? 'text-rose-400' : 'text-[#2DD4BF]'}>rear = {rear}</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <input
                                    type="number"
                                    value={nextVal}
                                    onChange={(e) => setNextVal(Number(e.target.value))}
                                    className="w-16 px-2 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] font-mono text-xs"
                                />
                                <button
                                    type="button"
                                    onClick={() => handleEnqueue(Number(nextVal) || 99)}
                                    className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    Try Enqueue({nextVal})
                                </button>
                                <button
                                    type="button"
                                    onClick={handleDequeue}
                                    className="text-xs font-medium px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#0D181B]"
                                >
                                    Dequeue
                                </button>
                            </div>

                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setQ([10, 20, 30, 40, 50]);
                                        setFront(3);
                                        setRear(4);
                                        setFalseOverflow(true);
                                        appendTrace('False Overflow Setup: front=3, rear=4, slots 0..2 empty!');
                                    }}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-rose-300 dark:border-rose-400/30 bg-rose-50 dark:bg-rose-400/15 text-rose-700 dark:text-rose-300"
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    False Overflow Demo
                                </button>
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Empty
                                </button>
                            </div>
                        </div>

                        {/* 5-Slot Array */}
                        <div className="grid grid-cols-5 gap-2">
                            {[0, 1, 2, 3, 4].map((idx) => {
                                const isActive = idx >= front && idx <= rear;
                                const isWasted = idx < front && rear >= idx;
                                const isFront = idx === front && front <= rear;
                                const isRear = idx === rear && rear >= 0;
                                return (
                                    <div
                                        key={`lq-${idx}`}
                                        className={`rounded-xl border p-2.5 text-center font-mono ${
                                            isActive
                                                ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                : isWasted
                                                  ? 'border-dashed border-amber-300 bg-amber-50/70 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                  : 'border-dashed border-slate-300 bg-slate-50/40 text-slate-400 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                        }`}
                                    >
                                        <div className="text-[10px]">q[{idx}]</div>
                                        <div className="text-base font-bold my-0.5">
                                            {isActive ? q[idx] : isWasted ? 'WASTED' : '—'}
                                        </div>
                                        <div className="text-[10px] font-bold h-4">
                                            {isFront && isRear ? 'F,R' : isFront ? 'front' : isRear ? 'rear' : ''}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {falseOverflow && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">
                                    False Overflow! rear == MAX - 1 even though slots 0..2 are empty
                                </span>{' '}
                                — this is WHY Circular Queue (4.10) was invented!
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">State</span>
                            <span className="col-span-4">Condition</span>
                            <span className="col-span-5">Outcome</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.issue} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.issue}
                                    </span>
                                    <span className="col-span-4 font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        {row.rule}
                                    </span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">{row.outcome}</span>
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
                            &gt;_ DSA Module 4.9 Linear Queue Trace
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
