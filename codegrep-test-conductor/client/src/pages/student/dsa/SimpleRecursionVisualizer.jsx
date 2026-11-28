import React, { useState, useEffect, useMemo } from 'react';
import {
    AlertTriangle,
    ArrowDown,
    ArrowUp,
    Box,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    HelpCircle,
    Layers,
    Pause,
    Play,
    RotateCcw,
    SkipBack,
    SkipForward,
    Sparkles,
    Terminal,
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
                    {code.split('\n').map((line, idx) => {
                        const isBase = line.includes('[BASE]');
                        const isRec = line.includes('[REC]');
                        return (
                            <div
                                key={idx}
                                className={`flex items-start px-1 rounded ${
                                    isBase ? 'bg-emerald-500/15 text-emerald-300' : isRec ? 'bg-blue-500/15 text-blue-300' : 'hover:bg-slate-900/60'
                                }`}
                            >
                                <span className="w-6 text-right pr-3 select-none text-slate-600 text-[11px]">{idx + 1}</span>
                                <span className="flex-1 whitespace-pre">{line}</span>
                            </div>
                        );
                    })}
                </pre>
            </div>
        </div>
    );
}

const SECTIONS = [
    { id: 1, title: 'Nesting Dolls & Base Case', subtitle: 'Shrink Problem Until Stop Sign', icon: Box, badge: '1 of 3' },
    { id: 2, title: 'The Call Stack Elevator', subtitle: 'Winding Down & Unwinding Up', icon: Layers, badge: '2 of 3' },
    { id: 3, title: 'Infinite Trap & Loop vs. Recursion', subtitle: 'Base Case Bug & Memory Trade-off', icon: AlertTriangle, badge: '3 of 3' }
];

function buildElevatorTrace(n) {
    const steps = [];
    const stack = [];
    // Winding phase: n down to 1
    for (let k = n; k >= 1; k--) {
        const isBase = k === 1;
        stack.push({
            n: k,
            waiting: !isBase,
            isBase,
            retVal: isBase ? 1 : null
        });
        steps.push({
            phase: isBase ? 'base' : 'winding',
            frames: stack.map(f => ({ ...f })),
            note: isBase
                ? `Base Case Hit! fact(1) returns 1 immediately without calling anything smaller.`
                : `Winding Down: fact(${k}) pauses on the Call Stack and waits for fact(${k - 1})...`
        });
    }

    // Unwinding phase: pop frames and multiply
    let runningVal = 1;
    for (let k = 2; k <= n; k++) {
        stack.pop(); // pop child (k-1)
        const prevTop = stack[stack.length - 1];
        const newVal = k * runningVal;
        prevTop.waiting = false;
        prevTop.retVal = newVal;
        steps.push({
            phase: 'unwinding',
            frames: stack.map(f => ({ ...f })),
            note: `Unwinding Up: fact(${k}) receives ${runningVal}, computes ${k} × ${runningVal} = ${newVal}!`
        });
        runningVal = newVal;
    }

    steps.push({
        phase: 'done',
        frames: [],
        finalResult: runningVal,
        note: `All frames popped! Final answer factorial(${n}) = ${runningVal} returned to caller.`
    });

    return steps;
}

const QUIZ_QUESTIONS = [
    {
        id: 'q1',
        question: 'What happens if a recursive function does NOT have a Base Case?',
        options: [
            'It automatically returns 0',
            'It keeps calling itself forever until the Call Stack runs out of memory (Stack Overflow)',
            'It runs faster than a for-loop',
            'The compiler converts it to an Array'
        ],
        correctIndex: 1,
        explanation: 'Without a Base Case stop sign, recursive calls pile up endlessly until Call Stack memory overflows!'
    },
    {
        id: 'q2',
        question: 'During the Winding phase of factorial(4), what happens to fact(4) while fact(3) is running?',
        options: [
            'fact(4) is deleted immediately',
            'fact(4) stays paused in its Call Stack frame waiting for fact(3) to return an answer',
            'fact(4) turns into a Queue',
            'fact(4) runs in parallel on another disk'
        ],
        correctIndex: 1,
        explanation: 'Outer calls freeze on the Call Stack until the inner recursive call finishes and hands back its return value.'
    },
    {
        id: 'q3',
        question: 'Which uses less extra RAM to compute Sum(1..N): a simple For-Loop or Recursion?',
        options: [
            'Recursion (O(1) space)',
            'For-Loop (O(1) space — 1 variable box vs. N Call Stack frames)',
            'Both use O(N²) space',
            'Neither uses any RAM'
        ],
        correctIndex: 1,
        explanation: 'A for-loop reuses 1 variable box (O(1) space), while recursion creates N separate Call Stack frames (O(N) space).'
    }
];

