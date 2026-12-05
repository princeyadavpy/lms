import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowLeft,
    ArrowLeftRight,
    ArrowRight,
    Check,
    Copy,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'struct DNode {',
    '    DNode* prev;',
    '    int data;',
    '    DNode* next;',
    '};',
    '',
    'void stepBothWays(DNode* curr) {',
    '    if (curr->next) curr = curr->next; // Move forward',
    '    if (curr->prev) curr = curr->prev; // Move backward!',
    '}',
    '// On insert: MUST update newNode->next->prev = newNode;',
];

const DNODES = [
    { data: 10, addr: '0xA1' },
    { data: 20, addr: '0xB2' },
    { data: 30, addr: '0xC3' },
];

const QUICK_REF_ROWS = [
    {
        aspect: 'Node Fields',
        singly: 'data + next',
        doubly: 'prev + data + next',
    },
    {
        aspect: 'Traversal',
        singly: 'Forward ONLY',
        doubly: 'Both Forward & Backward (O(1) per hop)',
    },
    {
        aspect: 'Extra Memory',
        singly: '1 pointer / node',
        doubly: '2 pointers / node (+8 bytes on 64-bit)',
    },
];

export default function DoublyLinkedListVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [currIdx, setCurrIdx] = useState(1);
    const [lastDir, setLastDir] = useState('forward'); // 'forward' | 'backward'
    const [brokenPrevTrap, setBrokenPrevTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Doubly Linked List: NULL <- [10] <-> [20] <-> [30] -> NULL.',
        'curr starts at Node 20 (@0xB2). Move Forward ▶ or Backward ◀!',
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

    const handleForward = () => {
        setBrokenPrevTrap(false);
        setLastDir('forward');
        if (currIdx < DNODES.length - 1) {
            const next = currIdx + 1;
            setCurrIdx(next);
            appendTrace(`curr = curr->next -> moved forward to Node ${DNODES[next].data} (@${DNODES[next].addr}).`);
        } else {
            appendTrace('Already at last node (next == NULL).');
        }
    };

    const handleBackward = () => {
        if (brokenPrevTrap) {
            appendTrace('ERROR: Broken prev pointer! Reverse traversal skipped/crashed.');
            return;
        }
        setLastDir('backward');
        if (currIdx > 0) {
            const prev = currIdx - 1;
            setCurrIdx(prev);
            appendTrace(`curr = curr->prev -> moved backward to Node ${DNODES[prev].data} (@${DNODES[prev].addr}).`);
        } else {
            appendTrace('Already at first node (prev == NULL).');
        }
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 3.3
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <ArrowLeftRight className="w-3.5 h-3.5" />
                        Doubly Linked Lists (Two-Way Train Cars)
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
                                &gt;_ doubly_list.cpp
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
                            const isError = brokenPrevTrap && lineNum === 14;
                            const isActive = !brokenPrevTrap && lineNum === (lastDir === 'forward' ? 11 : 12);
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
                        <span>curr = {DNODES[currIdx].data} (@{DNODES[currIdx].addr})</span>
                        <span className="text-[#2DD4BF]">prev &amp; next</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={handleBackward}
                                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#0D181B]"
                            >
                                <ArrowLeft className="w-3.5 h-3.5" />
                                Move Backward (curr = curr-&gt;prev)
                            </button>
                            <button
                                type="button"
                                onClick={handleForward}
                                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                            >
                                Move Forward (curr = curr-&gt;next)
                                <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    const next = !brokenPrevTrap;
                                    setBrokenPrevTrap(next);
                                    appendTrace(
                                        next
                                            ? 'TRAP: Forgot to update curr->next->prev on insert -> Reverse traversal breaks!'
                                            : 'Restored prev links.'
                                    );
                                }}
                                className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                    brokenPrevTrap
                                        ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                <AlertTriangle className="w-3.5 h-3.5" />
                                Broken prev Trap
                            </button>
                        </div>

                        {/* Two-Way Train */}
                        <div className="flex flex-wrap items-center justify-center gap-1.5 py-2">
                            <span className="font-mono text-xs px-2 py-1 rounded bg-slate-100 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                NULL
                            </span>
                            <ArrowLeft className="w-3.5 h-3.5 text-amber-500" />
                            {DNODES.map((n, idx) => {
                                const isCurr = currIdx === idx;
                                const prevAddr = idx === 0 ? 'NULL' : DNODES[idx - 1].addr;
                                const nextAddr = idx === DNODES.length - 1 ? 'NULL' : DNODES[idx + 1].addr;
                                return (
                                    <React.Fragment key={n.addr}>
                                        <div
                                            className={`rounded-xl border p-2.5 font-mono text-xs text-center transition-all ${
                                                brokenPrevTrap && idx === 2
                                                    ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300'
                                                    : isCurr
                                                      ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF] scale-[1.03]'
                                                      : 'border-[#E2E8F0] bg-slate-50 text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#F8FAFC]'
                                            }`}
                                        >
                                            <div className="text-[10px] opacity-70">@{n.addr}</div>
                                            <div className="font-bold">
                                                [{brokenPrevTrap && idx === 2 ? '???' : prevAddr} | {n.data} | {nextAddr}]
                                            </div>
                                            {isCurr && <div className="text-[10px] font-bold mt-0.5">▲ curr</div>}
                                        </div>
                                        {idx < DNODES.length - 1 && (
                                            <ArrowLeftRight className="w-4 h-4 text-[#047857] dark:text-[#2DD4BF]" />
                                        )}
                                    </React.Fragment>
                                );
                            })}
                            <ArrowRight className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                            <span className="font-mono text-xs px-2 py-1 rounded bg-slate-100 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                NULL
                            </span>
                        </div>

                        {brokenPrevTrap && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">
                                    Forgetting to Update curr-&gt;next-&gt;prev on Insert Breaks Reverse Traversal!
                                </span>{' '}
                                Forward traversal still works, but <span className="font-mono">prev</span> points to an old
                                or dangling address!
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Aspect</span>
                            <span className="col-span-4">Singly List</span>
                            <span className="col-span-5">Doubly List</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.aspect} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.aspect}
                                    </span>
                                    <span className="col-span-4 text-[#475569] dark:text-[#94A3B8]">{row.singly}</span>
                                    <span className="col-span-5 text-[#047857] dark:text-[#2DD4BF]">{row.doubly}</span>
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
                            &gt;_ DSA Module 3.3 Doubly Linked List Trace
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
