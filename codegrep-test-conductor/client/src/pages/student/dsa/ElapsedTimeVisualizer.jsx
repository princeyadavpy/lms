import React, { useState, useEffect, useRef } from 'react';
import {
    AlertTriangle,
    BarChart3,
    Check,
    CheckCircle2,
    ChevronRight,
    Clock,
    Copy,
    Cpu,
    HelpCircle,
    Layers,
    Play,
    RotateCcw,
    SkipForward,
    Sparkles,
    Terminal,
    Timer,
    Trash2,
    XCircle
} from 'lucide-react';

function JargonTip({ term, meaning }) {
    const [open, setOpen] = useState(false);
    return (
        <span className="relative inline-flex items-center">
            <button
                type="button"
                onClick={() => setOpen(v => !v)}
                onMouseEnter={() => setOpen(true)}
                onMouseLeave={() => setOpen(false)}
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200 font-semibold text-[11px] hover:bg-blue-100 transition-colors cursor-pointer"
            >
                <span>{term}</span>
                <HelpCircle size={11} className="shrink-0" />
            </button>
            {open && (
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-30 w-56 p-2.5 rounded-xl bg-slate-900 text-white text-[11px] leading-snug shadow-lg pointer-events-none">
                    <strong className="text-blue-300 block mb-0.5">{term}:</strong>
                    {meaning}
                </span>
            )}
        </span>
    );
}

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

function ReferenceCodeCard({ title, badge, snippets, codeLang, onChangeLang }) {
    const [copied, setCopied] = useState(false);
    const code = snippets?.[codeLang] || snippets?.cpp || '';

    const handleCopy = () => {
        if (!navigator?.clipboard) return;
        navigator.clipboard.writeText(code).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        }).catch(() => {});
    };

    return (
        <div className="bg-slate-950 rounded-2xl border border-slate-800 shadow-md overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 mr-1">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <Terminal size={13} className="text-blue-400 shrink-0" />
                    <span className="font-mono text-xs font-semibold text-slate-200">{title}</span>
                    {badge && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/15 text-blue-300 border border-blue-500/30">
                            {badge}
                        </span>
                    )}
                </div>

                <div className="flex items-center gap-2">
                    <div className="inline-flex rounded-lg bg-slate-800 p-0.5 border border-slate-700">
                        {LANG_OPTIONS.map(lang => (
                            <button
                                key={lang.id}
                                type="button"
                                onClick={() => onChangeLang(lang.id)}
                                className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                                    codeLang === lang.id
                                        ? 'bg-blue-600 text-white'
                                        : 'text-slate-400 hover:text-slate-200'
                                }`}
                            >
                                {lang.label}
                            </button>
                        ))}
                    </div>

                    <button
                        type="button"
                        onClick={handleCopy}
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border transition-all cursor-pointer ${
                            copied
                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                        }`}
                    >
                        {copied ? <Check size={11} /> : <Copy size={11} />}
                        <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                    </button>
                </div>
            </div>

            <div className="p-4 font-mono text-xs overflow-x-auto text-slate-300 leading-relaxed select-text">
                <pre>
                    {code.split('\n').map((line, idx) => (
                        <div key={idx} className="flex items-start hover:bg-slate-900/60 px-1 rounded">
                            <span className="w-6 text-right pr-3 select-none text-slate-600 text-[11px]">{idx + 1}</span>
                            <span className="flex-1 whitespace-pre">{line}</span>
                        </div>
                    ))}
                </pre>
            </div>
        </div>
    );
}

const SECTIONS = [
    { id: 1, title: 'The Stopwatch Rule', subtitle: 'Start Time, Work, End Time', icon: Timer, badge: '1 of 3' },
    { id: 2, title: 'Input Size vs. Elapsed Time', subtitle: 'Why Bigger Data Takes More Milliseconds', icon: BarChart3, badge: '2 of 3' },
    { id: 3, title: 'Why Clock Time Lies', subtitle: 'Same Code, Different Laptops & Apps', icon: Cpu, badge: '3 of 3' }
];

const BENCHMARK_SIM = {
    100: { smartMs: 0.1, slowMs: 0.4 },
    1000: { smartMs: 0.3, slowMs: 4.8 },
    10000: { smartMs: 0.9, slowMs: 68.5 },
    100000: { smartMs: 2.1, slowMs: 4520.0 }
};

