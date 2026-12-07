import React, { useEffect, useState } from 'react';
import {
    AlertTriangle,
    Check,
    Clock,
    Copy,
    Cpu,
    Pause,
    Play,
    RotateCcw,
    Sparkles,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    compare: [
        '# Python 3: Clean, readable, zero boilerplate!',
        'print("Hello World!")',
        '',
        'a, b = 10, 5',
        'print(a + b)',
        '',
        'for i in range(3):',
        '    print("Hi!", i)',
    ],
    interpreter: [
        '# hello.py — Read line-by-line by Python PVM',
        'name = "Anshul"',
        'print("Welcome", name)',
        'print(10 + 5)',
        '# If Line 3 had a typo, Lines 1 & 2 STILL ran first!',
    ],
    timeline: [
        '# Python History Highlights',
        'creator = "Guido van Rossum"',
        'year_started = 1989  # Hobby project in Netherlands',
        'first_release = 1991 # Python 0.9.0',
        'python_3 = 2008      # print() became a function!',
        'print(f"{creator} started Python in {year_started}!")',
    ],
};

const COMPARE_TASKS = [
    {
        id: 'hello',
        label: '1. Say Hello',
        cppLines: ['#include <iostream>', 'using namespace std;', 'int main() {', '    cout << "Hello World!";', '    return 0;', '}'],
        pyLines: ['print("Hello World!")'],
        output: 'Hello World!',
        saved: '6 Lines in C++ -> 1 Line in Python',
        line: 2,
    },
    {
        id: 'add',
        label: '2. Add Two Numbers',
        cppLines: ['#include <iostream>', 'int main() {', '    int a = 10, b = 5;', '    std::cout << a + b;', '    return 0;', '}'],
        pyLines: ['a, b = 10, 5', 'print(a + b)'],
        output: '15',
        saved: '6 Lines in C++ -> 2 Lines in Python',
        line: 5,
    },
    {
        id: 'loop',
        label: '3. Loop 3 Times',
        cppLines: ['#include <iostream>', 'int main() {', '    for (int i = 0; i < 3; i++) {', '        std::cout << "Hi! " << i << "\\n";', '    }', '}'],
        pyLines: ['for i in range(3):', '    print("Hi!", i)'],
        output: 'Hi! 0 | Hi! 1 | Hi! 2',
        saved: '6 Lines in C++ -> 2 Lines in Python',
        line: 8,
    },
];

const TIMELINE_MILESTONES = [
    {
        era: 'Dec 1989',
        title: 'Christmas Hobby Project',
        desc: 'Guido van Rossum starts Python in the Netherlands — named after "Monty Python\'s Flying Circus", NOT the snake!',
    },
    {
        era: 'Feb 1991',
        title: 'Python 0.9.0 Public Release',
        desc: 'Already shipped with functions, lists, strings, and exception handling!',
    },
    {
        era: 'Oct 2000',
        title: 'Python 2.0',
        desc: 'Introduced list comprehensions and cycle-detecting garbage collection.',
    },
    {
        era: 'Dec 2008',
        title: 'Python 3.0 Overhaul',
        desc: 'Modernized the language: `print()` became a function and strings became native Unicode.',
    },
    {
        era: '2020s–Present',
        title: '#1 for AI, Data & Backend',
        desc: 'Powers YouTube, Instagram, Netflix, PyTorch, and modern AI pipelines.',
    },
];

const QUICK_FACTS = [
    { fact: 'Creator & Origin', detail: 'Guido van Rossum (Started Dec 1989, Released 1991)' },
    { fact: 'Name Inspiration', detail: 'BBC comedy "Monty Python\'s Flying Circus" (not the reptile!)' },
    { fact: 'Typing & Execution', detail: 'Dynamically Typed; compiled to Bytecode (.pyc) & run by PVM' },
];

