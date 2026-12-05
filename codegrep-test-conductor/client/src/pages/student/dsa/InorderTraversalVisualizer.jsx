import React, { useState } from 'react';
import {
    Check,
    Copy,
    ListOrdered,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    'void inorder(Node* root) {',
    '    if (root == nullptr) return;',
    '    inorder(root->left);        // 1. Go Left',
    '    cout << root->data << " ";  // 2. Print (Bottom Dot!)',
    '    inorder(root->right);       // 3. Go Right',
    '}',
    '',
    '// On a BST: Inorder ALWAYS outputs sorted ascending order!',
];

const TREE_NODES = [
    { id: 40, x: 220, y: 28, left: 20, right: 60 },
    { id: 20, x: 120, y: 88, left: 10, right: 30 },
    { id: 60, x: 320, y: 88, left: 50, right: 70 },
    { id: 10, x: 70, y: 152, left: null, right: null },
    { id: 30, x: 170, y: 152, left: null, right: null },
    { id: 50, x: 270, y: 152, left: null, right: null },
    { id: 70, x: 370, y: 152, left: null, right: null },
];

const INORDER_STEPS = [
    { active: 40, stack: ['inorder(40)'], out: [], msg: 'Enter 40 -> go Left to 20.' },
    { active: 20, stack: ['inorder(40)', 'inorder(20)'], out: [], msg: 'Enter 20 -> go Left to 10.' },
    { active: 10, stack: ['inorder(40)', 'inorder(20)', 'inorder(10)'], out: [10], msg: '10 has no left -> PRINT 10 (bottom dot)!' },
    { active: 20, stack: ['inorder(40)', 'inorder(20)'], out: [10, 20], msg: 'Back at 20 -> PRINT 20, then go Right to 30.' },
    { active: 30, stack: ['inorder(40)', 'inorder(20)', 'inorder(30)'], out: [10, 20, 30], msg: 'At 30 -> PRINT 30!' },
    { active: 40, stack: ['inorder(40)'], out: [10, 20, 30, 40], msg: 'Back at 40 -> PRINT 40, then go Right to 60.' },
    { active: 60, stack: ['inorder(40)', 'inorder(60)'], out: [10, 20, 30, 40], msg: 'Enter 60 -> go Left to 50.' },
    { active: 50, stack: ['inorder(40)', 'inorder(60)', 'inorder(50)'], out: [10, 20, 30, 40, 50], msg: 'At 50 -> PRINT 50!' },
    { active: 60, stack: ['inorder(40)', 'inorder(60)'], out: [10, 20, 30, 40, 50, 60], msg: 'Back at 60 -> PRINT 60, then go Right to 70.' },
    { active: 70, stack: ['inorder(40)', 'inorder(60)', 'inorder(70)'], out: [10, 20, 30, 40, 50, 60, 70], msg: 'At 70 -> PRINT 70! Sorted BST output complete!' },
];

const QUICK_REF_ROWS = [
    { item: 'Visit Order', detail: 'Left -> Root -> Right (bottom Euler tour dot)' },
    { item: 'BST Superpower', detail: 'Produces strictly sorted ascending output on any Binary Search Tree' },
    { item: 'Time & Space', detail: 'O(N) time, O(H) recursion stack space (H = tree height)' },
];

export default function InorderTraversalVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [stepIdx, setStepIdx] = useState(-1);
    const [traceLogs, setTraceLogs] = useState([
        'Inorder (L -> Root -> R) ready. Click "Step Inorder" to watch the Call Stack & Bottom Dots!',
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

    const current = stepIdx >= 0 ? INORDER_STEPS[stepIdx] : { active: null, stack: [], out: [] };

    const handleStep = () => {
        if (stepIdx + 1 >= INORDER_STEPS.length) {
            setStepIdx(-1);
            appendTrace('Reset Inorder traversal.');
            return;
        }
        const next = stepIdx + 1;
        setStepIdx(next);
        appendTrace(INORDER_STEPS[next].msg);
    };

    const nodeMap = Object.fromEntries(TREE_NODES.map((n) => [n.id, n]));

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 9.6
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <ListOrdered className="w-3.5 h-3.5" />
                        Inorder Traversal (Left → Root → Right)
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ inorder.cpp</span>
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
                                <span className={line.includes('cout') ? 'text-[#2DD4BF]' : ''}>{line || ' '}</span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                            <div className="text-xs font-mono">
                                Output:{' '}
                                <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                    [{current.out.join(', ')}]
                                </span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={handleStep}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <Play className="w-3.5 h-3.5" />
                                    {stepIdx + 1 >= INORDER_STEPS.length ? 'Reset & Replay' : 'Step Inorder'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setStepIdx(-1);
                                        appendTrace('Reset Inorder traversal.');
                                    }}
                                    className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-12 gap-2 items-center">
                            {/* Tree + Bottom Euler Dot */}
                            <svg viewBox="0 0 440 185" className="md:col-span-8 w-full h-44">
                                {TREE_NODES.map((n) => (
                                    <React.Fragment key={`e-${n.id}`}>
                                        {n.left && (
                                            <line
                                                x1={n.x}
                                                y1={n.y}
                                                x2={nodeMap[n.left].x}
                                                y2={nodeMap[n.left].y}
                                                className="stroke-slate-300 dark:stroke-slate-600"
                                                strokeWidth="2"
                                            />
                                        )}
                                        {n.right && (
                                            <line
                                                x1={n.x}
                                                y1={n.y}
                                                x2={nodeMap[n.right].x}
                                                y2={nodeMap[n.right].y}
                                                className="stroke-slate-300 dark:stroke-slate-600"
                                                strokeWidth="2"
                                            />
                                        )}
                                    </React.Fragment>
                                ))}
                                {TREE_NODES.map((n) => {
                                    const isAct = current.active === n.id;
                                    const isDone = current.out.includes(n.id);
                                    return (
                                        <g key={n.id}>
                                            <circle
                                                cx={n.x}
                                                cy={n.y}
                                                r="17"
                                                className={
                                                    isAct
                                                        ? 'fill-amber-100 stroke-amber-500 dark:fill-amber-950/60 dark:stroke-amber-400'
                                                        : isDone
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
                                                {n.id}
                                            </text>
                                            {/* Bottom Euler Tour Dot */}
                                            <circle
                                                cx={n.x}
                                                cy={n.y + 21}
                                                r="4"
                                                className={isDone ? 'fill-emerald-500' : 'fill-slate-300 dark:fill-slate-700'}
                                            />
                                        </g>
                                    );
                                })}
                            </svg>

                            {/* Recursion Call Stack */}
                            <div className="md:col-span-4 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] p-2">
                                <div className="text-[10px] font-mono uppercase font-bold text-[#134E4A] dark:text-[#2DD4BF] mb-1">
                                    Call Stack
                                </div>
                                <div className="space-y-1 min-h-[100px] flex flex-col justify-end">
                                    {current.stack.length === 0 ? (
                                        <div className="text-[11px] font-mono text-slate-400">Empty</div>
                                    ) : (
                                        current.stack.map((frame, i) => (
                                            <div
                                                key={i}
                                                className="px-2 py-1 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] text-[11px] font-mono"
                                            >
                                                {frame}
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Property</th>
                                    <th className="px-3 py-1.5 font-semibold">Inorder Details</th>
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
