import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Eye,
    Scale,
    ShieldAlert,
    Terminal,
    ToggleRight,
} from 'lucide-react';

const SCALE_PRESETS = [
    { id: '10_10', label: '10 vs 10', aLit: '10', bLit: '10', aVal: 10, bVal: 10, kind: 'num' },
    { id: '15_8', label: '15 vs 8', aLit: '15', bLit: '8', aVal: 15, bVal: 8, kind: 'num' },
    { id: 'str_ab', label: '"apple" vs "banana"', aLit: '"apple"', bLit: '"banana"', aVal: 'apple', bVal: 'banana', kind: 'str' },
    { id: 'mix_5', label: '5 vs "5"', aLit: '5', bLit: '"5"', aVal: 5, bVal: '5', kind: 'mixed' },
];

const COMPARE_OPS = ['==', '!=', '<', '>', '<=', '>='];

const TRUTHY_FALSY_CHIPS = [
    { id: 'zero', label: '0', truthy: false, note: 'Zero (0 or 0.0) is always Falsy.' },
    { id: 'empty_str', label: '""', truthy: false, note: 'Empty string "" has 0 characters -> Falsy.' },
    { id: 'empty_list', label: '[]', truthy: false, note: 'Empty list [] has 0 items -> Falsy.' },
    { id: 'none', label: 'None', truthy: false, note: 'None represents absence of value -> Falsy.' },
    { id: 'false_kw', label: 'False', truthy: false, note: 'Boolean False itself -> Falsy.' },
    { id: 'num42', label: '42', truthy: true, note: 'Any non-zero number is Truthy.' },
    { id: 'hi_str', label: '"Hi"', truthy: true, note: 'Non-empty string is Truthy.' },
    { id: 'str_false', label: '"False"', truthy: true, note: 'Surprise! "False" has 5 letters inside quotes -> Truthy!' },
    { id: 'list_zero', label: '[0]', truthy: true, note: 'List [0] has 1 item inside, so it is non-empty -> Truthy!' },
];

const QUICK_REF_ROWS = [
    { op: 'True / False', detail: 'Capitalized keywords; lowercase true/false raises NameError' },
    { op: '== vs !=', detail: 'Tests value equality (==) or inequality (!=)' },
    { op: '<, >, <=, >=', detail: 'Ordering comparison (cannot mix int and str with < or >)' },
    { op: 'bool(x)', detail: '0, "", [], None, False are Falsy; non-empty values are Truthy' },
    { op: 'is vs == & Chaining', detail: '== checks value, is checks same memory object; 10 < x <= 20' },
];

function evaluateComparison(preset, op) {
    if (preset.kind === 'mixed') {
        if (op === '==') {
            return { ok: true, res: false, reason: 'Number 5 vs. Text "5" are different types -> False!' };
        }
        if (op === '!=') {
            return { ok: true, res: true, reason: 'Number 5 and Text "5" are NOT equal -> True!' };
        }
        return {
            ok: false,
            res: null,
            reason: `TypeError: '${op}' not supported between instances of 'int' and 'str'`,
        };
    }
    const { aVal, bVal, aLit, bLit } = preset;
    let res = false;
    if (op === '==') res = aVal === bVal;
    if (op === '!=') res = aVal !== bVal;
    if (op === '<') res = aVal < bVal;
    if (op === '>') res = aVal > bVal;
    if (op === '<=') res = aVal <= bVal;
    if (op === '>=') res = aVal >= bVal;
    return {
        ok: true,
        res,
        reason: `Is ${aLit} ${op} ${bLit}? ${res ? 'YES -> True!' : 'NO -> False!'}`,
    };
}

