import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowLeft,
    ArrowRight,
    Check,
    Copy,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'struct Node {',
    '    int data;',
    '    Node* next; // One-way pointer only!',
    '};',
    '',
    'void traverse(Node* head) {',
    '    Node* curr = head;',
    '    while (curr != nullptr) {',
    '        cout << curr->data << " -> ";',
    '        curr = curr->next; // Move forward only',
    '    }',
    '}',
];

const NODES = [
    { data: 10, addr: '0x100' },
    { data: 20, addr: '0x240' },
    { data: 30, addr: '0x580' },
];

const QUICK_REF_ROWS = [
    {
        feature: 'Node Fields',
        detail: 'data + next pointer (no prev!)',
        cost: '1 pointer per node',
    },
    {
        feature: 'Traversal Direction',
        detail: 'Forward ONLY (HEAD -> NULL)',
        cost: 'O(N) sequential',
    },
    {
        feature: 'Reverse Step',
        detail: 'Impossible without restarting from HEAD',
        cost: 'O(N) to find predecessor',
    },
];

export default function SinglyLinkedListVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [currIdx, setCurrIdx] = useState(0); // 0..2 or 3 (NULL)
    const [backwardTrap, setBackwardTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Singly Linked List: HEAD -> [10|0x240] -> [20|0x580] -> [30|NULL].',
        'curr starts at HEAD (10 @ 0x100). Click Step curr = curr->next!',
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

    const handleStepForward = () => {
        setBackwardTrap(false);
        const next = currIdx >= 3 ? 0 : currIdx + 1;
        setCurrIdx(next);
        if (next < 3) {
            appendTrace(`curr = curr->next -> now at Node ${NODES[next].data} (@${NODES[next].addr}).`);
        } else {
            appendTrace('curr = curr->next -> reached NULL! Traversal loop ends.');
        }
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 3.2
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <ArrowRight className="w-3.5 h-3.5" />
                        Singly Linked Lists (One-Way Train Cars)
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
                                &gt;_ singly_list.cpp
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
                            const isError = backwardTrap && lineNum === 6;
                            const isActive = !backwardTrap && lineNum === (currIdx === 3 ? 11 : 13);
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
                        <span>curr: {currIdx < 3 ? `@${NODES[currIdx].addr}` : 'NULL'}</span>
                        <span className="text-[#2DD4BF]">
                            {currIdx < 3 ? `data = ${NODES[currIdx].data}` : 'Loop Stopped'}
                        </span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={handleStepForward}
                                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                            >
                                <SkipForward className="w-3.5 h-3.5" />
                                {currIdx >= 3 ? 'Reset to HEAD' : 'Step curr = curr->next ▶'}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setCurrIdx(0);
                                    setBackwardTrap(false);
                                    appendTrace('Reset curr = HEAD (Node 10 @ 0x100).');
                                }}
                                className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Reset
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setCurrIdx(1);
                                    setBackwardTrap(true);
                                    appendTrace(
                                        'TRAP: Tried stepping backward from Node 20 -> Impossible! Singly list has NO prev pointer.'
                                    );
                                }}
                                className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                    backwardTrap
                                        ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                <ArrowLeft className="w-3.5 h-3.5" />
                                Try Step Backward Trap
                            </button>
                        </div>

                        {/* One-Way Train */}
                        <div className="flex flex-wrap items-center gap-2 py-2">
                            <span className="font-mono text-xs font-bold px-2 py-1 rounded bg-slate-100 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                HEAD
                            </span>
                            <ArrowRight className="w-4 h-4 text-[#047857] dark:text-[#2DD4BF]" />
                            {NODES.map((n, idx) => {
                                const isCurr = currIdx === idx;
                                const nextAddr = idx < NODES.length - 1 ? NODES[idx + 1].addr : 'NULL';
                                return (
                                    <React.Fragment key={n.addr}>
                                        <div
                                            className={`rounded-xl border p-2.5 font-mono text-xs transition-all ${
                                                isCurr
                                                    ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF] scale-[1.03]'
                                                    : 'border-[#E2E8F0] bg-slate-50 text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#F8FAFC]'
                                            }`}
                                        >
                                            <div className="text-[10px] opacity-70">@{n.addr}</div>
                                            <div className="font-bold">
                                                data: {n.data} | next: {nextAddr}
                                            </div>
                                            {isCurr && <div className="text-[10px] font-bold mt-0.5">▲ curr</div>}
                                        </div>
                                        <ArrowRight className="w-4 h-4 text-[#047857] dark:text-[#2DD4BF]" />
                                    </React.Fragment>
                                );
                            })}
                            <span
                                className={`font-mono text-xs px-2.5 py-1.5 rounded-lg border ${
                                    currIdx === 3
                                        ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300 font-bold'
                                        : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-100 dark:bg-[#0B1416]'
                                }`}
                            >
                                NULL {currIdx === 3 ? '(curr)' : ''}
                            </span>
                        </div>

                        {backwardTrap && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 shrink-0" />
                                <span>
                                    <span className="font-bold">Impossible! No prev pointer in Singly List:</span> From
                                    Node <span className="font-mono">20</span>, you only know{' '}
                                    <span className="font-mono">next (0x580)</span>. To reach{' '}
                                    <span className="font-mono">10</span> again, you must restart from{' '}
                                    <span className="font-mono">HEAD</span>!
                                </span>
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Feature</span>
                            <span className="col-span-5">Behavior</span>
                            <span className="col-span-3">Cost</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.feature} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.feature}
                                    </span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">{row.detail}</span>
                                    <span className="col-span-3 font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        {row.cost}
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
                            &gt;_ DSA Module 3.2 Singly Linked List Trace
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
