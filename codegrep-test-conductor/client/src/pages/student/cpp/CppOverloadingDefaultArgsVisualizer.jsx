import React, { useState } from 'react';
import {
    Copy,
    Check,
    Terminal,
    GitFork,
    SlidersHorizontal,
    ShieldAlert,
    CheckCircle2,
    Layers
} from 'lucide-react';

// ─── Synchronized Code per Tab ────────────────────────────────────────────────
const TAB_CODE = {
    1: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int add(int a, int b) { return a + b; }                 // #1: _Z3addii',
        'double add(double a, double b) { return a + b; }        // #2: _Z3adddd',
        'int add(int a, int b, int c) { return a + b + c; }      // #3: _Z3addiii',
        '',
        'int main() {',
        '    cout << add(4, 6) << endl;          // Picks #1 -> 10',
        '    cout << add(2.5, 3.5) << endl;      // Picks #2 -> 6.0',
        '    cout << add(1, 2, 3) << endl;       // Picks #3 -> 6',
        '    return 0;',
        '}'
    ],
    2: [
        '#include <iostream>',
        'using namespace std;',
        '',
        "int power(int base, int exp = 2) {      // 'exp' defaults to 2",
        '    int ans = 1;',
        '    for (int i = 0; i < exp; i++) ans *= base;',
        '    return ans;',
        '}',
        '',
        'void show(const int& val = 100) {       // OK: const ref binds 100',
        '    cout << "Value: " << val << endl;',
        '}',
        '// void bad(int& val = 100) {}           // ERROR: non-const ref!'
    ]
};

const OVERLOAD_CALLS = [
    { id: 'ii', call: 'add(4, 6)', match: '#1: int add(int, int)', mangled: '_Z3addii', result: '10', lines: [4, 9], status: 'ok' },
    { id: 'dd', call: 'add(2.5, 3.5)', match: '#2: double add(double, double)', mangled: '_Z3adddd', result: '6.0', lines: [5, 10], status: 'ok' },
    { id: 'iii', call: 'add(1, 2, 3)', match: '#3: int add(int, int, int)', mangled: '_Z3addiii', result: '6', lines: [6, 11], status: 'ok' },
    { id: 'ambig', call: 'add(5, 2.5)', match: 'Ambiguous! Matches #1 & #2 equally', mangled: 'COMPILE ERROR', result: 'Ambiguous call', lines: [4, 5], status: 'err' },
    { id: 'ret', call: 'double add(int, int)', match: 'Return-type-only change is ILLEGAL', mangled: 'DUPLICATE _Z3addii', result: 'Redeclaration error', lines: [4], status: 'err' }
];

const QUICK_REF_ROWS = [
    { rule: 'Distinct Overloads', detail: 'Must differ in parameter count, types, or order (NOT return type!).' },
    { rule: 'Name Mangling', detail: 'Compiler renames overloads internally (e.g. _Z3addii vs _Z3adddd).' },
    { rule: 'Default Arg Order', detail: 'Defaults must be packed on the RIGHT (int a, int b = 2).' },
    { rule: 'const T& Default', detail: 'const int& x = 100 is valid; non-const int& x = 100 is an error.' },
    { rule: 'Ambiguity Trap', detail: 'void f(int) + void f(int, int=0) collide when calling f(5)!' }
];

