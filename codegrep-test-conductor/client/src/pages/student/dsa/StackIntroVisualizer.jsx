import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowDown,
    ArrowUp,
    Check,
    Copy,
    Globe,
    Layers,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    '#include <stack>',
    'using namespace std;',
    '',
    'int main() {',
    '    stack<string> history;',
    '    history.push("Google");   // Bottom',
    '    history.push("YouTube");',
    '    history.push("Notes");    // TOP (LIFO)',
    '    cout << history.top();    // "Notes" (O(1))',
    '    history.pop();            // Removes "Notes" -> back to "YouTube"',
    '    return 0;',
    '}',
];

const PAGES = ['Google', 'YouTube', 'Notes', 'Quiz'];

const QUICK_REF_ROWS = [
    {
        rule: 'LIFO Principle',
        meaning: 'Last-In, First-Out (like stacked plates)',
        cost: 'O(1) at TOP',
    },
    {
        rule: 'Restricted Access',
        meaning: 'Only the TOP element can be read or removed',
        cost: 'Cannot grab middle/bottom',
    },
    {
        rule: 'Real-World Uses',
        meaning: 'Browser Back, Undo (Ctrl+Z), Function Call Stack',
        cost: 'O(1) per action',
    },
];

export default function StackIntroVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [stackItems, setStackItems] = useState(['Google', 'YouTube', 'Notes']);
    const [nextPageIdx, setNextPageIdx] = useState(3);
    const [bottomTrap, setBottomTrap] = useState(false);
    const [lastAction, setLastAction] = useState('push'); // 'push' | 'pop'

    const [traceLogs, setTraceLogs] = useState([
        'Stack loaded (LIFO): Bottom -> ["Google", "YouTube", "Notes"] <- TOP.',
        'Push a page, Pop (Browser Back), or try grabbing the Bottom Plate!',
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
        setBottomTrap(false);
        setLastAction('push');
        if (stackItems.length >= 4) {
            appendTrace('Plate tube demo max (4 items) reached — Pop a plate first!');
            return;
        }
        const label = PAGES[nextPageIdx % PAGES.length];
        setNextPageIdx((i) => i + 1);
        setStackItems((prev) => [...prev, label]);
        appendTrace(`push("${label}") -> "${label}" is now on TOP (O(1)).`);
    };

    const handlePop = () => {
        setBottomTrap(false);
        setLastAction('pop');
        if (stackItems.length === 0) {
            appendTrace('Stack is empty! Push a page first.');
            return;
        }
        const removed = stackItems[stackItems.length - 1];
        const next = stackItems.slice(0, -1);
        setStackItems(next);
        appendTrace(
            `Browser Back / pop(): removed "${removed}" -> current TOP is ${next.length ? `"${next[next.length - 1]}"` : 'EMPTY'}.`
        );
    };

    const activeCppLine = bottomTrap ? null : lastAction === 'push' ? 9 : 11;
    const errorLine = bottomTrap ? 10 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 4.1
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Layers className="w-3.5 h-3.5" />
                        Introduction to Stacks (LIFO: Last-In, First-Out)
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
                                &gt;_ stack_intro.cpp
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
                        <span>Size: {stackItems.length}</span>
                        <span className="text-[#2DD4BF]">
                            TOP: {stackItems.length ? stackItems[stackItems.length - 1] : 'EMPTY'}
                        </span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={handlePush}
                                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                            >
                                <ArrowDown className="w-3.5 h-3.5" />
                                Push Plate / Visit Page
                            </button>
                            <button
                                type="button"
                                onClick={handlePop}
                                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#0D181B]"
                            >
                                <ArrowUp className="w-3.5 h-3.5" />
                                Pop Top Plate (Browser Back)
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    const next = !bottomTrap;
                                    setBottomTrap(next);
                                    appendTrace(
                                        next
                                            ? 'TRAP: Grabbing bottom plate directly violates LIFO! Must pop upper plates first.'
                                            : 'Cleared LIFO violation trap.'
                                    );
                                }}
                                className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                    bottomTrap
                                        ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                <AlertTriangle className="w-3.5 h-3.5" />
                                Grab Bottom Plate Trap
                            </button>
                        </div>

                        {/* Vertical Plate Tube */}
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-3">
                            <div className="max-w-xs mx-auto border-x-2 border-b-2 border-slate-300 dark:border-[#1E2E33] rounded-b-xl p-2 space-y-1.5 min-h-[156px] flex flex-col justify-end">
                                {stackItems.length === 0 ? (
                                    <div className="text-center font-mono text-xs text-slate-400 py-8">
                                        (Empty Stack)
                                    </div>
                                ) : (
                                    [...stackItems].reverse().map((item, revIdx) => {
                                        const isTop = revIdx === 0;
                                        const isBottom = revIdx === stackItems.length - 1;
                                        return (
                                            <div
                                                key={`${item}-${revIdx}`}
                                                className={`rounded-lg border px-3 py-2 font-mono text-xs flex items-center justify-between transition-all ${
                                                    bottomTrap && isBottom
                                                        ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300'
                                                        : isTop
                                                          ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF] font-bold'
                                                          : 'border-[#E2E8F0] bg-white text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#111E22] dark:text-[#F8FAFC]'
                                                }`}
                                            >
                                                <span className="inline-flex items-center gap-1.5">
                                                    <Globe className="w-3.5 h-3.5 opacity-75" />
                                                    {item}
                                                </span>
                                                <span className="text-[10px]">
                                                    {isTop ? '← TOP (O(1))' : isBottom ? 'BOTTOM' : ''}
                                                </span>
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </div>

                        {bottomTrap && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">
                                    Try Grabbing the Bottom Plate Directly -&gt; Violates LIFO!
                                </span>{' '}
                                A stack only exposes <span className="font-mono">top()</span>. To reach the bottom item, you
                                must <span className="font-mono">pop()</span> every item above it!
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Concept</span>
                            <span className="col-span-6">Meaning</span>
                            <span className="col-span-3">Complexity</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.rule} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.rule}
                                    </span>
                                    <span className="col-span-6 text-[#475569] dark:text-[#94A3B8]">{row.meaning}</span>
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
                            &gt;_ DSA Module 4.1 LIFO Stack Trace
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
