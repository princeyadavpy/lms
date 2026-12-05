import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    Copy,
    Link2,
    Plus,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'struct Node {',
    '    int data;',
    '    Node* next; // Stores heap address of next node',
    '};',
    '',
    'int main() {',
    '    Node* head = new Node{10, nullptr}; // 0x4A',
    '    head->next = new Node{20, nullptr}; // 0x9C',
    '    head->next->next = new Node{30, nullptr}; // 0xF2',
    '    cout << head->next->data << endl;   // O(N) hop!',
    '    return 0;',
    '}',
];

const INITIAL_NODES = [
    { data: 10, addr: '0x4A' },
    { data: 20, addr: '0x9C' },
    { data: 30, addr: '0xF2' },
];

const QUICK_REF_ROWS = [
    {
        aspect: 'Memory Layout',
        array: 'Contiguous (2000, 2004, 2008)',
        ll: 'Scattered Heap Nodes (0x4A -> 0x9C -> 0xF2)',
    },
    {
        aspect: 'Random Access',
        array: 'O(1) via Base + i × 4',
        ll: 'O(N) — must follow next pointers from HEAD',
    },
    {
        aspect: 'Insert / Delete Front',
        array: 'O(N) — shifts all elements',
        ll: 'O(1) — just rewire head pointer',
    },
];

export default function LinkedListIntroVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [nodes, setNodes] = useState(INITIAL_NODES);
    const [compareMode, setCompareMode] = useState(false);
    const [nullTrap, setNullTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Array [10,20,30] sits at 2000, 2004, 2008. Linked List nodes sit scattered in Heap RAM!',
        'Allocate a new Heap node or test the NULL->data Segmentation Fault trap.',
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

    const handleAddHeapNode = () => {
        setNullTrap(false);
        if (nodes.length >= 5) {
            setNodes(INITIAL_NODES);
            appendTrace('Reset Heap Linked List to 3 nodes (0x4A -> 0x9C -> 0xF2).');
            return;
        }
        const addrs = ['0x1E', '0xD8'];
        const nextVal = (nodes.length + 1) * 10;
        const nextAddr = addrs[nodes.length - 3] || '0xB4';
        setNodes((prev) => [...prev, { data: nextVal, addr: nextAddr }]);
        appendTrace(`new Node{${nextVal}} allocated at random Heap address ${nextAddr} and linked!`);
    };

    const activeCppLine = nullTrap ? null : compareMode ? 13 : 11;
    const errorLine = nullTrap ? 13 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 3.1
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Link2 className="w-3.5 h-3.5" />
                        Introduction to Linked Lists (Scattered Heap Nodes)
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
                                &gt;_ linked_list_intro.cpp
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
                        <span>Heap Nodes: {nodes.length}</span>
                        <span className="text-[#2DD4BF]">Tail -&gt; NULL</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        {/* Action Buttons */}
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={handleAddHeapNode}
                                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                            >
                                <Plus className="w-3.5 h-3.5" />
                                {nodes.length >= 5 ? 'Reset Heap Nodes' : 'Allocate New Heap Node'}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setNullTrap(false);
                                    const next = !compareMode;
                                    setCompareMode(next);
                                    appendTrace(
                                        next
                                            ? 'Access comparison: Array arr[2] = 1 hop O(1); Linked List = 3 pointer hops O(N).'
                                            : 'Closed access comparison.'
                                    );
                                }}
                                className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                    compareMode
                                        ? 'bg-[#ECFDF5] text-[#047857] border-emerald-400 dark:bg-emerald-400/15 dark:text-emerald-300 dark:border-emerald-400/30'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                Compare Random Access O(N) vs Array O(1)
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    const next = !nullTrap;
                                    setNullTrap(next);
                                    appendTrace(
                                        next
                                            ? 'TRAP: Dereferencing nullptr->data causes Segmentation Fault (crash)!'
                                            : 'Cleared NULL dereference trap.'
                                    );
                                }}
                                className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                    nullTrap
                                        ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                <AlertTriangle className="w-3.5 h-3.5" />
                                NULL-&gt;data Crash Trap
                            </button>
                        </div>

                        {/* Side-by-Side Comparison */}
                        <div className="space-y-2.5">
                            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2.5">
                                <div className="text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8] mb-1.5">
                                    1. Contiguous Array (Stuck Side-by-Side: 2000, 2004, 2008)
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {nodes.map((n, idx) => (
                                        <div
                                            key={`arr-${idx}`}
                                            className={`rounded-lg border px-3 py-1.5 text-center font-mono text-xs ${
                                                compareMode && idx === 2
                                                    ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] bg-white dark:border-[#1E2E33] dark:bg-[#111E22]'
                                            }`}
                                        >
                                            <div className="font-bold">{n.data}</div>
                                            <div className="text-[10px] opacity-70">@{2000 + idx * 4}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2.5">
                                <div className="text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8] mb-1.5">
                                    2. Linked List (Scattered Heap Nodes Linked by next Pointers)
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {nodes.map((n, idx) => {
                                        const nextAddr = idx < nodes.length - 1 ? nodes[idx + 1].addr : 'NULL';
                                        return (
                                            <React.Fragment key={`ll-${n.addr}`}>
                                                <div
                                                    className={`rounded-lg border px-2.5 py-1.5 font-mono text-xs ${
                                                        compareMode && idx <= 2
                                                            ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                            : 'border-[#E2E8F0] bg-white dark:border-[#1E2E33] dark:bg-[#111E22]'
                                                    }`}
                                                >
                                                    <div className="text-[9px] opacity-70">@{n.addr}</div>
                                                    <div className="font-bold">
                                                        [{n.data} | {nextAddr}]
                                                    </div>
                                                </div>
                                                <ArrowRight className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                                            </React.Fragment>
                                        );
                                    })}
                                    <span className="font-mono text-xs px-2 py-1 rounded bg-slate-200 dark:bg-[#1E2E33]">
                                        NULL
                                    </span>
                                </div>
                            </div>
                        </div>

                        {nullTrap && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">Dereferencing NULL-&gt;data = Segmentation Fault!</span>{' '}
                                Always check <span className="font-mono">if (curr != nullptr)</span> before reading{' '}
                                <span className="font-mono">curr-&gt;data</span>!
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Aspect</span>
                            <span className="col-span-4">Array</span>
                            <span className="col-span-5">Linked List</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.aspect} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.aspect}
                                    </span>
                                    <span className="col-span-4 text-[#475569] dark:text-[#94A3B8]">{row.array}</span>
                                    <span className="col-span-5 text-[#047857] dark:text-[#2DD4BF]">{row.ll}</span>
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
                            &gt;_ DSA Module 3.1 Heap Node &amp; Pointer Trace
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