export default function CppOverloadingDefaultArgsVisualizer() {
    const [activeTab, setActiveTab] = useState(1);

    // ─── Tab 1: Overloading State ─────────────────────────────────────────────
    const [selectedCall, setSelectedCall] = useState(OVERLOAD_CALLS[0]);

    // ─── Tab 2: Default Args State ────────────────────────────────────────────
    const [powerArgs, setPowerArgs] = useState(1); // 1 -> power(5), 2 -> power(5, 3)
    const [ruleCheck, setRuleCheck] = useState('none'); // 'none' | 'order' | 'ref'

    // ─── Shared Copy & Log ────────────────────────────────────────────────────
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'Overload & Defaults Lab ready: Click any call signature or toggle power(5) vs power(5, 3)!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    const displayedLines = TAB_CODE[activeTab];
    const activeLines =
        activeTab === 1
            ? selectedCall.lines
            : ruleCheck === 'ref'
                ? [10, 13]
                : [4, 6];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(displayedLines.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 5.2
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-slate-200/80 shadow-xs dark:bg-[#0D181B] dark:border-[#1E2E33]">
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(1);
                            pushLog('Switched to 1. Function Overloading (Signature Matcher)');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 1
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <GitFork className="w-3.5 h-3.5" />
                        <span>1. Function Overloading (Signature Matcher)</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(2);
                            pushLog('Switched to 2. Default Arguments & Ref Rules');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 2
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <SlidersHorizontal className="w-3.5 h-3.5" />
                        <span>2. Default Arguments &amp; Ref Rules</span>
                    </button>
                </div>
            </div>

            {/* Two-Column Studio */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* LEFT COLUMN (5 cols): macOS Reference Code Window */}
                <div className="lg:col-span-5 bg-[#0D181B] rounded-2xl border border-[#1E2E33] shadow-lg overflow-hidden flex flex-col">
                    <div className="px-4 py-2.5 bg-[#111E22] border-b border-[#1E2E33] flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1.5 mr-1">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                                <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" />
                            </div>
                            <Terminal className="w-3.5 h-3.5 text-[#2DD4BF]" />
                            <span className="font-mono text-xs font-semibold text-slate-200">
                                &gt;_ overload_defaults.cpp
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-[#2DD4BF]/15 text-[#5EEAD4] border border-[#2DD4BF]/30">
                                C++17
                            </span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#142327] text-slate-200 hover:bg-[#1E2E33] border border-[#263B42]"
                            >
                                {copied ? <Check className="w-3 h-3 text-[#2DD4BF]" /> : <Copy className="w-3 h-3" />}
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    <div className="p-3.5 font-mono text-[11.5px] leading-relaxed overflow-x-auto">
                        {displayedLines.map((line, idx) => {
                            const lineNum = idx + 1;
                            const isActive = activeLines.includes(lineNum);
                            const isErr = (activeTab === 1 && selectedCall.status === 'err' && isActive) || (activeTab === 2 && ruleCheck === 'ref' && lineNum === 13);
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isErr
                                            ? 'bg-rose-500/20 border-l-2 border-rose-400 text-rose-200'
                                            : isActive
                                                ? 'bg-[#2DD4BF]/15 border-l-2 border-[#2DD4BF] text-white'
                                                : 'text-slate-300 border-l-2 border-transparent'
                                    }`}
                                >
                                    <span className="w-6 shrink-0 select-none text-slate-500 text-right mr-3">
                                        {lineNum}
                                    </span>
                                    <span className="whitespace-pre">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="px-4 py-2 bg-[#111E22] border-t border-[#1E2E33] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                        <span className="text-slate-400">
                            Resolution: <span className="text-[#2DD4BF] font-semibold">Compile-Time</span>
                        </span>
                        <span className="text-slate-400">
                            Signature: <span className="text-[#2DD4BF] font-semibold">Name + Param Types</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Lab */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    {activeTab === 1 ? (
                        <>
                            <span className="text-xs font-bold block">Click a Call or Trap to Inspect Compiler Resolution:</span>
                            <div className="flex flex-wrap gap-2">
                                {OVERLOAD_CALLS.map((c) => {
                                    const active = selectedCall.id === c.id;
                                    return (
                                        <button
                                            key={c.id}
                                            type="button"
                                            onClick={() => {
                                                setSelectedCall(c);
                                                pushLog(`${c.call} -> ${c.match} [${c.mangled}]`);
                                            }}
                                            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border ${
                                                active
                                                    ? c.status === 'err'
                                                        ? 'bg-rose-600 text-white border-rose-600'
                                                        : 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : c.status === 'err'
                                                        ? 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                                        : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {c.call}
                                        </button>
                                    );
                                })}
                            </div>

                            <div
                                className={`p-3.5 rounded-xl border space-y-1.5 text-xs ${
                                    selectedCall.status === 'err'
                                        ? 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C] dark:bg-rose-400/15 dark:border-rose-400/30 dark:text-rose-300'
                                        : 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF]/30 dark:text-[#5EEAD4]'
                                }`}
                            >
                                <div className="font-bold flex items-center gap-1.5">
                                    {selectedCall.status === 'err' ? <ShieldAlert className="w-4 h-4" /> : <CheckCircle2 className="w-4 h-4" />}
                                    {selectedCall.match}
                                </div>
                                <div className="font-mono text-[11px]">
                                    Mangled Symbol: <strong>{selectedCall.mangled}</strong> | Output: <strong>{selectedCall.result}</strong>
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold">Parameter Slot Filler (<code className="font-mono">power(base, exp = 2)</code>)</span>
                                <div className="flex gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setPowerArgs(1);
                                            setRuleCheck('none');
                                            pushLog('power(5) -> exp omitted, auto-filled with default 2 -> 25!');
                                        }}
                                        className={`px-3 py-1 rounded-lg font-mono text-xs font-bold border ${
                                            powerArgs === 1 && ruleCheck === 'none'
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        power(5)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setPowerArgs(2);
                                            setRuleCheck('none');
                                            pushLog('power(5, 3) -> caller passed 3, overriding default 2 -> 125!');
                                        }}
                                        className={`px-3 py-1 rounded-lg font-mono text-xs font-bold border ${
                                            powerArgs === 2 && ruleCheck === 'none'
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        power(5, 3)
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-2 font-mono text-xs text-center">
                                <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF]/30 dark:text-[#5EEAD4]">
                                    <div className="text-[10px]">base</div>
                                    <div className="text-lg font-bold">5</div>
                                </div>
                                <div className={`p-3 rounded-xl border ${powerArgs === 1 ? 'bg-[#FEF3C7] border-[#FDE68A] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400/30 dark:text-amber-300' : 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF]/30 dark:text-[#5EEAD4]'}`}>
                                    <div className="text-[10px]">{powerArgs === 1 ? 'exp (default)' : 'exp (passed)'}</div>
                                    <div className="text-lg font-bold">{powerArgs === 1 ? 2 : 3}</div>
                                </div>
                                <div className="p-3 rounded-xl bg-[#0D181B] border border-[#1E2E33] text-[#2DD4BF]">
                                    <div className="text-[10px] text-slate-400">Result</div>
                                    <div className="text-lg font-bold">{powerArgs === 1 ? 25 : 125}</div>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 pt-2 border-t border-[#E2E8F0] dark:border-[#1E2E33]">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setRuleCheck('order');
                                        pushLog('Right-to-Left Rule: void f(int a = 1, int b) fails! Defaults must pack on the right.');
                                    }}
                                    className="px-3 py-1 rounded-lg font-mono text-[11px] font-semibold bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A] dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30"
                                >
                                    Rule 1: Right-to-Left Only
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setRuleCheck('ref');
                                        pushLog('Ref Rule: const int& val = 100 works; non-const int& val = 100 fails!');
                                    }}
                                    className="px-3 py-1 rounded-lg font-mono text-[11px] font-semibold bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30"
                                >
                                    Rule 2: const int&amp; vs int&amp; Default
                                </button>
                            </div>

                            {ruleCheck !== 'none' && (
                                <div className="p-2.5 rounded-xl bg-[#FFF1F2] dark:bg-rose-400/15 border border-[#FECDD3] dark:border-rose-400/30 text-xs text-[#BE123C] dark:text-rose-300 font-mono">
                                    {ruleCheck === 'order'
                                        ? 'error: default argument missing for parameter 2 (pack defaults on the right!)'
                                        : 'error: cannot bind non-const lvalue reference (int&) to rvalue literal 100 — use const int&!'}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            {/* Compact Quick-Reference Table */}
            <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2.5">
                    <Layers className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        Overloading &amp; Default Arguments Quick-Reference
                    </h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                <th className="py-2 px-3 font-semibold">Rule</th>
                                <th className="py-2 px-3 font-semibold">Explanation</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                            {QUICK_REF_ROWS.map((r) => (
                                <tr key={r.rule} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                    <td className="py-1.5 px-3 font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">{r.rule}</td>
                                    <td className="py-1.5 px-3 text-[#475569] dark:text-[#94A3B8]">{r.detail}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="rounded-2xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-slate-300 p-4 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1E2E33] pb-1.5 mb-1.5">
                    <span className="font-bold text-[#0F172A] dark:text-[#2DD4BF]">
                        &gt;_ C++ Module 5.2 Overload Resolution &amp; Default Fill Trace
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">Real-Time Output</span>
                </div>
                {logs.map((entry, idx) => (
                    <div key={idx} className={idx === 0 ? 'font-semibold text-[#0F172A] dark:text-white' : 'opacity-75'}>
                        &gt; {entry}
                    </div>
                ))}
            </div>
        </div>
    );
}
