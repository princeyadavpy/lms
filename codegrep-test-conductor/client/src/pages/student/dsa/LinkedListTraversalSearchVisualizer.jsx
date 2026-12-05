import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    Copy,
    RotateCcw,
    Search,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int searchList(Node* head, int target) {',
    '    Node* curr = head;       // NEVER move head!',
    '    int index = 0;',
    '    while (curr != nullptr) {',
    '        if (curr->data == target) return index;',
    '        curr = curr->next;',
    '        index++;',
    '    }',
    '    return -1;               // Not found',
    '}',
];

const LIST_DATA = [14, 29, 7, 42, 19];

const QUICK_REF_ROWS = [
    {
        rule: 'Temporary Pointer',
        detail: 'Always walk with Node* curr = head',
        why: 'Moving head directly loses the start of the list!',
    },
    {
        rule: 'Search Complexity',
        detail: 'Sequential node-by-node check',
        why: 'O(N) worst case (no O(1) random access)',
    },
];

export default function LinkedListTraversalSearchVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [target, setTarget] = useState(7);
    const [currIdx, setCurrIdx] = useState(0); // 0..4 or 5 (NULL)
    const [found, setFound] = useState(false);
    const [finished, setFinished] = useState(false);
    const [headMoveTrap, setHeadMoveTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'List: HEAD -> [14] -> [29] -> [7] -> [42] -> [19] -> NULL.',
        'curr = head (index 0, data = 14). Click Step Traversal ▶!',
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

    const resetSearch = (nextTarget = target) => {
        setHeadMoveTrap(false);
        setCurrIdx(0);
        setFound(LIST_DATA[0] === nextTarget);
        setFinished(LIST_DATA[0] === nextTarget);
        appendTrace(`Reset curr = head (index 0). Searching for ${nextTarget}...`);
    };

    const handleStep = () => {
        setHeadMoveTrap(false);
        if (finished) {
            resetSearch();
            return;
        }
        if (LIST_DATA[currIdx] === target) {
            setFound(true);
            setFinished(true);
            appendTrace(`FOUND ${target} at index ${currIdx}! Returned ${currIdx} in ${currIdx + 1} checks.`);
            return;
        }
        const next = currIdx + 1;
        setCurrIdx(next);
        if (next >= LIST_DATA.length) {
            setFound(false);
            setFinished(true);
            appendTrace(`curr reached NULL after ${LIST_DATA.length} checks. Target ${target} -> -1.`);
        } else if (LIST_DATA[next] === target) {
            setFound(true);
            setFinished(true);
            appendTrace(`index ${next}: curr->data (${LIST_DATA[next]}) == ${target} -> FOUND!`);
        } else {
            appendTrace(`index ${next}: curr->data (${LIST_DATA[next]}) != ${target}. Advancing curr = curr->next.`);
        }
    };

    const activeCppLine = headMoveTrap ? null : finished ? (found ? 8 : 12) : 9;
    const errorLine = headMoveTrap ? 5 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 3.6
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Search className="w-3.5 h-3.5" />
                        Traversal and Searching (Never Move HEAD!)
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
                                &gt;_ ll_search.cpp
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
                        <span>Target = {target}</span>
                        <span className="text-[#2DD4BF]">
                            {currIdx < LIST_DATA.length ? `index = ${currIdx}` : 'curr = NULL'}
                        </span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                                {[7, 42, 99].map((val) => (
                                    <button
                                        key={val}
                                        type="button"
                                        onClick={() => {
                                            setTarget(val);
                                            resetSearch(val);
                                        }}
                                        className={`font-mono text-xs px-2.5 py-1 rounded-lg border ${
                                            target === val
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        Find {val}
                                    </button>
                                ))}
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={handleStep}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <SkipForward className="w-3.5 h-3.5" />
                                    {finished ? 'Restart' : 'Step Traversal ▶'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => resetSearch()}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !headMoveTrap;
                                        setHeadMoveTrap(next);
                                        appendTrace(
                                            next
                                                ? 'TRAP: Moving head = head->next instead of curr = head LOST nodes [14] and [29] forever!'
                                                : 'Restored safe HEAD anchor.'
                                        );
                                    }}
                                    className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border ${
                                        headMoveTrap
                                            ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    Move HEAD Trap
                                </button>
                            </div>
                        </div>

                        {/* List Nodes */}
                        <div className="flex flex-wrap items-center gap-1.5 py-2">
                            {!headMoveTrap && (
                                <>
                                    <span className="font-mono text-xs font-bold px-2 py-1 rounded bg-slate-100 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        HEAD
                                    </span>
                                    <ArrowRight className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                                </>
                            )}
                            {LIST_DATA.map((val, idx) => {
                                const isCurr = currIdx === idx;
                                const isMatch = found && isCurr;
                                const lost = headMoveTrap && idx < 2;
                                return (
                                    <React.Fragment key={`ts-${idx}`}>
                                        <div
                                            className={`rounded-xl border px-3 py-2 font-mono text-xs text-center transition-all ${
                                                lost
                                                    ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300 opacity-50'
                                                    : isMatch
                                                      ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF] scale-[1.04]'
                                                      : isCurr
                                                        ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                        : 'border-[#E2E8F0] bg-slate-50 text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#F8FAFC]'
                                            }`}
                                        >
                                            <div className="text-[10px] opacity-70">idx {idx}</div>
                                            <div className="font-bold text-sm">{val}</div>
                                            {isCurr && !headMoveTrap && (
                                                <div className="text-[10px] font-bold">
                                                    {isMatch ? 'FOUND!' : '▲ curr'}
                                                </div>
                                            )}
                                            {headMoveTrap && idx === 2 && (
                                                <div className="text-[10px] font-bold text-rose-600 dark:text-rose-300">
                                                    HEAD moved!
                                                </div>
                                            )}
                                        </div>
                                        <ArrowRight className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                                    </React.Fragment>
                                );
                            })}
                            <span className="font-mono text-xs px-2 py-1 rounded bg-slate-100 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                NULL {currIdx >= LIST_DATA.length ? '(curr)' : ''}
                            </span>
                        </div>

                        {headMoveTrap && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">
                                    Moving head = head-&gt;next Instead of Using curr = head Loses the Entire List!
                                </span>{' '}
                                Nodes <span className="font-mono">14</span> and <span className="font-mono">29</span> are
                                now unreachable in Heap memory!
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Rule</span>
                            <span className="col-span-4">Practice</span>
                            <span className="col-span-5">Why</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.rule} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.rule}
                                    </span>
                                    <span className="col-span-4 font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        {row.detail}
                                    </span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">{row.why}</span>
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
                            &gt;_ DSA Module 3.6 Traversal &amp; Search Trace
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
