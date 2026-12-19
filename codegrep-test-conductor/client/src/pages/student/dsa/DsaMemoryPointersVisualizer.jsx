import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    Copy,
    HardDrive,
    Home,
    RotateCcw,
    ShieldAlert,
    Terminal,
} from 'lucide-react';

const QUICK_REF_ROWS = [
    { item: 'Address (&x)', detail: 'House number in RAM (e.g., 0x100)' },
    { item: 'Pointer (int* p)', detail: 'Sticky note holding a RAM address (&x)' },
    { item: 'Dereference (*p)', detail: 'Follow the address slip into the house to read/edit value' },
    { item: 'Stack vs Heap', detail: 'Stack auto-cleans on return; Heap requires manual new / delete' },
    { item: 'nullptr', detail: 'Safe empty pointer (0x0); set p = nullptr after delete' },
];

export default function DsaMemoryPointersVisualizer() {
    const [activeTab, setActiveTab] = useState('houses'); // 'houses' | 'heap' | 'traps'
    const [copied, setCopied] = useState(false);

    // Tab 1: RAM Houses & Pointer Arrows
    const [xVal, setXVal] = useState(10);
    const [yVal] = useState(50);
    const [targetVar, setTargetVar] = useState('x'); // 'x' | 'y'
    const [cheatHighlight, setCheatHighlight] = useState('*p'); // '&x' | 'p' | '*p'

    // Tab 2: Stack vs Heap
    const [stackVars, setStackVars] = useState(['int a = 5']);
    const [heapLockers, setHeapLockers] = useState([]);

    // Tab 3: Rookie Traps
    const [trapKind, setTrapKind] = useState('null'); // 'null' | 'dangling' | 'leak'
    const [danglingFixed, setDanglingFixed] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'RAM Street ready! Variables are houses; pointers hold house addresses.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const pAddr = targetVar === 'x' ? '0x100' : '0x104';
    const derefVal = targetVar === 'x' ? xVal : yVal;

    const codeLines = (() => {
        if (activeTab === 'houses') {
            return [
                `int x = ${xVal};        // House 0x100`,
                `int y = ${yVal};        // House 0x104`,
                `int* p = &${targetVar};       // p holds ${pAddr}`,
                `*p = ${derefVal};          // Follows arrow to ${pAddr}`,
                `cout << *p << " " << ${targetVar}; // ${derefVal} ${derefVal}`,
            ];
        }
        if (activeTab === 'heap') {
            return [
                'void demo() {',
                '    int a = 5;            // Stack (auto-cleaned)',
                '    int* ptr = new int(42); // Heap (manual!)',
                heapLockers.length === 0
                    ? '    delete ptr;           // Heap freed cleanly!'
                    : '    // Remember: delete ptr; before returning!',
                '}',
            ];
        }
        if (trapKind === 'null') {
            return [
                '// Trap 1: Dereferencing nullptr',
                'int* p = nullptr;   // Points to 0x0 (Nowhere!)',
                '*p = 5;             // SEGFAULT! Crash!',
            ];
        }
        if (trapKind === 'dangling') {
            return danglingFixed
                ? [
                      '// Fixed Dangling Pointer:',
                      'int* p = new int(42);',
                      'delete p;',
                      'p = nullptr;        // Safe! No stale address!',
                  ]
                : [
                      '// Trap 2: Dangling Pointer',
                      'int* p = new int(42); // 0x500',
                      'delete p;             // 0x500 freed!',
                      'cout << *p;           // UNDEFINED! p still holds 0x500',
                  ];
        }
        return [
            '// Trap 3: Memory Leak',
            'int* p = new int(42); // Locker 0x500',
            'p = new int(99);      // Forgot delete! 0x500 leaked!',
        ];
    })();

    const activeLine = (() => {
        if (activeTab === 'houses') {
            if (cheatHighlight === '&x') return 3;
            if (cheatHighlight === 'p') return 3;
            return 4;
        }
        if (activeTab === 'heap') return heapLockers.length > 0 ? 3 : 4;
        if (trapKind === 'dangling' && !danglingFixed) return 4;
        return 3;
    })();

    const isErrorLine = activeTab === 'traps' && !(trapKind === 'dangling' && danglingFixed);

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const heapPct = Math.min(100, heapLockers.length * 33.3);

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 1.5
                    </span>
                    {[
                        { id: 'houses', label: '1. RAM Houses & Pointer Arrows (&, *)', icon: <Home className="w-3.5 h-3.5" /> },
                        { id: 'heap', label: '2. Stack vs. Heap (new & delete)', icon: <HardDrive className="w-3.5 h-3.5" /> },
                        { id: 'traps', label: '3. Rookie Traps: Null, Dangling & Leaks', icon: <ShieldAlert className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                appendTrace(`Switched to ${tab.label}.`);
                            }}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                                activeTab === tab.id
                                    ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                            }`}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Panel: macOS C++ Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ memory_pointers.cpp</span>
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

                    <div className="py-2 text-[11.5px] leading-5 font-mono overflow-x-auto text-slate-200 flex-1">
                        {codeLines.map((line, i) => {
                            const lineNum = i + 1;
                            const isErr = isErrorLine && lineNum === activeLine;
                            const isAct = !isErr && lineNum === activeLine;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isErr
                                            ? { backgroundColor: 'rgba(244, 63, 94, 0.18)', borderLeft: '3px solid #F43F5E' }
                                            : isAct
                                            ? { backgroundColor: 'rgba(45, 212, 191, 0.16)', borderLeft: '3px solid #2DD4BF' }
                                            : { borderLeft: '3px solid transparent' }
                                    }
                                    className="flex items-start px-3 py-0.5"
                                >
                                    <span className="w-5 shrink-0 select-none text-slate-500 text-right pr-2">{lineNum}</span>
                                    <span className="whitespace-pre text-slate-200">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Right Panel */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'houses' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-1.5 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTargetVar('x');
                                            setXVal(25);
                                            setCheatHighlight('*p');
                                            appendTrace('*p = 25 -> Followed arrow into 0x100; both *p and x are now 25!');
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        *p = 25;
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setXVal(99);
                                            appendTrace('x = 99 -> Updated house 0x100 directly; *p also reads 99!');
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        x = 99;
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = targetVar === 'x' ? 'y' : 'x';
                                            setTargetVar(next);
                                            appendTrace(`p = &${next} -> Pointer arrow moved to ${next === 'x' ? '0x100' : '0x104'}!`);
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        Re-Point: p = &amp;{targetVar === 'x' ? 'y' : 'x'}
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setXVal(10);
                                        setTargetVar('x');
                                        setCheatHighlight('*p');
                                    }}
                                    className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            {/* Houses + Pointer */}
                            <div className="grid grid-cols-3 gap-2 text-xs font-mono mb-2.5">
                                <div
                                    className={`rounded-xl border-2 p-2.5 text-center ${
                                        targetVar === 'x'
                                            ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                            : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B]'
                                    }`}
                                >
                                    <div className="text-[10px]">🏠 0x100 (&amp;x)</div>
                                    <div className="text-xl font-bold my-0.5">x = {xVal}</div>
                                </div>
                                <div
                                    className={`rounded-xl border-2 p-2.5 text-center ${
                                        targetVar === 'y'
                                            ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                            : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B]'
                                    }`}
                                >
                                    <div className="text-[10px]">🏠 0x104 (&amp;y)</div>
                                    <div className="text-xl font-bold my-0.5">y = {yVal}</div>
                                </div>
                                <div className="rounded-xl border-2 border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300 p-2.5 text-center">
                                    <div className="text-[10px]">📌 0x200 (Pointer p)</div>
                                    <div className="text-sm font-bold my-1 flex items-center justify-center gap-1">
                                        {pAddr} <ArrowRight className="w-3 h-3" /> {targetVar}
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-1.5 text-xs font-mono">
                                {[
                                    { k: '&x', desc: '&x = 0x100 (House Address)' },
                                    { k: 'p', desc: `p = ${pAddr} (Address Slip)` },
                                    { k: '*p', desc: `*p = ${derefVal} (Value Inside House)` },
                                ].map((c) => (
                                    <button
                                        key={c.k}
                                        type="button"
                                        onClick={() => setCheatHighlight(c.k)}
                                        className={`px-2.5 py-1 rounded-lg border ${
                                            cheatHighlight === c.k
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-50 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {c.desc}
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'heap' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap gap-1.5 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setStackVars((s) => [...s.slice(-2), `int s${s.length + 1} = ${(s.length + 1) * 5}`]);
                                        appendTrace('Created Stack variable (auto-cleans on return).');
                                    }}
                                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    + Stack Var
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (heapLockers.length >= 3) return;
                                        const addr = `0x50${heapLockers.length * 4}`;
                                        setHeapLockers((h) => [...h, `${addr}: 42`]);
                                        appendTrace(`new int(42) -> Rented Heap locker ${addr}!`);
                                    }}
                                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    new int(42)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (heapLockers.length === 0) return;
                                        setHeapLockers((h) => h.slice(0, -1));
                                        appendTrace('delete ptr -> Freed Heap locker cleanly!');
                                    }}
                                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-[#134E4A] dark:text-[#2DD4BF]"
                                >
                                    delete ptr
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setStackVars([]);
                                        appendTrace('Function ended -> Stack popped automatically; Heap stays until delete!');
                                    }}
                                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-500/15 dark:text-amber-300"
                                >
                                    End Function
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-2 text-xs font-mono mb-2">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2.5">
                                    <div className="font-bold mb-1">Stack (Auto-Cleaned)</div>
                                    {stackVars.length === 0 ? (
                                        <div className="opacity-60">Empty (auto-popped!)</div>
                                    ) : (
                                        stackVars.map((v, i) => <div key={i}>• {v}</div>)
                                    )}
                                </div>
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] dark:bg-[#0D181B] dark:border-[#2DD4BF] p-2.5">
                                    <div className="font-bold mb-1">Heap Lockers (Manual)</div>
                                    {heapLockers.length === 0 ? (
                                        <div className="opacity-60">0 lockers rented</div>
                                    ) : (
                                        heapLockers.map((h, i) => <div key={i}>📦 {h}</div>)
                                    )}
                                </div>
                            </div>

                            <div className="text-[11px] font-mono">
                                Heap RAM Usage: {Math.round(heapPct)}%
                                <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-[#0D181B] overflow-hidden mt-1">
                                    <div
                                        className="h-full bg-[#134E4A] dark:bg-[#2DD4BF] transition-all"
                                        style={{ width: `${heapPct}%` }}
                                    />
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'traps' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap gap-1.5 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                {[
                                    { id: 'null', label: '1. nullptr Crash' },
                                    { id: 'dangling', label: '2. Dangling Pointer' },
                                    { id: 'leak', label: '3. Memory Leak' },
                                ].map((t) => (
                                    <button
                                        key={t.id}
                                        type="button"
                                        onClick={() => {
                                            setTrapKind(t.id);
                                            setDanglingFixed(false);
                                            appendTrace(`Inspecting ${t.label}.`);
                                        }}
                                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                                            trapKind === t.id
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {t.label}
                                    </button>
                                ))}
                                {trapKind === 'dangling' && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setDanglingFixed((f) => !f);
                                            appendTrace(!danglingFixed ? 'Set p = nullptr after delete!' : 'Showing dangling trap.');
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-[#134E4A] dark:text-[#2DD4BF]"
                                    >
                                        {danglingFixed ? 'Show Bug' : 'Fix: p = nullptr;'}
                                    </button>
                                )}
                            </div>

                            {trapKind === 'null' && (
                                <div className="rounded-lg border border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300 p-3 text-xs font-mono flex items-start gap-2">
                                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                                    <span>
                                        <strong>Segfault!</strong> <code>p</code> points to Nowhere (<code>0x0</code>). Never dereference (<code>*p</code>) a <code>nullptr</code>!
                                    </span>
                                </div>
                            )}

                            {trapKind === 'dangling' && (
                                <div
                                    className={`rounded-lg border p-3 text-xs font-mono ${
                                        danglingFixed
                                            ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                            : 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                    }`}
                                >
                                    {danglingFixed
                                        ? '✅ Fixed! Setting `p = nullptr;` right after `delete p;` prevents reading freed memory.'
                                        : '❌ Dangling Pointer! Locker 0x500 is FREED/SOLD, but `p` still holds `0x500`!'}
                                </div>
                            )}

                            {trapKind === 'leak' && (
                                <div className="rounded-lg border border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300 p-3 text-xs font-mono">
                                    ⚠️ <strong>Memory Leak!</strong> Locker <code>0x500</code> has zero arrows pointing to it — orphaned and lost forever until program exits!
                                </div>
                            )}
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Concept</th>
                                    <th className="px-3 py-1.5 font-semibold">Plain-English Meaning</th>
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
