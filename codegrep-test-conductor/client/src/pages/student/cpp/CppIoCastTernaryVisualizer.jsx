import React, { useState } from 'react';
import {
    Copy,
    Check,
    Terminal,
    ArrowRightLeft,
    Sparkles,
    Split,
    AlertTriangle,
    Layers,
    Play
} from 'lucide-react';

// ─── Synchronized Code per Tab ────────────────────────────────────────────────
const TAB_CODE = {
    1: [
        '#include <iostream>',
        '#include <string>',
        'using namespace std;',
        '',
        'int main() {',
        '    int age;',
        '    string firstName;',
        "    cout << \"Enter name & age: \";     // '<<' pushes data OUT",
        "    cin >> firstName >> age;          // '>>' pulls data IN",
        '    cout << firstName << " is " << age << " yrs old\\n";',
        '    return 0;',
        '}'
    ],
    2: [
        'int totalMarks = 7, subjects = 2;',
        'double wrongAvg = totalMarks / subjects;                      // 3.0 (chops .5!)',
        'double exactAvg = static_cast<double>(totalMarks) / subjects; // 3.5 (safe cast!)',
        "char letter = 'A';",
        'int asciiCode = static_cast<int>(letter);                     // 65'
    ],
    3: [
        'int score = 78;',
        'string status = (score >= 40) ? "PASS" : "FAIL";',
        'int bonus = (score >= 90) ? 10 : 0;',
        'cout << status << " (Bonus: +" << bonus << ")" << endl;'
    ]
};

const QUICK_REF_ROWS = [
    { token: 'cout << val', kind: 'Insertion', desc: 'Pushes data OUT from RAM to the terminal screen.' },
    { token: 'cin >> var', kind: 'Extraction', desc: 'Pulls data IN from keyboard; stops at first space/newline.' },
    { token: 'getline(cin, str)', kind: 'Full Line', desc: 'Reads entire line including spaces into a string.' },
    { token: 'static_cast<T>(x)', kind: 'Type Cast', desc: 'Safely converts x to type T before arithmetic happens.' },
    { token: 'cond ? a : b', kind: 'Ternary', desc: 'Compact 1-line expression returning a if true, b if false.' }
];

