import React, { useState } from 'react';
import {
    AlertTriangle,
    BookOpen,
    Check,
    Copy,
    Eye,
    Hash,
    Play,
    RotateCcw,
    Terminal,
    Wrench,
} from 'lucide-react';

const TAB_CODES = {
    xray: [
        '# Full-line comment (Ignored by Python)',
        'price = 100',
        'tax = 18',
        'total = price + tax   # Inline comment (Ignored)',
        'tag = "#Python"       # Inside quotes = REAL string!',
        'print(total, tag)',
    ],
    docstring: [
        '# Stacked # comments:',
        '# Author: Anshul | Purpose: Bonus calculator',
        'def calculate_bonus(salary):',
        '    """Calculates 10% festival bonus."""',
        '    return salary * 0.10',
        '',
        'print(calculate_bonus.__doc__)',
    ],
    debug: [
        'print("Step 1: Loading data...")',
        'x = 10',
        'print(10 / 0)  # Buggy line! Toggle # to disable',
        'print("Step 2: Finished cleanly!")',
    ],
};

const QUICK_REF_ROWS = [
    { syntax: '# Full-Line', detail: 'Entire line ignored by Python (0 ms runtime cost)' },
    { syntax: 'code  # Inline', detail: 'Code before # runs; note after # is ignored' },
    { syntax: 'Stacked #', detail: 'Multi-line notes (Python has no /* ... */)' },
    { syntax: '"""Docstring"""', detail: 'First line inside def/class; readable via help() & __doc__' },
    { syntax: 'Ctrl + /', detail: 'Shortcut in VS Code to comment/uncomment lines' },
];

