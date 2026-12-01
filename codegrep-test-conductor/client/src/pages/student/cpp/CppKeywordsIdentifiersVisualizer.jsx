import React, { useState, useMemo } from 'react';
import {
    Copy,
    Check,
    Terminal,
    Tag,
    CheckCircle2,
    XCircle,
    AlertTriangle,
    Sparkles,
    Search
} from 'lucide-react';

// ─── Synchronized Reference C++ Program ───────────────────────────────────────
const REF_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int main() {',
    "    int studentAge = 20;          // 'int' = keyword, 'studentAge' = valid identifier",
    "    double _maxScore = 98.5;      // '_' start is allowed!",
    "    const int TOTAL_DAYS = 7;     // 'const' = keyword, 'TOTAL_DAYS' = constant identifier",
    "    int studentage = 25;          // Case-sensitive: different from 'studentAge'!",
    '',
    '    cout << studentAge << " vs " << studentage << endl;',
    '    return 0;',
    '}'
];

// ─── Reserved C++ Keywords ────────────────────────────────────────────────────
const KEYWORD_GROUPS = [
    {
        category: 'Data Types',
        words: ['int', 'double', 'float', 'char', 'bool', 'void']
    },
    {
        category: 'Control Flow',
        words: ['if', 'else', 'for', 'while', 'switch', 'return']
    },
    {
        category: 'OOP & Modifiers',
        words: ['class', 'public', 'private', 'const', 'using', 'namespace']
    }
];

const ALL_CPP_KEYWORDS = new Set([
    ...KEYWORD_GROUPS.flatMap((g) => g.words),
    'auto', 'break', 'case', 'catch', 'continue', 'default', 'delete', 'do',
    'enum', 'extern', 'false', 'friend', 'goto', 'inline', 'long', 'new',
    'nullptr', 'operator', 'override', 'protected', 'short', 'signed',
    'sizeof', 'static', 'struct', 'template', 'this', 'throw', 'true', 'try',
    'typedef', 'typename', 'unsigned', 'virtual', 'volatile'
]);

const KEYWORD_MEANINGS = {
    int: 'Declares a whole-number integer variable.',
    double: 'Declares a double-precision decimal number.',
    float: 'Declares a single-precision decimal number.',
    char: 'Stores a single character like \'A\'.',
    bool: 'Stores true or false.',
    void: 'Means "returns nothing" for functions.',
    if: 'Runs a block only when a condition is true.',
    else: 'Fallback branch when an if condition is false.',
    for: 'Repeats a block a counted number of times.',
    while: 'Repeats a block as long as a condition stays true.',
    switch: 'Selects one branch out of many constant cases.',
    return: 'Exits a function and sends back a value.',
    class: 'Defines an OOP blueprint for objects.',
    public: 'Makes class members accessible from outside.',
    private: 'Locks class members inside the class capsule.',
    const: 'Marks a variable read-only so its value cannot change.',
    using: 'Brings names from a namespace into scope.',
    namespace: 'Groups identifiers under a named scope like std.'
};

const TEST_PRESETS = [
    { label: 'studentAge', line: 5 },
    { label: '_maxScore', line: 6 },
    { label: 'TOTAL_DAYS', line: 7 },
    { label: 'studentage', line: 8 },
    { label: '2ndPlace', line: 5 },
    { label: 'my-score', line: 5 },
    { label: 'class', line: 5 }
];

