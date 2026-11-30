import React, { useState, useEffect } from 'react';
import {
    Play,
    Pause,
    RotateCcw,
    SkipForward,
    Copy,
    Check,
    Terminal,
    LayoutTemplate,
    Sparkles,
    Bug,
    Wrench,
    ArrowRight
} from 'lucide-react';

// ─── Synchronized Reference C++ Program ───────────────────────────────────────
const PROGRAM_LINES = [
    '// 1. Documentation: Program to add two numbers',
    '#include <iostream>          // 2. Link Input/Output header',
    'using namespace std;         // 3. Namespace declaration',
    '',
    'int total = 0;               // 4. Global declaration (optional)',
    '',
    'int main() {                 // 5. Main function header',
    '    int a = 5, b = 7;        // 6a. Variable declaration',
    '    total = a + b;           // 6b. Executable statement',
    '    cout << "Sum = " << total << endl; // 6c. Output statement',
    '    return 0;                // 7. Return status to OS',
    '}'
];

// ─── 6 Structural Sections of a C++ Program ───────────────────────────────────
const STRUCTURE_SECTIONS = [
    {
        id: 'doc',
        badge: '1. Documentation',
        lines: [1],
        title: '// Comment Section',
        required: 'Optional',
        analogy: 'Sticky notes for humans! The compiler completely ignores // comments, so you can explain what the program does.',
        memState: { a: '—', b: '—', total: '—', screen: '(waiting...)' }
    },
    {
        id: 'link',
        badge: '2. Link / Header',
        lines: [2],
        title: '#include <iostream>',
        required: 'Required for I/O',
        analogy: 'Plugs in the Input/Output toolbox before compiling so your program knows how cout and endl work.',
        memState: { a: '—', b: '—', total: '—', screen: '(iostream linked)' }
    },
    {
        id: 'namespace',
        badge: '3. Namespace',
        lines: [3],
        title: 'using namespace std;',
        required: 'Shortcut',
        analogy: 'Tells C++ to look inside the std (standard) library automatically, so you can write cout instead of std::cout.',
        memState: { a: '—', b: '—', total: '—', screen: '(std namespace active)' }
    },
    {
        id: 'global',
        badge: '4. Global Declaration',
        lines: [5],
        title: 'int total = 0;',
        required: 'Optional',
        analogy: 'Variables declared outside main() live in global memory and can be read by any function in the file.',
        memState: { a: '—', b: '—', total: '0', screen: '(global total = 0)' }
    },
    {
        id: 'main',
        badge: '5. Main Function',
        lines: [7, 12],
        title: 'int main() { ... }',
        required: 'Mandatory Entry',
        analogy: 'The front door where execution always starts! Every C++ program must have exactly one main() wrapped in { } braces.',
        memState: { a: '—', b: '—', total: '0', screen: '(entered main())' }
    },
    {
        id: 'body',
        badge: '6. Body & Return',
        lines: [8, 9, 10, 11],
        title: 'Declarations, Logic & return 0;',
        required: 'Mandatory Body',
        analogy: 'Creates local boxes a=5 and b=7, computes total = 12, prints "Sum = 12", and returns 0 ("All OK!") to the OS.',
        memState: { a: '5', b: '7', total: '12', screen: 'Sum = 12' }
    }
];

