import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Shapes,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '// 1. Full: every node has 0 or 2 children (never 1)',
    'bool isFull(Node* r) {',
    '    if (!r) return true;',
    '    if (!r->left && !r->right) return true;',
    '    if (r->left && r->right)',
    '        return isFull(r->left) && isFull(r->right);',
    '    return false; // 1 child breaks Full!',
    '}',
    '',
    '// 2. Complete: last level filled strictly Left -> Right',
    '// 3. Perfect: all internal=2 children & all leaves same level',
];

const QUICK_REF_ROWS = [
    {
        type: 'Full Binary Tree',
        rule: 'Every node has 0 or 2 children (never 1 child)',
    },
    {
        type: 'Complete Binary Tree',
        rule: 'All levels full except possibly last, which fills strictly Left-to-Right',
    },
    {
        type: 'Perfect Binary Tree',
        rule: 'All internal nodes have 2 children AND all leaves are at the exact same bottom level',
    },
];

// 7-slot level-order indices: 0 (root), 1, 2 (L1), 3, 4, 5, 6 (L2)
const COORDS = [
    { idx: 0, x: 240, y: 28, val: 1 },
    { idx: 1, x: 130, y: 88, val: 2 },
    { idx: 2, x: 350, y: 88, val: 3 },
    { idx: 3, x: 75, y: 155, val: 4 },
    { idx: 4, x: 185, y: 155, val: 5 },
    { idx: 5, x: 295, y: 155, val: 6 },
    { idx: 6, x: 405, y: 155, val: 7 },
];

