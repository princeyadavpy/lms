import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Box,
    Check,
    Copy,
    Grid,
    RotateCcw,
    ShieldCheck,
    Terminal,
    Trash2,
} from 'lucide-react';

const TAB_CODES = {
    single: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'class Node {',
        'public:',
        '    int val;',
        '    Node(int v) : val(v) { cout << "Born: " << val << endl; }',
        '    ~Node() { cout << "Freed: " << val << endl; }',
        '};',
        '',
        'int main() {',
        '    Node* ptr = new Node(42);      // 1. Allocates Heap RAM + 2. Runs Node(42)!',
        '    cout << ptr->val << endl;      // Arrow \'->\' accesses Heap object -> 42',
        '    delete ptr;                    // 1. Runs ~Node() + 2. Returns RAM to OS!',
        '    ptr = nullptr;                 // Clears dangling address so it\'s safe!',
        '    return 0;',
        '}',
    ],
    array: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    int n = 4;                     // Size decided at runtime (impossible with int arr[n]!)',
        '    int* arr = new int[n]{10, 20, 30, 40}; // Contiguous Heap block + hidden count header',
        '    arr[2] = 99;                   // Index just like a normal array!',
        '    delete[] arr;                  // Brackets [] free ALL 4 elements!',
        '    arr = nullptr;',
        '    return 0;',
        '}',
    ],
};

const QUICK_REF_ROWS = [
    {
        mode: 'Single Object (new / delete)',
        alloc: 'Node* p = new Node(42);',
        cleanup: 'delete p; p = nullptr;',
        ctorDtor: 'Yes (Node + ~Node)',
        bug: 'Forgetting delete (leak) or double-free',
    },
    {
        mode: 'Dynamic Array (new[] / delete[])',
        alloc: 'int* a = new int[n];',
        cleanup: 'delete[] a; a = nullptr;',
        ctorDtor: 'Yes (for every element)',
        bug: 'Using delete a; instead of delete[] a;',
    },
    {
        mode: 'Stack Variable (No new)',
        alloc: 'Node obj(42);',
        cleanup: 'Automatic at } scope exit',
        ctorDtor: 'Yes (auto)',
        bug: 'Size must be compile-time constant for arrays',
    },
];

