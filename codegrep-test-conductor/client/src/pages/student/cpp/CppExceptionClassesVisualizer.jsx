import React, { useEffect, useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Pause,
    Play,
    RotateCcw,
    ShieldAlert,
    ShieldCheck,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    tree: [
        '#include <iostream>',
        '#include <stdexcept>',
        '#include <new>',
        'using namespace std;',
        '',
        'int main() {',
        '    try {',
        '        throw out_of_range("Index 99 out of bounds!");',
        '        cout << "Skipped! Never runs after throw\\n";',
        '    } catch (const out_of_range& e) {',
        '        cout << "Caught: " << e.what() << endl;',
        '    }',
        '}',
    ],
    order: [
        '// ALWAYS put Derived catches BEFORE Base catch!',
        'try {',
        '    vec.at(99); // throws std::out_of_range',
        '} catch (const out_of_range& e) { // 1. Specific Derived FIRST!',
        '    cout << "Specific: " << e.what() << endl;',
        '} catch (const logic_error& e) {  // 2. Parent Department',
        '    cout << "Logic: " << e.what() << endl;',
        '} catch (const exception& e) {    // 3. Grandparent Safety Net',
        '    cout << "Base: " << e.what() << endl;',
        '}',
    ],
};

const EXCEPTION_TRIGGERS = [
    {
        id: 'invalid_argument',
        parent: 'logic_error',
        btn: 'age = -5',
        cls: 'std::invalid_argument',
        msg: 'Age cannot be negative (-5)!',
    },
    {
        id: 'out_of_range',
        parent: 'logic_error',
        btn: 'vec.at(99) on size 3',
        cls: 'std::out_of_range',
        msg: 'Index 99 out of bounds!',
    },
    {
        id: 'length_error',
        parent: 'logic_error',
        btn: 'Resize > max_size',
        cls: 'std::length_error',
        msg: 'Requested string exceeds max_size!',
    },
    {
        id: 'overflow_error',
        parent: 'runtime_error',
        btn: 'Balance > INT_MAX',
        cls: 'std::overflow_error',
        msg: 'Integer overflow in bank balance!',
    },
    {
        id: 'underflow_error',
        parent: 'runtime_error',
        btn: 'Below Min Precision',
        cls: 'std::underflow_error',
        msg: 'Floating-point underflow!',
    },
    {
        id: 'bad_alloc',
        parent: 'exception',
        btn: 'new int[999999999999]',
        cls: 'std::bad_alloc',
        msg: 'Out of RAM! std::bad_alloc',
    },
];

const QUICK_REF_ROWS = [
    { cls: 'std::exception', role: 'Grandparent base class (<exception>); provides virtual const char* what()' },
    { cls: 'std::logic_error', role: 'Programmer bugs detectable before running (invalid_argument, out_of_range, length_error)' },
    { cls: 'std::runtime_error', role: 'Unpredictable runtime failures (overflow_error, underflow_error)' },
    { cls: 'std::bad_alloc', role: 'Direct child of std::exception — thrown when `new` runs out of heap memory' },
];

