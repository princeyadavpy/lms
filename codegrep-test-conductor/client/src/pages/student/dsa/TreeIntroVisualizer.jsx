import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    FolderTree,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    '#include <vector>',
    'using namespace std;',
    '',
    'struct TreeNode {',
    '    string name;',
    '    vector<TreeNode*> children; // Any number of children',
    '};',
    '',
    '// Property: N nodes -> ALWAYS exactly (N - 1) edges',
    '// Cycle check: Adding an edge between siblings = Graph, NOT Tree!',
];

const QUICK_REF_ROWS = [
    {
        rule: 'Root at Top',
        detail: 'Single top node with no parent (upside-down family/folder tree)',
    },
    {
        rule: 'N Nodes, N - 1 Edges',
        detail: '7 nodes connected by 6 edges — no extra shortcuts allowed',
    },
    {
        rule: 'Acyclic (Zero Cycles)',
        detail: 'Exactly ONE unique path from Root to any node. A cycle turns it into a Graph!',
    },
];

export default function TreeIntroVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [cycleTrap, setCycleTrap] = useState(false);
    const [selectedNode, setSelectedNode] = useState('Root (/app)');

    const [traceLogs, setTraceLogs] = useState([
        'Folder Hierarchy Tree loaded: N = 7 nodes, E = 6 edges (N - 1), Cycles = 0.',
        'Click any folder or test the Sibling Edge Cycle Trap!',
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

    const handleToggleTrap = () => {
        const next = !cycleTrap;
        setCycleTrap(next);
        if (next) {
            appendTrace(
                'TRAP: Added edge src <-> public! Now N=7 nodes, E=7 edges -> CYCLE detected! This is a Graph, NOT a Tree!'
            );
        } else {
            appendTrace('Removed sibling edge -> back to valid Tree (N=7, E=6, 0 cycles).');
        }
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 9.1
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <FolderTree className="w-3.5 h-3.5" />
                        Introduction to Trees (N Nodes, N - 1 Edges, Zero Cycles)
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
                                &gt;_ tree_intro.cpp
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
                                <span className={line.includes('N - 1') ? 'text-[#2DD4BF]' : ''}>{line || ' '}</span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                                <span className="px-2 py-1 rounded bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    Nodes (N): <b>7</b>
                                </span>
                                <span className="px-2 py-1 rounded bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    Edges (E): <b>{cycleTrap ? 7 : 6}</b>
                                </span>
                                <span
                                    className={`px-2 py-1 rounded font-bold ${
                                        cycleTrap
                                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300'
                                            : 'bg-[#ECFDF5] text-[#047857] dark:bg-emerald-950/40 dark:text-emerald-300'
                                    }`}
                                >
                                    {cycleTrap ? 'INVALID TREE (Cycle!)' : 'VALID TREE (E = N - 1)'}
                                </span>
                            </div>

                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={handleToggleTrap}
                                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                                        cycleTrap
                                            ? 'bg-rose-600 text-white'
                                            : 'bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-400/15 dark:text-amber-300'
                                    }`}
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    {cycleTrap ? 'Remove Cycle Edge' : 'Add Sibling Edge (Cycle Trap)'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setCycleTrap(false);
                                        setSelectedNode('Root (/app)');
                                        appendTrace('Reset to valid 7-node folder tree.');
                                    }}
                                    className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                </button>
                            </div>
                        </div>

                        {/* Interactive SVG Folder Tree */}
                        <svg viewBox="0 0 480 215" className="w-full h-48">
                            {/* Edges */}
                            <line x1="240" y1="32" x2="130" y2="95" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                            <line x1="240" y1="32" x2="350" y2="95" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                            <line x1="130" y1="95" x2="70" y2="170" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                            <line x1="130" y1="95" x2="185" y2="170" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                            <line x1="350" y1="95" x2="295" y2="170" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                            <line x1="350" y1="95" x2="410" y2="170" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />

                            {/* Sibling Cycle Edge */}
                            {cycleTrap && (
                                <line
                                    x1="130"
                                    y1="95"
                                    x2="350"
                                    y2="95"
                                    stroke="#EF4444"
                                    strokeWidth="3"
                                    strokeDasharray="6 4"
                                />
                            )}

                            {[
                                { id: 'Root (/app)', x: 240, y: 32, sub: 'Root' },
                                { id: 'src/', x: 130, y: 95, sub: 'Internal' },
                                { id: 'public/', x: 350, y: 95, sub: 'Internal' },
                                { id: 'App.jsx', x: 70, y: 170, sub: 'Leaf' },
                                { id: 'utils/', x: 185, y: 170, sub: 'Leaf' },
                                { id: 'index.html', x: 295, y: 170, sub: 'Leaf' },
                                { id: 'logo.svg', x: 410, y: 170, sub: 'Leaf' },
                            ].map((n) => {
                                const isSel = selectedNode === n.id;
                                const inCycle = cycleTrap && (n.id === 'Root (/app)' || n.id === 'src/' || n.id === 'public/');
                                return (
                                    <g
                                        key={n.id}
                                        className="cursor-pointer"
                                        onClick={() => {
                                            setSelectedNode(n.id);
                                            appendTrace(`Selected "${n.id}" (${n.sub}). Unique path from Root!`);
                                        }}
                                    >
                                        <rect
                                            x={n.x - 42}
                                            y={n.y - 16}
                                            width="84"
                                            height="32"
                                            rx="8"
                                            className={
                                                inCycle
                                                    ? 'fill-rose-100 stroke-rose-500 dark:fill-rose-950/60 dark:stroke-rose-400'
                                                    : isSel
                                                    ? 'fill-[#ECFDF5] stroke-[#047857] dark:fill-[#134E4A] dark:stroke-[#2DD4BF]'
                                                    : 'fill-white stroke-slate-300 dark:fill-[#0D181B] dark:stroke-[#1E2E33]'
                                            }
                                            strokeWidth="2"
                                        />
                                        <text
                                            x={n.x}
                                            y={n.y + 4}
                                            textAnchor="middle"
                                            className="text-[11px] font-mono font-bold fill-[#0F172A] dark:fill-slate-100"
                                        >
                                            {n.id}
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
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Tree Property</th>
                                    <th className="px-3 py-1.5 font-semibold">Why It Matters</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.rule}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.rule}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.detail}</td>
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
