import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    GitCompareArrows,
    Plus,
    RotateCcw,
    Search,
    Terminal,
    Trash2,
} from 'lucide-react';

const TAB_CODES = {
    searchInsert: [
        'Node* insertBST(Node* root, int key) {',
        '    if (!root) return new Node(key);',
        '    if (key < root->data)',
        '        root->left = insertBST(root->left, key);',
        '    else if (key > root->data)',
        '        root->right = insertBST(root->right, key);',
        '    return root; // O(H) time',
        '}',
    ],
    deleteCases: [
        'Node* deleteBST(Node* root, int key) {',
        '    if (!root) return nullptr;',
        '    if (key < root->data) root->left = deleteBST(root->left, key);',
        '    else if (key > root->data) root->right = deleteBST(root->right, key);',
        '    else {',
        '        if (!root->left)  return root->right; // Case 1 & 2',
        '        if (!root->right) return root->left;  // Case 2',
        '        Node* succ = minNode(root->right);    // Case 3: Inorder Successor!',
        '        root->data = succ->data;',
        '        root->right = deleteBST(root->right, succ->data);',
        '    }',
        '    return root;',
        '}',
    ],
};

const QUICK_KEYS = [25, 40, 65, 90];

const COMPLEXITY_ROWS = [
    { op: 'Search / Insert / Delete', bestAvg: 'O(log N) (Balanced H = log N)', worst: 'O(N) (Skewed chain)' },
    { op: 'Case 1 (0 Children)', bestAvg: 'Free leaf, parent = NULL', worst: 'O(H) to locate leaf' },
    { op: 'Case 2 (1 Child)', bestAvg: 'Bypass node to its single child', worst: 'O(H) to locate node' },
    { op: 'Case 3 (2 Children)', bestAvg: 'Replace with Inorder Successor', worst: 'Never skip successor (orphans subtree!)' },
];

const BASE_NODES = [
    { val: 50, x: 220, y: 26 },
    { val: 30, x: 120, y: 80 },
    { val: 70, x: 320, y: 80 },
    { val: 20, x: 70, y: 136 },
    { val: 40, x: 170, y: 136 },
    { val: 60, x: 270, y: 136 },
    { val: 80, x: 370, y: 136 },
];

