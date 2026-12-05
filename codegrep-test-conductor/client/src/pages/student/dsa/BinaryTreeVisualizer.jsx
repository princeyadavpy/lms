import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    GitBranch,
    Plus,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'struct Node {',
    '    int data;',
    '    Node* left;   // Child 1 (at most 1 left)',
    '    Node* right;  // Child 2 (at most 1 right)',
    '    Node(int v) : data(v), left(nullptr), right(nullptr) {}',
    '};',
    '',
    '// Max nodes at Level L = 2^L',
    '// Max nodes in Height H = 2^(H + 1) - 1',
];

const QUICK_REF_ROWS = [
    { prop: 'Degree ≤ 2', detail: 'Every node has 0, 1, or 2 children (left & right only)' },
    { prop: 'Max at Level L', detail: '2^L nodes (Level 0: 1, Level 1: 2, Level 2: 4)' },
    { prop: 'Max in Height H', detail: '2^(H + 1) - 1 total nodes (H = 2 -> max 7 nodes)' },
];

const INITIAL_TREE = {
    1: { id: 1, val: 10, level: 0, x: 240, y: 30, left: 2, right: 3 },
    2: { id: 2, val: 20, level: 1, x: 130, y: 95, left: null, right: null },
    3: { id: 3, val: 30, level: 1, x: 350, y: 95, left: null, right: null },
};

