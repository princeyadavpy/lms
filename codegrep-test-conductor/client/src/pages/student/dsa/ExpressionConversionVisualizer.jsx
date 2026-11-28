import React, { useState, useEffect, useMemo } from 'react';
import {
    ArrowRight,
    Calculator,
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
    { id: 1, title: 'Meet Prefix, Infix & Postfix', subtitle: 'Where Does the Operator Stand?', icon: Sparkles, badge: '1 of 3' },
    { id: 2, title: 'Infix to Postfix & Prefix', subtitle: 'The Operator Parking Lot Stack', icon: Layers, badge: '2 of 3' },
    { id: 3, title: 'Postfix & Prefix Evaluator', subtitle: 'Solve Math Without Brackets', icon: Calculator, badge: '3 of 3' }
];

const SANDWICH_PRESETS = [
    {
        id: 'simple',
        infix: 'A + B',
        prefix: '+ A B',
        postfix: 'A B +',
        note: 'With 2 numbers, the operator simply moves in front (Prefix), between (Infix), or behind (Postfix).'
    },
    {
        id: 'paren',
        infix: '(A + B) * C',
        prefix: '* + A B C',
        postfix: 'A B + C *',
        note: 'Infix needs parentheses so + happens before *. Prefix & Postfix encode that order automatically with zero brackets!'
    },
    {
        id: 'prec',
        infix: 'A + B * C',
        prefix: '+ A * B C',
        postfix: 'A B C * +',
        note: 'Because * has higher precedence than +, B and C are multiplied first in all three notations.'
    }
];

const PREC = { '^': 3, '*': 2, '/': 2, '+': 1, '-': 1 };

function buildConversionSteps(rawExpr, mode) {
    const cleanTokens = rawExpr.replace(/\s+/g, '').split('').filter(Boolean);
    const tokens = mode === 'prefix'
        ? [...cleanTokens].reverse().map(ch => (ch === '(' ? ')' : ch === ')' ? '(' : ch))
        : cleanTokens;

    const stack = [];
    const output = [];
    const steps = [];

    tokens.forEach((tok, idx) => {
        if (/[A-Za-z0-9]/.test(tok)) {
            output.push(tok);
            steps.push({
                idx,
                tok,
                stack: [...stack],
                output: [...output],
                reason: `Operand '${tok}' goes straight to output!`
            });
        } else if (tok === '(') {
            stack.push(tok);
            steps.push({
                idx,
                tok,
                stack: [...stack],
                output: [...output],
                reason: `Found '(' — push onto Operator Stack as a boundary.`
            });
        } else if (tok === ')') {
            while (stack.length && stack[stack.length - 1] !== '(') {
                output.push(stack.pop());
            }
            if (stack.length && stack[stack.length - 1] === '(') stack.pop();
            steps.push({
                idx,
                tok,
                stack: [...stack],
                output: [...output],
                reason: `Found ')' — pop operators to output until '(' is removed!`
            });
        } else if (PREC[tok]) {
            const poppedOps = [];
            while (
                stack.length &&
                stack[stack.length - 1] !== '(' &&
                (mode === 'postfix'
                    ? PREC[stack[stack.length - 1]] >= PREC[tok]
                    : PREC[stack[stack.length - 1]] > PREC[tok])
            ) {
                poppedOps.push(stack.pop());
            }
            output.push(...poppedOps);
            stack.push(tok);
            const reason = poppedOps.length > 0
                ? `'${tok}' is weaker/equal to '${poppedOps.join(', ')}', so '${poppedOps.join(', ')}' gets kicked out first!`
                : `'${tok}' is stronger than what's on top (or stack is empty), so '${tok}' sits on top!`;
            steps.push({
                idx,
                tok,
                stack: [...stack],
                output: [...output],
                reason
            });
        }
    });

    while (stack.length) {
        const op = stack.pop();
        if (op !== '(') output.push(op);
    }

    const finalResult = mode === 'prefix' ? [...output].reverse() : output;
    steps.push({
        idx: tokens.length,
        tok: 'END',
        stack: [],
        output: finalResult,
        reason: mode === 'prefix'
            ? `Pop remaining operators and REVERSE the output -> ${finalResult.join(' ')}`
            : `End of input! Pop all remaining operators -> ${finalResult.join(' ')}`
    });

    return { tokens, steps };
}