export default function CppExceptionClassesVisualizer() {
    const [activeTab, setActiveTab] = useState('tree'); // 'tree' | 'order'
    const [selectedId, setSelectedId] = useState('out_of_range');
    const [step, setStep] = useState(0); // 0: idle, 1: enter try, 2: throw, 3: catch
    const [autoPlay, setAutoPlay] = useState(false);
    const [trapMode, setTrapMode] = useState(null); // null | 'baseFirst' | 'byValue'
    const [copied, setCopied] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Emergency Triage Tree loaded. Pick any bug trigger and click "Step ▶"!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const codeLines = TAB_CODES[activeTab];
    const activeTrigger = EXCEPTION_TRIGGERS.find((t) => t.id === selectedId) || EXCEPTION_TRIGGERS[1];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const advanceStep = () => {
        setTrapMode(null);
        if (step >= 3) {
            setStep(0);
            appendTrace('Reset try/catch trace.');
            return;
        }
        const next = step + 1;
        setStep(next);
        if (next === 1) appendTrace('Step 1: Entered `try { ... }` block.');
        if (next === 2) {
            appendTrace(
                `Step 2: Threw ${activeTrigger.cls}("${activeTrigger.msg}") -> Skipped remaining lines in try!`
            );
        }
        if (next === 3) {
            appendTrace(`Step 3: Caught by const ${activeTrigger.cls}& e -> e.what() = "${activeTrigger.msg}"!`);
        }
    };

    useEffect(() => {
        if (!autoPlay) return undefined;
        const timer = setInterval(() => {
            setStep((prev) => {
                if (prev >= 3) {
                    setAutoPlay(false);
                    return 3;
                }
                return prev + 1;
            });
        }, 900);
        return () => clearInterval(timer);
    }, [autoPlay]);

    const activeLine =
        trapMode === 'baseFirst'
            ? 8
            : trapMode === 'byValue'
            ? 8
            : activeTab === 'tree'
            ? [null, 7, 8, 10][step]
            : 4;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Pill Bar (2 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 11.1
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('tree');
                            setTrapMode(null);
                            appendTrace('Switched to Standard Exception Family Tree & Live Thrower.');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                            activeTab === 'tree'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <ShieldAlert className="w-3.5 h-3.5" />
                        1. Standard Exception Family Tree &amp; Live Thrower
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('order');
                            setTrapMode(null);
                            appendTrace('Switched to Catch Order & Polymorphic e.what().');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                            activeTab === 'order'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        2. Catch Order &amp; Polymorphic e.what()
                    </button>
                </div>
            </div>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS Code */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ exception_classes.cpp</span>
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
                            const isError = trapMode && lineNum === activeLine;
                            const isActive = !trapMode && lineNum === activeLine;
                            return (
                                <div
                                    key={lineNum}
                                    style={
                                        isError
                                            ? { backgroundColor: 'rgba(244, 63, 94, 0.18)', borderLeft: '3px solid #F43F5E' }
                                            : isActive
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

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'tree' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            {/* Step Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="text-xs font-mono">
                                    Active: <b className="text-[#134E4A] dark:text-[#2DD4BF]">{activeTrigger.cls}</b>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={advanceStep}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3.5 h-3.5" />
                                        {step >= 3 ? 'Reset & Replay' : `Step (${step}/3)`}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setAutoPlay((p) => !p)}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setStep(0);
                                            setAutoPlay(false);
                                            appendTrace('Reset try/catch simulation.');
                                        }}
                                        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>

                            {/* Emergency Triage Family Tree */}
                            <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] p-2.5 mb-2.5 text-center font-mono text-xs">
                                <div className="inline-block px-3 py-1 rounded-lg border border-[#134E4A] bg-white dark:bg-[#111E22] dark:border-[#2DD4BF] font-bold mb-2">
                                    std::exception (.what())
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-left">
                                    {[
                                        { title: 'std::logic_error', sub: 'Before Running', parent: 'logic_error' },
                                        { title: 'std::runtime_error', sub: 'While Running', parent: 'runtime_error' },
                                        { title: 'Direct Child', sub: 'Memory Failure', parent: 'exception' },
                                    ].map((branch) => (
                                        <div
                                            key={branch.parent}
                                            className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-2"
                                        >
                                            <div className="font-bold text-[11px] text-[#134E4A] dark:text-[#2DD4BF]">
                                                {branch.title}
                                            </div>
                                            <div className="text-[10px] text-[#475569] dark:text-[#94A3B8] mb-1.5">{branch.sub}</div>
                                            <div className="space-y-1">
                                                {EXCEPTION_TRIGGERS.filter((t) => t.parent === branch.parent).map((t) => {
                                                    const isSel = selectedId === t.id;
                                                    return (
                                                        <button
                                                            key={t.id}
                                                            type="button"
                                                            onClick={() => {
                                                                setSelectedId(t.id);
                                                                setStep(2);
                                                                appendTrace(`Threw ${t.cls}("${t.msg}")!`);
                                                            }}
                                                            className={`w-full text-left px-2 py-1 rounded border text-[10.5px] transition-all ${
                                                                isSel && step >= 2
                                                                    ? step === 3
                                                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] font-bold dark:bg-[#134E4A] dark:text-[#2DD4BF] dark:border-[#2DD4BF]'
                                                                        : 'border-rose-400 bg-rose-50 text-rose-700 font-bold dark:bg-rose-400/15 dark:text-rose-300'
                                                                    : isSel
                                                                    ? 'border-teal-400 bg-teal-50/60 dark:bg-[#0D181B]'
                                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] hover:bg-slate-50 dark:hover:bg-[#0D181B]'
                                                            }`}
                                                        >
                                                            <div className="font-bold">{t.cls}</div>
                                                            <div className="text-[9.5px] opacity-80">{t.btn}</div>
                                                        </button>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setTrapMode(null);
                                        appendTrace('Correct Order: out_of_range -> logic_error -> exception (Derived before Base!).');
                                    }}
                                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                                        !trapMode
                                            ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                            : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    Correct Order (Derived → Base)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setTrapMode('baseFirst');
                                        appendTrace(
                                            'TRAP 1: Putting catch(const exception&) FIRST steals every exception -> specific out_of_range is unreachable!'
                                        );
                                    }}
                                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                                        trapMode === 'baseFirst'
                                            ? 'bg-rose-600 text-white'
                                            : 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300'
                                    }`}
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" /> Trap 1: Base Catch First
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setTrapMode('byValue');
                                        appendTrace(
                                            'TRAP 2: Catching by value catch(exception e) causes OBJECT SLICING -> loses derived .what()!'
                                        );
                                    }}
                                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                                        trapMode === 'byValue'
                                            ? 'bg-rose-600 text-white'
                                            : 'bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300'
                                    }`}
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" /> Trap 2: Catch by Value (Slicing)
                                </button>
                            </div>

                            <div
                                className={`rounded-lg border p-3 text-xs font-mono ${
                                    trapMode
                                        ? 'border-rose-300 bg-rose-50/70 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-800'
                                        : 'border-emerald-300 bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] dark:border-[#2DD4BF]'
                                }`}
                            >
                                {!trapMode && (
                                    <span>
                                        <b>Polymorphic Safety Net:</b> <code className="font-bold">out_of_range</code> IS-A{' '}
                                        <code className="font-bold">logic_error</code> IS-A <code className="font-bold">exception</code>.
                                        Putting specific catches first lets you handle exact bugs while <code className="font-bold">const exception&amp;</code> catches anything unexpected!
                                    </span>
                                )}
                                {trapMode === 'baseFirst' && (
                                    <span>
                                        <b>Dead Code Trap!</b> <code className="font-bold">catch (const exception&amp; e)</code> matches
                                        EVERY derived exception first — the specific <code className="font-bold">out_of_range</code>{' '}
                                        handler below it never runs!
                                    </span>
                                )}
                                {trapMode === 'byValue' && (
                                    <span>
                                        <b>Object Slicing Trap!</b> <code className="font-bold">catch (exception e)</code> copies only
                                        the base slice, stripping away the derived class&apos;s custom <code className="font-bold">.what()</code>!
                                        Always catch by <b>const reference</b> (`const exception&amp; e`).
                                    </span>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Class</th>
                                    <th className="px-3 py-1.5 font-semibold">Emergency Department</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.cls}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.cls}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.role}</td>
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
