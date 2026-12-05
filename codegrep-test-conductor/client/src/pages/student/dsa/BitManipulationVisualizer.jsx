import React, { useState } from 'react';
import {
    Check,
    Copy,
    Cpu,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '// O(1) Bit Manipulation Recipes',
    'bool getBit(int n, int i)   { return (n >> i) & 1; }',
    'int  setBit(int n, int i)   { return n | (1 << i); }',
    'int  clearBit(int n, int i) { return n & ~(1 << i); }',
    'int  toggleBit(int n, int i){ return n ^ (1 << i); }',
    '',
    '// Power of 2 Check: 8 (1000) & 7 (0111) == 0!',
    'bool isPowerOfTwo(int n) {',
    '    return (n > 0) && ((n & (n - 1)) == 0);',
    '}',
];

const QUICK_REF_ROWS = [
    { recipe: 'Get i-th Bit', formula: '(n >> i) & 1' },
    { recipe: 'Set i-th Bit', formula: 'n | (1 << i)' },
    { recipe: 'Clear i-th Bit', formula: 'n & ~(1 << i)' },
    { recipe: 'Toggle i-th Bit', formula: 'n ^ (1 << i)' },
    { recipe: 'Power of 2 Check', formula: '(n > 0) && ((n & (n - 1)) == 0)' },
];

const BIT_WEIGHTS = [128, 64, 32, 16, 8, 4, 2, 1];

export default function BitManipulationVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [num, setNum] = useState(8); // 00001000
    const [bitIdx, setBitIdx] = useState(3);
    const [lastOp, setLastOp] = useState('Power of 2 Check');

    const [traceLogs, setTraceLogs] = useState([
        '8-Bit Register loaded with N = 8 (00001000). Click any bit switch or recipe!',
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

    const isPow2 = num > 0 && (num & (num - 1)) === 0;
    const binStr = (num & 0xff).toString(2).padStart(8, '0');

    const runRecipe = (op) => {
        setLastOp(op);
        if (op === 'get') {
            const bit = (num >> bitIdx) & 1;
            appendTrace(`Get bit ${bitIdx}: (${num} >> ${bitIdx}) & 1 = ${bit}`);
        } else if (op === 'set') {
            const next = (num | (1 << bitIdx)) & 0xff;
            setNum(next);
            appendTrace(`Set bit ${bitIdx}: ${num} | (1 << ${bitIdx}) = ${next} (${next.toString(2).padStart(8, '0')})`);
        } else if (op === 'clear') {
            const next = (num & ~(1 << bitIdx)) & 0xff;
            setNum(next);
            appendTrace(`Clear bit ${bitIdx}: ${num} & ~(1 << ${bitIdx}) = ${next} (${next.toString(2).padStart(8, '0')})`);
        } else if (op === 'toggle') {
            const next = (num ^ (1 << bitIdx)) & 0xff;
            setNum(next);
            appendTrace(`Toggle bit ${bitIdx}: ${num} ^ (1 << ${bitIdx}) = ${next} (${next.toString(2).padStart(8, '0')})`);
        } else if (op === 'pow2') {
            appendTrace(
                `Power of 2 Check on ${num}: ${num} & ${num - 1} = ${num & (num - 1)} -> ${
                    isPow2 ? 'TRUE (exactly one 1-bit!)' : 'FALSE'
                }`
            );
        }
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 10.2
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Cpu className="w-3.5 h-3.5" />
                        Bit Manipulation (8-Bit LED Switches &amp; O(1) Recipes)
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ bit_recipes.cpp</span>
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
                                <span className={line.includes('n & (n - 1)') ? 'text-[#2DD4BF]' : ''}>{line || ' '}</span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <div className="text-xs font-mono">
                                Decimal N = <b className="text-sm text-[#134E4A] dark:text-[#2DD4BF]">{num}</b> | Binary:{' '}
                                <b>{binStr}</b>
                            </div>
                            <div className="flex items-center gap-2 text-xs font-mono">
                                <label className="flex items-center gap-1">
                                    bit i:
                                    <select
                                        value={bitIdx}
                                        onChange={(e) => setBitIdx(Number(e.target.value))}
                                        className="px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    >
                                        {[7, 6, 5, 4, 3, 2, 1, 0].map((b) => (
                                            <option key={b} value={b}>
                                                {b}
                                            </option>
                                        ))}
                                    </select>
                                </label>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setNum(8);
                                        setBitIdx(3);
                                        appendTrace('Reset N = 8 (00001000).');
                                    }}
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                </button>
                            </div>
                        </div>

                        {/* 8-Bit LED Register */}
                        <div className="grid grid-cols-8 gap-1.5 mb-3">
                            {BIT_WEIGHTS.map((weight, idx) => {
                                const bitPos = 7 - idx;
                                const isOn = ((num >> bitPos) & 1) === 1;
                                const isTarget = bitPos === bitIdx;
                                return (
                                    <button
                                        key={bitPos}
                                        type="button"
                                        onClick={() => {
                                            setBitIdx(bitPos);
                                            const next = (num ^ (1 << bitPos)) & 0xff;
                                            setNum(next);
                                            appendTrace(`Clicked bit ${bitPos} -> N = ${next}.`);
                                        }}
                                        className={`rounded-lg border p-1.5 text-center transition-all ${
                                            isOn
                                                ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] dark:border-[#2DD4BF]'
                                                : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0D181B]'
                                        } ${isTarget ? 'ring-2 ring-amber-400' : ''}`}
                                    >
                                        <div className="text-[9px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                            b{bitPos} ({weight})
                                        </div>
                                        <div className="text-sm font-mono font-bold mt-0.5">{isOn ? 1 : 0}</div>
                                    </button>
                                );
                            })}
                        </div>

                        {/* 1-Click Recipes */}
                        <div className="flex flex-wrap items-center gap-1.5 mb-2">
                            <button
                                type="button"
                                onClick={() => runRecipe('get')}
                                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                            >
                                Get Bit ({bitIdx})
                            </button>
                            <button
                                type="button"
                                onClick={() => runRecipe('set')}
                                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                            >
                                Set Bit ({bitIdx})
                            </button>
                            <button
                                type="button"
                                onClick={() => runRecipe('clear')}
                                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                            >
                                Clear Bit ({bitIdx})
                            </button>
                            <button
                                type="button"
                                onClick={() => runRecipe('toggle')}
                                className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                            >
                                Toggle Bit ({bitIdx})
                            </button>
                            <button
                                type="button"
                                onClick={() => runRecipe('pow2')}
                                className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                                    isPow2
                                        ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/40 dark:text-emerald-300'
                                        : 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300'
                                }`}
                            >
                                Power of 2? ({isPow2 ? 'YES' : 'NO'})
                            </button>
                        </div>

                        <div className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8]">
                            Last: <b>{lastOp}</b> | <code className="font-mono">n &amp; (n - 1)</code> ={' '}
                            <b>{num & (num - 1)}</b>
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Recipe</th>
                                    <th className="px-3 py-1.5 font-semibold">O(1) Formula</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.recipe}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.recipe}</td>
                                        <td className="px-3 py-1.5 font-mono text-[#475569] dark:text-[#94A3B8]">{row.formula}</td>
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
