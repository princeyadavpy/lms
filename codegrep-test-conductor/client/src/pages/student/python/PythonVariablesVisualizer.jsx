import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowLeftRight,
    Check,
    CheckCircle2,
    Copy,
    Layers,
    Play,
    RotateCcw,
    ShieldCheck,
    Tag,
    Terminal,
    XCircle,
} from 'lucide-react';

const PYTHON_KEYWORDS = new Set([
    'False', 'None', 'True', 'and', 'as', 'assert', 'async', 'await',
    'break', 'class', 'continue', 'def', 'del', 'elif', 'else', 'except',
    'finally', 'for', 'from', 'global', 'if', 'import', 'in', 'is',
    'lambda', 'nonlocal', 'not', 'or', 'pass', 'raise', 'return', 'try',
    'while', 'with', 'yield',
]);

const QUICK_REF_ROWS = [
    { concept: '= vs ==', detail: '= assigns a name-tag to a value; == compares two values' },
    { concept: 'Dynamic Rebinding', detail: 'x = 10 then x = "Max" moves tag x to a new object' },
    { concept: 'Shared Reference', detail: 'a = b = 100 attaches both tags to the same 100 object' },
    { concept: '1-Line Swap', detail: 'left, right = right, left swaps without a temp variable' },
    { concept: 'snake_case & Rules', detail: 'Start with a-z or _; no spaces, hyphens, or keywords' },
];

const TEST_CHIPS = ['user_age', '2fast', 'my-score', 'class', '_secret', 'Total'];

function validateVarName(raw) {
    const name = raw.trim();
    if (!name) {
        return { valid: false, reason: 'Type a variable name to test it!' };
    }
    if (PYTHON_KEYWORDS.has(name)) {
        return {
            valid: false,
            reason: `SyntaxError: '${name}' is a reserved Python keyword.`,
        };
    }
    if (/^\d/.test(name)) {
        return {
            valid: false,
            reason: 'SyntaxError: Variable names cannot start with a digit (0-9).',
        };
    }
    if (name.includes('-')) {
        return {
            valid: false,
            reason: 'SyntaxError: Hyphens (-) look like subtraction! Use underscore (_) instead.',
        };
    }
    if (/\s/.test(name)) {
        return {
            valid: false,
            reason: 'SyntaxError: Spaces are not allowed in variable names. Use snake_case.',
        };
    }
    if (!/^[A-Za-z_][A-Za-z0-9_]*$/.test(name)) {
        return {
            valid: false,
            reason: 'SyntaxError: Only letters (A-Z, a-z), digits (0-9), and underscores (_) are allowed.',
        };
    }
    const isPep8 = /^[a-z_][a-z0-9_]*$/.test(name);
    return {
        valid: true,
        isPep8,
        reason: isPep8
            ? 'Valid Python Name! Follows PEP 8 snake_case best practice.'
            : 'Valid Python Name! (Tip: Python prefers lowercase snake_case over uppercase.)',
    };
}

