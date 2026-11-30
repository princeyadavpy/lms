import React, { useState, useEffect } from 'react';
import {
    Play,
    Pause,
    RotateCcw,
    SkipForward,
    Copy,
    Check,
    Terminal,
    Code2,
    Cpu,
    Bug,
    Wrench,
    ArrowRight,
    Sparkles,
    Layers
} from 'lucide-react';

// ─── Tab 1 Code: 8-Line Beginner Program ──────────────────────────────────────
const TAB1_CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int main() {',
    '    string name = "Anshul";',
    '    cout << "Welcome to C++, " << name << "!" << endl;',
    '    return 0;',
    '}'
];

// ─── Tab 2 Code: Interactive cin / cout Program ───────────────────────────────
const TAB2_CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int main() {',
    '    string userName; int favNum;',
    '    cin >> userName >> favNum;          // Read keyboard input',
    '    cout << "Hello " << userName << "! "',
    '         << "Lucky x 2 = " << (favNum * 2) << endl;',
    '    return 0;',
    '}'
];

// ─── Tab 1: 6 Clickable X-Ray Puzzle Bricks ───────────────────────────────────
const ANATOMY_BRICKS = [
    {
        id: 'include',
        line: 1,
        code: '#include <iostream>',
        badge: 'Toolbox Import',
        analogy: 'Like opening your kitchen drawer before cooking—this brings in cout and cin tools so C++ knows how to talk to the screen and keyboard.'
    },
    {
        id: 'namespace',
        line: 2,
        code: 'using namespace std;',
        badge: 'Shortcut Pass',
        analogy: 'Lets you write cout instead of std::cout every time—like calling your friend by their first name instead of their full formal name.'
    },
    {
        id: 'main',
        line: 4,
        code: 'int main()',
        badge: 'Start Door',
        analogy: 'The front door of every C++ program! No matter how big your app is, the computer always knocks on main() first.'
    },
    {
        id: 'var',
        line: 5,
        code: 'string name = "Anshul";',
        badge: 'Memory Box + ;',
        analogy: 'Creates a labeled RAM box named "name" holding "Anshul". Every C++ statement ends with ; just like a sentence ends with a period!'
    },
    {
        id: 'cout',
        line: 6,
        code: 'cout << ... << endl;',
        badge: 'Screen Megaphone',
        analogy: 'The << arrows push text out to the console screen like a megaphone, and endl hits the Enter key to move to a new line.'
    },
    {
        id: 'return',
        line: 7,
        code: 'return 0;',
        badge: 'All-OK Exit Signal',
        analogy: 'Hands a thumbs-up "0" back to the operating system to say: "Program finished cleanly with zero errors!"'
    }
];

// ─── Tab 2: 4-Stage Compilation Pipeline ──────────────────────────────────────
const PIPELINE_STAGES = [
    {
        id: 'source',
        step: 1,
        title: '1. Source Code',
        file: 'hello.cpp',
        desc: 'Human-readable C++ text you typed in your editor.'
    },
    {
        id: 'preprocessor',
        step: 2,
        title: '2. Preprocessor',
        file: '#include',
        desc: 'Pastes <iostream> header tools directly into your file.'
    },
    {
        id: 'compiler',
        step: 3,
        title: '3. Compiler (g++)',
        file: 'hello.o',
        desc: 'Translates C++ into machine instructions (010101...).'
    },
    {
        id: 'linker',
        step: 4,
        title: '4. Linker (ld)',
        file: 'hello.exe',
        desc: 'Connects cout/cin library code to build the runnable .exe!'
    }
];

// ─── Referencing Code Cheat-Sheet ─────────────────────────────────────────────
const CHEATSHEET_ROWS = [
    {
        token: '#include <iostream>',
        line: 'L1',
        job: 'Imports input/output stream tools (cout, cin, endl) before compiling.'
    },
    {
        token: 'std::cout <<',
        line: 'L6',
        job: 'Character Output stream: << arrows send data to the terminal screen.'
    },
    {
        token: 'std::cin >>',
        line: 'Tab 2 · L6',
        job: 'Character Input stream: >> arrows store keyboard input into variables.'
    },
    {
        token: '// comment',
        line: 'Any',
        job: 'Human note ignored by the compiler so you can explain tricky lines.'
    },
    {
        token: '; (semicolon)',
        line: 'L2, L5–L7',
        job: 'Statement terminator (full-stop). Missing it stops the compiler!'
    },
    {
        token: 'return 0;',
        line: 'L7',
        job: 'Exits main() and tells the OS the program succeeded.'
    }
];

