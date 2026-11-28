import React, { useState, useEffect, useMemo } from 'react';
import {
    AlertTriangle,
    ArrowLeft,
    Calculator,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Cpu,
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
    { id: 1, title: 'Postfix Evaluation', subtitle: 'Left-to-Right Number Stack', icon: Calculator, badge: '1 of 3' },
    { id: 2, title: 'Prefix Evaluation', subtitle: 'Right-to-Left Scan & Operand Order', icon: ArrowLeft, badge: '2 of 3' },
    { id: 3, title: 'Direct Infix Evaluation', subtitle: 'The Two-Stack Calculator', icon: Cpu, badge: '3 of 3' }
];

function applyOp(a, b, op) {
    if (op === '+') return a + b;
    if (op === '-') return a - b;
    if (op === '*') return a * b;
    if (op === '/') return b === 0 ? 0 : Math.trunc(a / b);
    return 0;
}

function buildPostfixTrace(expr) {
    const tokens = expr.trim().split(/\s+/).filter(Boolean);
    const stack = [];
    const steps = [];

    tokens.forEach((tok, idx) => {
        if (!Number.isNaN(Number(tok))) {
            const num = Number(tok);
            stack.push(num);
            steps.push({
                idx,
                tok,
                kind: 'num',
                action: `Push ${num}`,
                stack: [...stack],
                a: null,
                b: null,
                result: null,
                wrongResult: null,
                note: `Saw number ${num} — save it on the tray for later!`
            });
        } else if ('+-*/'.includes(tok) && stack.length >= 2) {
            const b = stack.pop(); // 1st popped = Right
            const a = stack.pop(); // 2nd popped = Left
            const res = applyOp(a, b, tok);
            const wrong = applyOp(b, a, tok);
            stack.push(res);
            steps.push({
                idx,
                tok,
                kind: 'op',
                action: `Pop ${b}, ${a} -> ${a} ${tok} ${b}`,
                stack: [...stack],
                a,
                b,
                result: res,
                wrongResult: wrong,
                note: `1st pop = B (${b}), 2nd pop = A (${a}). Compute A ${tok} B = ${res} and push ${res} back!`
            });
        }
    });
    return { tokens, steps };
}

function buildPrefixTrace(expr) {
    const tokens = expr.trim().split(/\s+/).filter(Boolean);
    const stack = [];
    const steps = [];

    for (let idx = tokens.length - 1; idx >= 0; idx--) {
        const tok = tokens[idx];
        if (!Number.isNaN(Number(tok))) {
            const num = Number(tok);
            stack.push(num);
            steps.push({
                idx,
                tok,
                kind: 'num',
                stack: [...stack],
                a: null,
                b: null,
                result: null,
                note: `Scanning right-to-left: saw ${num} -> Push onto stack.`
            });
        } else if ('+-*/'.includes(tok) && stack.length >= 2) {
            const a = stack.pop(); // 1st popped = Left in Prefix!
            const b = stack.pop(); // 2nd popped = Right in Prefix!
            const res = applyOp(a, b, tok);
            stack.push(res);
            steps.push({
                idx,
                tok,
                kind: 'op',
                stack: [...stack],
                a,
                b,
                result: res,
                note: `Prefix pop order: 1st pop = A (${a}), 2nd pop = B (${b}). Compute ${a} ${tok} ${b} = ${res}!`
            });
        }
    }
    return { tokens, steps };
}

const INFIX_PREC = { '+': 1, '-': 1, '*': 2, '/': 2 };