export default function BinaryTreeVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [nodes, setNodes] = useState(INITIAL_TREE);
    const [selectedId, setSelectedId] = useState(2);
    const [nextVal, setNextVal] = useState(40);
    const [thirdChildTrap, setThirdChildTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Binary Tree initialized (Root=10, Left=20, Right=30).',
        'Select any node and click "+ Left" or "+ Right" (max 2 children!).',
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

    const handleAddChild = (side) => {
        setThirdChildTrap(false);
        const parent = nodes[selectedId];
        if (!parent) return;
        if (parent.level >= 2) {
            appendTrace('Max visual depth (Level 2) reached on this canvas. Select a Level 0 or 1 node!');
            return;
        }
        if (parent[side] !== null) {
            appendTrace(`Node ${parent.val} already has a ${side} child!`);
            return;
        }
        const newId = Object.keys(nodes).length + 1;
        const offset = parent.level === 0 ? 110 : 55;
        const childNode = {
            id: newId,
            val: nextVal,
            level: parent.level + 1,
            x: side === 'left' ? parent.x - offset : parent.x + offset,
            y: parent.y + 65,
            left: null,
            right: null,
        };
        setNodes((prev) => ({
            ...prev,
            [selectedId]: { ...prev[selectedId], [side]: newId },
            [newId]: childNode,
        }));
        setNextVal((v) => v + 10);
        appendTrace(`Added ${side} child ${nextVal} under Node ${parent.val} (Level ${childNode.level}).`);
    };

    const maxLevel = Math.max(...Object.values(nodes).map((n) => n.level));
    const maxNodesAtL = Math.pow(2, maxLevel);
    const maxNodesInH = Math.pow(2, maxLevel + 1) - 1;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 9.3
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <GitBranch className="w-3.5 h-3.5" />
                        Binary Trees (At Most 2 Children: left &amp; right)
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
                                &gt;_ binary_tree.cpp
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
                                <span className={line.includes('left') || line.includes('right') ? 'text-[#2DD4BF]' : ''}>
                                    {line || ' '}
                                </span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                                <span className="px-2 py-1 rounded bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    Selected: <b>{nodes[selectedId]?.val}</b>
                                </span>
                                <span className="px-2 py-1 rounded bg-teal-50 dark:bg-[#0D181B] text-[#134E4A] dark:text-[#2DD4BF] border border-teal-200 dark:border-[#1E2E33]">
                                    Max at Level {maxLevel}: <b>2^{maxLevel} = {maxNodesAtL}</b>
                                </span>
                                <span className="px-2 py-1 rounded bg-teal-50 dark:bg-[#0D181B] text-[#134E4A] dark:text-[#2DD4BF] border border-teal-200 dark:border-[#1E2E33]">
                                    Max (H={maxLevel}): <b>{maxNodesInH}</b>
                                </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => handleAddChild('left')}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <Plus className="w-3.5 h-3.5" /> Left
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleAddChild('right')}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <Plus className="w-3.5 h-3.5" /> Right
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setThirdChildTrap(true);
                                        appendTrace(
                                            'TRAP: A Binary Tree node only has `left` and `right` pointers! Adding a 3rd middle child makes it an N-ary Tree!'
                                        );
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-400/15 dark:text-amber-300"
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" /> 3rd Child Trap
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setNodes(INITIAL_TREE);
                                        setSelectedId(2);
                                        setNextVal(40);
                                        setThirdChildTrap(false);
                                        appendTrace('Reset Binary Tree.');
                                    }}
                                    className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                </button>
                            </div>
                        </div>

                        {thirdChildTrap && (
                            <div className="mb-2 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-400/15 p-2 text-xs text-rose-800 dark:text-rose-300">
                                <b>Binary Tree Rule Violated!</b> A node in a Binary Tree has at most <b>2</b> children (
                                <code className="font-mono">left</code> and <code className="font-mono">right</code>). A 3rd
                                middle child turns it into a General / N-ary Tree!
                            </div>
                        )}

                        <svg viewBox="0 0 480 195" className="w-full h-44">
                            {Object.values(nodes).map((n) => (
                                <React.Fragment key={`edges-${n.id}`}>
                                    {n.left && (
                                        <line
                                            x1={n.x}
                                            y1={n.y}
                                            x2={nodes[n.left].x}
                                            y2={nodes[n.left].y}
                                            className="stroke-slate-300 dark:stroke-slate-600"
                                            strokeWidth="2"
                                        />
                                    )}
                                    {n.right && (
                                        <line
                                            x1={n.x}
                                            y1={n.y}
                                            x2={nodes[n.right].x}
                                            y2={nodes[n.right].y}
                                            className="stroke-slate-300 dark:stroke-slate-600"
                                            strokeWidth="2"
                                        />
                                    )}
                                </React.Fragment>
                            ))}

                            {thirdChildTrap && (
                                <g>
                                    <line x1="240" y1="30" x2="240" y2="95" stroke="#EF4444" strokeWidth="2.5" strokeDasharray="5 3" />
                                    <circle cx="240" cy="95" r="16" className="fill-rose-100 stroke-rose-500 dark:fill-rose-950/60" strokeWidth="2" />
                                    <text x="240" y="99" textAnchor="middle" className="text-[11px] font-mono font-bold fill-rose-700 dark:fill-rose-300">
                                        3rd!
                                    </text>
                                </g>
                            )}

                            {Object.values(nodes).map((n) => {
                                const isSel = n.id === selectedId;
                                return (
                                    <g
                                        key={n.id}
                                        className="cursor-pointer"
                                        onClick={() => {
                                            setSelectedId(n.id);
                                            appendTrace(`Selected Node ${n.val} (Level ${n.level}).`);
                                        }}
                                    >
                                        <circle
                                            cx={n.x}
                                            cy={n.y}
                                            r="18"
                                            className={
                                                isSel
                                                    ? 'fill-[#ECFDF5] stroke-[#047857] dark:fill-[#134E4A] dark:stroke-[#2DD4BF]'
                                                    : 'fill-white stroke-slate-300 dark:fill-[#0D181B] dark:stroke-[#1E2E33]'
                                            }
                                            strokeWidth="2.5"
                                        />
                                        <text
                                            x={n.x}
                                            y={n.y + 4}
                                            textAnchor="middle"
                                            className="text-xs font-mono font-bold fill-[#0F172A] dark:fill-slate-100"
                                        >
                                            {n.val}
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
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Formula</th>
                                    <th className="px-3 py-1.5 font-semibold">Binary Tree Bound</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.prop}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.prop}</td>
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
