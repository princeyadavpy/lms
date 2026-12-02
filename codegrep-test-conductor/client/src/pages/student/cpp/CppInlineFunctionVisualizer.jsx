import React, { useState } from 'react';
import {
    Copy,
    Check,
    Terminal,
    Zap,
    AlertTriangle,
    Layers,
    Sparkles
} from 'lucide-react';

// ─── Synchronized Reference C++ Program ───────────────────────────────────────
const INLINE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    '#define BAD_SQUARE(x) x * x              // Danger: blind text replacement!',
    '',
    'inline int square(int x) {               // Safe, type-checked inline request',
    '    return x * x;',
    '}',
    '',
    'int main() {',
    '    int a = 4;',
    '    cout << square(a + 1) << endl;       // Expands to: (4 + 1) * (4 + 1) = 25!',
    '    cout << BAD_SQUARE(a + 1) << endl;   // Macro expands to: 4 + 1 * 4 + 1 = 9!',
    '    return 0;',
    '}'
];

const COMPARE_ROWS = [
    { kind: 'Normal Function', overhead: 'Stack frame push + jump', typeSafe: 'Yes', bestFor: 'Large / recursive functions' },
    { kind: 'inline Function', overhead: '0 jumps (pasted at call site)', typeSafe: 'Yes', bestFor: 'Tiny 1–3 line hot helpers' },
    { kind: '#define Macro', overhead: '0 jumps (blind text paste)', typeSafe: 'No (precedence bugs!)', bestFor: 'Header guards / constants only' }
];