export default function PythonBooleansComparisonVisualizer() {
    const [activeTab, setActiveTab] = useState('scale'); // 'scale' | 'truthy' | 'traps'
    const [copied, setCopied] = useState(false);

    // Tab 1: Comparison Scale
    const [preset, setPreset] = useState(SCALE_PRESETS[1]); // 15 vs 8
    const [op, setOp] = useState('>');
    const [lowercaseTrap, setLowercaseTrap] = useState(false);

    // Tab 2: Truthy vs Falsy
    const [tfChip, setTfChip] = useState(TRUTHY_FALSY_CHIPS[7]); // "False"

    // Tab 3: Beginner Traps
    const [trapMode, setTrapMode] = useState('assign'); // 'assign' | 'is' | 'chained'
    const [assignSyntaxTrap, setAssignSyntaxTrap] = useState(false);
    const [chainedScore, setChainedScore] = useState(15);

    const [traceLogs, setTraceLogs] = useState([
        'Boolean Light-Switch ready! Every comparison collapses into True or False.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const cmpResult = evaluateComparison(preset, op);
    const chainedValid = chainedScore > 10 && chainedScore <= 20;

    const codeLines = (() => {
        if (activeTab === 'scale') {
            if (lowercaseTrap) {
                return [
                    '# Lowercase true/false Trap!',
                    'is_ready = true',
                    "# NameError: name 'true' is not defined",
                    'is_ready = True   # Capital T required!',
                ];
            }
            return [
                '# Comparison Balance Scale',
                `a = ${preset.aLit}`,
                `b = ${preset.bLit}`,
                `ans = (a ${op} b)`,
                `print(ans)        # ${cmpResult.ok ? (cmpResult.res ? 'True' : 'False') : 'TypeError!'}`,
            ];
        }
        if (activeTab === 'truthy') {
            return [
                '# Truthy vs. Falsy X-Ray',
                `val = ${tfChip.label}`,
                'print(bool(val))',
                `# -> ${tfChip.truthy ? 'True (Truthy!)' : 'False (Falsy!)'}`,
            ];
        }
        if (trapMode === 'assign') {
            return assignSyntaxTrap
                ? [
                      '# Trap: Using = instead of == inside if!',
                      'x = 5',
                      'if x = 5:         # SyntaxError: invalid syntax!',
                      '    print("Match")',
                  ]
                : [
                      '# = (Assign) vs. == (Compare)',
                      'x = 5             # Puts 5 into x',
                      'print(x == 5)     # True (asks if x equals 5)',
                  ];
        }
        if (trapMode === 'is') {
            return [
                '# == (Same Value) vs. is (Same RAM Object)',
                'a = [1, 2]',
                'b = [1, 2]',
                'print(a == b)     # True (same contents)',
                'print(a is b)     # False (two separate lists!)',
            ];
        }
        return [
            '# Python Chained Comparison',
            `score = ${chainedScore}`,
            'in_range = 10 < score <= 20',
            `print(in_range)   # ${chainedValid ? 'True' : 'False'}`,
        ];
    })();

    const activeLine = (() => {
        if (activeTab === 'scale') return lowercaseTrap ? 2 : 4;
        if (activeTab === 'truthy') return 3;
        if (trapMode === 'assign') return assignSyntaxTrap ? 3 : 3;
        if (trapMode === 'is') return 5;
        return 3;
    })();

    const isErrorLine =
        (activeTab === 'scale' && (lowercaseTrap || !cmpResult.ok)) ||
        (activeTab === 'traps' && trapMode === 'assign' && assignSyntaxTrap);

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
                        MODULE 2.4
                    </span>
                    {[
                        { id: 'scale', label: '1. True/False Light-Switch & Comparison Scale', icon: <Scale className="w-3.5 h-3.5" /> },
                        { id: 'truthy', label: '2. Truthy vs. Falsy X-Ray (bool() Box)', icon: <Eye className="w-3.5 h-3.5" /> },
                        { id: 'traps', label: '3. Traps: = vs ==, is vs == & Chained Comparisons', icon: <ShieldAlert className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setLowercaseTrap(false);
                                setAssignSyntaxTrap(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ booleans_comparison.py</span>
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
                    {activeTab === 'scale' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {SCALE_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setLowercaseTrap(false);
                                                setPreset(p);
                                                const r = evaluateComparison(p, op);
                                                appendTrace(`${p.aLit} ${op} ${p.bLit} -> ${r.reason}`);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border ${
                                                !lowercaseTrap && preset.id === p.id
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setLowercaseTrap(true);
                                        appendTrace("NameError: name 'true' is not defined! Use True / False.");
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30"
                                >
                                    <AlertTriangle className="w-3 h-3" /> Trap: true
                                </button>
                            </div>

                            <div className="flex flex-wrap gap-1.5 mb-2.5">
                                {COMPARE_OPS.map((item) => (
                                    <button
                                        key={item}
                                        type="button"
                                        onClick={() => {
                                            setLowercaseTrap(false);
                                            setOp(item);
                                            const r = evaluateComparison(preset, item);
                                            appendTrace(`${preset.aLit} ${item} ${preset.bLit} -> ${r.reason}`);
                                        }}
                                        className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold border ${
                                            !lowercaseTrap && op === item
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-50 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {item}
                                    </button>
                                ))}
                            </div>

                            {lowercaseTrap ? (
                                <div className="rounded-xl border border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300 p-3 text-xs font-mono">
                                    ❌ <strong>NameError: name &apos;true&apos; is not defined</strong> — Python requires a capital <code>T</code> in <code>True</code> and capital <code>F</code> in <code>False</code>!
                                </div>
                            ) : !cmpResult.ok ? (
                                <div className="rounded-xl border border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300 p-3 text-xs font-mono">
                                    ❌ <strong>{cmpResult.reason}</strong>
                                </div>
                            ) : (
                                <div
                                    className={`rounded-xl border-2 p-3 flex flex-wrap items-center justify-between gap-2 ${
                                        cmpResult.res
                                            ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                            : 'border-slate-300 bg-slate-100 text-slate-700 dark:border-[#1E2E33] dark:bg-[#0D181B] dark:text-slate-300'
                                    }`}
                                >
                                    <div className="font-mono text-xs">
                                        <div className="font-bold text-sm">
                                            {preset.aLit} {op} {preset.bLit}
                                        </div>
                                        <div className="mt-0.5">{cmpResult.reason}</div>
                                    </div>
                                    <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full font-mono text-sm font-bold bg-white/80 dark:bg-[#111E22] border border-current/20">
                                        <ToggleRight className="w-4 h-4" />
                                        {cmpResult.res ? 'True (ON)' : 'False (OFF)'}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'truthy' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="text-xs font-semibold text-[#134E4A] dark:text-[#2DD4BF] mb-2">
                                Drop Any Value Into bool(x):
                            </div>
                            <div className="flex flex-wrap gap-1.5 mb-3">
                                {TRUTHY_FALSY_CHIPS.map((chip) => (
                                    <button
                                        key={chip.id}
                                        type="button"
                                        onClick={() => {
                                            setTfChip(chip);
                                            appendTrace(`bool(${chip.label}) -> ${chip.truthy ? 'True' : 'False'} (${chip.note})`);
                                        }}
                                        className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold border ${
                                            tfChip.id === chip.id
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-50 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {chip.label}
                                    </button>
                                ))}
                            </div>

                            <div
                                className={`rounded-xl border-2 p-3 text-xs font-mono ${
                                    tfChip.truthy
                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                        : 'border-slate-300 bg-slate-100 text-slate-700 dark:border-[#1E2E33] dark:bg-[#0D181B] dark:text-slate-300'
                                }`}
                            >
                                <div className="text-sm font-bold">
                                    bool({tfChip.label}) → {tfChip.truthy ? 'True (Truthy ✓)' : 'False (Falsy ✗)'}
                                </div>
                                <div className="mt-1">{tfChip.note}</div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'traps' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap gap-1.5 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                {[
                                    { id: 'assign', label: '1. = vs ==' },
                                    { id: 'is', label: '2. == vs is' },
                                    { id: 'chained', label: '3. Chained 10 < x <= 20' },
                                ].map((m) => (
                                    <button
                                        key={m.id}
                                        type="button"
                                        onClick={() => {
                                            setTrapMode(m.id);
                                            setAssignSyntaxTrap(false);
                                            appendTrace(`Opened ${m.label} lab.`);
                                        }}
                                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                                            trapMode === m.id
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {m.label}
                                    </button>
                                ))}
                            </div>

                            {trapMode === 'assign' && (
                                <div className="space-y-2 text-xs font-mono">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = !assignSyntaxTrap;
                                            setAssignSyntaxTrap(next);
                                            appendTrace(
                                                next
                                                    ? 'if x = 5: -> SyntaxError! Use == to compare.'
                                                    : 'x = 5 assigns; x == 5 compares -> True.'
                                            );
                                        }}
                                        className="px-3 py-1.5 rounded-lg font-semibold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/15 dark:text-rose-300"
                                    >
                                        {assignSyntaxTrap ? 'Fix: Use == in if' : 'Trigger Trap: if x = 5:'}
                                    </button>
                                    <div
                                        className={`rounded-lg border p-2.5 ${
                                            assignSyntaxTrap
                                                ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                                : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                        }`}
                                    >
                                        {assignSyntaxTrap
                                            ? '❌ SyntaxError: cannot use = (assignment) inside an if condition! Write `if x == 5:` instead.'
                                            : '✅ `x = 5` stores 5 in x; `x == 5` asks "Is x equal to 5?" -> True.'}
                                    </div>
                                </div>
                            )}

                            {trapMode === 'is' && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                                    <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5">
                                        <div className="font-bold">a == b → True</div>
                                        <div className="mt-1">Both lists hold [1, 2] (same value).</div>
                                    </div>
                                    <div className="rounded-lg border border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300 p-2.5">
                                        <div className="font-bold">a is b → False</div>
                                        <div className="mt-1">Two separate list objects at different RAM addresses!</div>
                                    </div>
                                </div>
                            )}

                            {trapMode === 'chained' && (
                                <div className="space-y-2 text-xs font-mono">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span>score = {chainedScore}</span>
                                        {[5, 15, 25].map((val) => (
                                            <button
                                                key={val}
                                                type="button"
                                                onClick={() => {
                                                    setChainedScore(val);
                                                    appendTrace(`10 < ${val} <= 20 -> ${val > 10 && val <= 20 ? 'True' : 'False'}`);
                                                }}
                                                className={`px-2.5 py-1 rounded-lg border font-bold ${
                                                    chainedScore === val
                                                        ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                        : 'bg-slate-50 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                                }`}
                                            >
                                                {val}
                                            </button>
                                        ))}
                                    </div>
                                    <div
                                        className={`rounded-lg border p-2.5 ${
                                            chainedValid
                                                ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                : 'border-slate-300 bg-slate-100 text-slate-700 dark:border-[#1E2E33] dark:bg-[#0D181B] dark:text-slate-300'
                                        }`}
                                    >
                                        10 &lt; {chainedScore} &lt;= 20 →{' '}
                                        <strong>{chainedValid ? 'True (Inside range!)' : 'False (Outside range!)'}</strong>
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
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Boolean / Op</th>
                                    <th className="px-3 py-1.5 font-semibold">Rule</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.op}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.op}</td>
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