export default function BstOperationsVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('searchInsert');
    const [copied, setCopied] = useState(false);

    // Tab 1: Search & Insert on [50, 30, 70, 20, 40, 60, 80]
    const [inputVal, setInputVal] = useState('25');
    const [extraLeaves, setExtraLeaves] = useState([]); // subset of [25, 65, 90]
    const [visitedPath, setVisitedPath] = useState([]);

    // Tab 2: Deletion 3 Cases + Orphan Trap
    const [deleteCase, setDeleteCase] = useState('none'); // 'none' | 'leaf' | 'one' | 'two' | 'trap'

    const [traceLogs, setTraceLogs] = useState([
        'BST [50, 30, 70, 20, 40, 60, 80] loaded. Pick 25, 40, 65, or 90 to Search/Insert!',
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

    const runSearchOrInsert = (mode, rawVal = inputVal) => {
        const val = parseInt(rawVal, 10);
        if (Number.isNaN(val)) return;
        const path = [50];
        if (val < 50) {
            path.push(30);
            if (val < 30) path.push(20);
            else if (val > 30) {
                path.push(40);
                if (val === 25) {
                    // 25 is >20, <30, so actually under 20->right
                }
            }
        } else if (val > 50) {
            path.push(70);
            if (val < 70) path.push(60);
            else if (val > 70) path.push(80);
        }
        // Correct BST path for 25 (<50 -> <30 -> >20)
        const exactPath =
            val === 25
                ? [50, 30, 20]
                : val === 65
                ? [50, 70, 60]
                : val === 90
                ? [50, 70, 80]
                : path;

        const baseExists = [50, 30, 70, 20, 40, 60, 80].includes(val);
        const leafExists = extraLeaves.includes(val);

        if (mode === 'insert' && !baseExists && !leafExists && [25, 65, 90].includes(val)) {
            setExtraLeaves((prev) => [...prev, val]);
            setVisitedPath([...exactPath, val]);
            appendTrace(
                `Insert ${val}: compared [${exactPath.join(' -> ')}] -> attached new leaf ${val} in O(H)!`
            );
            return;
        }

        setVisitedPath(baseExists || leafExists ? [...exactPath] : exactPath);
        appendTrace(
            `${mode === 'search' ? 'Search' : 'Insert'} ${val}: path [${exactPath.join(' -> ')}] -> ${
                baseExists || leafExists ? `FOUND ${val}!` : 'Reached NULL (not found — click Insert to add leaf).'
            }`
        );
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill Bar (2 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 9.11
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('searchInsert');
                            appendTrace('Switched to Tab 1: Search & Insert (Compare & Go Left/Right).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'searchInsert'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Search className="w-3.5 h-3.5" />
                        1. Search &amp; Insert (Compare &amp; Go Left/Right)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('deleteCases');
                            appendTrace('Switched to Tab 2: Deletion\'s 3 Cases (0, 1, or 2 Children).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'deleteCases'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Trash2 className="w-3.5 h-3.5" />
                        2. Deletion&apos;s 3 Cases (0, 1, or 2 Children)
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS Reference Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ bst_operations.cpp</span>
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
                                <span className={line.includes('succ') || line.includes('insertBST') ? 'text-[#2DD4BF]' : ''}>
                                    {line || ' '}
                                </span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'searchInsert' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                <div className="flex items-center gap-1.5">
                                    <GitCompareArrows className="w-3.5 h-3.5 text-[#134E4A] dark:text-[#2DD4BF]" />
                                    <span className="text-xs font-bold uppercase tracking-wider text-[#134E4A] dark:text-[#2DD4BF]">
                                        Quick Keys:
                                    </span>
                                    {QUICK_KEYS.map((k) => (
                                        <button
                                            key={k}
                                            type="button"
                                            onClick={() => {
                                                setInputVal(String(k));
                                                runSearchOrInsert(k === 40 ? 'search' : 'insert', k);
                                            }}
                                            className="px-2 py-0.5 rounded text-xs font-mono bg-slate-100 hover:bg-teal-50 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        >
                                            {k}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <input
                                        type="number"
                                        value={inputVal}
                                        onChange={(e) => setInputVal(e.target.value)}
                                        className="w-16 px-2 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] text-xs font-mono"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => runSearchOrInsert('search')}
                                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        Search
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => runSearchOrInsert('insert')}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Plus className="w-3.5 h-3.5" /> Insert
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setExtraLeaves([]);
                                            setVisitedPath([]);
                                            appendTrace('Reset BST to [50, 30, 70, 20, 40, 60, 80].');
                                        }}
                                        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>

                            <svg viewBox="0 0 440 195" className="w-full h-44">
                                <line x1="220" y1="26" x2="120" y2="80" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                                <line x1="220" y1="26" x2="320" y2="80" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                                <line x1="120" y1="80" x2="70" y2="136" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                                <line x1="120" y1="80" x2="170" y2="136" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                                <line x1="320" y1="80" x2="270" y2="136" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />
                                <line x1="320" y1="80" x2="370" y2="136" className="stroke-slate-300 dark:stroke-slate-600" strokeWidth="2" />

                                {extraLeaves.includes(25) && <line x1="70" y1="136" x2="98" y2="176" stroke="#10B981" strokeWidth="2" />}
                                {extraLeaves.includes(65) && <line x1="270" y1="136" x2="298" y2="176" stroke="#10B981" strokeWidth="2" />}
                                {extraLeaves.includes(90) && <line x1="370" y1="136" x2="405" y2="176" stroke="#10B981" strokeWidth="2" />}

                                {[
                                    ...BASE_NODES,
                                    ...(extraLeaves.includes(25) ? [{ val: 25, x: 98, y: 176 }] : []),
                                    ...(extraLeaves.includes(65) ? [{ val: 65, x: 298, y: 176 }] : []),
                                    ...(extraLeaves.includes(90) ? [{ val: 90, x: 405, y: 176 }] : []),
                                ].map((n) => {
                                    const hit = visitedPath.includes(n.val);
                                    return (
                                        <g key={n.val}>
                                            <circle
                                                cx={n.x}
                                                cy={n.y}
                                                r="15"
                                                className={
                                                    hit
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
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setDeleteCase('leaf');
                                        appendTrace('Case 1 (Leaf 20): 0 children -> deleted directly & set 30->left = NULL.');
                                    }}
                                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                                        deleteCase === 'leaf'
                                            ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                            : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    Case 1: Leaf (20)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setDeleteCase('one');
                                        appendTrace('Case 2 (1-Child 30): bypassed 30 directly to single child 40.');
                                    }}
                                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                                        deleteCase === 'one'
                                            ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                            : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    Case 2: 1 Child (30)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setDeleteCase('two');
                                        appendTrace('Case 3 (2-Child 50): copied Inorder Successor 60 into Root, deleted old leaf 60!');
                                    }}
                                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                                        deleteCase === 'two'
                                            ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                            : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    Case 3: 2 Children (50)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setDeleteCase('trap');
                                        appendTrace(
                                            'TRAP: Deleting 2-child Node 50 without finding Inorder Successor ORPHANS an entire subtree!'
                                        );
                                    }}
                                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                                        deleteCase === 'trap'
                                            ? 'bg-rose-600 text-white'
                                            : 'bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-400/15 dark:text-amber-300'
                                    }`}
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    Orphan Subtree Trap
                                </button>
                            </div>

                            <div
                                className={`rounded-lg border p-3 text-xs font-mono ${
                                    deleteCase === 'trap'
                                        ? 'border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-400/15 text-rose-800 dark:text-rose-300'
                                        : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B]'
                                }`}
                            >
                                {deleteCase === 'none' && 'Choose Case 1, Case 2, Case 3, or the Orphan Subtree Trap above.'}
                                {deleteCase === 'leaf' && (
                                    <span>
                                        <b>Case 1 (0 Children — Leaf 20):</b> Simply free <b>20</b> and set{' '}
                                        <code className="text-[#134E4A] dark:text-[#2DD4BF]">30-&gt;left = NULL</code>.
                                    </span>
                                )}
                                {deleteCase === 'one' && (
                                    <span>
                                        <b>Case 2 (1 Child — Node 30):</b> Suppose 30 has only right child <b>40</b> → bypass 30 so{' '}
                                        <code className="text-[#134E4A] dark:text-[#2DD4BF]">50-&gt;left = 40</code>!
                                    </span>
                                )}
                                {deleteCase === 'two' && (
                                    <span>
                                        <b>Case 3 (2 Children — Root 50):</b> Inorder Successor = <b>60</b> (leftmost node in right
                                        subtree). Copy <code className="text-[#134E4A] dark:text-[#2DD4BF]">50 = 60</code>, then delete old leaf 60!
                                    </span>
                                )}
                                {deleteCase === 'trap' && (
                                    <span>
                                        <b>ORPHAN SUBTREE TRAP!</b> If you simply replace 50 with its left child 30 without merging or
                                        finding the Inorder Successor (60), the entire right subtree <b>[70, 60, 80]</b> is{' '}
                                        <b>disconnected &amp; leaked</b>!
                                    </span>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Compact Complexity Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Operation</th>
                                    <th className="px-3 py-1.5 font-semibold">Best / Avg</th>
                                    <th className="px-3 py-1.5 font-semibold">Worst (Skewed)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {COMPLEXITY_ROWS.map((row) => (
                                    <tr key={row.op}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.op}</td>
                                        <td className="px-3 py-1.5 text-[#047857] dark:text-[#2DD4BF]">{row.bestAvg}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.worst}</td>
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
