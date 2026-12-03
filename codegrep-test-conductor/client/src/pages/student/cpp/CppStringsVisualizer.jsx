import React, { useState } from 'react';
import {
    Copy,
    Check,
    Terminal,
    Type,
    Sparkles,
    AlertTriangle,
    Layers,
    RotateCcw
} from 'lucide-react';

// ─── Synchronized Code per Tab ────────────────────────────────────────────────
const TAB_CODE = {
    1: [
        '#include <iostream>',
        '#include <cstring>',
        'using namespace std;',
        '',
        'int main() {',
        '    char word[6] = "Hello";           // 5 letters + 1 \'\\0\' = 6 bytes!',
        '    cout << "Text: " << word << endl;',
        '    cout << "strlen: " << strlen(word) << " | sizeof: " << sizeof(word) << endl;',
        "    word[2] = '\\0';                   // Early stop sign cuts string!",
        '    cout << "After early \'\\\\0\': " << word << endl;',
        '    return 0;',
        '}'
    ],
    2: [
        '#include <iostream>',
        '#include <string>',
        'using namespace std;',
        '',
        'int main() {',
        '    string s = "C++ Rocks";',
        '    s += "!";                         // Auto-grows capacity!',
        '    string part = s.substr(0, 3);     // Start at 0, take 3 chars',
        '    size_t pos = s.find("Rocks");     // Index 4 (or string::npos)',
        '    cout << s << " | Part: " << part << " | Pos: " << pos << endl;',
        '    return 0;',
        '}'
    ]
};

const COMPARE_ROWS = [
    { aspect: 'Header', cstyle: '<cstring> (fixed char[])', cppstr: '<string> (std::string)' },
    { aspect: 'Memory & Size', cstyle: "Fixed buffer + '\\0' stop sign", cppstr: 'Auto-resizing (SSO / Heap)' },
    { aspect: 'Length', cstyle: 'strlen(word) — O(N) scan', cppstr: 's.length() / s.size() — O(1)' },
    { aspect: 'Concatenation', cstyle: 'strcat(a, b) (overflow risk!)', cppstr: 's1 + s2 or s += "!" (safe)' },
    { aspect: 'Safety', cstyle: 'Missing \\0 reads garbage RAM', cppstr: 'No manual \\0 needed!' }
];

const BASE_CHARS = ['H', 'e', 'l', 'l', 'o', '\\0'];

