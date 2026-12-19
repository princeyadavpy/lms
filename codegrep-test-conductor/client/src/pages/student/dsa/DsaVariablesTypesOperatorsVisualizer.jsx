import React, { useState } from 'react';
import {
    AlertTriangle,
    Box,
    Calculator,
    Check,
    Copy,
    RotateCcw,
    Shapes,
    Terminal,
} from 'lucide-react';

const TYPE_CHIPS = [
    { id: 'int', literal: '42', typeName: 'int', bytes: '4 bytes', useCase: 'Whole numbers (scores, counts, ages)' },
    { id: 'double', literal: '3.14', typeName: 'double', bytes: '8 bytes', useCase: 'Decimals & precise measurements' },
    { id: 'char', literal: "'A'", typeName: 'char', bytes: '1 byte', useCase: 'A single character inside single quotes' },
    { id: 'bool', literal: 'true', typeName: 'bool', bytes: '1 byte', useCase: 'Yes/No flags (true or false)' },
    { id: 'string', literal: '"Hello"', typeName: 'string', bytes: '~24+ bytes', useCase: 'Words or sentences inside double quotes' },
];

const OP_BUTTONS = [
    { op: '+', result: '13', note: '10 + 3 = 13 (Addition)' },
    { op: '-', result: '7', note: '10 - 3 = 7 (Subtraction)' },
    { op: '*', result: '30', note: '10 * 3 = 30 (Multiplication)' },
    { op: '/', result: '3', note: 'Integer Division: 10 / 3 = 3 (vs. 10.0 / 3 = 3.33)' },
    { op: '%', result: '1', note: 'Modulo: 10 = 3 groups of 3 + 1 leftover!' },
    { op: '==', result: 'false', note: '10 == 3 -> false (Are they equal?)' },
    { op: '!=', result: 'true', note: '10 != 3 -> true (Are they different?)' },
    { op: '>', result: 'true', note: '10 > 3 -> true (Is 10 greater than 3?)' },
];

const QUICK_REF_ROWS = [
    { item: 'Variable', detail: 'Named RAM box holding 1 value at a time (e.g., int score = 10;)' },
    { item: 'int / double', detail: 'Whole numbers (~4 B) vs. decimals (double ~8 B / float ~4 B)' },
    { item: 'char / bool / string', detail: 'Single letter (1 B), true/false (1 B), and text' },
    { item: 'Arithmetic', detail: '+, -, *, / (int div truncates), % (remainder)' },
    { item: 'Compare & Logic', detail: '==, !=, <, > and && (AND), || (OR)' },
];

