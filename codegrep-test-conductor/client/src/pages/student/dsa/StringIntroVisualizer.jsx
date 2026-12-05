import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Plus,
    RotateCcw,
    Terminal,
    Type,
} from 'lucide-react';

const TAB_CODES = {
    cstyle: [
        '#include <iostream>',
        '#include <cstring>',
        'using namespace std;',
        '',
        'int main() {',
        '    char word[5] = {\'C\', \'O\', \'D\', \'E\', \'\\0\'}; // Null terminator!',
        '    cout << word << endl;         // Prints "CODE", stops at \'\\0\'',
        '    cout << strlen(word) << endl; // Returns 4 (excludes \'\\0\')',
        '    return 0;',
        '}',
    ],
    stdstr: [
        '#include <iostream>',
        '#include <string>',
        'using namespace std;',
        '',
        'int main() {',
        '    string s = "CODE";',
        '    s.push_back(\'X\');             // Auto-resizes dynamically!',
        '    s[0] = \'M\';                   // Mutable in C++: "MODEX"',
        '    cout << s.substr(1, 3);       // "ODE"',
        '    return 0;',
        '}',
    ],
};

const C_CHARS = ['C', 'O', 'D', 'E', '\\0'];
const GARBAGE_TAIL = ['?', '#', '7', '!', '@'];

const QUICK_REF_ROWS = [
    {
        aspect: 'Memory & Terminator',
        cstyle: 'Fixed char[] ending with \'\\0\' (ASCII 0)',
        stdstr: 'Dynamic std::string (auto-manages size)',
    },
    {
        aspect: 'Length Check',
        cstyle: 'strlen(s) scans O(N) until \'\\0\'',
        stdstr: 's.length() is O(1) stored metadata',
    },
    {
        aspect: 'Mutability & Safety',
        cstyle: 'Missing \'\\0\' reads garbage RAM!',
        stdstr: 'Mutable s[i] + safe push_back() / substr()',
    },
];