export default function SimpleRecursionVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [showAllSections, setShowAllSections] = useState(false);
    const [codeLang, setCodeLang] = useState('cpp');

    // ── SECTION 1: NESTING DOLLS & BASE CASE ─────────────────────────────
    const [dollProblem, setDollProblem] = useState('factorial'); // 'factorial' | 'sum' | 'countdown'
    const [dollN, setDollN] = useState(4);
    const [openedCount, setOpenedCount] = useState(1);
    const [autoDoll, setAutoDoll] = useState(false);

    useEffect(() => {
        if (!autoDoll) return;
        const t = setInterval(() => {
            setOpenedCount(c => {
                if (c >= dollN) {
                    setAutoDoll(false);
                    return c;
                }
                return c + 1;
            });
        }, 700);
        return () => clearInterval(t);
    }, [autoDoll, dollN]);

    const getSection1Snippets = () => {
        if (dollProblem === 'sum') {
            return {
                cpp: `int sum(int n) {\n    if (n <= 1) return 1;        // [BASE] Stop Sign!\n    return n + sum(n - 1);       // [REC] Make it smaller\n}`,
                python: `def total_sum(n):\n    if n <= 1: return 1          # [BASE] Stop Sign!\n    return n + total_sum(n - 1)  # [REC] Make it smaller`,
                js: `function sum(n) {\n    if (n <= 1) return 1;        // [BASE] Stop Sign!\n    return n + sum(n - 1);       // [REC] Make it smaller\n}`
            };
        }
        if (dollProblem === 'countdown') {
            return {
                cpp: `void countdown(int n) {\n    if (n <= 1) { cout << 1; return; } // [BASE] Stop Sign!\n    cout << n << " ";\n    countdown(n - 1);                  // [REC] Smaller call\n}`,
                python: `def countdown(n):\n    if n <= 1: print(1); return  # [BASE] Stop Sign!\n    print(n)\n    countdown(n - 1)             # [REC] Smaller call`,
                js: `function countdown(n) {\n    if (n <= 1) { console.log(1); return; } // [BASE] Stop Sign!\n    console.log(n);\n    countdown(n - 1);                       // [REC] Smaller call\n}`
            };
        }
        return {
            cpp: `int factorial(int n) {\n    if (n <= 1) return 1;        // [BASE] Stop Sign!\n    return n * factorial(n - 1); // [REC] Make it smaller\n}`,
            python: `def factorial(n):\n    if n <= 1: return 1          # [BASE] Stop Sign!\n    return n * factorial(n - 1)  # [REC] Make it smaller`,
            js: `function factorial(n) {\n    if (n <= 1) return 1;        // [BASE] Stop Sign!\n    return n * factorial(n - 1); // [REC] Make it smaller\n}`
        };
    };

    // ── SECTION 2: CALL STACK ELEVATOR ───────────────────────────────────
    const [elevN, setElevN] = useState(4);
    const [elevStepIdx, setElevStepIdx] = useState(0);
    const [autoElev, setAutoElev] = useState(false);
    const [elevSpeed, setElevSpeed] = useState(1);

    const elevSteps = useMemo(() => buildElevatorTrace(elevN), [elevN]);
    const curElev = elevSteps[Math.min(elevStepIdx, elevSteps.length - 1)] || elevSteps[0];

    useEffect(() => {
        if (!autoElev) return;
        const t = setInterval(() => {
            setElevStepIdx(p => {
                if (p >= elevSteps.length - 1) {
                    setAutoElev(false);
                    return p;
                }
                return p + 1;
            });
        }, Math.round(900 / elevSpeed));
        return () => clearInterval(t);
    }, [autoElev, elevSteps.length, elevSpeed]);

    const section2Snippets = {
        cpp: `int fact(int n) {\n    if (n <= 1) return 1;     // [BASE] Phase 2: Stop!\n    int sub = fact(n - 1);    // [REC] Phase 1: Pause & wait!\n    return n * sub;           // Phase 3: Unwind & multiply\n}`,
        python: `def fact(n):\n    if n <= 1: return 1       # [BASE] Phase 2: Stop!\n    sub = fact(n - 1)         # [REC] Phase 1: Pause & wait!\n    return n * sub            # Phase 3: Unwind & multiply`,
        js: `function fact(n) {\n    if (n <= 1) return 1;     // [BASE] Phase 2: Stop!\n    const sub = fact(n - 1);  // [REC] Phase 1: Pause & wait!\n    return n * sub;           // Phase 3: Unwind & multiply\n}`
    };

    // ── SECTION 3: INFINITE TRAP & RECURSION VS LOOP ─────────────────────
    const [baseCaseBroken, setBaseCaseBroken] = useState(false);
    const [trapFrames, setTrapFrames] = useState([3]);
    const [isTrapping, setIsTrapping] = useState(false);
    const [overflowHit, setOverflowHit] = useState(false);

    useEffect(() => {
        if (!isTrapping) return;
        const t = setInterval(() => {
            setTrapFrames(prev => {
                const nextVal = prev[prev.length - 1] - 1;
                if (!baseCaseBroken && nextVal < 1) {
                    setIsTrapping(false);
                    return prev;
                }
                if (prev.length >= 7) {
                    setIsTrapping(false);
                    setOverflowHit(true);
                    return prev;
                }
                return [...prev, nextVal];
            });
        }, 320);
        return () => clearInterval(t);
    }, [isTrapping, baseCaseBroken]);

    const runTrapDemo = () => {
        setOverflowHit(false);
        setTrapFrames([3]);
        setIsTrapping(true);
        onLog?.(`Recursion trap test (baseCaseBroken=${baseCaseBroken}).`);
    };

    const section3Snippets = baseCaseBroken
        ? {
            cpp: `int brokenFact(int n) {\n    // Missing Base Case! Never stops!\n    return n * brokenFact(n - 1); // [REC] Calls 3, 2, 1, 0, -1, -2... CRASH!\n}`,
            python: `def broken_fact(n):\n    # Missing Base Case! Hits RecursionError!\n    return n * broken_fact(n - 1)  # [REC]`,
            js: `function brokenFact(n) {\n    // Missing Base Case! Throws RangeError: Maximum call stack size exceeded!\n    return n * brokenFact(n - 1); // [REC]\n}`
        }
        : {
            cpp: `// For-Loop Sum: O(1) extra memory (1 variable box)\nint sum = 0;\nfor (int i = 1; i <= 5; i++) sum += i;`,
            python: `# For-Loop Sum: O(1) extra memory (1 variable box)\ntotal = 0\nfor i in range(1, 6): total += i`,
            js: `// For-Loop Sum: O(1) extra memory (1 variable box)\nlet sum = 0;\nfor (let i = 1; i <= 5; i++) sum += i;`
        };

    const [quizAnswers, setQuizAnswers] = useState({});
    const visibleSections = showAllSections ? [1, 2, 3] : [activeSection];

    return (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-6">
            {/* ── TOP-LEVEL SECTION SELECTOR ──────────────────────────────── */}
            <div className="space-y-3 pb-5 border-b border-slate-200/80">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                            Module 4.1 Interactive Visualizations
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
                SECTION 1: NESTING DOLLS & BASE CASE
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(1) && (
                <section className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 1 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Russian Nesting Dolls &amp; The Base Case</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="Base Case" meaning="The simplest input (e.g. n == 1) where recursion STOPS calling itself and returns an answer." />
                            <JargonTip term="Recursive Step" meaning="Breaking the problem into a smaller version of itself (e.g. n - 1)." />
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-2">
                            {[
                                { id: 'factorial', label: 'Factorial(n)' },
                                { id: 'sum', label: 'Sum(1..n)' },
                                { id: 'countdown', label: 'Countdown(n)' }
                            ].map(p => (
                                <button key={p.id} type="button" onClick={() => { setDollProblem(p.id); setOpenedCount(1); }} className={`px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                                    dollProblem === p.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'
                                }`}>
                                    {p.label}
                                </button>
                            ))}

                            <div className="flex items-center gap-2 ml-2 text-xs font-mono font-bold">
                                <span>n = {dollN}</span>
                                <input type="range" min={1} max={5} value={dollN} onChange={e => { setDollN(Number(e.target.value)); setOpenedCount(1); }} className="w-24 accent-blue-600 cursor-pointer" />
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <button type="button" onClick={() => setOpenedCount(c => Math.min(dollN, c + 1))} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                                <SkipForward size={13} />
                                <span>Step Forward</span>
                            </button>
                            <button type="button" onClick={() => setAutoDoll(v => !v)} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer">
                                {autoDoll ? <Pause size={13} /> : <Play size={13} />}
                                <span>{autoDoll ? 'Pause' : 'Auto-Play'}</span>
                            </button>
                            <button type="button" onClick={() => { setAutoDoll(false); setOpenedCount(1); }} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer">
                                <RotateCcw size={14} />
                            </button>
                        </div>
                    </div>

                    {/* Nesting Dolls */}
                    <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-wrap items-end justify-center gap-3 min-h-[140px]">
                        {Array.from({ length: openedCount }).map((_, idx) => {
                            const val = dollN - idx;
                            const isBase = val === 1;
                            return (
                                <div
                                    key={val}
                                    style={{ height: `${64 + val * 14}px` }}
                                    className={`w-24 rounded-2xl border-2 p-2.5 flex flex-col items-center justify-between font-mono transition-all ${
                                        isBase ? 'bg-emerald-600 text-white border-emerald-700 ring-4 ring-emerald-200' : 'bg-white text-slate-900 border-blue-400 shadow-xs'
                                    }`}
                                >
                                    <span className={`text-[9px] font-bold uppercase ${isBase ? 'text-emerald-100' : 'text-blue-600'}`}>
                                        {isBase ? 'BASE CASE' : 'RECURSIVE'}
                                    </span>
                                    <span className="text-sm font-extrabold">n = {val}</span>
                                    <span className="text-[9px] opacity-80">{isBase ? 'STOP SIGN' : `calls(${val - 1})`}</span>
                                </div>
                            );
                        })}
                    </div>

                    <ReferenceCodeCard
                        title={`Reference Code: ${dollProblem}(n)`}
                        badge="Base + Recursive"
                        snippets={getSection1Snippets()}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(2)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: The Call Stack Elevator</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 2: CALL STACK ELEVATOR
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(2) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 2 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">The Call Stack Elevator: Winding Down &amp; Unwinding Up</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="Call Stack Frame" meaning="A temporary memory box holding a function call's local variables while it waits." />
                            <JargonTip term="Winding vs. Unwinding" meaning="Winding = stacking calls going down; Unwinding = returning answers and popping frames coming back up." />
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                            <span className="text-xs font-bold text-slate-700">factorial(n):</span>
                            {[3, 4, 5].map(n => (
                                <button key={n} type="button" onClick={() => { setAutoElev(false); setElevN(n); setElevStepIdx(0); }} className={`px-3 py-1 rounded-xl font-mono text-xs font-bold border cursor-pointer ${
                                    elevN === n ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'
                                }`}>
                                    n = {n}
                                </button>
                            ))}
                            <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5 ml-2">
                                {[0.5, 1, 2].map(sp => (
                                    <button key={sp} type="button" onClick={() => setElevSpeed(sp)} className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${elevSpeed === sp ? 'bg-blue-600 text-white' : 'text-slate-600'}`}>
                                        {sp}x
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <button type="button" onClick={() => { setAutoElev(false); setElevStepIdx(s => Math.max(0, s - 1)); }} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 cursor-pointer">
                                <SkipBack size={13} />
                            </button>
                            <button type="button" onClick={() => { setAutoElev(false); setElevStepIdx(s => Math.min(elevSteps.length - 1, s + 1)); }} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                                <SkipForward size={13} />
                                <span>Step Forward</span>
                            </button>
                            <button type="button" onClick={() => { setAutoElev(v => !v); onLog?.(`Call Stack Elevator n=${elevN}`); }} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white cursor-pointer">
                                {autoElev ? <Pause size={13} /> : <Play size={13} />}
                                <span>{autoElev ? 'Pause' : 'Auto-Play'}</span>
                            </button>
                            <button type="button" onClick={() => { setAutoElev(false); setElevStepIdx(0); }} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 cursor-pointer">
                                <RotateCcw size={14} />
                            </button>
                        </div>
                    </div>

                    {/* Call Stack Tower */}
                    <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                        <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-600">
                            <span className="flex items-center gap-1">
                                {curElev.phase === 'unwinding' ? <ArrowUp size={13} className="text-emerald-600" /> : <ArrowDown size={13} className="text-blue-600" />}
                                Phase: {curElev.phase.toUpperCase()}
                            </span>
                            <span>Active Memory Frames: {curElev.frames.length}</span>
                        </div>

                        <div className="max-w-md mx-auto flex flex-col-reverse gap-2 min-h-[180px] p-3 rounded-2xl border-2 border-slate-300 bg-white">
                            {curElev.phase === 'done' ? (
                                <div className="h-36 flex flex-col items-center justify-center text-emerald-700 font-mono">
                                    <span className="text-xs font-bold uppercase">Final Return Value</span>
                                    <span className="text-3xl font-extrabold mt-1">{curElev.finalResult}</span>
                                </div>
                            ) : (
                                curElev.frames.map((frame, i) => (
                                    <div key={i} className={`p-3 rounded-xl border-2 flex items-center justify-between font-mono text-xs transition-all ${
                                        frame.isBase ? 'bg-emerald-600 text-white border-emerald-700' : frame.retVal !== null ? 'bg-emerald-50 border-emerald-400 text-emerald-950' : 'bg-slate-900 text-white border-blue-500'
                                    }`}>
                                        <span className="font-extrabold">fact({frame.n})</span>
                                        <span className="text-[11px]">
                                            {frame.isBase ? 'Base Case -> 1' : frame.retVal !== null ? `Returned ${frame.retVal}` : `Waiting for fact(${frame.n - 1})...`}
                                        </span>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
                        <Sparkles size={15} className="shrink-0 mt-0.5 text-blue-600" />
                        <span>{curElev.note}</span>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Call Stack Winding & Unwinding"
                        badge={curElev.phase}
                        snippets={section2Snippets}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(3)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Infinite Trap &amp; Loop vs. Recursion</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 3: INFINITE TRAP & RECURSION VS LOOP
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(3) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 3 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Infinite Trap &amp; Recursion vs. For-Loop</h3>
                        </div>
                        <JargonTip term="Stack Overflow" meaning="When too many recursive calls fill up all available Call Stack memory and crash the program." />
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {/* Experiment A: Break the Base Case */}
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-extrabold text-slate-900">Experiment A: Missing Base Case Trap</span>
                                <button
                                    type="button"
                                    onClick={() => { setBaseCaseBroken(v => !v); setOverflowHit(false); setTrapFrames([3]); }}
                                    className={`px-3 py-1 rounded-xl text-xs font-bold border cursor-pointer ${
                                        baseCaseBroken ? 'bg-rose-600 text-white border-rose-700' : 'bg-white text-emerald-700 border-emerald-300'
                                    }`}
                                >
                                    {baseCaseBroken ? 'Base Case: BROKEN (Off)' : 'Base Case: SAFE (On)'}
                                </button>
                            </div>

                            <button type="button" onClick={runTrapDemo} className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer">
                                Run fact(3)
                            </button>

                            <div className="flex flex-col-reverse gap-1.5 p-3 rounded-xl bg-white border border-slate-200 min-h-[140px]">
                                {trapFrames.map((val, i) => (
                                    <div key={i} className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold ${
                                        val <= 0 ? 'bg-rose-600 text-white' : 'bg-slate-900 text-white'
                                    }`}>
                                        fact({val})
                                    </div>
                                ))}
                            </div>

                            {overflowHit && (
                                <div className="p-2.5 rounded-xl bg-rose-100 border border-rose-300 text-xs font-extrabold text-rose-900 flex items-center gap-1.5">
                                    <AlertTriangle size={14} className="text-rose-600 shrink-0" />
                                    <span>STACK OVERFLOW! Call Stack Memory Full!</span>
                                </div>
                            )}
                        </div>

                        {/* Experiment B: Recursion vs For-Loop */}
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <span className="text-xs font-extrabold text-slate-900 block">Experiment B: Sum(1..5) — For-Loop vs. Recursion</span>
                            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 space-y-1">
                                <div className="text-xs font-extrabold text-emerald-950">For-Loop: O(1) Extra Memory</div>
                                <div className="text-[11px] text-emerald-800">Reuses 1 single variable box (`sum = 15`) across all 5 steps.</div>
                            </div>
                            <div className="p-3 rounded-xl bg-blue-50 border border-blue-200 space-y-1">
                                <div className="text-xs font-extrabold text-blue-950">Recursion: O(N) Extra Memory</div>
                                <div className="text-[11px] text-blue-800">Creates 5 separate Call Stack frames (`sum(5)` down to `sum(1)`). Cleaner for Trees/Graphs, heavier for simple loops!</div>
                            </div>
                        </div>
                    </div>

                    <ReferenceCodeCard
                        title={baseCaseBroken ? 'Reference Code: Broken Base Case (Crash!)' : 'Reference Code: For-Loop Alternative'}
                        badge={baseCaseBroken ? 'Stack Overflow' : 'O(1) Space'}
                        snippets={section3Snippets}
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