export default function DsaVariablesTypesOperatorsVisualizer() {
    const [activeTab, setActiveTab] = useState('boxes'); // 'boxes' | 'types' | 'ops'
    const [copied, setCopied] = useState(false);

    // Tab 1: Labeled Storage Boxes
    const [score, setScore] = useState(10);
    const [oldScore, setOldScore] = useState(null);
    const [lives, setLives] = useState(3);
    const [overwriteNote, setOverwriteNote] = useState(false);

    // Tab 2: Data Type Shape Sorter
    const [selectedType, setSelectedType] = useState(TYPE_CHIPS[0]);
    const [wrongBoxTrap, setWrongBoxTrap] = useState(false);

    // Tab 3: Operator Playground
    const [selectedOp, setSelectedOp] = useState(OP_BUTTONS[4]); // %
    const [condA, setCondA] = useState(true);
    const [condB, setCondB] = useState(false);
    const [assignVsCompareTrap, setAssignVsCompareTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'RAM Boxes ready! Variables are named boxes; data types control what fits inside.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const updateScore = (nextVal, label) => {
        setOldScore(score);
        setScore(nextVal);
        setOverwriteNote(true);
        appendTrace(`${label} -> Old value ${score} trashed; box 'score' now holds ${nextVal}.`);
    };

    const codeLines = (() => {
        if (activeTab === 'boxes') {
            return [
                '// Labeled RAM Boxes (1 value at a time)',
                `int score = ${score};        // RAM 0x104`,
                `int lives = ${lives};         // RAM 0x108`,
                'string player = "Anshul"; // RAM 0x110',
                'cout << score << " " << lives << endl;',
            ];
        }
        if (activeTab === 'types') {
            return wrongBoxTrap
                ? [
                      '// Wrong Box Trap!',
                      'int age = "hello";   // Compile Error! Type Mismatch',
                      '// Cannot put string text inside an int box!',
                  ]
                : [
                      '// Data Type Shape Sorter',
                      `${selectedType.typeName} val = ${selectedType.literal};`,
                      `// Box size: ${selectedType.bytes}`,
                      'cout << val << endl;',
                  ];
        }
        return assignVsCompareTrap
            ? [
                  '// Classic Bug: = vs ==',
                  'int x = 5;',
                  'if (x = 10) { ... }  // BUG! = overwrites x with 10!',
                  'if (x == 10) { ... } // RIGHT! == compares values',
              ]
            : [
                  'int a = 10, b = 3;',
                  `cout << (a ${selectedOp.op} b);  // ${selectedOp.result}`,
                  `bool p = ${condA ? 'true' : 'false'}, q = ${condB ? 'true' : 'false'};`,
                  `cout << (p && q) << " " << (p || q); // ${condA && condB ? '1' : '0'} ${condA || condB ? '1' : '0'}`,
              ];
    })();

    const activeLine = (() => {
        if (activeTab === 'boxes') return 2;
        if (activeTab === 'types') return 2;
        return assignVsCompareTrap ? 3 : 2;
    })();

    const isErrorLine =
        (activeTab === 'types' && wrongBoxTrap) ||
        (activeTab === 'ops' && assignVsCompareTrap);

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
                        MODULE 1.2
                    </span>
                    {[
                        { id: 'boxes', label: '1. Labeled Storage Boxes (Variables)', icon: <Box className="w-3.5 h-3.5" /> },
                        { id: 'types', label: '2. Data Type Shape Sorter (int, double, char, bool, string)', icon: <Shapes className="w-3.5 h-3.5" /> },
                        { id: 'ops', label: '3. Operator Playground (+, -, *, /, %, ==, &&)', icon: <Calculator className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setWrongBoxTrap(false);
                                setAssignVsCompareTrap(false);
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
                {/* Left Panel: macOS C++ Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ variables_types_operators.cpp</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B1416] text-[#2DD4BF] border border-[#1E2E33]">
                                C++17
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
                    {activeTab === 'boxes' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => updateScore(10, 'score = 10')}
                                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        score = 10
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => updateScore(score + 5, 'score = score + 5')}
                                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        score = score + 5
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => updateScore(99, 'score = 99')}
                                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        score = 99
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setLives((l) => (l > 0 ? l - 1 : 3));
                                            appendTrace('Updated lives box!');
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        lives -= 1
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setScore(10);
                                        setLives(3);
                                        setOldScore(null);
                                        setOverwriteNote(false);
                                        appendTrace('Reset RAM boxes.');
                                    }}
                                    className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                                <div className="rounded-xl border-2 border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#0D181B] dark:border-[#2DD4BF] dark:text-[#2DD4BF] p-2.5 text-center">
                                    <div className="text-[10px]">0x104 • int</div>
                                    <div className="font-bold">score</div>
                                    <div className="text-xl font-bold my-1">{score}</div>
                                </div>
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2.5 text-center">
                                    <div className="text-[10px] opacity-70">0x108 • int</div>
                                    <div className="font-bold">lives</div>
                                    <div className="text-xl font-bold my-1">{lives}</div>
                                </div>
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2.5 text-center">
                                    <div className="text-[10px] opacity-70">0x110 • string</div>
                                    <div className="font-bold">player</div>
                                    <div className="text-sm font-bold my-2">&quot;Anshul&quot;</div>
                                </div>
                            </div>

                            <div className="mt-2.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2 text-xs font-mono">
                                {overwriteNote && oldScore !== null
                                    ? `🗑️ Overwrite Surprise: Old value (${oldScore}) popped out! Box 'score' can only hold 1 value (${score}) at a time.`
                                    : '💡 A variable is a labeled RAM box with a memory address sticker (0x104).'}
                            </div>
                        </div>
                    )}

                    {activeTab === 'types' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {TYPE_CHIPS.map((chip) => (
                                        <button
                                            key={chip.id}
                                            type="button"
                                            onClick={() => {
                                                setWrongBoxTrap(false);
                                                setSelectedType(chip);
                                                appendTrace(`${chip.typeName} val = ${chip.literal} (${chip.bytes})`);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border ${
                                                !wrongBoxTrap && selectedType.id === chip.id
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {chip.literal}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setWrongBoxTrap(true);
                                        appendTrace('Type Mismatch! Cannot stuff "hello" into an int box!');
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/15 dark:text-rose-300"
                                >
                                    <AlertTriangle className="w-3 h-3" /> Trap: int age = &quot;hello&quot;
                                </button>
                            </div>

                            {wrongBoxTrap ? (
                                <div className="rounded-xl border border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300 p-3 text-xs font-mono">
                                    ❌ <strong>Type Mismatch!</strong> You can&apos;t stuff text (<code>&quot;hello&quot;</code>) into a whole-number <code>int</code> box!
                                </div>
                            ) : (
                                <div className="rounded-xl border-2 border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-3 text-xs font-mono space-y-1">
                                    <div className="flex items-center justify-between font-bold text-sm">
                                        <span>Type: {selectedType.typeName}</span>
                                        <span className="px-2 py-0.5 rounded bg-white/80 dark:bg-[#0D181B] text-xs">
                                            RAM Size: {selectedType.bytes}
                                        </span>
                                    </div>
                                    <div>Value: {selectedType.literal} — {selectedType.useCase}</div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'ops' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {OP_BUTTONS.map((item) => (
                                        <button
                                            key={item.op}
                                            type="button"
                                            onClick={() => {
                                                setAssignVsCompareTrap(false);
                                                setSelectedOp(item);
                                                appendTrace(item.note);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border ${
                                                !assignVsCompareTrap && selectedOp.op === item.op
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            10 {item.op} 3
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !assignVsCompareTrap;
                                        setAssignVsCompareTrap(next);
                                        appendTrace(next ? '= assigns; == compares!' : 'Back to operator lab.');
                                    }}
                                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/15 dark:text-rose-300"
                                >
                                    {assignVsCompareTrap ? 'Back' : 'Bug: = vs =='}
                                </button>
                            </div>

                            {assignVsCompareTrap ? (
                                <div className="rounded-lg border border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300 p-2.5 text-xs font-mono mb-2">
                                    ❌ <code>x = 10</code> puts 10 inside box <code>x</code>; <code>x == 10</code> asks &quot;are these two equal?&quot; (<code>true</code>/<code>false</code>)!
                                </div>
                            ) : (
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5 text-xs font-mono mb-2">
                                    <div className="font-bold text-sm">
                                        10 {selectedOp.op} 3 = {selectedOp.result}
                                    </div>
                                    <div>{selectedOp.note}</div>
                                </div>
                            )}

                            <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                                <button
                                    type="button"
                                    onClick={() => setCondA((v) => !v)}
                                    className="px-2.5 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                >
                                    p = {condA ? 'true' : 'false'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setCondB((v) => !v)}
                                    className="px-2.5 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                >
                                    q = {condB ? 'true' : 'false'}
                                </button>
                                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-[#0D181B]">
                                    p &amp;&amp; q = <strong>{condA && condB ? 'true' : 'false'}</strong>
                                </span>
                                <span className="px-2.5 py-1 rounded bg-slate-100 dark:bg-[#0D181B]">
                                    p || q = <strong>{condA || condB ? 'true' : 'false'}</strong>
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Concept</th>
                                    <th className="px-3 py-1.5 font-semibold">Details</th>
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
