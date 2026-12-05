import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    Copy,
    Plus,
    RotateCcw,
    Terminal,
    Trash2,
} from 'lucide-react';

const TAB_CODES = {
    insert: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'void insertAfter(Node* prev, int val) {',
        '    Node* newNode = new Node{val, nullptr};',
        '    newNode->next = prev->next; // STEP 1: Save rest of chain!',
        '    prev->next = newNode;       // STEP 2: Link prev -> newNode',
        '}',
        '',
        'void insertHead(Node*& head, int val) {',
        '    head = new Node{val, head}; // O(1)',
        '}',
    ],
    delete: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'void deleteAfter(Node* prev) {',
        '    if (!prev || !prev->next) return;',
        '    Node* temp = prev->next;    // STEP 1: Hold node to free',
        '    prev->next = temp->next;    // STEP 2: Bypass temp',
        '    delete temp;                // STEP 3: Free Heap RAM!',
        '}',
        '',
        'void deleteHead(Node*& head) {',
        '    Node* temp = head; head = head->next; delete temp;',
        '}',
    ],
};

const INITIAL_CHAIN = [10, 20, 30, 40];

const QUICK_REF_ROWS = [
    {
        op: 'Insert / Delete Head',
        rewire: 'Update head pointer only',
        complexity: 'O(1)',
    },
    {
        op: 'Insert Middle (2-Step)',
        rewire: 'newNode->next = prev->next; THEN prev->next = newNode;',
        complexity: 'O(N) to find prev, O(1) rewire',
    },
    {
        op: 'Delete Middle (3-Step)',
        rewire: 'temp = prev->next; prev->next = temp->next; delete temp;',
        complexity: 'O(1) rewire (must delete temp!)',
    },
];

export default function LinkedListInsertDeleteVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('insert');
    const [copied, setCopied] = useState(false);

    const [chain, setChain] = useState(INITIAL_CHAIN);
    const [newVal, setNewVal] = useState(25);
    const [posK, setPosK] = useState(2);
    const [highlightIdx, setHighlightIdx] = useState(null);
    const [reverseOrderTrap, setReverseOrderTrap] = useState(false);
    const [leakTrap, setLeakTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Chain [10] -> [20] -> [30] -> [40] -> NULL.',
        'Insert at Head/Tail/Position k or switch to Deletion & free/delete!',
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

    const handleReset = () => {
        setChain(INITIAL_CHAIN);
        setHighlightIdx(null);
        setReverseOrderTrap(false);
        setLeakTrap(false);
        appendTrace('Reset chain to [10] -> [20] -> [30] -> [40].');
    };

    const handleInsertHead = () => {
        setReverseOrderTrap(false);
        const val = Number(newVal) || 99;
        setChain((prev) => [val, ...prev.slice(0, 6)]);
        setHighlightIdx(0);
        appendTrace(`O(1) Insert Head: new Node{${val}, head}; head = newNode.`);
    };

    const handleInsertTail = () => {
        setReverseOrderTrap(false);
        const val = Number(newVal) || 99;
        setChain((prev) => [...prev.slice(0, 6), val]);
        setHighlightIdx(Math.min(6, chain.length));
        appendTrace(`Insert Tail: walked to tail and linked tail->next = new Node{${val}, NULL}.`);
    };

    const handleInsertAtK = () => {
        setReverseOrderTrap(false);
        const val = Number(newVal) || 25;
        const k = Math.max(0, Math.min(chain.length, Number(posK) || 0));
        const next = [...chain];
        next.splice(k, 0, val);
        setChain(next.slice(0, 7));
        setHighlightIdx(k);
        appendTrace(
            `2-Step Insert ${val} at pos ${k}: 1) newNode->next = prev->next; 2) prev->next = newNode.`
        );
    };

    const handleDeleteHead = () => {
        setLeakTrap(false);
        if (chain.length === 0) return;
        const removed = chain[0];
        setChain((prev) => prev.slice(1));
        setHighlightIdx(0);
        appendTrace(`O(1) Delete Head (${removed}): temp = head; head = head->next; delete temp;`);
    };

    const handleDeleteMiddle = () => {
        setLeakTrap(false);
        if (chain.length <= 1) return;
        const k = Math.max(1, Math.min(chain.length - 1, Number(posK) || 1));
        const removed = chain[k];
        const next = chain.filter((_, idx) => idx !== k);
        setChain(next);
        setHighlightIdx(k - 1);
        appendTrace(`Delete node [${k}] (${removed}): temp = prev->next; prev->next = temp->next; delete temp;`);
    };

    const activeCppLine =
        activeTab === 'insert'
            ? reverseOrderTrap
                ? null
                : highlightIdx === 0
                  ? 11
                  : 6
            : leakTrap
              ? null
              : 8;

    const errorLine =
        activeTab === 'insert' && reverseOrderTrap ? 7 : activeTab === 'delete' && leakTrap ? 8 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 3.5
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => {
                                setActiveTab('insert');
                                setLeakTrap(false);
                                appendTrace('Switched to Tab 1: Insertion (Head, Tail & Middle).');
                            }}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'insert'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Plus className="w-3.5 h-3.5" />
                            1. Insertion (Head, Tail &amp; Middle)
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setActiveTab('delete');
                                setReverseOrderTrap(false);
                                appendTrace('Switched to Tab 2: Deletion & Memory free/delete.');
                            }}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'delete'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Trash2 className="w-3.5 h-3.5" />
                            2. Deletion &amp; Memory free/delete
                        </button>
                    </div>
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
                                &gt;_ ll_insert_delete.cpp
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B1416] text-[#2DD4BF] border border-[#1E2E33]">
                                C++17
                            </span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-[#18282D] hover:bg-[#1E3238] text-slate-200 border border-[#1E2E33] transition-colors"
                            >
                                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    <div className="py-2.5 text-[11.5px] leading-relaxed font-mono overflow-x-auto flex-1">
                        {codeLines.map((line, index) => {
                            const lineNum = index + 1;
                            const isError = errorLine === lineNum;
                            const isActive = !isError && activeCppLine === lineNum;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isError
                                            ? {
                                                  backgroundColor: 'rgba(244, 63, 94, 0.16)',
                                                  borderLeft: '3px solid #FB7185',
                                              }
                                            : isActive
                                              ? {
                                                    backgroundColor: 'rgba(45, 212, 191, 0.14)',
                                                    borderLeft: '3px solid #2DD4BF',
                                                }
                                              : { borderLeft: '3px solid transparent' }
                                    }
                                    className="flex items-start px-3 py-0.5"
                                >
                                    <span className="w-6 shrink-0 select-none text-right pr-3 text-slate-500">
                                        {lineNum}
                                    </span>
                                    <span className="whitespace-pre text-slate-200">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="px-3 py-2 bg-[#111E22] border-t border-[#1E2E33] flex items-center justify-between text-[11px] font-mono text-slate-400">
                        <span>Nodes: {chain.length}</span>
                        <span className="text-[#2DD4BF]">
                            {activeTab === 'insert' ? '2-Step Rewire' : '3-Step Free'}
                        </span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        {/* Controls */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                                {activeTab === 'insert' && (
                                    <label className="text-xs font-semibold flex items-center gap-1">
                                        <span>Val:</span>
                                        <input
                                            type="number"
                                            value={newVal}
                                            onChange={(e) => setNewVal(Number(e.target.value))}
                                            className="w-14 px-2 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] font-mono text-xs"
                                        />
                                    </label>
                                )}
                                <label className="text-xs font-semibold flex items-center gap-1">
                                    <span>Pos k:</span>
                                    <input
                                        type="number"
                                        min={0}
                                        max={chain.length}
                                        value={posK}
                                        onChange={(e) => setPosK(Number(e.target.value))}
                                        className="w-14 px-2 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] font-mono text-xs"
                                    />
                                </label>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                                {activeTab === 'insert' ? (
                                    <>
                                        <button
                                            type="button"
                                            onClick={handleInsertHead}
                                            className="text-xs font-medium px-2.5 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            Insert Head O(1)
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleInsertTail}
                                            className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#0D181B]"
                                        >
                                            Insert Tail
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleInsertAtK}
                                            className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-amber-300 dark:border-amber-400/30 bg-amber-50/70 dark:bg-amber-400/15 text-amber-800 dark:text-amber-300"
                                        >
                                            Insert at k
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const next = !reverseOrderTrap;
                                                setReverseOrderTrap(next);
                                                appendTrace(
                                                    next
                                                        ? 'TRAP: Reversed the 2 lines! prev->next = newNode first LOST the rest of the chain!'
                                                        : 'Restored safe 2-step pointer rewiring.'
                                                );
                                            }}
                                            className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border ${
                                                reverseOrderTrap
                                                    ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                                    : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            <AlertTriangle className="w-3.5 h-3.5" />
                                            Reverse 2 Lines Trap
                                        </button>
                                    </>
                                ) : (
                                    <>
                                        <button
                                            type="button"
                                            onClick={handleDeleteHead}
                                            className="text-xs font-medium px-2.5 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            Delete Head O(1)
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleDeleteMiddle}
                                            className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-amber-300 dark:border-amber-400/30 bg-amber-50/70 dark:bg-amber-400/15 text-amber-800 dark:text-amber-300"
                                        >
                                            Delete Node at k
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const next = !leakTrap;
                                                setLeakTrap(next);
                                                appendTrace(
                                                    next
                                                        ? 'TRAP: Memory Leak! Forgot delete temp after unlinking node from Heap.'
                                                        : 'Restored delete temp cleanup.'
                                                );
                                            }}
                                            className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border ${
                                                leakTrap
                                                    ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                                    : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            <AlertTriangle className="w-3.5 h-3.5" />
                                            Memory Leak Trap
                                        </button>
                                    </>
                                )}
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>

                        {/* Visual Chain */}
                        <div className="flex flex-wrap items-center gap-1.5 py-2">
                            <span className="font-mono text-xs font-bold px-2 py-1 rounded bg-slate-100 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                HEAD
                            </span>
                            <ArrowRight className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                            {chain.map((val, idx) => (
                                <React.Fragment key={`llnode-${idx}-${val}`}>
                                    <div
                                        className={`rounded-xl border px-3 py-2 font-mono text-xs font-bold transition-all ${
                                            reverseOrderTrap && idx >= 2
                                                ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300 opacity-60'
                                                : highlightIdx === idx
                                                  ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                  : 'border-[#E2E8F0] bg-slate-50 text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#F8FAFC]'
                                        }`}
                                    >
                                        [{idx}] {val}
                                    </div>
                                    <ArrowRight className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                                </React.Fragment>
                            ))}
                            <span className="font-mono text-xs px-2 py-1 rounded bg-slate-100 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                NULL
                            </span>
                        </div>

                        {reverseOrderTrap && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">
                                    Reversing the 2 Lines Loses the Rest of the Chain Forever!
                                </span>{' '}
                                If you run <span className="font-mono">prev-&gt;next = newNode</span> first, the address
                                of the remaining nodes is overwritten and leaked!
                            </div>
                        )}
                        {leakTrap && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">Memory Leak Trap (Forgetting delete temp):</span> Unlinking a
                                node only removes it from the chain — without <span className="font-mono">delete temp</span>
                                , that Heap memory stays occupied forever!
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Operation</span>
                            <span className="col-span-6">Pointer Rewiring</span>
                            <span className="col-span-3">Complexity</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.op} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.op}
                                    </span>
                                    <span className="col-span-6 font-mono text-[#475569] dark:text-[#94A3B8]">
                                        {row.rewire}
                                    </span>
                                    <span className="col-span-3 font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        {row.complexity}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="px-3 pb-3">
                <div className="rounded-xl border border-slate-200 dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-200 dark:border-[#1E2E33]">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                            <Terminal className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                            &gt;_ DSA Module 3.5 Pointer Rewiring &amp; Heap Cleanup Trace
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#111E22] border border-slate-200 dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                            Real-Time Output
                        </span>
                    </div>
                    <div className="p-2.5 space-y-1 font-mono text-[11px] text-[#475569] dark:text-slate-300 max-h-28 overflow-y-auto">
                        {traceLogs.map((entry, idx) => (
                            <div key={`${idx}-${entry.slice(0, 16)}`} className="flex items-start gap-2">
                                <span className="text-[#047857] dark:text-[#2DD4BF] select-none">$</span>
                                <span>{entry}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
