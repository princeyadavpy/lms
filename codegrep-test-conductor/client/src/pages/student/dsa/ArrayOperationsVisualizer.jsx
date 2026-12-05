import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowLeft,
    ArrowRight,
    Check,
    Copy,
    RotateCcw,
    SkipForward,
    Terminal,
    Trash2,
} from 'lucide-react';

const TAB_CODES = {
    insert: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'void insertAt(int arr[], int& size, int k, int val) {',
        '    // Shift RIGHT from back -> front so nothing is overwritten!',
        '    for (int i = size; i > k; i--) {',
        '        arr[i] = arr[i - 1];',
        '    }',
        '    arr[k] = val;',
        '    size++;',
        '}',
    ],
    delete: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'void deleteAt(int arr[], int& size, int k) {',
        '    // Shift LEFT from k -> size - 2',
        '    for (int i = k; i < size - 1; i++) {',
        '        arr[i] = arr[i + 1];',
        '    }',
        '    size--;',
        '}',
    ],
};

const INITIAL_ARR = [10, 20, 30, 40, 50, null];

const QUICK_REF_ROWS = [
    {
        op: 'Traversal (for loop)',
        shiftDir: 'None (Read-only)',
        complexity: 'O(N) — visits all N items',
    },
    {
        op: 'Insert at End / Index k',
        shiftDir: 'Right (Back -> k)',
        complexity: 'O(1) at end, O(N) at index 0',
    },
    {
        op: 'Delete at End / Index k',
        shiftDir: 'Left (k -> size - 2)',
        complexity: 'O(1) at end, O(N) at index 0',
    },
];

