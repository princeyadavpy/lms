import React, { useState } from 'react';
import {
    Check,
    Copy,
    GitMerge,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    btLca: [
        'Node* lcaBT(Node* root, int p, int q) {',
        '    if (!root || root->data == p || root->data == q) return root;',
        '    Node* L = lcaBT(root->left, p, q);',
        '    Node* R = lcaBT(root->right, p, q);',
        '    if (L && R) return root; // Both sides found -> LCA!',
        '    return L ? L : R;',
        '}',
    ],
    bstLca: [
        'Node* lcaBST(Node* root, int p, int q) {',
        '    while (root) {',
        '        if (p < root->data && q < root->data) root = root->left;',
        '        else if (p > root->data && q > root->data) root = root->right;',
        '        else return root; // First split point IS the LCA!',
        '    }',
        '    return nullptr;',
        '}',
    ],
};

const QUICK_REF_ROWS = [
    { algo: 'Binary Tree LCA', detail: 'O(N) time — bubbles up non-null from left/right; L && R marks LCA.' },
    { algo: 'BST LCA Shortcut', detail: 'O(H) time, O(1) iterative space — stop at first split point (p <= root <= q).' },
];

const BST_NODES = [
    { val: 40, x: 220, y: 28, parent: null },
    { val: 20, x: 120, y: 82, parent: 40 },
    { val: 60, x: 320, y: 82, parent: 40 },
    { val: 10, x: 70, y: 140, parent: 20 },
    { val: 30, x: 170, y: 140, parent: 20 },
    { val: 50, x: 270, y: 140, parent: 60 },
    { val: 70, x: 370, y: 140, parent: 60 },
];

function getAncestors(val) {
    const map = Object.fromEntries(BST_NODES.map((n) => [n.val, n]));
    const set = new Set();
    let cur = val;
    while (cur !== null && map[cur]) {
        set.add(cur);
        cur = map[cur].parent;
    }
    return set;
}

export default function LowestCommonAncestorVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('btLca');
    const [copied, setCopied] = useState(false);
    const [pVal, setPVal] = useState(10);
    const [qVal, setQVal] = useState(30);

    const [traceLogs, setTraceLogs] = useState([
        'Selected pair (p=10, q=30) -> LCA is 20!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
        if (onLog) onLog(msg);
    };

    const codeLines = TAB_CODES[activeTab];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const ancP = getAncestors(pVal);
    const ancQ = getAncestors(qVal);
    const common = BST_NODES.filter((n) => ancP.has(n.val) && ancQ.has(n.val));
    const lcaNode = common[common.length - 1]?.val ?? 40;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill Bar (2 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 9.13
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('btLca');
                            appendTrace('Switched to General Binary Tree LCA (Recursive L && R Bubble-Up).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'btLca'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <GitMerge className="w-3.5 h-3.5" />
                        1. Binary Tree LCA (Recursive Left/Right Bubble-Up)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('bstLca');
                            appendTrace('Switched to BST LCA (Split-Point Shortcut in O(H)).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'bstLca'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <GitMerge className="w-3.5 h-3.5" />
                        2. BST LCA (Split-Point Shortcut in O(H))
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ {activeTab === 'btLca' ? 'lca_binary_tree.cpp' : 'lca_bst.cpp'}
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B1416] text-[#2DD4BF] border border-[#1E2E33]">
                                C++17
                            </span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-[#1E2E33] hover:bg-slate-700 text-slate-200"
                            >
                                {copied ? <Check className="w-3 h-3 text-[#2DD4BF]" /> : <Copy className="w-3 h-3" />}
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    <pre className="p-3 text-[11.5px] leading-5 font-mono overflow-x-auto text-slate-200 flex-1">
                        {codeLines.map((line, i) => (
                            <div key={i} className="flex gap-3">
                                <span className="w-4 text-right select-none text-slate-600">{i + 1}</span>
                                <span className={line.includes('L && R') || line.includes('split') ? 'text-[#2DD4BF]' : ''}>
                                    {line || ' '}
                                </span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs">
                            <div className="flex items-center gap-2 font-mono">
                                <label className="flex items-center gap-1">
                                    p:
                                    <select
                                        value={pVal}
                                        onChange={(e) => {
                                            const v = Number(e.target.value);
                                            setPVal(v);
                                            appendTrace(`Updated p=${v}, q=${qVal}.`);
                                        }}
                                        className="px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    >
                                        {BST_NODES.map((n) => (
                                            <option key={n.val} value={n.val}>
                                                {n.val}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                                <label className="flex items-center gap-1">
                                    q:
                                    <select
                                        value={qVal}
                                        onChange={(e) => {
                                            const v = Number(e.target.value);
                                            setQVal(v);
                                            appendTrace(`Updated p=${pVal}, q=${v}.`);
                                        }}
                                        className="px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    >
                                        {BST_NODES.map((n) => (
                                            <option key={n.val} value={n.val}>
                                                {n.val}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                            </div>

                            <span className="px-2.5 py-1 rounded-lg bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] font-mono font-bold">
                                LCA({pVal}, {qVal}) = {lcaNode}
                            </span>
                        </div>

                        <svg viewBox="0 0 440 175" className="w-full h-40">
                            <line x1="220" y1="28" x2="120" y2="82" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                            <line x1="220" y1="28" x2="320" y2="82" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                            <line x1="120" y1="82" x2="70" y2="140" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                            <line x1="120" y1="82" x2="170" y2="140" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                            <line x1="320" y1="82" x2="270" y2="140" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                            <line x1="320" y1="82" x2="370" y2="140" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />

                            {BST_NODES.map((n) => {
                                const isLca = n.val === lcaNode;
                                const isTarget = n.val === pVal || n.val === qVal;
                                return (
                                    <g key={n.val}>
                                        <circle
                                            cx={n.x}
                                            cy={n.y}
                                            r="17"
                                            className={
                                                isLca
                                                    ? 'fill-[#ECFDF5] stroke-[#047857] dark:fill-[#134E4A] dark:stroke-[#2DD4BF]'
                                                    : isTarget
                                                    ? 'fill-amber-100 stroke-amber-500 dark:fill-amber-950/60 dark:stroke-amber-400'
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
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Approach</th>
                                    <th className="px-3 py-1.5 font-semibold">Complexity &amp; Insight</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.algo}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.algo}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.detail}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Bottom Console */}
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
