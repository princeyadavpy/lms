import React, { useState } from 'react';
import {
    Copy,
    Check,
    Terminal,
    Calculator,
    GitCompare,
    Cpu,
    AlertTriangle,
    Sparkles,
    Layers,
    Lightbulb,
    RotateCcw
} from 'lucide-react';

// ─── Synchronized Code Snippets per Tab ───────────────────────────────────────
const TAB_CODE = {
    1: [
        'int a = 10, b = 3;',
        'int sum = a + b;          // 13',
        'int diff = a - b;         // 7',
        'int prod = a * b;         // 30',
        'int quot = a / b;         // 3 (Integer division chops .33!)',
        'int rem  = a % b;         // 1 (Remainder)',
        'a += b;                   // a becomes a + b',
        'int x = 5;',
        'int y = ++x;              // Pre-increment: x=6, then y=6',
        'int z = x++;              // Post-increment: z=old x, then x+1'
    ],
    2: [
        'int age = 20, limit = 18;',
        'bool eq  = (age == limit); // 0 (false)',
        'bool neq = (age != limit); // 1 (true)',
        'bool gt  = (age > limit);  // 1 (true)',
        'bool lt  = (age < limit);  // 0 (false)',
        '// BUG TRAP: if (age = 18) assigns 18 instead of comparing ==!',
        'bool isLoggedIn = true;',
        'bool isAdmin = false;',
        'bool both   = isLoggedIn && isAdmin; // AND: both must be true',
        'bool either = isLoggedIn || isAdmin; // OR: at least one true',
        'bool flip   = !isAdmin;              // NOT: flips false -> true'
    ],
    3: [
        'int a = 5;  // 0101 in 4-bit binary',
        'int b = 3;  // 0011 in 4-bit binary',
        'int rAnd = a & b;   // 0001 (1)',
        'int rOr  = a | b;   // 0111 (7)',
        'int rXor = a ^ b;   // 0110 (6)',
        'int rShl = a << 1;  // 1010 (10 = 5 * 2)',
        'int rShr = a >> 1;  // 0010 (2  = 5 / 2)',
        'int p1 = 2 + 3 * 4;     // * runs before + -> 2 + 12 = 14',
        'int p2 = (2 + 3) * 4;   // ( ) runs first  -> 5 * 4  = 20'
    ]
};

const PRECEDENCE_ROWS = [
    { rank: '1 (Highest)', group: 'Unary', ops: '++  --  !', note: 'Pre/post increment, logical NOT' },
    { rank: '2', group: 'Multiplicative', ops: '*  /  %', note: 'Multiply, divide, remainder' },
    { rank: '3', group: 'Additive', ops: '+  -', note: 'Addition and subtraction' },
    { rank: '4', group: 'Bitwise Shifts', ops: '<<  >>', note: 'Shift bits left (×2) or right (÷2)' },
    { rank: '5', group: 'Relational', ops: '<  <=  >  >=  ==  !=', note: 'Compare values -> 1 (true) or 0 (false)' },
    { rank: '6', group: 'Logical', ops: '&&  ||', note: 'AND (higher) then OR (lower)' },
    { rank: '7 (Lowest)', group: 'Assignment', ops: '=  +=  -=', note: 'Stores final result into variable' }
];

function to4Bit(n) {
    return [(n >> 3) & 1, (n >> 2) & 1, (n >> 1) & 1, n & 1];
}

