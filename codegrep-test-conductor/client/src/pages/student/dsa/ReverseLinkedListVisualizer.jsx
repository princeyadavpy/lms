import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowLeft,
    ArrowRight,
    Check,
    Copy,
    RefreshCcw,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'Node* reverseList(Node* head) {',
    '    Node* prev = nullptr;',
    '    Node* curr = head;',
    '    while (curr != nullptr) {',
    '        Node* nextTemp = curr->next; // 1. Save bridge!',
    '        curr->next = prev;           // 2. Flip arrow backward!',
    '        prev = curr;                 // 3. Advance prev',
    '        curr = nextTemp;             //    Advance curr',
    '    }',
    '    return prev; // New HEAD!',
    '}',
];

const NODES = [10, 20, 30, 40];

const QUICK_REF_ROWS = [
    {
        ptr: 'prev (Slate/Amber)',
        role: 'Trailing pointer — becomes new HEAD at end',
    },
    {
        ptr: 'curr (Teal)',
        role: 'Node currently having its next arrow flipped',
    },
    {
        ptr: 'nextTemp (Purple)',
        role: 'Saves curr->next BEFORE flipping so rest of chain is not lost',
    },
];

export default function ReverseLinkedListVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    // stepIndex: 0..4 (number of nodes whose arrow is already flipped)
    const [flippedCount, setFlippedCount] = useState(0);
    const [phase, setPhase] = useState('save'); // 'save' | 'flip' | 'advance'
    const [strandTrap, setStrandTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        '3-Pointer Dance loaded: prev = NULL, curr = [10], nextTemp = NULL.',
        'Click Step 3-Pointer Flip ▶ to save bridge, flip arrow, and advance!',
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

    const handleReset = () => {
        setFlippedCount(0);
        setPhase('save');
        setStrandTrap(false);
        appendTrace('Reset: prev = NULL, curr = [10] -> [20] -> [30] -> [40].');
    };

    const handleStep = () => {
        setStrandTrap(false);
        if (flippedCount >= NODES.length) {
            handleReset();
            return;
        }
        if (phase === 'save') {
            setPhase('flip');
            const nextVal = flippedCount + 1 < NODES.length ? NODES[flippedCount + 1] : 'NULL';
            appendTrace(`1. nextTemp = curr->next (saved [${nextVal}]).`);
        } else if (phase === 'flip') {
            setFlippedCount((c) => c + 1);
            setPhase('advance');
            const prevVal = flippedCount === 0 ? 'NULL' : NODES[flippedCount - 1];
            appendTrace(`2. curr->next = prev ([${NODES[flippedCount]}] now points back to [${prevVal}]!).`);
        } else {
            setPhase('save');
            const nextCurr = flippedCount < NODES.length ? NODES[flippedCount] : 'NULL';
            appendTrace(`3. prev = curr; curr = nextTemp (curr is now [${nextCurr}]).`);
        }
    };

    const prevIdx = flippedCount - 1;
    const currIdx = flippedCount < NODES.length ? flippedCount : null;
    const nextIdx = currIdx !== null && currIdx + 1 < NODES.length && phase !== 'save' ? currIdx + 1 : null;

    const activeCppLine = strandTrap
        ? null
        : flippedCount >= NODES.length
          ? 13
          : phase === 'save'
            ? 8
            : phase === 'flip'
              ? 9
              : 10;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 3.7
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <RefreshCcw className="w-3.5 h-3.5" />
                        Reversing a Linked List (The 3-Pointer Dance)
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
                                &gt;_ reverse_list.cpp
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
                            const isError = strandTrap && lineNum === 9;
                            const isActive = !strandTrap && activeCppLine === lineNum;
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
                        <span>Flipped: {flippedCount} / 4</span>
                        <span className="text-[#2DD4BF]">
                            {flippedCount >= 4 ? 'New HEAD = 40' : `Step: ${phase}`}
                        </span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={handleStep}
                                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                            >
                                <SkipForward className="w-3.5 h-3.5" />
                                {flippedCount >= NODES.length ? 'Restart' : 'Step 3-Pointer Flip ▶'}
                            </button>
                            <button
                                type="button"
                                onClick={handleReset}
                                className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Reset
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    const next = !strandTrap;
                                    setStrandTrap(next);
                                    appendTrace(
                                        next
                                            ? 'TRAP: Flipping curr->next = prev BEFORE saving nextTemp stranded nodes [20, 30, 40]!'
                                            : 'Restored safe nextTemp save order.'
                                    );
                                }}
                                className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                    strandTrap
                                        ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                <AlertTriangle className="w-3.5 h-3.5" />
                                Flip Before Saving Trap
                            </button>
                        </div>

                        {/* Visual Nodes */}
                        <div className="flex flex-wrap items-center justify-center gap-2 py-2">
                            <span className="font-mono text-xs px-2 py-1 rounded bg-slate-100 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                NULL {prevIdx < 0 ? '(prev)' : ''}
                            </span>
                            {NODES.map((val, idx) => {
                                const isFlipped = idx < flippedCount;
                                const isPrev = prevIdx === idx;
                                const isCurr = currIdx === idx;
                                const isNext = nextIdx === idx;
                                return (
                                    <React.Fragment key={val}>
                                        {isFlipped ? (
                                            <ArrowLeft className="w-4 h-4 text-emerald-500 dark:text-[#2DD4BF]" />
                                        ) : (
                                            idx > 0 && <ArrowRight className="w-4 h-4 text-slate-400" />
                                        )}
                                        <div
                                            className={`rounded-xl border p-2.5 font-mono text-xs text-center min-w-[74px] transition-all ${
                                                strandTrap && idx > 0
                                                    ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300 opacity-50'
                                                    : isCurr
                                                      ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                      : isNext
                                                        ? 'border-purple-400 bg-purple-50 text-purple-700 dark:border-purple-400/40 dark:bg-purple-400/15 dark:text-purple-300'
                                                        : isPrev
                                                          ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                          : 'border-[#E2E8F0] bg-slate-50 text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#F8FAFC]'
                                            }`}
                                        >
                                            <div className="font-bold text-sm">{val}</div>
                                            <div className="text-[10px] font-bold h-4">
                                                {isPrev ? 'prev' : isCurr ? 'curr' : isNext ? 'nextTemp' : ''}
                                            </div>
                                        </div>
                                    </React.Fragment>
                                );
                            })}
                        </div>

                        {strandTrap && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">
                                    Flipping curr-&gt;next = prev Before Saving nextTemp Strands the Remaining Nodes!
                                </span>{' '}
                                Always run <span className="font-mono">nextTemp = curr-&gt;next</span> FIRST!
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Pointer</span>
                            <span className="col-span-8">Role in O(N) Time / O(1) Space Reversal</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.ptr} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-mono font-semibold text-[#047857] dark:text-[#2DD4BF]">
                                        {row.ptr}
                                    </span>
                                    <span className="col-span-8 text-[#475569] dark:text-[#94A3B8]">{row.role}</span>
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
                            &gt;_ DSA Module 3.7 3-Pointer Reversal Trace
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
