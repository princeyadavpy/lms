import React, { useState } from 'react';
import {
    AlertTriangle,
    Binary,
    Check,
    Copy,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '// Bitwise Operators on A = 12 (1100), B = 10 (1010)',
    'int andRes = A & B;  // 8  (1000) — both 1',
    'int orRes  = A | B;  // 14 (1110) — either 1',
    'int xorRes = A ^ B;  // 6  (0110) — different bits! (x^x = 0)',
    'int lShift = A << 1; // 24 (x2)',
    'int rShift = A >> 1; // 6  (/2)',
    '',
    '// TRAP: & has LOWER precedence than == in C++!',
    '// Always write: (n & 1) == 0, NOT n & 1 == 0',
];

const QUICK_REF_ROWS = [
    { op: '& (AND) / | (OR)', rule: '1 & 1 = 1; 1 | 0 = 1 (masking & setting)' },
    { op: '^ (XOR)', rule: 'Same bits cancel (x ^ x = 0, x ^ 0 = x) -> finds Single Unique Element!' },
    { op: '<< / >> (Shifts)', rule: '<< 1 multiplies by 2; >> 1 divides by 2' },
    { op: 'Precedence Trap', detail: '(n & 1) == 0 requires parentheses because == binds tighter than &' },
];

export default function BitwiseOperatorsVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [aVal, setAVal] = useState(12);
    const [bVal, setBVal] = useState(10);
    const [op, setOp] = useState('&');
    const [precTrap, setPrecTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Bit Truth Machine loaded: A=12 (00001100), B=10 (00001010).',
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

    let result = 0;
    if (op === '&') result = aVal & bVal;
    else if (op === '|') result = aVal | bVal;
    else if (op === '^') result = aVal ^ bVal;
    else if (op === '~') result = (~aVal) & 0xff;
    else if (op === '<<') result = (aVal << 1) & 0xff;
    else if (op === '>>') result = aVal >> 1;

    const toBin = (v) => (v & 0xff).toString(2).padStart(8, '0');

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 10.3
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Binary className="w-3.5 h-3.5" />
                        Bitwise Operators (&amp;, |, ^, ~, &lt;&lt;, &gt;&gt;)
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ bitwise_ops.cpp</span>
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

                    <pre className="p-3 text-[11.5px] leading-5 font-mono overflow-x-auto text-slate-200 flex-1">
                        {CODE_LINES.map((line, i) => (
                            <div key={i} className="flex gap-3">
                                <span className="w-4 text-right select-none text-slate-600">{i + 1}</span>
                                <span className={line.includes('TRAP') ? 'text-amber-300' : ''}>{line || ' '}</span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                            <div className="flex flex-wrap items-center gap-1">
                                {['&', '|', '^', '~', '<<', '>>'].map((sym) => (
                                    <button
                                        key={sym}
                                        type="button"
                                        onClick={() => {
                                            setOp(sym);
                                            setPrecTrap(false);
                                            appendTrace(`Selected operator "${sym}".`);
                                        }}
                                        className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold ${
                                            op === sym
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {sym}
                                    </button>
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    const next = !precTrap;
                                    setPrecTrap(next);
                                    appendTrace(
                                        next
                                            ? 'TRAP: In C++, `n & 1 == 0` parses as `n & (1 == 0)` = `n & 0` = 0 ALWAYS! Wrap `(n & 1) == 0`!'
                                            : 'Hid precedence trap.'
                                    );
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-400/15 dark:text-amber-300"
                            >
                                <AlertTriangle className="w-3.5 h-3.5" /> Precedence Trap
                            </button>
                        </div>

                        {precTrap && (
                            <div className="mb-2.5 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-400/15 p-2 text-xs text-rose-800 dark:text-rose-300 font-mono">
                                <b>C++ Precedence Bug:</b> <code className="font-bold">n &amp; 1 == 0</code> evaluates{' '}
                                <code className="font-bold">n &amp; (1 == 0)</code> → <code className="font-bold">n &amp; 0 = 0</code>!
                                Always write <code className="font-bold">(n &amp; 1) == 0</code>.
                            </div>
                        )}

                        {/* 2-Row Bit Truth Machine */}
                        <div className="space-y-1.5 font-mono text-xs">
                            <div className="flex items-center justify-between rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/60 dark:bg-[#0D181B] px-3 py-1.5">
                                <span>
                                    A = <b>{aVal}</b>
                                </span>
                                <div className="flex gap-1">
                                    {toBin(aVal)
                                        .split('')
                                        .map((b, i) => (
                                            <button
                                                key={i}
                                                type="button"
                                                onClick={() => setAVal((v) => (v ^ (1 << (7 - i))) & 0xff)}
                                                className={`w-6 h-6 rounded text-xs font-bold ${
                                                    b === '1'
                                                        ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                        : 'bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                                }`}
                                            >
                                                {b}
                                            </button>
                                        ))}
                                </div>
                            </div>

                            {op !== '~' && op !== '<<' && op !== '>>' && (
                                <div className="flex items-center justify-between rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/60 dark:bg-[#0D181B] px-3 py-1.5">
                                    <span>
                                        B = <b>{bVal}</b>
                                    </span>
                                    <div className="flex gap-1">
                                        {toBin(bVal)
                                            .split('')
                                            .map((b, i) => (
                                                <button
                                                    key={i}
                                                    type="button"
                                                    onClick={() => setBVal((v) => (v ^ (1 << (7 - i))) & 0xff)}
                                                    className={`w-6 h-6 rounded text-xs font-bold ${
                                                        b === '1'
                                                            ? 'bg-amber-500 text-white'
                                                            : 'bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                                    }`}
                                                >
                                                    {b}
                                                </button>
                                            ))}
                                    </div>
                                </div>
                            )}

                            <div className="flex items-center justify-between rounded-lg border border-[#047857] bg-[#ECFDF5] dark:bg-[#134E4A] dark:border-[#2DD4BF] px-3 py-1.5 font-bold">
                                <span>
                                    Result ({op === '~' || op === '<<' || op === '>>' ? `${op} A` : `A ${op} B`}) = {result}
                                </span>
                                <span className="tracking-widest">{toBin(result)}</span>
                            </div>
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Operator</th>
                                    <th className="px-3 py-1.5 font-semibold">Rule</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.op}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.op}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                                            {row.rule || row.detail}
                                        </td>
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
