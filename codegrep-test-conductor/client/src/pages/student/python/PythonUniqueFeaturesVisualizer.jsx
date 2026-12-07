import React, { useState } from 'react';
import {
    AlertTriangle,
    BatteryCharging,
    Check,
    Copy,
    Globe,
    Sparkles,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    dynamic: [
        '# 1. Dynamic Typing: NO fixed type declaration needed!',
        'x = 10          # type(x) -> <class \'int\'>',
        'x = "Anshul"    # type(x) -> <class \'str\'>',
        'x = 3.14        # type(x) -> <class \'float\'>',
        'x = True        # type(x) -> <class \'bool\'>',
        '',
        '# 2. Significant Indentation (4 spaces instead of { })',
        'if score >= 50:',
        '    print("Pass!")',
        '    print("Certificate Unlocked!")',
    ],
    batteries: [
        '# Batteries Included: Powerful 1-liners!',
        'a, b = 10, 20',
        'a, b = b, a                 # Swap without temp!',
        'huge = 2 ** 100             # Arbitrary-precision ints!',
        'rev = "PYTHON"[::-1]        # "NOHTYP"',
        'import math',
        'root = math.sqrt(144)       # 12.0',
    ],
    platform: [
        '# Write Once, Run Anywhere (Windows / macOS / Linux)',
        '# Multi-Paradigm: Procedural | OOP | Functional',
        'nums = [1, 2, 3, 4]',
        '# Functional 1-liner:',
        'squares = [n * n for n in nums]  # [1, 4, 9, 16]',
    ],
};

const QUICK_REF_ROWS = [
    { feat: 'Simple English Syntax', detail: 'Minimal punctuation — reads like pseudocode' },
    { feat: 'Dynamically Typed', detail: 'Variables hold any type (`x = 10` then `x = "Hi"`)' },
    { feat: 'Significant Indentation', detail: '4 spaces define blocks instead of `{ }` curly braces' },
    { feat: 'Interpreted & Portable', detail: 'Same `.py` runs via PVM on Windows, macOS, and Linux' },
    { feat: 'Batteries Included', detail: 'Rich standard library (`math`, `random`) + PyPI ecosystem' },
    { feat: 'Multi-Paradigm', detail: 'Supports Procedural, Object-Oriented, and Functional styles' },
];

const DYNAMIC_PRESETS = [
    { val: '10', type: "<class 'int'>", line: 2 },
    { val: '"Anshul"', type: "<class 'str'>", line: 3 },
    { val: '3.14', type: "<class 'float'>", line: 4 },
    { val: 'True', type: "<class 'bool'>", line: 5 },
];

const PARADIGMS = {
    procedural: ['res = []', 'for n in [1, 2, 3, 4]:', '    res.append(n * n)'],
    oop: ['class Squarer:', '    def run(self, nums):', '        return [n * n for n in nums]'],
    functional: ['squares = list(map(lambda n: n * n, [1, 2, 3, 4]))'],
};