function buildTwoStackInfixTrace(expr) {
    const tokens = expr.trim().split(/\s+/).filter(Boolean);
    const valStack = [];
    const opStack = [];
    const steps = [];

    const solveTop = (reasonPrefix) => {
        const op = opStack.pop();
        const b = valStack.pop();
        const a = valStack.pop();
        const res = applyOp(a, b, op);
        valStack.push(res);
        steps.push({
            idx: -1,
            tok: op,
            valStack: [...valStack],
            opStack: [...opStack],
            miniSolve: `${a} ${op} ${b} = ${res}`,
            note: `${reasonPrefix}: Mini-Solve ${a} ${op} ${b} = ${res} -> Push ${res} to Values Stack.`
        });
    };

    tokens.forEach((tok, idx) => {
        if (!Number.isNaN(Number(tok))) {
            valStack.push(Number(tok));
            steps.push({
                idx,
                tok,
                valStack: [...valStack],
                opStack: [...opStack],
                miniSolve: null,
                note: `Saw number ${tok} -> Push onto Values Stack.`
            });
        } else if (tok === '(') {
            opStack.push(tok);
            steps.push({
                idx,
                tok,
                valStack: [...valStack],
                opStack: [...opStack],
                miniSolve: null,
                note: `Saw '(' -> Push onto Operators Stack as a boundary.`
            });
        } else if (tok === ')') {
            while (opStack.length && opStack[opStack.length - 1] !== '(') {
                solveTop(`Found ')'`);
            }
            if (opStack.length && opStack[opStack.length - 1] === '(') opStack.pop();
            steps.push({
                idx,
                tok,
                valStack: [...valStack],
                opStack: [...opStack],
                miniSolve: null,
                note: `Removed matching '(' from Operators Stack.`
            });
        } else if (INFIX_PREC[tok]) {
            while (
                opStack.length &&
                opStack[opStack.length - 1] !== '(' &&
                INFIX_PREC[opStack[opStack.length - 1]] >= INFIX_PREC[tok] &&
                valStack.length >= 2
            ) {
                solveTop(`Top '${opStack[opStack.length - 1]}' >= '${tok}'`);
            }
            opStack.push(tok);
            steps.push({
                idx,
                tok,
                valStack: [...valStack],
                opStack: [...opStack],
                miniSolve: null,
                note: `Push operator '${tok}' onto Operators Stack.`
            });
        }
    });

    while (opStack.length && valStack.length >= 2) {
        solveTop('End of expression');
    }

    return { tokens, steps };
}

const QUIZ_QUESTIONS = [
    {
        id: 'q1',
        question: 'In Postfix "10 4 -", after pushing 10 then 4, what is the FIRST value popped when "-" arrives?',
        options: ['10 (Left)', '4 (Right)', 'Both at once', '6'],
        correctIndex: 1,
        explanation: '4 was pushed last, so 4 (the Right operand B) pops first, and 10 (the Left operand A) pops second: 10 - 4 = 6.'
    },
    {
        id: 'q2',
        question: 'In which direction do we scan a Prefix expression like "- * + 4 3 2 5" to evaluate it with a stack?',
        options: ['Left to Right', 'Right to Left', 'Middle outward', 'Randomly'],
        correctIndex: 1,
        explanation: 'Prefix puts operators before numbers, so scanning Right to Left lets us collect the numbers onto the stack before seeing their operator!'
    },
    {
        id: 'q3',
        question: 'In the Two-Stack Infix Evaluator, what happens as soon as a closing bracket ")" is read?',
        options: [
            'Everything is cleared',
            'We pop and solve operators until we reach the matching "("',
            'We push ")" onto the Values Stack',
            'We restart from index 0'
        ],
        correctIndex: 1,
        explanation: 'Closing ")" triggers mini-solves for everything inside the parentheses until "(" is popped off the Operators Stack.'
    }
];

