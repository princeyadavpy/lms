import React, { useState } from 'react';
import {
    Braces,
    Check,
    Copy,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <stack>',
    'using namespace std;',
    '',
    'bool isBalanced(const string& s) {',
    '    stack<char> st;',
    '    for (char ch : s) {',
    '        if (ch == \'(\' || ch == \'[\' || ch == \'{\') st.push(ch);',
    '        else if (ch == \')\' || ch == \']\' || ch == \'}\') {',
    '            if (st.empty()) return false;      // Empty stack trap!',
    '            char top = st.top(); st.pop();',
    '            if (!matches(top, ch)) return false; // Mismatch trap!',
    '        }',
    '    }',
    '    return st.empty(); // Must be empty at end!',
    '}',
];

const PRESETS = [
    { label: '{[()]} (Valid)', expr: '{[()]}', kind: 'valid' },
    { label: '((a+b)*[c-d]) (Valid)', expr: '((a+b)*[c-d])', kind: 'valid' },
    { label: '{[(])} (Mismatch Trap)', expr: '{[(])}', kind: 'trap' },
    { label: '((a+b) (Unclosed Trap)', expr: '((a+b)', kind: 'trap' },
    { label: '{a+b]) (Empty Stack Trap)', expr: '{a+b])', kind: 'trap' },
];

const OPENERS = new Set(['(', '[', '{']);
const CLOSERS = { ')': '(', ']': '[', '}': '{' };

const QUICK_REF_ROWS = [
    {
        caseName: 'Valid Balanced',
        rule: 'Every closer matches top(), and stack ends empty',
    },
    {
        caseName: 'Mismatch Trap {[(])}',
        rule: "Closer ']' sees '(' on top instead of '[' -> false",
    },
    {
        caseName: 'Unclosed Trap ((a+b)',
        rule: "Loop ends with '(' still left on stack -> false",
    },
    {
        caseName: 'Empty Stack Trap {a+b])',
        rule: "Closer ']' arrives when stack is empty -> false",
    },
];