export default function BinaryTreeTypesVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [present, setPresent] = useState([true, true, true, true, true, false, false]); // Full & Complete

    const [traceLogs, setTraceLogs] = useState([
        'Loaded [1, 2, 3, 4, 5] -> Full = YES, Complete = YES, Perfect = NO.',
        'Click any slot (4..7) to toggle nodes or trigger the Left-Gap Trap!',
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

    // Compute Full, Complete, Perfect live
    let isFull = true;
    for (let i = 0; i < 7; i++) {
        if (!present[i]) continue;
        const hasL = 2 * i + 1 < 7 && present[2 * i + 1];
        const hasR = 2 * i + 2 < 7 && present[2 * i + 2];
        if (hasL !== hasR) isFull = false;
    }

    let seenNull = false;
    let isComplete = true;
    for (let i = 0; i < 7; i++) {
        if (!present[i]) {
            seenNull = true;
        } else if (seenNull) {
            isComplete = false;
        }
    }

    const totalNodes = present.filter(Boolean).length;
    const isPerfect = totalNodes === 7 || totalNodes === 3 || totalNodes === 1;

    const applyPreset = (name, arr) => {
        setPresent(arr);
        appendTrace(`Preset "${name}" applied.`);
    };

    const toggleSlot = (idx) => {
        if (idx === 0) return;
        const next = [...present];
        next[idx] = !next[idx];
        // Ensure parent exists when enabling L2
        if (next[idx] && idx >= 3) {
            next[Math.floor((idx - 1) / 2)] = true;
        }
        // Disable children if parent disabled
        if (!next[idx] && idx < 3) {
            next[2 * idx + 1] = false;
            next[2 * idx + 2] = false;
        }
        setPresent(next);
        appendTrace(`Toggled slot #${idx + 1}.`);
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 9.4
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Shapes className="w-3.5 h-3.5" />
                        Full, Complete &amp; Perfect Binary Trees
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
                                &gt;_ binary_tree_types.cpp
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B1416] text-[#2DD4BF] border border-[#1E2E33]">
                                C++17
                            </span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-[#1E2E33] hover:bg-slate-700 text-slate-200 transition-colors"
                            >
                                {copied ? <Check className="w-3 h-3 text-[#2DD4BF]" /> : <Copy className="w-3 h-3" />}
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    <pre className="p-3 text-[11.5px] leading-5 font-mono overflow-x-auto text-slate-200 flex-1">
                        {CODE_LINES.map((line, i) => (
                            <div key={i} className="flex gap-3">
                                <span className="w-4 text-right select-none text-slate-600">{i + 1}</span>
                                <span className={line.includes('isFull') ? 'text-[#2DD4BF]' : ''}>{line || ' '}</span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        {/* Presets */}
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                            <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => applyPreset('Full (0 or 2 children)', [true, true, true, true, true, false, false])}
                                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    Full Preset
                                </button>
                                <button
                                    type="button"
                                    onClick={() => applyPreset('Complete (Left-to-Right)', [true, true, true, true, true, true, false])}
                                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    Complete Preset
                                </button>
                                <button
                                    type="button"
                                    onClick={() => applyPreset('Perfect (All 7)', [true, true, true, true, true, true, true])}
                                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    Perfect Preset
                                </button>
                                <button
                                    type="button"
                                    onClick={() =>
                                        applyPreset(
                                            'Left-Gap Trap (Breaks Complete!)',
                                            [true, true, true, false, true, false, false]
                                        )
                                    }
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-400/15 dark:text-amber-300"
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" /> Left-Gap Trap
                                </button>
                            </div>
                        </div>

                        {/* Live Status Badges */}
                        <div className="grid grid-cols-3 gap-2 mb-2 text-center text-xs font-mono">
                            <div
                                className={`rounded-lg py-1.5 border font-bold ${
                                    isFull
                                        ? 'border-emerald-400 bg-[#ECFDF5] text-[#047857] dark:bg-emerald-950/30 dark:text-emerald-300'
                                        : 'border-rose-300 bg-rose-50 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300'
                                }`}
                            >
                                Full: {isFull ? 'YES' : 'NO'}
                            </div>
                            <div
                                className={`rounded-lg py-1.5 border font-bold ${
                                    isComplete
                                        ? 'border-emerald-400 bg-[#ECFDF5] text-[#047857] dark:bg-emerald-950/30 dark:text-emerald-300'
                                        : 'border-rose-300 bg-rose-50 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300'
                                }`}
                            >
                                Complete: {isComplete ? 'YES' : 'NO'}
                            </div>
                            <div
                                className={`rounded-lg py-1.5 border font-bold ${
                                    isPerfect
                                        ? 'border-emerald-400 bg-[#ECFDF5] text-[#047857] dark:bg-emerald-950/30 dark:text-emerald-300'
                                        : 'border-slate-300 bg-slate-50 text-slate-600 dark:bg-[#0D181B] dark:text-slate-400'
                                }`}
                            >
                                Perfect: {isPerfect ? 'YES' : 'NO'}
                            </div>
                        </div>

                        {/* Clickable 7-Slot Tree */}
                        <svg viewBox="0 0 480 190" className="w-full h-44">
                            {COORDS.slice(1).map((c) => {
                                const p = COORDS[Math.floor((c.idx - 1) / 2)];
                                const active = present[c.idx] && present[p.idx];
                                return (
                                    <line
                                        key={`e-${c.idx}`}
                                        x1={p.x}
                                        y1={p.y}
                                        x2={c.x}
                                        y2={c.y}
                                        strokeWidth="2"
                                        strokeDasharray={active ? undefined : '4 4'}
                                        className={active ? 'stroke-slate-400 dark:stroke-slate-500' : 'stroke-slate-200 dark:stroke-slate-800'}
                                    />
                                );
                            })}
                            {COORDS.map((c) => {
                                const on = present[c.idx];
                                return (
                                    <g key={c.idx} className="cursor-pointer" onClick={() => toggleSlot(c.idx)}>
                                        <circle
                                            cx={c.x}
                                            cy={c.y}
                                            r="17"
                                            strokeWidth="2"
                                            strokeDasharray={on ? undefined : '4 3'}
                                            className={
                                                on
                                                    ? 'fill-[#ECFDF5] stroke-[#047857] dark:fill-[#134E4A] dark:stroke-[#2DD4BF]'
                                                    : 'fill-slate-50 stroke-slate-300 dark:fill-[#0D181B] dark:stroke-slate-700'
                                            }
                                        />
                                        <text
                                            x={c.x}
                                            y={c.y + 4}
                                            textAnchor="middle"
                                            className={`text-xs font-mono font-bold ${
                                                on ? 'fill-[#0F172A] dark:fill-slate-100' : 'fill-slate-400 dark:fill-slate-600'
                                            }`}
                                        >
                                            {on ? c.val : '+'}
                                        </text>
                                    </g>
                                );
                            })}
                        </svg>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Shape</th>
                                    <th className="px-3 py-1.5 font-semibold">Strict Requirement</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.type}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.type}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.rule}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Bottom Real-Time Output Console */}
            <div className="mx-3 mb-3 rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-200 px-3 py-2">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#2DD4BF] mb-1">
                    <Terminal className="w-3.5 h-3.5" />
                    Real-Time Output
                </div>
                <div className="space-y-0.5 font-mono text-[11px] text-slate-300">
                    {traceLogs.map((log, i) => (
                        <div key={i} className="truncate">
                            <span className="text-slate-500 mr-1.5">&gt;</span>
                            {log}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
