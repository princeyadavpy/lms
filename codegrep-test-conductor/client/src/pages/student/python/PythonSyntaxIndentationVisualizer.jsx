import React, { useState } from 'react';
import {
    AlertTriangle,
    BookOpen,
    Check,
    Copy,
    Gamepad2,
    Indent,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    rooms: [
        'is_raining = True',
        'has_umbrella = True',
        'if is_raining:              # Door opened with ":"',
        '····if has_umbrella:        # 4 spaces = Room 1',
        '········print("Go outside!")# 8 spaces = Room 2',
        'print("Always runs!")       # 0 spaces = Outer Room',
    ],
    rules: [
        '# 1. Case-Sensitive: score != Score',
        'score = 95',
        '# 2. Newline ends statement (no ; needed!)',
        'total = (10 + 20 +',
        '         30)',
        '# 3. Comments (# & """docstring""") ignored by Python',
        '# 4. Valid names: student_1 (OK) | 1student / for (ERROR)',
    ],
    game: [
        '# Fix all 3 classic beginner syntax bugs!',
        '1) if x > 5     -> missing ":"',
        '2) print("Hi")  -> missing 4 spaces after ":"',
        '3) Print("Ok")  -> uppercase P (NameError!)',
    ],
};

const QUICK_REF_ROWS = [
    { rule: 'Colon (:)', detail: 'Opens a new code block (if, for, def, class)' },
    { rule: '4 Spaces', detail: 'Standard 1 indentation level inside a block' },
    { rule: 'No { } or ;', detail: 'Indentation replaces { }, newline replaces ;' },
    { rule: 'Case-Sensitive', detail: 'age and Age are two completely different names' },
    { rule: '# & """..."""', detail: 'Single-line comments and multi-line docstrings' },
];

const GOLDEN_RULES = [
    {
        id: 'case',
        title: '1. Case Sensitivity',
        valid: 'score = 95; print(score) -> 95',
        broken: 'print(Score) -> NameError: name "Score" is not defined',
        line: 2,
    },
    {
        id: 'newline',
        title: '2. Newline = End (No ;)',
        valid: 'total = (10 + 20 + 30) -> 60',
        broken: 'total = 10 + 20 +\n30 -> SyntaxError without ( ) or \\',
        line: 4,
    },
    {
        id: 'comments',
        title: '3. Comments (# & """)',
        valid: '# Human sticky note -> skipped by Python!',
        broken: 'Unclosed """docstring -> SyntaxError: EOF while scanning',
        line: 6,
    },
    {
        id: 'names',
        title: '4. Variable Names & Keywords',
        valid: 'student_1 = "Anshul" -> Valid!',
        broken: '1student = "A" or for = 5 -> SyntaxError: invalid syntax',
        line: 7,
    },
    {
        id: 'quotes',
        title: '5. Matching Quotes',
        valid: 'msg = "Hello" or \'Hello\' -> Valid!',
        broken: 'msg = "Hello -> SyntaxError: unterminated string literal',
        line: 1,
    },
];

const BUG_ROUNDS = [
    {
        id: 0,
        title: 'Bug 1: Missing Colon',
        broken: 'if score >= 50\n    print("Pass")',
        fixed: 'if score >= 50:\n    print("Pass")',
        fixLabel: 'Add ":" after 50',
    },
    {
        id: 1,
        title: 'Bug 2: Missing 4 Spaces',
        broken: 'if is_sunny:\nprint("Wear sunglasses")',
        fixed: 'if is_sunny:\n    print("Wear sunglasses")',
        fixLabel: 'Indent 4 Spaces',
    },
    {
        id: 2,
        title: 'Bug 3: Wrong Casing',
        broken: 'Print("Hello Python")',
        fixed: 'print("Hello Python")',
        fixLabel: 'Change Print -> print',
    },
];

