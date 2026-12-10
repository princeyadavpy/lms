import React, { useState } from 'react';
import {
    AlertTriangle,
    Calculator,
    Check,
    Copy,
    RefreshCw,
    ScanSearch,
    Sparkles,
    Terminal,
} from 'lucide-react';

const SPECIMENS = [
    {
        id: 'int',
        literal: '42',
        pyType: "<class 'int'>",
        isinstanceCheck: 'isinstance(42, int) -> True',
        badge: 'Whole Number (Unlimited Size)',
        analogy: 'Whole pizza slices — no decimal point.',
        note: 'Compare: 42 is an int (can do math), whereas "42" is a str (text)!',
    },
    {
        id: 'float',
        literal: '3.14',
        pyType: "<class 'float'>",
        isinstanceCheck: 'isinstance(3.14, float) -> True',
        badge: 'Decimal / Floating-Point',
        analogy: 'Exact weight on a digital kitchen scale.',
        note: 'Even 10 / 2 becomes 5.0 (float) in Python 3.',
    },
    {
        id: 'complex',
        literal: '2 + 5j',
        pyType: "<class 'complex'>",
        isinstanceCheck: 'isinstance(2 + 5j, complex) -> True',
        badge: 'Real + Imaginary (j)',
        analogy: '2D coordinates for science & signal math.',
        note: 'Python uses j (not i) for the imaginary unit!',
    },
    {
        id: 'str',
        literal: '"Python"',
        pyType: "<class 'str'>",
        isinstanceCheck: 'isinstance("Python", str) -> True',
        badge: 'Text Sequence',
        analogy: 'A string of letter beads inside quotes.',
        note: '"42" + "1" glues text into "421" instead of 43.',
    },
    {
        id: 'bool',
        literal: 'True',
        pyType: "<class 'bool'>",
        isinstanceCheck: 'isinstance(True, bool) -> True',
        badge: 'Logical Flag (True / False)',
        analogy: 'A light switch: either ON (True) or OFF (False).',
        note: 'Capital T and F are required! Subclass of int (True == 1).',
    },
    {
        id: 'none',
        literal: 'None',
        pyType: "<class 'NoneType'>",
        isinstanceCheck: 'val is None -> True',
        badge: 'Empty / Missing Value',
        analogy: 'An empty plate — NOT zero (0) and NOT ""!',
        note: 'Used when a function has nothing to return yet.',
    },
];

const NUMBER_PRESETS = [
    { label: 'a=10, b=2', a: 10, b: 2 },
    { label: 'a=7, b=3', a: 7, b: 3 },
    { label: 'a=5.0, b=2', a: 5.0, b: 2 },
];

const OPERATORS = [
    { op: '+', name: 'Add' },
    { op: '-', name: 'Sub' },
    { op: '*', name: 'Mul' },
    { op: '/', name: 'True Div' },
    { op: '//', name: 'Floor Div' },
    { op: '%', name: 'Mod' },
    { op: '**', name: 'Power' },
];

const CAST_INPUTS = [
    { id: 'str25', label: '"25"', kind: 'str' },
    { id: 'flt999', label: '9.99', kind: 'float' },
    { id: 'zero', label: '0', kind: 'int' },
    { id: 'one', label: '1', kind: 'int' },
    { id: 'hello', label: '"hello"', kind: 'str' },
];

const QUICK_REF_ROWS = [
    { type: 'int / float', detail: 'Whole numbers (42) vs. decimals (3.14); / always returns float' },
    { type: 'complex', detail: 'Real + imaginary using j (e.g., 3 + 4j -> .real, .imag, abs())' },
    { type: 'str / bool', detail: 'Quoted text ("42") vs. True/False flags' },
    { type: 'NoneType', detail: 'None represents absence of a value (not 0 or "")' },
    { type: 'type() / cast', detail: 'type(x) inspects type; int(), float(), str(), bool() convert' },
];

