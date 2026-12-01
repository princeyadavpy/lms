import React, { useState } from 'react';
import {
    Copy,
    Check,
    Terminal,
    Lock,
    Unlock,
    ShieldAlert,
    Sparkles,
    Eye,
    Layers
} from 'lucide-react';

// ─── Synchronized Reference C++ Program ───────────────────────────────────────
const CONST_LINES = [
    '#include <iostream>',
    '#define TAX_RATE 0.18                 // 1. Preprocessor Macro (blind text replace!)',
    'using namespace std;',
    '',
    'int main() {',
    '    const double PI = 3.14159;        // 2. const variable (locked RAM box + type-safe)',
    '    constexpr int MAX_PLAYERS = 4;    // 3. constexpr (locked at compile-time!)',
    '    int score = 100;                  // Regular variable (unlocked—can change)',
    '',
    '    // PI = 3.14;                     // ERROR! Read-only variable cannot be changed',
    "    double total = score + (score * TAX_RATE) + 50; // Literal '50' is a hardcoded constant",
    '',
    '    cout << "Total: " << total << " | Max: " << MAX_PLAYERS << endl;',
    '    return 0;',
    '}'
];

const CONSTANT_CARDS = [
    {
        id: 'define',
        title: '#define TAX_RATE 0.18',
        badge: 'Macro (0B RAM)',
        line: 2,
        locked: true,
        analogy: 'Preprocessor blindly pastes "0.18" everywhere TAX_RATE appears before compiling—no type checking!'
    },
    {
        id: 'const',
        title: 'const double PI = 3.14159',
        badge: 'Locked RAM Box',
        line: 6,
        locked: true,
        analogy: 'Creates a type-safe 8-byte RAM box with a padlock. Trying to overwrite PI fails at compile time!'
    },
    {
        id: 'constexpr',
        title: 'constexpr int MAX_PLAYERS = 4',
        badge: 'Compile-Time',
        line: 7,
        locked: true,
        analogy: 'Guaranteed known before the program even runs—ideal for array sizes and zero runtime overhead!'
    },
    {
        id: 'var',
        title: 'int score = 100 (vs. Literal 50)',
        badge: 'Unlocked',
        line: 8,
        locked: false,
        analogy: 'score is an unlocked variable you can change, while 50 in "+ 50" is a hardcoded literal constant.'
    }
];

const COMPARE_ROWS = [
    { kind: '#define MACRO', memory: '0B (text paste)', typeSafe: 'No', when: 'Preprocessor (before compile)' },
    { kind: 'const', memory: 'Yes (read-only RAM)', typeSafe: 'Yes', when: 'Compile-time or Runtime' },
    { kind: 'constexpr', memory: 'Baked into instruction', typeSafe: 'Yes', when: 'Strictly Compile-time' },
    { kind: 'Literal (50, 3.14)', memory: 'Immediate value', typeSafe: 'Yes', when: 'Hardcoded in source' }
];

