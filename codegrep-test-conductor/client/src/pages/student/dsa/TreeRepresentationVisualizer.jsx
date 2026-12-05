import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Grid,
    Link2,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    linked: [
        'struct Node {',
        '    int data;',
        '    Node* left;   // Heap address or nullptr',
        '    Node* right;  // Heap address or nullptr',
        '};',
        '',
        '// Example: Node(10) @ 0x100',
        '// left = 0x140 (20), right = 0x180 (30)',
        '// Leaves have left = nullptr, right = nullptr',
    ],
    array: [
        '// 0-Indexed Complete Tree Array Formulas:',
        'int parent(int i)     { return (i - 1) / 2; }',
        'int leftChild(int i)  { return 2 * i + 1; }',
        'int rightChild(int i) { return 2 * i + 2; }',
        '',
        '// Ideal for Complete Trees (Heaps).',
        '// TRAP: Skewed tree of height H wastes 2^(H+1)-1 slots!',
    ],
};

const LINKED_NODES = [
    { val: 10, addr: '0x100', left: '0x140', right: '0x180' },
    { val: 20, addr: '0x140', left: '0x200', right: '0x240' },
    { val: 30, addr: '0x180', left: 'NULL', right: 'NULL' },
    { val: 40, addr: '0x200', left: 'NULL', right: 'NULL' },
    { val: 50, addr: '0x240', left: 'NULL', right: 'NULL' },
];

const ARRAY_TREE = [10, 20, 30, 40, 50, 60, 70];

const QUICK_REF_ROWS = [
    { rep: 'Linked Pointers', detail: 'Flexible for any shape (skewed or sparse); extra pointer memory per node' },
    { rep: 'Array Formulas', detail: 'Zero pointer overhead! Parent=(i-1)/2, Left=2i+1, Right=2i+2' },
    { rep: 'Sparse Skewed Trap', detail: 'A right-skewed chain of 4 nodes needs 15 array slots (11 wasted!)' },
];

