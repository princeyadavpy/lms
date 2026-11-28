import React, { useState, useEffect, useMemo } from 'react';
import {
    AlertTriangle,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Crown,
    FastForward,
    GitBranch,
    HelpCircle,
    Layers,
    Pause,
    Play,
    RotateCcw,
    Scissors,
    ShieldAlert,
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

function ReferenceCodeCard({ title, badge, snippets, codeLang, onChangeLang, activeTag }) {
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
                        const isHighlighted = activeTag && line.includes(`[${activeTag}]`);
                        return (
                            <div
                                key={idx}
                                className={`flex items-start px-1 rounded ${
                                    isHighlighted ? 'bg-blue-600/30 text-white font-bold' : 'hover:bg-slate-900/60'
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
    { id: 1, title: 'Meet the Queen & Danger Zones', subtitle: 'Rows, Columns & Diagonals', icon: Crown, badge: '1 of 3' },
    { id: 2, title: 'Live 8-Queens Backtracking', subtitle: 'Choose → Explore → Undo!', icon: RotateCcw, badge: '2 of 3' },
    { id: 3, title: 'Decision Tree & Pruning', subtitle: 'Why Smart Undo Crushes Brute Force', icon: GitBranch, badge: '3 of 3' }
];

function findConflict(queens, r, c) {
    return queens.find(q => q.r === r || q.c === c || Math.abs(q.r - r) === Math.abs(q.c - c)) || null;
}

function generateNQueensTrace(N, maxSolutions = 92) {
    const steps = [];
    const queens = [];
    const solutions = [];
    let backtracks = 0;

    function solve(row) {
        if (solutions.length >= maxSolutions || steps.length > 6000) return;
        if (row === N) {
            const sol = queens.map(q => ({ ...q }));
            solutions.push(sol);
            steps.push({
                row,
                queens: sol,
                testing: null,
                conflict: null,
                action: 'solution',
                tag: 'BASE',
                backtracks,
                solIdx: solutions.length - 1,
                note: `Solution #${solutions.length} Found! All ${N} Queens sit peacefully with zero attacks.`
            });
            return;
        }

        for (let col = 0; col < N; col++) {
            if (solutions.length >= maxSolutions || steps.length > 6000) return;
            const conflict = findConflict(queens, row, col);
            if (conflict) {
                steps.push({
                    row,
                    queens: queens.map(q => ({ ...q })),
                    testing: { r: row, c: col },
                    conflict,
                    action: 'test',
                    tag: 'CHECK',
                    backtracks,
                    solIdx: null,
                    note: `Blocked at (${row}, ${col})! Queen at (${conflict.r}, ${conflict.c}) attacks it.`
                });
            } else {
                queens.push({ r: row, c: col });
                steps.push({
                    row,
                    queens: queens.map(q => ({ ...q })),
                    testing: { r: row, c: col },
                    conflict: null,
                    action: 'choose',
                    tag: 'CHOOSE',
                    backtracks,
                    solIdx: null,
                    note: `Safe! Placed Queen at (${row}, ${col}). Exploring Row ${row + 1}...`
                });
                solve(row + 1);
                queens.pop();
                backtracks += 1;
                steps.push({
                    row,
                    queens: queens.map(q => ({ ...q })),
                    testing: { r: row, c: col },
                    conflict: null,
                    action: 'backtrack',
                    tag: 'BACKTRACK',
                    backtracks,
                    solIdx: null,
                    note: `UNDO / BACKTRACK! Lifted Queen from (${row}, ${col}) to try the next column.`
                });
            }
        }
    }

    solve(0);
    return { steps, solutions };
}