function validateIdentifier(raw) {
    const name = raw.trim();
    if (!name) {
        return {
            status: 'invalid',
            title: 'Empty Name',
            reason: 'An identifier must have at least 1 character.'
        };
    }
    if (ALL_CPP_KEYWORDS.has(name)) {
        return {
            status: 'keyword',
            title: 'Reserved C++ Keyword',
            reason: `"${name}" is a reserved C++ keyword (${KEYWORD_MEANINGS[name] || 'built-in language word'}). You cannot use it as a variable name!`
        };
    }
    if (/^[0-9]/.test(name)) {
        return {
            status: 'invalid',
            title: 'Invalid Start Character',
            reason: `Identifiers cannot start with a digit ('${name[0]}'). Start with a letter (a-z, A-Z) or underscore (_).`
        };
    }
    if (/[^a-zA-Z0-9_]/.test(name)) {
        const badChar = name.match(/[^a-zA-Z0-9_]/)?.[0];
        return {
            status: 'invalid',
            title: 'Illegal Symbol / Space',
            reason: `Character '${badChar}' is not allowed. Only letters, digits (0-9), and underscores (_) are valid.`
        };
    }
    return {
        status: 'valid',
        title: 'Valid C++ Identifier',
        reason: `"${name}" follows all C++ naming rules! Compiles cleanly as: int ${name} = 10;`
    };
}