export default function TreeRepresentationVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('linked');
    const [copied, setCopied] = useState(false);
    const [selectedIdx, setSelectedIdx] = useState(1); // node 20 at index 1
    const [skewedTrap, setSkewedTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Linked Node Representation loaded: each node stores [left | data | right].',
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

    const parentIdx = selectedIdx > 0 ? Math.floor((selectedIdx - 1) / 2) : null;
    const leftIdx = 2 * selectedIdx + 1 < ARRAY_TREE.length ? 2 * selectedIdx + 1 : null;
    const rightIdx = 2 * selectedIdx + 2 < ARRAY_TREE.length ? 2 * selectedIdx + 2 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill Bar (2 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 9.5
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('linked');
                            appendTrace('Switched to Linked Node Pointers (left | data | right).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'linked'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Link2 className="w-3.5 h-3.5" />
                        1. Linked Node Pointers (left | data | right)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('array');
                            appendTrace('Switched to Array Index Formulas (2i+1, 2i+2, (i-1)/2).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'array'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Grid className="w-3.5 h-3.5" />
                        2. Array Index Formulas (2i+1, 2i+2, (i-1)/2)
                    </button>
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
                                &gt;_ {activeTab === 'linked' ? 'linked_tree.cpp' : 'array_tree.cpp'}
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
                        {codeLines.map((line, i) => (
                            <div key={i} className="flex gap-3">
                                <span className="w-4 text-right select-none text-slate-600">{i + 1}</span>
                                <span className={line.includes('left') || line.includes('2 * i') ? 'text-[#2DD4BF]' : ''}>
                                    {line || ' '}
                                </span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'linked' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="text-xs font-bold uppercase tracking-wider text-[#134E4A] dark:text-[#2DD4BF] mb-2">
                                Heap Node Boxes: [ left | data | right ]
                            </div>
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                {LINKED_NODES.map((n) => (
                                    <div
                                        key={n.addr}
                                        onClick={() =>
                                            appendTrace(`Node ${n.val} @ ${n.addr}: left=${n.left}, right=${n.right}.`)
                                        }
                                        className="cursor-pointer rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] p-2 hover:border-teal-500 transition-all"
                                    >
                                        <div className="text-[10px] font-mono text-[#475569] dark:text-[#94A3B8] mb-1">
                                            Address: <b className="text-[#134E4A] dark:text-[#2DD4BF]">{n.addr}</b>
                                        </div>
                                        <div className="grid grid-cols-3 text-center font-mono text-xs border border-[#E2E8F0] dark:border-[#1E2E33] rounded overflow-hidden">
                                            <div className="py-1 bg-white dark:bg-[#111E22] border-r border-[#E2E8F0] dark:border-[#1E2E33] text-[11px]">
                                                {n.left}
                                            </div>
                                            <div className="py-1 bg-[#ECFDF5] dark:bg-[#134E4A] font-bold">{n.val}</div>
                                            <div className="py-1 bg-white dark:bg-[#111E22] border-l border-[#E2E8F0] dark:border-[#1E2E33] text-[11px]">
                                                {n.right}
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                                <div>
                                    <div className="text-xs font-bold uppercase tracking-wider text-[#134E4A] dark:text-[#2DD4BF]">
                                        Click Any Array Index i (0..6)
                                    </div>
                                    <div className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                        i={selectedIdx} (val={ARRAY_TREE[selectedIdx]}) → Parent:{' '}
                                        <b>{parentIdx ?? 'None'}</b> | Left: <b>{leftIdx ?? 'None'}</b> | Right:{' '}
                                        <b>{rightIdx ?? 'None'}</b>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !skewedTrap;
                                        setSkewedTrap(next);
                                        appendTrace(
                                            next
                                                ? 'TRAP: Right-skewed 4-node tree uses indices [0, 2, 6, 14] -> 11 wasted NULL slots!'
                                                : 'Back to balanced 7-slot complete tree.'
                                        );
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-400/15 dark:text-amber-300"
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    {skewedTrap ? 'Hide Skewed Trap' : 'Sparse Skewed Trap'}
                                </button>
                            </div>

                            {skewedTrap ? (
                                <div className="rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-400/15 p-2.5 text-xs text-rose-800 dark:text-rose-300 font-mono">
                                    Right-skewed 4 nodes (10 → 20 → 30 → 40):
                                    <br />
                                    Stored at indices <b>[0, 2, 6, 14]</b> inside a 15-slot array → <b>11 empty slots wasted!</b>
                                </div>
                            ) : (
                                <div className="grid grid-cols-7 gap-1.5">
                                    {ARRAY_TREE.map((val, idx) => {
                                        const isSel = idx === selectedIdx;
                                        const isRel = idx === parentIdx || idx === leftIdx || idx === rightIdx;
                                        return (
                                            <button
                                                key={idx}
                                                type="button"
                                                onClick={() => {
                                                    setSelectedIdx(idx);
                                                    appendTrace(
                                                        `Index i=${idx}: Parent=${
                                                            idx > 0 ? Math.floor((idx - 1) / 2) : 'None'
                                                        }, Left=${2 * idx + 1 < 7 ? 2 * idx + 1 : 'None'}, Right=${
                                                            2 * idx + 2 < 7 ? 2 * idx + 2 : 'None'
                                                        }.`
                                                    );
                                                }}
                                                className={`rounded-lg border p-2 text-center transition-all ${
                                                    isSel
                                                        ? 'border-[#047857] bg-[#ECFDF5] dark:bg-[#134E4A] dark:border-[#2DD4BF]'
                                                        : isRel
                                                        ? 'border-amber-400 bg-amber-50 dark:bg-amber-400/15'
                                                        : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0D181B]'
                                                }`}
                                            >
                                                <div className="text-[10px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                                    i={idx}
                                                </div>
                                                <div className="text-sm font-mono font-bold mt-0.5">{val}</div>
                                            </button>
                                        );
                                    })}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Representation</th>
                                    <th className="px-3 py-1.5 font-semibold">Tradeoff</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.rep}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.rep}</td>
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