export default function PythonIntroHistoryVisualizer() {
    const [activeTab, setActiveTab] = useState('compare'); // 'compare' | 'interpreter' | 'timeline'
    const [copied, setCopied] = useState(false);

    // Tab 1
    const [taskId, setTaskId] = useState('hello');

    // Tab 2
    const [interpStep, setInterpStep] = useState(0); // 0..3
    const [autoPlay, setAutoPlay] = useState(false);
    const [typoTrap, setTypoTrap] = useState(false);

    // Tab 3
    const [milestoneIdx, setMilestoneIdx] = useState(0);

    const [traceLogs, setTraceLogs] = useState([
        'Python 3 Playground ready! Compare C++ boilerplate vs. Python 1-liners!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const codeLines = TAB_CODES[activeTab];
    const activeTask = COMPARE_TASKS.find((t) => t.id === taskId) || COMPARE_TASKS[0];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const advanceInterp = () => {
        setTypoTrap(false);
        if (interpStep >= 3) {
            setInterpStep(0);
            appendTrace('Reset Python Interpreter conveyor.');
            return;
        }
        const next = interpStep + 1;
        setInterpStep(next);
        if (next === 1) appendTrace('Line 1 -> Bytecode -> PVM stored name = "Anshul" in RAM.');
        if (next === 2) appendTrace('Line 2 -> PVM printed: "Welcome Anshul".');
        if (next === 3) appendTrace('Line 3 -> PVM computed 10 + 5 and printed: "15"!');
    };

    useEffect(() => {
        if (!autoPlay) return undefined;
        const timer = setInterval(() => {
            setInterpStep((prev) => {
                if (prev >= 3) {
                    setAutoPlay(false);
                    return 3;
                }
                return prev + 1;
            });
        }, 900);
        return () => clearInterval(timer);
    }, [autoPlay]);

    const activeLine =
        typoTrap
            ? 4
            : activeTab === 'compare'
            ? activeTask.line
            : activeTab === 'interpreter'
            ? [null, 2, 3, 4][interpStep]
            : milestoneIdx + 2;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Pill Bar (3 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 1.1
                    </span>
                    {[
                        { id: 'compare', label: '1. What is Python? (C++ vs. Python)', icon: <Sparkles className="w-3.5 h-3.5" /> },
                        { id: 'interpreter', label: '2. Interpreter Pipeline (PVM)', icon: <Cpu className="w-3.5 h-3.5" /> },
                        { id: 'timeline', label: '3. Python Time Machine (1989–Present)', icon: <Clock className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setTypoTrap(false);
                                setAutoPlay(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ hello_python.py</span>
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
                            const isError = typoTrap && lineNum === activeLine;
                            const isActive = !typoTrap && lineNum === activeLine;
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
                    {activeTab === 'compare' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {COMPARE_TASKS.map((t) => (
                                        <button
                                            key={t.id}
                                            type="button"
                                            onClick={() => {
                                                setTaskId(t.id);
                                                appendTrace(`Loaded "${t.label}" (${t.saved}).`);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                                                taskId === t.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {t.label}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => appendTrace(`Run Python ▶ Output: ${activeTask.output}`)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-600 text-white"
                                >
                                    <Play className="w-3 h-3" /> Run Python
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2 text-xs font-mono">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] p-2.5">
                                    <div className="text-[10px] uppercase font-bold text-slate-500 mb-1">C++ Boilerplate</div>
                                    {activeTask.cppLines.map((l, i) => (
                                        <div key={i} className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                            {l}
                                        </div>
                                    ))}
                                </div>
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5">
                                    <div className="text-[10px] uppercase font-bold mb-1">Python (Plain English!)</div>
                                    {activeTask.pyLines.map((l, i) => (
                                        <div key={i} className="text-[11.5px] font-bold">
                                            {l}
                                        </div>
                                    ))}
                                    <div className="mt-2 text-[10px] font-semibold opacity-90">
                                        Boilerplate Saved: {activeTask.saved}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'interpreter' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={advanceInterp}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3.5 h-3.5" />
                                        {interpStep >= 3 ? 'Reset' : `Step Line (${interpStep}/3)`}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setAutoPlay((p) => !p)}
                                        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setInterpStep(0);
                                            setTypoTrap(false);
                                            setAutoPlay(false);
                                        }}
                                        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3 h-3" />
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setTypoTrap(true);
                                        setInterpStep(2);
                                        appendTrace('TYPO TRAP: Lines 1 & 2 ran fine, then PVM stopped right at Line 3!');
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300"
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" /> Trigger Typo on Line 3
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono text-center">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] p-2.5">
                                    <div className="text-[10px] uppercase font-bold text-[#475569] dark:text-[#94A3B8]">
                                        1. hello.py
                                    </div>
                                    <div className="font-bold mt-1">
                                        {interpStep === 0 ? 'Waiting...' : `Reading Line ${interpStep}`}
                                    </div>
                                </div>
                                <div className="rounded-lg border border-amber-400 bg-amber-50/70 dark:bg-amber-400/15 p-2.5">
                                    <div className="text-[10px] uppercase font-bold text-amber-800 dark:text-amber-300">
                                        2. Bytecode + PVM
                                    </div>
                                    <div className="font-bold mt-1">
                                        {typoTrap ? 'SyntaxError @ L3!' : interpStep > 0 ? 'Translating...' : 'Idle'}
                                    </div>
                                </div>
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5">
                                    <div className="text-[10px] uppercase font-bold">3. Screen Output</div>
                                    <div className="font-bold mt-1">
                                        {interpStep >= 3 && !typoTrap
                                            ? 'Welcome Anshul | 15'
                                            : interpStep >= 2
                                            ? 'Welcome Anshul'
                                            : '—'}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'timeline' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap gap-1.5 mb-2.5">
                                {TIMELINE_MILESTONES.map((m, idx) => (
                                    <button
                                        key={m.era}
                                        type="button"
                                        onClick={() => {
                                            setMilestoneIdx(idx);
                                            appendTrace(`${m.era} (${m.title}): ${m.desc}`);
                                        }}
                                        className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold ${
                                            milestoneIdx === idx
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {m.era}
                                    </button>
                                ))}
                            </div>
                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-3 text-xs">
                                <div className="font-bold text-sm">
                                    {TIMELINE_MILESTONES[milestoneIdx].era} — {TIMELINE_MILESTONES[milestoneIdx].title}
                                </div>
                                <div className="mt-1">{TIMELINE_MILESTONES[milestoneIdx].desc}</div>
                            </div>
                        </div>
                    )}

                    {/* Compact Quick-Facts Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Quick Fact</th>
                                    <th className="px-3 py-1.5 font-semibold">Python 3</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_FACTS.map((row) => (
                                    <tr key={row.fact}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.fact}</td>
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