export default function BalancedParenthesesVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [expr, setExpr] = useState('{[()]}');
    const [charIdx, setCharIdx] = useState(0);
    const [stack, setStack] = useState([]);
    const [status, setStatus] = useState('running'); // 'running' | 'valid' | 'error'
    const [errorReason, setErrorReason] = useState('');

    const [traceLogs, setTraceLogs] = useState([
        'Loaded "{[()]}" (Valid). Click Step Char ▶ to push openers & match closers!',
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

    const resetExpr = (nextExpr = expr) => {
        setExpr(nextExpr);
        setCharIdx(0);
        setStack([]);
        setStatus('running');
        setErrorReason('');
        appendTrace(`Reset expression to "${nextExpr}".`);
    };

    const handleStep = () => {
        if (status !== 'running') {
            resetExpr();
            return;
        }
        if (charIdx >= expr.length) {
            if (stack.length === 0) {
                setStatus('valid');
                appendTrace('END OF STRING: Stack is empty -> BALANCED (true)!');
            } else {
                setStatus('error');
                setErrorReason(`Unclosed bracket '${stack[stack.length - 1]}' left on stack!`);
                appendTrace(`TRAP: End of string, but '${stack.join('')}' left unclosed on stack -> false!`);
            }
            return;
        }

        const ch = expr[charIdx];
        if (OPENERS.has(ch)) {
            const nextStack = [...stack, ch];
            setStack(nextStack);
            setCharIdx(charIdx + 1);
            appendTrace(`Read '${ch}' (opener) -> push('${ch}'). Stack: [${nextStack.join(', ')}]`);
        } else if (CLOSERS[ch]) {
            if (stack.length === 0) {
                setStatus('error');
                setErrorReason(`Closing '${ch}' arrived when stack is EMPTY!`);
                appendTrace(`TRAP: Read '${ch}' but stack is EMPTY -> false!`);
                return;
            }
            const top = stack[stack.length - 1];
            if (top !== CLOSERS[ch]) {
                setStatus('error');
                setErrorReason(`Wrong bracket type: '${ch}' cannot close '${top}'!`);
                appendTrace(`TRAP: Read '${ch}' but top is '${top}' (Mismatch!) -> false!`);
                return;
            }
            const nextStack = stack.slice(0, -1);
            setStack(nextStack);
            const nextIdx = charIdx + 1;
            setCharIdx(nextIdx);
            appendTrace(`Read '${ch}' -> matched & popped '${top}'!`);
            if (nextIdx >= expr.length && nextStack.length === 0) {
                setStatus('valid');
                appendTrace('END OF STRING: Stack is empty -> BALANCED (true)!');
            }
        } else {
            setCharIdx(charIdx + 1);
            appendTrace(`Read '${ch}' (non-bracket) -> skipped.`);
        }
    };

    const activeCppLine = status === 'valid' ? 14 : status === 'error' ? null : 7;
    const errorLine = status === 'error' ? 11 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 4.7
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Braces className="w-3.5 h-3.5" />
                        Balanced Parentheses (Bracket-Matching Stack)
                    </span>
                </div>
            </div>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ balanced_brackets.cpp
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
                        {CODE_LINES.map((line, index) => {
                            const lineNum = index + 1;
                            const isError = errorLine === lineNum;
                            const isActive = !isError && activeCppLine === lineNum;
                            return (
                                <div
                                    key={lineNum}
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
                        <span>Pos: {charIdx} / {expr.length}</span>
                        <span className={status === 'error' ? 'text-rose-400' : 'text-[#2DD4BF]'}>
                            {status.toUpperCase()}
                        </span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        {/* Presets */}
                        <div className="flex flex-wrap items-center gap-1.5">
                            {PRESETS.map((p) => (
                                <button
                                    key={p.expr}
                                    type="button"
                                    onClick={() => resetExpr(p.expr)}
                                    className={`font-mono text-[11px] px-2.5 py-1 rounded-lg border ${
                                        expr === p.expr
                                            ? p.kind === 'trap'
                                                ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                                : 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    {p.label}
                                </button>
                            ))}
                        </div>

                        {/* Step Controls */}
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={handleStep}
                                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                            >
                                <SkipForward className="w-3.5 h-3.5" />
                                {status === 'running' ? 'Step Char ▶' : 'Restart'}
                            </button>
                            <button
                                type="button"
                                onClick={() => resetExpr()}
                                className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Reset
                            </button>
                        </div>

                        {/* Expression Tape + Stack */}
                        <div className="flex flex-wrap gap-1.5">
                            {expr.split('').map((ch, idx) => (
                                <span
                                    key={`ex-${idx}`}
                                    className={`font-mono text-sm font-bold px-2.5 py-1.5 rounded-lg border ${
                                        idx === charIdx && status === 'running'
                                            ? 'border-amber-400 bg-amber-50 text-amber-800 dark:border-amber-400/40 dark:bg-amber-400/15 dark:text-amber-300'
                                            : idx < charIdx
                                              ? 'border-emerald-300 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF]/40 dark:bg-[#2DD4BF]/10 dark:text-[#2DD4BF]'
                                              : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                    }`}
                                >
                                    {ch}
                                </span>
                            ))}
                        </div>

                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2.5 flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5 font-mono text-xs">
                                <span className="text-[#475569] dark:text-[#94A3B8]">Stack:</span>
                                {stack.length === 0 ? (
                                    <span className="text-slate-400">[empty]</span>
                                ) : (
                                    stack.map((b, i) => (
                                        <span
                                            key={`sb-${i}`}
                                            className="px-2 py-0.5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                        >
                                            {b}
                                        </span>
                                    ))
                                )}
                            </div>
                            {status === 'valid' && (
                                <span className="font-mono text-xs font-bold text-[#047857] dark:text-[#2DD4BF]">
                                    ✓ BALANCED
                                </span>
                            )}
                            {status === 'error' && (
                                <span className="font-mono text-xs font-bold text-rose-600 dark:text-rose-300">
                                    ✗ {errorReason}
                                </span>
                            )}
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Case</span>
                            <span className="col-span-8">Stack Check</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.caseName} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.caseName}
                                    </span>
                                    <span className="col-span-8 text-[#475569] dark:text-[#94A3B8]">{row.rule}</span>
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
                            &gt;_ DSA Module 4.7 Balanced Parentheses Trace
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
