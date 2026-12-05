import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    Copy,
    RefreshCw,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'void traverseCircular(Node* head) {',
    '    if (!head) return;',
    '    Node* curr = head;',
    '    do {',
    '        cout << curr->data << " -> ";',
    '        curr = curr->next;',
    '    } while (curr != head); // Stop when back at HEAD!',
    '}',
];

const RING_NODES = [10, 20, 30, 40];

const QUICK_REF_ROWS = [
    {
        aspect: 'Tail Pointer',
        detail: 'tail->next == head (ZERO NULL ends!)',
        useCase: 'CPU Round-Robin & Multiplayer Turns',
    },
    {
        aspect: 'Loop Condition',
        detail: 'do { ... } while (curr != head);',
        useCase: 'Avoids infinite loop from missing NULL',
    },
];

export default function CircularLinkedListVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [turnIdx, setTurnIdx] = useState(0);
    const [infiniteTrap, setInfiniteTrap] = useState(false);
    const [lapCount, setLapCount] = useState(1);

    const [traceLogs, setTraceLogs] = useState([
        'Circular Linked List: [10] -> [20] -> [30] -> [40] -> back to [10] (tail->next == head).',
        'Click Step Round-Robin Turn ▶ to cycle seamlessly without NULL!',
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

    const handleStepTurn = () => {
        setInfiniteTrap(false);
        const next = (turnIdx + 1) % RING_NODES.length;
        const nextLap = next === 0 ? lapCount + 1 : lapCount;
        setTurnIdx(next);
        setLapCount(nextLap);
        appendTrace(
            next === 0
                ? `tail->next jumped back to HEAD [10]! Starting Round-Robin Lap #${nextLap}.`
                : `Turn advanced to [${RING_NODES[next]}].`
        );
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 3.4
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <RefreshCw className="w-3.5 h-3.5" />
                        Circular Linked Lists (Closed Loop — Zero NULL Ends)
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
                                &gt;_ circular_list.cpp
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
                            const isError = infiniteTrap && lineNum === 10;
                            const isActive = !infiniteTrap && lineNum === (turnIdx === 3 ? 10 : 9);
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
                        <span>tail-&gt;next == head</span>
                        <span className="text-[#2DD4BF]">Lap #{lapCount}</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={handleStepTurn}
                                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                            >
                                <SkipForward className="w-3.5 h-3.5" />
                                Step Round-Robin Turn ▶
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setTurnIdx(0);
                                    setLapCount(1);
                                    setInfiniteTrap(false);
                                    appendTrace('Reset Round-Robin to HEAD [10].');
                                }}
                                className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Reset
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    const next = !infiniteTrap;
                                    setInfiniteTrap(next);
                                    appendTrace(
                                        next
                                            ? 'TRAP: while (curr != NULL) NEVER terminates in a Circular Linked List!'
                                            : 'Restored do-while(curr != head) loop.'
                                    );
                                }}
                                className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                    infiniteTrap
                                        ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                <AlertTriangle className="w-3.5 h-3.5" />
                                while(curr != NULL) Trap
                            </button>
                        </div>

                        {/* Ring Layout */}
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-3">
                            <div className="flex flex-wrap items-center justify-center gap-2">
                                {RING_NODES.map((val, idx) => {
                                    const isActive = turnIdx === idx;
                                    return (
                                        <React.Fragment key={val}>
                                            <div
                                                className={`rounded-xl border px-3.5 py-2.5 font-mono text-xs text-center transition-all ${
                                                    isActive
                                                        ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF] scale-[1.04]'
                                                        : 'border-[#E2E8F0] bg-white text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#111E22] dark:text-[#F8FAFC]'
                                                }`}
                                            >
                                                <div className="text-[10px] opacity-70">
                                                    {idx === 0 ? 'HEAD' : idx === 3 ? 'TAIL' : `Node ${idx}`}
                                                </div>
                                                <div className="text-base font-bold">[{val}]</div>
                                                {isActive && <div className="text-[10px] font-bold">▲ active</div>}
                                            </div>
                                            {idx < RING_NODES.length - 1 && (
                                                <ArrowRight className="w-4 h-4 text-[#047857] dark:text-[#2DD4BF]" />
                                            )}
                                        </React.Fragment>
                                    );
                                })}
                            </div>
                            <div className="mt-2.5 text-center font-mono text-[11px] text-[#047857] dark:text-[#2DD4BF]">
                                ↩ TAIL [40]-&gt;next points directly back to HEAD [10] (Zero NULL!)
                            </div>
                        </div>

                        {infiniteTrap && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">
                                    Using while(curr != NULL) Instead of do-while(curr != head) = Infinite Loop!
                                </span>{' '}
                                Because no node points to <span className="font-mono">NULL</span>, the loop spins forever
                                around the ring!
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Aspect</span>
                            <span className="col-span-5">Rule</span>
                            <span className="col-span-4">Real-World Use</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.aspect} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.aspect}
                                    </span>
                                    <span className="col-span-5 font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        {row.detail}
                                    </span>
                                    <span className="col-span-4 text-[#475569] dark:text-[#94A3B8]">{row.useCase}</span>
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
                            &gt;_ DSA Module 3.4 Circular Round-Robin Trace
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
