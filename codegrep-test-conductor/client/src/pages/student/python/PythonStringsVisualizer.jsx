import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Lock,
    Sparkles,
    Terminal,
    Train,
    Wand2,
} from 'lucide-react';

const TRAIN_CHARS = ['P', 'y', 't', 'h', 'o', 'n'];

const SLICE_PRESETS = [
    { id: '0:2', label: 's[0:2]', indices: [0, 1], result: '"Py"', note: 'Stop index 2 is a wall — NOT included!' },
    { id: '2:', label: 's[2:]', indices: [2, 3, 4, 5], result: '"thon"', note: 'Starts at index 2 and goes all the way to the end.' },
    { id: '-3:', label: 's[-3:]', indices: [3, 4, 5], result: '"hon"', note: 'Last 3 cars using negative indexing (-3 to end).' },
    { id: '::-1', label: 's[::-1]', indices: [5, 4, 3, 2, 1, 0], result: '"nohtyP"', note: 'Step -1 reverses the entire train in 1 magic slice!' },
];

const METHOD_OPTIONS = [
    { id: 'strip', label: '.strip()', expr: 'text.strip()', result: '"hello python!"', note: 'Removes leading & trailing spaces.' },
    { id: 'upper', label: '.upper()', expr: 'text.upper()', result: '"  HELLO PYTHON!  "', note: 'Converts all letters to UPPERCASE.' },
    { id: 'title', label: '.title()', expr: 'text.title()', result: '"  Hello Python!  "', note: 'Capitalizes the first letter of each word.' },
    { id: 'replace', label: '.replace()', expr: 'text.replace("python", "world")', result: '"  hello world!  "', note: 'Swaps matching substrings.' },
    { id: 'split', label: '.split()', expr: 'text.split()', result: "['hello', 'python!']", note: 'Splits text into a list of words.' },
    { id: 'len', label: 'len(text)', expr: 'len(text)', result: '17', note: 'Counts every character including spaces!' },
];

const ESCAPE_OPTIONS = [
    { id: 'newline', label: '\\n Newline', code: 'print("Line 1\\nLine 2")', preview: ['Line 1', 'Line 2'] },
    { id: 'tab', label: '\\t Tab', code: 'print("Name:\\tAnshul")', preview: ['Name:    Anshul'] },
    { id: 'slash', label: '\\\\ Backslash', code: 'print("C:\\\\Users\\\\Anshul")', preview: ['C:\\Users\\Anshul'] },
    { id: 'raw', label: 'r"..." Raw', code: 'print(r"C:\\new\\test")', preview: ['C:\\new\\test (raw keeps \\n literal!)'] },
];

const QUICK_REF_ROWS = [
    { topic: 'Quotes', detail: "'hi', \"hi\", or \"\"\"multi-line\"\"\" create str objects" },
    { topic: 'Indexing', detail: 's[0] is first char; s[-1] is last char' },
    { topic: 'Slicing', detail: 's[start:stop:step] (stop is excluded; s[::-1] reverses)' },
    { topic: 'Immutability', detail: 'Cannot do s[0] = "J" -> build new str: "J" + s[1:]' },
    { topic: 'Methods & f-Strings', detail: '.strip(), .upper(), .replace(), .split(); f"Hi {name}"' },
];

