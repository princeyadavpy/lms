import React, { useState, useEffect } from 'react';
import {
    Play,
    Pause,
    RotateCcw,
    SkipForward,
    Copy,
    Check,
    Terminal,
    Cpu,
    Bug,
    Wrench,
    Sparkles,
    Layers,
    CircleDot,
    CheckCircle2,
    AlertTriangle
} from 'lucide-react';

// ─── Base 10-Line C++ Program ─────────────────────────────────────────────────
const BASE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int main() {',
    '    int score1 = 80;',
    '    int score2 = 90;',
    '    int count = 2;',
    '    int avg = (score1 + score2) / count;',
    '    cout << "Average = " << avg << endl;',
    '    return 0;',
    '}'
];

// ─── Tab 1: 5-Stage Compile & Execute Conveyor Belt ───────────────────────────
const BUILD_STAGES = [
    {
        id: 'editor',
        step: 1,
        title: '1. Editor',
        artifact: 'debug_average.cpp',
        lines: [1, 4, 5, 6, 7, 8, 9, 10],
        desc: 'Human-readable C++ source code (11 lines) saved to disk.',
        preview: 'Saved text file: debug_average.cpp (218 bytes)'
    },
    {
        id: 'preprocessor',
        step: 2,
        title: '2. Preprocessor',
        artifact: 'debug_average.ii',
        lines: [1, 2],
        desc: 'Expands #include <iostream> into your file before translation.',
        preview: 'Expanded: 11 lines -> 28,412 lines of C++ stream definitions'
    },
    {
        id: 'compiler',
        step: 3,
        title: '3. Compiler (g++ -c)',
        artifact: 'debug_average.o',
        lines: [5, 6, 7, 8],
        desc: 'Checks grammar (syntax) and translates C++ into CPU machine binary.',
        preview: 'Machine code: 01001000 10001001 11100101 ... (object file)'
    },
    {
        id: 'linker',
        step: 4,
        title: '4. Linker (ld)',
        artifact: 'app.exe',
        lines: [9],
        desc: 'Connects your .o file with the C++ Standard Library (cout) to build app.exe.',
        preview: 'Linked std::cout & std::endl -> Executable app.exe created!'
    },
    {
        id: 'loader',
        step: 5,
        title: '5. CPU Loader (./app)',
        artifact: 'Average = 85',
        lines: [10],
        desc: 'OS loads main() into RAM, executes line-by-line, and prints output!',
        preview: 'Terminal Output: Average = 85   (Exited with code 0)'
    }
];

// ─── Tab 2: 3 Bug Scenarios + Clean Code ──────────────────────────────────────
const BUG_SCENARIOS = {
    clean: {
        id: 'clean',
        label: 'Clean Code',
        badge: 'Valid',
        bugLine: null,
        errorText: null,
        explanation: 'All syntax, math, and parentheses are correct: (80 + 90) / 2 = 85.',
        output: 'Average = 85'
    },
    compile: {
        id: 'compile',
        label: 'Compile-Time Error',
        badge: 'Syntax Bug',
        bugLine: 6,
        errorText: "debug_average.cpp:7:5: error: expected ';' before 'int'",
        explanation: 'Good news: the compiler catches missing semicolons or typos BEFORE your app ever runs!',
        output: '(Build failed — app.exe not created)'
    },
    runtime: {
        id: 'runtime',
        label: 'Runtime Error',
        badge: 'Crash',
        bugLine: 8,
        errorText: 'Process crashed: SIGFPE (Arithmetic exception: Division by zero!)',
        explanation: 'Compiles cleanly, starts running, then explodes mid-execution when dividing by count = 0!',
        output: '(Crashed at line 8)'
    },
    logical: {
        id: 'logical',
        label: 'Logical Error',
        badge: 'Wrong Output',
        bugLine: 8,
        errorText: 'No compiler error, no crash — Output is 125 instead of 85!',
        explanation: 'The sneakiest bug! C++ obeyed your exact math (80 + 90 / 2 = 125). You need a Debugger to catch it!',
        output: 'Average = 125'
    }
};

