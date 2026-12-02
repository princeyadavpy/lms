import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Flame,
    Play,
    RotateCcw,
    ShieldCheck,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'class Buffer {',
    'private:',
    '    int id;',
    '    int* data;',
    'public:',
    '    Buffer(int bufId, int size) : id(bufId) {',
    '        data = new int[size];                  // Allocates Heap RAM on birth',
    '        cout << "Created #" << id << endl;',
    '    }',
    '    ~Buffer() {                                // Tilde \'~\' + ClassName, NO args/return!',
    '        delete[] data;                         // Frees Heap RAM automatically on death!',
    '        cout << "Destroyed #" << id << endl;',
    '    }',
    '};',
    '',
    'int main() {',
    '    Buffer b1(1, 5);                           // Born 1st',
    '    {',
    '        Buffer b2(2, 5);                       // Born 2nd inside inner { } block',
    '    }                                          // \'}\' hits -> ~Buffer() kills #2 FIRST!',
    '    return 0;                                  // \'main\' ends -> ~Buffer() kills #1 LAST!',
    '}',
];

const COMPARE_ROWS = [
    { feature: 'Syntax', ctor: 'Buffer()', dtor: '~Buffer()' },
    { feature: 'Parameters', ctor: 'Allowed / Overloadable', dtor: 'Zero Params / Never Overloaded' },
    { feature: 'Return Type', ctor: 'None', dtor: 'None' },
    { feature: 'When Called', ctor: 'On Object Birth', dtor: 'On Scope Exit / delete' },
    { feature: 'Execution Order', ctor: '1 -> 2 (FIFO)', dtor: '2 -> 1 (Reverse LIFO)' },
];