export default function CppInlineFunctionVisualizer() {
    const [aVal, setAVal] = useState(4);
    const [mode, setMode] = useState('inline'); // 'normal' | 'inline' | 'macro' | 'rejected'
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'Inline Lab ready: Compare Normal Stack Jump vs. inline Expansion vs. #define Macro Bug!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    const safeResult = (aVal + 1) * (aVal + 1);
    const macroBugResult = aVal + 1 * aVal + 1;

    const activeLine =
        mode === 'inline'
            ? 12
            : mode === 'normal'
                ? 6
                : mode === 'macro'
                    ? 13
                    : 6;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(INLINE_LINES.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Header Strip Only */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 5.3
                </span>
                <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold">
                    <Zap className="w-3.5 h-3.5" />
                    <span>Inline Functions (inline)</span>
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
                                &gt;_ inline_function.cpp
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
                        {INLINE_LINES.map((line, idx) => {
                            const lineNum = idx + 1;
                            const isActive = activeLine === lineNum;
                            const isMacro = mode === 'macro' && (lineNum === 4 || lineNum === 13);
                            const isReject = mode === 'rejected' && lineNum === 6;
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isMacro
                                            ? 'bg-amber-500/20 border-l-2 border-amber-400 text-amber-200'
                                            : isReject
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
                            Keyword: <span className="text-[#2DD4BF] font-semibold">inline (Request)</span>
                        </span>
                        <span className="text-slate-400">
                            Overhead: <span className="text-[#2DD4BF] font-semibold">{mode === 'normal' ? 'Stack Jump' : '0 Stack Jumps'}</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Call-Site Expansion Lab */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold">Compare Call-Site Execution:</span>
                        <div className="flex items-center gap-1.5 font-mono text-xs">
                            <span className="px-2 py-1 rounded-lg bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                a = {aVal}
                                <button type="button" onClick={() => setAVal((v) => Math.max(1, v - 1))} className="px-1.5 font-bold">-</button>
                                <button type="button" onClick={() => setAVal((v) => v + 1)} className="px-1.5 font-bold">+</button>
                            </span>
                        </div>
                    </div>

                    {/* 4 Mode Buttons */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {[
                            { id: 'inline', label: 'inline square(a+1)' },
                            { id: 'normal', label: 'Normal Stack Jump' },
                            { id: 'macro', label: 'BAD_SQUARE(a+1)' },
                            { id: 'rejected', label: 'When inline Rejected' }
                        ].map((m) => (
                            <button
                                key={m.id}
                                type="button"
                                onClick={() => {
                                    setMode(m.id);
                                    pushLog(
                                        m.id === 'inline'
                                            ? `inline expanded square(${aVal} + 1) in-place -> (${aVal + 1}) * (${aVal + 1}) = ${safeResult}`
                                            : m.id === 'normal'
                                                ? `Normal call pushed stack frame, jumped to square(), and returned ${safeResult}.`
                                                : m.id === 'macro'
                                                    ? `MACRO BUG! BAD_SQUARE(${aVal} + 1) pasted ${aVal} + 1 * ${aVal} + 1 = ${macroBugResult} (expected ${safeResult}!)`
                                                    : 'Compiler rejected inline request due to recursion / large loop (prevents code bloat).'
                                    );
                                }}
                                className={`p-2.5 rounded-xl border text-xs font-bold transition-all ${
                                    mode === m.id
                                        ? m.id === 'macro'
                                            ? 'bg-[#FEF3C7] border-[#B45309] text-[#B45309] dark:bg-amber-400/20 dark:border-amber-400 dark:text-amber-300'
                                            : m.id === 'rejected'
                                                ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C] dark:bg-rose-400/20 dark:border-rose-400 dark:text-rose-300'
                                                : 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                        : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                }`}
                            >
                                {m.label}
                            </button>
                        ))}
                    </div>

                    {/* Visual Expansion Box */}
                    {mode === 'inline' && (
                        <div className="p-3.5 rounded-xl bg-[#ECFDF5] dark:bg-[#2DD4BF]/10 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 space-y-1.5 text-xs">
                            <div className="font-bold text-[#047857] dark:text-[#5EEAD4] flex items-center gap-1.5">
                                <Sparkles className="w-4 h-4" />
                                Pasted Directly Inside main() (0 Stack Jumps!):
                            </div>
                            <div className="font-mono font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                square({aVal} + 1) &rarr; ({aVal} + 1) * ({aVal} + 1) = {safeResult}
                            </div>
                        </div>
                    )}

                    {mode === 'normal' && (
                        <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] space-y-1.5 text-xs">
                            <div className="font-bold">Normal Function Call Overhead:</div>
                            <div className="font-mono text-[#475569] dark:text-[#94A3B8]">
                                main() &rarr; push stack frame &rarr; jump to square({aVal + 1}) &rarr; return {safeResult} &rarr; pop frame
                            </div>
                        </div>
                    )}

                    {mode === 'macro' && (
                        <div className="p-3.5 rounded-xl bg-[#FEF3C7] dark:bg-amber-400/15 border border-[#FDE68A] dark:border-amber-400/30 space-y-1.5 text-xs text-[#B45309] dark:text-amber-300">
                            <div className="font-bold flex items-center gap-1.5">
                                <AlertTriangle className="w-4 h-4" />
                                Macro Blind Text-Replacement Bug!
                            </div>
                            <div className="font-mono font-bold">
                                BAD_SQUARE({aVal} + 1) &rarr; {aVal} + 1 * {aVal} + 1 = {macroBugResult} (Wrong! Expected {safeResult})
                            </div>
                        </div>
                    )}

                    {mode === 'rejected' && (
                        <div className="p-3.5 rounded-xl bg-[#FFF1F2] dark:bg-rose-400/15 border border-[#FECDD3] dark:border-rose-400/30 space-y-1.5 text-xs text-[#BE123C] dark:text-rose-300">
                            <div className="font-bold">inline Is a Request, Not a Command!</div>
                            <div>
                                Compilers ignore <code className="font-mono">inline</code> on recursive functions, huge loops, or <code className="font-mono">switch</code> blocks to prevent executable <strong>code bloat</strong>.
                            </div>
                        </div>
                    )}

                    {/* Compact Comparison Table */}
                    <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                        <table className="w-full text-left border-collapse text-xs">
                            <thead>
                                <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                    <th className="py-2 px-3 font-semibold flex items-center gap-1">
                                        <Layers className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" />
                                        Mechanism
                                    </th>
                                    <th className="py-2 px-3 font-semibold">Call Overhead</th>
                                    <th className="py-2 px-3 font-semibold">Type-Safe</th>
                                    <th className="py-2 px-3 font-semibold">Best For</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {COMPARE_ROWS.map((r) => (
                                    <tr key={r.kind} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                        <td className="py-1.5 px-3 font-mono font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">{r.kind}</td>
                                        <td className="py-1.5 px-3">{r.overhead}</td>
                                        <td className="py-1.5 px-3 font-semibold">{r.typeSafe}</td>
                                        <td className="py-1.5 px-3 text-[#475569] dark:text-[#94A3B8]">{r.bestFor}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="rounded-2xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-slate-300 p-4 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1E2E33] pb-1.5 mb-1.5">
                    <span className="font-bold text-[#0F172A] dark:text-[#2DD4BF]">
                        &gt;_ C++ Module 5.3 Call-Site Expansion &amp; Stack Trace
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