// ─── Quick-Reference Table ────────────────────────────────────────────────────
const REFERENCE_ROWS = [
    {
        item: 'g++ main.cpp -o app',
        kind: 'Build Command',
        desc: 'Preprocesses, compiles, and links main.cpp into an executable named app.'
    },
    {
        item: './app  (or app.exe)',
        kind: 'Run Command',
        desc: 'Loads the compiled binary into RAM and begins executing int main().'
    },
    {
        item: 'Compile-Time Error',
        kind: 'Caught by g++',
        desc: 'Grammar/syntax mistake (missing ; or typo) stopped before .exe is created.'
    },
    {
        item: 'Runtime Error',
        kind: 'Crash on Run',
        desc: 'Compiles fine, but fails while running (e.g. dividing by zero).'
    },
    {
        item: 'Logical Error',
        kind: 'Wrong Answer',
        desc: 'Runs & exits normally with wrong output — caught via Breakpoints & Watch.'
    }
];

export default function CppExecutionDebugVisualizer() {
    const [activeTab, setActiveTab] = useState(1);

    // ─── Tab 1: Pipeline State ────────────────────────────────────────────────
    const [stageIdx, setStageIdx] = useState(0);
    const [pipelinePlaying, setPipelinePlaying] = useState(false);

    // ─── Tab 2: Bug Detective & Step Debugger State ───────────────────────────
    const [bugType, setBugType] = useState('clean');
    const [breakpoints, setBreakpoints] = useState([8]);
    const [debugLine, setDebugLine] = useState(null); // null | 5..10
    const [debugStatus, setDebugStatus] = useState('Ready'); // 'Ready' | 'Breakpoint' | 'Finished' | 'Error'

    // ─── Shared Copy & Console Log ────────────────────────────────────────────
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'Module 1.3 ready: Step through the 5-stage g++ build pipeline or switch to Bug Detective!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    // Tab 1 Auto-Play
    useEffect(() => {
        if (!pipelinePlaying || activeTab !== 1) return undefined;
        if (stageIdx >= BUILD_STAGES.length - 1) return undefined;
        const timer = setTimeout(() => {
            setStageIdx((idx) => {
                const next = Math.min(idx + 1, BUILD_STAGES.length - 1);
                pushLog(`Build stage: ${BUILD_STAGES[next].title} -> ${BUILD_STAGES[next].artifact}`);
                if (next >= BUILD_STAGES.length - 1) setPipelinePlaying(false);
                return next;
            });
        }, 900);
        return () => clearTimeout(timer);
    }, [pipelinePlaying, activeTab, stageIdx]);

    // Displayed code lines based on bugType in Tab 2
    const displayedLines = BASE_LINES.map((line, i) => {
        const lineNum = i + 1;
        if (activeTab === 2) {
            if (bugType === 'compile' && lineNum === 6) return '    int score2 = 90          // MISSING SEMICOLON!';
            if (bugType === 'runtime' && lineNum === 7) return '    int count = 0;           // ZERO DIVISOR BUG!';
            if (bugType === 'logical' && lineNum === 8) return '    int avg = score1 + score2 / count; // NO ( )!';
        }
        return line;
    });

    const scenario = BUG_SCENARIOS[bugType];

    // Live Watch Variables for Tab 2 Debugger
    const watchVars = (() => {
        const cur = debugLine || 10;
        return {
            score1: cur >= 5 ? 80 : '—',
            score2: cur >= 6 ? 90 : '—',
            count: cur >= 7 ? (bugType === 'runtime' ? 0 : 2) : '—',
            avg:
                cur >= 8
                    ? bugType === 'runtime'
                        ? 'ERR (÷0)'
                        : bugType === 'logical'
                            ? 125
                            : 85
                    : '—'
        };
    })();

    const toggleBreakpoint = (lineNum) => {
        if (lineNum < 5 || lineNum > 10) return;
        setBreakpoints((prev) => {
            const exists = prev.includes(lineNum);
            const next = exists ? prev.filter((l) => l !== lineNum) : [...prev, lineNum].sort((a, b) => a - b);
            pushLog(`${exists ? 'Removed' : 'Set'} breakpoint on Line ${lineNum}.`);
            return next;
        });
    };

    const handleStartDebug = () => {
        if (bugType === 'compile') {
            setDebugLine(6);
            setDebugStatus('Error');
            pushLog('g++ failed at Line 6: expected \';\' before \'int\'. Cannot start debugger!');
            return;
        }
        const firstBp = breakpoints.find((l) => l >= 5 && l <= 10);
        const startAt = firstBp || 5;
        setDebugLine(startAt);
        setDebugStatus(firstBp ? 'Breakpoint' : 'Breakpoint');
        pushLog(`Debugger paused at Line ${startAt}${firstBp ? ' (Breakpoint hit!)' : ''}.`);
    };

    const handleStepOver = () => {
        if (bugType === 'compile') return;
        if (debugLine === null) {
            handleStartDebug();
            return;
        }
        if (debugLine === 8 && bugType === 'runtime') {
            setDebugStatus('Error');
            pushLog('Runtime Crash at Line 8: SIGFPE Division by zero (count == 0)!');
            return;
        }
        if (debugLine >= 10) {
            setDebugLine(null);
            setDebugStatus('Finished');
            pushLog(`Program exited cleanly. Output: "${scenario.output}"`);
            return;
        }
        const nextLine = debugLine + 1;
        setDebugLine(nextLine);
        setDebugStatus('Breakpoint');
        pushLog(`Stepped Over (F10) to Line ${nextLine}.`);
    };

    const handleContinue = () => {
        if (bugType === 'compile') return;
        const from = debugLine ? debugLine + 1 : 5;
        if (bugType === 'runtime' && from <= 8) {
            setDebugLine(8);
            setDebugStatus('Error');
            pushLog('Crashed at Line 8 during Continue (F5): Division by zero!');
            return;
        }
        const nextBp = breakpoints.find((l) => l >= from && l <= 10);
        if (nextBp) {
            setDebugLine(nextBp);
            setDebugStatus('Breakpoint');
            pushLog(`Continued (F5) -> paused at Breakpoint Line ${nextBp}.`);
        } else {
            setDebugLine(null);
            setDebugStatus('Finished');
            pushLog(`Continued (F5) -> Finished! Output: "${scenario.output}"`);
        }
    };

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(displayedLines.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    const currentStage = BUILD_STAGES[stageIdx];
    const footerStatus =
        activeTab === 1
            ? stageIdx === BUILD_STAGES.length - 1
                ? 'Executed (0)'
                : currentStage.title
            : bugType === 'compile'
                ? 'Error'
                : debugStatus;

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 1.3
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-slate-200/80 shadow-xs dark:bg-[#0D181B] dark:border-[#1E2E33]">
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(1);
                            setBugType('clean');
                            setDebugLine(null);
                            pushLog('Switched to 1. Compile & Execute Pipeline');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 1
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <Cpu className="w-3.5 h-3.5" />
                        <span>1. Compile &amp; Execute Pipeline</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(2);
                            setPipelinePlaying(false);
                            pushLog('Switched to 2. Bug Detective & Step Debugger');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 2
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <Bug className="w-3.5 h-3.5" />
                        <span>2. Bug Detective &amp; Step Debugger</span>
                    </button>
                </div>
            </div>

            {/* Two-Column Studio */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* LEFT COLUMN (5 cols): macOS Reference Code Window with Clickable Breakpoints */}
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
                                &gt;_ debug_average.cpp
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-[#2DD4BF]/15 text-[#5EEAD4] border border-[#2DD4BF]/30">
                                g++ -g -std=c++17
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
                            const hasBp = activeTab === 2 && breakpoints.includes(lineNum);
                            const canBp = activeTab === 2 && lineNum >= 5 && lineNum <= 10;
                            const isBugLine = activeTab === 2 && scenario.bugLine === lineNum;
                            const isActive =
                                activeTab === 1
                                    ? currentStage.lines.includes(lineNum)
                                    : debugLine === lineNum;

                            return (
                                <div
                                    key={lineNum}
                                    onClick={() => canBp && toggleBreakpoint(lineNum)}
                                    title={canBp ? 'Click to toggle Breakpoint' : undefined}
                                    className={`flex items-center px-2 py-0.5 rounded transition-colors ${
                                        canBp ? 'cursor-pointer hover:bg-slate-800/40' : ''
                                    } ${
                                        isBugLine
                                            ? 'bg-rose-500/20 border-l-2 border-rose-400 text-rose-200'
                                            : isActive
                                                ? 'bg-[#2DD4BF]/15 border-l-2 border-[#2DD4BF] text-white'
                                                : 'text-slate-300 border-l-2 border-transparent'
                                    }`}
                                >
                                    <span className="w-4 shrink-0 flex items-center justify-center mr-1">
                                        {hasBp && <span className="w-2.5 h-2.5 rounded-full bg-rose-500 inline-block" />}
                                    </span>
                                    <span className="w-5 shrink-0 select-none text-slate-500 text-right mr-3">
                                        {lineNum}
                                    </span>
                                    <span className="whitespace-pre">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="px-4 py-2 bg-[#111E22] border-t border-[#1E2E33] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                        <span className="text-slate-400">
                            Command: <span className="text-[#2DD4BF] font-semibold">g++ -g debug_average.cpp -o app</span>
                        </span>
                        <span className="text-slate-400">
                            Status:{' '}
                            <span
                                className={`font-semibold ${
                                    footerStatus === 'Error' ? 'text-rose-400' : 'text-[#2DD4BF]'
                                }`}
                            >
                                {footerStatus}
                            </span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Lab */}
                <div className="lg:col-span-7 space-y-4">
                    {activeTab === 1 ? (
                        <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                    5-Stage Compile &amp; Execute Conveyor Belt
                                </span>
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setPipelinePlaying((p) => !p)}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white dark:bg-[#2DD4BF] dark:hover:bg-[#5EEAD4] dark:text-[#091315]"
                                    >
                                        {pipelinePlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                        {pipelinePlaying ? 'Pause' : 'Auto-Run Build'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setPipelinePlaying(false);
                                            const next = (stageIdx + 1) % BUILD_STAGES.length;
                                            setStageIdx(next);
                                            pushLog(`Build stage: ${BUILD_STAGES[next].title} -> ${BUILD_STAGES[next].artifact}`);
                                        }}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#0D181B]"
                                    >
                                        Step Forward
                                        <SkipForward className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setPipelinePlaying(false);
                                            setStageIdx(0);
                                            pushLog('Reset build pipeline to Stage 1 (Editor).');
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#0D181B] text-[#475569] dark:text-[#94A3B8]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* 5 Conveyor Boxes */}
                            <div className="grid grid-cols-1 sm:grid-cols-5 gap-2">
                                {BUILD_STAGES.map((st, idx) => {
                                    const active = idx === stageIdx;
                                    const done = idx < stageIdx;
                                    return (
                                        <button
                                            key={st.id}
                                            type="button"
                                            onClick={() => {
                                                setPipelinePlaying(false);
                                                setStageIdx(idx);
                                                pushLog(`Inspected ${st.title}: ${st.artifact}`);
                                            }}
                                            className={`text-left p-2.5 rounded-xl border transition-all ${
                                                active
                                                    ? 'bg-[#ECFDF5] border-[#047857] ring-2 ring-[#047857]/15 dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF]'
                                                    : done
                                                        ? 'bg-[#ECFDF5]/50 border-[#A7F3D0] dark:bg-[#2DD4BF]/5 dark:border-[#2DD4BF]/30'
                                                        : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            <div className="text-[11px] font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                                {st.title}
                                            </div>
                                            <div className="text-[10px] font-mono font-semibold text-[#047857] dark:text-[#5EEAD4] mt-1 truncate">
                                                {st.artifact}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Stage Explanation + Artifact Preview */}
                            <div className="p-3.5 rounded-xl bg-[#ECFDF5] dark:bg-[#2DD4BF]/10 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 space-y-2">
                                <div className="flex items-start gap-2 text-xs text-[#047857] dark:text-[#5EEAD4]">
                                    <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                                    <span className="font-medium leading-relaxed">{currentStage.desc}</span>
                                </div>
                                <div className="p-2.5 rounded-lg bg-[#0D181B] text-[#2DD4BF] font-mono text-xs">
                                    {currentStage.preview}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                            {/* Part A: 3 Types of Bugs */}
                            <div className="space-y-2.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        Part A · 3 Types of C++ Bugs
                                    </span>
                                    {bugType !== 'clean' && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setBugType('clean');
                                                setDebugLine(null);
                                                setDebugStatus('Ready');
                                                pushLog('Fixed bug! Clean code compiles and outputs Average = 85.');
                                            }}
                                            className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            <Wrench className="w-3 h-3" />
                                            Fix This Bug ✨
                                        </button>
                                    )}
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                    {Object.values(BUG_SCENARIOS).map((sc) => {
                                        const active = bugType === sc.id;
                                        return (
                                            <button
                                                key={sc.id}
                                                type="button"
                                                onClick={() => {
                                                    setBugType(sc.id);
                                                    setDebugLine(sc.id === 'compile' ? 6 : null);
                                                    setDebugStatus(sc.id === 'compile' ? 'Error' : 'Ready');
                                                    pushLog(`Loaded scenario: ${sc.label}`);
                                                }}
                                                className={`p-2.5 rounded-xl border text-left transition-all ${
                                                    active
                                                        ? sc.id === 'clean'
                                                            ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF] dark:text-[#5EEAD4]'
                                                            : sc.id === 'logical'
                                                                ? 'bg-[#FEF3C7] border-[#B45309] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400 dark:text-amber-300'
                                                                : 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C] dark:bg-rose-400/15 dark:border-rose-400 dark:text-rose-300'
                                                        : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                                }`}
                                            >
                                                <div className="text-[11px] font-bold">{sc.label}</div>
                                                <div className="text-[10px] opacity-80 mt-0.5">{sc.badge}</div>
                                            </button>
                                        );
                                    })}
                                </div>

                                <div
                                    className={`p-3 rounded-xl border text-xs space-y-1 ${
                                        bugType === 'clean'
                                            ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857] dark:bg-[#2DD4BF]/10 dark:border-[#2DD4BF]/30 dark:text-[#5EEAD4]'
                                            : bugType === 'logical'
                                                ? 'bg-[#FEF3C7] border-[#FDE68A] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400/30 dark:text-amber-300'
                                                : 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C] dark:bg-rose-400/15 dark:border-rose-400/30 dark:text-rose-300'
                                    }`}
                                >
                                    <div className="font-semibold flex items-center gap-1.5">
                                        {bugType === 'clean' ? (
                                            <CheckCircle2 className="w-4 h-4 shrink-0" />
                                        ) : (
                                            <AlertTriangle className="w-4 h-4 shrink-0" />
                                        )}
                                        <span>{scenario.explanation}</span>
                                    </div>
                                    {scenario.errorText && (
                                        <div className="font-mono text-[11px] pt-1">{scenario.errorText}</div>
                                    )}
                                </div>
                            </div>

                            {/* Part B: Breakpoint & Variable Watch Inspector */}
                            <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#1E2E33] space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-1.5 text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        <CircleDot className="w-3.5 h-3.5 text-rose-500" />
                                        Part B · Breakpoints &amp; Variable Watch (click line numbers on left!)
                                    </div>
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <button
                                            type="button"
                                            onClick={handleStartDebug}
                                            className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            Debug ▶
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleStepOver}
                                            className="px-2.5 py-1 rounded-lg text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#0D181B]"
                                        >
                                            Step Over (F10)
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleContinue}
                                            className="px-2.5 py-1 rounded-lg text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#0D181B]"
                                        >
                                            Continue (F5)
                                        </button>
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                    {Object.entries(watchVars).map(([name, val]) => (
                                        <div
                                            key={name}
                                            className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] font-mono text-xs"
                                        >
                                            <div className="text-[10px] text-[#475569] dark:text-[#94A3B8]">{name}</div>
                                            <div className="font-bold text-[#0F172A] dark:text-[#2DD4BF] mt-0.5">{val}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Compact Build Commands & Bug Types Quick-Reference Table */}
            <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2.5">
                    <Layers className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        C++ Build Commands &amp; Bug Types Quick-Reference
                    </h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                <th className="py-2 px-3 font-semibold">Command / Bug Type</th>
                                <th className="py-2 px-3 font-semibold">Category</th>
                                <th className="py-2 px-3 font-semibold">What Happens</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                            {REFERENCE_ROWS.map((row) => (
                                <tr key={row.item} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                    <td className="py-2 px-3 font-mono font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">
                                        {row.item}
                                    </td>
                                    <td className="py-2 px-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC] whitespace-nowrap">
                                        {row.kind}
                                    </td>
                                    <td className="py-2 px-3 text-[#475569] dark:text-[#94A3B8]">{row.desc}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Bottom Console Card: Execution & Debugger Log */}
            <div className="rounded-2xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-slate-300 p-4 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1E2E33] pb-1.5 mb-1.5">
                    <span className="font-bold text-[#0F172A] dark:text-[#2DD4BF]">
                        &gt;_ C++ Module 1.3 Execution &amp; Debugger Log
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
