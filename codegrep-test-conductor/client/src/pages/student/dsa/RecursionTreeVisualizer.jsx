import React, { useState } from 'react';
import {
    Check,
    Copy,
    GitFork,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int f(int n) {',
    '    if (n <= 1) return n;',
    '    return f(n - 1) + f(n - 2); // 2 branches per call!',
    '}',
];

const TREE_3 = [
    { id: 'r', label: 'f(3)', x: 200, y: 26, dup: false, parent: null },
    { id: 'l', label: 'f(2)', x: 110, y: 86, dup: false, parent: 'r' },
    { id: 'ri', label: 'f(1)', x: 290, y: 86, dup: true, parent: 'r' },
    { id: 'll', label: 'f(1)', x: 65, y: 146, dup: true, parent: 'l' },
    { id: 'lr', label: 'f(0)', x: 155, y: 146, dup: false, parent: 'l' },
];

const DFS_ORDER = ['r', 'l', 'll', 'lr', 'ri'];

const QUICK_REF_ROWS = [
    {
        metric: 'Tree Height (Depth)',
        meaning: 'Longest root-to-leaf path = O(N) Call Stack space',
    },
    {
        metric: 'Total Tree Nodes',
        meaning: 'Total function calls executed = O(2^N) time',
    },
    {
        metric: 'Duplicate Subtrees',
        meaning: 'Repeated calls (f(1) twice) — solved later by Memoization!',
    },
];

export default function RecursionTreeVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [dfsStep, setDfsStep] = useState(0);

    const [traceLogs, setTraceLogs] = useState([
        'Recursion Tree for f(3): 5 total calls, Height = 3.',
        'Click Step DFS Preorder ▶ to trace left branch -> parent -> right branch!',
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

    const activeId = DFS_ORDER[dfsStep];
    const activeNode = TREE_3.find((n) => n.id === activeId);

    const handleStep = () => {
        const next = dfsStep >= DFS_ORDER.length - 1 ? 0 : dfsStep + 1;
        setDfsStep(next);
        const node = TREE_3.find((n) => n.id === DFS_ORDER[next]);
        appendTrace(
            `DFS Step ${next + 1}/${DFS_ORDER.length}: Visiting ${node.label}${node.dup ? ' (Duplicate repeated call!)' : ''}.`
        );
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 5.4
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <GitFork className="w-3.5 h-3.5" />
                        Recursion Tree (Total Calls vs. Tree Depth)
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
                                &gt;_ recursion_tree.cpp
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
                            const isActive = lineNum === (activeNode.label === 'f(1)' || activeNode.label === 'f(0)' ? 5 : 6);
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
                        <span>Height: O(N) = 3</span>
                        <span className="text-[#2DD4BF]">Calls: 5 (O(2^N))</span>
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
                                    Step DFS Preorder ▶
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setDfsStep(0);
                                        appendTrace('Reset DFS traversal to root f(3).');
                                    }}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Reset
                                </button>
                            </div>
                            <span className="font-mono text-xs text-amber-600 dark:text-amber-300">
                                Amber = Duplicate Subtree f(1)
                            </span>
                        </div>

                        {/* SVG Tree */}
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2">
                            <svg viewBox="0 0 400 175" className="w-full h-44">
                                {TREE_3.filter((n) => n.parent).map((n) => {
                                    const p = TREE_3.find((x) => x.id === n.parent);
                                    return (
                                        <line
                                            key={`e-${n.id}`}
                                            x1={p.x}
                                            y1={p.y + 16}
                                            x2={n.x}
                                            y2={n.y - 16}
                                            stroke="#64748B"
                                            strokeWidth="1.8"
                                        />
                                    );
                                })}
                                {TREE_3.map((n) => {
                                    const isCurr = n.id === activeId;
                                    const visited = DFS_ORDER.indexOf(n.id) <= dfsStep;
                                    return (
                                        <g key={n.id}>
                                            <rect
                                                x={n.x - 28}
                                                y={n.y - 16}
                                                width="56"
                                                height="32"
                                                rx="10"
                                                fill={
                                                    isCurr
                                                        ? '#2DD4BF'
                                                        : n.dup
                                                          ? 'rgba(245, 158, 11, 0.25)'
                                                          : visited
                                                            ? 'rgba(16, 185, 129, 0.18)'
                                                            : '#111E22'
                                                }
                                                stroke={isCurr ? '#0F766E' : n.dup ? '#F59E0B' : '#334155'}
                                                strokeWidth="2"
                                            />
                                            <text
                                                x={n.x}
                                                y={n.y + 4}
                                                textAnchor="middle"
                                                className="font-mono text-xs font-bold"
                                                fill={isCurr ? '#091315' : '#F8FAFC'}
                                            >
                                                {n.label}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Tree Metric</span>
                            <span className="col-span-8">Complexity Meaning</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.metric} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.metric}
                                    </span>
                                    <span className="col-span-8 text-[#475569] dark:text-[#94A3B8]">{row.meaning}</span>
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
                            &gt;_ DSA Module 5.4 Recursion Tree Trace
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
