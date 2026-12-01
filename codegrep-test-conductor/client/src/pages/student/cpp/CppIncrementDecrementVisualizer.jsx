import React, { useState } from 'react';
import {
    Copy,
    Check,
    Terminal,
    ArrowUpDown,
    RotateCcw,
    AlertTriangle,
    ShieldAlert,
    Sparkles
} from 'lucide-react';

// ─── Synchronized Reference C++ Program ───────────────────────────────────────
const INC_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int main() {',
    '    int x = 10;',
    '    int a = ++x;   // Pre-Increment:  1) x becomes 11, 2) a gets 11',
    '    int b = x++;   // Post-Increment: 1) b gets 11,    2) x becomes 12',
    '    int c = --x;   // Pre-Decrement:  1) x becomes 11, 2) c gets 11',
    '    int d = x--;   // Post-Decrement: 1) d gets 11,    2) x becomes 10',
    '',
    '    cout << "Final x: " << x << endl;',
    '    return 0;',
    '}'
];

const OPS = [
    { id: 'pre-inc', label: 'y = ++x;', name: 'Pre-Increment', line: 6, delta: 1, prefix: true },
    { id: 'post-inc', label: 'y = x++;', name: 'Post-Increment', line: 7, delta: 1, prefix: false },
    { id: 'pre-dec', label: 'y = --x;', name: 'Pre-Decrement', line: 8, delta: -1, prefix: true },
    { id: 'post-dec', label: 'y = x--;', name: 'Post-Decrement', line: 9, delta: -1, prefix: false }
];

