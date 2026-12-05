import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    Copy,
    Link2,
    Plus,
    Terminal,
    Trash2,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'struct Node { int data; Node* next; };',
    'Node* top = nullptr;',
    '',
    'void push(int x) {',
    '    top = new Node{x, top}; // O(1) insert at HEAD!',
    '}',
    'void pop() {',
    '    if (!top) return;',
    '    Node* temp = top; top = top->next; delete temp; // O(1)',
    '}',
];

const QUICK_REF_ROWS = [
    {
        aspect: 'Push / Pop End',
        head: 'HEAD (O(1) — instant!)',
        tail: 'TAIL (O(N) — must walk whole chain)',
    },
    {
        aspect: 'Capacity',
        head: 'Dynamic Heap (zero fixed overflow)',
        tail: 'Extra pointer RAM per node',
    },
];

export default function StackLinkedListVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [nodes, setNodes] = useState([30, 20, 10]); // index 0 is TOP
    const [nextVal, setNextVal] = useState(40);
    const [tailTrap, setTailTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Linked List Stack: TOP -> [30] -> [20] -> [10] -> NULL.',
        'Push & Pop both happen at HEAD in O(1) with zero fixed capacity!',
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
        setTailTrap(false);
        const val = Number(nextVal) || 40;
        setNodes((prev) => [val, ...prev.slice(0, 5)]);
        setNextVal(val + 10);
        appendTrace(`push(${val}) at HEAD: top = new Node{${val}, top} -> O(1)!`);
    };

    const handlePop = () => {
        setTailTrap(false);
        if (nodes.length === 0) {
            appendTrace('Stack is empty (top == NULL).');
            return;
        }
        const removed = nodes[0];
        setNodes((prev) => prev.slice(1));
        appendTrace(`pop() at HEAD: removed ${removed}, freed Heap node in O(1).`);
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 4.3
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Link2 className="w-3.5 h-3.5" />
                        Stack Implementation Using Linked Lists (HEAD = TOP)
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
                                &gt;_ stack_linked_list.cpp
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
                            const isActive = !tailTrap && (lineNum === 8 || lineNum === 12);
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
                        <span>Heap Nodes: {nodes.length}</span>
                        <span className="text-[#2DD4BF]">Zero Fixed Limit</span>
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
                                onClick={handlePush}
                                className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                            >
                                <Plus className="w-3.5 h-3.5" />
                                Push at HEAD O(1)
                            </button>
                            <button
                                type="button"
                                onClick={handlePop}
                                className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#0D181B]"
                            >
                                <Trash2 className="w-3.5 h-3.5" />
                                Pop at HEAD O(1)
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    const next = !tailTrap;
                                    setTailTrap(next);
                                    appendTrace(
                                        next
                                            ? 'TRAP: Pushing/popping at TAIL would require walking O(N) nodes to find prev!'
                                            : 'Closed tail-push trap.'
                                    );
                                }}
                                className={`inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                    tailTrap
                                        ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                <AlertTriangle className="w-3.5 h-3.5" />
                                Why Not Push at Tail?
                            </button>
                        </div>

                        {/* Chain */}
                        <div className="flex flex-wrap items-center gap-1.5 py-2">
                            <span className="font-mono text-xs font-bold px-2 py-1 rounded bg-slate-100 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                TOP
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                            {nodes.map((val, idx) => (
                                <React.Fragment key={`sll-${idx}-${val}`}>
                                    <div
                                        className={`rounded-xl border px-3 py-2 font-mono text-xs font-bold ${
                                            idx === 0
                                                ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                : 'border-[#E2E8F0] bg-slate-50 text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#F8FAFC]'
                                        }`}
                                    >
                                        [{val} | *]
                                    </div>
                                    <ArrowRight className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                                </React.Fragment>
                            ))}
                            <span className="font-mono text-xs px-2 py-1 rounded bg-slate-100 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                NULL
                            </span>
                        </div>

                        {tailTrap && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">Why Pushing at Tail Would Break O(1) Speed:</span> Even if you
                                kept a <span className="font-mono">tail</span> pointer, popping the tail in a singly linked
                                list still needs <span className="font-mono">O(N)</span> traversal to find the node before
                                tail. Using <span className="font-mono">HEAD</span> as <span className="font-mono">TOP</span>{' '}
                                keeps both push &amp; pop <span className="font-mono">O(1)</span>!
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Aspect</span>
                            <span className="col-span-4">HEAD = TOP</span>
                            <span className="col-span-5">TAIL = TOP</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.aspect} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.aspect}
                                    </span>
                                    <span className="col-span-4 text-[#047857] dark:text-[#2DD4BF]">{row.head}</span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">{row.tail}</span>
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
                            &gt;_ DSA Module 4.3 Linked List Stack Trace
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