const CppNewDeleteMemoryVisualizer = () => {
    const [activeTab, setActiveTab] = useState('single');
    const [copied, setCopied] = useState(false);
    const [activeLine, setActiveLine] = useState(12);
    const [errorLine, setErrorLine] = useState(null);

    // Tab 1 state: Single Object
    const [ptrAddr, setPtrAddr] = useState('0x5000'); // '0x5000' | '0x5010' | '0x0000'
    const [heapState, setHeapState] = useState('live'); // 'live' | 'freed' | 'leaked' | 'crash'
    const [nodeVal, setNodeVal] = useState(42);
    const [leakedBlock, setLeakedBlock] = useState(false);

    // Tab 2 state: Dynamic Array
    const [arraySize, setArraySize] = useState(4);
    const [heapArray, setHeapArray] = useState([10, 20, 30, 40]);
    const [arrayAllocated, setArrayAllocated] = useState(true);
    const [arrayMismatchError, setArrayMismatchError] = useState(false);

    // Console trace
    const [traceLogs, setTraceLogs] = useState([
        'Node* ptr = new Node(42); -> Stack ptr (0x1004) points to Heap Node(42) @ 0x5000.',
        'Constructor output: "Born: 42".',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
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
        setErrorLine(null);
        if (tab === 'single') {
            setActiveLine(12);
            appendTrace('Switched to Tab 1: Single Object (new & delete).');
        } else {
            setActiveLine(6);
            appendTrace('Switched to Tab 2: Dynamic Array (new[] & delete[]).');
        }
    };

    // Tab 1 Handlers
    const handleNewSingle = () => {
        setErrorLine(null);
        setActiveLine(12);
        setPtrAddr('0x5000');
        setHeapState('live');
        setNodeVal(42);
        setLeakedBlock(false);
        appendTrace('ptr = new Node(42); -> Rented Heap 0x5000, fired Node(42) ("Born: 42").');
    };

    const handleDeleteSingle = () => {
        setErrorLine(null);
        if (ptrAddr === '0x0000') {
            setActiveLine(14);
            appendTrace('delete nullptr; -> Guaranteed safe no-op in C++!');
            return;
        }
        if (heapState === 'freed' || heapState === 'crash') {
            setActiveLine(null);
            setErrorLine(14);
            setHeapState('crash');
            appendTrace('RUNTIME CRASH: double free or corruption! 0x5000 was already freed—always set ptr = nullptr!');
            return;
        }
        setActiveLine(14);
        setHeapState('freed');
        appendTrace(`delete ptr; -> Fired ~Node() ("Freed: ${nodeVal}"), returned ${ptrAddr} to OS. Warning: ptr is now Dangling!`);
    };

    const handleSetNullptr = () => {
        setErrorLine(null);
        setActiveLine(15);
        setPtrAddr('0x0000');
        if (heapState === 'crash') setHeapState('freed');
        appendTrace('ptr = nullptr; -> Cleared stale address to 0x0000. Pointer is now safe!');
    };

    const handleOverwriteLeakTrap = () => {
        if (heapState === 'live') {
            setActiveLine(null);
            setErrorLine(12);
            setLeakedBlock(true);
            setPtrAddr('0x5010');
            setNodeVal(99);
            appendTrace('MEMORY LEAK: Overwrote ptr = new Node(99) @ 0x5010 WITHOUT delete! 0x5000 is now orphaned forever.');
            return;
        }
        setErrorLine(null);
        setActiveLine(12);
        setPtrAddr('0x5010');
        setHeapState('live');
        setNodeVal(99);
        appendTrace('ptr = new Node(99); -> Allocated fresh Heap block @ 0x5010.');
    };

    // Tab 2 Handlers
    const handleAllocArray = () => {
        setErrorLine(null);
        setArrayMismatchError(false);
        setActiveLine(6);
        const vals = Array.from({ length: arraySize }, (_, i) => (i + 1) * 10);
        setHeapArray(vals);
        setArrayAllocated(true);
        appendTrace(`int* arr = new int[${arraySize}]; -> Stored hidden [count = ${arraySize}] header + ${arraySize} contiguous Heap ints.`);
    };

    const handleDeleteArrayCorrect = () => {
        setErrorLine(null);
        setArrayMismatchError(false);
        setActiveLine(8);
        setArrayAllocated(false);
        appendTrace(`delete[] arr; -> Read hidden [count = ${heapArray.length}], freed all ${heapArray.length} elements cleanly!`);
    };

    const handleDeleteArrayTrap = () => {
        setActiveLine(null);
        setErrorLine(8);
        setArrayMismatchError(true);
        appendTrace('UNDEFINED BEHAVIOR: delete arr; (missing []) treated arr as 1 single int—rest of array leaked/corrupted!');
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 7.3
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('single')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'single'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Box className="w-3.5 h-3.5" />
                            1. Single Object (new &amp; delete)
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('array')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'array'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Grid className="w-3.5 h-3.5" />
                            2. Dynamic Array (new[] &amp; delete[])
                        </button>
                    </div>
                </div>
            </div>

            {/* Main 2-Column Interactive Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS Reference Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ new_delete_lab.cpp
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
                            const isActive = !isError && activeLine === lineNum;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isError
                                            ? {
                                                  backgroundColor: 'rgba(244, 63, 94, 0.18)',
                                                  borderLeft: '3px solid #F43F5E',
                                              }
                                            : isActive
                                              ? {
                                                    backgroundColor: 'rgba(45, 212, 191, 0.16)',
                                                    borderLeft: '3px solid #2DD4BF',
                                                }
                                              : { borderLeft: '3px solid transparent' }
                                    }
                                    className="flex items-start px-3 py-0.5"
                                >
                                    <span className="w-6 shrink-0 select-none text-slate-500 text-right pr-2.5">
                                        {lineNum}
                                    </span>
                                    <span className="whitespace-pre text-slate-200">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-[#111E22] border-t border-[#1E2E33] text-[11px] font-mono text-slate-300">
                        <span>Stack: Pointer (8 B)</span>
                        <span className="text-[#2DD4BF]">Heap: Manual Lifetime</span>
                    </div>
                </div>

                {/* Right Column: Interactive Playground */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'single' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleNewSingle}
                                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                    >
                                        1. ptr = new Node(42);
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleDeleteSingle}
                                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] dark:hover:bg-[#2DD4BF]/25 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 transition-colors"
                                    >
                                        2. delete ptr;
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleSetNullptr}
                                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 hover:bg-slate-100 dark:bg-[#0B1416] dark:hover:bg-[#18282D] transition-colors"
                                    >
                                        3. ptr = nullptr;
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleOverwriteLeakTrap}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30 transition-colors"
                                >
                                    <AlertTriangle className="w-3 h-3" />
                                    Trap: Overwrite ptr = new Node(99)
                                </button>
                            </div>

                            {/* Stack vs Heap Split Visual */}
                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-center font-mono text-xs">
                                {/* Stack Pointer */}
                                <div
                                    className={`sm:col-span-5 rounded-xl border p-3 space-y-1.5 ${
                                        heapState === 'freed' && ptrAddr !== '0x0000'
                                            ? 'border-amber-300 bg-amber-50/70 dark:border-amber-400/40 dark:bg-amber-400/15'
                                            : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                    }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="font-bold">STACK: Node* ptr</span>
                                        <span className="text-[10px] text-[#475569] dark:text-[#94A3B8]">0x1004</span>
                                    </div>
                                    <div className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] flex items-center justify-between">
                                        <span className="text-[#475569] dark:text-[#94A3B8]">holds:</span>
                                        <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">{ptrAddr}</span>
                                    </div>
                                    {heapState === 'freed' && ptrAddr !== '0x0000' && (
                                        <div className="text-[10.5px] font-sans font-semibold text-amber-800 dark:text-amber-300">
                                            Dangling Pointer! Still holds freed address {ptrAddr}.
                                        </div>
                                    )}
                                    {ptrAddr === '0x0000' && (
                                        <div className="inline-flex items-center gap-1 text-[10.5px] font-sans font-semibold text-[#047857] dark:text-[#2DD4BF]">
                                            <ShieldCheck className="w-3.5 h-3.5" />
                                            Safe nullptr (delete nullptr is a no-op)
                                        </div>
                                    )}
                                </div>

                                <div className="sm:col-span-2 flex justify-center">
                                    <ArrowRight className="w-5 h-5 text-[#047857] dark:text-[#2DD4BF]" />
                                </div>

                                {/* Heap Object */}
                                <div
                                    className={`sm:col-span-5 rounded-xl border p-3 space-y-1.5 ${
                                        heapState === 'crash'
                                            ? 'border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15'
                                            : heapState === 'freed'
                                              ? 'border-dashed border-slate-300 bg-slate-50/40 dark:border-[#1E2E33] dark:bg-[#0B1416]/50'
                                              : 'border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/30 dark:bg-[#0B1416]'
                                    }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="font-bold">
                                            HEAP: {heapState === 'freed' ? 'Freed' : `Node(${nodeVal})`}
                                        </span>
                                        <span className="text-[10px]">
                                            {ptrAddr === '0x0000' ? '0x5000' : ptrAddr}
                                        </span>
                                    </div>
                                    <div className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] flex items-center justify-between">
                                        <span>val</span>
                                        <span className="font-bold">
                                            {heapState === 'freed' || heapState === 'crash' ? '(released)' : nodeVal}
                                        </span>
                                    </div>
                                </div>
                            </div>

                            {/* Alerts for Leak or Double Free */}
                            {(leakedBlock || heapState === 'crash') && (
                                <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300">
                                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                                    <span>
                                        {heapState === 'crash'
                                            ? 'Runtime Crash: double free or corruption! You called delete ptr twice without setting ptr = nullptr.'
                                            : 'Memory Leak! 0x5000 (Node(42)) is orphaned on the Heap with no pointer referencing it.'}
                                    </span>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* Runtime Size Stepper + Actions */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex items-center gap-2 font-mono text-xs">
                                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        <span className="text-[#475569] dark:text-[#94A3B8]">int n =</span>
                                        <button
                                            type="button"
                                            onClick={() => setArraySize((s) => Math.max(2, s - 1))}
                                            className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                        >
                                            -
                                        </button>
                                        <span className="w-4 text-center font-bold">{arraySize}</span>
                                        <button
                                            type="button"
                                            onClick={() => setArraySize((s) => Math.min(6, s + 1))}
                                            className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                        >
                                            +
                                        </button>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={handleAllocArray}
                                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                    >
                                        new int[{arraySize}]
                                    </button>
                                </div>

                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleDeleteArrayCorrect}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] dark:hover:bg-[#2DD4BF]/25 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 transition-colors"
                                    >
                                        <Trash2 className="w-3.5 h-3.5" />
                                        delete[] arr;
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleDeleteArrayTrap}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30 transition-colors"
                                    >
                                        <AlertTriangle className="w-3 h-3" />
                                        Trap: delete arr; (No [])
                                    </button>
                                </div>
                            </div>

                            {/* Contiguous Heap Array + Hidden Metadata */}
                            <div className="flex flex-wrap items-center gap-1.5 p-2.5 rounded-xl bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33] font-mono">
                                <div className="px-2 py-2 rounded-lg border border-amber-200 bg-amber-50/80 text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300 text-[10.5px] font-bold">
                                    [count = {arrayAllocated ? heapArray.length : 0}]
                                </div>
                                {arrayAllocated ? (
                                    heapArray.map((val, idx) => (
                                        <div
                                            key={`arr-${idx}`}
                                            className="px-2.5 py-1.5 rounded-lg border border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/30 dark:bg-[#111E22] flex flex-col items-center min-w-[3.4rem]"
                                        >
                                            <span className="text-[10px] text-[#475569] dark:text-[#94A3B8]">
                                                0x{(0x6000 + idx * 4).toString(16)}
                                            </span>
                                            <span className="text-xs font-bold text-[#047857] dark:text-[#2DD4BF]">
                                                arr[{idx}]={val}
                                            </span>
                                        </div>
                                    ))
                                ) : (
                                    <span className="text-xs text-[#475569] dark:text-[#94A3B8] px-2">
                                        All {heapArray.length} Heap elements freed cleanly via delete[] arr!
                                    </span>
                                )}
                            </div>

                            {arrayMismatchError && (
                                <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300">
                                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                                    <span>
                                        <strong>Undefined Behavior / Partial Leak:</strong> <code className="font-mono">delete arr;</code> treats only <code className="font-mono">arr[0]</code> as a single object—<code className="font-mono">new[]</code> ALWAYS pairs with <code className="font-mono font-bold">delete[]</code>!
                                    </span>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Compact Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Mode</span>
                            <span className="col-span-3">Allocation</span>
                            <span className="col-span-3">Cleanup</span>
                            <span className="col-span-3">Bug to Avoid</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.mode} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.mode}
                                    </span>
                                    <code className="col-span-3 font-mono text-[10.5px] text-[#047857] dark:text-[#2DD4BF] truncate">
                                        {row.alloc}
                                    </code>
                                    <code className="col-span-3 font-mono text-[10.5px] text-[#0F172A] dark:text-slate-200 truncate">
                                        {row.cleanup}
                                    </code>
                                    <span className="col-span-3 text-[#475569] dark:text-[#94A3B8]">
                                        {row.bug}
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
                            &gt;_ C++ Module 7.3 Stack-to-Heap Allocation &amp; Cleanup Trace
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
};

export default CppNewDeleteMemoryVisualizer;
