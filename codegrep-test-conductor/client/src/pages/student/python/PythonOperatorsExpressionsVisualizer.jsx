import React, { useState } from 'react';
import {
    Calculator,
    Check,
    Copy,
    GitBranch,
    Layers,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const MATH_OPS = [
    { op: '+', result: '22', note: '17 + 5 = 22 (Addition)' },
    { op: '-', result: '12', note: '17 - 5 = 12 (Subtraction)' },
    { op: '*', result: '85', note: '17 * 5 = 85 (Multiplication)' },
    { op: '/', result: '3.4', note: '17 / 5 = 3.4 (True Division -> always float)' },
    { op: '//', result: '3', note: '17 // 5 = 3 (Floor Division -> 3 full boxes of 5)' },
    { op: '%', result: '2', note: '17 % 5 = 2 (Modulo -> 2 leftover slices!)' },
    { op: '**', result: '1419857', note: '17 ** 5 = 1,419,857 (Exponent / Power)' },
];

const EXPR_STMT_CARDS = [
    {
        id: 'arith',
        code: '10 + 5 * 2',
        kind: 'Expression',
        badge: 'Evaluates to Value -> 20',
        innerExpr: '10 + 5 * 2',
        detail: 'Produces a single value (20) without changing any variable or printing.',
    },
    {
        id: 'concat',
        code: '"Py" + "thon"',
        kind: 'Expression',
        badge: 'Evaluates to Value -> "Python"',
        innerExpr: '"Py" + "thon"',
        detail: 'Combines two strings into one new string value ("Python").',
    },
    {
        id: 'cmp',
        code: 'age >= 18',
        kind: 'Expression',
        badge: 'Evaluates to Value -> True / False',
        innerExpr: 'age >= 18',
        detail: 'Asks a comparison question and produces a boolean value.',
    },
    {
        id: 'assign',
        code: 'total = 10 + 5 * 2',
        kind: 'Statement',
        badge: 'Action Command (Stores 20 in total)',
        innerExpr: '10 + 5 * 2 -> 20',
        detail: 'Assignment statement! The expression `10 + 5 * 2` feeds 20 into `total`.',
    },
    {
        id: 'print',
        code: 'print("Hello")',
        kind: 'Statement',
        badge: 'Action Command (Prints & Returns None)',
        innerExpr: '"Hello"',
        detail: 'Performs an action (displays text on screen).',
    },
    {
        id: 'ifstmt',
        code: 'if age >= 18:',
        kind: 'Statement',
        badge: 'Action Command (Control Flow Header)',
        innerExpr: 'age >= 18',
        detail: 'Uses the boolean expression `age >= 18` to decide whether to enter the block.',
    },
];

const PEMDAS_STEPS = [
    { expr: '2 + 3 * (4 ** 2) - 6 // 2', rule: 'Start: Full expression ready for PEMDAS reduction.' },
    { expr: '2 + 3 * 16 - 6 // 2', rule: 'Step 1 (Parentheses & Exponent): (4 ** 2) -> 16' },
    { expr: '2 + 48 - 6 // 2', rule: 'Step 2 (Multiplication left-to-right): 3 * 16 -> 48' },
    { expr: '2 + 48 - 3', rule: 'Step 3 (Floor Division): 6 // 2 -> 3' },
    { expr: '50 - 3', rule: 'Step 4 (Addition left-to-right): 2 + 48 -> 50' },
    { expr: '47', rule: 'Step 5 (Subtraction): 50 - 3 -> 47 ✅' },
];

const QUICK_REF_ROWS = [
    { item: 'Arithmetic', detail: '+, -, *, / (float), // (floor), % (remainder), ** (power)' },
    { item: 'Shorthand =', detail: 'coins += 5 expands to coins = coins + 5 (-=, *=, /=)' },
    { item: 'Logical Gates', detail: 'and (both True), or (either True), not (flips True/False)' },
    { item: 'Expr vs Stmt', detail: 'Expression produces a value; Statement executes an action' },
    { item: 'PEMDAS Order', detail: '() -> ** -> *, /, //, % -> +, - (left-to-right on ties)' },
];

export default function PythonOperatorsExpressionsVisualizer() {
    const [activeTab, setActiveTab] = useState('workshop'); // 'workshop' | 'sort' | 'pemdas'
    const [copied, setCopied] = useState(false);

    // Tab 1: Operator Workshop
    const [workshopMode, setWorkshopMode] = useState('math'); // 'math' | 'shorthand' | 'logic'
    const [selectedMathOp, setSelectedMathOp] = useState(MATH_OPS[5]); // %
    const [coins, setCoins] = useState(10);
    const [lastShorthand, setLastShorthand] = useState('coins = 10');
    const [hasTicket, setHasTicket] = useState(true);
    const [isVip, setIsVip] = useState(false);

    // Tab 2: Expression vs Statement
    const [selectedCard, setSelectedCard] = useState(EXPR_STMT_CARDS[3]);

    // Tab 3: PEMDAS Reducer
    const [pemdasStep, setPemdasStep] = useState(0);
    const [wrongOrder, setWrongOrder] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Operator Workshop ready! Explore Math Tools, += Shorthand, and Logic Gates.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const codeLines = (() => {
        if (activeTab === 'workshop') {
            if (workshopMode === 'math') {
                return [
                    'a, b = 17, 5',
                    `res = a ${selectedMathOp.op} b`,
                    `print(res)  # ${selectedMathOp.result}`,
                ];
            }
            if (workshopMode === 'shorthand') {
                return [
                    'coins = 10',
                    `${lastShorthand}`,
                    `print(coins)  # ${coins}`,
                ];
            }
            return [
                `has_ticket = ${hasTicket ? 'True' : 'False'}`,
                `is_vip = ${isVip ? 'True' : 'False'}`,
                `print(has_ticket and is_vip)  # ${hasTicket && isVip ? 'True' : 'False'}`,
                `print(has_ticket or is_vip)   # ${hasTicket || isVip ? 'True' : 'False'}`,
                `print(not has_ticket)         # ${!hasTicket ? 'True' : 'False'}`,
            ];
        }
        if (activeTab === 'sort') {
            return [
                `# Kind: ${selectedCard.kind}`,
                selectedCard.code,
                `# Inner Expression: ${selectedCard.innerExpr}`,
            ];
        }
        return wrongOrder
            ? [
                  '# Beginner Mistake: Left-to-Right (Ignoring PEMDAS!)',
                  '# (((2 + 3) * 16) - 6) // 2 = 37  ❌ WRONG!',
                  'print(2 + 3 * (4 ** 2) - 6 // 2)  # Python prints 47!',
              ]
            : [
                  '# PEMDAS Step-by-Step Reduction',
                  'expr = 2 + 3 * (4 ** 2) - 6 // 2',
                  `# Current: ${PEMDAS_STEPS[pemdasStep].expr}`,
              ];
    })();

    const activeLine = activeTab === 'workshop' && workshopMode === 'logic' ? 3 : 2;
    const isErrorLine = activeTab === 'pemdas' && wrongOrder;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const applyShorthand = (opLabel, fn, exprText) => {
        setCoins((prev) => {
            const next = fn(prev);
            setLastShorthand(exprText);
            appendTrace(`${exprText} -> coins is now ${next}`);
            return next;
        });
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 2.5
                    </span>
                    {[
                        { id: 'workshop', label: '1. Operator Workshop: Arithmetic, Logical & Shorthand (+=)', icon: <Calculator className="w-3.5 h-3.5" /> },
                        { id: 'sort', label: '2. Expression vs. Statement Sort & Step Machine', icon: <Layers className="w-3.5 h-3.5" /> },
                        { id: 'pemdas', label: '3. PEMDAS Precedence Step-by-Step Solver', icon: <GitBranch className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setWrongOrder(false);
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
                {/* Left Panel: macOS Python 3 Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ operators_expressions.py</span>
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
                            const isErr = isErrorLine && lineNum === activeLine;
                            const isAct = !isErr && lineNum === activeLine;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isErr
                                            ? { backgroundColor: 'rgba(244, 63, 94, 0.18)', borderLeft: '3px solid #F43F5E' }
                                            : isAct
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

                {/* Right Panel */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'workshop' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap gap-1.5 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                {[
                                    { id: 'math', label: 'Math Tools (17 & 5)' },
                                    { id: 'shorthand', label: 'Shorthand (+=, -=, *=)' },
                                    { id: 'logic', label: 'Logic Gates (and / or / not)' },
                                ].map((m) => (
                                    <button
                                        key={m.id}
                                        type="button"
                                        onClick={() => {
                                            setWorkshopMode(m.id);
                                            appendTrace(`Opened ${m.label}.`);
                                        }}
                                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                                            workshopMode === m.id
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {m.label}
                                    </button>
                                ))}
                            </div>

                            {workshopMode === 'math' && (
                                <div className="space-y-2.5">
                                    <div className="flex flex-wrap gap-1.5">
                                        {MATH_OPS.map((item) => (
                                            <button
                                                key={item.op}
                                                type="button"
                                                onClick={() => {
                                                    setSelectedMathOp(item);
                                                    appendTrace(item.note);
                                                }}
                                                className={`px-3 py-1 rounded-lg text-xs font-mono font-bold border ${
                                                    selectedMathOp.op === item.op
                                                        ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                        : 'bg-slate-50 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                                }`}
                                            >
                                                17 {item.op} 5
                                            </button>
                                        ))}
                                    </div>
                                    <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5 text-xs font-mono">
                                        <div className="font-bold text-sm">
                                            17 {selectedMathOp.op} 5 = {selectedMathOp.result}
                                        </div>
                                        <div className="mt-1">{selectedMathOp.note}</div>
                                        <div className="mt-1 opacity-85">
                                            🍕 Box Diagram: 17 = [5] + [5] + [5] (3 full boxes `//`) + [2 leftover `%`]
                                        </div>
                                    </div>
                                </div>
                            )}

                            {workshopMode === 'shorthand' && (
                                <div className="space-y-2.5">
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <button
                                            type="button"
                                            onClick={() => applyShorthand('+= 5', (c) => c + 5, 'coins += 5  # coins = coins + 5')}
                                            className="px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            coins += 5
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => applyShorthand('-= 3', (c) => c - 3, 'coins -= 3  # coins = coins - 3')}
                                            className="px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        >
                                            coins -= 3
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => applyShorthand('*= 2', (c) => c * 2, 'coins *= 2  # coins = coins * 2')}
                                            className="px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        >
                                            coins *= 2
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setCoins(10);
                                                setLastShorthand('coins = 10');
                                                appendTrace('Reset coins = 10.');
                                            }}
                                            className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        >
                                            <RotateCcw className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                    <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5 text-xs font-mono">
                                        <div className="text-sm font-bold">RAM: coins = {coins}</div>
                                        <div className="mt-1">Last step: {lastShorthand}</div>
                                    </div>
                                </div>
                            )}

                            {workshopMode === 'logic' && (
                                <div className="space-y-2.5 text-xs font-mono">
                                    <div className="flex flex-wrap gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setHasTicket((v) => !v)}
                                            className={`px-3 py-1.5 rounded-lg font-bold border ${
                                                hasTicket
                                                    ? 'bg-[#ECFDF5] text-[#047857] border-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            has_ticket = {hasTicket ? 'True' : 'False'}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setIsVip((v) => !v)}
                                            className={`px-3 py-1.5 rounded-lg font-bold border ${
                                                isVip
                                                    ? 'bg-[#ECFDF5] text-[#047857] border-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            is_vip = {isVip ? 'True' : 'False'}
                                        </button>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                        <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2">
                                            <div>has_ticket and is_vip</div>
                                            <div className="font-bold mt-1">{hasTicket && isVip ? '🔓 True' : '🔒 False'}</div>
                                        </div>
                                        <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2">
                                            <div>has_ticket or is_vip</div>
                                            <div className="font-bold mt-1">{hasTicket || isVip ? '🔓 True' : '🔒 False'}</div>
                                        </div>
                                        <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2">
                                            <div>not has_ticket</div>
                                            <div className="font-bold mt-1">{!hasTicket ? '🔓 True' : '🔒 False'}</div>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'sort' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="text-xs font-semibold text-[#134E4A] dark:text-[#2DD4BF] mb-2">
                                Click Any Card to Inspect Expression vs. Statement:
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 mb-2.5">
                                {EXPR_STMT_CARDS.map((card) => (
                                    <button
                                        key={card.id}
                                        type="button"
                                        onClick={() => {
                                            setSelectedCard(card);
                                            appendTrace(`${card.code} -> ${card.kind}: ${card.badge}`);
                                        }}
                                        className={`p-2 rounded-lg text-left text-xs font-mono border ${
                                            selectedCard.id === card.id
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-50 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        <div className="font-bold truncate">{card.code}</div>
                                        <div className="text-[10px] opacity-80">{card.kind}</div>
                                    </button>
                                ))}
                            </div>
                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5 text-xs font-mono space-y-1">
                                <div className="font-bold">
                                    {selectedCard.kind}: {selectedCard.badge}
                                </div>
                                <div>Inner Expression: <code>{selectedCard.innerExpr}</code></div>
                                <div className="opacity-90">{selectedCard.detail}</div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'pemdas' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setWrongOrder(false);
                                            const next = pemdasStep >= PEMDAS_STEPS.length - 1 ? 0 : pemdasStep + 1;
                                            setPemdasStep(next);
                                            appendTrace(PEMDAS_STEPS[next].rule);
                                        }}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3.5 h-3.5" />
                                        {pemdasStep >= PEMDAS_STEPS.length - 1
                                            ? 'Reset'
                                            : `Next Reduction Step (${pemdasStep}/5)`}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setWrongOrder(false);
                                            setPemdasStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !wrongOrder;
                                        setWrongOrder(next);
                                        appendTrace(
                                            next
                                                ? 'Left-to-Right without PEMDAS gives 37 ❌ (Python uses PEMDAS -> 47!)'
                                                : 'Switched back to Python PEMDAS order -> 47 ✅'
                                        );
                                    }}
                                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border ${
                                        wrongOrder
                                            ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-500/15 dark:text-rose-300'
                                            : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    {wrongOrder ? 'Show Python PEMDAS (47 ✅)' : 'Compare Left-to-Right (37 ❌)'}
                                </button>
                            </div>

                            {wrongOrder ? (
                                <div className="rounded-lg border border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300 p-3 text-xs font-mono">
                                    ❌ <strong>Without PEMDAS (Left-to-Right):</strong> 2 + 3 = 5 → 5 * 16 = 80 → 80 - 6 = 74 → 74 // 2 = 37! Python follows PEMDAS and produces <strong>47</strong>.
                                </div>
                            ) : (
                                <div className="rounded-xl border-2 border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-3 text-center font-mono">
                                    <div className="text-base font-bold">{PEMDAS_STEPS[pemdasStep].expr}</div>
                                    <div className="text-xs mt-1">{PEMDAS_STEPS[pemdasStep].rule}</div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Concept</th>
                                    <th className="px-3 py-1.5 font-semibold">Summary</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.item}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.item}</td>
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