function computeMath(a, b, op) {
    if (op === '+') return { val: String(a + b), pyType: Number.isInteger(a) && Number.isInteger(b) ? 'int' : 'float' };
    if (op === '-') return { val: String(a - b), pyType: Number.isInteger(a) && Number.isInteger(b) ? 'int' : 'float' };
    if (op === '*') return { val: String(a * b), pyType: Number.isInteger(a) && Number.isInteger(b) ? 'int' : 'float' };
    if (op === '/') {
        const res = a / b;
        return { val: Number.isInteger(res) ? `${res}.0` : String(Number(res.toFixed(4))), pyType: 'float' };
    }
    if (op === '//') {
        const res = Math.floor(a / b);
        return { val: Number.isInteger(a) && Number.isInteger(b) ? String(res) : `${res}.0`, pyType: Number.isInteger(a) && Number.isInteger(b) ? 'int' : 'float' };
    }
    if (op === '%') {
        const res = a % b;
        return { val: String(res), pyType: Number.isInteger(a) && Number.isInteger(b) ? 'int' : 'float' };
    }
    const pow = a ** b;
    return { val: String(pow), pyType: Number.isInteger(a) && Number.isInteger(b) ? 'int' : 'float' };
}

function castValue(inputId, targetType) {
    if (targetType === 'int') {
        if (inputId === 'str25') return { ok: true, out: '25', note: 'Parsed text "25" into integer 25.' };
        if (inputId === 'flt999') return { ok: true, out: '9', note: 'int(9.99) chops off .99 (truncates, does NOT round!).' };
        if (inputId === 'zero') return { ok: true, out: '0', note: 'Already integer 0.' };
        if (inputId === 'one') return { ok: true, out: '1', note: 'Already integer 1.' };
        return { ok: false, out: "ValueError: invalid literal for int() with base 10: 'hello'", note: 'Letters cannot become an int!' };
    }
    if (targetType === 'float') {
        if (inputId === 'str25') return { ok: true, out: '25.0', note: 'Converted "25" -> 25.0.' };
        if (inputId === 'flt999') return { ok: true, out: '9.99', note: 'Already float 9.99.' };
        if (inputId === 'zero') return { ok: true, out: '0.0', note: 'Converted 0 -> 0.0.' };
        if (inputId === 'one') return { ok: true, out: '1.0', note: 'Converted 1 -> 1.0.' };
        return { ok: false, out: "ValueError: could not convert string to float: 'hello'", note: 'Non-numeric text cannot become a float!' };
    }
    if (targetType === 'str') {
        const map = { str25: '"25"', flt999: '"9.99"', zero: '"0"', one: '"1"', hello: '"hello"' };
        return { ok: true, out: map[inputId], note: 'str() wraps ANY value safely into text.' };
    }
    const isTruthy = inputId !== 'zero';
    return {
        ok: true,
        out: isTruthy ? 'True' : 'False',
        note: isTruthy ? 'Non-zero numbers & non-empty strings are Truthy (True).' : '0, 0.0, "", and None are Falsy (False).',
    };
}