export default function CppIntroVisualizer() {
    const [activeTab, setActiveTab] = useState(1);

    // ─── Tab 1 State ──────────────────────────────────────────────────────────
    const [selectedBrickIdx, setSelectedBrickIdx] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [bugMode, setBugMode] = useState('none'); // 'none' | 'semicolon' | 'include'

    // ─── Tab 2 State ──────────────────────────────────────────────────────────
    const [pipelineIdx, setPipelineIdx] = useState(0);
    const [pipelineRunning, setPipelineRunning] = useState(false);
    const [userName, setUserName] = useState('Anshul');
    const [favNum, setFavNum] = useState('7');
    const [ioLineHighlight, setIoLineHighlight] = useState(6);
    const [consoleOutput, setConsoleOutput] = useState('Hello Anshul! Lucky x 2 = 14');

    // ─── Shared Code Copy & Execution Log ─────────────────────────────────────
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'C++17 Studio ready: Click any code brick or step line-by-line to inspect hello.cpp!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    // Tab 1 Auto-Play
    useEffect(() => {
        if (!isPlaying || activeTab !== 1) return undefined;
        if (selectedBrickIdx >= ANATOMY_BRICKS.length - 1) return undefined;
        const timer = setTimeout(() => {
            setSelectedBrickIdx((idx) => {
                const next = Math.min(idx + 1, ANATOMY_BRICKS.length - 1);
                pushLog(`Stepped to ${ANATOMY_BRICKS[next].badge}: ${ANATOMY_BRICKS[next].code}`);
                if (next >= ANATOMY_BRICKS.length - 1) setIsPlaying(false);
                return next;
            });
        }, 1050);
        return () => clearTimeout(timer);
    }, [isPlaying, activeTab, selectedBrickIdx]);

    // Tab 2 Pipeline Auto-Run
    useEffect(() => {
        if (!pipelineRunning || activeTab !== 2) return undefined;
        if (pipelineIdx >= PIPELINE_STAGES.length - 1) return undefined;
        const timer = setTimeout(() => {
            setPipelineIdx((idx) => {
                const next = Math.min(idx + 1, PIPELINE_STAGES.length - 1);
                pushLog(`Build stage: ${PIPELINE_STAGES[next].title} (${PIPELINE_STAGES[next].file})`);
                if (next >= PIPELINE_STAGES.length - 1) setPipelineRunning(false);
                return next;
            });
        }, 800);
        return () => clearTimeout(timer);
    }, [pipelineRunning, activeTab, pipelineIdx]);

    const currentBrick = ANATOMY_BRICKS[selectedBrickIdx];

    // Display lines in left code window (apply bugMode in Tab 1)
    const displayedLines = activeTab === 1
        ? TAB1_CODE_LINES.map((line, i) => {
            if (bugMode === 'include' && i === 0) return '// #include <iostream>  <-- REMOVED!';
            if (bugMode === 'semicolon' && i === 5) return '    cout << "Welcome to C++, " << name << "!" << endl  // MISSING ;';
            return line;
        })
        : TAB2_CODE_LINES;

    const activeCodeLine = activeTab === 1
        ? bugMode === 'include'
            ? 6
            : bugMode === 'semicolon'
                ? 7
                : currentBrick.line
        : ioLineHighlight;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(displayedLines.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    const handleRunCout = (e) => {
        e.preventDefault();
        const safeName = userName.trim() || 'Coder';
        const parsed = Number(favNum);
        const doubled = Number.isFinite(parsed) ? parsed * 2 : 0;
        const msg = `Hello ${safeName}! Lucky x 2 = ${doubled}`;
        setConsoleOutput(msg);
        setIoLineHighlight(7);
        pushLog(`cin >> "${safeName}" >> ${Number.isFinite(parsed) ? parsed : 0}  ==>  cout: "${msg}"`);
    };

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Horizontal Segmented Pill Navigation Bar (2 Focused Tabs) */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 1.1
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-slate-200/80 shadow-xs dark:bg-[#0D181B] dark:border-[#1E2E33]">
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(1);
                            setPipelineRunning(false);
                            pushLog('Switched to 1. Anatomy of a C++ Program');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 1
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <Code2 className="w-3.5 h-3.5" />
                        <span>1. Anatomy of a C++ Program</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(2);
                            setIsPlaying(false);
                            pushLog('Switched to 2. Build Pipeline & cout/cin I/O');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 2
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <Cpu className="w-3.5 h-3.5" />
                        <span>2. Build Pipeline &amp; cout/cin I/O</span>
                    </button>
                </div>
            </div>

            {/* Two-Column Interactive Studio */}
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
                                &gt;_ intro_hello.cpp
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

                    <div className="p-3.5 font-mono text-xs leading-relaxed overflow-x-auto">
                        {displayedLines.map((line, idx) => {
                            const lineNum = idx + 1;
                            const isActive = activeCodeLine === lineNum;
                            const isBrokenLine =
                                activeTab === 1 &&
                                ((bugMode === 'include' && lineNum === 1) ||
                                    (bugMode === 'semicolon' && lineNum === 6));
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-1 rounded transition-colors ${
                                        isBrokenLine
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
                            Compiler: <span className="text-[#2DD4BF] font-semibold">g++ -std=c++17</span>
                        </span>
                        <span className="text-slate-400">
                            Entry: <span className="text-[#2DD4BF] font-semibold">int main()</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Lab */}
                <div className="lg:col-span-7 space-y-4">
                    {activeTab === 1 ? (
                        <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                    Click Any Code Brick to X-Ray It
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
                                            const next = (selectedBrickIdx + 1) % ANATOMY_BRICKS.length;
                                            setSelectedBrickIdx(next);
                                            pushLog(`Inspected ${ANATOMY_BRICKS[next].badge}: ${ANATOMY_BRICKS[next].code}`);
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
                                            setSelectedBrickIdx(0);
                                            pushLog('Reset Anatomy bricks to Line 1.');
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#0D181B] text-[#475569] dark:text-[#94A3B8]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* 6 Clickable Puzzle Bricks */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {ANATOMY_BRICKS.map((brick, idx) => {
                                    const active = bugMode === 'none' && selectedBrickIdx === idx;
                                    return (
                                        <button
                                            key={brick.id}
                                            type="button"
                                            onClick={() => {
                                                setIsPlaying(false);
                                                setBugMode('none');
                                                setSelectedBrickIdx(idx);
                                                pushLog(`Clicked ${brick.badge}: ${brick.code}`);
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
                                                    {brick.badge}
                                                </span>
                                                <span className="text-[10px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                                    L{brick.line}
                                                </span>
                                            </div>
                                            <div className="font-mono text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] truncate">
                                                {brick.code}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Plain-English Analogy + Live RAM Box -> Console Screen */}
                            {bugMode === 'none' ? (
                                <div className="p-3.5 rounded-xl bg-[#ECFDF5] dark:bg-[#2DD4BF]/10 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 space-y-2.5">
                                    <div className="flex items-start gap-2 text-xs text-[#047857] dark:text-[#5EEAD4]">
                                        <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                                        <span className="font-medium leading-relaxed">{currentBrick.analogy}</span>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-2 pt-2 border-t border-[#A7F3D0]/60 dark:border-[#2DD4BF]/20 text-xs font-mono">
                                        <span
                                            className={`px-2.5 py-1 rounded-lg border ${
                                                currentBrick.line >= 5
                                                    ? 'bg-white dark:bg-[#0D181B] border-[#047857] text-[#047857] dark:border-[#2DD4BF] dark:text-[#5EEAD4] font-bold'
                                                    : 'bg-white/60 dark:bg-[#0D181B]/60 border-[#CBD5E1] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]'
                                            }`}
                                        >
                                            RAM [name] = &quot;Anshul&quot;
                                        </span>
                                        <ArrowRight className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                                        <span
                                            className={`px-2.5 py-1 rounded-lg border ${
                                                currentBrick.line >= 6
                                                    ? 'bg-[#0D181B] border-[#047857] text-[#2DD4BF] font-bold'
                                                    : 'bg-white/60 dark:bg-[#0D181B]/60 border-[#CBD5E1] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]'
                                            }`}
                                        >
                                            {currentBrick.line >= 6
                                                ? 'Screen: Welcome to C++, Anshul!'
                                                : 'Screen: (waiting for cout...)'}
                                        </span>
                                    </div>
                                </div>
                            ) : (
                                <div className="p-3.5 rounded-xl bg-[#FFF1F2] dark:bg-rose-500/15 border border-[#FECDD3] dark:border-rose-400/30 text-xs text-[#BE123C] dark:text-rose-300 space-y-2">
                                    <div className="font-bold flex items-center gap-1.5">
                                        <Bug className="w-4 h-4" />
                                        Compiler Stopped!
                                    </div>
                                    <div className="font-mono">
                                        {bugMode === 'semicolon'
                                            ? "intro_hello.cpp:7:5: error: expected ';' before 'return'"
                                            : "intro_hello.cpp:6:5: error: 'cout' was not declared in this scope"}
                                    </div>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setBugMode('none');
                                            pushLog('Fixed syntax bug! Code compiles cleanly.');
                                        }}
                                        className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-[#BE123C] text-white font-semibold"
                                    >
                                        <Wrench className="w-3 h-3" />
                                        Fix Code in 1 Click
                                    </button>
                                </div>
                            )}

                            {/* Break the Code! Bug Toggle */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0] dark:border-[#1E2E33]">
                                <span className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
                                    Break the Code! (Bug Toggle):
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlaying(false);
                                            const next = bugMode === 'semicolon' ? 'none' : 'semicolon';
                                            setBugMode(next);
                                            pushLog(
                                                next === 'semicolon'
                                                    ? "Removed ';' on Line 6 -> expected ';' before 'return'!"
                                                    : 'Restored semicolon on Line 6.'
                                            );
                                        }}
                                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
                                            bugMode === 'semicolon'
                                                ? 'bg-rose-600 text-white border-rose-600'
                                                : 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3] dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30'
                                        }`}
                                    >
                                        {bugMode === 'semicolon' ? 'Restore ;' : 'Drop ; Semicolon'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlaying(false);
                                            const next = bugMode === 'include' ? 'none' : 'include';
                                            setBugMode(next);
                                            pushLog(
                                                next === 'include'
                                                    ? "Removed #include <iostream> -> 'cout' was not declared!"
                                                    : 'Restored #include <iostream>.'
                                            );
                                        }}
                                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
                                            bugMode === 'include'
                                                ? 'bg-rose-600 text-white border-rose-600'
                                                : 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3] dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30'
                                        }`}
                                    >
                                        {bugMode === 'include' ? 'Restore #include' : 'Remove #include'}
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-5">
                            {/* Part A: 4-Stage Compilation Pipeline */}
                            <div className="space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        Part A · 4-Stage C++ Compilation Pipeline
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setPipelineIdx(0);
                                            setPipelineRunning(true);
                                            pushLog('Started g++ build pipeline: hello.cpp -> hello.exe');
                                        }}
                                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white dark:bg-[#2DD4BF] dark:hover:bg-[#5EEAD4] dark:text-[#091315]"
                                    >
                                        Compile &amp; Run ▶
                                    </button>
                                </div>

                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                    {PIPELINE_STAGES.map((stage, idx) => {
                                        const active = idx === pipelineIdx;
                                        const done = idx < pipelineIdx;
                                        return (
                                            <button
                                                key={stage.id}
                                                type="button"
                                                onClick={() => {
                                                    setPipelineRunning(false);
                                                    setPipelineIdx(idx);
                                                    pushLog(`Inspected ${stage.title}: ${stage.desc}`);
                                                }}
                                                className={`text-left p-3 rounded-xl border transition-all ${
                                                    active
                                                        ? 'bg-[#ECFDF5] border-[#047857] ring-2 ring-[#047857]/15 dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF]'
                                                        : done
                                                            ? 'bg-[#ECFDF5]/50 border-[#A7F3D0] dark:bg-[#2DD4BF]/5 dark:border-[#2DD4BF]/30'
                                                            : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                                }`}
                                            >
                                                <div className="text-[11px] font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                                    {stage.title}
                                                </div>
                                                <div className="text-[10px] font-mono font-semibold text-[#047857] dark:text-[#5EEAD4] mt-0.5">
                                                    {stage.file}
                                                </div>
                                            </button>
                                        );
                                    })}
                                </div>

                                <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] text-xs text-[#475569] dark:text-[#94A3B8]">
                                    <span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {PIPELINE_STAGES[pipelineIdx].title}:
                                    </span>{' '}
                                    {PIPELINE_STAGES[pipelineIdx].desc}
                                </div>
                            </div>

                            {/* Part B: Live cin >> & cout << Interactive Console Toy */}
                            <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E2E33] space-y-3">
                                <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] block">
                                    Part B · Live <code className="font-mono">cin &gt;&gt;</code> &amp;{' '}
                                    <code className="font-mono">cout &lt;&lt;</code> Console Toy
                                </span>

                                <form onSubmit={handleRunCout} className="grid grid-cols-1 sm:grid-cols-12 gap-2.5 items-end">
                                    <div className="sm:col-span-5">
                                        <label className="block text-[11px] font-mono text-[#475569] dark:text-[#94A3B8] mb-1">
                                            cin &gt;&gt; userName
                                        </label>
                                        <input
                                            type="text"
                                            value={userName}
                                            maxLength={16}
                                            onFocus={() => setIoLineHighlight(6)}
                                            onChange={(e) => setUserName(e.target.value)}
                                            className="w-full px-3 py-1.5 rounded-xl border border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#0D181B] text-xs font-mono text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none focus:border-[#134E4A] dark:focus:border-[#2DD4BF]"
                                        />
                                    </div>
                                    <div className="sm:col-span-4">
                                        <label className="block text-[11px] font-mono text-[#475569] dark:text-[#94A3B8] mb-1">
                                            cin &gt;&gt; favNum
                                        </label>
                                        <input
                                            type="number"
                                            value={favNum}
                                            onFocus={() => setIoLineHighlight(6)}
                                            onChange={(e) => setFavNum(e.target.value)}
                                            className="w-full px-3 py-1.5 rounded-xl border border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#0D181B] text-xs font-mono text-[#0F172A] dark:text-[#F8FAFC] focus:outline-none focus:border-[#134E4A] dark:focus:border-[#2DD4BF]"
                                        />
                                    </div>
                                    <div className="sm:col-span-3">
                                        <button
                                            type="submit"
                                            className="w-full px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white dark:bg-[#2DD4BF] dark:hover:bg-[#5EEAD4] dark:text-[#091315]"
                                        >
                                            Run cout
                                        </button>
                                    </div>
                                </form>

                                <div className="p-3 rounded-xl bg-[#0D181B] border border-[#1E2E33] font-mono text-xs text-[#2DD4BF]">
                                    <span className="text-slate-400 mr-2">$ ./hello.exe &rarr;</span>
                                    {consoleOutput}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Compact Referencing Code Cheat-Sheet */}
            <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2.5">
                    <Layers className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        Referencing Code Cheat-Sheet
                    </h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                <th className="py-2 px-3 font-semibold">Line</th>
                                <th className="py-2 px-3 font-semibold">C++ Token</th>
                                <th className="py-2 px-3 font-semibold">Plain-English Job</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                            {CHEATSHEET_ROWS.map((row) => (
                                <tr key={row.token} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                    <td className="py-2 px-3 font-mono font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">
                                        {row.line}
                                    </td>
                                    <td className="py-2 px-3 font-mono text-[#0F172A] dark:text-[#F8FAFC] whitespace-nowrap">
                                        {row.token}
                                    </td>
                                    <td className="py-2 px-3 text-[#475569] dark:text-[#94A3B8]">{row.job}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Bottom Console Card: C++ Module 1.1 Execution Log */}
            <div className="rounded-2xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-slate-300 p-4 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1E2E33] pb-1.5 mb-1.5">
                    <span className="font-bold text-[#0F172A] dark:text-[#2DD4BF]">
                        &gt;_ C++ Module 1.1 Execution Log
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