export default function ExpressionEvaluationVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [showAllSections, setShowAllSections] = useState(false);
    const [codeLang, setCodeLang] = useState('cpp');

    // ── SECTION 1: POSTFIX EVALUATION ────────────────────────────────────
    const [postfixExpr, setPostfixExpr] = useState('10 4 - 2 /');
    const [postStepIdx, setPostStepIdx] = useState(0);
    const [autoPost, setAutoPost] = useState(false);
    const [showMistake, setShowMistake] = useState(false);

    const { tokens: postTokens, steps: postSteps } = useMemo(
        () => buildPostfixTrace(postfixExpr),
        [postfixExpr]
    );
    const curPostStep = postSteps[Math.min(postStepIdx, Math.max(0, postSteps.length - 1))] || {
        idx: -1, tok: '', kind: 'num', stack: [], note: 'Enter space-separated Postfix tokens.'
    };

    useEffect(() => {
        if (!autoPost) return;
        const t = setInterval(() => {
            setPostStepIdx(prev => {
                if (prev >= postSteps.length - 1) {
                    setAutoPost(false);
                    return prev;
                }
                return prev + 1;
            });
        }, 950);
        return () => clearInterval(t);
    }, [autoPost, postSteps.length]);

    // ── SECTION 2: PREFIX EVALUATION ─────────────────────────────────────
    const [prefixExpr, setPrefixExpr] = useState('- * + 4 3 2 5');
    const [preStepIdx, setPreStepIdx] = useState(0);
    const [autoPre, setAutoPre] = useState(false);

    const { tokens: preTokens, steps: preSteps } = useMemo(
        () => buildPrefixTrace(prefixExpr),
        [prefixExpr]
    );
    const curPreStep = preSteps[Math.min(preStepIdx, Math.max(0, preSteps.length - 1))] || {
        idx: -1, tok: '', stack: [], note: ''
    };

    useEffect(() => {
        if (!autoPre) return;
        const t = setInterval(() => {
            setPreStepIdx(prev => {
                if (prev >= preSteps.length - 1) {
                    setAutoPre(false);
                    return prev;
                }
                return prev + 1;
            });
        }, 950);
        return () => clearInterval(t);
    }, [autoPre, preSteps.length]);

    // ── SECTION 3: TWO-STACK INFIX EVALUATION ────────────────────────────
    const [infixExpr, setInfixExpr] = useState('( 3 + 5 ) * 2 - 4');
    const [infStepIdx, setInfStepIdx] = useState(0);
    const [autoInf, setAutoInf] = useState(false);

    const { tokens: infTokens, steps: infSteps } = useMemo(
        () => buildTwoStackInfixTrace(infixExpr),
        [infixExpr]
    );
    const curInfStep = infSteps[Math.min(infStepIdx, Math.max(0, infSteps.length - 1))] || {
        idx: -1, tok: '', valStack: [], opStack: [], miniSolve: null, note: ''
    };

    useEffect(() => {
        if (!autoInf) return;
        const t = setInterval(() => {
            setInfStepIdx(prev => {
                if (prev >= infSteps.length - 1) {
                    setAutoInf(false);
                    return prev;
                }
                return prev + 1;
            });
        }, 900);
        return () => clearInterval(t);
    }, [autoInf, infSteps.length]);

    // ── CODE SNIPPETS ────────────────────────────────────────────────────
    const section1Snippets = {
        cpp: `// Postfix Evaluation (Left -> Right)\nstack<int> st;\nfor (string tok : tokens) {\n    if (isdigit(tok[0])) st.push(stoi(tok));\n    else {\n        int B = st.top(); st.pop(); // 1st pop = Right!\n        int A = st.top(); st.pop(); // 2nd pop = Left!\n        st.push(apply(A, B, tok));  // Always A op B!\n    }\n}`,
        python: `# Postfix Evaluation (Left -> Right)\nst = []\nfor tok in "${postfixExpr}".split():\n    if tok.lstrip('-').isdigit(): st.append(int(tok))\n    else:\n        B = st.pop()  # 1st pop = Right!\n        A = st.pop()  # 2nd pop = Left!\n        st.append(apply(A, B, tok))`,
        js: `// Postfix Evaluation (Left -> Right)\nconst st = [];\nfor (const tok of "${postfixExpr}".split(" ")) {\n    if (!isNaN(tok)) st.push(Number(tok));\n    else {\n        const B = st.pop(); // 1st pop = Right!\n        const A = st.pop(); // 2nd pop = Left!\n        st.push(apply(A, B, tok));\n    }\n}`
    };

    const section2Snippets = {
        cpp: `// Prefix Evaluation (Right -> Left!)\nfor (int i = tokens.size() - 1; i >= 0; i--) {\n    if (isdigit(tokens[i][0])) st.push(stoi(tokens[i]));\n    else {\n        int A = st.top(); st.pop(); // 1st pop = Left!\n        int B = st.top(); st.pop(); // 2nd pop = Right!\n        st.push(apply(A, B, tokens[i]));\n    }\n}`,
        python: `# Prefix Evaluation (Right -> Left!)\nst = []\nfor tok in reversed("${prefixExpr}".split()):\n    if tok.isdigit(): st.append(int(tok))\n    else:\n        A = st.pop()  # 1st pop = Left!\n        B = st.pop()  # 2nd pop = Right!\n        st.append(apply(A, B, tok))`,
        js: `// Prefix Evaluation (Right -> Left!)\nconst tokens = "${prefixExpr}".split(" ");\nfor (let i = tokens.length - 1; i >= 0; i--) {\n    if (!isNaN(tokens[i])) st.push(Number(tokens[i]));\n    else { const A = st.pop(), B = st.pop(); st.push(apply(A, B, tokens[i])); }\n}`
    };

    const section3Snippets = {
        cpp: `// Two-Stack Infix Evaluator (Single Pass)\nstack<int> vals; stack<char> ops;\n// 1. Number -> vals.push()\n// 2. '('    -> ops.push()\n// 3. ')'    -> solve until '('\n// 4. Op     -> while (prec(ops.top()) >= prec(op)) solveTop(); ops.push(op);`,
        python: `# Two-Stack Infix Evaluator (Single Pass)\nvals, ops = [], []\n# 1. Number -> vals.append(num)\n# 2. '('    -> ops.append('(')\n# 3. ')'    -> solve until '('\n# 4. Op     -> while ops and prec(ops[-1]) >= prec(op): solve_top()`,
        js: `// Two-Stack Infix Evaluator (Single Pass)\nconst vals = [], ops = [];\n// 1. Number -> vals.push(num)\n// 2. '('    -> ops.push('(')\n// 3. ')'    -> solve until '('\n// 4. Op     -> while (ops.length && prec(ops.at(-1)) >= prec(op)) solveTop();`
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
                            Module 2.3 Interactive Visualizations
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
                SECTION 1: POSTFIX EVALUATION
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(1) && (
                <section className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 1 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Postfix Evaluation: Left-to-Right Number Stack</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="Operand Order" meaning="For A - B in Postfix, B pops first and A pops second, so you must compute A - B (2nd popped - 1st popped)." />
                            <JargonTip term="Single-Pass Evaluation" meaning="Scanning the expression once from start to finish without backtracking." />
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                                {['5 3 2 * +', '10 4 - 2 /', '6 2 + 3 * 4 -'].map(p => (
                                    <button
                                        key={p}
                                        type="button"
                                        onClick={() => { setAutoPost(false); setPostfixExpr(p); setPostStepIdx(0); }}
                                        className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold border cursor-pointer ${
                                            postfixExpr === p ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'
                                        }`}
                                    >
                                        {p}
                                    </button>
                                ))}
                            </div>

                            <button
                                type="button"
                                onClick={() => setShowMistake(v => !v)}
                                className={`flex items-center gap-1 px-3 py-1 rounded-xl text-xs font-bold border cursor-pointer ${
                                    showMistake ? 'bg-rose-600 text-white border-rose-700' : 'bg-white text-rose-700 border-rose-200 hover:bg-rose-50'
                                }`}
                            >
                                <AlertTriangle size={12} />
                                <span>{showMistake ? 'Hiding Common Mistake' : 'Show Common Mistake (B - A)'}</span>
                            </button>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <input
                                type="text"
                                value={postfixExpr}
                                onChange={e => { setAutoPost(false); setPostfixExpr(e.target.value); setPostStepIdx(0); }}
                                placeholder="e.g. 10 4 - 2 /"
                                className="w-56 px-3 py-1.5 rounded-xl border border-slate-300 bg-white font-mono text-xs font-bold"
                            />

                            <div className="flex items-center gap-2">
                                <button type="button" onClick={() => { setAutoPost(false); setPostStepIdx(s => Math.max(0, s - 1)); }} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer">
                                    <SkipBack size={13} />
                                </button>
                                <button type="button" onClick={() => { setAutoPost(false); setPostStepIdx(s => Math.min(postSteps.length - 1, s + 1)); }} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                                    <SkipForward size={13} />
                                    <span>Step Forward</span>
                                </button>
                                <button type="button" onClick={() => { setAutoPost(v => !v); onLog?.(`Postfix eval: ${postfixExpr}`); }} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer">
                                    {autoPost ? <Pause size={13} /> : <Play size={13} />}
                                    <span>{autoPost ? 'Pause' : 'Auto-Play'}</span>
                                </button>
                                <button type="button" onClick={() => { setAutoPost(false); setPostStepIdx(0); }} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer">
                                    <RotateCcw size={14} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {/* Number Tray + ALU + Trace Table */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                        <div className="lg:col-span-7 space-y-3 p-4 rounded-2xl border border-slate-200 bg-slate-50/50">
                            <div className="flex flex-wrap gap-1.5">
                                {postTokens.map((t, i) => (
                                    <div key={i} className={`px-3 py-1.5 rounded-xl border font-mono text-xs font-extrabold ${
                                        curPostStep.idx === i ? 'bg-blue-600 text-white border-blue-700 scale-105' : i < curPostStep.idx ? 'bg-slate-200 text-slate-500 border-slate-300' : 'bg-white text-slate-800 border-slate-200'
                                    }`}>
                                        {t}
                                    </div>
                                ))}
                            </div>

                            {curPostStep.kind === 'op' && (
                                <div className="p-3.5 rounded-2xl bg-amber-50 border-2 border-amber-300 space-y-1.5">
                                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                                        <span className="px-2 py-0.5 rounded bg-purple-600 text-white font-bold">2nd Pop A = {curPostStep.a}</span>
                                        <span className="font-extrabold text-slate-900">{curPostStep.tok}</span>
                                        <span className="px-2 py-0.5 rounded bg-blue-600 text-white font-bold">1st Pop B = {curPostStep.b}</span>
                                        <span className="font-extrabold text-emerald-700">= {curPostStep.result}</span>
                                    </div>
                                    {showMistake && (curPostStep.tok === '-' || curPostStep.tok === '/') && (
                                        <div className="text-[11px] font-bold text-rose-700">
                                            Common Mistake: Doing B {curPostStep.tok} A gives {curPostStep.b} {curPostStep.tok} {curPostStep.a} = {curPostStep.wrongResult} (WRONG!).
                                        </div>
                                    )}
                                </div>
                            )}

                            <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-1.5">
                                <div className="text-[11px] font-bold text-slate-600">Operand Stack:</div>
                                <div className="flex flex-wrap gap-2 min-h-[38px]">
                                    {curPostStep.stack.map((n, i) => {
                                        const isDone = postStepIdx >= postSteps.length - 1 && curPostStep.stack.length === 1;
                                        return (
                                            <div key={i} className={`px-3.5 py-1.5 rounded-xl font-mono text-sm font-extrabold ${
                                                isDone ? 'bg-emerald-500 text-white ring-4 ring-emerald-200' : 'bg-slate-900 text-white'
                                            }`}>
                                                {n} {isDone ? '✓ Final' : ''}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Trace Table */}
                        <div className="lg:col-span-5 p-3.5 rounded-2xl border border-slate-200 bg-white overflow-x-auto">
                            <div className="text-xs font-extrabold text-slate-800 mb-2">Step-by-Step Trace Table</div>
                            <table className="w-full text-left text-[11px] font-mono">
                                <thead>
                                    <tr className="border-b border-slate-200 text-slate-500">
                                        <th className="py-1 pr-2">Tok</th>
                                        <th className="py-1 pr-2">Action</th>
                                        <th className="py-1">Stack</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {postSteps.slice(0, postStepIdx + 1).map((s, i) => (
                                        <tr key={i} className={i === postStepIdx ? 'bg-blue-50 font-bold text-blue-950' : 'text-slate-600'}>
                                            <td className="py-1 pr-2">{s.tok}</td>
                                            <td className="py-1 pr-2">{s.action}</td>
                                            <td className="py-1">[{s.stack.join(', ')}]</td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
                        <Sparkles size={15} className="shrink-0 mt-0.5 text-blue-600" />
                        <span>{curPostStep.note}</span>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Postfix Evaluation"
                        badge="A op B"
                        snippets={section1Snippets}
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
                                <span>Next Visualization: Prefix Evaluation</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 2: PREFIX EVALUATION
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(2) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 2 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Prefix Evaluation: Scanning Backwards From Right to Left</h3>
                        </div>
                        <JargonTip term="Left-to-Right vs. Right-to-Left Scan" meaning="Postfix scans Left-to-Right; Prefix scans Right-to-Left so numbers are collected before operators." />
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                            {['- * + 4 3 2 5', '- 10 4', '/ 12 - 5 2'].map(p => (
                                <button
                                    key={p}
                                    type="button"
                                    onClick={() => { setAutoPre(false); setPrefixExpr(p); setPreStepIdx(0); }}
                                    className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold border cursor-pointer ${
                                        prefixExpr === p ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'
                                    }`}
                                >
                                    {p}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-2">
                            <button type="button" onClick={() => { setAutoPre(false); setPreStepIdx(s => Math.max(0, s - 1)); }} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer">
                                <SkipBack size={13} />
                            </button>
                            <button type="button" onClick={() => { setAutoPre(false); setPreStepIdx(s => Math.min(preSteps.length - 1, s + 1)); }} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                                <SkipForward size={13} />
                                <span>Step (← Right-to-Left)</span>
                            </button>
                            <button type="button" onClick={() => setAutoPre(v => !v)} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer">
                                {autoPre ? <Pause size={13} /> : <Play size={13} />}
                                <span>{autoPre ? 'Pause' : 'Auto-Play'}</span>
                            </button>
                            <button type="button" onClick={() => { setAutoPre(false); setPreStepIdx(0); }} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer">
                                <RotateCcw size={14} />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                        <div className="lg:col-span-7 p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <div className="text-[11px] font-bold text-slate-600 flex items-center gap-1.5">
                                <ArrowLeft size={13} className="text-purple-600" />
                                <span>Scanning Right → Left:</span>
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                                {preTokens.map((t, i) => (
                                    <div key={i} className={`px-3 py-1.5 rounded-xl border font-mono text-xs font-extrabold ${
                                        curPreStep.idx === i ? 'bg-purple-600 text-white border-purple-700 scale-110' : i > curPreStep.idx ? 'bg-slate-200 text-slate-500 border-slate-300' : 'bg-white text-slate-800 border-slate-200'
                                    }`}>
                                        {t}
                                    </div>
                                ))}
                            </div>

                            <div className="p-3 rounded-xl bg-white border border-slate-200 space-y-1.5">
                                <div className="text-[11px] font-bold text-slate-600">Prefix Operand Stack:</div>
                                <div className="flex flex-wrap gap-2 min-h-[38px]">
                                    {curPreStep.stack.map((n, i) => {
                                        const isDone = preStepIdx >= preSteps.length - 1 && curPreStep.stack.length === 1;
                                        return (
                                            <div key={i} className={`px-3.5 py-1.5 rounded-xl font-mono text-sm font-extrabold ${
                                                isDone ? 'bg-emerald-500 text-white ring-4 ring-emerald-200' : 'bg-slate-900 text-white'
                                            }`}>
                                                {n} {isDone ? '✓ Final' : ''}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>

                        {/* Cheat Card */}
                        <div className="lg:col-span-5 p-4 rounded-2xl border border-purple-200 bg-purple-50/50 space-y-2.5 text-xs">
                            <div className="font-extrabold text-purple-950">Postfix vs. Prefix Pop Order Cheat-Card</div>
                            <div className="p-2.5 rounded-xl bg-white border border-purple-100">
                                <strong className="text-blue-700 block">Postfix (Left → Right):</strong>
                                <span className="font-mono text-[11px]">B = pop(); A = pop(); → <strong>A op B</strong> (2nd_pop op 1st_pop)</span>
                            </div>
                            <div className="p-2.5 rounded-xl bg-white border border-purple-100">
                                <strong className="text-purple-700 block">Prefix (Right → Left):</strong>
                                <span className="font-mono text-[11px]">A = pop(); B = pop(); → <strong>A op B</strong> (1st_pop op 2nd_pop)</span>
                            </div>
                        </div>
                    </div>

                    <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
                        <Sparkles size={15} className="shrink-0 mt-0.5 text-blue-600" />
                        <span>{curPreStep.note}</span>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Prefix Evaluation"
                        badge="Right -> Left"
                        snippets={section2Snippets}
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
                                <span>Next Visualization: Two-Stack Infix Calculator</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 3: DIRECT INFIX EVALUATION (TWO-STACK CALCULATOR)
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(3) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 3 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Direct Infix Evaluation: The Two-Stack Calculator</h3>
                        </div>
                        <JargonTip term="Two-Stack Algorithm" meaning="Evaluates human Infix math directly using a Values Stack and an Operators Stack without converting first." />
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                            {['( 3 + 5 ) * 2 - 4', '10 + 2 * 6', '( 10 - 2 ) / 4'].map(p => (
                                <button
                                    key={p}
                                    type="button"
                                    onClick={() => { setAutoInf(false); setInfixExpr(p); setInfStepIdx(0); }}
                                    className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold border cursor-pointer ${
                                        infixExpr === p ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'
                                    }`}
                                >
                                    {p}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-2">
                            <button type="button" onClick={() => { setAutoInf(false); setInfStepIdx(s => Math.max(0, s - 1)); }} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer">
                                <SkipBack size={13} />
                            </button>
                            <button type="button" onClick={() => { setAutoInf(false); setInfStepIdx(s => Math.min(infSteps.length - 1, s + 1)); }} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                                <SkipForward size={13} />
                                <span>Step Forward</span>
                            </button>
                            <button type="button" onClick={() => setAutoInf(v => !v)} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer">
                                {autoInf ? <Pause size={13} /> : <Play size={13} />}
                                <span>{autoInf ? 'Pause' : 'Auto-Play'}</span>
                            </button>
                            <button type="button" onClick={() => { setAutoInf(false); setInfStepIdx(0); }} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer">
                                <RotateCcw size={14} />
                            </button>
                        </div>
                    </div>

                    <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-4">
                        <div className="flex flex-wrap gap-1.5">
                            {infTokens.map((t, i) => (
                                <div key={i} className={`px-3 py-1.5 rounded-xl border font-mono text-xs font-extrabold ${
                                    curInfStep.idx === i ? 'bg-blue-600 text-white border-blue-700 scale-105' : 'bg-white text-slate-800 border-slate-200'
                                }`}>
                                    {t}
                                </div>
                            ))}
                        </div>

                        {curInfStep.miniSolve && (
                            <div className="p-3 rounded-xl bg-amber-400 text-slate-950 font-mono text-xs font-extrabold text-center border border-amber-500">
                                Mini-Solve Triggered: {curInfStep.miniSolve}
                            </div>
                        )}

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                                <div className="text-xs font-extrabold text-slate-800">1. Values Stack (Numbers)</div>
                                <div className="flex flex-wrap gap-2 min-h-[42px]">
                                    {curInfStep.valStack.map((v, i) => {
                                        const isDone = infStepIdx >= infSteps.length - 1 && curInfStep.valStack.length === 1 && curInfStep.opStack.length === 0;
                                        return (
                                            <div key={i} className={`px-3.5 py-1.5 rounded-xl font-mono text-sm font-extrabold ${
                                                isDone ? 'bg-emerald-500 text-white ring-4 ring-emerald-200' : 'bg-slate-900 text-white'
                                            }`}>
                                                {v} {isDone ? '✓ Answer' : ''}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="p-4 rounded-2xl bg-white border border-slate-200 space-y-2">
                                <div className="text-xs font-extrabold text-slate-800">2. Operators Stack</div>
                                <div className="flex flex-wrap gap-2 min-h-[42px]">
                                    {curInfStep.opStack.length === 0 ? (
                                        <span className="text-xs font-mono text-slate-400">[ Empty ]</span>
                                    ) : curInfStep.opStack.map((op, i) => (
                                        <div key={i} className="px-3.5 py-1.5 rounded-xl bg-blue-600 text-white font-mono text-sm font-extrabold">
                                            {op}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
                        <Sparkles size={15} className="shrink-0 mt-0.5 text-blue-600" />
                        <span>{curInfStep.note}</span>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Two-Stack Infix Evaluator"
                        badge="Single Pass"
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
