import React, { useState } from 'react';
import {
    ArrowUpDown,
    Check,
    Copy,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '// Height: edges down to deepest Leaf (Leaf height = 0)',
    'int height(Node* root) {',
    '    if (!root) return -1; // -1 for edge-count height!',
    '    int lh = height(root->left);',
    '    int rh = height(root->right);',
    '    return 1 + max(lh, rh);',
    '}',
    '',
    '// Depth: edges down from Root (Root depth = 0)',
];

const NODES = [
    { val: 10, x: 220, y: 28, depth: 0, height: 3, lh: 2, rh: 0 },
    { val: 20, x: 120, y: 82, depth: 1, height: 2, lh: 1, rh: 0 },
    { val: 30, x: 320, y: 82, depth: 1, height: 0, lh: -1, rh: -1 },
    { val: 40, x: 70, y: 136, depth: 2, height: 1, lh: 0, rh: -1 },
    { val: 50, x: 170, y: 136, depth: 2, height: 0, lh: -1, rh: -1 },
    { val: 60, x: 70, y: 186, depth: 3, height: 0, lh: -1, rh: -1 },
];

const QUICK_REF_ROWS = [
    { metric: 'Depth (Top-Down)', detail: 'Edges from Root down to node. Root has Depth = 0.' },
    { metric: 'Height (Bottom-Up)', detail: 'Edges down to deepest Leaf. Leaf has Height = 0, NULL = -1.' },
    { metric: 'Formula', detail: 'height(node) = 1 + max(leftHeight, rightHeight).' },
];

export default function TreeHeightDepthVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [selectedVal, setSelectedVal] = useState(20);
    const [traceLogs, setTraceLogs] = useState([
        'Click any node to see Depth (from Root) & Height (from deepest Leaf) simultaneously!',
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

    const sel = NODES.find((n) => n.val === selectedVal) || NODES[1];

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 9.12
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <ArrowUpDown className="w-3.5 h-3.5" />
                        Height &amp; Depth of Trees (Bottom-Up vs. Top-Down)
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ height_depth.cpp</span>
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
                                <span className={line.includes('max(lh, rh)') ? 'text-[#2DD4BF]' : ''}>{line || ' '}</span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2 text-xs font-mono">
                            <span className="px-2 py-1 rounded bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300 font-bold">
                                Node {sel.val} Depth (from Root): {sel.depth}
                            </span>
                            <span className="px-2 py-1 rounded bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] font-bold">
                                Height: 1 + max({sel.lh}, {sel.rh}) = {sel.height}
                            </span>
                        </div>

                        <svg viewBox="0 0 440 205" className="w-full h-48">
                            <line x1="220" y1="28" x2="120" y2="82" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                            <line x1="220" y1="28" x2="320" y2="82" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                            <line x1="120" y1="82" x2="70" y2="136" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                            <line x1="120" y1="82" x2="170" y2="136" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                            <line x1="70" y1="136" x2="70" y2="186" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />

                            {NODES.map((n) => {
                                const isSel = n.val === selectedVal;
                                return (
                                    <g
                                        key={n.val}
                                        className="cursor-pointer"
                                        onClick={() => {
                                            setSelectedVal(n.val);
                                            appendTrace(
                                                `Node ${n.val}: Depth=${n.depth} (from Root), Height=1+max(${n.lh}, ${n.rh})=${n.height}.`
                                            );
                                        }}
                                    >
                                        <circle
                                            cx={n.x}
                                            cy={n.y}
                                            r="16"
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
                                        <text
                                            x={n.x + 22}
                                            y={n.y - 2}
                                            className="text-[9px] font-mono fill-amber-600 dark:fill-amber-300"
                                        >
                                            D:{n.depth}
                                        </text>
                                        <text
                                            x={n.x + 22}
                                            y={n.y + 9}
                                            className="text-[9px] font-mono fill-emerald-600 dark:fill-[#2DD4BF]"
                                        >
                                            H:{n.height}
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
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Metric</th>
                                    <th className="px-3 py-1.5 font-semibold">Definition</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.metric}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.metric}</td>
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
