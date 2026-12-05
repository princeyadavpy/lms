import React, { useState } from 'react';
import {
    ArrowRight,
    Check,
    Copy,
    GitMerge,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'Node* mergeLists(Node* l1, Node* l2) {',
    '    Node dummy(-1);',
    '    Node* tail = &dummy;',
    '    while (l1 && l2) {',
    '        if (l1->data <= l2->data) { tail->next = l1; l1 = l1->next; }',
    '        else                      { tail->next = l2; l2 = l2->next; }',
    '        tail = tail->next;',
    '    }',
    '    tail->next = l1 ? l1 : l2; // Attach remaining tail!',
    '    return dummy.next;',
    '}',
];

const L1 = [1, 4, 7];
const L2 = [2, 3, 8];

const QUICK_REF_ROWS = [
    {
        trick: 'dummy (-1) Node',
        why: 'Avoids special if-else for empty head; return dummy.next',
    },
    {
        trick: 'Time & Space',
        why: 'O(N + M) time, O(1) extra space (reuses existing nodes!)',
    },
];

export default function MergeSortedListsVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [i1, setI1] = useState(0);
    const [i2, setI2] = useState(0);
    const [merged, setMerged] = useState([]);
    const [done, setDone] = useState(false);
    const [lastPicked, setLastPicked] = useState(null); // 'l1' | 'l2' | 'rem'

    const [traceLogs, setTraceLogs] = useState([
        'L1: [1] -> [4] -> [7] | L2: [2] -> [3] -> [8] | dummy(-1) anchor ready.',
        'Click Compare & Stitch Smaller Node ▶ to zipper the sorted chains!',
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
        setI1(0);
        setI2(0);
        setMerged([]);
        setDone(false);
        setLastPicked(null);
        appendTrace('Reset L1, L2, and dummy(-1) -> NULL.');
    };

    const handleStep = () => {
        if (done) {
            handleReset();
            return;
        }
        if (i1 < L1.length && i2 < L2.length) {
            if (L1[i1] <= L2[i2]) {
                const val = L1[i1];
                setMerged((prev) => [...prev, val]);
                setI1(i1 + 1);
                setLastPicked('l1');
                appendTrace(`Compare ${val} <= ${L2[i2]} -> Stitched L1 [${val}], advanced L1.`);
            } else {
                const val = L2[i2];
                setMerged((prev) => [...prev, val]);
                setI2(i2 + 1);
                setLastPicked('l2');
                appendTrace(`Compare ${L1[i1]} > ${val} -> Stitched L2 [${val}], advanced L2.`);
            }
        } else {
            const rem1 = L1.slice(i1);
            const rem2 = L2.slice(i2);
            const rem = [...rem1, ...rem2];
            setMerged((prev) => [...prev, ...rem]);
            setI1(L1.length);
            setI2(L2.length);
            setDone(true);
            setLastPicked('rem');
            appendTrace(`Attached remaining nodes [${rem.join(' -> ')}] in O(1)! Return dummy.next.`);
        }
    };

    const activeCppLine = done ? 12 : lastPicked === 'l1' ? 8 : lastPicked === 'l2' ? 9 : 7;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 3.9
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <GitMerge className="w-3.5 h-3.5" />
                        Merge Two Sorted Linked Lists (dummy Starter Node)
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
                                &gt;_ merge_sorted_lists.cpp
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
                        <span>Stitched: {merged.length} / 6</span>
                        <span className="text-[#2DD4BF]">O(N + M) | O(1) Space</span>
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
                                {done ? 'Restart Merge' : 'Compare & Stitch Smaller Node ▶'}
                            </button>
                            <button
                                type="button"
                                onClick={handleReset}
                                className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Reset
                            </button>
                        </div>

                        {/* L1 & L2 */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {[
                                { name: 'L1', arr: L1, ptr: i1 },
                                { name: 'L2', arr: L2, ptr: i2 },
                            ].map((list) => (
                                <div
                                    key={list.name}
                                    className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2.5"
                                >
                                    <div className="text-[11px] font-mono font-bold mb-1.5 text-[#475569] dark:text-[#94A3B8]">
                                        {list.name}
                                    </div>
                                    <div className="flex items-center gap-1.5">
                                        {list.arr.map((val, idx) => {
                                            const used = idx < list.ptr;
                                            const active = idx === list.ptr;
                                            return (
                                                <React.Fragment key={`${list.name}-${val}`}>
                                                    <div
                                                        className={`rounded-lg border px-2.5 py-1 font-mono text-xs font-bold ${
                                                            used
                                                                ? 'opacity-35 border-slate-300 dark:border-[#1E2E33]'
                                                                : active
                                                                  ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                                  : 'border-[#E2E8F0] bg-white dark:border-[#1E2E33] dark:bg-[#111E22]'
                                                        }`}
                                                    >
                                                        {val}
                                                    </div>
                                                    {idx < list.arr.length - 1 && (
                                                        <ArrowRight className="w-3 h-3 text-slate-400" />
                                                    )}
                                                </React.Fragment>
                                            );
                                        })}
                                    </div>
                                </div>
                            ))}
                        </div>

                        {/* Merged Chain with dummy */}
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2.5">
                            <div className="text-[11px] font-mono font-semibold text-[#047857] dark:text-[#2DD4BF] mb-1.5">
                                Merged Chain (dummy.next):
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                <span className="rounded-lg border border-slate-300 dark:border-[#1E2E33] bg-white dark:bg-[#111E22] px-2.5 py-1 font-mono text-xs">
                                    dummy(-1)
                                </span>
                                {merged.map((val, idx) => (
                                    <React.Fragment key={`m-${idx}-${val}`}>
                                        <ArrowRight className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                                        <span className="rounded-lg border border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF] px-2.5 py-1 font-mono text-xs font-bold">
                                            {val}
                                        </span>
                                    </React.Fragment>
                                ))}
                                <ArrowRight className="w-3.5 h-3.5 text-slate-400" />
                                <span className="font-mono text-xs text-slate-400">NULL</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Technique</span>
                            <span className="col-span-8">Why It Works</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.trick} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-mono font-semibold text-[#047857] dark:text-[#2DD4BF]">
                                        {row.trick}
                                    </span>
                                    <span className="col-span-8 text-[#475569] dark:text-[#94A3B8]">{row.why}</span>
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
                            &gt;_ DSA Module 3.9 Merge Two Sorted Lists Trace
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
