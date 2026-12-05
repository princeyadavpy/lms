import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    GitBranch,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    '#include <string>',
    'using namespace std;',
    '',
    'bool backtrack(string& path, string target) {',
    '    if (path == target) return true;   // Solved!',
    '    if (path.size() == 2) return false; // Prune dead end!',
    '    for (char ch : {\'A\', \'B\'}) {',
    '        path.push_back(ch);            // 1. CHOOSE',
    '        if (backtrack(path, target)) return true;',
    '        path.pop_back();               // 3. UN-CHOOSE (Undo!)',
    '    }',
    '    return false;',
    '}',
];

const STEPS = [
    { path: 'A', status: 'explore', line: 9, msg: '1. CHOOSE "A": Exploring Door A...' },
    { path: 'A1', status: 'prune', line: 7, msg: 'Hit Dead End "A1" -> PRUNED! Returning to undo.' },
    { path: '', status: 'undo', line: 11, msg: '3. UN-CHOOSE: path.pop_back() -> Path clean ""!' },
    { path: 'B', status: 'explore', line: 9, msg: '1. CHOOSE "B": Exploring Door B...' },
    { path: 'B2', status: 'solved', line: 6, msg: 'FOUND Secret Code "B2"! Backtracking succeeded.' },
];

const QUICK_REF_ROWS = [
    {
        step: '1. Choose',
        action: 'path.push_back(choice)',
        purpose: 'Commit to one candidate branch',
    },
    {
        step: '2. Explore',
        action: 'backtrack(path)',
        purpose: 'Recurse deeper; prune immediately if invalid',
    },
    {
        step: '3. Un-Choose',
        action: 'path.pop_back()',
        purpose: 'Undo state so sibling branches start clean!',
    },
];

export default function BacktrackingIntroVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [stepIdx, setStepIdx] = useState(0);
    const [forgotUndoTrap, setForgotUndoTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Goal: Find Secret Code "B2" using Choose -> Explore -> Un-Choose!',
        'Click Step Backtrack ▶ to watch Door A prune, undo, and find "B2".',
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

    const current = STEPS[stepIdx];

    const handleStep = () => {
        setForgotUndoTrap(false);
        const next = stepIdx >= STEPS.length - 1 ? 0 : stepIdx + 1;
        setStepIdx(next);
        appendTrace(STEPS[next].msg);
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 5.8
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <GitBranch className="w-3.5 h-3.5" />
                        Introduction to Backtracking (Choose → Explore → Un-Choose)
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
                                &gt;_ backtrack_intro.cpp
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
                            const isError = forgotUndoTrap && lineNum === 11;
                            const isActive = !forgotUndoTrap && current.line === lineNum;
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
                        <span>Target: &quot;B2&quot;</span>
                        <span className="text-[#2DD4BF]">Path: &quot;{forgotUndoTrap ? 'A1B2' : current.path}&quot;</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handleStep}
                                    className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <SkipForward className="w-3.5 h-3.5" />
                                    {stepIdx >= STEPS.length - 1 ? 'Restart' : 'Step Backtrack ▶'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setStepIdx(0);
                                        setForgotUndoTrap(false);
                                    }}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    const next = !forgotUndoTrap;
                                    setForgotUndoTrap(next);
                                    appendTrace(
                                        next
                                            ? 'TRAP: Forgot pop_back()! Door B received polluted path "A1B2" instead of "B2"!'
                                            : 'Restored pop_back() undo.'
                                    );
                                }}
                                className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                    forgotUndoTrap
                                        ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                <AlertTriangle className="w-3.5 h-3.5" />
                                Forgot Undo Trap
                            </button>
                        </div>

                        {/* 3 Doors Decision View */}
                        <div className="grid grid-cols-3 gap-2.5">
                            {[
                                { door: 'Door A -> A1', state: stepIdx <= 1 ? 'active' : 'pruned', note: 'Dead End (Pruned)' },
                                { door: 'Door B -> B2', state: stepIdx >= 3 ? 'solved' : 'idle', note: 'Secret Code "B2"!' },
                                { door: 'Door C -> C1', state: 'skipped', note: 'Never Needed!' },
                            ].map((d) => (
                                <div
                                    key={d.door}
                                    className={`rounded-xl border p-3 font-mono text-xs text-center ${
                                        d.state === 'solved'
                                            ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF] font-bold'
                                            : d.state === 'pruned' || (d.state === 'active' && current.status === 'prune')
                                              ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-400/30 dark:bg-rose-400/15 dark:text-rose-300'
                                              : d.state === 'active'
                                                ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                : 'border-[#E2E8F0] bg-slate-50 text-[#475569] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#94A3B8]'
                                    }`}
                                >
                                    <div className="font-bold">{d.door}</div>
                                    <div className="text-[10px] mt-1">{d.note}</div>
                                </div>
                            ))}
                        </div>

                        {forgotUndoTrap && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">
                                    Forgetting to Undo / Reset State Pollutes Sibling Branches!
                                </span>{' '}
                                Without <span className="font-mono">path.pop_back()</span>, Door B inherits leftover{' '}
                                <span className="font-mono">&quot;A1&quot;</span> from Door A!
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Step</span>
                            <span className="col-span-4">Code</span>
                            <span className="col-span-5">Purpose</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.step} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.step}
                                    </span>
                                    <span className="col-span-4 font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        {row.action}
                                    </span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">{row.purpose}</span>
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
                            &gt;_ DSA Module 5.8 Backtracking Mantra Trace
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