export default function CppConstantsVisualizer() {
    const [selectedId, setSelectedId] = useState('const');
    const [score, setScore] = useState(100);
    const [constViolation, setConstViolation] = useState(false);
    const [macroExpanded, setMacroExpanded] = useState(false);
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'Constants Lab ready: Try changing score vs. overwriting const PI, or expand #define TAX_RATE!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    const activeCard = CONSTANT_CARDS.find((c) => c.id === selectedId) || CONSTANT_CARDS[1];
    const total = Number((score + score * 0.18 + 50).toFixed(2));

    const displayedLines = CONST_LINES.map((line, i) => {
        const lineNum = i + 1;
        if (macroExpanded && lineNum === 11) {
            return "    double total = score + (score * 0.18) + 50; // <-- TAX_RATE pasted as 0.18!";
        }
        return line;
    });

    const activeLine = constViolation ? 10 : macroExpanded ? 11 : activeCard.line;

    const handleChangeScore = () => {
        setConstViolation(false);
        setSelectedId('var');
        setScore((s) => {
            const next = s >= 200 ? 100 : s + 25;
            pushLog(`score = ${next} (unlocked variable updated!). Total = ${Number((next + next * 0.18 + 50).toFixed(2))}`);
            return next;
        });
    };

    const handleTryOverwriteConst = () => {
        setSelectedId('const');
        setConstViolation(true);
        pushLog("BLOCKED: PI = 3.14; -> error: assignment of read-only variable 'PI'!");
    };

    const handleToggleMacro = () => {
        setConstViolation(false);
        setSelectedId('define');
        setMacroExpanded((prev) => {
            const next = !prev;
            pushLog(
                next
                    ? 'Preprocessor X-Ray ON: #define TAX_RATE blindly replaced with 0.18 on Line 11!'
                    : 'Preprocessor X-Ray OFF: Showing original TAX_RATE macro name.'
            );
            return next;
        });
    };

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(displayedLines.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Header Strip Only */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 2.4
                </span>
                <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold">
                    <Lock className="w-3.5 h-3.5" />
                    <span>Constants (const, #define &amp; Literals)</span>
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
                                &gt;_ constants_lab.cpp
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
                            const isErr = constViolation && lineNum === 10;
                            const isMacro = macroExpanded && lineNum === 11;
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isErr
                                            ? 'bg-rose-500/20 border-l-2 border-rose-400 text-rose-200'
                                            : isMacro
                                                ? 'bg-amber-500/20 border-l-2 border-amber-400 text-amber-200'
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
                            Read-Only Protection: <span className="text-[#2DD4BF] font-semibold">Active</span>
                        </span>
                        <span className="text-slate-400">
                            Preprocessor: <span className="text-[#2DD4BF] font-semibold">#define</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Constants Lab */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    {/* 4 Constant Type Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {CONSTANT_CARDS.map((card) => {
                            const active = selectedId === card.id && !constViolation;
                            return (
                                <button
                                    key={card.id}
                                    type="button"
                                    onClick={() => {
                                        setConstViolation(false);
                                        setSelectedId(card.id);
                                        pushLog(`Inspected ${card.title}: ${card.analogy}`);
                                    }}
                                    className={`text-left p-3 rounded-xl border transition-all ${
                                        active
                                            ? 'bg-[#ECFDF5] border-[#047857] ring-2 ring-[#047857]/15 dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF]'
                                            : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] hover:border-[#CBD5E1]'
                                    }`}
                                >
                                    <div className="flex items-center justify-between gap-2 mb-1">
                                        <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-full bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                            {card.locked ? <Lock className="w-2.5 h-2.5 text-[#0F766E] dark:text-[#2DD4BF]" /> : <Unlock className="w-2.5 h-2.5 text-amber-500" />}
                                            {card.badge}
                                        </span>
                                        <span className="font-mono text-[10px] text-[#475569] dark:text-[#94A3B8]">
                                            L{card.line}
                                        </span>
                                    </div>
                                    <div className="font-mono text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] truncate">
                                        {card.title}
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Playable Action Buttons */}
                    <div className="flex flex-wrap items-center gap-2 pt-1">
                        <button
                            type="button"
                            onClick={handleChangeScore}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white dark:bg-[#2DD4BF] dark:hover:bg-[#5EEAD4] dark:text-[#091315]"
                        >
                            score += 25; (Unlocked)
                        </button>
                        <button
                            type="button"
                            onClick={handleTryOverwriteConst}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-semibold bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30"
                        >
                            PI = 3.14; (Try Overwrite!)
                        </button>
                        <button
                            type="button"
                            onClick={handleToggleMacro}
                            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                                macroExpanded
                                    ? 'bg-[#FEF3C7] text-[#B45309] border-[#B45309] dark:bg-amber-400/20 dark:text-amber-300 dark:border-amber-400'
                                    : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#CBD5E1] dark:border-[#263B42]'
                            }`}
                        >
                            <Eye className="w-3.5 h-3.5" />
                            {macroExpanded ? 'Hide #define Paste' : 'Show #define Blind Text Replace'}
                        </button>
                    </div>

                    {/* Feedback Banner */}
                    {constViolation ? (
                        <div className="p-3 rounded-xl bg-[#FFF1F2] dark:bg-rose-400/15 border border-[#FECDD3] dark:border-rose-400/30 text-xs text-[#BE123C] dark:text-rose-300 flex items-center gap-2 font-mono">
                            <ShieldAlert className="w-4 h-4 shrink-0" />
                            error: assignment of read-only variable &apos;PI&apos; (const padlock blocked it!)
                        </div>
                    ) : (
                        <div className="p-3 rounded-xl bg-[#ECFDF5] dark:bg-[#2DD4BF]/10 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 text-xs text-[#047857] dark:text-[#5EEAD4] flex items-start gap-2">
                            <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                            <span className="font-medium leading-relaxed">{activeCard.analogy}</span>
                        </div>
                    )}

                    {/* Live Output Strip */}
                    <div className="p-2.5 rounded-xl bg-[#0D181B] border border-[#1E2E33] font-mono text-xs text-[#2DD4BF] flex flex-wrap items-center justify-between gap-2">
                        <span>
                            <span className="text-slate-400 mr-2">$ ./constants &rarr;</span>
                            Total: {total} | Max: 4
                        </span>
                        <span className="text-[11px] text-slate-400">score = {score}</span>
                    </div>

                    {/* Compact Comparison Table */}
                    <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                        <table className="w-full text-left border-collapse text-xs">
                            <thead>
                                <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                    <th className="py-2 px-3 font-semibold flex items-center gap-1">
                                        <Layers className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" />
                                        Constant Type
                                    </th>
                                    <th className="py-2 px-3 font-semibold">RAM?</th>
                                    <th className="py-2 px-3 font-semibold">Type-Safe</th>
                                    <th className="py-2 px-3 font-semibold">Evaluated</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {COMPARE_ROWS.map((r) => (
                                    <tr key={r.kind} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                        <td className="py-1.5 px-3 font-mono font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">
                                            {r.kind}
                                        </td>
                                        <td className="py-1.5 px-3">{r.memory}</td>
                                        <td className="py-1.5 px-3 font-semibold">{r.typeSafe}</td>
                                        <td className="py-1.5 px-3 text-[#475569] dark:text-[#94A3B8]">{r.when}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Bottom Console Card: Constants & Compiler Trace */}
            <div className="rounded-2xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-slate-300 p-4 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1E2E33] pb-1.5 mb-1.5">
                    <span className="font-bold text-[#0F172A] dark:text-[#2DD4BF]">
                        &gt;_ C++ Module 2.4 Constants &amp; Compiler Trace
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