export default function PythonDataTypesNumbersVisualizer() {
    const [activeTab, setActiveTab] = useState('zoo'); // 'zoo' | 'numbers' | 'casting'
    const [copied, setCopied] = useState(false);

    // Tab 1: Data Type Zoo
    const [selectedSpecimen, setSelectedSpecimen] = useState(SPECIMENS[0]);
    const [compareQuote, setCompareQuote] = useState(false);

    // Tab 2: Number Lab
    const [numPair, setNumPair] = useState(NUMBER_PRESETS[0]);
    const [selectedOp, setSelectedOp] = useState('/');
    const [numberTrap, setNumberTrap] = useState(null); // null | 'bigint' | 'float' | 'complex'

    // Tab 3: Casting Machine
    const [castInput, setCastInput] = useState(CAST_INPUTS[1]); // 9.99
    const [castTarget, setCastTarget] = useState('int');
    const [stringGlueMode, setStringGlueMode] = useState(false);
    const [castTrap, setCastTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Data Type Zoo ready! Click any specimen to scan it with type() & isinstance().',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const mathResult = computeMath(numPair.a, numPair.b, selectedOp);
    const castResult = castTrap
        ? { ok: false, out: "ValueError: invalid literal for int() with base 10: 'abc'", note: "You can't turn letters into a math number!" }
        : castValue(castInput.id, castTarget);

    const codeLines = (() => {
        if (activeTab === 'zoo') {
            return compareQuote
                ? [
                      '# Number 42 vs. String "42"',
                      'num = 42',
                      'txt = "42"',
                      'print(type(num), type(txt))  # <class \'int\'> <class \'str\'>',
                      'print(num + 1, txt + "1")    # 43  421',
                  ]
                : [
                      '# Python Data Type Scanner',
                      `val = ${selectedSpecimen.literal}`,
                      'print(type(val))',
                      `# -> ${selectedSpecimen.pyType}`,
                      `# ${selectedSpecimen.isinstanceCheck}`,
                  ];
        }
        if (activeTab === 'numbers') {
            if (numberTrap === 'bigint') {
                return [
                    '# 1. Unlimited Big Integers (No overflow!)',
                    'huge = 10 ** 40',
                    'print(huge)',
                    'print(type(huge))  # <class \'int\'>',
                ];
            }
            if (numberTrap === 'float') {
                return [
                    '# 2. Binary Float Approximation Mystery',
                    'print(0.1 + 0.2)           # 0.30000000000000004',
                    'print(0.1 + 0.2 == 0.3)    # False!',
                    'print(round(0.1 + 0.2, 2)) # 0.3 (Fixed!)',
                ];
            }
            if (numberTrap === 'complex') {
                return [
                    '# 3. Complex Numbers (uses j, not i!)',
                    'z = 3 + 4j',
                    'print(z.real, z.imag)  # 3.0 4.0',
                    'print(abs(z))          # 5.0',
                ];
            }
            return [
                '# Number & Operator Lab',
                `a, b = ${numPair.a}, ${numPair.b}`,
                `result = a ${selectedOp} b`,
                `print(result, type(result))  # ${mathResult.val} <class '${mathResult.pyType}'>`,
            ];
        }
        if (castTrap) {
            return [
                '# Crash Trap: Invalid int() Conversion',
                'age = int("abc")',
                "# ValueError: invalid literal for int() with base 10: 'abc'",
            ];
        }
        if (stringGlueMode) {
            return [
                '# String Gluing vs. Math Addition',
                'print("10" + "5")           # "105" (glued text!)',
                'print(int("10") + int("5")) # 15 (real math!)',
            ];
        }
        return [
            '# Type-Casting Shape-Shifter',
            `raw = ${castInput.label}`,
            `converted = ${castTarget}(raw)`,
            `print(converted)  # ${castResult.ok ? castResult.out : 'ValueError!'}`,
        ];
    })();

    const activeLine = (() => {
        if (activeTab === 'zoo') return compareQuote ? 4 : 3;
        if (activeTab === 'numbers') return numberTrap ? 2 : 3;
        if (castTrap) return 2;
        if (stringGlueMode) return 3;
        return 3;
    })();

    const isErrorLine = activeTab === 'casting' && (!castResult.ok || castTrap);

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 2.2
                    </span>
                    {[
                        { id: 'zoo', label: '1. Python Data Type Zoo & type() Scanner', icon: <ScanSearch className="w-3.5 h-3.5" /> },
                        { id: 'numbers', label: '2. Number Lab: int, float, complex & Math Traps', icon: <Calculator className="w-3.5 h-3.5" /> },
                        { id: 'casting', label: '3. Type Casting Machine (int(), float(), str())', icon: <RefreshCw className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setNumberTrap(null);
                                setCastTrap(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ datatypes_numbers.py</span>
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
                    {activeTab === 'zoo' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <span className="text-xs font-semibold text-[#134E4A] dark:text-[#2DD4BF]">
                                    Click Any Specimen to Scan with type():
                                </span>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !compareQuote;
                                        setCompareQuote(next);
                                        appendTrace(
                                            next
                                                ? 'Compared 42 (int: 42+1=43) vs. "42" (str: "42"+"1"="421")!'
                                                : `Scanned ${selectedSpecimen.literal} -> ${selectedSpecimen.pyType}`
                                        );
                                    }}
                                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                                        compareQuote
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                            : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    {compareQuote ? 'Back to Zoo Scanner' : 'Compare 42 vs. "42"'}
                                </button>
                            </div>

                            <div className="grid grid-cols-3 sm:grid-cols-6 gap-1.5 mb-2.5">
                                {SPECIMENS.map((sp) => (
                                    <button
                                        key={sp.id}
                                        type="button"
                                        onClick={() => {
                                            setCompareQuote(false);
                                            setSelectedSpecimen(sp);
                                            appendTrace(`type(${sp.literal}) -> ${sp.pyType}`);
                                        }}
                                        className={`px-2 py-2 rounded-lg text-xs font-mono font-bold border transition-all ${
                                            !compareQuote && selectedSpecimen.id === sp.id
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-slate-50 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {sp.literal}
                                    </button>
                                ))}
                            </div>

                            {compareQuote ? (
                                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                                    <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5">
                                        <div className="font-bold">42 (int)</div>
                                        <div className="mt-1">42 + 1 = 43 (Real Math)</div>
                                    </div>
                                    <div className="rounded-lg border border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300 p-2.5">
                                        <div className="font-bold">&quot;42&quot; (str)</div>
                                        <div className="mt-1">&quot;42&quot; + &quot;1&quot; = &quot;421&quot; (Glued Text!)</div>
                                    </div>
                                </div>
                            ) : (
                                <div className="rounded-xl border border-[#047857] bg-[#ECFDF5] dark:bg-[#0D181B] dark:border-[#2DD4BF] p-3 text-xs space-y-1">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <span className="font-mono font-bold text-sm text-[#047857] dark:text-[#2DD4BF]">
                                            {selectedSpecimen.pyType}
                                        </span>
                                        <span className="px-2 py-0.5 rounded-full text-[11px] font-mono bg-white/80 dark:bg-[#111E22] border border-[#047857]/30">
                                            {selectedSpecimen.badge}
                                        </span>
                                    </div>
                                    <div className="text-[#0F172A] dark:text-slate-200">
                                        <strong>Analogy:</strong> {selectedSpecimen.analogy}
                                    </div>
                                    <div className="font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                        {selectedSpecimen.isinstanceCheck} • {selectedSpecimen.note}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'numbers' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-1.5 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {NUMBER_PRESETS.map((p) => (
                                        <button
                                            key={p.label}
                                            type="button"
                                            onClick={() => {
                                                setNumberTrap(null);
                                                setNumPair(p);
                                                const r = computeMath(p.a, p.b, selectedOp);
                                                appendTrace(`${p.a} ${selectedOp} ${p.b} = ${r.val} (${r.pyType})`);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold ${
                                                !numberTrap && numPair.label === p.label
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex flex-wrap gap-1">
                                    {[
                                        { id: 'bigint', label: '10**40' },
                                        { id: 'float', label: '0.1+0.2 Trap' },
                                        { id: 'complex', label: '3+4j' },
                                    ].map((t) => (
                                        <button
                                            key={t.id}
                                            type="button"
                                            onClick={() => {
                                                setNumberTrap(t.id);
                                                appendTrace(
                                                    t.id === 'bigint'
                                                        ? '10 ** 40 -> 41-digit int with ZERO overflow!'
                                                        : t.id === 'float'
                                                        ? '0.1 + 0.2 -> 0.30000000000000004 (use round(..., 2)!)'
                                                        : 'z = 3 + 4j -> z.real=3.0, z.imag=4.0, abs(z)=5.0'
                                                );
                                            }}
                                            className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-mono font-semibold ${
                                                numberTrap === t.id
                                                    ? 'bg-amber-500 text-white'
                                                    : 'bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/30'
                                            }`}
                                        >
                                            <Sparkles className="w-3 h-3" /> {t.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-1.5 mb-2.5">
                                {OPERATORS.map((item) => (
                                    <button
                                        key={item.op}
                                        type="button"
                                        onClick={() => {
                                            setNumberTrap(null);
                                            setSelectedOp(item.op);
                                            const r = computeMath(numPair.a, numPair.b, item.op);
                                            appendTrace(`${numPair.a} ${item.op} ${numPair.b} = ${r.val} (<class '${r.pyType}'>)`);
                                        }}
                                        className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border ${
                                            !numberTrap && selectedOp === item.op
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-50 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {item.op} <span className="font-sans font-normal opacity-80">{item.name}</span>
                                    </button>
                                ))}
                            </div>

                            {numberTrap === 'bigint' ? (
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5 text-xs font-mono break-all">
                                    <strong>10 ** 40 =</strong> 10000000000000000000000000000000000000000 (41 digits — zero overflow!)
                                </div>
                            ) : numberTrap === 'float' ? (
                                <div className="rounded-lg border border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300 p-2.5 text-xs font-mono">
                                    <strong>0.1 + 0.2 = 0.30000000000000004</strong> — Binary computers approximate base-10 decimals; use <code>round(0.1 + 0.2, 2)</code> for <code>0.3</code>!
                                </div>
                            ) : numberTrap === 'complex' ? (
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5 text-xs font-mono">
                                    <strong>z = 3 + 4j</strong> → z.real = 3.0 | z.imag = 4.0 | abs(z) = 5.0 (Python uses <code>j</code>, not <code>i</code>!)
                                </div>
                            ) : (
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5 text-xs font-mono flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-sm font-bold">
                                        {numPair.a} {selectedOp} {numPair.b} = {mathResult.val}
                                    </span>
                                    <span className="px-2 py-0.5 rounded bg-white/80 dark:bg-[#0D181B]">
                                        type: &lt;class &apos;{mathResult.pyType}&apos;&gt;
                                    </span>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'casting' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {CAST_INPUTS.map((inp) => (
                                        <button
                                            key={inp.id}
                                            type="button"
                                            onClick={() => {
                                                setCastTrap(false);
                                                setStringGlueMode(false);
                                                setCastInput(inp);
                                                const r = castValue(inp.id, castTarget);
                                                appendTrace(`${castTarget}(${inp.label}) -> ${r.out}`);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold ${
                                                !castTrap && !stringGlueMode && castInput.id === inp.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {inp.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setCastTrap(false);
                                            setStringGlueMode((s) => !s);
                                            appendTrace('"10" + "5" = "105" vs. int("10") + int("5") = 15!');
                                        }}
                                        className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                            stringGlueMode
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        &quot;10&quot;+&quot;5&quot;
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setStringGlueMode(false);
                                            setCastTrap(true);
                                            appendTrace("int('abc') -> ValueError: invalid literal for int()!");
                                        }}
                                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30"
                                    >
                                        <AlertTriangle className="w-3 h-3" /> int(&quot;abc&quot;)
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-1.5 mb-2.5">
                                {['int', 'float', 'str', 'bool'].map((fn) => (
                                    <button
                                        key={fn}
                                        type="button"
                                        onClick={() => {
                                            setCastTrap(false);
                                            setStringGlueMode(false);
                                            setCastTarget(fn);
                                            const r = castValue(castInput.id, fn);
                                            appendTrace(`${fn}(${castInput.label}) -> ${r.out}`);
                                        }}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border ${
                                            !castTrap && !stringGlueMode && castTarget === fn
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-50 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {fn}()
                                    </button>
                                ))}
                            </div>

                            {stringGlueMode ? (
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5 text-xs font-mono">
                                    <strong>&quot;10&quot; + &quot;5&quot; = &quot;105&quot;</strong> (text glued) vs.{' '}
                                    <strong>int(&quot;10&quot;) + int(&quot;5&quot;) = 15</strong> (real math!)
                                </div>
                            ) : (
                                <div
                                    className={`rounded-lg border p-2.5 text-xs font-mono ${
                                        castResult.ok
                                            ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                            : 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                    }`}
                                >
                                    <div className="font-bold">
                                        {castTrap ? 'int("abc")' : `${castTarget}(${castInput.label})`} → {castResult.out}
                                    </div>
                                    <div className="mt-1 opacity-90">{castResult.note}</div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Data Type</th>
                                    <th className="px-3 py-1.5 font-semibold">Key Rule</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.type}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.type}</td>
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