export default function CppStringsVisualizer() {
    const [activeTab, setActiveTab] = useState(1);

    // ─── Tab 1: C-Style char[] State ──────────────────────────────────────────
    const [nullIdx, setNullIdx] = useState(5);
    const [missingNull, setMissingNull] = useState(false);

    // ─── Tab 2: std::string State ─────────────────────────────────────────────
    const [strVal, setStrVal] = useState('C++ Rocks');
    const [subStart, setSubStart] = useState(0);
    const [subLen, setSubLen] = useState(3);
    const [findTarget, setFindTarget] = useState('Rocks');
    const [useGetline, setUseGetline] = useState(true);
    const [tab2Line, setTab2Line] = useState(6);

    // ─── Shared Copy & Log ────────────────────────────────────────────────────
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        "Strings Lab ready: Click any char[] slot to move '\\0', or test std::string methods!"
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    // Tab 1 Computed Output
    const cSlots = BASE_CHARS.map((ch, idx) => {
        if (missingNull) return idx === 5 ? '!' : ch;
        if (idx === nullIdx) return '\\0';
        return idx === 5 ? '\\0' : ch;
    });
    const printedC = missingNull
        ? 'Hello!#@!$ (GARBAGE RAM!)'
        : BASE_CHARS.slice(0, nullIdx).join('');
    const curStrlen = missingNull ? '??? (OOB!)' : nullIdx;

    // Tab 2 Computed Output
    const sliced = strVal.slice(subStart, subStart + subLen);
    const foundIdx = strVal.indexOf(findTarget);

    const displayedLines = TAB_CODE[activeTab].map((line, i) => {
        if (activeTab === 1 && i + 1 === 9 && !missingNull) {
            return `    word[${nullIdx}] = '\\0';                   // Stop sign at index ${nullIdx}!`;
        }
        return line;
    });

    const activeLine =
        activeTab === 1
            ? missingNull
                ? 7
                : nullIdx < 5
                    ? 9
                    : 6
            : tab2Line;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(displayedLines.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 4.2
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-slate-200/80 shadow-xs dark:bg-[#0D181B] dark:border-[#1E2E33]">
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(1);
                            pushLog("Switched to 1. C-Style String (char[] & '\\0')");
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 1
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <Type className="w-3.5 h-3.5" />
                        <span>1. C-Style String (char[] &amp; &apos;\0&apos;)</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(2);
                            pushLog('Switched to 2. Modern std::string Playground');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 2
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <Sparkles className="w-3.5 h-3.5" />
                        <span>2. Modern std::string Playground</span>
                    </button>
                </div>
            </div>

            {/* Two-Column Studio */}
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
                                &gt;_ strings_lab.cpp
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
                        {displayedLines.map((line, idx) => {
                            const lineNum = idx + 1;
                            const isActive = activeLine === lineNum;
                            const isErr = activeTab === 1 && missingNull && lineNum === 7;
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isErr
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
                            {activeTab === 1 ? 'strlen:' : '.length():'}{' '}
                            <span className="text-[#2DD4BF] font-semibold">
                                {activeTab === 1 ? curStrlen : strVal.length}
                            </span>
                        </span>
                        <span className="text-slate-400">
                            {activeTab === 1 ? 'sizeof(word):' : 'Terminator:'}{' '}
                            <span className="text-[#2DD4BF] font-semibold">
                                {activeTab === 1 ? '6 bytes' : 'Managed'}
                            </span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Lab */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    {activeTab === 1 ? (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold">
                                    Click Any Slot to Move Stop Sign (<code className="font-mono">\0</code>):
                                </span>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setMissingNull((m) => !m);
                                        pushLog(!missingNull ? "Removed '\\0' -> cout reads past index 5 into garbage RAM!" : "Restored '\\0' stop sign.");
                                    }}
                                    className={`px-3 py-1 rounded-lg font-mono text-[11px] font-semibold border ${
                                        missingNull
                                            ? 'bg-rose-600 text-white border-rose-600'
                                            : 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                    }`}
                                >
                                    {missingNull ? "Restore '\\0'" : "Remove '\\0' (Missing Stop Sign!)"}
                                </button>
                            </div>

                            {/* 6-Byte Character Slots */}
                            <div className="grid grid-cols-6 gap-2 font-mono">
                                {cSlots.map((ch, idx) => {
                                    const isNull = !missingNull && idx === nullIdx;
                                    const isCutOff = !missingNull && idx > nullIdx;
                                    return (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => {
                                                setMissingNull(false);
                                                setNullIdx(idx);
                                                pushLog(`Placed '\\0' at word[${idx}] -> cout prints "${BASE_CHARS.slice(0, idx).join('')}"`);
                                            }}
                                            className={`p-2.5 rounded-xl border text-center transition-all ${
                                                isNull
                                                    ? 'bg-[#FEF3C7] border-[#B45309] text-[#B45309] dark:bg-amber-400/20 dark:border-amber-400 dark:text-amber-300'
                                                    : isCutOff
                                                        ? 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] opacity-45'
                                                        : 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF] dark:text-[#5EEAD4]'
                                            }`}
                                        >
                                            <div className="text-[10px] opacity-75">[{idx}]</div>
                                            <div className="text-base font-bold mt-0.5">&apos;{ch}&apos;</div>
                                        </button>
                                    );
                                })}
                            </div>

                            {missingNull && (
                                <div className="p-2.5 rounded-xl bg-[#FFF1F2] dark:bg-rose-400/15 border border-[#FECDD3] dark:border-rose-400/30 text-xs text-[#BE123C] dark:text-rose-300 flex items-center gap-2">
                                    <AlertTriangle className="w-4 h-4 shrink-0" />
                                    <span>No <code className="font-mono font-bold">\0</code> found! <code className="font-mono">cout</code> keeps scanning into random garbage bytes!</span>
                                </div>
                            )}

                            <div className="p-3 rounded-xl bg-[#0D181B] border border-[#1E2E33] font-mono text-xs text-[#2DD4BF] flex flex-wrap justify-between gap-2">
                                <span>
                                    <span className="text-slate-400 mr-2">$ cout &lt;&lt; word &rarr;</span>
                                    &quot;{printedC}&quot;
                                </span>
                                <span className="text-slate-400">strlen={curStrlen} | sizeof=6</span>
                            </div>
                        </>
                    ) : (
                        <>
                            {/* Tab 2: Modern std::string Playground */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold">Live Indexed <code className="font-mono">std::string s</code></span>
                                <div className="flex flex-wrap gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setStrVal((s) => (s.length < 13 ? s + '!' : 'C++ Rocks'));
                                            setTab2Line(7);
                                            pushLog('s += "!" -> auto-grew string without fixed buffer overflow!');
                                        }}
                                        className="px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        s += &quot;!&quot;
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setStrVal('C++ Rocks');
                                            setSubStart(0);
                                            setSubLen(3);
                                            setFindTarget('Rocks');
                                            setTab2Line(6);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] border border-[#CBD5E1] dark:border-[#263B42]"
                                    >
                                        <RotateCcw className="w-3 h-3" /> Reset
                                    </button>
                                </div>
                            </div>

                            {/* Character Strip */}
                            <div className="flex flex-wrap gap-1.5 font-mono">
                                {strVal.split('').map((ch, idx) => {
                                    const inSlice = idx >= subStart && idx < subStart + subLen;
                                    return (
                                        <div
                                            key={idx}
                                            className={`w-8 h-10 rounded-lg border flex flex-col items-center justify-center text-xs font-bold ${
                                                inSlice
                                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#2DD4BF]/20 dark:border-[#2DD4BF] dark:text-[#5EEAD4]'
                                                    : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            <span>{ch === ' ' ? '␣' : ch}</span>
                                            <span className="text-[9px] opacity-65">{idx}</span>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* substr & find controls */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
                                <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] space-y-1.5">
                                    <div className="flex items-center justify-between">
                                        <span className="font-bold">s.substr({subStart}, {subLen})</span>
                                        <div className="flex gap-1">
                                            <button type="button" onClick={() => { setSubStart((v) => (v + 1) % strVal.length); setTab2Line(8); }} className="px-1.5 py-0.5 rounded border border-[#CBD5E1] dark:border-[#263B42]">start+</button>
                                            <button type="button" onClick={() => { setSubLen((v) => (v % 5) + 1); setTab2Line(8); }} className="px-1.5 py-0.5 rounded border border-[#CBD5E1] dark:border-[#263B42]">len+</button>
                                        </div>
                                    </div>
                                    <div className="text-[#047857] dark:text-[#5EEAD4] font-bold">&quot;{sliced}&quot;</div>
                                </div>

                                <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] space-y-1.5">
                                    <div className="flex items-center justify-between">
                                        <span className="font-bold">s.find(&quot;{findTarget}&quot;)</span>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const next = findTarget === 'Rocks' ? 'Java' : 'Rocks';
                                                setFindTarget(next);
                                                setTab2Line(9);
                                                pushLog(`s.find("${next}") -> ${strVal.indexOf(next) >= 0 ? `index ${strVal.indexOf(next)}` : 'string::npos (Not Found!)'}`);
                                            }}
                                            className="px-1.5 py-0.5 rounded border border-[#CBD5E1] dark:border-[#263B42]"
                                        >
                                            Toggle
                                        </button>
                                    </div>
                                    <div className={foundIdx >= 0 ? 'text-[#047857] dark:text-[#5EEAD4] font-bold' : 'text-[#BE123C] dark:text-rose-300 font-bold'}>
                                        {foundIdx >= 0 ? `Index ${foundIdx}` : 'string::npos (Not Found)'}
                                    </div>
                                </div>
                            </div>

                            {/* cin >> vs getline */}
                            <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] flex flex-wrap items-center justify-between gap-2 text-xs">
                                <span className="font-mono">
                                    Input &quot;C++ Rocks&quot;: <strong>{useGetline ? '"C++ Rocks"' : '"C++" (stopped at space!)'}</strong>
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setUseGetline((g) => !g)}
                                    className="px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    {useGetline ? 'getline(cin, s)' : 'cin >> s'}
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Compact C-Style vs std::string Quick-Reference Table */}
            <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2.5">
                    <Layers className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        C-Style char[] vs. std::string Quick-Reference
                    </h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                <th className="py-2 px-3 font-semibold">Feature</th>
                                <th className="py-2 px-3 font-semibold">C-Style (char[])</th>
                                <th className="py-2 px-3 font-semibold">Modern std::string</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                            {COMPARE_ROWS.map((r) => (
                                <tr key={r.aspect} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                    <td className="py-1.5 px-3 font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">{r.aspect}</td>
                                    <td className="py-1.5 px-3 font-mono">{r.cstyle}</td>
                                    <td className="py-1.5 px-3 font-mono text-[#475569] dark:text-[#94A3B8]">{r.cppstr}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="rounded-2xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-slate-300 p-4 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1E2E33] pb-1.5 mb-1.5">
                    <span className="font-bold text-[#0F172A] dark:text-[#2DD4BF]">
                        &gt;_ C++ Module 4.2 Character Box &amp; String Trace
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