export default function CppOperatorsVisualizer() {
    const [activeTab, setActiveTab] = useState(1);

    // ─── Tab 1 State ──────────────────────────────────────────────────────────
    const [a, setA] = useState(10);
    const [b, setB] = useState(3);
    const [arithOp, setArithOp] = useState('/');
    const [incX, setIncX] = useState(5);
    const [incY, setIncY] = useState(5);
    const [incMode, setIncMode] = useState('init'); // 'init' | 'pre' | 'post'

    // ─── Tab 2 State ──────────────────────────────────────────────────────────
    const [relOp, setRelOp] = useState('>');
    const [eqTrap, setEqTrap] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(true);
    const [isAdmin, setIsAdmin] = useState(false);

    // ─── Tab 3 State ──────────────────────────────────────────────────────────
    const [bitOp, setBitOp] = useState('&');
    const [precStep, setPrecStep] = useState(0); // 0=raw, 1=mult/paren, 2=final

    // ─── Shared Copy & Log ────────────────────────────────────────────────────
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'Operators Lab ready: Test arithmetic, integer division, ++x vs x++, logic gates, and bitwise bulbs!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    // Tab 1 Evaluation
    const arithEval = (() => {
        const safeB = b === 0 ? 1 : b;
        switch (arithOp) {
            case '+': return { res: a + safeB, line: 2, note: `${a} + ${safeB} = ${a + safeB}` };
            case '-': return { res: a - safeB, line: 3, note: `${a} - ${safeB} = ${a - safeB}` };
            case '*': return { res: a * safeB, line: 4, note: `${a} * ${safeB} = ${a * safeB}` };
            case '/': return {
                res: Math.trunc(a / safeB),
                line: 5,
                note: `Integer Division: ${a} / ${safeB} = ${Math.trunc(a / safeB)} (decimals chopped! Use ${a}.0 / ${safeB} for ${(a / safeB).toFixed(2)})`
            };
            case '%': return { res: a % safeB, line: 6, note: `Modulus remainder: ${a} % ${safeB} = ${a % safeB}` };
            case '+=': return { res: a + safeB, line: 7, note: `a += ${safeB} updates a from ${a} to ${a + safeB}` };
            default: return { res: a + safeB, line: 2, note: '' };
        }
    })();

    // Tab 2 Evaluation
    const age = 20;
    const limit = 18;
    const relEval = (() => {
        switch (relOp) {
            case '==': return { res: age === limit, line: 2 };
            case '!=': return { res: age !== limit, line: 3 };
            case '>': return { res: age > limit, line: 4 };
            case '<': return { res: age < limit, line: 5 };
            case '>=': return { res: age >= limit, line: 4 };
            case '<=': return { res: age <= limit, line: 5 };
            default: return { res: true, line: 4 };
        }
    })();

    // Tab 3 Bitwise Evaluation (a=5, b=3)
    const bitA = 5;
    const bitB = 3;
    const bitEval = (() => {
        switch (bitOp) {
            case '&': return { res: bitA & bitB, line: 3, label: '5 & 3 (AND)' };
            case '|': return { res: bitA | bitB, line: 4, label: '5 | 3 (OR)' };
            case '^': return { res: bitA ^ bitB, line: 5, label: '5 ^ 3 (XOR)' };
            case '<<': return { res: (bitA << 1) & 15, line: 6, label: '5 << 1 (Left Shift = ×2)' };
            case '>>': return { res: bitA >> 1, line: 7, label: '5 >> 1 (Right Shift = ÷2)' };
            default: return { res: bitA & bitB, line: 3, label: '5 & 3' };
        }
    })();

    const displayedLines = TAB_CODE[activeTab];
    const activeLine =
        activeTab === 1
            ? incMode === 'pre'
                ? 9
                : incMode === 'post'
                    ? 10
                    : arithEval.line
            : activeTab === 2
                ? eqTrap
                    ? 6
                    : relEval.line
                : precStep > 0
                    ? 8
                    : bitEval.line;

    const footerResult =
        activeTab === 1
            ? `${a} ${arithOp} ${b} = ${arithEval.res}`
            : activeTab === 2
                ? `${age} ${relOp} ${limit} -> ${relEval.res ? '1 (true)' : '0 (false)'}`
                : `${bitEval.label} = ${bitEval.res}`;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(displayedLines.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Single-Row 3-Tab Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 2.5
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-slate-200/80 shadow-xs dark:bg-[#0D181B] dark:border-[#1E2E33]">
                    {[
                        { id: 1, title: '1. Math, Assignment & ++/--', Icon: Calculator },
                        { id: 2, title: '2. Relational & Logical Gates', Icon: GitCompare },
                        { id: 3, title: '3. Bitwise Switches & Precedence', Icon: Cpu }
                    ].map((t) => {
                        const active = activeTab === t.id;
                        const IconComp = t.Icon;
                        return (
                            <button
                                key={t.id}
                                type="button"
                                onClick={() => {
                                    setActiveTab(t.id);
                                    setIncMode('init');
                                    setEqTrap(false);
                                    pushLog(`Switched to ${t.title}`);
                                }}
                                className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                                    active
                                        ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                        : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                                }`}
                            >
                                <IconComp className="w-3.5 h-3.5" />
                                <span>{t.title}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Two-Column Studio */}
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
                                &gt;_ operators_lab.cpp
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

                    <div className="p-3.5 font-mono text-[11.5px] leading-relaxed overflow-x-auto">
                        {displayedLines.map((line, idx) => {
                            const lineNum = idx + 1;
                            const isActive = activeLine === lineNum;
                            const isTrap = activeTab === 2 && eqTrap && lineNum === 6;
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isTrap
                                            ? 'bg-rose-500/20 border-l-2 border-rose-400 text-rose-200'
                                            : isActive
                                                ? 'bg-[#2DD4BF]/15 border-l-2 border-[#2DD4BF] text-white'
                                                : 'text-slate-300 border-l-2 border-transparent'
                                    }`}
                                >
                                    <span className="w-6 shrink-0 select-none text-slate-500 text-right mr-3">
                                        {lineNum}
                                    </span>
                                    <span className="whitespace-pre">{line}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="px-4 py-2 bg-[#111E22] border-t border-[#1E2E33] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                        <span className="text-slate-400">
                            Operands: <span className="text-[#2DD4BF] font-semibold">a, b</span>
                        </span>
                        <span className="text-slate-400">
                            Evaluates To: <span className="text-[#2DD4BF] font-semibold">{footerResult}</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Lab */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    {/* ═══ TAB 1: MATH, ASSIGNMENT & ++/-- ═══ */}
                    {activeTab === 1 && (
                        <>
                            <div className="space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold">Part A · Interactive Calculator &amp; Integer Division Trap</span>
                                    <div className="flex items-center gap-2 font-mono text-xs">
                                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                            a={a}
                                            <button type="button" onClick={() => setA((v) => v - 1)} className="px-1 font-bold">-</button>
                                            <button type="button" onClick={() => setA((v) => v + 1)} className="px-1 font-bold">+</button>
                                        </span>
                                        <span className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                            b={b}
                                            <button type="button" onClick={() => setB((v) => Math.max(1, v - 1))} className="px-1 font-bold">-</button>
                                            <button type="button" onClick={() => setB((v) => v + 1)} className="px-1 font-bold">+</button>
                                        </span>
                                    </div>
                                </div>

                                <div className="flex flex-wrap gap-1.5">
                                    {['+', '-', '*', '/', '%', '+='].map((op) => (
                                        <button
                                            key={op}
                                            type="button"
                                            onClick={() => {
                                                setIncMode('init');
                                                setArithOp(op);
                                                pushLog(`Arithmetic ${a} ${op} ${b} -> ${op === '/' ? Math.trunc(a / b) : op === '%' ? a % b : op === '+' || op === '+=' ? a + b : op === '-' ? a - b : a * b}`);
                                            }}
                                            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border ${
                                                arithOp === op && incMode === 'init'
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {op}
                                        </button>
                                    ))}
                                </div>

                                <div
                                    className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                                        arithOp === '/'
                                            ? 'bg-[#FEF3C7] border-[#FDE68A] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400/30 dark:text-amber-300'
                                            : 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857] dark:bg-[#2DD4BF]/10 dark:border-[#2DD4BF]/30 dark:text-[#5EEAD4]'
                                    }`}
                                >
                                    {arithOp === '/' ? <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" /> : <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />}
                                    <span className="font-medium">{arithEval.note}</span>
                                </div>
                            </div>

                            <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#1E2E33] space-y-2.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold">Part B · Pre-Increment (++x) vs. Post-Increment (x++)</span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIncX(5);
                                            setIncY(5);
                                            setIncMode('init');
                                        }}
                                        className="inline-flex items-center gap-1 text-[11px] text-[#475569] dark:text-[#94A3B8]"
                                    >
                                        <RotateCcw className="w-3 h-3" /> Reset x=5
                                    </button>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const nextX = incX + 1;
                                            setIncX(nextX);
                                            setIncY(nextX);
                                            setIncMode('pre');
                                            pushLog(`y = ++x: Added 1 first (x=${nextX}), then handed ${nextX} to y!`);
                                        }}
                                        className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        y = ++x; (Prefix)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const oldX = incX;
                                            const nextX = incX + 1;
                                            setIncY(oldX);
                                            setIncX(nextX);
                                            setIncMode('post');
                                            pushLog(`y = x++: Handed old value (${oldX}) to y first, then incremented x to ${nextX}!`);
                                        }}
                                        className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A] dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30"
                                    >
                                        y = x++; (Postfix)
                                    </button>
                                </div>

                                <div className="grid grid-cols-2 gap-2.5 font-mono text-xs">
                                    <div className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        x = <strong className="text-[#047857] dark:text-[#2DD4BF]">{incX}</strong>
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        y = <strong className="text-[#047857] dark:text-[#2DD4BF]">{incY}</strong>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {/* ═══ TAB 2: RELATIONAL & LOGICAL GATES ═══ */}
                    {activeTab === 2 && (
                        <>
                            <div className="space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold">Part A · Relational Comparator (age = 20, limit = 18)</span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEqTrap((t) => !t);
                                            pushLog('BUG TRAP: Single = assigns a value; double == compares equality!');
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30"
                                    >
                                        {eqTrap ? 'Hide = vs == Bug' : 'Catch = vs == Bug'}
                                    </button>
                                </div>

                                <div className="flex flex-wrap gap-1.5">
                                    {['==', '!=', '>', '<', '>=', '<='].map((op) => (
                                        <button
                                            key={op}
                                            type="button"
                                            onClick={() => {
                                                setEqTrap(false);
                                                setRelOp(op);
                                                pushLog(`Comparison (20 ${op} 18) evaluated to ${op === '!=' || op === '>' || op === '>=' ? '1 (true)' : '0 (false)'}.`);
                                            }}
                                            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border ${
                                                relOp === op && !eqTrap
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {op}
                                        </button>
                                    ))}
                                </div>

                                {eqTrap ? (
                                    <div className="p-3 rounded-xl bg-[#FFF1F2] dark:bg-rose-400/15 border border-[#FECDD3] dark:border-rose-400/30 text-xs text-[#BE123C] dark:text-rose-300">
                                        <strong>Classic Bug:</strong> Single <code className="font-mono">=</code> puts 18 into <code className="font-mono">age</code>; double <code className="font-mono">==</code> asks if they are equal!
                                    </div>
                                ) : (
                                    <div
                                        className={`p-3 rounded-xl border font-mono text-xs font-bold ${
                                            relEval.res
                                                ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF]/30 dark:text-[#5EEAD4]'
                                                : 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C] dark:bg-rose-400/15 dark:border-rose-400/30 dark:text-rose-300'
                                        }`}
                                    >
                                        (20 {relOp} 18) &rarr; {relEval.res ? '1 (true)' : '0 (false)'}
                                    </div>
                                )}
                            </div>

                            <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#1E2E33] space-y-2.5">
                                <span className="text-xs font-bold block">Part B · Logic Gate Simulator (&amp;&amp;, ||, !)</span>
                                <div className="flex flex-wrap gap-2">
                                    <button
                                        type="button"
                                        onClick={() => setIsLoggedIn((v) => !v)}
                                        className={`px-3 py-1.5 rounded-xl font-mono text-xs font-semibold border ${
                                            isLoggedIn
                                                ? 'bg-[#ECFDF5] text-[#047857] border-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4] dark:border-[#2DD4BF]'
                                                : 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300'
                                        }`}
                                    >
                                        isLoggedIn = {String(isLoggedIn)}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsAdmin((v) => !v)}
                                        className={`px-3 py-1.5 rounded-xl font-mono text-xs font-semibold border ${
                                            isAdmin
                                                ? 'bg-[#ECFDF5] text-[#047857] border-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4] dark:border-[#2DD4BF]'
                                                : 'bg-[#FFF1F2] text-[#BE123C] border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300'
                                        }`}
                                    >
                                        isAdmin = {String(isAdmin)}
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-xs">
                                    <div className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        <div>&amp;&amp; (AND)</div>
                                        <strong className={isLoggedIn && isAdmin ? 'text-[#047857] dark:text-[#2DD4BF]' : 'text-[#BE123C] dark:text-rose-300'}>
                                            {String(isLoggedIn && isAdmin)}
                                        </strong>
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        <div>|| (OR)</div>
                                        <strong className={isLoggedIn || isAdmin ? 'text-[#047857] dark:text-[#2DD4BF]' : 'text-[#BE123C] dark:text-rose-300'}>
                                            {String(isLoggedIn || isAdmin)}
                                        </strong>
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        <div>!isAdmin (NOT)</div>
                                        <strong className={!isAdmin ? 'text-[#047857] dark:text-[#2DD4BF]' : 'text-[#BE123C] dark:text-rose-300'}>
                                            {String(!isAdmin)}
                                        </strong>
                                    </div>
                                </div>
                            </div>
                        </>
                    )}

                    {/* ═══ TAB 3: BITWISE SWITCHES & PRECEDENCE ═══ */}
                    {activeTab === 3 && (
                        <>
                            <div className="space-y-3">
                                <span className="text-xs font-bold block">Part A · 4-Bit Lightbulb Lab (a = 5 [0101], b = 3 [0011])</span>
                                <div className="flex flex-wrap gap-1.5">
                                    {['&', '|', '^', '<<', '>>'].map((op) => (
                                        <button
                                            key={op}
                                            type="button"
                                            onClick={() => {
                                                setPrecStep(0);
                                                setBitOp(op);
                                                pushLog(`Bitwise ${op}: evaluated to ${op === '&' ? 1 : op === '|' ? 7 : op === '^' ? 6 : op === '<<' ? 10 : 2}`);
                                            }}
                                            className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border ${
                                                bitOp === op && precStep === 0
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {op === '<<' ? '<< 1' : op === '>>' ? '>> 1' : op}
                                        </button>
                                    ))}
                                </div>

                                <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] space-y-2">
                                    <div className="flex items-center justify-between text-xs font-mono">
                                        <span>Result: <strong>{bitEval.label} = {bitEval.res}</strong></span>
                                        <span className="text-[#475569] dark:text-[#94A3B8]">Weights: 8 · 4 · 2 · 1</span>
                                    </div>
                                    <div className="grid grid-cols-4 gap-2">
                                        {to4Bit(bitEval.res).map((bit, idx) => (
                                            <div
                                                key={idx}
                                                className={`p-2 rounded-lg border text-center font-mono text-xs font-bold flex items-center justify-center gap-1 ${
                                                    bit === 1
                                                        ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#2DD4BF]/20 dark:border-[#2DD4BF] dark:text-[#5EEAD4]'
                                                        : 'bg-white dark:bg-[#111E22] border-[#E2E8F0] dark:border-[#1E2E33] text-[#94A3B8]'
                                                }`}
                                            >
                                                <Lightbulb className="w-3.5 h-3.5" />
                                                {bit}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#1E2E33] space-y-2.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold">Part B · Operator Precedence Reducer</span>
                                    <button
                                        type="button"
                                        onClick={() => setPrecStep((s) => (s + 1) % 3)}
                                        className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Evaluate Step-by-Step ({precStep}/2)
                                    </button>
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs">
                                    <div className="p-2.5 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400/30 dark:text-amber-300">
                                        {precStep === 0 && '2 + 3 * 4'}
                                        {precStep === 1 && '2 + (12)   [* wins first!]'}
                                        {precStep === 2 && '= 14'}
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF]/30 dark:text-[#5EEAD4]">
                                        {precStep === 0 && '(2 + 3) * 4'}
                                        {precStep === 1 && '(5) * 4    [( ) wins first!]'}
                                        {precStep === 2 && '= 20'}
                                    </div>
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Compact Operators & Precedence Quick-Reference Table */}
            <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2.5">
                    <Layers className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        C++ Operators &amp; Precedence Quick-Reference (Highest &rarr; Lowest)
                    </h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                <th className="py-2 px-3 font-semibold">Priority</th>
                                <th className="py-2 px-3 font-semibold">Category</th>
                                <th className="py-2 px-3 font-semibold">Operators</th>
                                <th className="py-2 px-3 font-semibold">Purpose</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                            {PRECEDENCE_ROWS.map((row) => (
                                <tr key={row.group} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                    <td className="py-1.5 px-3 font-mono font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">
                                        {row.rank}
                                    </td>
                                    <td className="py-1.5 px-3 font-semibold whitespace-nowrap">{row.group}</td>
                                    <td className="py-1.5 px-3 font-mono whitespace-nowrap">{row.ops}</td>
                                    <td className="py-1.5 px-3 text-[#475569] dark:text-[#94A3B8]">{row.note}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="rounded-2xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-slate-300 p-4 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1E2E33] pb-1.5 mb-1.5">
                    <span className="font-bold text-[#0F172A] dark:text-[#2DD4BF]">
                        &gt;_ C++ Module 2.5 Operator Evaluation Trace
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