export default function PythonVariablesVisualizer() {
    const [activeTab, setActiveTab] = useState('memory'); // 'memory' | 'multi' | 'naming'
    const [copied, setCopied] = useState(false);

    // Tab 1: Sticky Name-Tags in RAM
    const [ramStep, setRamStep] = useState(1); // 1: score=10, 2: backup=score, 3: score="Max"
    const [nameErrorTrap, setNameErrorTrap] = useState(false);

    // Tab 2: Multi-Assignment & 1-Line Swap
    const [multiMode, setMultiMode] = useState('chained'); // 'chained' | 'unpack' | 'swap'
    const [unpackTrap, setUnpackTrap] = useState(false);
    const [swapItems, setSwapItems] = useState({ left: '🍎', right: '🍌', swapped: false });

    // Tab 3: Variable Name Validator
    const [testName, setTestName] = useState('user_age');
    const [showCaseProof, setShowCaseProof] = useState(true);

    const [traceLogs, setTraceLogs] = useState([
        'RAM ready! Variables are sticky name-tags attached to value bubbles.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const nameCheck = validateVarName(testName);

    const codeLines = (() => {
        if (activeTab === 'memory') {
            return [
                'score = 10            # Tag "score" -> bubble 10 (0x101)',
                'backup = score        # Tag "backup" -> SAME bubble (0x101)',
                'print(id(score) == id(backup))  # True',
                'score = "Max"         # Re-stick "score" -> "Max" (0x202)',
                'print(score, backup)  # Max 10',
                ...(nameErrorTrap ? ['print(unknown_var)    # NameError! Not defined yet'] : []),
            ];
        }
        if (activeTab === 'multi') {
            if (multiMode === 'chained') {
                return [
                    '# 1. Chained Assignment (all tags -> same object)',
                    'a = b = c = 100',
                    'print(a, b, c)        # 100 100 100',
                    'print(id(a) == id(b) == id(c))  # True',
                ];
            }
            if (multiMode === 'unpack') {
                return unpackTrap
                    ? [
                          '# Too Many Values Trap!',
                          'x, y = 1, 2, 3',
                          '# ValueError: too many values to unpack (expected 2)',
                      ]
                    : [
                          '# 2. Tuple Unpacking Assignment',
                          'name, age, city = "Anshul", 21, "Shimla"',
                          'print(name, age, city)',
                      ];
            }
            return [
                '# 3. 1-Line Swap (No temp variable needed!)',
                `left, right = "${swapItems.swapped ? '🍌' : '🍎'}", "${swapItems.swapped ? '🍎' : '🍌'}"`,
                'left, right = right, left',
                `print(left, right)    # ${swapItems.left} ${swapItems.right}`,
            ];
        }
        return [
            '# Variable Naming Rules & Case Sensitivity',
            `${nameCheck.valid ? testName.trim() : `# INVALID: ${testName.trim() || 'empty'}`} = 42`,
            'age = 20',
            'Age = 99              # Different tag! Python is case-sensitive',
            'print(age, Age)       # 20 99',
        ];
    })();

    const activeLine = (() => {
        if (activeTab === 'memory') {
            if (nameErrorTrap) return 6;
            if (ramStep === 1) return 1;
            if (ramStep === 2) return 2;
            return 4;
        }
        if (activeTab === 'multi') {
            if (multiMode === 'unpack' && unpackTrap) return 2;
            if (multiMode === 'swap') return 3;
            return 2;
        }
        return nameCheck.valid ? 2 : 2;
    })();

    const isErrorLine =
        (activeTab === 'memory' && nameErrorTrap) ||
        (activeTab === 'multi' && multiMode === 'unpack' && unpackTrap) ||
        (activeTab === 'naming' && !nameCheck.valid);

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const runMemoryStep = (step) => {
        setNameErrorTrap(false);
        setRamStep(step);
        if (step === 1) appendTrace('score = 10 -> Created bubble 10 (0x101) with tag `score`.');
        if (step === 2) appendTrace('backup = score -> Attached `backup` to 0x101. id(score) == id(backup) is True!');
        if (step === 3) appendTrace('score = "Max" -> Moved `score` to "Max" (0x202). `backup` stayed on 10!');
    };

    const handleSwap = () => {
        setUnpackTrap(false);
        setMultiMode('swap');
        setSwapItems((prev) => {
            const next = { left: prev.right, right: prev.left, swapped: !prev.swapped };
            appendTrace(`left, right = right, left -> Swapped in 1 line! left=${next.left}, right=${next.right}`);
            return next;
        });
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 2.1
                    </span>
                    {[
                        { id: 'memory', label: '1. Name-Tag Memory Playground (x = 10)', icon: <Tag className="w-3.5 h-3.5" /> },
                        { id: 'multi', label: '2. Reassignment, Swapping & Multiple Assignment', icon: <Layers className="w-3.5 h-3.5" /> },
                        { id: 'naming', label: '3. Variable Naming Rules & Traps Checker', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setNameErrorTrap(false);
                                setUnpackTrap(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ variables_lab.py</span>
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

                {/* Right Panel: Interactive Play & Learn Stage */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'memory' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => runMemoryStep(1)}
                                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                                            ramStep === 1 && !nameErrorTrap
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        <Play className="w-3 h-3" /> 1. score = 10
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => runMemoryStep(2)}
                                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                                            ramStep === 2 && !nameErrorTrap
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        2. backup = score
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => runMemoryStep(3)}
                                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                                            ramStep === 3 && !nameErrorTrap
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        3. score = &quot;Max&quot;
                                    </button>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setNameErrorTrap(true);
                                            appendTrace("NameError: name 'unknown_var' is not defined!");
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30"
                                    >
                                        <AlertTriangle className="w-3 h-3" /> Trap: unknown_var
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => runMemoryStep(1)}
                                        title="Reset RAM"
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] hover:bg-slate-100 dark:hover:bg-[#0D181B]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* RAM Bubbles */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div className="rounded-xl border-2 border-[#047857] bg-[#ECFDF5] dark:bg-[#0D181B] dark:border-[#2DD4BF] p-3">
                                    <div className="flex items-center justify-between text-[11px] font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        <span>RAM Bubble • int</span>
                                        <span>id(): 0x101</span>
                                    </div>
                                    <div className="my-2 text-center font-mono text-2xl font-bold">10</div>
                                    <div className="flex flex-wrap gap-1.5 justify-center">
                                        {ramStep < 3 && (
                                            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]">
                                                🏷️ score
                                            </span>
                                        )}
                                        {ramStep >= 2 && (
                                            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]">
                                                🏷️ backup
                                            </span>
                                        )}
                                    </div>
                                </div>

                                <div
                                    className={`rounded-xl border-2 p-3 transition-all ${
                                        ramStep === 3
                                            ? 'border-[#047857] bg-[#ECFDF5] dark:bg-[#0D181B] dark:border-[#2DD4BF]'
                                            : 'border-dashed border-[#E2E8F0] dark:border-[#1E2E33] opacity-50'
                                    }`}
                                >
                                    <div className="flex items-center justify-between text-[11px] font-mono text-slate-500 dark:text-slate-400">
                                        <span>RAM Bubble • str</span>
                                        <span>id(): 0x202</span>
                                    </div>
                                    <div className="my-2 text-center font-mono text-2xl font-bold">
                                        {ramStep === 3 ? '"Max"' : '—'}
                                    </div>
                                    <div className="flex justify-center">
                                        {ramStep === 3 ? (
                                            <span className="px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]">
                                                🏷️ score (re-stuck!)
                                            </span>
                                        ) : (
                                            <span className="text-[11px] text-slate-400">Waiting for reassignment...</span>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div
                                className={`mt-2.5 rounded-lg border p-2 text-xs font-mono ${
                                    nameErrorTrap
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#E2E8F0] bg-slate-50 text-[#475569] dark:border-[#1E2E33] dark:bg-[#0D181B] dark:text-[#94A3B8]'
                                }`}
                            >
                                {nameErrorTrap
                                    ? "❌ NameError: name 'unknown_var' is not defined — You tried reading a name-tag before creating it!"
                                    : ramStep === 2
                                    ? '✅ id(score) == id(backup) -> True! Both sticky tags point to the exact same 10 bubble (0x101).'
                                    : ramStep === 3
                                    ? '✅ Rebinding moved `score` to "Max" (0x202). `backup` safely stayed on 10 (0x101)!'
                                    : '💡 Think of variables as sticky name-tags on objects in RAM—not rigid boxes!'}
                            </div>
                        </div>
                    )}

                    {activeTab === 'multi' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {[
                                        { id: 'chained', label: '1. Chained (a = b = c = 100)' },
                                        { id: 'unpack', label: '2. Unpack (name, age, city)' },
                                    ].map((btn) => (
                                        <button
                                            key={btn.id}
                                            type="button"
                                            onClick={() => {
                                                setMultiMode(btn.id);
                                                setUnpackTrap(false);
                                                appendTrace(
                                                    btn.id === 'chained'
                                                        ? 'a = b = c = 100 -> All 3 tags share 0x301!'
                                                        : 'name, age, city = "Anshul", 21, "Shimla" -> Unpacked 3 values!'
                                                );
                                            }}
                                            className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                                                multiMode === btn.id && !unpackTrap
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {btn.label}
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={handleSwap}
                                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                                            multiMode === 'swap'
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        <ArrowLeftRight className="w-3.5 h-3.5" /> 3. Swap (left, right)
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setMultiMode('unpack');
                                        setUnpackTrap(true);
                                        appendTrace('ValueError: too many values to unpack (expected 2)!');
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30"
                                >
                                    <AlertTriangle className="w-3 h-3" /> Unpack Trap
                                </button>
                            </div>

                            {multiMode === 'chained' && (
                                <div className="rounded-xl border-2 border-[#047857] bg-[#ECFDF5] dark:bg-[#0D181B] dark:border-[#2DD4BF] p-3 text-center">
                                    <div className="text-[11px] font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        Single Shared Object in RAM • id(): 0x301
                                    </div>
                                    <div className="my-2 font-mono text-2xl font-bold">100</div>
                                    <div className="flex flex-wrap justify-center gap-2">
                                        {['a', 'b', 'c'].map((tag) => (
                                            <span
                                                key={tag}
                                                className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                            >
                                                🏷️ {tag}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {multiMode === 'unpack' && !unpackTrap && (
                                <div className="grid grid-cols-3 gap-2">
                                    {[
                                        { k: 'name', v: '"Anshul"' },
                                        { k: 'age', v: '21' },
                                        { k: 'city', v: '"Shimla"' },
                                    ].map((item) => (
                                        <div
                                            key={item.k}
                                            className="rounded-xl border border-[#047857] bg-[#ECFDF5] dark:bg-[#0D181B] dark:border-[#2DD4BF] p-2.5 text-center"
                                        >
                                            <div className="text-[11px] font-mono font-bold text-[#047857] dark:text-[#2DD4BF]">
                                                🏷️ {item.k}
                                            </div>
                                            <div className="mt-1 font-mono text-sm font-bold">{item.v}</div>
                                        </div>
                                    ))}
                                </div>
                            )}

                            {multiMode === 'unpack' && unpackTrap && (
                                <div className="rounded-xl border border-rose-400 bg-rose-50 dark:bg-rose-500/15 p-3 text-xs font-mono text-rose-800 dark:text-rose-300">
                                    ❌ <span className="font-bold">ValueError: too many values to unpack (expected 2)</span>
                                    <div className="mt-1">
                                        2 variables (`x, y`) cannot catch 3 values (`1, 2, 3`)! Counts on both sides must match.
                                    </div>
                                </div>
                            )}

                            {multiMode === 'swap' && (
                                <div className="grid grid-cols-2 gap-3">
                                    <div className="rounded-xl border border-[#047857] bg-[#ECFDF5] dark:bg-[#0D181B] dark:border-[#2DD4BF] p-3 text-center">
                                        <div className="text-xs font-mono font-bold text-[#047857] dark:text-[#2DD4BF]">🏷️ left</div>
                                        <div className="text-3xl my-1">{swapItems.left}</div>
                                    </div>
                                    <div className="rounded-xl border border-[#047857] bg-[#ECFDF5] dark:bg-[#0D181B] dark:border-[#2DD4BF] p-3 text-center">
                                        <div className="text-xs font-mono font-bold text-[#047857] dark:text-[#2DD4BF]">🏷️ right</div>
                                        <div className="text-3xl my-1">{swapItems.right}</div>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'naming' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center gap-2 mb-2.5">
                                <input
                                    type="text"
                                    value={testName}
                                    onChange={(e) => {
                                        const val = e.target.value;
                                        setTestName(val);
                                        const res = validateVarName(val);
                                        appendTrace(`Tested '${val}': ${res.valid ? 'Valid Python Name' : res.reason}`);
                                    }}
                                    placeholder="Type any variable name..."
                                    className="flex-1 min-w-[160px] px-3 py-1.5 rounded-lg text-xs font-mono border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] focus:outline-none focus:ring-2 focus:ring-[#134E4A] dark:focus:ring-[#2DD4BF]"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowCaseProof((s) => !s)}
                                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    {showCaseProof ? 'Hide age vs Age' : 'Show age vs Age'}
                                </button>
                            </div>

                            <div className="flex flex-wrap gap-1.5 mb-2.5">
                                {TEST_CHIPS.map((chip) => (
                                    <button
                                        key={chip}
                                        type="button"
                                        onClick={() => {
                                            setTestName(chip);
                                            const res = validateVarName(chip);
                                            appendTrace(`Chip '${chip}': ${res.valid ? 'Valid' : res.reason}`);
                                        }}
                                        className={`px-2.5 py-1 rounded-full text-xs font-mono border ${
                                            testName === chip
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-slate-50 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {chip}
                                    </button>
                                ))}
                            </div>

                            <div
                                className={`rounded-lg border p-2.5 text-xs font-mono flex items-start gap-2 ${
                                    nameCheck.valid
                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                        : 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                }`}
                            >
                                {nameCheck.valid ? (
                                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                                ) : (
                                    <XCircle className="w-4 h-4 shrink-0 mt-0.5" />
                                )}
                                <span>{nameCheck.reason}</span>
                            </div>

                            {showCaseProof && (
                                <div className="mt-2.5 grid grid-cols-2 gap-2 text-xs font-mono">
                                    <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2">
                                        <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">age</span> = 20 (Tag #1)
                                    </div>
                                    <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2">
                                        <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">Age</span> = 99 (Tag #2 — Separate!)
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Variable Rule</th>
                                    <th className="px-3 py-1.5 font-semibold">How Python Handles It</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.concept}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.concept}</td>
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