export default function PythonCommentsVisualizer() {
    const [activeTab, setActiveTab] = useState('xray'); // 'xray' | 'docstring' | 'debug'
    const [copied, setCopied] = useState(false);

    // Tab 1: X-Ray
    const [xrayStep, setXrayStep] = useState(0); // 0..6
    const [xrayMode, setXrayMode] = useState(true);

    // Tab 2: Docstrings
    const [docMode, setDocMode] = useState('docstring'); // 'stacked' | 'docstring'
    const [docTrap, setDocTrap] = useState(false);
    const [docOutput, setDocOutput] = useState('Click "Run help()" or "Print __doc__"!');

    // Tab 3: Comment-Out Debugging
    const [line3Commented, setLine3Commented] = useState(false);
    const [goodStyle, setGoodStyle] = useState(true);

    const [traceLogs, setTraceLogs] = useState([
        'X-Ray Goggles ready! Step through lines to see # comments turn into Ghost Ink!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const codeLines =
        activeTab === 'debug'
            ? [
                  'print("Step 1: Loading data...")',
                  'x = 10',
                  line3Commented ? '# print(10 / 0)  # Disabled safely!' : 'print(10 / 0)  # Buggy line!',
                  'print("Step 2: Finished cleanly!")',
              ]
            : TAB_CODES[activeTab];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const advanceXray = () => {
        if (xrayStep >= 6) {
            setXrayStep(0);
            appendTrace('Reset X-Ray stepper.');
            return;
        }
        const next = xrayStep + 1;
        setXrayStep(next);
        if (next === 1) appendTrace('Line 1 (# comment): IGNORED by Python (0 ms).');
        if (next === 2) appendTrace('Line 2: Stored price = 100.');
        if (next === 3) appendTrace('Line 3: Stored tax = 18.');
        if (next === 4) appendTrace('Line 4: Computed total = 118; ignored `# Inline comment`.');
        if (next === 5) appendTrace('Line 5: KEPT tag = "#Python"! # inside quotes is real text, NOT a comment!');
        if (next === 6) appendTrace('Line 6: Printed `118 #Python`.');
    };

    const activeLine =
        docTrap
            ? 4
            : activeTab === 'xray' && xrayStep > 0
            ? xrayStep
            : activeTab === 'debug' && !line3Commented
            ? 3
            : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Pill Bar (3 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 1.6
                    </span>
                    {[
                        { id: 'xray', label: '1. Single-Line (#) & Inline Comment Lab', icon: <Hash className="w-3.5 h-3.5" /> },
                        { id: 'docstring', label: '2. Multi-Line Notes & Docstrings (""" """)', icon: <BookOpen className="w-3.5 h-3.5" /> },
                        { id: 'debug', label: '3. Comment-Out Debugging & Clean Code', icon: <Wrench className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setDocTrap(false);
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
                {/* Left Column: macOS Code */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ comments_demo.py</span>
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
                            const isError = (docTrap || (activeTab === 'debug' && !line3Commented)) && lineNum === activeLine;
                            const isActive = !isError && lineNum === activeLine;
                            const isGhost = activeTab === 'xray' && xrayMode && line.trim().startsWith('#');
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
                                    className={`flex items-start px-3 py-0.5 ${isGhost ? 'opacity-40' : ''}`}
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
                    {activeTab === 'xray' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={advanceXray}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3.5 h-3.5" />
                                        {xrayStep >= 6 ? 'Reset' : `Step Line (${xrayStep}/6)`}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setXrayMode((x) => !x)}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <Eye className="w-3.5 h-3.5" /> {xrayMode ? 'X-Ray ON' : 'X-Ray OFF'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setXrayStep(0)}
                                        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                                <div className="rounded-lg border border-slate-300 dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] p-2.5">
                                    <div className="text-[10px] uppercase font-bold text-slate-500">Ghost Ink (Ignored)</div>
                                    <div className="mt-1"># Full-line &amp; inline comments</div>
                                </div>
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5">
                                    <div className="text-[10px] uppercase font-bold">Kept! Inside Quotes = String</div>
                                    <div className="mt-1 font-bold">tag = &quot;#Python&quot;</div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'docstring' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="inline-flex rounded-lg p-0.5 bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] text-xs font-mono">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setDocMode('stacked');
                                            setDocTrap(false);
                                        }}
                                        className={`px-2 py-1 rounded ${
                                            docMode === 'stacked'
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] font-bold'
                                                : 'text-slate-600 dark:text-slate-300'
                                        }`}
                                    >
                                        Stacked #
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setDocMode('docstring');
                                            setDocTrap(false);
                                        }}
                                        className={`px-2 py-1 rounded ${
                                            docMode === 'docstring'
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] font-bold'
                                                : 'text-slate-600 dark:text-slate-300'
                                        }`}
                                    >
                                        &quot;&quot;&quot;Docstring&quot;&quot;&quot;
                                    </button>
                                </div>

                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setDocTrap(false);
                                            const out = 'Calculates 10% festival bonus.';
                                            setDocOutput(`help(calculate_bonus) -> "${out}"`);
                                            appendTrace(`help(calculate_bonus) printed: "${out}"`);
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Run help() / __doc__
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setDocTrap(true);
                                            setDocOutput('IndentationError: expected an indented block after def!');
                                            appendTrace('TRAP: Misaligned """Docstring""" inside def -> IndentationError!');
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300"
                                    >
                                        <AlertTriangle className="w-3.5 h-3.5" /> Misaligned Trap
                                    </button>
                                </div>
                            </div>

                            <div
                                className={`rounded-lg border p-2.5 text-xs font-mono font-bold ${
                                    docTrap
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {docOutput}
                            </div>
                        </div>
                    )}

                    {activeTab === 'debug' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !line3Commented;
                                        setLine3Commented(next);
                                        appendTrace(
                                            next
                                                ? 'Ctrl + / toggled! Line 3 commented out -> ZeroDivisionError gone!'
                                                : 'Uncommented Line 3 -> ZeroDivisionError: division by zero!'
                                        );
                                    }}
                                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    {line3Commented ? 'Uncomment Line 3 (Ctrl+/)' : '# Comment Out Line 3 (Ctrl+/)'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setGoodStyle((g) => !g)}
                                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    {goodStyle ? 'Show Noisy Comment ❌' : 'Show Clean "Why" Comment ✅'}
                                </button>
                            </div>

                            <div
                                className={`rounded-lg border p-2.5 mb-2 text-xs font-mono font-bold ${
                                    line3Commented
                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                        : 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300'
                                }`}
                            >
                                {line3Commented
                                    ? 'Run Result: Step 1: Loading data... -> Step 2: Finished cleanly!'
                                    : 'CRASH: ZeroDivisionError: division by zero on Line 3!'}
                            </div>

                            <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] p-2 text-xs font-mono">
                                {goodStyle
                                    ? '✅ Good (Explains WHY): x = x + 1  # include admin user in seat count'
                                    : '❌ Noisy (Repeats code): x = x + 1  # add 1 to x'}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Comment Style</th>
                                    <th className="px-3 py-1.5 font-semibold">Python Behavior</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.syntax}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.syntax}</td>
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
