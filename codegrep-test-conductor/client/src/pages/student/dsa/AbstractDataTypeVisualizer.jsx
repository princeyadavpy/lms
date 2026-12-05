import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Box,
    Check,
    Copy,
    Cpu,
    Eye,
    Lock,
    Plus,
    RefreshCw,
    RotateCcw,
    Terminal,
    Trash2,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    '// ADT CONTRACT: Defines WHAT operations exist (hides HOW!)',
    'class StackADT {',
    'private:',
    '    int arr[5];        // Hidden implementation (can swap to Linked List!)',
    '    int topIdx = -1;',
    'public:',
    '    void push(int x) { if (topIdx < 4) arr[++topIdx] = x; }',
    '    void pop()       { if (topIdx >= 0) topIdx--; }',
    '    int  peek()      { return (topIdx >= 0) ? arr[topIdx] : -1; }',
    '    bool isEmpty()   { return topIdx == -1; }',
    '};',
    '',
    'int main() {',
    '    StackADT s;',
    '    s.push(10);        // User ONLY calls public ADT interface!',
    '    s.push(20);',
    '    cout << s.peek() << endl; // Output: 20 (doesn\'t care if Array or List!)',
    '    return 0;',
    '}',
];

const QUICK_REF_ROWS = [
    {
        aspect: 'Focus',
        adt: 'WHAT operations exist (Contract)',
        impl: 'HOW data is stored in RAM (Engine)',
    },
    {
        aspect: 'Visibility',
        adt: 'public: push(), pop(), peek(), isEmpty()',
        impl: 'private: arr[5] / topIdx or Node* head',
    },
    {
        aspect: 'Flexibility',
        adt: 'Caller code never changes',
        impl: 'Can swap Array <-> Linked List anytime',
    },
];