const CppDestructorUsageVisualizer = () => {
    const [step, setStep] = useState(2); // 0..4 (start with b1 & b2 alive so LIFO is immediate)
    const [leakTrap, setLeakTrap] = useState(false);
    const [syntaxTrap, setSyntaxTrap] = useState(false);
    const [copied, setCopied] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Buffer b1(1, 5); -> Created #1, Heap 0x7000 allocated.',
        'Buffer b2(2, 5); -> Created #2 inside { }, Heap 0x7020 allocated. Click Step ▶ to exit }!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(CODE_LINES.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const activeLine = (() => {
        if (syntaxTrap || leakTrap) return null;
        if (step === 1) return 20;
        if (step === 2) return 22;
        if (step === 3) return 23;
        if (step === 4) return 24;
        return 19;
    })();

    const errorLine = syntaxTrap ? 13 : leakTrap ? 14 : null;

    const handleStepForward = () => {
        setSyntaxTrap(false);
        const next = step >= 4 ? 1 : step + 1;
        setStep(next);
        if (next === 1) {
            appendTrace('Step 1: Buffer b1(1, 5); -> Created #1 (Stack @ 0x1000, Heap @ 0x7000).');
        } else if (next === 2) {
            appendTrace('Step 2: { Buffer b2(2, 5); -> Created #2 (Stack @ 0x1010, Heap @ 0x7020).');
        } else if (next === 3) {
            appendTrace(
                leakTrap
                    ? 'Step 3: } exited -> ~Buffer() ran for #2 FIRST, but delete[] was skipped -> 0x7020 LEAKED!'
                    : 'Step 3: } exited -> ~Buffer() killed #2 FIRST (LIFO) -> delete[] 0x7020 freed!'
            );
        } else if (next === 4) {
            appendTrace(
                leakTrap
                    ? 'Step 4: main() ended -> ~Buffer() ran for #1 LAST, but 0x7000 LEAKED!'
                    : 'Step 4: main() ended -> ~Buffer() killed #1 LAST (LIFO) -> delete[] 0x7000 freed!'
            );
        }
    };

    const handleToggleLeakTrap = () => {
        setSyntaxTrap(false);
        const next = !leakTrap;
        setLeakTrap(next);
        if (next) {
            appendTrace('Trap Active: Removed delete[] data; from ~Buffer() — watch Heap blocks leak on scope exit!');
        } else {
            appendTrace('Restored delete[] data; inside ~Buffer() — RAII cleanup is safe.');
        }
    };

    const handleToggleSyntaxTrap = () => {
        setLeakTrap(false);
        const next = !syntaxTrap;
        setSyntaxTrap(next);
        if (next) {
            appendTrace('COMPILER ERROR on ~Buffer(int x) / void ~Buffer(): destructors take 0 parameters and NO return type!');
        } else {
            appendTrace('Restored valid ~Buffer() signature (0 parameters, no return type).');
        }
    };

    const handleReset = () => {
        setStep(2);
        setLeakTrap(false);
        setSyntaxTrap(false);
        setTraceLogs([
            'Buffer b1(1, 5); -> Created #1, Heap 0x7000 allocated.',
            'Buffer b2(2, 5); -> Created #2 inside { }, Heap 0x7020 allocated. Click Step ▶ to exit }!',
        ]);
    };

    const b1Alive = step >= 1 && step < 4;
    const b1Freed = step >= 4 && !leakTrap;
    const b1Leaked = step >= 4 && leakTrap;

    const b2Alive = step === 2;
    const b2Freed = step >= 3 && !leakTrap;
    const b2Leaked = step >= 3 && leakTrap;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Strip Only */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 7.4
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Flame className="w-3.5 h-3.5" />
                        Usage of Destructor (~ClassName Cleanup)
                    </span>
                </div>
                <span className="font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                    LIFO Order: #2 dies first → #1 dies last
                </span>
            </div>

            {/* Main 2-Column Single Unified Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS Reference Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ destructor_usage.cpp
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

                    <div className="py-2 text-[11.5px] leading-relaxed font-mono overflow-x-auto flex-1">
                        {CODE_LINES.map((line, idx) => {
                            const lineNum = idx + 1;
                            const isError = errorLine === lineNum;
                            const isActive = !isError && activeLine === lineNum;
                            return (
                                <div
                                    key={lineNum}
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
                        <span>Syntax: ~ClassName() (0 Args)</span>
                        <span className="text-[#2DD4BF]">Destroy Order: Reverse LIFO</span>
                    </div>
                </div>

                {/* Right Column: LIFO Scope & RAII Cleanup Simulator */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {/* Controls Bar */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <button
                                type="button"
                                onClick={handleStepForward}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                            >
                                <Play className="w-3.5 h-3.5" />
                                {step === 2
                                    ? 'Step ▶ Exit Inner } (Kills #2)'
                                    : step === 3
                                      ? 'Step ▶ Exit main() (Kills #1)'
                                      : 'Step ▶ Replay'}
                            </button>
                            <button
                                type="button"
                                onClick={handleReset}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] dark:border-[#1E2E33] hover:bg-slate-100 dark:hover:bg-[#18282D] transition-colors"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Reset
                            </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                            <button
                                type="button"
                                onClick={handleToggleLeakTrap}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                    leakTrap
                                        ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300 border border-rose-400/40'
                                        : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30'
                                }`}
                            >
                                <AlertTriangle className="w-3 h-3" />
                                {leakTrap ? 'Restore delete[]' : 'Trap: Skip delete[] data;'}
                            </button>
                            <button
                                type="button"
                                onClick={handleToggleSyntaxTrap}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                    syntaxTrap
                                        ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300 border border-rose-400/40'
                                        : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30'
                                }`}
                            >
                                <AlertTriangle className="w-3 h-3" />
                                Trap: ~Buffer(int x)
                            </button>
                        </div>
                    </div>

                    {syntaxTrap && (
                        <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300">
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>
                                <strong>error: destructors may not have parameters or a return type</strong> — A class can have only ONE destructor <code className="font-mono">~Buffer()</code>, and it can never be overloaded.
                            </span>
                        </div>
                    )}

                    {/* Stack Frames & Heap Cleanup Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                        {/* b1 */}
                        <div
                            className={`rounded-xl border p-3 space-y-2 ${
                                b1Leaked
                                    ? 'border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15'
                                    : b1Freed
                                      ? 'border-amber-200 bg-amber-50/60 dark:border-amber-400/30 dark:bg-amber-400/10'
                                      : 'border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/30 dark:bg-[#111E22]'
                            }`}
                        >
                            <div className="flex items-center justify-between">
                                <span className="font-bold">Buffer b1 (#1 · main)</span>
                                <span className="text-[10px]">
                                    {b1Alive ? 'Alive' : b1Leaked ? 'LEAKED!' : 'Freed Last (LIFO #2)'}
                                </span>
                            </div>
                            <div className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33] flex items-center justify-between">
                                <span>Heap data</span>
                                <span className="font-bold">
                                    {b1Alive
                                        ? '0x7000 (int[5])'
                                        : b1Leaked
                                          ? '0x7000 ORPHANED!'
                                          : 'Freed by ~Buffer()'}
                                </span>
                            </div>
                        </div>

                        {/* b2 */}
                        <div
                            className={`rounded-xl border p-3 space-y-2 ${
                                b2Leaked
                                    ? 'border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15'
                                    : b2Freed
                                      ? 'border-amber-200 bg-amber-50/60 dark:border-amber-400/30 dark:bg-amber-400/10'
                                      : 'border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/30 dark:bg-[#111E22]'
                            }`}
                        >
                            <div className="flex items-center justify-between">
                                <span className="font-bold">Buffer b2 (#2 · inner {'{ }'})</span>
                                <span className="text-[10px]">
                                    {b2Alive ? 'Alive' : b2Leaked ? 'LEAKED!' : 'Freed First (LIFO #1)'}
                                </span>
                            </div>
                            <div className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33] flex items-center justify-between">
                                <span>Heap data</span>
                                <span className="font-bold">
                                    {b2Alive
                                        ? '0x7020 (int[5])'
                                        : b2Leaked
                                          ? '0x7020 ORPHANED!'
                                          : 'Freed by ~Buffer()'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* RAII Status Banner */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] px-3 py-2 flex items-center gap-2 text-xs text-[#475569] dark:text-[#94A3B8]">
                        <ShieldCheck className="w-4 h-4 shrink-0 text-[#047857] dark:text-[#2DD4BF]" />
                        <span>
                            <strong>RAII Guarantee:</strong> You never call <code className="font-mono">b1.~Buffer()</code> manually—C++ fires it automatically at <code className="font-mono">{'}'}</code> in reverse LIFO order!
                        </span>
                    </div>

                    {/* Compact Constructor vs. Destructor Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Feature</span>
                            <span className="col-span-4">Constructor</span>
                            <span className="col-span-4">Destructor</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {COMPARE_ROWS.map((row) => (
                                <div key={row.feature} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.feature}
                                    </span>
                                    <span className="col-span-4 font-mono text-[10.5px] text-[#047857] dark:text-[#2DD4BF]">
                                        {row.ctor}
                                    </span>
                                    <span className="col-span-4 font-mono text-[10.5px] text-amber-800 dark:text-amber-300">
                                        {row.dtor}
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
                            &gt;_ C++ Module 7.4 Object Death, Heap Free &amp; LIFO Trace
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

export default CppDestructorUsageVisualizer;