export default function CppKeywordsIdentifiersVisualizer() {
    const [candidate, setCandidate] = useState('studentAge');
    const [activeLine, setActiveLine] = useState(5);
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'Name-Checker ready: Type any identifier or click a keyword/preset to test C++ naming rules!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    const verdict = useMemo(() => validateIdentifier(candidate), [candidate]);

    const handleTestName = (name, line = 5) => {
        setCandidate(name);
        setActiveLine(line);
        const res = validateIdentifier(name);
        pushLog(`[${res.status.toUpperCase()}] "${name}" -> ${res.reason}`);
    };

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(REF_LINES.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Single-Row Header Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 2.1
                </span>
                <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold">
                    <Tag className="w-3.5 h-3.5" />
                    <span>Keywords &amp; Identifiers</span>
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
                                &gt;_ keywords_identifiers.cpp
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

                    {/* Legend */}
                    <div className="px-4 py-1.5 bg-[#0D181B] border-b border-[#1E2E33] flex items-center gap-3 text-[10px] font-mono">
                        <span className="px-2 py-0.5 rounded bg-amber-400/15 text-amber-300 border border-amber-400/30">
                            Keyword (Reserved)
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#2DD4BF]/15 text-[#5EEAD4] border border-[#2DD4BF]/30">
                            Identifier (Your Name)
                        </span>
                    </div>

                    <div className="p-3.5 font-mono text-[11.5px] leading-relaxed overflow-x-auto">
                        {REF_LINES.map((line, idx) => {
                            const lineNum = idx + 1;
                            const isActive = activeLine === lineNum;
                            const isError = isActive && verdict.status === 'invalid';
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isError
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
                            Reserved Keywords: <span className="text-[#2DD4BF] font-semibold">95+</span>
                        </span>
                        <span className="text-slate-400">
                            Case-Sensitive: <span className="text-[#2DD4BF] font-semibold">true</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Name-Checker + Case Sensitivity + Keywords */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    {/* Live Compiler Name-Checker */}
                    <div className="space-y-2.5">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                            <Search className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" />
                            Live C++ Identifier &amp; Keyword Checker
                        </div>

                        <div className="flex flex-wrap gap-2">
                            <input
                                type="text"
                                value={candidate}
                                maxLength={24}
                                onChange={(e) => handleTestName(e.target.value, 5)}
                                placeholder="Type a variable name (e.g. score_1)..."
                                className="flex-1 min-w-[180px] px-3 py-2 rounded-xl border border-[#CBD5E1] dark:border-[#263B42] bg-[#F8FAFC] dark:bg-[#0D181B] text-sm font-mono text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none focus:border-[#134E4A] dark:focus:border-[#2DD4BF]"
                            />
                        </div>

                        {/* 1-Click Preset Chips */}
                        <div className="flex flex-wrap gap-1.5">
                            {TEST_PRESETS.map((p) => (
                                <button
                                    key={p.label}
                                    type="button"
                                    onClick={() => handleTestName(p.label, p.line)}
                                    className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold border transition-colors ${
                                        candidate === p.label
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]'
                                    }`}
                                >
                                    {p.label}
                                </button>
                            ))}
                        </div>

                        {/* Verdict Card */}
                        <div
                            className={`p-3 rounded-xl border text-xs flex items-start gap-2.5 ${
                                verdict.status === 'valid'
                                    ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF]/30 dark:text-[#5EEAD4]'
                                    : verdict.status === 'keyword'
                                        ? 'bg-[#FEF3C7] border-[#FDE68A] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400/30 dark:text-amber-300'
                                        : 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C] dark:bg-rose-400/15 dark:border-rose-400/30 dark:text-rose-300'
                            }`}
                        >
                            {verdict.status === 'valid' ? (
                                <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                            ) : verdict.status === 'keyword' ? (
                                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                            ) : (
                                <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                            )}
                            <div>
                                <div className="font-bold">{verdict.title}</div>
                                <div className="mt-0.5 leading-relaxed">{verdict.reason}</div>
                            </div>
                        </div>
                    </div>

                    {/* Case-Sensitivity Demo */}
                    <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] space-y-2">
                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                            <Sparkles className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" />
                            Case-Sensitivity Proof (Lines 5 &amp; 8)
                        </div>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs">
                            <button
                                type="button"
                                onClick={() => handleTestName('studentAge', 5)}
                                className="p-2.5 rounded-lg bg-white dark:bg-[#111E22] border border-[#CBD5E1] dark:border-[#263B42] text-left hover:border-[#134E4A] dark:hover:border-[#2DD4BF]"
                            >
                                <div className="text-[10px] text-[#475569] dark:text-[#94A3B8]">RAM Box @ 0x100</div>
                                <div className="font-bold text-[#047857] dark:text-[#5EEAD4]">studentAge = 20</div>
                            </button>
                            <button
                                type="button"
                                onClick={() => handleTestName('studentage', 8)}
                                className="p-2.5 rounded-lg bg-white dark:bg-[#111E22] border border-[#CBD5E1] dark:border-[#263B42] text-left hover:border-[#134E4A] dark:hover:border-[#2DD4BF]"
                            >
                                <div className="text-[10px] text-[#475569] dark:text-[#94A3B8]">RAM Box @ 0x104</div>
                                <div className="font-bold text-[#047857] dark:text-[#5EEAD4]">studentage = 25</div>
                            </button>
                        </div>
                    </div>

                    {/* Categorized C++ Keywords Explorer */}
                    <div className="pt-2 border-t border-[#E2E8F0] dark:border-[#1E2E33] space-y-2">
                        <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] block">
                            Reserved C++ Keywords (Click Any to Inspect)
                        </span>
                        <div className="space-y-2">
                            {KEYWORD_GROUPS.map((grp) => (
                                <div key={grp.category} className="flex flex-wrap items-center gap-1.5">
                                    <span className="text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8] w-28 shrink-0">
                                        {grp.category}:
                                    </span>
                                    {grp.words.map((kw) => (
                                        <button
                                            key={kw}
                                            type="button"
                                            onClick={() => handleTestName(kw, 5)}
                                            className={`px-2 py-0.5 rounded-md font-mono text-[11px] font-semibold border transition-colors ${
                                                candidate === kw
                                                    ? 'bg-[#FEF3C7] text-[#B45309] border-[#B45309] dark:bg-amber-400/25 dark:text-amber-300 dark:border-amber-400'
                                                    : 'bg-[#FEF3C7]/60 text-[#B45309] border-[#FDE68A] dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30'
                                            }`}
                                        >
                                            {kw}
                                        </button>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Console Card: Compiler Name-Checker Log */}
            <div className="rounded-2xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-slate-300 p-4 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1E2E33] pb-1.5 mb-1.5">
                    <span className="font-bold text-[#0F172A] dark:text-[#2DD4BF]">
                        &gt;_ C++ Module 2.1 Compiler Name-Checker Log
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">Real-Time Trace</span>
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
