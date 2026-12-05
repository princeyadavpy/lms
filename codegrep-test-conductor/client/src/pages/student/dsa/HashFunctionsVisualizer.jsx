import React, { useState } from 'react';
import {
    AlertTriangle,
    Calculator,
    Check,
    Copy,
    Terminal,
    Type,
} from 'lucide-react';

const TAB_CODES = {
    divmult: [
        '#include <cmath>',
        'using namespace std;',
        '',
        '// 1) Division Method (prefer Prime M!)',
        'int divHash(int k, int M) { return k % M; }',
        '',
        '// 2) Multiplication Method (Knuth A = 0.618033)',
        'int multHash(int k, int M) {',
        '    double frac = (k * 0.618033) - floor(k * 0.618033);',
        '    return (int)floor(M * frac);',
        '}',
    ],
    string: [
        '#include <string>',
        'using namespace std;',
        '',
        '// BAD: ASCII Sum -> "CAT" == "ACT" == 216 (Collision!)',
        '// GOOD: Polynomial Rolling Hash (base = 31)',
        'long long polyHash(const string& s, int M) {',
        '    long long h = 0;',
        '    for (char c : s) h = (h * 31 + c) % M;',
        '    return h;',
        '}',
    ],
};

const SAMPLE_KEYS = [10, 12, 14, 16, 18, 20];

const QUICK_REF_ROWS = [
    {
        method: 'Division (k % M)',
        rule: 'Use Prime M (e.g., 7, 11) to avoid even-number clustering',
    },
    {
        method: 'Multiplication',
        rule: 'floor(M * ((k * 0.618) mod 1)) — less sensitive to M',
    },
    {
        method: 'Polynomial Rolling Hash',
        rule: 'Weights position (× 31ⁱ) so anagrams ("CAT" vs "ACT") do NOT collide',
    },
];

export default function HashFunctionsVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('divmult');
    const [copied, setCopied] = useState(false);

    // Tab 1
    const [tableM, setTableM] = useState(7); // 7 (Prime) vs 8 (Even)
    const [keyVal, setKeyVal] = useState(20);

    // Tab 2
    const [strInput, setStrInput] = useState('CAT');
    const [anagramTrap, setAnagramTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Division vs Multiplication Hash loaded. Compare Prime M=7 vs Even M=8!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
        if (onLog) onLog(msg);
    };

    const codeLines = TAB_CODES[activeTab];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const divRes = keyVal % tableM;
    const multFrac = (keyVal * 0.618033) % 1;
    const multRes = Math.floor(tableM * multFrac);

    const polyHash = (s) => {
        let h = 0;
        for (let i = 0; i < s.length; i++) {
            h = (h * 31 + s.charCodeAt(i)) % 1000000007;
        }
        return h;
    };

    const asciiSum = (s) => s.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 8.2
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => setActiveTab('divmult')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'divmult'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Calculator className="w-3.5 h-3.5" />
                            1. Division &amp; Multiplication Methods
                        </button>
                        <button
                            type="button"
                            onClick={() => setActiveTab('string')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'string'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Type className="w-3.5 h-3.5" />
                            2. String Polynomial Rolling Hash
                        </button>
                    </div>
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
                                &gt;_ hash_functions.cpp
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
                        {codeLines.map((line, index) => {
                            const lineNum = index + 1;
                            const isActive = activeTab === 'divmult' ? lineNum === 5 || lineNum === 10 : lineNum === 8;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isActive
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
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'divmult' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTableM(7);
                                            appendTrace('Prime M = 7: Even keys [10,12,14,16,18,20] spread across 6 distinct slots!');
                                        }}
                                        className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                            tableM === 7
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        Prime M = 7 (Good)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTableM(8);
                                            appendTrace('Even M = 8: Even keys ONLY hit even slots [0,2,4,6] — 50% of table wasted!');
                                        }}
                                        className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                            tableM === 8
                                                ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                                : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        Even M = 8 (Bad Pattern)
                                    </button>
                                </div>

                                <label className="text-xs font-semibold flex items-center gap-1.5">
                                    <span>Key:</span>
                                    <input
                                        type="number"
                                        value={keyVal}
                                        onChange={(e) => setKeyVal(Number(e.target.value) || 0)}
                                        className="w-16 px-2 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] font-mono text-xs"
                                    />
                                </label>
                            </div>

                            <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2.5">
                                    <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">Division</div>
                                    <div className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                        {keyVal} % {tableM} = {divRes}
                                    </div>
                                </div>
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2.5">
                                    <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">Multiplication</div>
                                    <div className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                        floor({tableM} × {multFrac.toFixed(3)}) = {multRes}
                                    </div>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-1.5 font-mono text-[11px]">
                                {SAMPLE_KEYS.map((k) => (
                                    <span
                                        key={k}
                                        className="px-2 py-1 rounded-md border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416]"
                                    >
                                        {k} → [{k % tableM}]
                                    </span>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5">
                                    {['CAT', 'ACT', 'TAC'].map((w) => (
                                        <button
                                            key={w}
                                            type="button"
                                            onClick={() => {
                                                setStrInput(w);
                                                appendTrace(`"${w}": ASCII Sum = ${asciiSum(w)}, PolyHash = ${polyHash(w)}.`);
                                            }}
                                            className={`font-mono text-xs px-2.5 py-1 rounded-lg border ${
                                                strInput === w
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            &quot;{w}&quot;
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setAnagramTrap((t) => !t)}
                                    className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border ${
                                        anagramTrap
                                            ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    Anagrams Collide Trap
                                </button>
                            </div>

                            <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
                                <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5">
                                    <div className="text-[11px] text-rose-700 dark:text-rose-300">ASCII Sum (Naive)</div>
                                    <div className="font-bold">
                                        &quot;CAT&quot; = {asciiSum('CAT')} | &quot;ACT&quot; = {asciiSum('ACT')} (SAME!)
                                    </div>
                                </div>
                                <div className="rounded-xl border border-emerald-300 dark:border-emerald-400/30 bg-[#ECFDF5] dark:bg-emerald-400/15 p-2.5">
                                    <div className="text-[11px] text-[#047857] dark:text-emerald-300">
                                        Polynomial Hash (× 31)
                                    </div>
                                    <div className="font-bold">
                                        &quot;{strInput}&quot; → {polyHash(strInput)} (UNIQUE!)
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Method</span>
                            <span className="col-span-8">Key Insight</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.method} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.method}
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
                            &gt;_ DSA Module 8.2 Hash Functions Trace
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