export default function PythonUniqueFeaturesVisualizer() {
    const [activeTab, setActiveTab] = useState('dynamic'); // 'dynamic' | 'batteries' | 'platform'
    const [copied, setCopied] = useState(false);

    // Tab 1
    const [dynIdx, setDynIdx] = useState(0);
    const [indented, setIndented] = useState(true);

    // Tab 2
    const [swapPair, setSwapPair] = useState([10, 20]);
    const [magicResult, setMagicResult] = useState('Click any 1-line superpower below!');

    // Tab 3
    const [osName, setOsName] = useState('Windows');
    const [paradigm, setParadigm] = useState('functional');

    const [traceLogs, setTraceLogs] = useState([
        'Python 6 Superpowers loaded. Click sticky-note values or toggle indentation!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const codeLines = TAB_CODES[activeTab];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const activeLine =
        activeTab === 'dynamic'
            ? !indented
                ? 9
                : DYNAMIC_PRESETS[dynIdx].line
            : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Pill Bar (3 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 1.2
                    </span>
                    {[
                        { id: 'dynamic', label: '1. Dynamic Typing & Indentation Sandbox', icon: <Sparkles className="w-3.5 h-3.5" /> },
                        { id: 'batteries', label: '2. Python Superpower Toys (Batteries Included)', icon: <BatteryCharging className="w-3.5 h-3.5" /> },
                        { id: 'platform', label: '3. Cross-Platform & Multi-Paradigm', icon: <Globe className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                appendTrace(`Switched to ${tab.label}.`);
                            }}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                                activeTab === tab.id
                                    ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                            }`}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS Python 3 Code */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ unique_features.py</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B1416] text-[#2DD4BF] border border-[#1E2E33]">
                                Python 3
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
                            const isError = activeTab === 'dynamic' && !indented && lineNum === activeLine;
                            const isActive = !(activeTab === 'dynamic' && !indented) && lineNum === activeLine;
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
                    {activeTab === 'dynamic' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            {/* Toy A: Dynamic Typing Sticky Note */}
                            <div className="pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="text-xs font-bold uppercase tracking-wider text-[#134E4A] dark:text-[#2DD4BF] mb-2">
                                    Toy A: Smart Sticky-Note Variable (Dynamic Typing)
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5 mb-2">
                                    {DYNAMIC_PRESETS.map((p, idx) => (
                                        <button
                                            key={p.val}
                                            type="button"
                                            onClick={() => {
                                                setDynIdx(idx);
                                                appendTrace(`x = ${p.val} -> type(x) automatically changed to ${p.type}!`);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold ${
                                                dynIdx === idx
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            x = {p.val}
                                        </button>
                                    ))}
                                </div>
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] px-3 py-2 text-xs font-mono flex flex-wrap justify-between gap-2">
                                    <span>
                                        RAM Box <b>x</b> = <b>{DYNAMIC_PRESETS[dynIdx].val}</b>
                                    </span>
                                    <span>
                                        type(x) = <b>{DYNAMIC_PRESETS[dynIdx].type}</b>
                                    </span>
                                </div>
                            </div>

                            {/* Toy B: Indentation Block Highlighter */}
                            <div>
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                    <div className="text-xs font-bold uppercase tracking-wider text-[#134E4A] dark:text-[#2DD4BF]">
                                        Toy B: Indentation Block (No &#123; &#125; Curly Braces!)
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = !indented;
                                            setIndented(next);
                                            appendTrace(
                                                next
                                                    ? '4 Spaces ON: print statements cleanly grouped inside `if` block!'
                                                    : '0 Spaces TRAP: IndentationError: expected an indented block!'
                                            );
                                        }}
                                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold ${
                                            indented
                                                ? 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300'
                                                : 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                        }`}
                                    >
                                        <AlertTriangle className="w-3.5 h-3.5" />
                                        {indented ? 'Break Indentation (0 Spaces)' : 'Fix Indentation (4 Spaces)'}
                                    </button>
                                </div>
                                <div
                                    className={`rounded-lg border p-2.5 text-xs font-mono ${
                                        indented
                                            ? 'border-[#047857] bg-[#ECFDF5]/60 text-[#047857] dark:bg-[#0D181B] dark:text-[#2DD4BF]'
                                            : 'border-rose-400 bg-rose-50/70 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300'
                                    }`}
                                >
                                    <div>if score &gt;= 50:</div>
                                    <div className={indented ? 'pl-6 font-bold' : 'font-bold'}>
                                        {indented ? '····print("Pass!")' : 'print("Pass!")  <-- IndentationError!'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'batteries' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center gap-1.5 mb-3">
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = [swapPair[1], swapPair[0]];
                                        setSwapPair(next);
                                        setMagicResult(`a, b = b, a -> a=${next[0]}, b=${next[1]} (no temp variable!)`);
                                        appendTrace(`Swapped in 1 line: a=${next[0]}, b=${next[1]}.`);
                                    }}
                                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    1. Swap (a, b = b, a)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const big = '1267650600228229401496703205376';
                                        setMagicResult(`2 ** 100 = ${big} (Zero overflow!)`);
                                        appendTrace(`2 ** 100 = ${big} (31 exact digits!).`);
                                    }}
                                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    2. Giant 2 ** 100
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setMagicResult('"py" in "python" -> True | "PYTHON"[::-1] -> "NOHTYP"');
                                        appendTrace('Membership & Slicing: "py" in "python" == True, "PYTHON"[::-1] == "NOHTYP".');
                                    }}
                                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    3. in &amp; [::-1]
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setMagicResult('math.sqrt(144) -> 12.0 | random.choice(["Win", "Bonus"]) -> "Win"');
                                        appendTrace('Batteries Included: math.sqrt(144) = 12.0!');
                                    }}
                                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    4. import math, random
                                </button>
                            </div>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-3 text-xs font-mono font-bold break-all">
                                {magicResult}
                            </div>
                        </div>
                    )}

                    {activeTab === 'platform' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex items-center gap-1.5 text-xs font-mono">
                                    {['Windows', 'macOS', 'Linux'].map((os) => (
                                        <button
                                            key={os}
                                            type="button"
                                            onClick={() => {
                                                setOsName(os);
                                                appendTrace(`Running untouched app.py on ${os} via PVM!`);
                                            }}
                                            className={`px-2.5 py-1 rounded border ${
                                                osName === os
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] font-bold'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {os}
                                        </button>
                                    ))}
                                </div>
                                <span className="text-[11px] font-mono font-bold text-[#047857] dark:text-[#2DD4BF]">
                                    app.py → PVM ({osName})
                                </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 mb-2 text-xs font-mono">
                                {[
                                    { id: 'procedural', label: 'Procedural' },
                                    { id: 'oop', label: 'OOP Class' },
                                    { id: 'functional', label: 'Functional 1-Liner' },
                                ].map((p) => (
                                    <button
                                        key={p.id}
                                        type="button"
                                        onClick={() => setParadigm(p.id)}
                                        className={`px-2.5 py-1 rounded border ${
                                            paradigm === p.id
                                                ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] font-bold dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                : 'border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {p.label}
                                    </button>
                                ))}
                            </div>

                            <pre className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] p-2.5 text-xs font-mono">
                                {PARADIGMS[paradigm].join('\n')}
                            </pre>
                        </div>
                    )}

                    {/* Compact Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Superpower</th>
                                    <th className="px-3 py-1.5 font-semibold">Why Beginners Love It</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.feat}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.feat}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.detail}</td>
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
