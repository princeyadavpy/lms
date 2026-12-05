import React, { useState } from 'react';
import {
    Check,
    Copy,
    Scale,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '// Balance Factor: BF = height(Left) - height(Right)',
    '// Height-Balanced iff |BF| <= 1 for EVERY node!',
    'int checkBalance(Node* root) {',
    '    if (!root) return 0;',
    '    int lh = checkBalance(root->left);',
    '    int rh = checkBalance(root->right);',
    '    if (lh == -1 || rh == -1 || abs(lh - rh) > 1)',
    '        return -1; // Unbalanced -> degrades to O(N)!',
    '    return 1 + max(lh, rh);',
    '}',
];

const QUICK_REF_ROWS = [
    { item: 'Balance Factor', detail: 'BF = height(Left) - height(Right). Valid iff BF ∈ {-1, 0, +1}.' },
    { item: 'Skewed BST', detail: 'Sorted insert [10,20,30,40,50] creates BF = -4 -> O(N) linked-list search!' },
    { item: 'Balanced BST (AVL)', detail: 'Keeps height H = O(log N) -> guaranteed O(log N) search/insert/delete.' },
];

export default function BalancedBinaryTreesVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [mode, setMode] = useState('balanced'); // 'balanced' | 'skewed'

    const [traceLogs, setTraceLogs] = useState([
        'Comparing [10, 20, 30, 40, 50] in Balanced (|BF| <= 1, O(log N)) vs. Skewed (BF = -4, O(N))!',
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

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 9.15
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Scale className="w-3.5 h-3.5" />
                        Balanced Binary Trees (Balance Factor |BF| ≤ 1)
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ balanced_tree.cpp</span>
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
                                <span className={line.includes('abs(lh - rh)') ? 'text-[#2DD4BF]' : ''}>{line || ' '}</span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setMode('balanced');
                                        appendTrace('Balanced Tree: max |BF| = 1, Height = 2 -> O(log N) search!');
                                    }}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                                        mode === 'balanced'
                                            ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                            : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    Balanced (|BF| ≤ 1)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setMode('skewed');
                                        appendTrace('Skewed Tree (10->20->30->40->50): BF=-4 at Root -> degrades to O(N)!');
                                    }}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                                        mode === 'skewed'
                                            ? 'bg-rose-600 text-white'
                                            : 'bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-400/15 dark:text-amber-300'
                                    }`}
                                >
                                    Skewed Sorted Insert (O(N))
                                </button>
                            </div>

                            <span
                                className={`px-2 py-1 rounded text-xs font-mono font-bold ${
                                    mode === 'balanced'
                                        ? 'bg-[#ECFDF5] text-[#047857] dark:bg-emerald-950/30 dark:text-emerald-300'
                                        : 'bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300'
                                }`}
                            >
                                {mode === 'balanced' ? 'Search: O(log N)' : 'Search: O(N) Degraded!'}
                            </span>
                        </div>

                        {mode === 'balanced' ? (
                            <svg viewBox="0 0 440 175" className="w-full h-40">
                                <line x1="220" y1="28" x2="120" y2="82" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                                <line x1="220" y1="28" x2="320" y2="82" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                                <line x1="120" y1="82" x2="70" y2="140" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                                <line x1="320" y1="82" x2="370" y2="140" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                                {[
                                    { val: 30, x: 220, y: 28, bf: '0' },
                                    { val: 20, x: 120, y: 82, bf: '+1' },
                                    { val: 40, x: 320, y: 82, bf: '-1' },
                                    { val: 10, x: 70, y: 140, bf: '0' },
                                    { val: 50, x: 370, y: 140, bf: '0' },
                                ].map((n) => (
                                    <g key={n.val}>
                                        <circle cx={n.x} cy={n.y} r="16" className="fill-[#ECFDF5] stroke-[#047857] dark:fill-[#134E4A] dark:stroke-[#2DD4BF]" strokeWidth="2.5" />
                                        <text x={n.x} y={n.y + 4} textAnchor="middle" className="text-xs font-mono font-bold fill-[#0F172A] dark:fill-slate-100">
                                            {n.val}
                                        </text>
                                        <text x={n.x + 21} y={n.y + 3} className="text-[9px] font-mono fill-emerald-600 dark:fill-[#2DD4BF]">
                                            BF:{n.bf}
                                        </text>
                                    </g>
                                ))}
                            </svg>
                        ) : (
                            <svg viewBox="0 0 440 195" className="w-full h-44">
                                <line x1="80" y1="22" x2="155" y2="58" stroke="#EF4444" strokeWidth="2" />
                                <line x1="155" y1="58" x2="230" y2="94" stroke="#EF4444" strokeWidth="2" />
                                <line x1="230" y1="94" x2="305" y2="130" stroke="#EF4444" strokeWidth="2" />
                                <line x1="305" y1="130" x2="380" y2="166" stroke="#EF4444" strokeWidth="2" />
                                {[
                                    { val: 10, x: 80, y: 22, bf: '-4' },
                                    { val: 20, x: 155, y: 58, bf: '-3' },
                                    { val: 30, x: 230, y: 94, bf: '-2' },
                                    { val: 40, x: 305, y: 130, bf: '-1' },
                                    { val: 50, x: 380, y: 166, bf: '0' },
                                ].map((n) => (
                                    <g key={n.val}>
                                        <circle
                                            cx={n.x}
                                            cy={n.y}
                                            r="15"
                                            className={
                                                Math.abs(Number(n.bf)) > 1
                                                    ? 'fill-rose-100 stroke-rose-500 dark:fill-rose-950/60 dark:stroke-rose-400'
                                                    : 'fill-white stroke-slate-300 dark:fill-[#0D181B] dark:stroke-[#1E2E33]'
                                            }
                                            strokeWidth="2"
                                        />
                                        <text x={n.x} y={n.y + 4} textAnchor="middle" className="text-xs font-mono font-bold fill-[#0F172A] dark:fill-slate-100">
                                            {n.val}
                                        </text>
                                        <text x={n.x + 20} y={n.y + 3} className="text-[9px] font-mono fill-rose-600 dark:fill-rose-300">
                                            BF:{n.bf}
                                        </text>
                                    </g>
                                ))}
                            </svg>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Concept</th>
                                    <th className="px-3 py-1.5 font-semibold">Balanced vs. Skewed</th>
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