export default function CppIncrementDecrementVisualizer() {
    const [xVal, setXVal] = useState(10);
    const [yVal, setYVal] = useState('—');
    const [selectedOp, setSelectedOp] = useState(OPS[0]);
    const [microPhase, setMicroPhase] = useState(0); // 0=idle, 1=step1 done, 2=step2 done
    const [lvalueError, setLvalueError] = useState(false);
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'Micro-Step Lab ready: Click ++x, x++, --x, or x-- to watch Step 1 & Step 2 execute!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    const runOperator = (op) => {
        setLvalueError(false);
        setSelectedOp(op);
        const beforeX = xVal;
        const afterX = beforeX + op.delta;

        if (op.prefix) {
            // Micro-Step 1: change x first, Micro-Step 2: assign new x to y
            setXVal(afterX);
            setYVal(afterX);
            setMicroPhase(2);
            pushLog(
                `${op.label} (${op.name}): Step 1) x changed ${beforeX} -> ${afterX}; Step 2) y received ${afterX}.`
            );
        } else {
            // Micro-Step 1: assign old x to y first, Micro-Step 2: change x afterward
            setYVal(beforeX);
            setXVal(afterX);
            setMicroPhase(2);
            pushLog(
                `${op.label} (${op.name}): Step 1) y received old x (${beforeX}); Step 2) x changed ${beforeX} -> ${afterX}.`
            );
        }
    };

    const handleReset = () => {
        setLvalueError(false);
        setXVal(10);
        setYVal('—');
        setMicroPhase(0);
        pushLog('Reset Box x = 10, Box y = —.');
    };

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(INC_LINES.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    const step1Text = selectedOp.prefix
        ? `1. Change x first (${selectedOp.delta > 0 ? '+1' : '-1'})`
        : '1. Hand OLD x to y first';
    const step2Text = selectedOp.prefix
        ? '2. Hand NEW x to y'
        : `2. Change x afterward (${selectedOp.delta > 0 ? '+1' : '-1'})`;

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Header Strip Only */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 3.4
                </span>
                <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold">
                    <ArrowUpDown className="w-3.5 h-3.5" />
                    <span>Increment &amp; Decrement (++x, x++, --x, x--)</span>
                </div>
            </div>

            {/* Single Unified Two-Column Studio */}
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
                                &gt;_ inc_dec_lab.cpp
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
                        {INC_LINES.map((line, idx) => {
                            const lineNum = idx + 1;
                            const isActive = !lvalueError && selectedOp.line === lineNum;
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isActive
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
                            Box x: <span className="text-[#2DD4BF] font-semibold">{xVal}</span>
                        </span>
                        <span className="text-slate-400">
                            Box y: <span className="text-[#2DD4BF] font-semibold">{yVal}</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Prefix vs Postfix Micro-Step Lab */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold">Click Any Operator to Run Micro-Steps 1 &amp; 2:</span>
                        <button
                            type="button"
                            onClick={handleReset}
                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42]"
                        >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Reset x = 10
                        </button>
                    </div>

                    {/* 4 Clickable Operator Buttons */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {OPS.map((op) => {
                            const active = !lvalueError && selectedOp.id === op.id && microPhase > 0;
                            return (
                                <button
                                    key={op.id}
                                    type="button"
                                    onClick={() => runOperator(op)}
                                    className={`p-3 rounded-xl border text-center transition-all ${
                                        active
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] hover:border-[#CBD5E1]'
                                    }`}
                                >
                                    <div className="font-mono text-sm font-bold">{op.label}</div>
                                    <div className="text-[10px] opacity-85 mt-0.5">{op.name}</div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Side-by-Side Live RAM Boxes */}
                    <div className="grid grid-cols-2 gap-3">
                        <div className="p-3.5 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/40 dark:bg-[#0D181B] text-center">
                            <div className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">RAM Box x</div>
                            <div className="font-mono text-2xl font-bold text-[#047857] dark:text-[#2DD4BF] mt-1">{xVal}</div>
                        </div>
                        <div className="p-3.5 rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] dark:border-[#263B42] dark:bg-[#0D181B] text-center">
                            <div className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">RAM Box y (Receiver)</div>
                            <div className="font-mono text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC] mt-1">{yVal}</div>
                        </div>
                    </div>

                    {/* Micro-Step 1 & 2 Breakdown */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                        <div
                            className={`p-3 rounded-xl border font-medium ${
                                selectedOp.prefix
                                    ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857] dark:bg-[#2DD4BF]/10 dark:border-[#2DD4BF]/30 dark:text-[#5EEAD4]'
                                    : 'bg-[#FEF3C7] border-[#FDE68A] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400/30 dark:text-amber-300'
                            }`}
                        >
                            {step1Text}
                        </div>
                        <div className="p-3 rounded-xl border bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] font-medium">
                            {step2Text}
                        </div>
                    </div>

                    {/* Common Mistakes: 5++ & UB */}
                    <div className="pt-2 border-t border-[#E2E8F0] dark:border-[#1E2E33] space-y-2.5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <button
                                type="button"
                                onClick={() => {
                                    setLvalueError((e) => !e);
                                    pushLog(!lvalueError ? 'ERROR: 5++ -> lvalue required! You can only increment a variable box, not a literal 5.' : 'Cleared 5++ test.');
                                }}
                                className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30"
                            >
                                {lvalueError ? 'Hide 5++ Error' : 'Test 5++ (Invalid Literal)'}
                            </button>
                            <span className="inline-flex items-center gap-1 text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                <Sparkles className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" />
                                Prefix = Change first | Postfix = Use first
                            </span>
                        </div>

                        {lvalueError ? (
                            <div className="p-2.5 rounded-xl bg-[#FFF1F2] dark:bg-rose-400/15 border border-[#FECDD3] dark:border-rose-400/30 text-xs text-[#BE123C] dark:text-rose-300 flex items-center gap-2 font-mono">
                                <ShieldAlert className="w-4 h-4 shrink-0" />
                                error: lvalue required as increment operand (5 is not a RAM box!)
                            </div>
                        ) : (
                            <div className="p-2.5 rounded-xl bg-[#FEF3C7]/70 dark:bg-amber-400/10 border border-[#FDE68A] dark:border-amber-400/30 text-xs text-[#B45309] dark:text-amber-300 flex items-center gap-2">
                                <AlertTriangle className="w-4 h-4 shrink-0" />
                                <span>
                                    <strong>Avoid UB:</strong> Never modify <code className="font-mono">x</code> twice in one expression like <code className="font-mono">++x + x++</code>!
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="rounded-2xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-slate-300 p-4 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1E2E33] pb-1.5 mb-1.5">
                    <span className="font-bold text-[#0F172A] dark:text-[#2DD4BF]">
                        &gt;_ C++ Module 3.4 Prefix vs. Postfix Micro-Step Trace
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
