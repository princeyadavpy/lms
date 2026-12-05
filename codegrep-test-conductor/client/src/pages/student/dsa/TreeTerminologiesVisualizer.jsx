import React, { useState } from 'react';
import {
    Check,
    Copy,
    Network,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    'struct Node {',
    '    int data;',
    '    Node *left, *right;',
    '};',
    '',
    '// Leaf check:',
    'bool isLeaf(Node* n) {',
    '    return n != nullptr && n->left == nullptr && n->right == nullptr;',
    '}',
    '',
    '// Height of node = longest edges down to a Leaf',
    '// Depth of node  = edges down from Root (Root depth = 0)',
];

const NODES = [
    { id: 10, x: 240, y: 28, parent: null, children: [20, 30], level: 0 },
    { id: 20, x: 130, y: 88, parent: 10, children: [40, 50], level: 1 },
    { id: 30, x: 350, y: 88, parent: 10, children: [60, 70], level: 1 },
    { id: 40, x: 65, y: 152, parent: 20, children: [80], level: 2 },
    { id: 50, x: 185, y: 152, parent: 20, children: [], level: 2 },
    { id: 60, x: 295, y: 152, parent: 30, children: [], level: 2 },
    { id: 70, x: 410, y: 152, parent: 30, children: [90], level: 2 },
    { id: 80, x: 65, y: 210, parent: 40, children: [], level: 3 },
    { id: 90, x: 410, y: 210, parent: 70, children: [], level: 3 },
];

const QUICK_REF_ROWS = [
    { term: 'Root / Leaf', def: 'Root has no parent (10); Leaves have 0 children (50, 60, 80, 90)' },
    { term: 'Parent / Child / Sibling', def: 'Same parent = Siblings (e.g., 20 & 30 share parent 10)' },
    { term: 'Ancestor / Descendant', def: 'Ancestors lie on path to Root; Subtree = node + all descendants' },
    { term: 'Degree / Level', def: 'Degree = number of children; Root starts at Level 0' },
];

