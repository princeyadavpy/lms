import React, { useEffect, useState } from 'react';
import {
    AlertTriangle,
    ArrowLeft,
    ArrowRight,
    Check,
    Copy,
    Grid3x3,
    Pause,
    Play,
    RotateCcw,
    Rows3,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    oneD: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    int arr[6] = {10, 25, 40, 55, 70, 0}; // Contiguous 4-byte int slots',
        '    int n = 5;',
        '',
        '    cout << arr[3] << endl;               // O(1) instant jump: Base + 3*4',
        '    // Insert 99 at index 1 -> shift right!',
        '    for (int i = n; i > 1; i--) arr[i] = arr[i - 1];',
        '    arr[1] = 99;',
        '    return 0;',
        '}',
    ],
    twoD: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    // 3 Rows x 4 Columns = 12 contiguous ints in RAM!',
        '    int grid[3][4] = {',
        '        {11, 12, 13, 14},',
        '        {21, 22, 23, 24},',
        '        {31, 32, 33, 34}',
        '    };',
        '    cout << grid[1][2] << endl; // Row 1, Col 2 -> 23 (Flat slot 1*4 + 2 = 6)',
        '    return 0;',
        '}',
    ],
};

const INITIAL_1D = [10, 25, 40, 55, 70, 0];

const GRID_2D = [
    [11, 12, 13, 14],
    [21, 22, 23, 24],
    [31, 32, 33, 34],
];

const QUICK_REF_ROWS = [
    {
        aspect: 'Structure',
        oneD: '1D Linear List arr[N]',
        twoD: '2D Table matrix[R][C]',
    },
    {
        aspect: 'Total Elements & Bytes',
        oneD: 'N elements -> N × sizeof(T)',
        twoD: 'R × C elements -> R × C × sizeof(T)',
    },
    {
        aspect: 'RAM Address Formula',
        oneD: 'Base + i × size',
        twoD: 'Base + (r × C + c) × size',
    },
    {
        aspect: 'Time Complexities',
        oneD: 'Access O(1), Search O(N), Insert/Delete O(N)',
        twoD: 'Access grid[r][c] O(1), Full Scan O(R × C)',
    },
];