export default function PythonSyntaxIndentationVisualizer() {
    const [activeTab, setActiveTab] = useState('rooms'); // 'rooms' | 'rules' | 'game'
    const [copied, setCopied] = useState(false);

    // Tab 1: Indentation Room Builder
    const [line3Spaces, setLine3Spaces] = useState(4);
    const [line4Spaces, setLine4Spaces] = useState(8);

    // Tab 2: 5 Golden Rules
    const [ruleId, setRuleId] = useState('case');
    const [showBrokenRule, setShowBrokenRule] = useState(false);

    // Tab 3: 3-Round Fix Game
    const [fixedRounds, setFixedRounds] = useState([false, false, false]);

    const [traceLogs, setTraceLogs] = useState([
        'Indentation Room Builder ready! Adjust spaces with -4 / +4 or test the Traps!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const codeLines = TAB_CODES[activeTab];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    // Indentation error detection
    let indentStatus = 'valid';
    let indentMsg = 'Valid 4-Space Rooms! Output: "Go outside!" -> "Always runs!"';
    if (line3Spaces === 0) {
        indentStatus = 'missing';
        indentMsg = 'IndentationError: expected an indented block after `if is_raining:`!';
    } else if (line3Spaces % 4 !== 0 || line4Spaces % 4 !== 0 || line4Spaces <= line3Spaces) {
        indentStatus = 'uneven';
        indentMsg = 'IndentationError: uneven spaces / unindent does not match outer level!';
    }

    const activeRule = GOLDEN_RULES.find((r) => r.id === ruleId) || GOLDEN_RULES[0];
    const scoreCount = fixedRounds.filter(Boolean).length;

    const activeLine =
        activeTab === 'rooms'
            ? indentStatus !== 'valid'
                ? 4
                : 5
            : activeTab === 'rules'
            ? activeRule.line
            : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Pill Bar (3 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 1.5
                    </span>
                    {[
                        { id: 'rooms', label: '1. Indentation Room Builder (4 Spaces vs { })', icon: <Indent className="w-3.5 h-3.5" /> },
                        { id: 'rules', label: "2. Python's 5 Golden Syntax Rules", icon: <BookOpen className="w-3.5 h-3.5" /> },
                        { id: 'game', label: '3. Spot & Fix Syntax Bugs Game', icon: <Gamepad2 className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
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
                {/* Left Column: macOS Code */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ syntax_indentation.py</span>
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
                            const isError =
                                ((activeTab === 'rooms' && indentStatus !== 'valid') ||
                                    (activeTab === 'rules' && showBrokenRule)) &&
                                lineNum === activeLine;
                            const isActive = !isError && lineNum === activeLine;
                            return (
                                <div
                                    key={lineNum}
                                    style={
                                        isError
                                            ? { backgroundColor: 'rgba(244, 63, 94, 0.18)', borderLeft: '3px solid #F43F5E' }
                                            : isActive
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

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'rooms' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center gap-1.5 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setLine3Spaces(4);
                                        setLine4Spaces(8);
                                        appendTrace('Applied Valid 4-Space Rooms (4 spaces -> 8 spaces).');
                                    }}
                                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    Valid 4-Space Rooms
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setLine3Spaces(0);
                                        setLine4Spaces(4);
                                        appendTrace('TRAP 1: Forgot to indent after `:` -> IndentationError!');
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300"
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" /> Trap 1: 0 Spaces After :
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setLine3Spaces(4);
                                        setLine4Spaces(6);
                                        appendTrace('TRAP 2: Uneven 6 spaces -> IndentationError!');
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300"
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" /> Trap 2: Uneven Spaces (6)
                                </button>
                            </div>

                            {/* Interactive Room Controls */}
                            <div className="space-y-1.5 font-mono text-xs mb-2.5">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] px-3 py-1.5">
                                    if is_raining: <span className="text-[#134E4A] dark:text-[#2DD4BF]">(Door :)</span>
                                </div>
                                <div className="flex items-center justify-between rounded-lg border border-teal-300 dark:border-[#2DD4BF]/40 bg-teal-50/50 dark:bg-[#0D181B] px-3 py-1.5">
                                    <span>
                                        {'·'.repeat(line3Spaces)}if has_umbrella: ({line3Spaces} spaces)
                                    </span>
                                    <div className="flex gap-1">
                                        <button
                                            type="button"
                                            onClick={() => setLine3Spaces((s) => Math.max(0, s - 4))}
                                            className="px-1.5 py-0.5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        >
                                            -4
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setLine3Spaces((s) => Math.min(8, s + 4))}
                                            className="px-1.5 py-0.5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        >
                                            +4
                                        </button>
                                    </div>
                                </div>
                                <div className="flex items-center justify-between rounded-lg border border-emerald-300 dark:border-emerald-700 bg-emerald-50/50 dark:bg-[#0D181B] px-3 py-1.5">
                                    <span>
                                        {'·'.repeat(line4Spaces)}print(&quot;Go outside!&quot;) ({line4Spaces} spaces)
                                    </span>
                                    <div className="flex gap-1">
                                        <button
                                            type="button"
                                            onClick={() => setLine4Spaces((s) => Math.max(0, s - 4))}
                                            className="px-1.5 py-0.5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        >
                                            -4
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setLine4Spaces((s) => Math.min(12, s + 4))}
                                            className="px-1.5 py-0.5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        >
                                            +4
                                        </button>
                                    </div>
                                </div>
                            </div>

                            <div
                                className={`rounded-lg border p-2 text-xs font-mono font-bold ${
                                    indentStatus === 'valid'
                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                        : 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300'
                                }`}
                            >
                                {indentMsg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'rules' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {GOLDEN_RULES.map((r) => (
                                        <button
                                            key={r.id}
                                            type="button"
                                            onClick={() => {
                                                setRuleId(r.id);
                                                appendTrace(`${r.title}: ${showBrokenRule ? r.broken : r.valid}`);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-xs font-semibold ${
                                                ruleId === r.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {r.title}
                                        </button>
                                    ))}
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setShowBrokenRule((b) => !b)}
                                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                                        showBrokenRule
                                            ? 'bg-rose-600 text-white'
                                            : 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300'
                                    }`}
                                >
                                    {showBrokenRule ? 'Show Valid Python' : 'Break This Rule'}
                                </button>
                            </div>

                            <div
                                className={`rounded-lg border p-3 text-xs font-mono font-bold ${
                                    showBrokenRule
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {showBrokenRule ? activeRule.broken : activeRule.valid}
                            </div>
                        </div>
                    )}

                    {activeTab === 'game' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex items-center justify-between mb-2 text-xs font-mono">
                                <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                    Score: {scoreCount} / 3 {scoreCount === 3 ? '— Syntax Master!' : ''}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setFixedRounds([false, false, false])}
                                    className="px-2 py-0.5 rounded border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    Reset Game
                                </button>
                            </div>
                            <div className="space-y-2">
                                {BUG_ROUNDS.map((round, idx) => {
                                    const isFixed = fixedRounds[idx];
                                    return (
                                        <div
                                            key={round.id}
                                            className={`rounded-lg border p-2 text-xs font-mono flex flex-wrap items-center justify-between gap-2 ${
                                                isFixed
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-rose-300 bg-rose-50/60 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300'
                                            }`}
                                        >
                                            <div>
                                                <div className="font-bold">{round.title}</div>
                                                <pre className="text-[11px] mt-0.5">{isFixed ? round.fixed : round.broken}</pre>
                                            </div>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setFixedRounds((prev) => prev.map((v, i) => (i === idx ? true : v)));
                                                    appendTrace(`Fixed ${round.title}!`);
                                                }}
                                                className={`px-2.5 py-1 rounded-lg text-xs font-sans font-semibold ${
                                                    isFixed
                                                        ? 'bg-emerald-600 text-white'
                                                        : 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                }`}
                                            >
                                                {isFixed ? 'Valid Python ✓' : round.fixLabel}
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Syntax Rule</th>
                                    <th className="px-3 py-1.5 font-semibold">Python 3</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.rule}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.rule}</td>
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