export default function TreeTerminologiesVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [selectedId, setSelectedId] = useState(20);
    const [traceLogs, setTraceLogs] = useState([
        'Spotlighting Node 20: Parent=10, Children=[40, 50], Sibling=[30], Ancestors=[10].',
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

    const nodeMap = Object.fromEntries(NODES.map((n) => [n.id, n]));
    const sel = nodeMap[selectedId];

    // Ancestors
    const ancestors = [];
    let cur = sel.parent;
    while (cur !== null) {
        ancestors.push(cur);
        cur = nodeMap[cur].parent;
    }

    // Siblings
    const siblings = sel.parent !== null ? nodeMap[sel.parent].children.filter((c) => c !== sel.id) : [];

    // Descendants (subtree excluding self)
    const descendants = [];
    const stack = [...sel.children];
    while (stack.length) {
        const id = stack.pop();
        descendants.push(id);
        stack.push(...nodeMap[id].children);
    }

    const handleSelect = (id) => {
        setSelectedId(id);
        const n = nodeMap[id];
        appendTrace(
            `Node ${id}: Level=${n.level}, Degree=${n.children.length} (${n.children.length === 0 ? 'Leaf' : 'Internal'}), Parent=${
                n.parent ?? 'None (Root)'
            }.`
        );
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 9.2
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Network className="w-3.5 h-3.5" />
                        Tree Terminologies (Click Any Node to Spotlight Family)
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
                                &gt;_ tree_terms.cpp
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
                                <span className={line.includes('isLeaf') ? 'text-[#2DD4BF]' : ''}>{line || ' '}</span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        {/* Legend + Live Counters */}
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-[11px] font-mono">
                            <div className="flex flex-wrap items-center gap-1.5">
                                <span className="px-2 py-0.5 rounded bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] font-bold">
                                    Selected: {sel.id}
                                </span>
                                <span className="px-2 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300">
                                    Parent: {sel.parent ?? 'None'}
                                </span>
                                <span className="px-2 py-0.5 rounded bg-teal-100 text-teal-800 dark:bg-teal-900/40 dark:text-teal-300">
                                    Children: {sel.children.length ? sel.children.join(', ') : 'None'}
                                </span>
                                <span className="px-2 py-0.5 rounded bg-purple-100 text-purple-800 dark:bg-purple-900/40 dark:text-purple-300">
                                    Siblings: {siblings.length ? siblings.join(', ') : 'None'}
                                </span>
                            </div>
                            <div className="text-[#475569] dark:text-[#94A3B8]">
                                Degree: <b>{sel.children.length}</b> | Level: <b>{sel.level}</b> |{' '}
                                <b>{sel.children.length === 0 ? 'Leaf' : 'Internal'}</b>
                            </div>
                        </div>

                        {/* Interactive 9-Node Tree */}
                        <svg viewBox="0 0 480 235" className="w-full h-52">
                            {NODES.map((n) =>
                                n.children.map((cId) => {
                                    const child = nodeMap[cId];
                                    const isAncestorEdge =
                                        (ancestors.includes(n.id) || n.id === sel.id) &&
                                        (ancestors.includes(cId) || cId === sel.id);
                                    return (
                                        <line
                                            key={`${n.id}-${cId}`}
                                            x1={n.x}
                                            y1={n.y}
                                            x2={child.x}
                                            y2={child.y}
                                            strokeWidth={isAncestorEdge ? 3 : 2}
                                            className={
                                                isAncestorEdge
                                                    ? 'stroke-amber-400'
                                                    : 'stroke-slate-300 dark:stroke-slate-600'
                                            }
                                        />
                                    );
                                })
                            )}

                            {NODES.map((n) => {
                                const isSel = n.id === sel.id;
                                const isParent = n.id === sel.parent;
                                const isChild = sel.children.includes(n.id);
                                const isSibling = siblings.includes(n.id);
                                const isLeaf = n.children.length === 0;

                                let cls = 'fill-white stroke-slate-300 dark:fill-[#0D181B] dark:stroke-[#1E2E33]';
                                if (isSel) cls = 'fill-[#ECFDF5] stroke-[#047857] dark:fill-[#134E4A] dark:stroke-[#2DD4BF]';
                                else if (isParent) cls = 'fill-amber-100 stroke-amber-500 dark:fill-amber-950/60 dark:stroke-amber-400';
                                else if (isChild) cls = 'fill-teal-100 stroke-teal-500 dark:fill-teal-950/60 dark:stroke-teal-400';
                                else if (isSibling) cls = 'fill-purple-100 stroke-purple-500 dark:fill-purple-950/60 dark:stroke-purple-400';

                                return (
                                    <g key={n.id} className="cursor-pointer" onClick={() => handleSelect(n.id)}>
                                        <circle cx={n.x} cy={n.y} r="18" className={cls} strokeWidth="2.5" />
                                        <text
                                            x={n.x}
                                            y={n.y + 4}
                                            textAnchor="middle"
                                            className="text-xs font-mono font-bold fill-[#0F172A] dark:fill-slate-100"
                                        >
                                            {n.id}
                                        </text>
                                        {isLeaf && (
                                            <text
                                                x={n.x + 24}
                                                y={n.y + 4}
                                                className="text-[9px] font-mono fill-emerald-600 dark:fill-emerald-400"
                                            >
                                                Leaf
                                            </text>
                                        )}
                                    </g>
                                );
                            })}
                        </svg>

                        <div className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8]">
                            Ancestors: <b>{ancestors.length ? ancestors.join(' -> ') : 'None (Root)'}</b> | Subtree Descendants:{' '}
                            <b>{descendants.length ? descendants.join(', ') : 'None (Leaf)'}</b>
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Term</th>
                                    <th className="px-3 py-1.5 font-semibold">Definition</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.term}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.term}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.def}</td>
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