const EVAL_PRESETS = [
    { id: 'p1', mode: 'postfix', expr: '5 3 2 * +', label: '5 3 2 * +  (5 + 3 × 2)' },
    { id: 'p2', mode: 'postfix', expr: '6 2 + 5 *', label: '6 2 + 5 *  ((6 + 2) × 5)' },
    { id: 'p3', mode: 'prefix', expr: '+ 5 * 3 2', label: '+ 5 * 3 2  (Prefix: 5 + 3 × 2)' }
];

function buildEvalSteps(expr, mode) {
    const rawTokens = expr.trim().split(/\s+/).filter(Boolean);
    const tokens = mode === 'prefix' ? [...rawTokens].reverse() : rawTokens;
    const stack = [];
    const steps = [];

    tokens.forEach((tok, idx) => {
        if (!Number.isNaN(Number(tok))) {
            stack.push(Number(tok));
            steps.push({
                idx,
                tok,
                stack: [...stack],
                calc: null,
                reason: `See number ${tok} -> Push onto the Number Stack.`
            });
        } else {
            const b = stack.pop();
            const a = stack.pop();
            const left = mode === 'prefix' ? b : a;
            const right = mode === 'prefix' ? a : b;
            let res = 0;
            if (tok === '+') res = left + right;
            else if (tok === '-') res = left - right;
            else if (tok === '*') res = left * right;
            else if (tok === '/') res = Math.trunc(left / right);
            stack.push(res);
            steps.push({
                idx,
                tok,
                stack: [...stack],
                calc: `${left} ${tok} ${right} = ${res}`,
                reason: `See '${tok}' -> Pop ${left} & ${right}, compute ${left} ${tok} ${right} = ${res}, and Push ${res} back!`
            });
        }
    });

    return { tokens, steps };
}

const QUIZ_QUESTIONS = [
    {
        id: 'q1',
        question: 'Why do computers prefer Postfix (A B +) over Infix (A + B)?',
        options: [
            'Postfix uses more parentheses',
            'Postfix never needs parentheses or PEMDAS rules — it evaluates in one left-to-right pass',
            'Postfix only works for addition',
            'Infix cannot represent multiplication'
        ],
        correctIndex: 1,
        explanation: 'Postfix encodes exact operation order in its sequence, so a single Stack evaluates it without parentheses!'
    },
    {
        id: 'q2',
        question: 'When converting A + B * C to Postfix, what happens when the scanner sees "*" while "+" is on top of the stack?',
        options: [
            '"*" kicks "+" out immediately',
            '"*" has higher precedence than "+", so "*" is pushed on top of "+"',
            '"*" is ignored',
            'Both are deleted'
        ],
        correctIndex: 1,
        explanation: 'Multiplication (*) has higher precedence (Level 2) than addition (+) (Level 1), so * sits on top of +.'
    },
    {
        id: 'q3',
        question: 'What does the Postfix expression "6 2 + 5 *" evaluate to?',
        options: ['16', '40', '25', '13'],
        correctIndex: 1,
        explanation: 'First 6 and 2 are added (6 + 2 = 8), then 8 and 5 are multiplied (8 * 5 = 40).'
    }
];