export default function ArrayOperationsVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('insert');
    const [copied, setCopied] = useState(false);

    const [arr, setArr] = useState(INITIAL_ARR);
    const [size, setSize] = useState(5);
    const [scanIdx, setScanIdx] = useState(null);
    const [targetK, setTargetK] = useState(1);
    const [insertVal, setInsertVal] = useState(99);
    const [shiftedSet, setShiftedSet] = useState([]);
    const [shiftCount, setShiftCount] = useState(0);
    const [overwriteTrap, setOverwriteTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Array [10, 20, 30, 40, 50, _] (size = 5, capacity = 6).',
        'Step traversal or run Insert / Delete to see physical shifts!',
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
        setArr(INITIAL_ARR);
        setSize(5);
        setScanIdx(null);
        setShiftedSet([]);
        setShiftCount(0);
        setOverwriteTrap(false);
        appendTrace('Reset array to [10, 20, 30, 40, 50, _] (size = 5).');
    };

    const handleStepScan = () => {
        setOverwriteTrap(false);
        setShiftedSet([]);
        const next = scanIdx === null || scanIdx >= size - 1 ? 0 : scanIdx + 1;
        setScanIdx(next);
        appendTrace(`Traversal for-loop: visited arr[${next}] = ${arr[next]}.`);
    };

    const handleInsert = () => {
        setOverwriteTrap(false);
        setScanIdx(null);
        if (size >= 6) {
            appendTrace('Array is full (size == capacity 6)! Reset or delete first.');
            return;
        }
        const k = Math.max(0, Math.min(size, Number(targetK) || 0));
        const next = [...arr];
        const shifted = [];
        for (let i = size; i > k; i--) {
            next[i] = next[i - 1];
            shifted.push(i);
        }
        next[k] = Number(insertVal) || 0;
        setArr(next);
        setSize(size + 1);
        setShiftedSet(shifted);
        setShiftCount(shifted.length);
        appendTrace(
            `Inserted ${next[k]} at index ${k}: shifted ${shifted.length} element(s) right (${shifted.length === 0 ? 'O(1) at end' : 'O(N)'}).`
        );
    };

    const handleOverwriteTrap = () => {
        setScanIdx(null);
        const k = Math.max(0, Math.min(size - 1, Number(targetK) || 1));
        const val = arr[k];
        const broken = [...arr];
        for (let i = k + 1; i <= Math.min(5, size); i++) {
            broken[i] = val;
        }
        setArr(broken);
        setOverwriteTrap(true);
        setShiftedSet([k + 1, k + 2, k + 3].filter((x) => x < 6));
        appendTrace(
            `TRAP: Shifting left-to-right overwrote every slot after [${k}] with ${val}! Always shift back-to-front.`
        );
    };

    const handleDelete = () => {
        setOverwriteTrap(false);
        setScanIdx(null);
        if (size <= 0) {
            appendTrace('Array is empty (size == 0)!');
            return;
        }
        const k = Math.max(0, Math.min(size - 1, Number(targetK) || 0));
        const removed = arr[k];
        const next = [...arr];
        const shifted = [];
        for (let i = k; i < size - 1; i++) {
            next[i] = next[i + 1];
            shifted.push(i);
        }
        next[size - 1] = null;
        setArr(next);
        setSize(size - 1);
        setShiftedSet(shifted);
        setShiftCount(shifted.length);
        appendTrace(
            `Deleted index ${k} (value ${removed}): shifted ${shifted.length} element(s) left, size -> ${size - 1}.`
        );
    };

    const activeCppLine = overwriteTrap ? null : 7;
    const errorLine = overwriteTrap ? 7 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 2.2
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => {
                                setActiveTab('insert');
                                setOverwriteTrap(false);
                                appendTrace('Switched to Tab 1: Traversal & Insertion (Right Shift).');
                            }}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'insert'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <ArrowRight className="w-3.5 h-3.5" />
                            1. Traversal &amp; Insertion (Right Shift)
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setActiveTab('delete');
                                setOverwriteTrap(false);
                                appendTrace('Switched to Tab 2: Deletion (Left Shift).');
                            }}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'delete'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Trash2 className="w-3.5 h-3.5" />
                            2. Deletion (Left Shift)
                        </button>
                    </div>
                </div>
            </div>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS Reference Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ array_ops.cpp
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
                        <span>size = {size} / 6</span>
                        <span className="text-[#2DD4BF]">Last Shifts: {shiftCount}</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        {/* Controls */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                                <label className="text-xs font-semibold flex items-center gap-1.5">
                                    <span>Index k:</span>
                                    <input
                                        type="number"
                                        min={0}
                                        max={5}
                                        value={targetK}
                                        onChange={(e) => setTargetK(Number(e.target.value))}
                                        className="w-14 px-2 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] font-mono text-xs"
                                    />
                                </label>
                                {activeTab === 'insert' && (
                                    <label className="text-xs font-semibold flex items-center gap-1.5">
                                        <span>Value:</span>
                                        <input
                                            type="number"
                                            value={insertVal}
                                            onChange={(e) => setInsertVal(Number(e.target.value))}
                                            className="w-16 px-2 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] font-mono text-xs"
                                        />
                                    </label>
                                )}
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                                {activeTab === 'insert' ? (
                                    <>
                                        <button
                                            type="button"
                                            onClick={handleStepScan}
                                            className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#0D181B]"
                                        >
                                            <SkipForward className="w-3.5 h-3.5" />
                                            Step Traverse
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleInsert}
                                            className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            Insert at k ▶
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleOverwriteTrap}
                                            className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-rose-300 dark:border-rose-400/30 bg-rose-50 dark:bg-rose-400/15 text-rose-700 dark:text-rose-300"
                                        >
                                            <AlertTriangle className="w-3.5 h-3.5" />
                                            Wrong Shift Trap
                                        </button>
                                    </>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={handleDelete}
                                        className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Delete at k (Shift Left) ▶
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Reset
                                </button>
                            </div>
                        </div>

                        {/* Array Cells */}
                        <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                            {arr.map((val, idx) => {
                                const isActiveScan = scanIdx === idx;
                                const isShifted = shiftedSet.includes(idx);
                                const isEmpty = val === null || idx >= size;
                                return (
                                    <div
                                        key={`cell-${idx}`}
                                        className={`rounded-xl border p-2.5 text-center transition-all ${
                                            overwriteTrap && isShifted
                                                ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300'
                                                : isActiveScan
                                                  ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                  : isShifted
                                                    ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                    : isEmpty
                                                      ? 'border-dashed border-slate-300 bg-slate-50/50 text-slate-400 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                                      : 'border-[#E2E8F0] bg-slate-50 text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#F8FAFC]'
                                        }`}
                                    >
                                        <div className="font-mono text-[10px] opacity-75">[{idx}]</div>
                                        <div className="font-mono text-base font-bold my-0.5">
                                            {val === null ? '—' : val}
                                        </div>
                                        {isShifted && !overwriteTrap && (
                                            <div className="flex justify-center">
                                                {activeTab === 'insert' ? (
                                                    <ArrowRight className="w-3 h-3 text-amber-600 dark:text-amber-300" />
                                                ) : (
                                                    <ArrowLeft className="w-3 h-3 text-amber-600 dark:text-amber-300" />
                                                )}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        {overwriteTrap && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">Shifting Left-to-Right Overwrites Every Element!</span>{' '}
                                Copying <span className="font-mono">arr[i+1] = arr[i]</span> forward copies the same value
                                down the entire array. Always shift from the back (<span className="font-mono">i = size</span> down to{' '}
                                <span className="font-mono">k + 1</span>)!
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Operation</span>
                            <span className="col-span-4">Shift Direction</span>
                            <span className="col-span-4">Time Complexity</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.op} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.op}
                                    </span>
                                    <span className="col-span-4 font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        {row.shiftDir}
                                    </span>
                                    <span className="col-span-4 text-[#475569] dark:text-[#94A3B8]">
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
                            &gt;_ DSA Module 2.2 Traversal, Insertion &amp; Deletion Trace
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