export default function CppProgramStructureVisualizer() {
    const [activeIdx, setActiveIdx] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [bugMode, setBugMode] = useState('none'); // 'none' | 'no-main' | 'no-brace' | 'no-include'
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'Module 1.2 ready: Click any of the 6 structural sections or press Auto-Play to trace program_structure.cpp.'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    useEffect(() => {
        if (!isPlaying || activeIdx >= STRUCTURE_SECTIONS.length - 1) return undefined;
        const timer = setTimeout(() => {
            setActiveIdx((idx) => {
                const next = Math.min(idx + 1, STRUCTURE_SECTIONS.length - 1);
                pushLog(`Section ${STRUCTURE_SECTIONS[next].badge}: ${STRUCTURE_SECTIONS[next].title}`);
                if (next >= STRUCTURE_SECTIONS.length - 1) setIsPlaying(false);
                return next;
            });
        }, 1100);
        return () => clearTimeout(timer);
    }, [isPlaying, activeIdx]);

    const currentSection = STRUCTURE_SECTIONS[activeIdx];

    const displayedLines = PROGRAM_LINES.map((line, i) => {
        const lineNum = i + 1;
        if (bugMode === 'no-include' && lineNum === 2) return '// #include <iostream>  <-- REMOVED!';
        if (bugMode === 'no-main' && lineNum === 7) return 'int startProgram() {         // <-- NOT main()!';
        if (bugMode === 'no-brace' && lineNum === 12) return '// }                         <-- MISSING CLOSING BRACE!';
        return line;
    });

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(displayedLines.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Slim Single-Row Header Strip */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 1.2
                </span>
                <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold">
                    <LayoutTemplate className="w-3.5 h-3.5" />
                    <span>Structure of a C++ Program</span>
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
                                &gt;_ program_structure.cpp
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
                            const isHighlighted = bugMode === 'none' && currentSection.lines.includes(lineNum);
                            const isBroken =
                                (bugMode === 'no-include' && lineNum === 2) ||
                                (bugMode === 'no-main' && lineNum === 7) ||
                                (bugMode === 'no-brace' && lineNum === 12);
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isBroken
                                            ? 'bg-rose-500/20 border-l-2 border-rose-400 text-rose-200'
                                            : isHighlighted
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
                            Blueprint: <span className="text-[#2DD4BF] font-semibold">6 Structural Sections</span>
                        </span>
                        <span className="text-slate-400">
                            Entry: <span className="text-[#2DD4BF] font-semibold">int main()</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Structure Blueprint */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                            6 Structural Sections of a C++ Program
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => {
                                    setBugMode('none');
                                    setIsPlaying((p) => !p);
                                }}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white dark:bg-[#2DD4BF] dark:hover:bg-[#5EEAD4] dark:text-[#091315]"
                            >
                                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                {isPlaying ? 'Pause' : 'Auto-Play'}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsPlaying(false);
                                    setBugMode('none');
                                    const next = (activeIdx + 1) % STRUCTURE_SECTIONS.length;
                                    setActiveIdx(next);
                                    pushLog(`Inspected ${STRUCTURE_SECTIONS[next].badge}: ${STRUCTURE_SECTIONS[next].title}`);
                                }}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#0D181B]"
                            >
                                Step
                                <SkipForward className="w-3.5 h-3.5" />
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsPlaying(false);
                                    setBugMode('none');
                                    setActiveIdx(0);
                                    pushLog('Reset Structure Blueprint to Section 1.');
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#0D181B] text-[#475569] dark:text-[#94A3B8]"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>

                    {/* 6 Section Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                        {STRUCTURE_SECTIONS.map((sec, idx) => {
                            const active = bugMode === 'none' && activeIdx === idx;
                            return (
                                <button
                                    key={sec.id}
                                    type="button"
                                    onClick={() => {
                                        setIsPlaying(false);
                                        setBugMode('none');
                                        setActiveIdx(idx);
                                        pushLog(`Selected ${sec.badge}: ${sec.title}`);
                                    }}
                                    className={`text-left p-3 rounded-xl border transition-all ${
                                        active
                                            ? 'bg-[#ECFDF5] border-[#047857] ring-2 ring-[#047857]/15 dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF] dark:ring-[#2DD4BF]/20'
                                            : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] hover:border-[#CBD5E1]'
                                    }`}
                                >
                                    <div className="flex items-center justify-between gap-2 mb-1">
                                        <span
                                            className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                                                active
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-white dark:bg-[#111E22] text-[#475569] dark:text-[#94A3B8] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {sec.badge}
                                        </span>
                                        <span className="text-[10px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                            {sec.required}
                                        </span>
                                    </div>
                                    <div className="font-mono text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] truncate">
                                        {sec.title}
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Analogy + Live RAM & Screen Trace */}
                    {bugMode === 'none' ? (
                        <div className="p-3.5 rounded-xl bg-[#ECFDF5] dark:bg-[#2DD4BF]/10 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 space-y-2.5">
                            <div className="flex items-start gap-2 text-xs text-[#047857] dark:text-[#5EEAD4]">
                                <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                                <span className="font-medium leading-relaxed">{currentSection.analogy}</span>
                            </div>
                            <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#A7F3D0]/60 dark:border-[#2DD4BF]/20 text-[11px] font-mono">
                                <span className="px-2 py-1 rounded-lg bg-white dark:bg-[#0D181B] border border-[#CBD5E1] dark:border-[#1E2E33]">
                                    total = <strong className="text-[#047857] dark:text-[#2DD4BF]">{currentSection.memState.total}</strong>
                                </span>
                                <span className="px-2 py-1 rounded-lg bg-white dark:bg-[#0D181B] border border-[#CBD5E1] dark:border-[#1E2E33]">
                                    a = <strong>{currentSection.memState.a}</strong>, b = <strong>{currentSection.memState.b}</strong>
                                </span>
                                <ArrowRight className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                                <span className="px-2.5 py-1 rounded-lg bg-[#0D181B] text-[#2DD4BF] font-bold">
                                    {currentSection.memState.screen}
                                </span>
                            </div>
                        </div>
                    ) : (
                        <div className="p-3.5 rounded-xl bg-[#FFF1F2] dark:bg-rose-400/15 border border-[#FECDD3] dark:border-rose-400/30 text-xs text-[#BE123C] dark:text-rose-300 space-y-2">
                            <div className="font-bold flex items-center gap-1.5">
                                <Bug className="w-4 h-4" />
                                Structural Error!
                            </div>
                            <div className="font-mono">
                                {bugMode === 'no-include'
                                    ? "error: 'cout' was not declared in this scope (missing #include <iostream>)"
                                    : bugMode === 'no-main'
                                        ? "linker error: undefined reference to `main' (OS needs int main())"
                                        : "error: expected '}' at end of input (unclosed main() block)"}
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setBugMode('none');
                                    pushLog('Fixed program structure! Compiles cleanly.');
                                }}
                                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#BE123C] text-white font-semibold"
                            >
                                <Wrench className="w-3 h-3" />
                                Fix Structure
                            </button>
                        </div>
                    )}

                    {/* Break the Structure! Bug Toggles */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0] dark:border-[#1E2E33]">
                        <span className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
                            Test Required Parts:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                            {[
                                { id: 'no-include', label: 'Drop #include' },
                                { id: 'no-main', label: 'Rename main()' },
                                { id: 'no-brace', label: 'Drop }' }
                            ].map((bug) => (
                                <button
                                    key={bug.id}
                                    type="button"
                                    onClick={() => {
                                        setIsPlaying(false);
                                        const next = bugMode === bug.id ? 'none' : bug.id;
                                        setBugMode(next);
                                        pushLog(next === 'none' ? 'Restored valid C++ structure.' : `Simulated bug: ${bug.label}`);
                                    }}
                                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
                                        bugMode === bug.id
                                            ? 'bg-rose-600 text-white border-rose-600'
                                            : 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3] dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30'
                                    }`}
                                >
                                    {bugMode === bug.id ? 'Restore' : bug.label}
                                </button>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Console Card: C++ Module 1.2 Execution Log */}
            <div className="rounded-2xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-slate-300 p-4 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1E2E33] pb-1.5 mb-1.5">
                    <span className="font-bold text-[#0F172A] dark:text-[#2DD4BF]">
                        &gt;_ C++ Module 1.2 Execution Log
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
