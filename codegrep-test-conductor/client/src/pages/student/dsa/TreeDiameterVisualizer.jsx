import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Maximize2,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    'int bestDiam = 0;',
    '',
    'int dfsHeight(Node* root) {',
    '    if (!root) return 0;',
    '    int lh = dfsHeight(root->left);',
    '    int rh = dfsHeight(root->right);',
    '    bestDiam = max(bestDiam, lh + rh); // Path bending at root!',
    '    return 1 + max(lh, rh);',
    '}',
    '// O(N) single DFS — longest path may SKIP the Root!',
];

const QUICK_REF_ROWS = [
    { item: 'Diameter', detail: 'Longest path (in edges) between ANY two nodes in the tree' },
    { item: 'At Each Node', detail: 'Candidate path bending at node = leftHeight + rightHeight' },
    { item: 'Root-Skip Trap', detail: 'A tall subtree can hold the longest path without passing through Root!' },
];

export default function TreeDiameterVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [skipRootMode, setSkipRootMode] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Balanced Tree Diameter = 4 edges (passes through Root 10).',
        'Click "Skips-Root Trap" to see a diameter of 5 edges completely inside the Left Subtree!',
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

    const nodes = skipRootMode
        ? [
              { val: 10, x: 240, y: 24, lh: 4, rh: 1, diam: 5, winner: false },
              { val: 20, x: 130, y: 74, lh: 3, rh: 2, diam: 5, winner: true },
              { val: 30, x: 350, y: 74, lh: 0, rh: 0, diam: 0, winner: false },
              { val: 40, x: 75, y: 124, lh: 2, rh: 0, diam: 2, winner: false },
              { val: 50, x: 185, y: 124, lh: 0, rh: 1, diam: 1, winner: false },
              { val: 60, x: 55, y: 170, lh: 0, rh: 0, diam: 0, winner: false },
              { val: 70, x: 205, y: 170, lh: 0, rh: 0, diam: 0, winner: false },
          ]
        : [
              { val: 10, x: 220, y: 28, lh: 2, rh: 2, diam: 4, winner: true },
              { val: 20, x: 120, y: 82, lh: 1, rh: 1, diam: 2, winner: false },
              { val: 30, x: 320, y: 82, lh: 1, rh: 1, diam: 2, winner: false },
              { val: 40, x: 70, y: 140, lh: 0, rh: 0, diam: 0, winner: false },
              { val: 50, x: 170, y: 140, lh: 0, rh: 0, diam: 0, winner: false },
              { val: 60, x: 270, y: 140, lh: 0, rh: 0, diam: 0, winner: false },
              { val: 70, x: 370, y: 140, lh: 0, rh: 0, diam: 0, winner: false },
          ];

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 9.14
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Maximize2 className="w-3.5 h-3.5" />
                        Diameter of a Binary Tree (lh + rh in O(N))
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ diameter.cpp</span>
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
                                <span className={line.includes('bestDiam') ? 'text-[#2DD4BF]' : ''}>{line || ' '}</span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <div className="text-xs font-mono">
                                Best Diameter:{' '}
                                <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                    {skipRootMode ? '5 edges (bends at Node 20 — SKIPS Root 10!)' : '4 edges (bends at Root 10)'}
                                </span>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    const next = !skipRootMode;
                                    setSkipRootMode(next);
                                    appendTrace(
                                        next
                                            ? 'TRAP: Tall Left Subtree! Longest path bends at Node 20 (lh+rh=5) and NEVER touches Root 10!'
                                            : 'Switched back to symmetric tree (diameter bends at Root 10).'
                                    );
                                }}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                                    skipRootMode
                                        ? 'bg-amber-500 text-white'
                                        : 'bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-400/15 dark:text-amber-300'
                                }`}
                            >
                                <AlertTriangle className="w-3.5 h-3.5" />
                                {skipRootMode ? 'Show Symmetric Tree' : 'Skips-Root Trap'}
                            </button>
                        </div>

                        <svg viewBox="0 0 440 190" className="w-full h-44">
                            {skipRootMode ? (
                                <>
                                    <line x1="240" y1="24" x2="130" y2="74" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                                    <line x1="240" y1="24" x2="350" y2="74" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                                    <line x1="130" y1="74" x2="75" y2="124" stroke="#10B981" strokeWidth="3" />
                                    <line x1="130" y1="74" x2="185" y2="124" stroke="#10B981" strokeWidth="3" />
                                    <line x1="75" y1="124" x2="55" y2="170" stroke="#10B981" strokeWidth="3" />
                                    <line x1="185" y1="124" x2="205" y2="170" stroke="#10B981" strokeWidth="3" />
                                </>
                            ) : (
                                <>
                                    <line x1="220" y1="28" x2="120" y2="82" stroke="#10B981" strokeWidth="3" />
                                    <line x1="220" y1="28" x2="320" y2="82" stroke="#10B981" strokeWidth="3" />
                                    <line x1="120" y1="82" x2="70" y2="140" stroke="#10B981" strokeWidth="3" />
                                    <line x1="120" y1="82" x2="170" y2="140" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                                    <line x1="320" y1="82" x2="270" y2="140" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                                    <line x1="320" y1="82" x2="370" y2="140" stroke="#10B981" strokeWidth="3" />
                                </>
                            )}

                            {nodes.map((n) => (
                                <g key={n.val}>
                                    <circle
                                        cx={n.x}
                                        cy={n.y}
                                        r="16"
                                        className={
                                            n.winner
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
                                        x={n.x + 21}
                                        y={n.y + 3}
                                        className="text-[9px] font-mono fill-[#475569] dark:fill-[#94A3B8]"
                                    >
                                        {n.lh}+{n.rh}={n.diam}
                                    </text>
                                </g>
                            ))}
                        </svg>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Concept</th>
                                    <th className="px-3 py-1.5 font-semibold">Diameter Key Idea</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.item}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.item}</td>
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