const QUIZ_QUESTIONS = [
    {
        id: 'q1',
        question: 'What is the correct formula to measure how long a block of code took to run?',
        options: [
            'Start Time + End Time',
            'End Time - Start Time',
            'Start Time / End Time',
            'Put start = clock.now() inside the loop'
        ],
        correctIndex: 1,
        explanation: 'You stamp Start Time before the work begins, stamp End Time right after it finishes, and subtract: Elapsed = End - Start.'
    },
    {
        id: 'q2',
        question: 'What happens if you accidentally put start = clock.now() INSIDE your for-loop?',
        options: [
            'The code runs twice as fast',
            'The stopwatch resets on every iteration, so you only measure the last single step!',
            'It measures total RAM instead of time',
            'Nothing changes at all'
        ],
        correctIndex: 1,
        explanation: 'Resetting the start timestamp inside the loop erases all previous iterations, giving a misleadingly tiny elapsed time.'
    },
    {
        id: 'q3',
        question: 'If the exact same code takes 12 ms on a Gaming PC and 85 ms on an old laptop with background apps open, what stayed 100% identical?',
        options: [
            'The CPU temperature',
            'The wall-clock milliseconds',
            'The total number of algorithm steps (Big-O)',
            'The operating system speed'
        ],
        correctIndex: 2,
        explanation: 'Wall-clock time changes with hardware and background load, but the number of algorithm steps (Big-O) depends only on your logic!'
    }
];

