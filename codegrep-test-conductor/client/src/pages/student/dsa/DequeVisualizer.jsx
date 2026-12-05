import React, { useState } from 'react';
import {
    ArrowLeftRight,
    Check,
    Copy,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    '#include <deque>',
    'using namespace std;',
    '',
    'int main() {',
    '    deque<int> dq = {20, 30};',
    '    dq.push_front(10); // O(1) insert at FRONT',
    '    dq.push_back(40);  // O(1) insert at REAR',
    '    dq.pop_front();    // O(1) remove from FRONT',
    '    dq.pop_back();     // O(1) remove from REAR',
    '    return 0;',
    '}',
];

const QUICK_REF_ROWS = [
    {
        mode: 'Standard Deque',
        ops: 'push_front, push_back, pop_front, pop_back (all O(1))',
    },
    {
        mode: 'Input-Restricted',
        ops: 'Insert ONLY at REAR; delete from BOTH front & rear',
    },
    {
        mode: 'Output-Restricted',
        ops: 'Insert at BOTH front & rear; delete ONLY from FRONT',
    },
];

export default function DequeVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [dq, setDq] = useState([20, 30, 40]);
    const [valInput, setValInput] = useState(10);
    const [restriction, setRestriction] = useState('none'); // 'none' | 'input' | 'output'
    const [lastOp, setLastOp] = useState('push_front');

    const [traceLogs, setTraceLogs] = useState([
        'Deque [20, 30, 40] ready. Push/Pop from BOTH front and rear in O(1)!',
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

    const pushFrontDisabled = restriction === 'input';
    const popBackDisabled = restriction === 'output';

    const activeCppLine =
        lastOp === 'push_front' ? 7 : lastOp === 'push_back' ? 8 : lastOp === 'pop_front' ? 9 : 10;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 4.12
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <ArrowLeftRight className="w-3.5 h-3.5" />
                        Deque (Double-Ended Queue)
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
                                &gt;_ deque.cpp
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
                        <span>Size: {dq.length}</span>
                        <span className="text-[#2DD4BF]">All 4 Ends = O(1)</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        {/* Mode Presets */}
                        <div className="flex flex-wrap items-center gap-1.5">
                            {[
                                { id: 'none', label: 'Unrestricted Deque' },
                                { id: 'input', label: 'Input-Restricted Deque' },
                                { id: 'output', label: 'Output-Restricted Deque' },
                            ].map((m) => (
                                <button
                                    key={m.id}
                                    type="button"
                                    onClick={() => {
                                        setRestriction(m.id);
                                        appendTrace(`Mode: ${m.label}.`);
                                    }}
                                    className={`text-xs font-medium px-2.5 py-1 rounded-lg border ${
                                        restriction === m.id
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    {m.label}
                                </button>
                            ))}
                        </div>

                        {/* 4 Operation Buttons */}
                        <div className="flex flex-wrap items-center gap-1.5">
                            <input
                                type="number"
                                value={valInput}
                                onChange={(e) => setValInput(Number(e.target.value))}
                                className="w-14 px-2 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] font-mono text-xs"
                            />
                            <button
                                type="button"
                                disabled={pushFrontDisabled}
                                onClick={() => {
                                    if (dq.length >= 6) return;
                                    const v = Number(valInput) || 10;
                                    setDq((p) => [v, ...p]);
                                    setLastOp('push_front');
                                    appendTrace(`push_front(${v}) -> inserted at FRONT.`);
                                }}
                                className="text-xs font-medium px-2.5 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] disabled:opacity-40"
                            >
                                push_front()
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    if (dq.length >= 6) return;
                                    const v = Number(valInput) || 50;
                                    setDq((p) => [...p, v]);
                                    setLastOp('push_back');
                                    appendTrace(`push_back(${v}) -> inserted at REAR.`);
                                }}
                                className="text-xs font-medium px-2.5 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                            >
                                push_back()
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    if (!dq.length) return;
                                    const rem = dq[0];
                                    setDq((p) => p.slice(1));
                                    setLastOp('pop_front');
                                    appendTrace(`pop_front() -> removed ${rem} from FRONT.`);
                                }}
                                className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#0D181B]"
                            >
                                pop_front()
                            </button>
                            <button
                                type="button"
                                disabled={popBackDisabled}
                                onClick={() => {
                                    if (!dq.length) return;
                                    const rem = dq[dq.length - 1];
                                    setDq((p) => p.slice(0, -1));
                                    setLastOp('pop_back');
                                    appendTrace(`pop_back() -> removed ${rem} from REAR.`);
                                }}
                                className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#0D181B] disabled:opacity-40"
                            >
                                pop_back()
                            </button>
                        </div>

                        {/* Two-Way Tunnel */}
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-3">
                            <div className="flex items-center justify-between text-[11px] font-mono text-[#475569] dark:text-[#94A3B8] mb-2">
                                <span>← FRONT</span>
                                <span>REAR →</span>
                            </div>
                            <div className="flex flex-wrap items-center justify-center gap-2 min-h-[48px]">
                                {dq.length === 0 ? (
                                    <span className="font-mono text-xs text-slate-400">Empty Deque</span>
                                ) : (
                                    dq.map((val, idx) => (
                                        <span
                                            key={`dq-${idx}-${val}`}
                                            className={`rounded-xl border px-3.5 py-2 font-mono text-xs font-bold ${
                                                idx === 0 || idx === dq.length - 1
                                                    ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] bg-white dark:border-[#1E2E33] dark:bg-[#111E22]'
                                            }`}
                                        >
                                            {val}
                                        </span>
                                    ))
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Deque Mode</span>
                            <span className="col-span-8">Allowed Operations</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.mode} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.mode}
                                    </span>
                                    <span className="col-span-8 text-[#475569] dark:text-[#94A3B8]">{row.ops}</span>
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
                            &gt;_ DSA Module 4.12 Deque Trace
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
