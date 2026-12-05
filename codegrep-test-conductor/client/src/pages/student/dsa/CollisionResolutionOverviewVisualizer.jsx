import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    Copy,
    GitFork,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '// Collision: 15 % 7 == 1 AND 22 % 7 == 1!',
    '// Strategy A: Closed Addressing (Separate Chaining)',
    'vector<list<int>> chainTable(7);',
    'chainTable[15 % 7].push_back(15);',
    'chainTable[22 % 7].push_back(22); // Both live in Bucket 1!',
    '',
    '// Strategy B: Open Addressing (Probing inside table)',
    '// 15 -> Slot 1; 22 collides at 1 -> probes to Slot 2!',
];

const QUICK_REF_ROWS = [
    {
        strategy: 'Closed Addressing (Chaining)',
        how: 'Hang a linked list / vector outside each bucket',
        pros: 'Simple, handles load > 1.0, no clustering',
    },
    {
        strategy: 'Open Addressing (Probing)',
        how: 'Find next empty slot inside the table array',
        pros: 'Cache-friendly, zero pointer overhead',
    },
];

export default function CollisionResolutionOverviewVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [inserted22, setInserted22] = useState(false);
    const [strategy, setStrategy] = useState('chaining'); // 'chaining' | 'open'

    const [traceLogs, setTraceLogs] = useState([
        'Table[7] has 15 at Index 1 (15 % 7 = 1).',
        'Click Insert 22 (22 % 7 = 1) to trigger a Collision & compare strategies!',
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

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 8.4
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <GitFork className="w-3.5 h-3.5" />
                        Collision Resolution (Closed vs. Open Addressing)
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
                                &gt;_ collision_strategies.cpp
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
                            const isActive =
                                (strategy === 'chaining' && lineNum === 5) || (strategy === 'open' && lineNum === 8);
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
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <button
                                type="button"
                                onClick={() => {
                                    const next = !inserted22;
                                    setInserted22(next);
                                    appendTrace(
                                        next
                                            ? 'COLLISION at Index 1! 15 % 7 == 1 AND 22 % 7 == 1!'
                                            : 'Reset collision demo.'
                                    );
                                }}
                                className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                            >
                                {inserted22 ? 'Reset Key 22' : 'Insert 22 (22 % 7 = 1) ▶'}
                            </button>

                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => setStrategy('chaining')}
                                    className={`text-xs font-medium px-2.5 py-1.5 rounded-lg border ${
                                        strategy === 'chaining'
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    Closed Addressing (Chaining)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setStrategy('open')}
                                    className={`text-xs font-medium px-2.5 py-1.5 rounded-lg border ${
                                        strategy === 'open'
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    Open Addressing (Probing)
                                </button>
                            </div>
                        </div>

                        {inserted22 && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2 text-xs text-rose-700 dark:text-rose-300 flex items-center gap-2 font-semibold">
                                <AlertTriangle className="w-4 h-4 shrink-0" />
                                Collision at Index 1! Both 15 and 22 hash to 1 (Pigeonhole Principle).
                            </div>
                        )}

                        <div className="grid grid-cols-7 gap-1.5 font-mono text-xs">
                            {[0, 1, 2, 3, 4, 5, 6].map((idx) => {
                                const isSlot1 = idx === 1;
                                const isSlot2 = idx === 2 && inserted22 && strategy === 'open';
                                return (
                                    <div
                                        key={`col-${idx}`}
                                        className={`rounded-xl border p-2 text-center ${
                                            isSlot1 && inserted22
                                                ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300'
                                                : isSlot2
                                                  ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-400/40 dark:bg-amber-400/15 dark:text-amber-300'
                                                  : isSlot1
                                                    ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                        }`}
                                    >
                                        <div className="text-[10px] opacity-70">[{idx}]</div>
                                        <div className="font-bold">
                                            {isSlot1 ? (inserted22 && strategy === 'chaining' ? '15 → 22' : '15') : isSlot2 ? '22' : '—'}
                                        </div>
                                        {isSlot2 && <ArrowRight className="w-3 h-3 mx-auto mt-0.5" />}
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Strategy</span>
                            <span className="col-span-4">Mechanism</span>
                            <span className="col-span-4">Trade-off</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.strategy} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.strategy}
                                    </span>
                                    <span className="col-span-4 text-[#475569] dark:text-[#94A3B8]">{row.how}</span>
                                    <span className="col-span-4 text-[#047857] dark:text-[#2DD4BF]">{row.pros}</span>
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
                            &gt;_ DSA Module 8.4 Collision Resolution Trace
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