export default function PythonStringsVisualizer() {
    const [activeTab, setActiveTab] = useState('train'); // 'train' | 'methods' | 'fstring'
    const [copied, setCopied] = useState(false);

    // Tab 1: Character Train
    const [selectedIdx, setSelectedIdx] = useState(0);
    const [activeSlice, setActiveSlice] = useState(null);
    const [indexTrap, setIndexTrap] = useState(false);

    // Tab 2: Methods & Immutability
    const [selectedMethod, setSelectedMethod] = useState(METHOD_OPTIONS[0]);
    const [immutTrap, setImmutTrap] = useState(false);

    // Tab 3: f-Strings & Escapes
    const [studentName, setStudentName] = useState('Anshul');
    const [studentScore, setStudentScore] = useState(98);
    const [forgotFPrefix, setForgotFPrefix] = useState(false);
    const [escapeMode, setEscapeMode] = useState(ESCAPE_OPTIONS[0]);

    const [traceLogs, setTraceLogs] = useState([
        'Character Train ready! Click any car to inspect positive & negative indices.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const codeLines = (() => {
        if (activeTab === 'train') {
            if (indexTrap) {
                return [
                    's = "Python"',
                    'print(s[10])  # IndexError: string index out of range!',
                ];
            }
            if (activeSlice) {
                return [
                    's = "Python"',
                    `part = ${activeSlice.label}`,
                    `print(part)   # ${activeSlice.result}`,
                ];
            }
            return [
                's = "Python"',
                `print(s[${selectedIdx}])    # '${TRAIN_CHARS[selectedIdx]}'`,
                `print(s[${selectedIdx - 6}])   # '${TRAIN_CHARS[selectedIdx]}' (negative index)`,
            ];
        }
        if (activeTab === 'methods') {
            return immutTrap
                ? [
                      's = "Python"',
                      's[0] = "J"    # TypeError! Strings are immutable!',
                      'fixed = "J" + s[1:]  # "Jython" (new string)',
                  ]
                : [
                      'text = "  hello python!  "',
                      `res = ${selectedMethod.expr}`,
                      `print(res)    # ${selectedMethod.result}`,
                      'print(text)   # "  hello python!  " (unchanged!)',
                  ];
        }
        return [
            `name = "${studentName}"`,
            `score = ${studentScore}`,
            forgotFPrefix
                ? 'msg = "Student {name} scored {score + 2}%!"  # Forgot f!'
                : 'msg = f"Student {name} scored {score + 2}%!"',
            'print(msg)',
            escapeMode.code,
        ];
    })();

    const activeLine = (() => {
        if (activeTab === 'train') return indexTrap || activeSlice ? 2 : 2;
        if (activeTab === 'methods') return immutTrap ? 2 : 2;
        return 3;
    })();

    const isErrorLine =
        (activeTab === 'train' && indexTrap) ||
        (activeTab === 'methods' && immutTrap) ||
        (activeTab === 'fstring' && forgotFPrefix);

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const parsedScore = Number.isFinite(Number(studentScore)) ? Number(studentScore) : 0;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 2.3
                    </span>
                    {[
                        { id: 'train', label: '1. Character Train: Indexing & Slicing [start:stop:step]', icon: <Train className="w-3.5 h-3.5" /> },
                        { id: 'methods', label: '2. String Superpower Methods & Immutability Trap', icon: <Wand2 className="w-3.5 h-3.5" /> },
                        { id: 'fstring', label: '3. f-Strings & Escape Characters (\\n, \\t) Studio', icon: <Sparkles className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIndexTrap(false);
                                setImmutTrap(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ strings_lab.py</span>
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
                    {activeTab === 'train' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {SLICE_PRESETS.map((sl) => (
                                        <button
                                            key={sl.id}
                                            type="button"
                                            onClick={() => {
                                                setIndexTrap(false);
                                                setActiveSlice(sl);
                                                appendTrace(`${sl.label} -> ${sl.result} (${sl.note})`);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border ${
                                                !indexTrap && activeSlice?.id === sl.id
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {sl.label}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setActiveSlice(null);
                                        setIndexTrap(true);
                                        appendTrace('IndexError: string index out of range for s[10]!');
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30"
                                >
                                    <AlertTriangle className="w-3 h-3" /> Trap: s[10]
                                </button>
                            </div>

                            {/* Character Train Cars */}
                            <div className="grid grid-cols-6 gap-1.5 mb-2.5">
                                {TRAIN_CHARS.map((ch, idx) => {
                                    const negIdx = idx - 6;
                                    const isHighlighted =
                                        !indexTrap &&
                                        (activeSlice ? activeSlice.indices.includes(idx) : selectedIdx === idx);
                                    return (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => {
                                                setIndexTrap(false);
                                                setActiveSlice(null);
                                                setSelectedIdx(idx);
                                                appendTrace(`s[${idx}] == s[${negIdx}] -> '${ch}'`);
                                            }}
                                            className={`rounded-xl border-2 p-2 text-center transition-all ${
                                                isHighlighted
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] bg-slate-50/70 dark:border-[#1E2E33] dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            <div className="text-[10px] font-mono opacity-75">+{idx}</div>
                                            <div className="text-lg font-mono font-bold my-0.5">{ch}</div>
                                            <div className="text-[10px] font-mono opacity-75">{negIdx}</div>
                                        </button>
                                    );
                                })}
                            </div>

                            <div
                                className={`rounded-lg border p-2.5 text-xs font-mono ${
                                    indexTrap
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {indexTrap
                                    ? '❌ IndexError: string index out of range — Train only has cars 0..5!'
                                    : activeSlice
                                    ? `${activeSlice.label} → ${activeSlice.result} | ${activeSlice.note}`
                                    : `Car ${selectedIdx} (or ${selectedIdx - 6}): s[${selectedIdx}] = '${TRAIN_CHARS[selectedIdx]}'`}
                            </div>
                        </div>
                    )}

                    {activeTab === 'methods' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {METHOD_OPTIONS.map((m) => (
                                        <button
                                            key={m.id}
                                            type="button"
                                            onClick={() => {
                                                setImmutTrap(false);
                                                setSelectedMethod(m);
                                                appendTrace(`${m.expr} -> ${m.result}`);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border ${
                                                !immutTrap && selectedMethod.id === m.id
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {m.label}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setImmutTrap(true);
                                        appendTrace("TypeError: 'str' object does not support item assignment!");
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30"
                                >
                                    <Lock className="w-3 h-3" /> Trap: s[0] = &quot;J&quot;
                                </button>
                            </div>

                            {immutTrap ? (
                                <div className="rounded-lg border border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300 p-2.5 text-xs font-mono space-y-1">
                                    <div className="font-bold">🔒 TypeError: &apos;str&apos; object does not support item assignment</div>
                                    <div>Strings are locked (immutable)! Fix: build a new string with <code>&quot;J&quot; + s[1:]</code> → <code>&quot;Jython&quot;</code>.</div>
                                </div>
                            ) : (
                                <div className="space-y-2 text-xs font-mono">
                                    <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5">
                                        <div className="font-bold">{selectedMethod.expr} → {selectedMethod.result}</div>
                                        <div className="mt-1 opacity-90">{selectedMethod.note}</div>
                                    </div>
                                    <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2 text-[#475569] dark:text-[#94A3B8]">
                                        Original <code>text</code> stays safe: <code>&quot;  hello python!  &quot;</code> (Methods return a NEW string!)
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'fstring' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3 space-y-2.5">
                            <div className="flex flex-wrap items-center gap-2">
                                <label className="text-xs font-mono">
                                    name:
                                    <input
                                        type="text"
                                        value={studentName}
                                        onChange={(e) => setStudentName(e.target.value)}
                                        className="ml-1.5 w-24 px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    />
                                </label>
                                <label className="text-xs font-mono">
                                    score:
                                    <input
                                        type="number"
                                        value={studentScore}
                                        onChange={(e) => setStudentScore(e.target.value)}
                                        className="ml-1.5 w-16 px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    />
                                </label>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !forgotFPrefix;
                                        setForgotFPrefix(next);
                                        appendTrace(next ? 'Forgot f prefix -> {name} printed literally!' : 'f-string evaluated {name} & {score + 2}!');
                                    }}
                                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                                        forgotFPrefix
                                            ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-500/15 dark:text-rose-300'
                                            : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    {forgotFPrefix ? 'Trap ON: Forgot f' : 'Test Trap: Forgot f'}
                                </button>
                            </div>

                            <div
                                className={`rounded-lg border p-2 text-xs font-mono ${
                                    forgotFPrefix
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {forgotFPrefix
                                    ? 'Output: Student {name} scored {score + 2}%!  ❌ (Missing f before quotes!)'
                                    : `Output: Student ${studentName} scored ${parsedScore + 2}%!`}
                            </div>

                            <div className="flex flex-wrap gap-1.5">
                                {ESCAPE_OPTIONS.map((esc) => (
                                    <button
                                        key={esc.id}
                                        type="button"
                                        onClick={() => {
                                            setEscapeMode(esc);
                                            appendTrace(`${esc.code} -> ${esc.preview.join(' | ')}`);
                                        }}
                                        className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border ${
                                            escapeMode.id === esc.id
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-50 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {esc.label}
                                    </button>
                                ))}
                            </div>

                            <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2 text-xs font-mono">
                                {escapeMode.preview.map((line, i) => (
                                    <div key={i} className="whitespace-pre">{line}</div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">String Feature</th>
                                    <th className="px-3 py-1.5 font-semibold">How It Works</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.topic}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.topic}</td>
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