const QUIZ_QUESTIONS = [
    {
        id: 'q1',
        question: 'How can you tell in O(1) math if two Queens at (r1, c1) and (r2, c2) share the same diagonal?',
        options: [
            'r1 + c1 == r2 + c2 OR r1 - c1 == r2 - c2',
            'r1 * c1 == r2 * c2',
            'r1 == c2 only',
            'You must loop over every square'
        ],
        correctIndex: 0,
        explanation: 'Every cell on a top-left-to-bottom-right diagonal shares (row - col), and every cell on the opposite diagonal shares (row + col)!'
    },
    {
        id: 'q2',
        question: 'In Backtracking, what does "Unchoose" (board[row][col] = ".") do when a row hits a dead end?',
        options: [
            'Restarts the entire program from Row 0',
            'Removes the most recent Queen so we can try the next safe column in that row',
            'Deletes the chessboard',
            'Places two Queens in one row'
        ],
        correctIndex: 1,
        explanation: 'Unchoosing cleanly undoes the last placement and steps backward to try the next alternative.'
    },
    {
        id: 'q3',
        question: 'Why does Backtracking need only ~15,720 calls on 8-Queens instead of 4.4 billion Brute Force checks?',
        options: [
            'It uses a faster CPU',
            'Pruning chops off entire dead-end subtrees the moment a Queen conflicts',
            'It skips Row 4',
            'It only checks corners'
        ],
        correctIndex: 1,
        explanation: 'Pruning stops exploring a branch as soon as a conflict appears, avoiding millions of wasted combinations underneath.'
    }
];