export default function StringIntroVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('cstyle');
    const [copied, setCopied] = useState(false);

    // Tab 1: C-Style char[]
    const [missingNullTrap, setMissingNullTrap] = useState(false);

    // Tab 2: std::string
    const [dynStr, setDynStr] = useState('CODE');
    const [pushChar, setPushChar] = useState('!');
    const [subStart, setSubStart] = useState(1);
    const [subLen, setSubLen] = useState(3);
    const [mutIdx, setMutIdx] = useState(0);
    const [mutChar, setMutChar] = useState('M');

    const [traceLogs, setTraceLogs] = useState([
        'char word[5] = {\'C\',\'O\',\'D\',\'E\',\'\\0\'} loaded with ASCII codes 67, 79, 68, 69, 0.',
        'strlen(word) = 4 because scanning stops at \'\\0\' (ASCII 0).',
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

    const handlePushBack = () => {
        const ch = (pushChar || '!')[0];
        if (dynStr.length >= 10) {
            appendTrace('Max demo length (10) reached — Reset to keep boxes readable.');
            return;
        }
        const next = dynStr + ch;
        setDynStr(next);
        appendTrace(`s.push_back('${ch}') -> "${next}" (length = ${next.length}).`);
    };

    const handleMutate = () => {
        if (!dynStr.length) return;
        const idx = Math.max(0, Math.min(dynStr.length - 1, Number(mutIdx) || 0));
        const ch = (mutChar || 'M')[0];
        const next = dynStr.slice(0, idx) + ch + dynStr.slice(idx + 1);
        setDynStr(next);
        appendTrace(`s[${idx}] = '${ch}' -> "${next}" (C++ strings are mutable!).`);
    };

    const safeSubStart = Math.max(0, Math.min(dynStr.length, Number(subStart) || 0));
    const safeSubLen = Math.max(0, Number(subLen) || 0);
    const subPreview = dynStr.substr(safeSubStart, safeSubLen);

    const activeCppLine = activeTab === 'cstyle' ? (missingNullTrap ? null : 8) : 7;
    const errorLine = activeTab === 'cstyle' && missingNullTrap ? 7 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 2.6
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => {
                                setActiveTab('cstyle');
                                setMissingNullTrap(false);
                                appendTrace("Switched to Tab 1: C-Style char[] & Null Terminator '\\0'.");
                            }}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'cstyle'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Type className="w-3.5 h-3.5" />
                            1. C-Style char[] &amp; Null Terminator &apos;\0&apos;
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setActiveTab('stdstr');
                                setMissingNullTrap(false);
                                appendTrace('Switched to Tab 2: C++ std::string & ASCII Codes.');
                            }}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'stdstr'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Plus className="w-3.5 h-3.5" />
                            2. C++ std::string &amp; ASCII Codes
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
                                &gt;_ string_intro.cpp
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
                            const isError = errorLine === lineNum;
                            const isActive = !isError && activeCppLine === lineNum;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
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
                        <span>{activeTab === 'cstyle' ? "char[5] + '\\0'" : 'std::string (Heap)'}</span>
                        <span className="text-[#2DD4BF]">
                            {activeTab === 'cstyle' ? 'strlen = 4' : `length = ${dynStr.length}`}
                        </span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'cstyle' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-semibold">
                                    char word[5] = &#123;&apos;C&apos;, &apos;O&apos;, &apos;D&apos;, &apos;E&apos;, &apos;\0&apos;&#125;
                                </span>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !missingNullTrap;
                                        setMissingNullTrap(next);
                                        appendTrace(
                                            next
                                                ? "TRAP: Missing '\\0'! cout << word keeps reading garbage RAM past index 3!"
                                                : "Restored null terminator '\\0' at index 4."
                                        );
                                    }}
                                    className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                        missingNullTrap
                                            ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    {missingNullTrap ? "Restore '\\0' Terminator" : "Missing '\\0' Trap"}
                                </button>
                            </div>

                            {/* Character + ASCII Boxes */}
                            <div className="grid grid-cols-5 gap-2">
                                {C_CHARS.map((ch, idx) => {
                                    const isNull = idx === 4;
                                    const displayChar = missingNullTrap && isNull ? 'X' : ch;
                                    const ascii = missingNullTrap && isNull ? 88 : isNull ? 0 : ch.charCodeAt(0);
                                    return (
                                        <div
                                            key={`ch-${idx}`}
                                            className={`rounded-xl border p-2.5 text-center ${
                                                missingNullTrap && isNull
                                                    ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300'
                                                    : isNull
                                                      ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                      : 'border-[#E2E8F0] bg-slate-50 text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#F8FAFC]'
                                            }`}
                                        >
                                            <div className="font-mono text-[10px] opacity-70">[{idx}]</div>
                                            <div className="font-mono text-base font-bold my-0.5">&apos;{displayChar}&apos;</div>
                                            <div className="font-mono text-[10px] opacity-80">ASCII {ascii}</div>
                                        </div>
                                    );
                                })}
                            </div>

                            {missingNullTrap ? (
                                <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300 space-y-1">
                                    <div className="font-bold">
                                        Missing &apos;\0&apos; — Printing Garbage Memory Past the End of char[]!
                                    </div>
                                    <div className="font-mono">
                                        cout &lt;&lt; word -&gt; &quot;CODEX{GARBAGE_TAIL.join('')}...&quot; (Undefined Behavior!)
                                    </div>
                                </div>
                            ) : (
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] px-3 py-2 font-mono text-xs flex flex-wrap items-center justify-between gap-2">
                                    <span>cout &lt;&lt; word -&gt; &quot;CODE&quot;</span>
                                    <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                        strlen(word) = 4 (stops at &apos;\0&apos;)
                                    </span>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                            {/* Dynamic std::string Controls */}
                            <div className="flex flex-wrap items-center gap-2">
                                <div className="flex items-center gap-1">
                                    <input
                                        type="text"
                                        maxLength={1}
                                        value={pushChar}
                                        onChange={(e) => setPushChar(e.target.value)}
                                        className="w-10 px-2 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] font-mono text-xs text-center"
                                    />
                                    <button
                                        type="button"
                                        onClick={handlePushBack}
                                        className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        s.push_back()
                                    </button>
                                </div>

                                <div className="flex items-center gap-1">
                                    <input
                                        type="number"
                                        min={0}
                                        max={Math.max(0, dynStr.length - 1)}
                                        value={mutIdx}
                                        onChange={(e) => setMutIdx(Number(e.target.value))}
                                        className="w-12 px-2 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] font-mono text-xs"
                                    />
                                    <input
                                        type="text"
                                        maxLength={1}
                                        value={mutChar}
                                        onChange={(e) => setMutChar(e.target.value)}
                                        className="w-10 px-2 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] font-mono text-xs text-center"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleMutate}
                                        className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#0D181B]"
                                    >
                                        Mutate s[i]
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setDynStr('CODE');
                                        appendTrace('Reset std::string s = "CODE".');
                                    }}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Reset
                                </button>
                            </div>

                            {/* Character Cells */}
                            <div className="flex flex-wrap gap-2">
                                {dynStr.split('').map((ch, idx) => (
                                    <div
                                        key={`dyn-${idx}`}
                                        className="min-w-[54px] rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2 text-center"
                                    >
                                        <div className="font-mono text-[10px] opacity-70">s[{idx}]</div>
                                        <div className="font-mono text-base font-bold">&apos;{ch}&apos;</div>
                                        <div className="font-mono text-[10px] text-[#047857] dark:text-[#2DD4BF]">
                                            {ch.charCodeAt(0)}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* substr() & length() */}
                            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] px-3 py-2 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                                <div className="flex items-center gap-1.5">
                                    <span>s.substr(</span>
                                    <input
                                        type="number"
                                        min={0}
                                        max={dynStr.length}
                                        value={subStart}
                                        onChange={(e) => setSubStart(Number(e.target.value))}
                                        className="w-10 px-1 py-0.5 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] text-center"
                                    />
                                    <span>,</span>
                                    <input
                                        type="number"
                                        min={0}
                                        max={dynStr.length}
                                        value={subLen}
                                        onChange={(e) => setSubLen(Number(e.target.value))}
                                        className="w-10 px-1 py-0.5 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] text-center"
                                    />
                                    <span>) = &quot;{subPreview}&quot;</span>
                                </div>
                                <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                    s.length() = {dynStr.length}
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Aspect</span>
                            <span className="col-span-4">C-Style char[]</span>
                            <span className="col-span-5">C++ std::string</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.aspect} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.aspect}
                                    </span>
                                    <span className="col-span-4 text-[#047857] dark:text-[#2DD4BF]">{row.cstyle}</span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">{row.stdstr}</span>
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
                            &gt;_ DSA Module 2.6 Strings &amp; ASCII Memory Trace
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
