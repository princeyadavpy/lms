import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    AlertTriangle,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Footprints,
    Gauge,
    GitBranch,
    HelpCircle,
    Pause,
    Play,
    RotateCcw,
    SkipBack,
    SkipForward,
    Sparkles,
    StickyNote,
    Terminal,
    Train,
    XCircle
} from 'lucide-react';

const FIB_VALUES = [0, 1, 1, 2, 3, 5, 8, 13, 21, 34, 55, 89, 144];

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const FIB_SNIPPETS = {
    cpp: [
        { tag: 'base-case', text: 'if (n <= 1) return n; // Base cases: F(0)=0, F(1)=1' },
        { tag: 'naive', text: 'return fib(n - 1) + fib(n - 2); // Naive branching O(2^n)' },
        { tag: 'memo-hit', text: 'if (memo[n] != -1) return memo[n]; // Memoization O(1) cache hit' },
        { tag: 'dp-table', text: 'dp[i] = dp[i - 1] + dp[i - 2]; // Bottom-Up Tabulation O(N)' },
        { tag: 'two-vars', text: 'int curr = prev1 + prev2; prev2 = prev1; prev1 = curr; // O(1) RAM!' }
    ],
    python: [
        { tag: 'base-case', text: 'if n <= 1: return n  # Base cases: F(0)=0, F(1)=1' },
        { tag: 'naive', text: 'return fib(n - 1) + fib(n - 2)  # Naive branching O(2^n)' },
        { tag: 'memo-hit', text: 'if n in memo: return memo[n]  # Memoization O(1) cache hit' },
        { tag: 'dp-table', text: 'dp[i] = dp[i - 1] + dp[i - 2]  # Bottom-Up Tabulation O(N)' },
        { tag: 'two-vars', text: 'prev2, prev1 = prev1, prev1 + prev2  # O(1) RAM!' }
    ],
    js: [
        { tag: 'base-case', text: 'if (n <= 1) return n; // Base cases: F(0)=0, F(1)=1' },
        { tag: 'naive', text: 'return fib(n - 1) + fib(n - 2); // Naive branching O(2^n)' },
        { tag: 'memo-hit', text: 'if (memo[n] !== -1) return memo[n]; // Memoization O(1) cache hit' },
        { tag: 'dp-table', text: 'dp[i] = dp[i - 1] + dp[i - 2]; // Bottom-Up Tabulation O(N)' },
        { tag: 'two-vars', text: 'const curr = prev1 + prev2; prev2 = prev1; prev1 = curr; // O(1) RAM!' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'if (n <= 1) return n;',
        meaning: 'Base Cases: F(0) = 0 and F(1) = 1 stop the recursion.'
    },
    {
        code: 'return fib(n - 1) + fib(n - 2);',
        meaning: 'Naive branching O(2^n) — spawns two recursive calls every step.'
    },
    {
        code: 'if (memo[n] != -1) return memo[n];',
        meaning: 'Memoization O(1) cache hit — skips duplicate subtrees completely.'
    },
    {
        code: 'dp[i] = dp[i - 1] + dp[i - 2];',
        meaning: 'Bottom-Up Tabulation O(N) — fills table left-to-right.'
    },
    {
        code: 'int curr = prev1 + prev2; prev2 = prev1; prev1 = curr;',
        meaning: 'Space-Optimized O(1) RAM loop — keeps only the last 2 numbers.'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'Why is naive recursive fib(n) so slow (O(2^n) exponential time)?',
        options: [
            'Because it recomputes the exact same overlapping subproblems like fib(2) and fib(3) over and over',
            'Because addition takes O(n) time',
            'Because base cases return -1'
        ],
        correctIdx: 0,
        explanation: 'Without memoization, fib(5) solves fib(2) three separate times; for fib(20) it makes 21,891 calls!'
    },
    {
        question: 'How does Top-Down Memoization reduce fib(n) from O(2^n) down to O(N) time?',
        options: [
            'By deleting base cases',
            'By saving each solved fib(k) in a sticky-note cache memo[k] so repeats return in O(1)',
            'By sorting the Fibonacci numbers first'
        ],
        correctIdx: 1,
        explanation: 'Each subproblem F(0)..F(n) is solved at most once, turning an exponential tree into 2N - 1 calls!'
    },
    {
        question: 'Which approach achieves the best interview Big-O (O(N) time AND O(1) space)?',
        options: [
            'Naive Recursion',
            'Bottom-Up DP Array dp[0..n]',
            'Space-Optimized Two-Variable Sliding Window (prev2, prev1, curr)'
        ],
        correctIdx: 2,
        explanation: 'Since F(i) only depends on the last two numbers, we only need 3 variables instead of an O(N) array!'
    }
];

function JargonTip({ term, meaning }) {
    const [open, setOpen] = useState(false);
    return (
        <span className="relative inline-flex items-center">
            <button
                type="button"
                onClick={() => setOpen(v => !v)}
                onMouseEnter={() => setOpen(true)}
                onMouseLeave={() => setOpen(false)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#ECFDF5] text-[#0F766E] border border-[#99F6E4] font-semibold text-[11px] hover:bg-[#CCFBF1] transition-colors cursor-pointer"
            >
                <span>{term}</span>
                <HelpCircle size={11} className="shrink-0" />
            </button>
            {open && (
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-30 w-60 p-2.5 rounded-xl bg-white border border-slate-200 text-[#0F172A] text-[11px] leading-snug shadow-lg pointer-events-none">
                    <strong className="text-[#134E4A] block mb-0.5">{term}:</strong>
                    {meaning}
                </span>
            )}
        </span>
    );
}

function ReferenceCodeCard({ title, badge, codeLang, onChangeLang, activeTag }) {
    const [copied, setCopied] = useState(false);
    const lines = FIB_SNIPPETS[codeLang] || FIB_SNIPPETS.cpp;

    const handleCopy = () => {
        if (!navigator?.clipboard) return;
        navigator.clipboard.writeText(lines.map(l => l.text).join('\n')).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        }).catch(() => {});
    };

    return (
        <div className="bg-[#0F172A] rounded-2xl border border-slate-800 shadow-sm overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 mr-1">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <Terminal size={14} className="text-teal-400" />
                    <span className="text-xs font-bold text-slate-100">{title}</span>
                    {badge && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-200 border border-teal-500/30 font-semibold">
                            {badge}
                        </span>
                    )}
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="flex items-center bg-slate-800 rounded-lg p-0.5 border border-slate-700">
                        {LANG_OPTIONS.map(lang => (
                            <button
                                key={lang.id}
                                type="button"
                                onClick={() => onChangeLang(lang.id)}
                                className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-colors ${
                                    codeLang === lang.id
                                        ? 'bg-[#134E4A] text-white'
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
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-semibold border border-slate-700 transition-colors"
                    >
                        {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                        {copied ? 'Copied' : 'Copy Code'}
                    </button>
                </div>
            </div>
            <div className="p-3 font-mono text-[11px] leading-relaxed overflow-x-auto">
                {lines.map((line, idx) => {
                    const isActive = activeTag && line.tag === activeTag;
                    return (
                        <div
                            key={`${line.tag}-${idx}`}
                            className={`flex items-center gap-3 px-2 py-0.5 rounded transition-colors ${
                                isActive
                                    ? 'bg-teal-500/20 border-l-2 border-teal-400 text-teal-100 font-semibold'
                                    : 'text-slate-300 border-l-2 border-transparent'
                            }`}
                        >
                            <span className="text-slate-500 select-none w-4 text-right shrink-0">{idx + 1}</span>
                            <pre className="whitespace-pre">{highlightCodeLine(line.text, codeLang)}</pre>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function buildFibTreeTrace(n, useMemoMode) {
    let nextId = 1;
    const nodes = [];
    const edges = [];
    const seenSubproblems = new Set();
    const memo = {};
    const steps = [];
    let totalCalls = 0;
    let wastedCalls = 0;

    const snapshot = (activeId, tag, bubble) => {
        steps.push({
            nodes: nodes.map(nd => ({ ...nd })),
            edges: [...edges],
            memo: { ...memo },
            activeId,
            totalCalls,
            wastedCalls,
            tag,
            bubble
        });
    };

    const build = (k, parentId, depth, xMin, xMax) => {
        const id = nextId++;
        const x = (xMin + xMax) / 2;
        const y = 28 + depth * 46;
        totalCalls += 1;

        if (useMemoMode && memo[k] !== undefined) {
            const nodeObj = { id, k, x, y, status: 'memo-hit', val: memo[k] };
            nodes.push(nodeObj);
            if (parentId !== null) edges.push({ from: parentId, to: id });
            snapshot(id, 'memo-hit', `CACHE HIT O(1)! memo[${k}] = ${memo[k]} already on sticky-note — zero branching!`);
            return memo[k];
        }

        const isDuplicate = !useMemoMode && seenSubproblems.has(k);
        if (isDuplicate) wastedCalls += 1;
        seenSubproblems.add(k);

        const nodeObj = {
            id,
            k,
            x,
            y,
            status: k <= 1 ? 'base' : isDuplicate ? 'clone' : 'active',
            val: k <= 1 ? k : null
        };
        nodes.push(nodeObj);
        if (parentId !== null) edges.push({ from: parentId, to: id });

        if (k <= 1) {
            memo[k] = k;
            snapshot(id, 'base-case', `Base Case fib(${k}) returns ${k} immediately!`);
            return k;
        }

        snapshot(
            id,
            'naive',
            isDuplicate
                ? `CLONE WORK! fib(${k}) was ALREADY solved earlier — recomputing it wastes time!`
                : `Call fib(${k}): branch into fib(${k - 1}) and fib(${k - 2}).`
        );

        const mid = (xMin + xMax) / 2;
        const leftVal = build(k - 1, id, depth + 1, xMin, mid);
        const rightVal = build(k - 2, id, depth + 1, mid, xMax);
        const sum = leftVal + rightVal;
        nodeObj.val = sum;
        nodeObj.status = isDuplicate ? 'clone' : 'done';
        if (useMemoMode) memo[k] = sum;
        snapshot(id, useMemoMode ? 'memo-hit' : 'naive', `fib(${k}) = ${leftVal} + ${rightVal} = ${sum}${useMemoMode ? ` (pinned to memo[${k}]!)` : '.'}`);
        return sum;
    };

    build(n, null, 0, 10, 470);
    return steps;
}

export default function FibonacciVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1: Add Your Two Left Neighbors Game (F(0)..F(10))
    const [trainUnlocked, setTrainUnlocked] = useState(2); // 0 and 1 locked at start
    const [trainPlaying, setTrainPlaying] = useState(false);
    const [guessFeedback, setGuessFeedback] = useState('');

    // Section 2: Recursion Tree vs Memoization
    const [treeN, setTreeN] = useState(5);
    const [memoMode, setMemoMode] = useState(false);
    const treeSteps = useMemo(() => buildFibTreeTrace(treeN, memoMode), [treeN, memoMode]);
    const [treeIdx, setTreeIdx] = useState(0);
    const [treePlaying, setTreePlaying] = useState(false);
    const [treeSpeed, setTreeSpeed] = useState(1);

    // Section 3: 3-Approach Speed & RAM Race
    const [raceN, setRaceN] = useState(8);
    const [raceStep, setRaceStep] = useState(1); // 1 .. raceN
    const [racePlaying, setRacePlaying] = useState(false);

    // Quiz
    const [quizAnswers, setQuizAnswers] = useState({});

    // Auto-play Section 1 Train
    useEffect(() => {
        if (!trainPlaying) return undefined;
        if (trainUnlocked >= 11) {
            const t = setTimeout(() => setTrainPlaying(false), 0);
            return () => clearTimeout(t);
        }
        const timer = setTimeout(() => setTrainUnlocked(u => Math.min(u + 1, 11)), 800);
        return () => clearTimeout(timer);
    }, [trainPlaying, trainUnlocked]);

    // Auto-play Section 2 Tree
    useEffect(() => {
        if (!treePlaying) return undefined;
        if (treeIdx >= treeSteps.length - 1) {
            const t = setTimeout(() => setTreePlaying(false), 0);
            return () => clearTimeout(t);
        }
        const delay = treeSpeed === 4 ? 220 : treeSpeed === 2 ? 480 : 850;
        const timer = setTimeout(() => setTreeIdx(i => Math.min(i + 1, treeSteps.length - 1)), delay);
        return () => clearTimeout(timer);
    }, [treePlaying, treeIdx, treeSteps.length, treeSpeed]);

    // Auto-play Section 3 Race
    useEffect(() => {
        if (!racePlaying) return undefined;
        if (raceStep >= raceN) {
            const t = setTimeout(() => setRacePlaying(false), 0);
            return () => clearTimeout(t);
        }
        const timer = setTimeout(() => setRaceStep(s => Math.min(s + 1, raceN)), 750);
        return () => clearTimeout(timer);
    }, [racePlaying, raceStep, raceN]);

    const nextIdx = trainUnlocked; // next F(nextIdx) to solve
    const isTrainComplete = nextIdx >= 11;
    const guessOptions = useMemo(() => {
        if (isTrainComplete) return [];
        const ans = FIB_VALUES[nextIdx];
        const raw = [ans, ans + 2, Math.max(1, ans - 1)];
        // Deterministic rotation by index
        const shift = nextIdx % 3;
        return [raw[shift], raw[(shift + 1) % 3], raw[(shift + 2) % 3]];
    }, [nextIdx, isTrainComplete]);

    const handlePickGuess = (val) => {
        const correct = FIB_VALUES[nextIdx];
        if (val === correct) {
            setTrainUnlocked(u => u + 1);
            setGuessFeedback(`Spot on! F(${nextIdx - 2}) + F(${nextIdx - 1}) = ${FIB_VALUES[nextIdx - 2]} + ${FIB_VALUES[nextIdx - 1]} = ${correct}!`);
            onLog?.(`Fibonacci Train: solved F(${nextIdx}) = ${correct}`);
        } else {
            setGuessFeedback(`Not quite! Add the two amber neighbors: ${FIB_VALUES[nextIdx - 2]} + ${FIB_VALUES[nextIdx - 1]}.`);
        }
    };

    const goldenRatio = trainUnlocked > 2
        ? (FIB_VALUES[trainUnlocked - 1] / FIB_VALUES[trainUnlocked - 2]).toFixed(3)
        : '—';

    const treeCurrent = treeSteps[Math.min(treeIdx, treeSteps.length - 1)] || treeSteps[0];

    // Section 3 derived state
    const naiveCallCount = useMemo(() => {
        const countCalls = (k) => (k <= 1 ? 1 : 1 + countCalls(k - 1) + countCalls(k - 2));
        return countCalls(raceN);
    }, [raceN]);

    const prev2Val = raceStep >= 2 ? FIB_VALUES[raceStep - 2] : 0;
    const prev1Val = raceStep >= 2 ? FIB_VALUES[raceStep - 1] : 1;
    const currVal = raceStep >= 2 ? FIB_VALUES[raceStep] : FIB_VALUES[raceStep];

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'Add Your Two Left Neighbors',
            subtitle: 'Build the Train & Golden Ratio',
            icon: Train
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'O(2^n) Explosion vs. Memoization',
            subtitle: 'Sticky-Note Cache Saves Calls',
            icon: GitBranch
        },
        {
            id: 3,
            badge: '3 of 3',
            title: '3-Approach Speed & RAM Race',
            subtitle: 'O(2^n) vs O(N) vs O(1) Space',
            icon: Gauge
        }
    ];

    return (
        <div className="bg-[#F8FAFC] rounded-3xl p-4 sm:p-6 border border-[#E2E8F0] space-y-6 text-[#0F172A]">
            {/* Light Header */}
            <div className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#99F6E4] text-[#0F766E] text-xs font-bold">
                        <Sparkles size={13} />
                        Module 4.2 • Fibonacci Numbers (Recursion, Memoization &amp; O(1) DP)
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                        Every Number Is Just the Sum of Its Two Left Neighbors!
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed">
                        Starting from{' '}
                        <JargonTip
                            term="Base Case"
                            meaning="F(0) = 0 and F(1) = 1 — the two fixed starting blocks where recursion stops."
                        />
                        , the{' '}
                        <JargonTip
                            term="Recurrence Relation F(n) = F(n-1) + F(n-2)"
                            meaning="Each new Fibonacci number equals the sum of the previous two."
                        />{' '}
                        creates{' '}
                        <JargonTip
                            term="Overlapping Subproblems"
                            meaning="The exact same smaller problem (like fib(2)) gets asked repeatedly in naive recursion."
                        />.
                    </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs space-y-1">
                    <div className="text-[#475569] font-bold">3 Evolution Stages</div>
                    <div className="font-mono text-[#BE123C] font-bold">Naive: O(2^n) time</div>
                    <div className="font-mono text-[#1D4ED8] font-bold">Memo / DP: O(N) time</div>
                    <div className="font-mono text-[#047857] font-bold">2-Var: O(N) time • O(1) RAM</div>
                </div>
            </div>

            {/* 3 Section Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {sections.map(sec => {
                    const Icon = sec.icon;
                    const active = activeSection === sec.id;
                    return (
                        <button
                            key={sec.id}
                            type="button"
                            onClick={() => {
                                setActiveSection(sec.id);
                                setTrainPlaying(false);
                                setTreePlaying(false);
                                setRacePlaying(false);
                            }}
                            className={`text-left p-4 rounded-2xl border transition-all cursor-pointer bg-white ${
                                active
                                    ? 'border-[#134E4A] ring-2 ring-[#CCFBF1] shadow-sm'
                                    : 'border-[#E2E8F0] hover:border-[#99F6E4]'
                            }`}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                                    active ? 'bg-[#134E4A] text-white' : 'bg-[#ECFDF5] text-[#0F766E]'
                                }`}>
                                    {sec.badge}
                                </span>
                                <Icon size={17} className={active ? 'text-[#134E4A]' : 'text-[#475569]'} />
                            </div>
                            <div className="font-extrabold text-sm text-[#0F172A]">{sec.title}</div>
                            <div className="text-xs text-[#475569] mt-0.5">{sec.subtitle}</div>
                        </button>
                    );
                })}
            </div>

            {/* SECTION 1: ADD YOUR TWO LEFT NEIGHBORS GAME */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    1. Interactive Fibonacci Train (F(0) to F(10))
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Snap the next block by adding the two amber neighbors on the left!
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => { setTrainPlaying(false); setTrainUnlocked(u => Math.min(11, u + 1)); }}
                                    disabled={isTrainComplete}
                                    className="px-3 py-1.5 rounded-xl bg-[#ECFDF5] border border-[#047857] disabled:opacity-40 text-[#047857] text-xs font-bold"
                                >
                                    Step Next Block
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setTrainPlaying(p => !p)}
                                    disabled={isTrainComplete}
                                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#134E4A] disabled:opacity-40 text-white text-xs font-bold"
                                >
                                    {trainPlaying ? <Pause size={13} /> : <Play size={13} />}
                                    {trainPlaying ? 'Pause' : 'Auto-Play Train'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setTrainPlaying(false); setTrainUnlocked(2); setGuessFeedback(''); }}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold"
                                >
                                    <RotateCcw size={13} /> Reset
                                </button>
                            </div>
                        </div>

                        {/* Fibonacci Train Tiles */}
                        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-4">
                            <div className="flex flex-wrap items-center gap-2">
                                {Array.from({ length: 11 }).map((_, idx) => {
                                    const unlocked = idx < trainUnlocked;
                                    const isNext = idx === nextIdx;
                                    const isNeighbor = !isTrainComplete && (idx === nextIdx - 1 || idx === nextIdx - 2);
                                    const isBase = idx <= 1;

                                    let cls = 'bg-white border-dashed border-[#CBD5E1] text-[#475569]';
                                    if (isNext) cls = 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8] ring-2 ring-[#BFDBFE]';
                                    else if (isNeighbor) cls = 'bg-[#FEF3C7] border-[#B45309] text-[#B45309]';
                                    else if (unlocked) cls = 'bg-[#ECFDF5] border-[#047857] text-[#047857]';

                                    return (
                                        <div key={`train-${idx}`} className={`w-14 h-15 rounded-xl border-2 flex flex-col items-center justify-center font-extrabold transition-all ${cls}`}>
                                            <span className="text-[10px] font-mono">F({idx})</span>
                                            <span className="text-sm">{unlocked ? FIB_VALUES[idx] : isNext ? '?' : '—'}</span>
                                            {isBase && <span className="text-[8px] uppercase">Base</span>}
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Guess & Snap Mini-Game */}
                            {!isTrainComplete ? (
                                <div className="p-4 rounded-xl bg-white border border-[#E2E8F0] flex flex-wrap items-center justify-between gap-3">
                                    <div className="text-xs font-extrabold text-[#0F172A]">
                                        Addition Bridge:{' '}
                                        <span className="px-2 py-0.5 rounded bg-[#FEF3C7] text-[#B45309] font-mono">
                                            {FIB_VALUES[nextIdx - 2]} + {FIB_VALUES[nextIdx - 1]} = ?
                                        </span>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        {guessOptions.map(opt => (
                                            <button
                                                key={`guess-${opt}`}
                                                type="button"
                                                onClick={() => handlePickGuess(opt)}
                                                className="px-4 py-1.5 rounded-xl bg-[#EFF6FF] hover:bg-[#134E4A] hover:text-white border border-[#1D4ED8] text-[#1D4ED8] text-xs font-extrabold transition-colors"
                                            >
                                                {opt}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            ) : (
                                <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#047857] text-[#047857] text-xs font-extrabold">
                                    Train Complete! F(0) through F(10) snapped together!
                                </div>
                            )}

                            {guessFeedback && (
                                <div className="text-xs font-semibold text-[#0F172A] bg-white px-3 py-2 rounded-xl border border-[#E2E8F0]">
                                    {guessFeedback}
                                </div>
                            )}

                            {/* Golden Ratio & Staircase Analogy Pills */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                                <div className="p-3 rounded-xl bg-white border border-[#E2E8F0] flex items-center justify-between">
                                    <span className="font-bold text-[#475569]">Live Golden Ratio F(n) / F(n-1):</span>
                                    <span className="font-mono font-extrabold text-[#134E4A]">{goldenRatio} -&gt; 1.618 (φ)</span>
                                </div>
                                <div className="p-3 rounded-xl bg-white border border-[#E2E8F0] flex items-center gap-2 text-[#475569]">
                                    <Footprints size={14} className="text-[#134E4A] shrink-0" />
                                    <span><strong>Staircase Analogy:</strong> F(n+1) = ways to climb n stairs taking 1 or 2 steps!</span>
                                </div>
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Base Cases & Recurrence Rule"
                            badge={trainUnlocked <= 2 ? 'Base Cases' : `Solving F(${Math.min(nextIdx, 10)})`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={trainUnlocked <= 2 ? 'base-case' : 'dp-table'}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => { setActiveSection(2); setTrainPlaying(false); }}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold"
                        >
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 2: O(2^n) EXPLOSION VS MEMOIZATION */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    2. Why Naive Recursion Explodes vs. Memoization Sticky-Note Cache
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Compare{' '}
                                    <JargonTip
                                        term="Exponential Time O(2^n)"
                                        meaning="Each call spawns 2 more calls, doubling work every level."
                                    />{' '}
                                    against{' '}
                                    <JargonTip
                                        term="Memoization (Top-Down)"
                                        meaning="Saving each solved fib(k) in memo[k] so duplicate calls return immediately in O(1)."
                                    />.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                {[4, 5, 6].map(nOpt => (
                                    <button
                                        key={nOpt}
                                        type="button"
                                        onClick={() => { setTreePlaying(false); setTreeN(nOpt); setTreeIdx(0); }}
                                        className={`px-2.5 py-1 rounded-xl text-xs font-bold border ${
                                            treeN === nOpt ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                                        }`}
                                    >
                                        n = {nOpt}
                                    </button>
                                ))}
                                <button
                                    type="button"
                                    onClick={() => { setTreePlaying(false); setMemoMode(false); setTreeIdx(0); }}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                        !memoMode ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]' : 'bg-white border-[#E2E8F0] text-[#475569]'
                                    }`}
                                >
                                    Mode A: Naive O(2^n)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setTreePlaying(false); setMemoMode(true); setTreeIdx(0); }}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                        memoMode ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]' : 'bg-white border-[#E2E8F0] text-[#475569]'
                                    }`}
                                >
                                    Mode B: Memoized O(N)
                                </button>
                            </div>
                        </div>

                        {/* Playback & Counters */}
                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => { setTreePlaying(false); setTreeIdx(i => Math.max(0, i - 1)); }}
                                    disabled={treeIdx === 0}
                                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs font-bold"
                                >
                                    <SkipBack size={13} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setTreePlaying(p => !p)}
                                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                                >
                                    {treePlaying ? <Pause size={13} /> : <Play size={13} />}
                                    {treePlaying ? 'Pause' : 'Auto-Play'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setTreePlaying(false); setTreeIdx(i => Math.min(treeSteps.length - 1, i + 1)); }}
                                    disabled={treeIdx >= treeSteps.length - 1}
                                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs font-bold"
                                >
                                    <SkipForward size={13} />
                                </button>
                                <div className="flex items-center bg-white rounded-xl p-0.5 border border-[#E2E8F0]">
                                    {[1, 2, 4].map(spd => (
                                        <button
                                            key={spd}
                                            type="button"
                                            onClick={() => setTreeSpeed(spd)}
                                            className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                                                treeSpeed === spd ? 'bg-[#134E4A] text-white' : 'text-[#475569]'
                                            }`}
                                        >
                                            {spd}x
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => { setTreePlaying(false); setTreeIdx(0); }}
                                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold"
                                >
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                                <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8]">
                                    Total Calls: {treeCurrent.totalCalls}
                                </span>
                                <span className="px-2.5 py-1 rounded-lg bg-[#FFF1F2] border border-[#FECDD3] text-[#BE123C]">
                                    Wasted Duplicate Calls: {treeCurrent.wastedCalls}
                                </span>
                            </div>
                        </div>

                        {/* Tree + Memo Sticky-Note Board */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div className="lg:col-span-8 p-4 rounded-2xl bg-white border border-[#E2E8F0] overflow-x-auto">
                                <svg viewBox="0 0 480 290" className="w-full min-w-[360px] mx-auto select-none">
                                    {treeCurrent.edges.map((e, idx) => {
                                        const from = treeCurrent.nodes.find(nd => nd.id === e.from);
                                        const to = treeCurrent.nodes.find(nd => nd.id === e.to);
                                        if (!from || !to) return null;
                                        return (
                                            <line
                                                key={`ft-e-${idx}`}
                                                x1={from.x}
                                                y1={from.y}
                                                x2={to.x}
                                                y2={to.y}
                                                stroke="#CBD5E1"
                                                strokeWidth={1.8}
                                            />
                                        );
                                    })}
                                    {treeCurrent.nodes.map(nd => {
                                        const isCur = nd.id === treeCurrent.activeId;
                                        let fill = '#FFFFFF';
                                        let stroke = '#CBD5E1';
                                        let text = '#0F172A';
                                        if (nd.status === 'memo-hit' || nd.status === 'base') {
                                            fill = '#ECFDF5'; stroke = '#047857'; text = '#047857';
                                        } else if (nd.status === 'clone') {
                                            fill = '#FFF1F2'; stroke = '#BE123C'; text = '#BE123C';
                                        } else if (isCur) {
                                            fill = '#EFF6FF'; stroke = '#1D4ED8'; text = '#1D4ED8';
                                        }
                                        return (
                                            <g key={`ft-n-${nd.id}`}>
                                                <circle cx={nd.x} cy={nd.y} r={14} fill={fill} stroke={stroke} strokeWidth={2} />
                                                <text x={nd.x} y={nd.y + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill={text}>
                                                    {nd.k}
                                                </text>
                                            </g>
                                        );
                                    })}
                                </svg>
                            </div>

                            <div className="lg:col-span-4 p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                                <div className="text-xs font-extrabold text-[#0F172A] flex items-center gap-1.5">
                                    <StickyNote size={14} className="text-[#047857]" /> memo[] Sticky-Note Board
                                </div>
                                <div className="grid grid-cols-2 gap-1.5">
                                    {Array.from({ length: treeN + 1 }).map((_, k) => {
                                        const solved = treeCurrent.memo[k] !== undefined;
                                        return (
                                            <div
                                                key={`memo-${k}`}
                                                className={`px-2.5 py-1.5 rounded-lg border text-xs font-mono font-bold ${
                                                    solved
                                                        ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                                        : 'bg-white border-[#CBD5E1] text-[#475569]'
                                                }`}
                                            >
                                                memo[{k}] = {solved ? treeCurrent.memo[k] : '-1'}
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="p-2.5 rounded-xl bg-white border border-[#E2E8F0] text-[11px] text-[#475569] space-y-0.5">
                                    <div className="font-bold text-[#0F172A]">Scale Comparison (Naive vs Memo):</div>
                                    <div>n = 5: 15 vs 9 calls</div>
                                    <div>n = 10: 177 vs 19 calls</div>
                                    <div className="text-[#BE123C] font-bold">n = 20: 21,891 vs 39 calls!</div>
                                </div>
                            </div>
                        </div>

                        <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]">
                            {treeCurrent.bubble}
                        </div>

                        <ReferenceCodeCard
                            title="Recursion vs. Memoization (Live Highlight)"
                            badge={memoMode ? 'Memoized O(N)' : 'Naive O(2^n)'}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={treeCurrent.tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => { setActiveSection(3); setTreePlaying(false); }}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold"
                        >
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 3: 3-APPROACH SPEED & RAM RACE */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    3. The 3-Approach Speed &amp; RAM Race
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Compare{' '}
                                    <JargonTip
                                        term="Tabulation (Bottom-Up)"
                                        meaning="Fills dp[0..n] iteratively in O(N) time and O(N) space."
                                    />{' '}
                                    vs.{' '}
                                    <JargonTip
                                        term="O(1) Space Optimization"
                                        meaning="Uses only 3 sliding variables (prev2, prev1, curr) — zero array needed!"
                                    />.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <label className="text-xs font-bold text-[#475569]">
                                    N = {raceN}
                                    <input
                                        type="range"
                                        min={5}
                                        max={12}
                                        value={raceN}
                                        onChange={(e) => { setRacePlaying(false); setRaceN(Number(e.target.value)); setRaceStep(1); }}
                                        className="ml-2 align-middle accent-[#134E4A]"
                                    />
                                </label>
                                <button
                                    type="button"
                                    onClick={() => setRacePlaying(p => !p)}
                                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                                >
                                    {racePlaying ? <Pause size={13} /> : <Play size={13} />}
                                    {racePlaying ? 'Pause Race' : 'Run 3-Track Race'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setRacePlaying(false); setRaceStep(1); }}
                                    className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold"
                                >
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                        </div>

                        {/* Track 1: Naive */}
                        <div className="p-4 rounded-2xl bg-[#FFF1F2] border border-[#FECDD3] space-y-1">
                            <div className="flex items-center justify-between text-xs font-extrabold text-[#BE123C]">
                                <span>Track 1 — Naive Recursion (O(2^n) Time, O(N) Stack)</span>
                                <span className="font-mono">{naiveCallCount.toLocaleString()} function calls for N={raceN}!</span>
                            </div>
                            <p className="text-[11px] text-[#BE123C]">
                                Exponential call explosion — slows down dramatically as N grows.
                            </p>
                        </div>

                        {/* Track 2: Bottom-Up DP Array */}
                        <div className="p-4 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] space-y-2">
                            <div className="flex items-center justify-between text-xs font-extrabold text-[#1D4ED8]">
                                <span>Track 2 — Bottom-Up DP Table dp[0..{raceN}] (O(N) Time, O(N) RAM)</span>
                                <span className="font-mono">{raceN + 1} array cells</span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                                {Array.from({ length: raceN + 1 }).map((_, i) => (
                                    <div
                                        key={`dp-${i}`}
                                        className={`w-11 h-11 rounded-lg border flex flex-col items-center justify-center font-mono text-[11px] font-extrabold ${
                                            i <= raceStep
                                                ? 'bg-white border-[#1D4ED8] text-[#1D4ED8]'
                                                : 'bg-white/60 border-[#CBD5E1] text-[#475569]'
                                        }`}
                                    >
                                        <span className="text-[9px]">dp[{i}]</span>
                                        <span>{i <= raceStep ? FIB_VALUES[i] : '—'}</span>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Track 3: Space-Optimized O(1) */}
                        <div className="p-4 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] space-y-2.5">
                            <div className="flex items-center justify-between text-xs font-extrabold text-[#047857]">
                                <span>Track 3 — Two-Variable Sliding Window (O(N) Time, O(1) RAM — Interview Winner!)</span>
                                <span className="font-mono">Only 3 variables total!</span>
                            </div>
                            <div className="flex flex-wrap items-center gap-3">
                                <div className="px-4 py-2 rounded-xl bg-[#FEF3C7] border border-[#B45309] text-[#B45309] font-mono text-xs font-extrabold">
                                    prev2 = {prev2Val}
                                </div>
                                <span className="font-extrabold text-[#047857]">+</span>
                                <div className="px-4 py-2 rounded-xl bg-[#FEF3C7] border border-[#B45309] text-[#B45309] font-mono text-xs font-extrabold">
                                    prev1 = {prev1Val}
                                </div>
                                <span className="font-extrabold text-[#047857]">=</span>
                                <div className="px-4 py-2 rounded-xl bg-white border-2 border-[#047857] text-[#047857] font-mono text-xs font-extrabold">
                                    curr (F({raceStep})) = {currVal}
                                </div>
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Space-Optimized O(1) RAM Loop"
                            badge={`i = ${raceStep} / ${raceN}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="two-vars"
                        />
                    </div>
                </div>
            )}

            {/* Crisp Light Referencing Code Table */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-3">
                <h3 className="text-sm font-extrabold text-[#0F172A]">
                    Referencing Code &amp; Line-by-Line Lookup Table
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left border-collapse">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[#475569] border-b border-[#E2E8F0]">
                                <th className="p-2.5 font-extrabold">Code Line</th>
                                <th className="p-2.5 font-extrabold">What It Does Visually</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                            {CODE_LOOKUP_ROWS.map((row, idx) => (
                                <tr key={`lookup-${idx}`} className="bg-white hover:bg-[#F8FAFC]">
                                    <td className="p-2.5 font-mono text-[11px] text-[#134E4A] font-semibold whitespace-nowrap">
                                        {row.code}
                                    </td>
                                    <td className="p-2.5 text-[#475569]">{row.meaning}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Light Mini-Quiz */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-4">
                <h3 className="text-sm font-extrabold text-[#0F172A]">
                    Check Your Understanding (Module 4.2 Fibonacci Mini-Quiz)
                </h3>
                <div className="space-y-4">
                    {QUIZ_QUESTIONS.map((q, qIdx) => {
                        const chosen = quizAnswers[qIdx];
                        const answered = chosen !== undefined;
                        return (
                            <div key={`quiz-${qIdx}`} className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2.5">
                                <div className="text-xs font-extrabold text-[#0F172A]">
                                    {qIdx + 1}. {q.question}
                                </div>
                                <div className="grid grid-cols-1 gap-1.5">
                                    {q.options.map((opt, oIdx) => {
                                        const isSelected = chosen === oIdx;
                                        const isCorrect = oIdx === q.correctIdx;
                                        let btnStyle = 'bg-white border-[#E2E8F0] text-[#0F172A] hover:border-[#134E4A]';
                                        if (answered) {
                                            if (isCorrect) btnStyle = 'bg-[#ECFDF5] border-[#047857] text-[#047857] font-bold';
                                            else if (isSelected) btnStyle = 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]';
                                        }
                                        return (
                                            <button
                                                key={`opt-${oIdx}`}
                                                type="button"
                                                onClick={() => setQuizAnswers(prev => ({ ...prev, [qIdx]: oIdx }))}
                                                className={`text-left px-3 py-2 rounded-lg border text-xs flex items-center justify-between transition-colors ${btnStyle}`}
                                            >
                                                <span>{opt}</span>
                                                {answered && isCorrect && <CheckCircle2 size={14} className="text-[#047857] shrink-0" />}
                                                {answered && isSelected && !isCorrect && <XCircle size={14} className="text-[#BE123C] shrink-0" />}
                                            </button>
                                        );
                                    })}
                                </div>
                                {answered && (
                                    <div className="text-[11px] text-[#475569] bg-white px-3 py-2 rounded-lg border border-[#E2E8F0]">
                                        {q.explanation}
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