export default function CppIoCastTernaryVisualizer() {
    const [activeTab, setActiveTab] = useState(1);

    // ─── Tab 1: cin & cout State ──────────────────────────────────────────────
    const [rawInput, setRawInput] = useState('Anshul 21');
    const [useGetline, setUseGetline] = useState(false);
    const [streamLine, setStreamLine] = useState(9);

    // ─── Tab 2: static_cast State ─────────────────────────────────────────────
    const [totalMarks, setTotalMarks] = useState(7);
    const [subjects, setSubjects] = useState(2);
    const [withCast, setWithCast] = useState(true);
    const [asciiChar, setAsciiChar] = useState('A');

    // ─── Tab 3: Ternary State ─────────────────────────────────────────────────
    const [score, setScore] = useState(78);

    // ─── Shared Copy & Log ────────────────────────────────────────────────────
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'Module 3.5 ready: Test cin whitespace, static_cast<double>, or the ? : ternary switcher!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    // Evaluate Tab 1 Stream
    const tokens = rawInput.trim().split(/\s+/).filter(Boolean);
    const parsedName = useGetline
        ? rawInput.trim() || '(empty)'
        : tokens[0] || '(empty)';
    const secondToken = tokens[1];
    const parsedAge = useGetline
        ? 21
        : secondToken && /^\d+$/.test(secondToken)
            ? Number(secondToken)
            : 0;
    const spaceTrapHit = !useGetline && tokens.length >= 2 && !/^\d+$/.test(tokens[1]);

    // Evaluate Tab 2 Cast
    const safeSubj = Math.max(1, subjects);
    const intDiv = Math.trunc(totalMarks / safeSubj);
    const exactDiv = (totalMarks / safeSubj).toFixed(2);

    // Evaluate Tab 3 Ternary
    const isPass = score >= 40;
    const bonus = score >= 90 ? 10 : 0;

    const displayedLines = TAB_CODE[activeTab].map((line, i) => {
        const lineNum = i + 1;
        if (activeTab === 1 && useGetline && lineNum === 9) {
            return '    getline(cin, firstName);        // Reads full line WITH spaces!';
        }
        if (activeTab === 3 && lineNum === 1) {
            return `int score = ${score};`;
        }
        return line;
    });

    const activeLine =
        activeTab === 1
            ? streamLine
            : activeTab === 2
                ? withCast
                    ? 3
                    : 2
                : 2;

    const tabLabel =
        activeTab === 1
            ? 'cin & cout Streams'
            : activeTab === 2
                ? 'static_cast<T>'
                : 'Ternary (? :)';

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
                    MODULE 3.5
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-slate-200/80 shadow-xs dark:bg-[#0D181B] dark:border-[#1E2E33]">
                    {[
                        { id: 1, title: '1. cin & cout Streams', Icon: ArrowRightLeft },
                        { id: 2, title: '2. Type Casting (static_cast)', Icon: Sparkles },
                        { id: 3, title: '3. Ternary Operator (? :)', Icon: Split }
                    ].map((t) => {
                        const active = activeTab === t.id;
                        const IconComp = t.Icon;
                        return (
                            <button
                                key={t.id}
                                type="button"
                                onClick={() => {
                                    setActiveTab(t.id);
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
                                &gt;_ io_cast_ternary.cpp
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
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isActive
                                            ? 'bg-[#2DD4BF]/15 border-l-2 border-[#2DD4BF] text-white'
                                            : 'text-slate-300 border-l-2 border-transparent'
                                    }`}
                                >
                                    <span className="w-6 shrink-0 select-none text-slate-500 text-right mr-3">
                                        {lineNum}
                                    </span>
                                    <span className="whitespace-pre">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="px-4 py-2 bg-[#111E22] border-t border-[#1E2E33] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                        <span className="text-slate-400">
                            Header: <span className="text-[#2DD4BF] font-semibold">&lt;iostream&gt;</span>
                        </span>
                        <span className="text-slate-400">
                            Active Mode: <span className="text-[#2DD4BF] font-semibold">{tabLabel}</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Lab */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    {/* ═══ TAB 1: CIN & COUT STREAMS ═══ */}
                    {activeTab === 1 && (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold">Keyboard &gt;&gt; RAM Box &lt;&lt; Screen Pipeline</span>
                                <div className="flex gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setUseGetline(false);
                                            setRawInput('Anshul 21');
                                            setStreamLine(9);
                                            pushLog('Loaded clean input "Anshul 21" -> cin >> firstName >> age.');
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold border border-[#CBD5E1] dark:border-[#263B42]"
                                    >
                                        Anshul 21
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setUseGetline(false);
                                            setRawInput('Anshul Kumar 21');
                                            setStreamLine(9);
                                            pushLog('Space Trap! cin >> stopped at "Anshul", leaving "Kumar" in buffer!');
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-semibold bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A] dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30"
                                    >
                                        Anshul Kumar 21 (Space Trap)
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <input
                                    type="text"
                                    value={rawInput}
                                    onChange={(e) => setRawInput(e.target.value)}
                                    className="flex-1 min-w-[180px] px-3 py-1.5 rounded-xl border border-[#CBD5E1] dark:border-[#263B42] bg-[#F8FAFC] dark:bg-[#0D181B] font-mono text-xs"
                                />
                                <button
                                    type="button"
                                    onClick={() => {
                                        setStreamLine(10);
                                        pushLog(`Stream executed: "${parsedName} is ${parsedAge} yrs old"`);
                                    }}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <Play className="w-3.5 h-3.5" />
                                    Run Stream ▶
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setUseGetline((g) => !g);
                                        setStreamLine(9);
                                        pushLog(!useGetline ? 'Switched to getline(cin, firstName) to read spaces!' : 'Switched back to cin >>.');
                                    }}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                                        useGetline
                                            ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF] dark:text-[#5EEAD4]'
                                            : 'border-[#CBD5E1] dark:border-[#263B42]'
                                    }`}
                                >
                                    {useGetline ? 'Using getline() [ON]' : 'Fix with getline()'}
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                                <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    <div className="text-[10px] text-[#475569] dark:text-[#94A3B8]">RAM: string firstName</div>
                                    <div className="font-bold text-[#047857] dark:text-[#2DD4BF] mt-0.5">&quot;{parsedName}&quot;</div>
                                </div>
                                <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    <div className="text-[10px] text-[#475569] dark:text-[#94A3B8]">RAM: int age</div>
                                    <div className={`font-bold mt-0.5 ${spaceTrapHit ? 'text-[#BE123C] dark:text-rose-300' : 'text-[#047857] dark:text-[#2DD4BF]'}`}>
                                        {parsedAge} {spaceTrapHit ? '(failed on "Kumar"!)' : ''}
                                    </div>
                                </div>
                            </div>

                            {spaceTrapHit && (
                                <div className="p-2.5 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400/30 dark:text-amber-300 text-xs flex items-center gap-2">
                                    <AlertTriangle className="w-4 h-4 shrink-0" />
                                    <span>
                                        <code className="font-mono font-bold">cin &gt;&gt;</code> stops at whitespace! Click <strong>Fix with getline()</strong> to read full names with spaces.
                                    </span>
                                </div>
                            )}

                            <div className="p-2.5 rounded-xl bg-[#0D181B] border border-[#1E2E33] font-mono text-xs text-[#2DD4BF]">
                                <span className="text-slate-400 mr-2">$ cout &rarr;</span>
                                {parsedName} is {parsedAge} yrs old
                            </div>
                        </>
                    )}

                    {/* ═══ TAB 2: TYPE CASTING (STATIC_CAST) ═══ */}
                    {activeTab === 2 && (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold">Fix the <code className="font-mono">7 / 2 = 3</code> Integer Division Trap!</span>
                                <div className="flex items-center gap-2 font-mono text-xs">
                                    <span className="px-2 py-1 rounded-lg bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        total={totalMarks}
                                        <button type="button" onClick={() => setTotalMarks((v) => Math.max(1, v - 1))} className="px-1 font-bold">-</button>
                                        <button type="button" onClick={() => setTotalMarks((v) => v + 1)} className="px-1 font-bold">+</button>
                                    </span>
                                    <span className="px-2 py-1 rounded-lg bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        subj={subjects}
                                        <button type="button" onClick={() => setSubjects((v) => Math.max(1, v - 1))} className="px-1 font-bold">-</button>
                                        <button type="button" onClick={() => setSubjects((v) => v + 1)} className="px-1 font-bold">+</button>
                                    </span>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setWithCast(false);
                                        pushLog(`Without cast: ${totalMarks} / ${safeSubj} = ${intDiv}.0 (decimal chopped!)`);
                                    }}
                                    className={`p-3 rounded-xl border text-left ${
                                        !withCast
                                            ? 'bg-[#FEF3C7] border-[#B45309] text-[#B45309] dark:bg-amber-400/20 dark:border-amber-400 dark:text-amber-300'
                                            : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    <div className="font-mono text-[11px] font-bold">Without Cast</div>
                                    <div className="font-mono text-lg font-bold mt-1">{intDiv}.0</div>
                                    <div className="text-[11px] opacity-85">Too late! Decimal chopped before =</div>
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setWithCast(true);
                                        pushLog(`With static_cast<double>: ${totalMarks}.0 / ${safeSubj} = ${exactDiv}`);
                                    }}
                                    className={`p-3 rounded-xl border text-left ${
                                        withCast
                                            ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF] dark:text-[#5EEAD4]'
                                            : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    <div className="font-mono text-[11px] font-bold">static_cast&lt;double&gt;</div>
                                    <div className="font-mono text-lg font-bold mt-1">{exactDiv}</div>
                                    <div className="text-[11px] opacity-85">Upgraded to 8B double BEFORE divide!</div>
                                </button>
                            </div>

                            {/* Quick char <-> int ASCII Cast */}
                            <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                                <span>char &harr; int ASCII Cast:</span>
                                <div className="flex gap-1.5">
                                    {['A', 'Z', 'a', '0'].map((ch) => (
                                        <button
                                            key={ch}
                                            type="button"
                                            onClick={() => {
                                                setAsciiChar(ch);
                                                pushLog(`static_cast<int>('${ch}') -> ${ch.charCodeAt(0)}`);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg border font-bold ${
                                                asciiChar === ch
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : 'bg-white dark:bg-[#111E22] border-[#CBD5E1] dark:border-[#263B42]'
                                            }`}
                                        >
                                            &apos;{ch}&apos; &rarr; {ch.charCodeAt(0)}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </>
                    )}

                    {/* ═══ TAB 3: TERNARY OPERATOR (? :) ═══ */}
                    {activeTab === 3 && (
                        <>
                            <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] space-y-2.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <label className="text-xs font-bold">
                                        score = <span className="font-mono text-[#0F766E] dark:text-[#2DD4BF]">{score}</span>
                                    </label>
                                    <div className="flex gap-1.5">
                                        {[95, 78, 32].map((val) => (
                                            <button
                                                key={val}
                                                type="button"
                                                onClick={() => {
                                                    setScore(val);
                                                    pushLog(`score = ${val} -> status = "${val >= 40 ? 'PASS' : 'FAIL'}", bonus = +${val >= 90 ? 10 : 0}`);
                                                }}
                                                className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold border ${
                                                    score === val
                                                        ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                        : 'bg-white dark:bg-[#111E22] border-[#CBD5E1] dark:border-[#263B42]'
                                                }`}
                                            >
                                                {val}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <input
                                    type="range"
                                    min={0}
                                    max={100}
                                    value={score}
                                    onChange={(e) => setScore(Number(e.target.value))}
                                    className="w-full accent-[#134E4A] dark:accent-[#2DD4BF]"
                                />
                            </div>

                            {/* 3-Block Ternary Switcher */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-xs text-center">
                                <div
                                    className={`p-3 rounded-xl border font-bold ${
                                        isPass
                                            ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF] dark:text-[#5EEAD4]'
                                            : 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C] dark:bg-rose-400/15 dark:border-rose-400 dark:text-rose-300'
                                    }`}
                                >
                                    <div>(score &gt;= 40)</div>
                                    <div className="mt-1">{isPass ? 'TRUE' : 'FALSE'}</div>
                                </div>
                                <div
                                    className={`p-3 rounded-xl border font-bold ${
                                        isPass
                                            ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF] dark:text-[#5EEAD4]'
                                            : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] opacity-40'
                                    }`}
                                >
                                    <div>? &quot;PASS&quot;</div>
                                    <div className="text-[10px] font-sans mt-1">True Track</div>
                                </div>
                                <div
                                    className={`p-3 rounded-xl border font-bold ${
                                        !isPass
                                            ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C] dark:bg-rose-400/15 dark:border-rose-400 dark:text-rose-300'
                                            : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] opacity-40'
                                    }`}
                                >
                                    <div>: &quot;FAIL&quot;</div>
                                    <div className="text-[10px] font-sans mt-1">False Track</div>
                                </div>
                            </div>

                            <div className="p-2.5 rounded-xl bg-[#0D181B] border border-[#1E2E33] font-mono text-xs text-[#2DD4BF]">
                                <span className="text-slate-400 mr-2">$ ./ternary &rarr;</span>
                                {isPass ? 'PASS' : 'FAIL'} (Bonus: +{bonus})
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Compact Quick-Reference Table */}
            <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2.5">
                    <Layers className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        C++ I/O, Casting &amp; Ternary Quick-Reference
                    </h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                <th className="py-2 px-3 font-semibold">Construct</th>
                                <th className="py-2 px-3 font-semibold">Category</th>
                                <th className="py-2 px-3 font-semibold">Plain-English Job</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                            {QUICK_REF_ROWS.map((r) => (
                                <tr key={r.token} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                    <td className="py-1.5 px-3 font-mono font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">{r.token}</td>
                                    <td className="py-1.5 px-3 font-semibold whitespace-nowrap">{r.kind}</td>
                                    <td className="py-1.5 px-3 text-[#475569] dark:text-[#94A3B8]">{r.desc}</td>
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
                        &gt;_ C++ Module 3.5 Stream, Cast &amp; Ternary Trace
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
