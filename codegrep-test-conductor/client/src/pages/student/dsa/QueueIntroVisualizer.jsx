import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    Copy,
    Terminal,
    Users,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    '#include <queue>',
    'using namespace std;',
    '',
    'int main() {',
    '    queue<string> line;',
    '    line.push("Alice"); // Enqueue at REAR',
    '    line.push("Bob");',
    '    line.push("Cara");',
    '    cout << line.front(); // "Alice" (First-In, First-Out!)',
    '    line.pop();           // Dequeue from FRONT',
    '    return 0;',
    '}',
];

const PEOPLE = ['Alice', 'Bob', 'Cara', 'Dan', 'Eva'];

const QUICK_REF_ROWS = [
    {
        aspect: 'Order Rule',
        stack: 'LIFO (Last-In, First-Out)',
        queue: 'FIFO (First-In, First-Out)',
    },
    {
        aspect: 'Entry / Exit',
        stack: 'Both at TOP',
        queue: 'Enter at REAR, Exit at FRONT',
    },
    {
        aspect: 'Real-World Uses',
        stack: 'Undo, Call Stack, Back Button',
        queue: 'Ticket Line, Print Spooler, BFS',
    },
];

export default function QueueIntroVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [line, setLine] = useState(['Alice', 'Bob', 'Cara']);
    const [nextPersonIdx, setNextPersonIdx] = useState(3);
    const [cutTrap, setCutTrap] = useState(false);
    const [lastOp, setLastOp] = useState('enqueue'); // 'enqueue' | 'dequeue'

    const [traceLogs, setTraceLogs] = useState([
        'Ticket Line (FIFO): FRONT -> ["Alice", "Bob", "Cara"] <- REAR.',
        'Enqueue adds at REAR; Dequeue serves from FRONT!',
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
        setCutTrap(false);
        setLastOp('enqueue');
        if (line.length >= 5) {
            appendTrace('Line max (5) reached — Dequeue a customer first!');
            return;
        }
        const name = PEOPLE[nextPersonIdx % PEOPLE.length];
        setNextPersonIdx((i) => i + 1);
        setLine((prev) => [...prev, name]);
        appendTrace(`enqueue("${name}") at REAR -> "${name}" joined the back of the line.`);
    };

    const handleDequeue = () => {
        setCutTrap(false);
        setLastOp('dequeue');
        if (line.length === 0) {
            appendTrace('Ticket line is empty!');
            return;
        }
        const served = line[0];
        setLine((prev) => prev.slice(1));
        appendTrace(`dequeue() at FRONT -> Served "${served}" (First-In, First-Out!).`);
    };

    const activeCppLine = cutTrap ? null : lastOp === 'enqueue' ? 7 : 11;
    const errorLine = cutTrap ? 10 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 4.8
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Users className="w-3.5 h-3.5" />
                        Introduction to Queues (FIFO: First-In, First-Out)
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
                                &gt;_ queue_intro.cpp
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
                        <span>FRONT: {line[0] || 'EMPTY'}</span>
                        <span className="text-[#2DD4BF]">REAR: {line[line.length - 1] || 'EMPTY'}</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={handleDequeue}
                                className="text-xs font-medium px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#0D181B]"
                            >
                                ← Dequeue FRONT
                            </button>
                            <button
                                type="button"
                                onClick={handleEnqueue}
                                className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                            >
                                Enqueue at REAR ←
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    const next = !cutTrap;
                                    setCutTrap(next);
                                    appendTrace(
                                        next
                                            ? 'TRAP: Cutting in front violates FIFO! New arrivals MUST join at REAR.'
                                            : 'Cleared FIFO cutting trap.'
                                    );
                                }}
                                className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                    cutTrap
                                        ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                <AlertTriangle className="w-3.5 h-3.5" />
                                Cut in Front Trap
                            </button>
                        </div>

                        {/* Ticket Counter Line */}
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-3">
                            <div className="flex items-center justify-between text-[11px] font-mono text-[#475569] dark:text-[#94A3B8] mb-2">
                                <span>FRONT (Exit / dequeue)</span>
                                <span>REAR (Entry / enqueue)</span>
                            </div>
                            <div className="flex flex-wrap items-center gap-2 min-h-[54px]">
                                {line.length === 0 ? (
                                    <span className="font-mono text-xs text-slate-400">Empty Ticket Line</span>
                                ) : (
                                    line.map((person, idx) => (
                                        <React.Fragment key={`${person}-${idx}`}>
                                            <div
                                                className={`rounded-xl border px-3 py-2 font-mono text-xs font-bold ${
                                                    idx === 0
                                                        ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                        : idx === line.length - 1
                                                          ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                          : 'border-[#E2E8F0] bg-white dark:border-[#1E2E33] dark:bg-[#111E22]'
                                                }`}
                                            >
                                                {person}
                                            </div>
                                            {idx < line.length - 1 && (
                                                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                                            )}
                                        </React.Fragment>
                                    ))
                                )}
                            </div>
                        </div>

                        {cutTrap && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">Try Cutting in Front — Violates FIFO!</span> A standard Queue
                                strictly enforces First-In, First-Out: you can ONLY enter at <span className="font-mono">REAR</span>{' '}
                                and exit at <span className="font-mono">FRONT</span>.
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Aspect</span>
                            <span className="col-span-4">Stack (LIFO)</span>
                            <span className="col-span-5">Queue (FIFO)</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.aspect} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.aspect}
                                    </span>
                                    <span className="col-span-4 text-[#475569] dark:text-[#94A3B8]">{row.stack}</span>
                                    <span className="col-span-5 text-[#047857] dark:text-[#2DD4BF]">{row.queue}</span>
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
                            &gt;_ DSA Module 4.8 FIFO Queue Trace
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
