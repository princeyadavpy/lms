import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    GitCommitHorizontal,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <climits>',
    '',
    '// Golden BST Rule: ALL nodes left < root < ALL nodes right!',
    'bool isValidBST(Node* root, long minV = LONG_MIN, long maxV = LONG_MAX) {',
    '    if (!root) return true;',
    '    if (root->data <= minV || root->data >= maxV) return false;',
    '    return isValidBST(root->left, minV, root->data)',
    '        && isValidBST(root->right, root->data, maxV);',
    '}',
];

const QUICK_REF_ROWS = [
    {
        rule: 'Global BST Invariant',
        detail: 'Every node in left subtree < root < every node in right subtree',
    },
    {
        rule: 'Range Interval [min, max]',
        detail: 'Going Left tightens max = parent; going Right tightens min = parent',
    },
    {
        rule: 'Local-Only Trap',
        detail: 'Checking only left < root < right misses deep violations (e.g., 25 under 15 inside left subtree of 20!)',
    },
];

export default function BstIntroVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [trapActive, setTrapActive] = useState(false);
    const [selectedVal, setSelectedVal] = useState(15);

    const [traceLogs, setTraceLogs] = useState([
        'Valid BST loaded: Root=20, Left=15 (range (-∞, 20)), Right=30 (range (20, +∞)).',
        'Click any node to inspect its [min, max] interval or trigger the Node 25 Trap!',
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

    const nodes = [
        { val: 20, x: 220, y: 28, min: '-∞', max: '+∞', valid: true },
        { val: 15, x: 120, y: 88, min: '-∞', max: '20', valid: true },
        { val: 30, x: 320, y: 88, min: '20', max: '+∞', valid: true },
        { val: 10, x: 70, y: 152, min: '-∞', max: '15', valid: true },
        {
            val: trapActive ? 25 : 18,
            x: 170,
            y: 152,
            min: '15',
            max: '20',
            valid: !trapActive,
        },
        { val: 25, x: 270, y: 152, min: '20', max: '30', valid: true },
        { val: 35, x: 370, y: 152, min: '30', max: '+∞', valid: true },
    ];

    const selectedNode = nodes.find((n) => n.val === selectedVal && !(trapActive && n.val === 25 && n.x === 270)) || nodes[1];

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 9.10
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <GitCommitHorizontal className="w-3.5 h-3.5" />
                        Binary Search Trees (Global [min, max] Invariant)
                    </span>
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ validate_bst.cpp</span>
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
                        {CODE_LINES.map((line, i) => (
                            <div key={i} className="flex gap-3">
                                <span className="w-4 text-right select-none text-slate-600">{i + 1}</span>
                                <span className={line.includes('minV') ? 'text-[#2DD4BF]' : ''}>{line || ' '}</span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <div className="text-xs font-mono">
                                Node <b>{selectedNode.val}</b> Range:{' '}
                                <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                    ({selectedNode.min}, {selectedNode.max})
                                </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !trapActive;
                                        setTrapActive(next);
                                        setSelectedVal(next ? 25 : 18);
                                        appendTrace(
                                            next
                                                ? 'TRAP: Placed 25 as right child of 15! 25 > 15 (local OK), BUT 25 is in left subtree of 20 (violates (15, 20)!)!'
                                                : 'Restored valid Node 18 inside (15, 20).'
                                        );
                                    }}
                                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                                        trapActive
                                            ? 'bg-rose-600 text-white'
                                            : 'bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-400/15 dark:text-amber-300'
                                    }`}
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    {trapActive ? 'Fix Node 25 -> 18' : 'Node 25 Global Trap'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setTrapActive(false);
                                        setSelectedVal(15);
                                        appendTrace('Reset valid BST.');
                                    }}
                                    className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                </button>
                            </div>
                        </div>

                        {trapActive && (
                            <div className="mb-2 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-400/15 p-2 text-xs text-rose-800 dark:text-rose-300">
                                <b>Global BST Violation!</b> <code className="font-mono">25 &gt; 15</code> passes a naive local check,
                                but <code className="font-mono">25</code> is NOT inside <code className="font-mono">(15, 20)</code>!
                            </div>
                        )}

                        <svg viewBox="0 0 440 180" className="w-full h-44">
                            <line x1="220" y1="28" x2="120" y2="88" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                            <line x1="220" y1="28" x2="320" y2="88" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                            <line x1="120" y1="88" x2="70" y2="152" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                            <line x1="120" y1="88" x2="170" y2="152" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                            <line x1="320" y1="88" x2="270" y2="152" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                            <line x1="320" y1="88" x2="370" y2="152" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />

                            {nodes.map((n, idx) => {
                                const isSel = selectedNode === n;
                                return (
                                    <g
                                        key={idx}
                                        className="cursor-pointer"
                                        onClick={() => {
                                            setSelectedVal(n.val);
                                            appendTrace(
                                                `Node ${n.val}: allowed interval (${n.min}, ${n.max}) -> ${
                                                    n.valid ? 'VALID' : 'INVALID!'
                                                }`
                                            );
                                        }}
                                    >
                                        <circle
                                            cx={n.x}
                                            cy={n.y}
                                            r="17"
                                            className={
                                                !n.valid
                                                    ? 'fill-rose-100 stroke-rose-500 dark:fill-rose-950/60 dark:stroke-rose-400'
                                                    : isSel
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
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">BST Rule</th>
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