export default function ExpressionConversionVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [showAllSections, setShowAllSections] = useState(false);
    const [codeLang, setCodeLang] = useState('cpp');

    // ── SECTION 1: SANDWICH & PRECEDENCE LADDER ──────────────────────────
    const [sandwichId, setSandwichId] = useState('paren');
    const [activePrecOp, setActivePrecOp] = useState('*');
    const activeSandwich = SANDWICH_PRESETS.find(p => p.id === sandwichId) || SANDWICH_PRESETS[0];

    // ── SECTION 2: INFIX -> POSTFIX / PREFIX CONVERTER ───────────────────
    const [convMode, setConvMode] = useState('postfix'); // 'postfix' | 'prefix'
    const [convExpr, setConvExpr] = useState('A + B * C');
    const [convStepIdx, setConvStepIdx] = useState(0);
    const [autoConv, setAutoConv] = useState(false);

    const { tokens: convTokens, steps: convSteps } = useMemo(
        () => buildConversionSteps(convExpr, convMode),
        [convExpr, convMode]
    );
    const curConvStep = convSteps[Math.min(convStepIdx, convSteps.length - 1)] || convSteps[0];

    useEffect(() => {
        if (!autoConv) return;
        const t = setInterval(() => {
            setConvStepIdx(prev => {
                if (prev >= convSteps.length - 1) {
                    setAutoConv(false);
                    return prev;
                }
                return prev + 1;
            });
        }, 900);
        return () => clearInterval(t);
    }, [autoConv, convSteps.length]);

    // ── SECTION 3: POSTFIX & PREFIX EVALUATOR ────────────────────────────
    const [evalPresetId, setEvalPresetId] = useState('p1');
    const [evalStepIdx, setEvalStepIdx] = useState(0);
    const [autoEval, setAutoEval] = useState(false);

    const activeEvalPreset = EVAL_PRESETS.find(e => e.id === evalPresetId) || EVAL_PRESETS[0];
    const { tokens: evalTokens, steps: evalSteps } = useMemo(
        () => buildEvalSteps(activeEvalPreset.expr, activeEvalPreset.mode),
        [activeEvalPreset]
    );
    const curEvalStep = evalSteps[Math.min(evalStepIdx, evalSteps.length - 1)] || evalSteps[0];

    useEffect(() => {
        if (!autoEval) return;
        const t = setInterval(() => {
            setEvalStepIdx(prev => {
                if (prev >= evalSteps.length - 1) {
                    setAutoEval(false);
                    return prev;
                }
                return prev + 1;
            });
        }, 950);
        return () => clearInterval(t);
    }, [autoEval, evalSteps.length]);

    // ── CODE SNIPPETS ────────────────────────────────────────────────────
    const section1Snippets = {
        cpp: `// Same math, 3 notations:\n// Infix:   ${activeSandwich.infix}\n// Prefix:  ${activeSandwich.prefix}\n// Postfix: ${activeSandwich.postfix}`,
        python: `# Same math, 3 notations:\n# Infix:   ${activeSandwich.infix}\n# Prefix:  ${activeSandwich.prefix}\n# Postfix: ${activeSandwich.postfix}`,
        js: `// Same math, 3 notations:\n// Infix:   ${activeSandwich.infix}\n// Prefix:  ${activeSandwich.prefix}\n// Postfix: ${activeSandwich.postfix}`
    };

    const section2Snippets = convMode === 'prefix'
        ? {
            cpp: `// Infix -> Prefix (3-Step Trick):\n// 1. Reverse "${convExpr}" & swap '(' <-> ')'\n// 2. Convert to Postfix using Operator Stack\n// 3. Reverse the result back!`,
            python: `# Infix -> Prefix (3-Step Trick):\nrev = expr[::-1].replace('(', '#').replace(')', '(').replace('#', ')')\npostfix = infix_to_postfix(rev)\nprefix = postfix[::-1]`,
            js: `// Infix -> Prefix (3-Step Trick):\n// 1. Reverse string & swap '(' with ')'\n// 2. Run stack converter\n// 3. Reverse output back!`
        }
        : {
            cpp: `// Infix -> Postfix using Operator Stack:\nfor (char ch : expr) {\n    if (isalnum(ch)) out += ch;       // Operand -> Output\n    else if (ch == '(') st.push(ch);  // Boundary\n    else { while (!st.empty() && prec(st.top()) >= prec(ch)) { out += st.top(); st.pop(); } st.push(ch); }\n}`,
            python: `# Infix -> Postfix using Operator Stack:\nfor ch in expr:\n    if ch.isalnum(): out.append(ch)\n    elif ch == '(': st.append(ch)\n    else:\n        while st and prec(st[-1]) >= prec(ch): out.append(st.pop())\n        st.append(ch)`,
            js: `// Infix -> Postfix using Operator Stack:\nfor (const ch of expr) {\n    if (/[A-Za-z0-9]/.test(ch)) out.push(ch);\n    else if (ch === '(') st.push(ch);\n    else { while (st.length && prec(st.at(-1)) >= prec(ch)) out.push(st.pop()); st.push(ch); }\n}`
        };

    const section3Snippets = {
        cpp: `// Evaluate Postfix in 1 pass:\nstack<int> st;\nfor (string tok : tokens) {\n    if (isdigit(tok[0])) st.push(stoi(tok));\n    else { int b = st.top(); st.pop(); int a = st.top(); st.pop(); st.push(apply(a, b, tok)); }\n}\nreturn st.top(); // Final Answer!`,
        python: `# Evaluate Postfix in 1 pass:\nst = []\nfor tok in expr.split():\n    if tok.isdigit(): st.append(int(tok))\n    else:\n        b, a = st.pop(), st.pop()\n        st.append(apply(a, b, tok))\nreturn st[0]`,
        js: `// Evaluate Postfix in 1 pass:\nconst st = [];\nfor (const tok of expr.split(' ')) {\n    if (!isNaN(tok)) st.push(Number(tok));\n    else { const b = st.pop(), a = st.pop(); st.push(apply(a, b, tok)); }\n}\nreturn st[0];`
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
                            Module 2.2 Interactive Visualizations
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
                SECTION 1: MEET PREFIX, INFIX & POSTFIX
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(1) && (
                <section className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 1 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Meet Prefix, Infix &amp; Postfix: Where Does the Operator Stand?</h3>
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                            <JargonTip term="Operand vs. Operator" meaning="Operands are the numbers/letters (A, B, 5); Operators are the actions (+, -, *, /)." />
                            <JargonTip term="Precedence" meaning="Priority rules: * and / happen before + and -." />
                            <JargonTip term="Reverse Polish Notation" meaning="Another name for Postfix (A B +) because operators come after the numbers." />
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center gap-2">
                        <span className="text-xs font-bold text-slate-700 mr-1">Pick Expression:</span>
                        {SANDWICH_PRESETS.map(p => (
                            <button
                                key={p.id}
                                type="button"
                                onClick={() => setSandwichId(p.id)}
                                className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${
                                    sandwichId === p.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                                }`}
                            >
                                {p.infix}
                            </button>
                        ))}
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                        {/* 3 Notations Cards */}
                        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-3">
                            <div className="p-4 rounded-2xl border border-purple-200 bg-purple-50/40 space-y-2">
                                <span className="text-[10px] font-mono font-bold uppercase text-purple-700">Prefix (Polish)</span>
                                <div className="text-lg font-mono font-extrabold text-purple-950">{activeSandwich.prefix}</div>
                                <p className="text-[11px] text-purple-800">Operator stands <strong>in front</strong> of its numbers.</p>
                            </div>

                            <div className="p-4 rounded-2xl border border-blue-200 bg-blue-50/40 space-y-2">
                                <span className="text-[10px] font-mono font-bold uppercase text-blue-700">Infix (Human Math)</span>
                                <div className="text-lg font-mono font-extrabold text-blue-950">{activeSandwich.infix}</div>
                                <p className="text-[11px] text-blue-800">Operator stands <strong>in between</strong> (needs brackets!).</p>
                            </div>

                            <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/40 space-y-2">
                                <span className="text-[10px] font-mono font-bold uppercase text-emerald-700">Postfix (RPN)</span>
                                <div className="text-lg font-mono font-extrabold text-emerald-950">{activeSandwich.postfix}</div>
                                <p className="text-[11px] text-emerald-800">Operator stands <strong>behind</strong> (zero brackets ever!).</p>
                            </div>
                        </div>

                        {/* Operator Precedence Ladder */}
                        <div className="lg:col-span-5 p-4 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2">
                            <div className="text-xs font-extrabold text-slate-900">Operator Precedence Ladder (Click to Inspect)</div>
                            <div className="space-y-1.5">
                                {[
                                    { op: '^', level: 'Level 3 (Top Boss)', desc: 'Exponent / Power runs first' },
                                    { op: '*', level: 'Level 2 (Middle)', desc: 'Multiply * and Divide / beat + and -' },
                                    { op: '+', level: 'Level 1 (Base)', desc: 'Add + and Subtract - run last' }
                                ].map(row => (
                                    <button
                                        key={row.op}
                                        type="button"
                                        onClick={() => setActivePrecOp(row.op)}
                                        className={`w-full p-2 rounded-xl border text-left flex items-center justify-between text-xs cursor-pointer transition-all ${
                                            activePrecOp === row.op ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-100'
                                        }`}
                                    >
                                        <span className="font-mono font-extrabold px-2 py-0.5 rounded bg-blue-600 text-white">{row.op}</span>
                                        <span className="font-bold">{row.level}</span>
                                        <span className={`text-[10px] ${activePrecOp === row.op ? 'text-slate-300' : 'text-slate-500'}`}>{row.desc}</span>
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
                        <Sparkles size={15} className="shrink-0 mt-0.5 text-blue-600" />
                        <span>{activeSandwich.note}</span>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: 3 Notations"
                        badge={activeSandwich.infix}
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
                                <span>Next Visualization: Infix → Postfix &amp; Prefix Converter</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 2: INFIX -> POSTFIX & PREFIX CONVERTER
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(2) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 2 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Step-by-Step Converter: The Operator Parking Lot Stack</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="Token" meaning="One single character or number read from the expression (like 'A', '*', or '(')." />
                            <JargonTip term="Associativity" meaning="Tie-breaker rule when two operators have the same precedence (e.g., + and - go Left-to-Right)." />
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="inline-flex rounded-xl bg-white border border-slate-200 p-1">
                                {[
                                    { id: 'postfix', label: 'Infix → Postfix' },
                                    { id: 'prefix', label: 'Infix → Prefix' }
                                ].map(m => (
                                    <button
                                        key={m.id}
                                        type="button"
                                        onClick={() => { setConvMode(m.id); setConvStepIdx(0); setAutoConv(false); }}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                                            convMode === m.id ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                                        }`}
                                    >
                                        {m.label}
                                    </button>
                                ))}
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                                {['A + B * C', '(A + B) * C', 'A * (B + C) - D'].map(p => (
                                    <button
                                        key={p}
                                        type="button"
                                        onClick={() => { setConvExpr(p); setConvStepIdx(0); setAutoConv(false); }}
                                        className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold border cursor-pointer ${
                                            convExpr === p ? 'bg-blue-600 text-white border-blue-700' : 'bg-white text-slate-700 border-slate-200'
                                        }`}
                                    >
                                        {p}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <input
                                type="text"
                                value={convExpr}
                                onChange={e => { setConvExpr(e.target.value.toUpperCase()); setConvStepIdx(0); setAutoConv(false); }}
                                placeholder="e.g. A + B * C"
                                className="w-56 px-3 py-1.5 rounded-xl border border-slate-300 bg-white font-mono text-xs font-bold"
                            />

                            <div className="flex items-center gap-2">
                                <button type="button" onClick={() => { setAutoConv(false); setConvStepIdx(s => Math.max(0, s - 1)); }} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer">
                                    <SkipBack size={13} />
                                </button>
                                <button type="button" onClick={() => { setAutoConv(false); setConvStepIdx(s => Math.min(convSteps.length - 1, s + 1)); }} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                                    <SkipForward size={13} />
                                    <span>Step Forward</span>
                                </button>
                                <button type="button" onClick={() => setAutoConv(v => !v)} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer">
                                    {autoConv ? <Pause size={13} /> : <Play size={13} />}
                                    <span>{autoConv ? 'Pause' : 'Auto-Play'}</span>
                                </button>
                                <button type="button" onClick={() => { setAutoConv(false); setConvStepIdx(0); }} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer">
                                    <RotateCcw size={14} />
                                </button>
                            </div>
                        </div>
                    </div>

                    {convMode === 'prefix' && (
                        <div className="p-3 rounded-xl bg-purple-50 border border-purple-200 text-xs text-purple-950 font-medium">
                            <strong>Prefix 3-Step Trick:</strong> 1) Reverse input &amp; swap <code>(</code> ↔ <code>)</code> → 2) Convert with Operator Stack → 3) Reverse final output back!
                        </div>
                    )}

                    {/* 3-Lane Synchronized Animation Board */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2">
                            <div className="text-xs font-extrabold text-slate-800">1. Input Tape</div>
                            <div className="flex flex-wrap gap-1.5">
                                {convTokens.map((t, i) => (
                                    <div key={i} className={`w-9 h-9 rounded-xl border font-mono text-xs font-extrabold flex items-center justify-center ${
                                        curConvStep.idx === i ? 'bg-blue-600 text-white border-blue-700 scale-110' : i < curConvStep.idx ? 'bg-slate-200 text-slate-500 border-slate-300' : 'bg-white text-slate-800 border-slate-200'
                                    }`}>
                                        {t}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2">
                            <div className="text-xs font-extrabold text-slate-800">2. Operator Stack (Waiting Room)</div>
                            <div className="flex items-center gap-1.5 min-h-[40px] p-2 rounded-xl bg-white border border-slate-200">
                                {curConvStep.stack.length === 0 ? (
                                    <span className="text-xs font-mono text-slate-400">[ Empty ]</span>
                                ) : curConvStep.stack.map((op, i) => (
                                    <div key={i} className={`px-3 py-1 rounded-lg font-mono text-xs font-extrabold ${
                                        i === curConvStep.stack.length - 1 ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-800'
                                    }`}>
                                        {op}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="p-4 rounded-2xl border border-emerald-200 bg-emerald-50/40 space-y-2">
                            <div className="text-xs font-extrabold text-emerald-900">3. Output String Builder</div>
                            <div className="flex flex-wrap gap-1.5 min-h-[40px] p-2 rounded-xl bg-white border border-emerald-200">
                                {curConvStep.output.length === 0 ? (
                                    <span className="text-xs font-mono text-slate-400">[ Empty ]</span>
                                ) : curConvStep.output.map((ch, i) => (
                                    <div key={i} className="px-2.5 py-1 rounded-lg bg-emerald-600 text-white font-mono text-xs font-extrabold">
                                        {ch}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
                        <Sparkles size={15} className="shrink-0 mt-0.5 text-blue-600" />
                        <span><strong>Step {Math.min(convStepIdx + 1, convSteps.length)} / {convSteps.length}:</strong> {curConvStep.reason}</span>
                    </div>

                    <ReferenceCodeCard
                        title={`Reference Code: Infix → ${convMode === 'prefix' ? 'Prefix' : 'Postfix'}`}
                        badge={convMode}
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
                                <span>Next Visualization: Expression Evaluator</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 3: POSTFIX & PREFIX EVALUATOR
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(3) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div>
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 3 of 3</span>
                        <h3 className="text-base font-extrabold text-slate-900">Postfix &amp; Prefix Evaluator: Solving Math Without Brackets</h3>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex flex-wrap items-center gap-1.5">
                            {EVAL_PRESETS.map(p => (
                                <button
                                    key={p.id}
                                    type="button"
                                    onClick={() => { setEvalPresetId(p.id); setEvalStepIdx(0); setAutoEval(false); }}
                                    className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${
                                        evalPresetId === p.id ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'
                                    }`}
                                >
                                    {p.label}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-2">
                            <button type="button" onClick={() => { setAutoEval(false); setEvalStepIdx(s => Math.max(0, s - 1)); }} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-700 hover:bg-slate-100 cursor-pointer">
                                <SkipBack size={13} />
                            </button>
                            <button type="button" onClick={() => { setAutoEval(false); setEvalStepIdx(s => Math.min(evalSteps.length - 1, s + 1)); }} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                                <SkipForward size={13} />
                                <span>Step Forward</span>
                            </button>
                            <button type="button" onClick={() => { setAutoEval(v => !v); onLog?.(`Evaluated ${activeEvalPreset.expr}`); }} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer">
                                {autoEval ? <Pause size={13} /> : <Play size={13} />}
                                <span>{autoEval ? 'Pause' : 'Auto-Play'}</span>
                            </button>
                            <button type="button" onClick={() => { setAutoEval(false); setEvalStepIdx(0); }} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer">
                                <RotateCcw size={14} />
                            </button>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center p-4 rounded-2xl border border-slate-200 bg-slate-50/50">
                        <div className="lg:col-span-5 space-y-2">
                            <div className="text-xs font-extrabold text-slate-800">
                                Token Stream ({activeEvalPreset.mode === 'prefix' ? 'Prefix: Right-to-Left' : 'Postfix: Left-to-Right'})
                            </div>
                            <div className="flex flex-wrap gap-1.5">
                                {evalTokens.map((t, i) => (
                                    <div key={i} className={`w-10 h-10 rounded-xl border font-mono text-sm font-extrabold flex items-center justify-center ${
                                        curEvalStep.idx === i ? 'bg-blue-600 text-white border-blue-700 scale-110' : i < curEvalStep.idx ? 'bg-slate-200 text-slate-500 border-slate-300' : 'bg-white text-slate-800 border-slate-200'
                                    }`}>
                                        {t}
                                    </div>
                                ))}
                            </div>
                        </div>

                        <div className="lg:col-span-3 flex flex-col items-center justify-center">
                            {curEvalStep.calc ? (
                                <div className="px-4 py-3 rounded-2xl bg-amber-400 text-slate-950 font-mono text-sm font-extrabold border-2 border-amber-500 shadow-sm text-center">
                                    <div className="text-[9px] uppercase tracking-wider">Mini Calculator</div>
                                    <div>{curEvalStep.calc}</div>
                                </div>
                            ) : (
                                <ArrowRight size={24} className="text-slate-400" />
                            )}
                        </div>

                        <div className="lg:col-span-4 space-y-2">
                            <div className="text-xs font-extrabold text-slate-800">Number Stack</div>
                            <div className="flex flex-wrap items-center gap-2 min-h-[48px] p-2.5 rounded-xl bg-white border border-slate-200">
                                {curEvalStep.stack.map((num, i) => {
                                    const isFinal = evalStepIdx >= evalSteps.length - 1 && i === 0 && curEvalStep.stack.length === 1;
                                    return (
                                        <div key={i} className={`px-3.5 py-2 rounded-xl font-mono text-sm font-extrabold ${
                                            isFinal ? 'bg-emerald-500 text-white ring-4 ring-emerald-200' : 'bg-slate-900 text-white'
                                        }`}>
                                            {num} {isFinal ? '✓ Answer' : ''}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
                        <Sparkles size={15} className="shrink-0 mt-0.5 text-blue-600" />
                        <span>{curEvalStep.reason}</span>
                    </div>

                    <ReferenceCodeCard
                        title={`Reference Code: ${activeEvalPreset.mode === 'prefix' ? 'Prefix' : 'Postfix'} Evaluation`}
                        badge={activeEvalPreset.mode}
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