export default function AbstractDataTypeVisualizer({ onLog }) {
    const [stack, setStack] = useState([10, 20]);
    const [pushVal, setPushVal] = useState(30);
    const [engine, setEngine] = useState('array'); // 'array' | 'linkedList'
    const [activeLine, setActiveLine] = useState(20);
    const [errorLine, setErrorLine] = useState(null);
    const [directTrap, setDirectTrap] = useState(false);
    const [peekResult, setPeekResult] = useState('20');
    const [copied, setCopied] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'StackADT s; initialized with hidden Array engine (topIdx = 1).',
        's.push(10); s.push(20); -> s.peek() returned 20.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
        if (onLog) onLog(msg);
    };

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(CODE_LINES.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const handlePush = () => {
        setDirectTrap(false);
        setErrorLine(null);
        setActiveLine(10);
        if (engine === 'array' && stack.length >= 5) {
            appendTrace('push(' + pushVal + ') skipped: hidden Array[5] engine is full (topIdx == 4).');
            return;
        }
        const next = [...stack, pushVal];
        setStack(next);
        setPushVal((v) => v + 10);
        setPeekResult(String(pushVal));
        appendTrace(
            `Public ADT s.push(${pushVal}) -> hidden ${engine === 'array' ? `arr[${next.length - 1}]` : 'new Node'} stored ${pushVal}.`
        );
    };

    const handlePop = () => {
        setDirectTrap(false);
        setErrorLine(null);
        setActiveLine(11);
        if (stack.length === 0) {
            setPeekResult('-1 (empty)');
            appendTrace('Public ADT s.pop() -> stack is already empty.');
            return;
        }
        const popped = stack[stack.length - 1];
        const next = stack.slice(0, -1);
        setStack(next);
        setPeekResult(next.length > 0 ? String(next[next.length - 1]) : '-1 (empty)');
        appendTrace(
            `Public ADT s.pop() -> removed ${popped} via hidden ${engine === 'array' ? 'topIdx--' : 'delete oldHead'}.`
        );
    };

    const handlePeek = () => {
        setDirectTrap(false);
        setErrorLine(null);
        setActiveLine(12);
        const top = stack.length > 0 ? stack[stack.length - 1] : -1;
        setPeekResult(stack.length > 0 ? String(top) : '-1 (empty)');
        appendTrace(`Public ADT s.peek() -> returned ${top} without mutating stack.`);
    };

    const handleIsEmpty = () => {
        setDirectTrap(false);
        setErrorLine(null);
        setActiveLine(13);
        const empty = stack.length === 0;
        setPeekResult(empty ? 'true (empty)' : `false (${stack.length} items)`);
        appendTrace(`Public ADT s.isEmpty() -> returned ${empty}.`);
    };

    const handleSwapEngine = (nextEngine) => {
        setDirectTrap(false);
        setErrorLine(null);
        setEngine(nextEngine);
        setActiveLine(7);
        appendTrace(
            `Swapped hidden engine to ${nextEngine === 'array' ? 'Fixed Array arr[5]' : 'Dynamic Linked List (Node* head)'} — public ADT buttons & caller code stayed 100% identical!`
        );
    };

    const handleDirectAccessTrap = () => {
        const next = !directTrap;
        setDirectTrap(next);
        if (next) {
            setActiveLine(null);
            setErrorLine(7);
            appendTrace("COMPILER ERROR: 'int StackADT::arr[5]' is private within this context (cannot bypass ADT contract!).");
        } else {
            setErrorLine(null);
            setActiveLine(20);
            appendTrace('Restored encapsulation — access only via public ADT methods.');
        }
    };

    const handleReset = () => {
        setStack([10, 20]);
        setPushVal(30);
        setPeekResult('20');
        setDirectTrap(false);
        setErrorLine(null);
        setActiveLine(20);
        appendTrace('Reset StackADT s to [10, 20].');
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Strip Only */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 1.3
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Box className="w-3.5 h-3.5" />
                        Abstract Data Types — ADT (WHAT It Does vs. HOW It Works)
                    </span>
                </div>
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
                                &gt;_ stack_adt.cpp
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
                        <span>ADT = Data + Operations (WHAT)</span>
                        <span className="text-[#2DD4BF]">Hidden = Implementation (HOW)</span>
                    </div>
                </div>

                {/* Right Column: Black-Box ADT Contract vs Swappable Engine */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {/* Public ADT Interface (WHAT) */}
                    <div className="rounded-xl border border-[#A7F3D0] dark:border-[#2DD4BF]/30 bg-[#FFFFFF] dark:bg-[#111E22] p-3 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                            <span className="font-mono text-xs font-bold text-[#047857] dark:text-[#2DD4BF]">
                                Public ADT Interface (WHAT main() Can Call)
                            </span>
                            <span className="font-mono text-xs px-2.5 py-0.5 rounded-lg bg-[#ECFDF5] text-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF]">
                                Result: {peekResult}
                            </span>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                            <button
                                type="button"
                                onClick={handlePush}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                            >
                                <Plus className="w-3.5 h-3.5" />
                                push({pushVal})
                            </button>
                            <button
                                type="button"
                                onClick={handlePop}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] border border-[#A7F3D0] dark:border-[#2DD4BF]/30 transition-colors"
                            >
                                <Trash2 className="w-3.5 h-3.5" />
                                pop()
                            </button>
                            <button
                                type="button"
                                onClick={handlePeek}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 hover:bg-slate-100 dark:bg-[#0B1416] dark:hover:bg-[#18282D] transition-colors"
                            >
                                <Eye className="w-3.5 h-3.5" />
                                peek()
                            </button>
                            <button
                                type="button"
                                onClick={handleIsEmpty}
                                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 hover:bg-slate-100 dark:bg-[#0B1416] dark:hover:bg-[#18282D] transition-colors"
                            >
                                isEmpty()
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
                    </div>

                    {/* Hidden Implementation Engine (HOW — Swappable!) */}
                    <div className="rounded-xl border border-amber-200 bg-amber-50/70 dark:border-amber-400/30 dark:bg-amber-400/15 p-3 space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-mono text-xs font-bold text-amber-900 dark:text-amber-300">
                                <Lock className="w-3.5 h-3.5" />
                                Hidden Private Engine (HOW It Works in RAM)
                            </span>
                            <div className="inline-flex rounded-lg p-0.5 bg-white/80 dark:bg-[#0B1416] border border-amber-200 dark:border-amber-400/30 text-[11px] font-semibold">
                                <button
                                    type="button"
                                    onClick={() => handleSwapEngine('array')}
                                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md transition-colors ${
                                        engine === 'array'
                                            ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                            : 'text-slate-600 dark:text-slate-300'
                                    }`}
                                >
                                    <Cpu className="w-3 h-3" />
                                    Array arr[5]
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleSwapEngine('linkedList')}
                                    className={`inline-flex items-center gap-1 px-2 py-1 rounded-md transition-colors ${
                                        engine === 'linkedList'
                                            ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                            : 'text-slate-600 dark:text-slate-300'
                                    }`}
                                >
                                    <RefreshCw className="w-3 h-3" />
                                    Linked List
                                </button>
                            </div>
                        </div>

                        {engine === 'array' ? (
                            <div className="grid grid-cols-5 gap-1.5 font-mono text-xs text-center">
                                {[0, 1, 2, 3, 4].map((idx) => {
                                    const occupied = idx < stack.length;
                                    const isTop = idx === stack.length - 1;
                                    return (
                                        <div
                                            key={idx}
                                            className={`rounded-lg border p-2 ${
                                                isTop
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#111E22] dark:text-[#2DD4BF] font-bold'
                                                    : occupied
                                                      ? 'border-[#E2E8F0] bg-white dark:border-[#1E2E33] dark:bg-[#111E22]'
                                                      : 'border-dashed border-amber-300/70 bg-white/40 dark:border-amber-400/25 dark:bg-[#0B1416]/50 opacity-60'
                                            }`}
                                        >
                                            <div className="text-[10px] opacity-75">arr[{idx}]</div>
                                            <div>{occupied ? stack[idx] : '—'}</div>
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs p-2 rounded-lg bg-white/70 dark:bg-[#0B1416] border border-amber-200 dark:border-amber-400/30">
                                <span className="font-bold text-amber-900 dark:text-amber-300">head* →</span>
                                {stack.length === 0 ? (
                                    <span>nullptr</span>
                                ) : (
                                    [...stack].reverse().map((val, i) => (
                                        <React.Fragment key={`${val}-${i}`}>
                                            <span className="px-2.5 py-1 rounded-md border border-[#A7F3D0] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF]/30 dark:bg-[#111E22] dark:text-[#2DD4BF] font-bold">
                                                [{val} | next]
                                            </span>
                                            <ArrowRight className="w-3 h-3 text-[#047857] dark:text-[#2DD4BF]" />
                                        </React.Fragment>
                                    ))
                                )}
                                {stack.length > 0 && <span className="opacity-70">nullptr</span>}
                            </div>
                        )}

                        <button
                            type="button"
                            onClick={handleDirectAccessTrap}
                            className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                directTrap
                                    ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300'
                                    : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 border border-rose-200 dark:border-rose-400/30'
                            }`}
                        >
                            <AlertTriangle className="w-3.5 h-3.5" />
                            Trap: Direct s.arr[0] = 99 (Bypass ADT)
                        </button>
                    </div>

                    {directTrap && (
                        <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
                            <strong>error: &apos;int StackADT::arr[5]&apos; is private within this context</strong> — External code cannot touch internal fields directly; it must use the ADT contract!
                        </div>
                    )}

                    {/* Compact ADT Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Aspect</span>
                            <span className="col-span-4">ADT (Interface)</span>
                            <span className="col-span-5">Implementation (Engine)</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.aspect} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.aspect}
                                    </span>
                                    <span className="col-span-4 text-[#047857] dark:text-[#2DD4BF]">
                                        {row.adt}
                                    </span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">
                                        {row.impl}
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
                            &gt;_ DSA Module 1.3 ADT Black-Box Contract &amp; Engine Trace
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