export default function Arrays1D2DVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('oneD');
    const [copied, setCopied] = useState(false);

    // Tab 1: 1D Array state
    const [arr1D, setArr1D] = useState(INITIAL_1D);
    const [selectedIdx, setSelectedIdx] = useState(3);
    const [inputIdx, setInputIdx] = useState(1);
    const [inputVal, setInputVal] = useState(99);
    const [shiftedIndices, setShiftedIndices] = useState([]);
    const [shiftDir, setShiftDir] = useState(null); // 'right' | 'left' | null
    const [active1DOp, setActive1DOp] = useState('access'); // 'access' | 'update' | 'insert' | 'delete'
    const [oobTrap, setOobTrap] = useState(false);

    // Tab 2: 2D Array state
    const [selectedCell, setSelectedCell] = useState({ r: 1, c: 2 });
    const [traversalOrder, setTraversalOrder] = useState('row'); // 'row' | 'col'
    const [isTraversing, setIsTraversing] = useState(false);
    const [traversalStep, setTraversalStep] = useState(null); // 0..11
    const [swapTrap, setSwapTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        '1D Array loaded at Base Address 1000 (4-byte ints). Click any locker slot for O(1) address math!',
        'arr[3] -> Base 1000 + 3 × 4 = 1012 (value = 55) in 1 direct hop.',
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

    const handleSwitchTab = (tab) => {
        setActiveTab(tab);
        setOobTrap(false);
        setSwapTrap(false);
        setIsTraversing(false);
        if (tab === 'oneD') {
            appendTrace('Switched to Tab 1: 1D Arrays (Single Locker Row & Address Formula).');
        } else {
            appendTrace('Switched to Tab 2: 2D Arrays (Grid & Row-Major RAM Flattening).');
        }
    };

    // Tab 1 operations
    const handleAccess1D = (idx = selectedIdx) => {
        setOobTrap(false);
        setShiftedIndices([]);
        setShiftDir(null);
        setActive1DOp('access');
        setSelectedIdx(idx);
        const addr = 1000 + idx * 4;
        appendTrace(`O(1) Access arr[${idx}] -> Address 1000 + ${idx}×4 = ${addr} -> value ${arr1D[idx]}.`);
    };

    const handleUpdate1D = () => {
        setOobTrap(false);
        setShiftedIndices([]);
        setShiftDir(null);
        setActive1DOp('update');
        const idx = Math.max(0, Math.min(5, Number(inputIdx) || 0));
        const val = Number(inputVal) || 0;
        const next = [...arr1D];
        next[idx] = val;
        setArr1D(next);
        setSelectedIdx(idx);
        appendTrace(`O(1) Update arr[${idx}] = ${val} at Address ${1000 + idx * 4}.`);
    };

    const handleInsert1D = () => {
        setOobTrap(false);
        setActive1DOp('insert');
        const idx = Math.max(0, Math.min(5, Number(inputIdx) || 0));
        const val = Number(inputVal) || 0;
        const next = [...arr1D];
        const shifted = [];
        for (let i = 5; i > idx; i--) {
            next[i] = next[i - 1];
            shifted.push(i);
        }
        next[idx] = val;
        setArr1D(next);
        setSelectedIdx(idx);
        setShiftedIndices(shifted);
        setShiftDir('right');
        appendTrace(
            `O(N) Insert ${val} at index ${idx}: shifted ${shifted.length} neighbor(s) right -> arr[${idx}] = ${val}.`
        );
    };

    const handleDelete1D = () => {
        setOobTrap(false);
        setActive1DOp('delete');
        const idx = Math.max(0, Math.min(5, Number(inputIdx) || 0));
        const removed = arr1D[idx];
        const next = [...arr1D];
        const shifted = [];
        for (let i = idx; i < 5; i++) {
            next[i] = next[i + 1];
            shifted.push(i);
        }
        next[5] = 0;
        setArr1D(next);
        setSelectedIdx(idx);
        setShiftedIndices(shifted);
        setShiftDir('left');
        appendTrace(
            `O(N) Delete index ${idx} (was ${removed}): shifted ${shifted.length} neighbor(s) left, padded [5] = 0.`
        );
    };

    const handleReset1D = () => {
        setOobTrap(false);
        setArr1D(INITIAL_1D);
        setSelectedIdx(3);
        setShiftedIndices([]);
        setShiftDir(null);
        setActive1DOp('access');
        appendTrace('Reset 1D array to {10, 25, 40, 55, 70, 0}.');
    };

    // Tab 2 traversal animation
    const traversalSequence =
        traversalOrder === 'row'
            ? Array.from({ length: 12 }, (_, step) => ({ r: Math.floor(step / 4), c: step % 4 }))
            : Array.from({ length: 12 }, (_, step) => ({ r: step % 3, c: Math.floor(step / 3) }));

    useEffect(() => {
        if (!isTraversing || activeTab !== 'twoD' || swapTrap) return undefined;
        const timer = setTimeout(() => {
            const nextStep = traversalStep === null ? 0 : traversalStep + 1;
            if (nextStep >= 12) {
                setIsTraversing(false);
                return;
            }
            const cell = traversalSequence[nextStep];
            setTraversalStep(nextStep);
            setSelectedCell(cell);
        }, 550);
        return () => clearTimeout(timer);
    }, [isTraversing, traversalStep, activeTab, swapTrap, traversalSequence]);

    const flatIdx = selectedCell.r * 4 + selectedCell.c;
    const cellAddr = 1000 + flatIdx * 4;

    const activeCppLine =
        activeTab === 'oneD'
            ? oobTrap
                ? null
                : active1DOp === 'insert' || active1DOp === 'delete'
                  ? 10
                  : 8
            : swapTrap
              ? null
              : 11;

    const errorLine = activeTab === 'oneD' && oobTrap ? 8 : activeTab === 'twoD' && swapTrap ? 11 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 1.9
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('oneD')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'oneD'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Rows3 className="w-3.5 h-3.5" />
                            1. 1D Arrays (Single Locker Row &amp; Address Formula)
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('twoD')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'twoD'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Grid3x3 className="w-3.5 h-3.5" />
                            2. 2D Arrays (Grid &amp; Row-Major RAM Flattening)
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
                                &gt;_ arrays_1d_2d.cpp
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

                    <div className="px-3 py-2 bg-[#111E22] border-t border-[#1E2E33] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-400">
                        <span>1D: Base + i × 4B</span>
                        <span className="text-[#2DD4BF]">2D Row-Major: Base + (r×C + c) × 4B</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'oneD' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                            {/* Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-2">
                                    <label className="text-xs font-semibold flex items-center gap-1.5">
                                        <span>Index:</span>
                                        <input
                                            type="number"
                                            min={0}
                                            max={5}
                                            value={inputIdx}
                                            onChange={(e) => setInputIdx(Number(e.target.value))}
                                            className="w-14 px-2 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] font-mono text-xs"
                                        />
                                    </label>
                                    <label className="text-xs font-semibold flex items-center gap-1.5">
                                        <span>Value:</span>
                                        <input
                                            type="number"
                                            value={inputVal}
                                            onChange={(e) => setInputVal(Number(e.target.value))}
                                            className="w-16 px-2 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] font-mono text-xs"
                                        />
                                    </label>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !oobTrap;
                                        setOobTrap(next);
                                        appendTrace(
                                            next
                                                ? 'TRAP: Accessing arr[6] or arr[-1] reads outside allocated RAM (Undefined Behavior / Buffer Overflow)!'
                                                : 'Cleared Out-of-Bounds trap.'
                                        );
                                    }}
                                    className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
                                        oobTrap
                                            ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    {oobTrap ? 'Hide Out-of-Bounds Trap' : 'Access arr[6] / arr[-1] Trap'}
                                </button>
                            </div>

                            {/* Operation Buttons */}
                            <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => handleAccess1D(Math.max(0, Math.min(5, Number(inputIdx) || 0)))}
                                    className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    Access arr[i] (O(1))
                                </button>
                                <button
                                    type="button"
                                    onClick={handleUpdate1D}
                                    className="text-xs font-medium px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#0D181B] hover:bg-slate-50"
                                >
                                    Update arr[i] = val (O(1))
                                </button>
                                <button
                                    type="button"
                                    onClick={handleInsert1D}
                                    className="text-xs font-medium px-3 py-1.5 rounded-lg border border-amber-300 dark:border-amber-400/30 bg-amber-50/70 dark:bg-amber-400/15 text-amber-800 dark:text-amber-300"
                                >
                                    Insert (Shift Right → O(N))
                                </button>
                                <button
                                    type="button"
                                    onClick={handleDelete1D}
                                    className="text-xs font-medium px-3 py-1.5 rounded-lg border border-amber-300 dark:border-amber-400/30 bg-amber-50/70 dark:bg-amber-400/15 text-amber-800 dark:text-amber-300"
                                >
                                    Delete (Shift Left ← O(N))
                                </button>
                                <button
                                    type="button"
                                    onClick={handleReset1D}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Reset
                                </button>
                            </div>

                            {/* 1D RAM Locker Slots */}
                            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                                {arr1D.map((val, idx) => {
                                    const isSelected = !oobTrap && selectedIdx === idx;
                                    const isShifted = !oobTrap && shiftedIndices.includes(idx);
                                    const addr = 1000 + idx * 4;
                                    return (
                                        <button
                                            key={`slot-${idx}`}
                                            type="button"
                                            onClick={() => handleAccess1D(idx)}
                                            className={`relative rounded-xl border p-2.5 text-center transition-all ${
                                                isSelected
                                                    ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF] scale-[1.03]'
                                                    : isShifted
                                                      ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                      : 'border-[#E2E8F0] bg-slate-50 text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#F8FAFC]'
                                            }`}
                                        >
                                            <div className="font-mono text-[10px] opacity-75">arr[{idx}]</div>
                                            <div className="font-mono text-base font-bold my-0.5">{val}</div>
                                            <div className="font-mono text-[10px] opacity-75">@{addr}</div>
                                            {isShifted && shiftDir === 'right' && (
                                                <ArrowRight className="w-3 h-3 mx-auto mt-0.5 text-amber-600 dark:text-amber-300" />
                                            )}
                                            {isShifted && shiftDir === 'left' && (
                                                <ArrowLeft className="w-3 h-3 mx-auto mt-0.5 text-amber-600 dark:text-amber-300" />
                                            )}
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Formula / Trap Banner */}
                            {oobTrap ? (
                                <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                    <span className="font-bold">Undefined Behavior / Buffer Overflow!</span> Valid indices
                                    for size 6 are ONLY <span className="font-mono">0</span> through{' '}
                                    <span className="font-mono">5</span> (0-based indexing).
                                </div>
                            ) : (
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                                    <span className="font-mono">
                                        Address(arr[{selectedIdx}]) = 1000 + {selectedIdx} × 4 ={' '}
                                        <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                            {1000 + selectedIdx * 4}
                                        </span>
                                    </span>
                                    <span className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                        1 direct CPU jump (O(1)) — no loop needed!
                                    </span>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                            {/* Traversal Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTraversalOrder('row');
                                            setTraversalStep(null);
                                            setIsTraversing(false);
                                            appendTrace('Selected Row-Major Order (C/C++ default: sequential RAM hops).');
                                        }}
                                        className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                            traversalOrder === 'row'
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        Row-Major Order
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTraversalOrder('col');
                                            setTraversalStep(null);
                                            setIsTraversing(false);
                                            appendTrace('Selected Column-Major Order (jumps across RAM strides of 4).');
                                        }}
                                        className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                            traversalOrder === 'col'
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        Column-Major Order
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSwapTrap(false);
                                            if (isTraversing) {
                                                setIsTraversing(false);
                                            } else {
                                                setTraversalStep(null);
                                                setIsTraversing(true);
                                                appendTrace(`Animating ${traversalOrder}-major traversal...`);
                                            }
                                        }}
                                        className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        {isTraversing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                        {isTraversing ? 'Pause' : 'Animate Traversal'}
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !swapTrap;
                                        setSwapTrap(next);
                                        setIsTraversing(false);
                                        appendTrace(
                                            next
                                                ? 'TRAP: Swapped grid[col][row] instead of grid[row][col] — wrong cell or out-of-bounds!'
                                                : 'Cleared Index Swap trap.'
                                        );
                                    }}
                                    className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border ${
                                        swapTrap
                                            ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    Swap [col][row] Trap
                                </button>
                            </div>

                            {/* 3x4 2D Grid */}
                            <div className="space-y-1.5">
                                <div className="text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8]">
                                    2D Matrix View (3 Rows × 4 Columns — Click any cell)
                                </div>
                                <div className="grid grid-cols-4 gap-1.5">
                                    {GRID_2D.map((rowArr, r) =>
                                        rowArr.map((val, c) => {
                                            const isSelected = !swapTrap && selectedCell.r === r && selectedCell.c === c;
                                            return (
                                                <button
                                                    key={`grid-${r}-${c}`}
                                                    type="button"
                                                    onClick={() => {
                                                        setSwapTrap(false);
                                                        setIsTraversing(false);
                                                        setSelectedCell({ r, c });
                                                        const flat = r * 4 + c;
                                                        appendTrace(
                                                            `grid[${r}][${c}] = ${val} -> Flat Slot (${r}×4)+${c} = ${flat} -> Address ${1000 + flat * 4}.`
                                                        );
                                                    }}
                                                    className={`rounded-lg border py-1.5 px-2 text-center transition-all ${
                                                        isSelected
                                                            ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF] scale-[1.03]'
                                                            : 'border-[#E2E8F0] bg-slate-50 text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#F8FAFC]'
                                                    }`}
                                                >
                                                    <div className="font-mono text-[10px] opacity-70">
                                                        [{r}][{c}]
                                                    </div>
                                                    <div className="font-mono text-sm font-bold">{val}</div>
                                                </button>
                                            );
                                        })
                                    )}
                                </div>
                            </div>

                            {/* Flat 1D RAM Strip (12 slots) */}
                            <div className="space-y-1.5">
                                <div className="text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8]">
                                    Actual Physical 1D RAM Strip (Row-Major Flattened: 1000 to 1044)
                                </div>
                                <div className="grid grid-cols-6 sm:grid-cols-12 gap-1">
                                    {GRID_2D.flat().map((val, idx) => {
                                        const isMatch = !swapTrap && flatIdx === idx;
                                        return (
                                            <div
                                                key={`ram-${idx}`}
                                                className={`rounded-md border p-1 text-center font-mono transition-all ${
                                                    isMatch
                                                        ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF] font-bold'
                                                        : 'border-[#E2E8F0] bg-slate-50 text-[#475569] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#94A3B8]'
                                                }`}
                                            >
                                                <div className="text-[9px] opacity-70">#{idx}</div>
                                                <div className="text-[11px]">{val}</div>
                                                <div className="text-[8px] opacity-70">{1000 + idx * 4}</div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* Formula / Trap Banner */}
                            {swapTrap ? (
                                <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                    <span className="font-bold">Index Swap Trap!</span> First bracket{' '}
                                    <span className="font-mono">[r]</span> is ALWAYS Row (up-down), second{' '}
                                    <span className="font-mono">[c]</span> is ALWAYS Column (left-right). Writing{' '}
                                    <span className="font-mono">grid[2][3]</span> vs{' '}
                                    <span className="font-mono">grid[3][2]</span> jumps to a different row (or crashes!).
                                </div>
                            ) : (
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                                    <span>
                                        Flat Index = ({selectedCell.r} × 4) + {selectedCell.c} ={' '}
                                        <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">{flatIdx}</span>
                                    </span>
                                    <span>
                                        Address = 1000 + {flatIdx} × 4 ={' '}
                                        <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">{cellAddr}</span>
                                    </span>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Compact Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Aspect</span>
                            <span className="col-span-4">1D Array</span>
                            <span className="col-span-5">2D Array</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.aspect} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.aspect}
                                    </span>
                                    <span className="col-span-4 text-[#047857] dark:text-[#2DD4BF]">{row.oneD}</span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">{row.twoD}</span>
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
                            &gt;_ DSA Module 1.9 Contiguous RAM Address &amp; Shift Trace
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