export default function NQueensBacktrackingVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [showAllSections, setShowAllSections] = useState(false);
    const [codeLang, setCodeLang] = useState('cpp');

    // ── SECTION 1: SAFE-SQUARE SANDBOX ───────────────────────────────────
    const [sandboxN, setSandboxN] = useState(4);
    const [sandboxQueens, setSandboxQueens] = useState([{ r: 0, c: 1 }]);

    const toggleSandboxQueen = (r, c) => {
        const exists = sandboxQueens.some(q => q.r === r && q.c === c);
        if (exists) {
            setSandboxQueens(prev => prev.filter(q => !(q.r === r && q.c === c)));
        } else {
            setSandboxQueens(prev => [...prev, { r, c }]);
        }
    };

    const loadValidSandbox = () => {
        if (sandboxN === 4) {
            setSandboxQueens([{ r: 0, c: 1 }, { r: 1, c: 3 }, { r: 2, c: 0 }, { r: 3, c: 2 }]);
        } else {
            setSandboxQueens([
                { r: 0, c: 0 }, { r: 1, c: 4 }, { r: 2, c: 7 }, { r: 3, c: 5 },
                { r: 4, c: 2 }, { r: 5, c: 6 }, { r: 6, c: 1 }, { r: 7, c: 3 }
            ]);
        }
        onLog?.(`Loaded valid ${sandboxN}x${sandboxN} N-Queens solution.`);
    };

    // ── SECTION 2: LIVE BACKTRACKING SOLVER ──────────────────────────────
    const [solverN, setSolverN] = useState(4);
    const [stepIdx, setStepIdx] = useState(0);
    const [autoPlay, setAutoPlay] = useState(false);
    const [speed, setSpeed] = useState(1);

    const { steps: solverSteps, solutions: solverSolutions } = useMemo(
        () => generateNQueensTrace(solverN, solverN === 4 ? 2 : 92),
        [solverN]
    );

    const curStep = solverSteps[Math.min(stepIdx, Math.max(0, solverSteps.length - 1))] || {
        row: 0, queens: [], testing: null, conflict: null, action: 'test', tag: 'CHECK', backtracks: 0, note: ''
    };

    useEffect(() => {
        if (!autoPlay) return;
        const ms = speed === 5 ? 70 : speed === 2 ? 220 : 480;
        const t = setInterval(() => {
            setStepIdx(prev => {
                if (prev >= solverSteps.length - 1) {
                    setAutoPlay(false);
                    return prev;
                }
                return prev + 1;
            });
        }, ms);
        return () => clearInterval(t);
    }, [autoPlay, speed, solverSteps.length]);

    const jumpToNextSolution = () => {
        setAutoPlay(false);
        const foundIdx = solverSteps.findIndex((s, i) => i > stepIdx && s.action === 'solution');
        if (foundIdx !== -1) {
            setStepIdx(foundIdx);
        } else {
            const firstIdx = solverSteps.findIndex(s => s.action === 'solution');
            if (firstIdx !== -1) setStepIdx(firstIdx);
        }
    };

    const solutionsFoundSoFar = useMemo(() => {
        const list = [];
        for (let i = 0; i <= Math.min(stepIdx, solverSteps.length - 1); i++) {
            if (solverSteps[i].action === 'solution') list.push({ stepIndex: i, solNum: list.length + 1 });
        }
        return list;
    }, [stepIdx, solverSteps]);

    // ── SECTION 3: PRUNING TREE DEMO ─────────────────────────────────────
    const [prunedHighlight, setPrunedHighlight] = useState(true);

    // ── CODE SNIPPETS ────────────────────────────────────────────────────
    const section1Snippets = {
        cpp: `bool isSafe(int row, int col, vector<pair<int,int>>& queens) {\n    for (auto [qr, qc] : queens) {\n        if (qr == row || qc == col) return false;              // Same Row or Col\n        if (abs(qr - row) == abs(qc - col)) return false;      // Same Diagonal!\n    }\n    return true;\n}`,
        python: `def is_safe(row, col, queens):\n    for qr, qc in queens:\n        if qr == row or qc == col: return False        # Same Row or Col\n        if abs(qr - row) == abs(qc - col): return False # Same Diagonal!\n    return True`,
        js: `function isSafe(row, col, queens) {\n    for (const [qr, qc] of queens) {\n        if (qr === row || qc === col) return false;          // Same Row or Col\n        if (Math.abs(qr - row) === Math.abs(qc - col)) return false; // Diagonal!\n    }\n    return true;\n}`
    };

    const section23Snippets = {
        cpp: `void solve(int row, int N) {\n    if (row == N) { saveSolution(); return; }      // [BASE] All N Queens placed!\n    for (int col = 0; col < N; col++) {\n        if (isSafe(row, col)) {                    // [CHECK] No laser conflict?\n            board[row][col] = 'Q';                 // [CHOOSE] Place Queen\n            solve(row + 1, N);                     // [EXPLORE] Go to next row\n            board[row][col] = '.';                 // [BACKTRACK] Undo & try next col!\n        }\n    }\n}`,
        python: `def solve(row, N):\n    if row == N: save_solution(); return           # [BASE] All N Queens placed!\n    for col in range(N):\n        if is_safe(row, col):                      # [CHECK] No laser conflict?\n            board[row][col] = 'Q'                  # [CHOOSE] Place Queen\n            solve(row + 1, N)                      # [EXPLORE] Go to next row\n            board[row][col] = '.'                  # [BACKTRACK] Undo & try next col!`,
        js: `function solve(row, N) {\n    if (row === N) { saveSolution(); return; }     // [BASE] All N Queens placed!\n    for (let col = 0; col < N; col++) {\n        if (isSafe(row, col)) {                    // [CHECK] No laser conflict?\n            board[row][col] = 'Q';                 // [CHOOSE] Place Queen\n            solve(row + 1, N);                     // [EXPLORE] Go to next row\n            board[row][col] = '.';                 // [BACKTRACK] Undo & try next col!\n        }\n    }\n}`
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
                            Module 4.3 Interactive Visualizations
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
                SECTION 1: MEET THE QUEEN & DANGER ZONES
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(1) && (
                <section className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 1 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Meet the Queen &amp; Danger Zones: Interactive Safe-Square Sandbox</h3>
                        </div>
                        <JargonTip term="Diagonal Formula (row - col & row + col)" meaning="Cells on the same \ diagonal share (row - col); cells on the same / diagonal share (row + col)." />
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex rounded-xl bg-white border border-slate-200 p-1">
                            {[4, 8].map(n => (
                                <button key={n} type="button" onClick={() => { setSandboxN(n); setSandboxQueens([{ r: 0, c: 1 }]); }} className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                                    sandboxN === n ? 'bg-slate-900 text-white' : 'text-slate-600'
                                }`}>
                                    {n}×{n} Board
                                </button>
                            ))}
                        </div>

                        <div className="flex gap-2">
                            <button type="button" onClick={loadValidSandbox} className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer">
                                Load Valid Solution
                            </button>
                            <button type="button" onClick={() => setSandboxQueens([])} className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer">
                                <RotateCcw size={13} />
                                <span>Reset Board</span>
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                        <div className="lg:col-span-7 flex justify-center">
                            <div
                                style={{ gridTemplateColumns: `repeat(${sandboxN}, minmax(0, 1fr))` }}
                                className="grid gap-1 p-2.5 rounded-2xl bg-slate-900 border-2 border-slate-800"
                            >
                                {Array.from({ length: sandboxN }).map((_, r) =>
                                    Array.from({ length: sandboxN }).map((__, c) => {
                                        const hasQueen = sandboxQueens.some(q => q.r === r && q.c === c);
                                        const attacked = !hasQueen && findConflict(sandboxQueens, r, c) !== null;
                                        const darkSq = (r + c) % 2 === 1;
                                        return (
                                            <button
                                                key={`${r}-${c}`}
                                                type="button"
                                                onClick={() => toggleSandboxQueen(r, c)}
                                                className={`${sandboxN === 8 ? 'w-9 h-9 sm:w-10 sm:h-10' : 'w-14 h-14'} rounded-lg flex flex-col items-center justify-center transition-all cursor-pointer border ${
                                                    hasQueen
                                                        ? 'bg-emerald-500 text-white border-emerald-300 shadow-md scale-105'
                                                        : attacked
                                                        ? 'bg-rose-500/25 border-rose-500/50 text-rose-200'
                                                        : darkSq
                                                        ? 'bg-slate-800 border-slate-700 text-emerald-300 hover:bg-slate-700'
                                                        : 'bg-slate-700/70 border-slate-600 text-emerald-300 hover:bg-slate-600'
                                                }`}
                                            >
                                                {hasQueen ? (
                                                    <Crown size={sandboxN === 8 ? 16 : 22} />
                                                ) : (
                                                    <span className="text-[8px] font-mono font-bold">
                                                        {attacked ? 'ATK' : 'SAFE'}
                                                    </span>
                                                )}
                                            </button>
                                        );
                                    })
                                )}
                            </div>
                        </div>

                        <div className="lg:col-span-5 space-y-3">
                            <div className="p-4 rounded-2xl bg-blue-50/70 border border-blue-200 text-xs text-blue-950 space-y-2">
                                <div className="font-extrabold text-sm">The 3 Queen Guard-Laser Rules:</div>
                                <p>1. <strong>One Queen per Row</strong> (horizontal laser)</p>
                                <p>2. <strong>One Queen per Column</strong> (vertical laser)</p>
                                <p>3. <strong>Zero Shared Diagonals</strong> (<code>row - col</code> &amp; <code>row + col</code>)</p>
                                <p className="text-[11px] text-blue-800 pt-1">Click any square on the board to place or remove a Queen!</p>
                            </div>
                        </div>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: isSafe(row, col)"
                        badge="Laser Check"
                        snippets={section1Snippets}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(2)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Live 8-Queens Solver</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 2: LIVE 8-QUEENS BACKTRACKING SOLVER
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(2) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 2 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Live Backtracking Solver: Choose → Explore → Undo!</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="Backtracking" meaning="Try a choice; if it hits a dead end, undo it and try the next option." />
                            <JargonTip term="Dead End" meaning="A row where every single column is attacked by an earlier Queen." />
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-2">
                                <div className="inline-flex rounded-xl bg-white border border-slate-200 p-1">
                                    {[
                                        { n: 4, label: '4×4 Quick Demo' },
                                        { n: 8, label: '8×8 Full Classic' }
                                    ].map(m => (
                                        <button key={m.n} type="button" onClick={() => { setAutoPlay(false); setSolverN(m.n); setStepIdx(0); }} className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                                            solverN === m.n ? 'bg-slate-900 text-white' : 'text-slate-600'
                                        }`}>
                                            {m.label}
                                        </button>
                                    ))}
                                </div>

                                <div className="inline-flex rounded-lg bg-white border border-slate-200 p-0.5">
                                    {[1, 2, 5].map(sp => (
                                        <button key={sp} type="button" onClick={() => setSpeed(sp)} className={`px-2 py-0.5 rounded text-[10px] font-bold cursor-pointer ${speed === sp ? 'bg-blue-600 text-white' : 'text-slate-600'}`}>
                                            {sp}x
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                                <button type="button" onClick={() => { setAutoPlay(false); setStepIdx(s => Math.max(0, s - 1)); }} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 cursor-pointer">
                                    <SkipBack size={13} />
                                </button>
                                <button type="button" onClick={() => { setAutoPlay(false); setStepIdx(s => Math.min(solverSteps.length - 1, s + 1)); }} className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                                    <SkipForward size={13} />
                                    <span>Step</span>
                                </button>
                                <button type="button" onClick={() => setAutoPlay(v => !v)} className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white cursor-pointer">
                                    {autoPlay ? <Pause size={13} /> : <Play size={13} />}
                                    <span>{autoPlay ? 'Pause' : 'Auto-Play'}</span>
                                </button>
                                <button type="button" onClick={jumpToNextSolution} className="flex items-center gap-1 px-3 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer">
                                    <FastForward size={13} />
                                    <span>Next Solution</span>
                                </button>
                                <button type="button" onClick={() => { setAutoPlay(false); setStepIdx(0); }} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 cursor-pointer">
                                    <RotateCcw size={14} />
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2 text-xs font-mono font-bold">
                            <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200">Row: {curStep.row}</span>
                            <span className="px-2.5 py-1 rounded-lg bg-white border border-slate-200">Queens: {curStep.queens.length} / {solverN}</span>
                            <span className="px-2.5 py-1 rounded-lg bg-rose-50 border border-rose-200 text-rose-800">Backtracks: {curStep.backtracks}</span>
                            <span className="px-2.5 py-1 rounded-lg bg-emerald-50 border border-emerald-200 text-emerald-800">
                                Solutions Found: {solutionsFoundSoFar.length} / {solverSolutions.length}
                            </span>
                        </div>
                    </div>

                    {/* Board + Solution Gallery */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                        <div className="lg:col-span-7 flex justify-center">
                            <div
                                style={{ gridTemplateColumns: `repeat(${solverN}, minmax(0, 1fr))` }}
                                className="grid gap-1 p-2.5 rounded-2xl bg-slate-900 border-2 border-slate-800"
                            >
                                {Array.from({ length: solverN }).map((_, r) =>
                                    Array.from({ length: solverN }).map((__, c) => {
                                        const isQueen = curStep.queens.some(q => q.r === r && q.c === c);
                                        const isTesting = curStep.testing?.r === r && curStep.testing?.c === c;
                                        const isConflictSource = curStep.conflict?.r === r && curStep.conflict?.c === c;
                                        const darkSq = (r + c) % 2 === 1;
                                        return (
                                            <div
                                                key={`${r}-${c}`}
                                                className={`${solverN === 8 ? 'w-8 h-8 sm:w-9 sm:h-9' : 'w-14 h-14'} rounded-lg flex items-center justify-center border transition-all ${
                                                    isQueen
                                                        ? curStep.action === 'solution'
                                                            ? 'bg-emerald-500 text-white border-emerald-300'
                                                            : isConflictSource
                                                            ? 'bg-rose-600 text-white border-rose-300 ring-2 ring-rose-300'
                                                            : 'bg-blue-600 text-white border-blue-400'
                                                        : isTesting
                                                        ? curStep.action === 'backtrack'
                                                            ? 'bg-rose-500/50 border-rose-400 text-white'
                                                            : 'bg-amber-400 border-amber-300 text-slate-950'
                                                        : darkSq
                                                        ? 'bg-slate-800 border-slate-700'
                                                        : 'bg-slate-700/70 border-slate-600'
                                                }`}
                                            >
                                                {isQueen && <Crown size={solverN === 8 ? 15 : 22} />}
                                                {!isQueen && isTesting && (
                                                    <span className="text-[9px] font-mono font-extrabold">
                                                        {curStep.action === 'backtrack' ? 'UNDO' : '?'}
                                                    </span>
                                                )}
                                            </div>
                                        );
                                    })
                                )}
                            </div>
                        </div>

                        <div className="lg:col-span-5 space-y-3">
                            <div className={`p-3.5 rounded-2xl border text-xs font-semibold flex items-start gap-2 ${
                                curStep.action === 'backtrack'
                                    ? 'bg-rose-50 border-rose-300 text-rose-900'
                                    : curStep.action === 'solution'
                                    ? 'bg-emerald-50 border-emerald-300 text-emerald-950'
                                    : 'bg-blue-50/70 border-blue-200 text-blue-950'
                            }`}>
                                {curStep.action === 'backtrack' ? <AlertTriangle size={15} className="shrink-0 mt-0.5 text-rose-600" /> : <Sparkles size={15} className="shrink-0 mt-0.5 text-blue-600" />}
                                <span>{curStep.note}</span>
                            </div>

                            {solutionsFoundSoFar.length > 0 && (
                                <div className="p-3.5 rounded-2xl border border-slate-200 bg-slate-50 space-y-2">
                                    <div className="text-xs font-extrabold text-slate-800">Found Solutions Gallery:</div>
                                    <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto">
                                        {solutionsFoundSoFar.map(s => (
                                            <button
                                                key={s.solNum}
                                                type="button"
                                                onClick={() => { setAutoPlay(false); setStepIdx(s.stepIndex); }}
                                                className={`px-2 py-1 rounded-lg font-mono text-[11px] font-bold border cursor-pointer ${
                                                    stepIdx === s.stepIndex ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-white text-slate-700 border-slate-200 hover:bg-emerald-50'
                                                }`}
                                            >
                                                #{s.solNum}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Backtracking Solver"
                        badge={curStep.tag}
                        snippets={section23Snippets}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                        activeTag={curStep.tag}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(3)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Decision Tree &amp; Pruning</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 3: DECISION TREE & BRUTE FORCE VS PRUNING
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(3) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 3 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Decision Tree &amp; Pruning: Why Backtracking Crushes Brute Force</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="State-Space Tree" meaning="A branching map of every possible move you could try from Row 0 down to Row N." />
                            <JargonTip term="Pruning" meaning="Chopping off an entire branch the instant it breaks a rule, saving millions of guesses." />
                        </div>
                    </div>

                    {/* Efficiency Meter */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        <div className="p-4 rounded-2xl border border-rose-200 bg-rose-50/50 space-y-1">
                            <div className="text-[10px] font-mono font-bold uppercase text-rose-700">Blind Brute Force</div>
                            <div className="text-lg font-mono font-extrabold text-rose-900">4,426,165,368</div>
                            <div className="text-[11px] text-rose-800">Ways to drop 8 Queens on 64 squares</div>
                        </div>
                        <div className="p-4 rounded-2xl border border-amber-200 bg-amber-50/50 space-y-1">
                            <div className="text-[10px] font-mono font-bold uppercase text-amber-700">One-Per-Row Guess (8⁸)</div>
                            <div className="text-lg font-mono font-extrabold text-amber-900">16,777,216</div>
                            <div className="text-[11px] text-amber-800">Still checks millions of bad boards</div>
                        </div>
                        <div className="p-4 rounded-2xl border border-emerald-300 bg-emerald-50/60 space-y-1">
                            <div className="text-[10px] font-mono font-bold uppercase text-emerald-700">Smart Backtracking</div>
                            <div className="text-lg font-mono font-extrabold text-emerald-900">15,720 Calls</div>
                            <div className="text-[11px] text-emerald-800">99.9% of dead-end branches pruned!</div>
                        </div>
                    </div>

                    {/* Mini 4-Queens Pruning Tree */}
                    <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/60 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-extrabold text-slate-900">4-Queens Pruning Tree (Row 0 → Row 1)</span>
                            <button
                                type="button"
                                onClick={() => setPrunedHighlight(v => !v)}
                                className="flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-bold bg-slate-900 text-white cursor-pointer"
                            >
                                <Scissors size={12} />
                                <span>{prunedHighlight ? 'Pruning Active (Scissors ON)' : 'Show Without Pruning'}</span>
                            </button>
                        </div>

                        <div className="flex flex-col items-center gap-3 text-xs font-mono">
                            <div className="px-4 py-1.5 rounded-xl bg-slate-900 text-white font-bold">Row 0: Place Q at (0, 0)</div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 w-full">
                                {[
                                    { col: 0, ok: false, why: 'Same Col!' },
                                    { col: 1, ok: false, why: 'Diagonal!' },
                                    { col: 2, ok: true, why: 'Safe → Explore Row 2' },
                                    { col: 3, ok: true, why: 'Safe → Explore Row 2' }
                                ].map(b => (
                                    <div key={b.col} className={`p-3 rounded-xl border-2 text-center ${
                                        b.ok
                                            ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                                            : prunedHighlight
                                            ? 'bg-rose-50 border-rose-300 text-rose-900'
                                            : 'bg-white border-slate-200 text-slate-600'
                                    }`}>
                                        <div className="font-extrabold">Row 1: (1, {b.col})</div>
                                        <div className="text-[10px] mt-1 font-bold">
                                            {b.ok ? b.why : prunedHighlight ? `✂ PRUNED (${b.why})` : 'Explored blindly...'}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Referencing Code & Concept Lookup Table */}
                    <div className="p-4 rounded-2xl border border-slate-200 bg-white overflow-x-auto">
                        <div className="text-xs font-extrabold text-slate-900 mb-2">Referencing Code &amp; Concept Lookup Table</div>
                        <table className="w-full text-left text-xs">
                            <thead>
                                <tr className="border-b border-slate-200 text-slate-500">
                                    <th className="py-1.5 pr-3">Visual Step</th>
                                    <th className="py-1.5 pr-3">Code Construct</th>
                                    <th className="py-1.5">Plain-English Meaning</th>
                                </tr>
                            </thead>
                            <tbody className="font-mono text-[11px]">
                                <tr className="border-b border-slate-100"><td className="py-1.5 pr-3 font-sans font-bold">Laser Check</td><td className="py-1.5 pr-3 text-blue-700">isSafe(row, col)</td><td className="py-1.5 font-sans">Checks Row, Col &amp; Diagonals</td></tr>
                                <tr className="border-b border-slate-100"><td className="py-1.5 pr-3 font-sans font-bold text-emerald-700">Choose</td><td className="py-1.5 pr-3 text-blue-700">board[row][col] = &apos;Q&apos;</td><td className="py-1.5 font-sans">Drops Queen onto a safe square</td></tr>
                                <tr className="border-b border-slate-100"><td className="py-1.5 pr-3 font-sans font-bold text-blue-700">Explore</td><td className="py-1.5 pr-3 text-blue-700">solve(row + 1)</td><td className="py-1.5 font-sans">Moves down to the next row</td></tr>
                                <tr className="border-b border-slate-100"><td className="py-1.5 pr-3 font-sans font-bold text-rose-700">Unchoose / Backtrack</td><td className="py-1.5 pr-3 text-blue-700">board[row][col] = &apos;.&apos;</td><td className="py-1.5 font-sans">Lifts Queen off after a dead end</td></tr>
                                <tr><td className="py-1.5 pr-3 font-sans font-bold text-emerald-700">Base Case</td><td className="py-1.5 pr-3 text-blue-700">if (row == N)</td><td className="py-1.5 font-sans">All N Queens placed — save solution!</td></tr>
                            </tbody>
                        </table>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Full Backtracking Template"
                        badge="Choose → Explore → Undo"
                        snippets={section23Snippets}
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