export default function ElapsedTimeVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [showAllSections, setShowAllSections] = useState(false);
    const [codeLang, setCodeLang] = useState('cpp');

    // ── SECTION 1: THE STOPWATCH RULE ────────────────────────────────────
    const [startInsideBug, setStartInsideBug] = useState(false);
    const [sec1Phase, setSec1Phase] = useState(0); // 0=idle, 1=started, 2=running, 3=finished
    const [taskSize, setTaskSize] = useState(10); // 10 | 10000
    const [startStamp, setStartStamp] = useState(null);
    const [endStamp, setEndStamp] = useState(null);
    const [liveElapsed, setLiveElapsed] = useState(0);
    const [loopProgress, setLoopProgress] = useState(0);
    const sec1TimerRef = useRef(null);

    useEffect(() => () => {
        if (sec1TimerRef.current) clearInterval(sec1TimerRef.current);
    }, []);

    const resetSec1 = () => {
        if (sec1TimerRef.current) clearInterval(sec1TimerRef.current);
        setSec1Phase(0);
        setStartStamp(null);
        setEndStamp(null);
        setLiveElapsed(0);
        setLoopProgress(0);
    };

    const runStopwatchTask = (items) => {
        if (sec1TimerRef.current) clearInterval(sec1TimerRef.current);
        setTaskSize(items);
        const baseStart = 1000.0;
        const targetElapsed = items === 10 ? 2.4 : 45.2;
        setStartStamp(baseStart);
        setEndStamp(null);
        setLiveElapsed(0);
        setLoopProgress(0);
        setSec1Phase(2);

        let tick = 0;
        const totalTicks = items === 10 ? 6 : 16;
        sec1TimerRef.current = setInterval(() => {
            tick += 1;
            const pct = Math.min(100, Math.round((tick / totalTicks) * 100));
            const curElapsed = Number(((tick / totalTicks) * targetElapsed).toFixed(2));
            if (startInsideBug) {
                // Bug: start timestamp keeps resetting on every iteration!
                setStartStamp(Number((baseStart + curElapsed - 0.12).toFixed(2)));
            }
            setLoopProgress(pct);
            setLiveElapsed(curElapsed);

            if (tick >= totalTicks) {
                clearInterval(sec1TimerRef.current);
                const finalEnd = Number((baseStart + targetElapsed).toFixed(2));
                setEndStamp(finalEnd);
                setSec1Phase(3);
                onLog?.(`Stopwatch run (${items} items): ${startInsideBug ? '0.12 ms (broken!)' : `${targetElapsed} ms`}.`);
            }
        }, 70);
    };

    const handleStepByStepSec1 = () => {
        if (sec1TimerRef.current) clearInterval(sec1TimerRef.current);
        if (sec1Phase === 0 || sec1Phase === 3) {
            setStartStamp(1000.0);
            setEndStamp(null);
            setLiveElapsed(0);
            setLoopProgress(0);
            setSec1Phase(1);
        } else if (sec1Phase === 1) {
            setLoopProgress(100);
            const target = taskSize === 10 ? 2.4 : 45.2;
            if (startInsideBug) setStartStamp(Number((1000.0 + target - 0.12).toFixed(2)));
            setLiveElapsed(target);
            setSec1Phase(2);
        } else if (sec1Phase === 2) {
            const target = taskSize === 10 ? 2.4 : 45.2;
            setEndStamp(Number((1000.0 + target).toFixed(2)));
            setSec1Phase(3);
        }
    };

    const computedElapsed = startStamp !== null && endStamp !== null ? (endStamp - startStamp).toFixed(2) : null;

    const getSection1Snippets = () => {
        if (startInsideBug) {
            return {
                cpp: `// BUG: start is inside the loop!\nfor (int i = 0; i < 10000; i++) {\n    auto start = high_resolution_clock::now(); // Resets every step!\n    doWork(i);\n}\nauto end = high_resolution_clock::now(); // Only measures last step!`,
                python: `# BUG: start is inside the loop!\nfor i in range(10000):\n    start = time.perf_counter()  # Resets every step!\n    do_work(i)\nend = time.perf_counter()        # Only measures last step!`,
                js: `// BUG: start is inside the loop!\nfor (let i = 0; i < 10000; i++) {\n    const start = performance.now(); // Resets every step!\n    doWork(i);\n}\nconst end = performance.now();       // Only measures last step!`
            };
        }
        return {
            cpp: `#include <chrono>\nusing namespace std::chrono;\n\nauto start = high_resolution_clock::now(); // 1. Start stopwatch\nfor (int i = 0; i < ${taskSize}; i++) { doWork(i); } // 2. Run work\nauto end = high_resolution_clock::now();   // 3. Stop stopwatch\nauto ms = duration_cast<milliseconds>(end - start).count();`,
            python: `import time\n\nstart = time.perf_counter()  # 1. Start stopwatch\nfor i in range(${taskSize}): do_work(i)  # 2. Run work\nend = time.perf_counter()    # 3. Stop stopwatch\nelapsed_ms = (end - start) * 1000  # 4. Subtract!`,
            js: `const start = performance.now(); // 1. Start stopwatch\nfor (let i = 0; i < ${taskSize}; i++) { doWork(i); } // 2. Run work\nconst end = performance.now();   // 3. Stop stopwatch\nconst elapsedMs = end - start;   // 4. Subtract!`
        };
    };

    // ── SECTION 2: INPUT SIZE VS ELAPSED TIME BENCHMARK LAB ──────────────
    const [benchN, setBenchN] = useState(1000);
    const [isBenching, setIsBenching] = useState(false);
    const [curSmartMs, setCurSmartMs] = useState(0);
    const [curSlowMs, setCurSlowMs] = useState(0);
    const [benchHistory, setBenchHistory] = useState([
        { n: 100, smartMs: 0.1, slowMs: 0.4 }
    ]);
    const benchTimerRef = useRef(null);

    useEffect(() => () => {
        if (benchTimerRef.current) clearInterval(benchTimerRef.current);
    }, []);

    const runBenchmark = () => {
        if (benchTimerRef.current) clearInterval(benchTimerRef.current);
        setIsBenching(true);
        const target = BENCHMARK_SIM[benchN];
        let tick = 0;
        const totalTicks = 12;

        benchTimerRef.current = setInterval(() => {
            tick += 1;
            const ratio = tick / totalTicks;
            setCurSmartMs(Number((target.smartMs * ratio).toFixed(1)));
            setCurSlowMs(Number((target.slowMs * ratio).toFixed(1)));
            if (tick >= totalTicks) {
                clearInterval(benchTimerRef.current);
                setIsBenching(false);
                setBenchHistory(prev => {
                    const filtered = prev.filter(row => row.n !== benchN);
                    return [...filtered, { n: benchN, ...target }].sort((a, b) => a.n - b.n);
                });
                onLog?.(`Benchmarked N=${benchN}: Smart=${target.smartMs}ms vs Slow=${target.slowMs}ms.`);
            }
        }, 65);
    };

    const getSection2Snippets = () => ({
        cpp: `// Compare O(N) vs O(N^2) at N = ${benchN}\nauto s1 = high_resolution_clock::now();\nrunSmartLinear(${benchN});\nauto e1 = high_resolution_clock::now(); // ~${BENCHMARK_SIM[benchN].smartMs} ms\n\nauto s2 = high_resolution_clock::now();\nrunSlowNested(${benchN});\nauto e2 = high_resolution_clock::now(); // ~${BENCHMARK_SIM[benchN].slowMs} ms`,
        python: `# Compare O(N) vs O(N^2) at N = ${benchN}\nt0 = time.perf_counter()\nrun_smart_linear(${benchN})\nt1 = time.perf_counter()  # ~${BENCHMARK_SIM[benchN].smartMs} ms\n\nt2 = time.perf_counter()\nrun_slow_nested(${benchN})\nt3 = time.perf_counter()  # ~${BENCHMARK_SIM[benchN].slowMs} ms`,
        js: `// Compare O(N) vs O(N^2) at N = ${benchN}\nconst s1 = performance.now();\nrunSmartLinear(${benchN});\nconst smartMs = performance.now() - s1; // ~${BENCHMARK_SIM[benchN].smartMs} ms\n\nconst s2 = performance.now();\nrunSlowNested(${benchN});\nconst slowMs = performance.now() - s2;   // ~${BENCHMARK_SIM[benchN].slowMs} ms`
    });

    // ── SECTION 3: WHY WALL-CLOCK TIME CHANGES ───────────────────────────
    const [hardware, setHardware] = useState('fast'); // 'slow' | 'fast'
    const [bgLoad, setBgLoad] = useState('clean'); // 'clean' | 'busy'
    const [runtimeLang, setRuntimeLang] = useState('cpp'); // 'cpp' | 'python'

    const calcEnvMs = () => {
        let base = runtimeLang === 'cpp' ? 4 : 38;
        if (hardware === 'slow') base *= 2.5;
        if (bgLoad === 'busy') base *= 2.2;
        return Math.round(base);
    };
    const envElapsedMs = calcEnvMs();
    const envBarPct = Math.min(100, Math.round((envElapsedMs / 210) * 100));

    const getSection3Snippets = () => ({
        cpp: `// Exact same 50,000 steps on every computer!\nauto start = high_resolution_clock::now();\nfor (int i = 0; i < 50000; i++) { count++; } // Always 50,000 steps\nauto end = high_resolution_clock::now();\n// Wall-clock time: ~${envElapsedMs} ms (changes with CPU & background apps!)`,
        python: `# Exact same 50,000 steps on every computer!\nstart = time.perf_counter()\nfor i in range(50000): count += 1  # Always 50,000 steps\nend = time.perf_counter()\n# Wall-clock time: ~${envElapsedMs} ms (changes with CPU & background apps!)`,
        js: `// Exact same 50,000 steps on every computer!\nconst start = performance.now();\nfor (let i = 0; i < 50000; i++) { count++; } // Always 50,000 steps\nconst end = performance.now();\n// Wall-clock time: ~${envElapsedMs} ms (changes with CPU & background apps!)`
    });

    // ── QUIZ STATE ───────────────────────────────────────────────────────
    const [quizAnswers, setQuizAnswers] = useState({});
    const visibleSections = showAllSections ? [1, 2, 3] : [activeSection];

    return (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-6">
            {/* ── TOP-LEVEL SECTION SELECTOR ──────────────────────────────── */}
            <div className="space-y-3 pb-5 border-b border-slate-200/80">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                            Module 1.4 Interactive Visualizations
                        </span>
                        {!showAllSections && (
                            <span className="text-[11px] font-mono font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">
                                {activeSection} of 3
                            </span>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowAllSections(v => !v)}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                            showAllSections
                                ? 'bg-slate-900 text-white border-slate-900'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                    >
                        <Layers size={13} />
                        <span>{showAllSections ? 'Focused View (1 at a time)' : 'Show All 3 Visualizations'}</span>
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {SECTIONS.map(sec => {
                        const Icon = sec.icon;
                        const isCurrent = !showAllSections && activeSection === sec.id;
                        return (
                            <button
                                key={sec.id}
                                type="button"
                                onClick={() => {
                                    setShowAllSections(false);
                                    setActiveSection(sec.id);
                                }}
                                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                                    isCurrent
                                        ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-4 ring-blue-500/15'
                                        : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                                }`}
                            >
                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                                    isCurrent ? 'bg-blue-500 text-white' : 'bg-white text-slate-700 border border-slate-200'
                                }`}>
                                    <Icon size={17} />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <span className={`text-[10px] font-mono font-bold uppercase ${isCurrent ? 'text-blue-300' : 'text-blue-600'}`}>
                                        Section {sec.badge}
                                    </span>
                                    <div className="text-xs font-extrabold truncate">{sec.title}</div>
                                    <div className={`text-[11px] truncate ${isCurrent ? 'text-slate-300' : 'text-slate-500'}`}>
                                        {sec.subtitle}
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* ═════════════════════════════════════════════════════════════
                SECTION 1: THE STOPWATCH RULE
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(1) && (
                <section className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 1 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">The Stopwatch Rule: Elapsed Time = End Time − Start Time</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="Timestamp" meaning="An exact snapshot of the computer's clock at a single moment." />
                            <JargonTip term="Millisecond vs. Nanosecond" meaning="1 second = 1,000 milliseconds (ms) = 1,000,000,000 nanoseconds (ns)." />
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={() => runStopwatchTask(10)}
                                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
                            >
                                <Play size={13} />
                                <span>Run Fast Task (10 items)</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => runStopwatchTask(10000)}
                                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
                            >
                                <Play size={13} />
                                <span>Run Heavy Task (10,000 items)</span>
                            </button>
                            <button
                                type="button"
                                onClick={handleStepByStepSec1}
                                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
                            >
                                <SkipForward size={13} />
                                <span>Step-by-Step ({sec1Phase === 0 ? 'Start' : sec1Phase === 1 ? 'Run Loop' : sec1Phase === 2 ? 'Stop' : 'Restart'})</span>
                            </button>
                            <button
                                type="button"
                                onClick={resetSec1}
                                className="p-2 rounded-xl text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer"
                                title="Reset"
                            >
                                <RotateCcw size={14} />
                            </button>
                        </div>

                        <button
                            type="button"
                            onClick={() => { setStartInsideBug(v => !v); resetSec1(); }}
                            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                                startInsideBug
                                    ? 'bg-rose-600 text-white border-rose-700'
                                    : 'bg-white text-rose-700 border-rose-200 hover:bg-rose-50'
                            }`}
                        >
                            <AlertTriangle size={13} />
                            <span>{startInsideBug ? 'Bug ON: start Inside Loop!' : 'Oops! Put start Inside Loop'}</span>
                        </button>
                    </div>

                    {/* 3-Block Code Stopwatch Timeline */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className={`p-4 rounded-2xl border-2 transition-all ${
                            sec1Phase >= 1 ? 'bg-blue-50 border-blue-500 shadow-xs' : 'bg-slate-50 border-slate-200'
                        }`}>
                            <div className="text-[10px] font-mono font-bold uppercase text-blue-600">Step 1: Click Start</div>
                            <div className="text-xs font-extrabold text-slate-900 mt-0.5">start = clock.now()</div>
                            <div className="mt-2 text-lg font-mono font-extrabold text-blue-700">
                                {startStamp !== null ? `${startStamp.toFixed(2)} ms` : '--.-- ms'}
                            </div>
                            {startInsideBug && sec1Phase >= 2 && (
                                <div className="mt-1 text-[10px] font-bold text-rose-600">Resetting inside loop!</div>
                            )}
                        </div>

                        <div className={`p-4 rounded-2xl border-2 transition-all ${
                            sec1Phase === 2 ? 'bg-amber-50 border-amber-500 shadow-xs' : sec1Phase === 3 ? 'bg-slate-50 border-slate-300' : 'bg-slate-50 border-slate-200'
                        }`}>
                            <div className="text-[10px] font-mono font-bold uppercase text-amber-700">Step 2: Do The Work</div>
                            <div className="text-xs font-extrabold text-slate-900 mt-0.5">Loop ({taskSize.toLocaleString()} items)</div>
                            <div className="w-full h-2.5 bg-white border border-slate-200 rounded-full overflow-hidden mt-3">
                                <div className="h-full bg-amber-500 transition-all duration-100" style={{ width: `${loopProgress}%` }} />
                            </div>
                            <div className="mt-1.5 text-[11px] font-mono text-slate-600">Stopwatch: {liveElapsed.toFixed(2)} ms</div>
                        </div>

                        <div className={`p-4 rounded-2xl border-2 transition-all ${
                            sec1Phase === 3 ? 'bg-emerald-50 border-emerald-500 shadow-xs' : 'bg-slate-50 border-slate-200'
                        }`}>
                            <div className="text-[10px] font-mono font-bold uppercase text-emerald-700">Step 3: Click Stop</div>
                            <div className="text-xs font-extrabold text-slate-900 mt-0.5">end = clock.now()</div>
                            <div className="mt-2 text-lg font-mono font-extrabold text-emerald-700">
                                {endStamp !== null ? `${endStamp.toFixed(2)} ms` : '--.-- ms'}
                            </div>
                        </div>
                    </div>

                    {/* Glowing Subtraction Result */}
                    {computedElapsed !== null && (
                        <div className={`p-4 rounded-2xl border-2 text-center font-mono text-xs sm:text-sm font-extrabold ${
                            startInsideBug
                                ? 'bg-rose-50 border-rose-300 text-rose-900'
                                : 'bg-emerald-50 border-emerald-400 text-emerald-950'
                        }`}>
                            Elapsed Time = {endStamp.toFixed(2)} − {startStamp.toFixed(2)} ={' '}
                            <span className="px-2.5 py-1 rounded-lg bg-white border border-current ml-1">
                                {computedElapsed} ms
                            </span>
                            {startInsideBug && (
                                <span className="block text-[11px] font-sans font-semibold text-rose-700 mt-1">
                                    Notice how putting start inside the loop only measured the very last iteration instead of the whole task!
                                </span>
                            )}
                        </div>
                    )}

                    <ReferenceCodeCard
                        title="Reference Code: Measuring Elapsed Time"
                        badge={startInsideBug ? 'Broken Placement' : 'Stopwatch Pattern'}
                        snippets={getSection1Snippets()}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button
                                type="button"
                                onClick={() => setActiveSection(2)}
                                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer"
                            >
                                <span>Next Visualization: Input Size vs. Elapsed Time</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 2: INPUT SIZE VS. ELAPSED TIME BENCHMARK LAB
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(2) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 2 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Input Size vs. Elapsed Time: Why Bigger Data Takes More Milliseconds</h3>
                        </div>
                        <JargonTip term="Benchmarking" meaning="Timing how fast your code runs across different input sizes to spot performance bottlenecks." />
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-xs font-bold text-slate-700 mr-1">Input Size (N):</span>
                            {[100, 1000, 10000, 100000].map(n => (
                                <button
                                    key={n}
                                    type="button"
                                    onClick={() => setBenchN(n)}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                                        benchN === n ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                                    }`}
                                >
                                    {n.toLocaleString()}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={runBenchmark}
                                disabled={isBenching}
                                className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
                            >
                                <Play size={13} />
                                <span>{isBenching ? 'Benchmarking...' : 'Run Benchmark!'}</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => setBenchHistory([])}
                                className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer"
                            >
                                <Trash2 size={13} />
                                <span>Clear Benchmark Table</span>
                            </button>
                        </div>
                    </div>

                    {/* Side-by-Side Stopwatches + Data Log */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                        <div className="lg:col-span-5 space-y-3">
                            <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/50 flex items-center justify-between">
                                <div>
                                    <div className="text-xs font-extrabold text-emerald-900">Smart Approach O(N)</div>
                                    <div className="text-[11px] text-emerald-700">1 pass through N items</div>
                                </div>
                                <div className="text-xl font-mono font-extrabold text-emerald-700">{curSmartMs.toFixed(1)} ms</div>
                            </div>

                            <div className="p-4 rounded-2xl border border-rose-200 bg-rose-50/50 flex items-center justify-between">
                                <div>
                                    <div className="text-xs font-extrabold text-rose-900">Slow Approach O(N²)</div>
                                    <div className="text-[11px] text-rose-700">Nested loop (N × N)</div>
                                </div>
                                <div className="text-xl font-mono font-extrabold text-rose-700">{curSlowMs.toLocaleString()} ms</div>
                            </div>

                            <div className="p-3 rounded-xl bg-amber-50/70 border border-amber-200 text-xs text-amber-950">
                                <strong>Insight:</strong> At <strong>N = 100</strong>, both feel instant (0.1 ms vs 0.4 ms). At <strong>N = 100,000</strong>, O(N²) explodes to <strong>4,520 ms</strong> (4.5+ seconds)!
                            </div>
                        </div>

                        <div className="lg:col-span-7 p-4 rounded-2xl border border-slate-200 bg-white space-y-3">
                            <div className="text-xs font-extrabold text-slate-800">Benchmark Data Log</div>
                            {benchHistory.length === 0 ? (
                                <div className="h-32 flex items-center justify-center text-xs text-slate-400">
                                    Click &quot;Run Benchmark!&quot; above to record measurements.
                                </div>
                            ) : (
                                <div className="space-y-2">
                                    {benchHistory.map(row => (
                                        <div key={row.n} className="p-2.5 rounded-xl bg-slate-50 border border-slate-200/80 space-y-1.5">
                                            <div className="flex items-center justify-between text-xs font-mono">
                                                <span className="font-bold text-slate-800">N = {row.n.toLocaleString()}</span>
                                                <div className="flex gap-3">
                                                    <span className="text-emerald-700 font-bold">Smart: {row.smartMs} ms</span>
                                                    <span className="text-rose-700 font-bold">Slow: {row.slowMs.toLocaleString()} ms</span>
                                                </div>
                                            </div>
                                            <div className="w-full h-2 bg-white rounded-full overflow-hidden border border-slate-200">
                                                <div
                                                    className="h-full bg-rose-500"
                                                    style={{ width: `${Math.min(100, Math.max(2, Math.log10(row.slowMs + 1) * 26))}%` }}
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </div>

                    <ReferenceCodeCard
                        title={`Reference Code: Benchmarking N = ${benchN.toLocaleString()}`}
                        badge="Benchmark Lab"
                        snippets={getSection2Snippets()}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button
                                type="button"
                                onClick={() => setActiveSection(3)}
                                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer"
                            >
                                <span>Next Visualization: Why Clock Time Lies</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 3: WHY WALL-CLOCK TIME CHANGES
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(3) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 3 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Why Clock Time Lies: Same Code, Different Environments</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="Wall-Clock Time" meaning="Real-world time from start to finish on a clock, affected by CPU speed and other running apps." />
                            <JargonTip term="CPU Contention" meaning="When multiple apps compete for the same processor at once, slowing your program down." />
                        </div>
                    </div>

                    {/* 3 Environment Toggles */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3 p-4 bg-slate-50 rounded-2xl border border-slate-200/80">
                        <div className="space-y-1.5">
                            <span className="text-[11px] font-bold text-slate-700 block">1. Hardware (CPU):</span>
                            <div className="grid grid-cols-2 gap-1.5">
                                {[
                                    { id: 'fast', label: 'Gaming PC' },
                                    { id: 'slow', label: 'Old Laptop' }
                                ].map(opt => (
                                    <button
                                        key={opt.id}
                                        type="button"
                                        onClick={() => setHardware(opt.id)}
                                        className={`px-2.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                                            hardware === opt.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'
                                        }`}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <span className="text-[11px] font-bold text-slate-700 block">2. Background Load:</span>
                            <div className="grid grid-cols-2 gap-1.5">
                                {[
                                    { id: 'clean', label: 'Clean (0%)' },
                                    { id: 'busy', label: 'Busy (80%)' }
                                ].map(opt => (
                                    <button
                                        key={opt.id}
                                        type="button"
                                        onClick={() => setBgLoad(opt.id)}
                                        className={`px-2.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                                            bgLoad === opt.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'
                                        }`}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-1.5">
                            <span className="text-[11px] font-bold text-slate-700 block">3. Language / Runtime:</span>
                            <div className="grid grid-cols-2 gap-1.5">
                                {[
                                    { id: 'cpp', label: 'Compiled C++' },
                                    { id: 'python', label: 'Python' }
                                ].map(opt => (
                                    <button
                                        key={opt.id}
                                        type="button"
                                        onClick={() => setRuntimeLang(opt.id)}
                                        className={`px-2.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                                            runtimeLang === opt.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'
                                        }`}
                                    >
                                        {opt.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Side-by-Side Meters */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-4 rounded-2xl border border-amber-200 bg-amber-50/50 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-extrabold text-amber-950 flex items-center gap-1.5">
                                    <Clock size={14} className="text-amber-600" />
                                    Elapsed Time (Wall Clock)
                                </span>
                                <span className="text-lg font-mono font-extrabold text-amber-800">{envElapsedMs} ms</span>
                            </div>
                            <div className="w-full h-3.5 bg-white border border-amber-200 rounded-full overflow-hidden">
                                <div className="h-full bg-amber-500 transition-all duration-300" style={{ width: `${envBarPct}%` }} />
                            </div>
                            <p className="text-[11px] text-amber-900">Fluctuates wildly based on laptop speed, background apps, and language!</p>
                        </div>

                        <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/50 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-extrabold text-emerald-950 flex items-center gap-1.5">
                                    <Cpu size={14} className="text-emerald-600" />
                                    Total Algorithm Steps (Big-O)
                                </span>
                                <span className="text-lg font-mono font-extrabold text-emerald-800">50,000 steps</span>
                            </div>
                            <div className="w-full h-3.5 bg-white border border-emerald-200 rounded-full overflow-hidden">
                                <div className="h-full bg-emerald-500 w-1/3" />
                            </div>
                            <p className="text-[11px] text-emerald-900">Stays <strong>100% identical</strong> no matter which computer runs it!</p>
                        </div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-blue-50/70 border border-blue-200 flex items-start gap-2 text-xs text-blue-900">
                        <Sparkles size={15} className="text-blue-600 shrink-0 mt-0.5" />
                        <span>
                            <strong>Golden Takeaway:</strong> Elapsed time depends on your computer; step count (Big-O) depends only on your algorithm.
                        </span>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: 50,000-Step Loop"
                        badge={`${envElapsedMs} ms on current setup`}
                        snippets={getSection3Snippets()}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                    />
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                CHECK YOUR UNDERSTANDING: 3-QUESTION MINI-QUIZ
               ═════════════════════════════════════════════════════════════ */}
            <div className="pt-5 border-t border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                        <CheckCircle2 size={14} className="text-emerald-600" />
                        Check Your Understanding
                    </h4>
                    {Object.keys(quizAnswers).length > 0 && (
                        <button
                            type="button"
                            onClick={() => setQuizAnswers({})}
                            className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                        >
                            Reset Quiz
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {QUIZ_QUESTIONS.map((q, qIdx) => {
                        const chosen = quizAnswers[q.id];
                        const isAnswered = chosen !== undefined;
                        const isCorrect = chosen === q.correctIndex;
                        return (
                            <div key={q.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                                <div className="text-xs font-bold text-slate-900">
                                    Q{qIdx + 1}. {q.question}
                                </div>
                                <div className="space-y-1.5">
                                    {q.options.map((opt, optIdx) => {
                                        const selected = chosen === optIdx;
                                        const rightOpt = optIdx === q.correctIndex;
                                        let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100';
                                        if (isAnswered) {
                                            if (rightOpt) btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold';
                                            else if (selected) btnStyle = 'bg-rose-50 border-rose-300 text-rose-800';
                                        }
                                        return (
                                            <button
                                                key={optIdx}
                                                type="button"
                                                onClick={() => setQuizAnswers(prev => ({ ...prev, [q.id]: optIdx }))}
                                                className={`w-full text-left px-3 py-2 rounded-xl border text-xs transition-all cursor-pointer flex items-center justify-between gap-2 ${btnStyle}`}
                                            >
                                                <span>{opt}</span>
                                                {isAnswered && rightOpt && <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />}
                                                {isAnswered && selected && !rightOpt && <XCircle size={14} className="text-rose-500 shrink-0" />}
                                            </button>
                                        );
                                    })}
                                </div>
                                {isAnswered && (
                                    <div className={`p-2.5 rounded-xl text-[11px] leading-snug ${
                                        isCorrect ? 'bg-emerald-100/70 text-emerald-900' : 'bg-amber-50 text-amber-900 border border-amber-200'
                                    }`}>
                                        <strong>{isCorrect ? 'Spot on!' : 'Not quite:'}</strong> {q.explanation}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
