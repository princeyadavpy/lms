import React, { useState, useEffect, useMemo } from 'react';
import {
    Play,
    Pause,
    RotateCcw,
    SkipForward,
    Copy,
    Check,
    Terminal,
    Grid,
    Calculator,
    Layers
} from 'lucide-react';

// ─── Pattern Code Snippets ────────────────────────────────────────────────────
const PATTERN_CODE = {
    right: [
        'int n = 4;',
        'for (int i = 1; i <= n; i++) {',
        '    for (int j = 1; j <= i; j++) {',
        '        cout << "* ";',
        '    }',
        '    cout << endl;',
        '}'
    ],
    inverted: [
        'int n = 4;',
        'for (int i = 1; i <= n; i++) {',
        '    for (int j = 1; j <= n - i + 1; j++) {',
        '        cout << "* ";',
        '    }',
        '    cout << endl;',
        '}'
    ],
    number: [
        'int n = 4;',
        'for (int i = 1; i <= n; i++) {',
        '    for (int j = 1; j <= i; j++) {',
        '        cout << j << " ";',
        '    }',
        '    cout << endl;',
        '}'
    ],
    pyramid: [
        'int n = 4;',
        'for (int i = 1; i <= n; i++) {',
        '    for (int s = 1; s <= n - i; s++) cout << " ";',
        '    for (int j = 1; j <= 2 * i - 1; j++) cout << "*";',
        '    cout << endl;',
        '}'
    ]
};

// ─── Math Digit Loop Snippets ─────────────────────────────────────────────────
const MATH_CODE = {
    reverse: [
        'int n = 1234, rev = 0;',
        'while (n > 0) {',
        '    int digit = n % 10;       // Peel rightmost digit',
        '    rev = rev * 10 + digit;   // Append to reversed number',
        '    n = n / 10;               // Chop off rightmost digit',
        '}',
        'cout << "Reversed: " << rev << endl;'
    ],
    palindrome: [
        'int n = 121, orig = n, rev = 0;',
        'while (n > 0) {',
        '    int digit = n % 10;       // Peel rightmost digit',
        '    rev = rev * 10 + digit;',
        '    n = n / 10;',
        '}',
        'bool isPal = (orig == rev);   // Compare original vs reversed'
    ],
    armstrong: [
        'int n = 153, orig = n, sum = 0;',
        'while (n > 0) {',
        '    int digit = n % 10;       // Peel rightmost digit',
        '    sum += digit * digit * digit; // Add digit^3',
        '    n = n / 10;',
        '}',
        'bool isArm = (orig == sum);   // 1^3 + 5^3 + 3^3 == 153'
    ]
};

const QUICK_REF_ROWS = [
    { idiom: 'for (i = 1; i <= n; i++)', role: 'Outer Loop (Rows)', desc: 'Controls how many vertical lines/rows are printed.' },
    { idiom: 'for (j = 1; j <= i; j++)', role: 'Inner Loop (Cols)', desc: 'Controls how many items print on row i.' },
    { idiom: 'n - i  spaces', role: 'Pyramid Padding', desc: 'Leading spaces needed to center row i.' },
    { idiom: '2 * i - 1  stars', role: 'Pyramid Width', desc: 'Odd star counts (1, 3, 5, 7...) per row.' },
    { idiom: 'digit = n % 10;', role: 'Peel Last Digit', desc: 'Remainder mod 10 always gives the ones-place digit.' },
    { idiom: 'n = n / 10;', role: 'Chop Last Digit', desc: 'Integer division by 10 drops the rightmost digit.' }
];

function buildPatternSteps(preset, n) {
    const steps = [];
    const totalCols = preset === 'pyramid' ? 2 * n - 1 : n;

    for (let i = 1; i <= n; i++) {
        if (preset === 'pyramid') {
            const spaces = n - i;
            const stars = 2 * i - 1;
            for (let s = 1; s <= spaces; s++) {
                steps.push({
                    i,
                    col: s,
                    char: '·',
                    kind: 'space',
                    line: 3,
                    msg: `Row i=${i}, Space s=${s} <= ${spaces}: print space ' '.`
                });
            }
            for (let j = 1; j <= stars; j++) {
                steps.push({
                    i,
                    col: spaces + j,
                    char: '*',
                    kind: 'fill',
                    line: 4,
                    msg: `Row i=${i}, Star j=${j} <= ${stars}: print '*'.`
                });
            }
            steps.push({
                i,
                col: totalCols,
                char: null,
                kind: 'endl',
                line: 5,
                msg: `End of Row i=${i}: cout << endl drops to next line!`
            });
        } else {
            const limit = preset === 'inverted' ? n - i + 1 : i;
            for (let j = 1; j <= limit; j++) {
                const ch = preset === 'number' ? String(j) : '*';
                steps.push({
                    i,
                    col: j,
                    char: ch,
                    kind: 'fill',
                    line: 4,
                    msg: `Row i=${i}, Col j=${j} <= ${limit}: print '${ch}'.`
                });
            }
            steps.push({
                i,
                col: limit,
                char: null,
                kind: 'endl',
                line: 6,
                msg: `End of Row i=${i}: cout << endl drops to next line!`
            });
        }
    }
    return { steps, totalCols };
}

export default function CppPatternsMathLoopsVisualizer() {
    const [activeTab, setActiveTab] = useState(1);

    // ─── Tab 1: Pattern State ─────────────────────────────────────────────────
    const [patternPreset, setPatternPreset] = useState('right'); // 'right' | 'inverted' | 'number' | 'pyramid'
    const [rowsN, setRowsN] = useState(4);
    const [patStepIdx, setPatStepIdx] = useState(0);
    const [patPlaying, setPatPlaying] = useState(false);

    // ─── Tab 2: Math Digit Loop State ─────────────────────────────────────────
    const [mathPreset, setMathPreset] = useState('reverse'); // 'reverse' | 'palindrome' | 'armstrong'
    const [mathStartN, setMathStartN] = useState(1234);
    const [curN, setCurN] = useState(1234);
    const [accum, setAccum] = useState(0);
    const [lastDigit, setLastDigit] = useState(null);
    const [mathLine, setMathLine] = useState(1);

    // ─── Shared Copy & Log ────────────────────────────────────────────────────
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'Module 3.6 ready: Step through (row i, col j) cells or peel digits with % 10 & / 10!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    const { steps: patSteps, totalCols } = useMemo(
        () => buildPatternSteps(patternPreset, rowsN),
        [patternPreset, rowsN]
    );

    const curPatStep = patSteps[Math.min(patStepIdx, Math.max(0, patSteps.length - 1))];

    useEffect(() => {
        if (!patPlaying || activeTab !== 1 || patStepIdx >= patSteps.length - 1) return undefined;
        const timer = setTimeout(() => {
            setPatStepIdx((idx) => {
                const next = Math.min(idx + 1, patSteps.length - 1);
                if (next >= patSteps.length - 1) setPatPlaying(false);
                return next;
            });
        }, 280);
        return () => clearTimeout(timer);
    }, [patPlaying, activeTab, patStepIdx, patSteps.length]);

    // Build filled grid up to patStepIdx
    const gridCells = useMemo(() => {
        const map = {};
        for (let idx = 0; idx <= Math.min(patStepIdx, patSteps.length - 1); idx++) {
            const st = patSteps[idx];
            if (st.char !== null) {
                map[`${st.i}-${st.col}`] = { char: st.char, kind: st.kind };
            }
        }
        return map;
    }, [patStepIdx, patSteps]);

    const handleSelectMathPreset = (preset) => {
        const defaultNum = preset === 'reverse' ? 1234 : preset === 'palindrome' ? 121 : 153;
        setMathPreset(preset);
        setMathStartN(defaultNum);
        setCurN(defaultNum);
        setAccum(0);
        setLastDigit(null);
        setMathLine(1);
        pushLog(`Loaded ${preset} preset with n = ${defaultNum}.`);
    };

    const handlePeelDigit = () => {
        if (curN <= 0) return;
        const d = curN % 10;
        const nextN = Math.floor(curN / 10);
        const nextAccum =
            mathPreset === 'armstrong' ? accum + d * d * d : accum * 10 + d;

        setLastDigit(d);
        setCurN(nextN);
        setAccum(nextAccum);
        setMathLine(nextN === 0 ? 7 : 4);
        pushLog(
            `Peeled digit ${d} (${curN} % 10) -> result = ${nextAccum}, remaining n = ${nextN} (${curN} / 10).`
        );
    };

    const handleResetMath = (val = mathStartN) => {
        setCurN(val);
        setAccum(0);
        setLastDigit(null);
        setMathLine(1);
    };

    const displayedLines = (activeTab === 1 ? PATTERN_CODE[patternPreset] : MATH_CODE[mathPreset]).map((line, i) => {
        if (activeTab === 1 && i === 0) return `int n = ${rowsN};`;
        if (activeTab === 2 && i === 0) {
            if (mathPreset === 'reverse') return `int n = ${mathStartN}, rev = 0;`;
            if (mathPreset === 'palindrome') return `int n = ${mathStartN}, orig = n, rev = 0;`;
            return `int n = ${mathStartN}, orig = n, sum = 0;`;
        }
        return line;
    });

    const activeCodeLine = activeTab === 1 ? curPatStep?.line || 2 : mathLine;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(displayedLines.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 3.6
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-slate-200/80 shadow-xs dark:bg-[#0D181B] dark:border-[#1E2E33]">
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(1);
                            pushLog('Switched to 1. Nested Loop Patterns (Rows × Cols)');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 1
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <Grid className="w-3.5 h-3.5" />
                        <span>1. Nested Loop Patterns (Rows &times; Cols)</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(2);
                            setPatPlaying(false);
                            pushLog('Switched to 2. Math Digit Loops (% 10 & / 10)');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 2
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <Calculator className="w-3.5 h-3.5" />
                        <span>2. Math Digit Loops (% 10 &amp; / 10)</span>
                    </button>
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
                                &gt;_ patterns_math_loops.cpp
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
                            const isActive = activeCodeLine === lineNum;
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
                            {activeTab === 1 ? 'Outer Loop:' : 'Digit Extractor:'}{' '}
                            <span className="text-[#2DD4BF] font-semibold">
                                {activeTab === 1 ? `Rows (i = 1..${rowsN})` : 'n % 10'}
                            </span>
                        </span>
                        <span className="text-slate-400">
                            {activeTab === 1 ? 'Inner:' : 'Shrink:'}{' '}
                            <span className="text-[#2DD4BF] font-semibold">
                                {activeTab === 1 ? 'Cols (j)' : 'n / 10'}
                            </span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Lab */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    {activeTab === 1 ? (
                        <>
                            {/* Pattern Presets */}
                            <div className="flex flex-wrap gap-1.5">
                                {[
                                    { id: 'right', label: 'Right Triangle (*)' },
                                    { id: 'inverted', label: 'Inverted Triangle (*)' },
                                    { id: 'number', label: 'Number Triangle (1..i)' },
                                    { id: 'pyramid', label: 'Centered Pyramid' }
                                ].map((p) => (
                                    <button
                                        key={p.id}
                                        type="button"
                                        onClick={() => {
                                            setPatPlaying(false);
                                            setPatternPreset(p.id);
                                            setPatStepIdx(0);
                                            pushLog(`Loaded pattern: ${p.label}`);
                                        }}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                                            patternPreset === p.id
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {p.label}
                                    </button>
                                ))}
                            </div>

                            {/* Rows Slider + Playback */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-2">
                                    <span className="text-xs font-bold font-mono">n = {rowsN}</span>
                                    <input
                                        type="range"
                                        min={3}
                                        max={6}
                                        value={rowsN}
                                        onChange={(e) => {
                                            setPatPlaying(false);
                                            setRowsN(Number(e.target.value));
                                            setPatStepIdx(0);
                                        }}
                                        className="w-24 accent-[#134E4A] dark:accent-[#2DD4BF]"
                                    />
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setPatPlaying((p) => !p)}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        {patPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                        {patPlaying ? 'Pause' : 'Auto-Draw'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setPatPlaying(false);
                                            setPatStepIdx((idx) => Math.min(patSteps.length - 1, idx + 1));
                                        }}
                                        disabled={patStepIdx >= patSteps.length - 1}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] disabled:opacity-40"
                                    >
                                        Step Cell ▶
                                        <SkipForward className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setPatPlaying(false);
                                            setPatStepIdx(0);
                                        }}
                                        className="inline-flex items-center px-2.5 py-1.5 rounded-xl text-xs border border-[#CBD5E1] dark:border-[#263B42]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* (i, j) Matrix Grid */}
                            <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] overflow-x-auto space-y-1.5">
                                {Array.from({ length: rowsN }).map((_, rIdx) => {
                                    const rowNum = rIdx + 1;
                                    return (
                                        <div key={rowNum} className="flex items-center gap-1.5 font-mono text-xs">
                                            <span className="w-12 shrink-0 text-[10px] text-[#475569] dark:text-[#94A3B8]">
                                                i = {rowNum}
                                            </span>
                                            {Array.from({ length: totalCols }).map((__, cIdx) => {
                                                const colNum = cIdx + 1;
                                                const cell = gridCells[`${rowNum}-${colNum}`];
                                                const isActive =
                                                    curPatStep &&
                                                    curPatStep.i === rowNum &&
                                                    curPatStep.col === colNum &&
                                                    curPatStep.char !== null;
                                                return (
                                                    <div
                                                        key={colNum}
                                                        className={`w-8 h-8 rounded-lg border flex items-center justify-center font-bold transition-all ${
                                                            cell?.kind === 'space'
                                                                ? 'bg-[#FEF3C7] border-[#FDE68A] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400/30 dark:text-amber-300'
                                                                : cell?.kind === 'fill'
                                                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#2DD4BF]/20 dark:border-[#2DD4BF] dark:text-[#5EEAD4]'
                                                                    : 'bg-white dark:bg-[#111E22] border-[#E2E8F0] dark:border-[#1E2E33] text-transparent'
                                                        } ${isActive ? 'ring-2 ring-[#134E4A] dark:ring-[#2DD4BF] scale-105' : ''}`}
                                                    >
                                                        {cell ? cell.char : ''}
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="text-xs font-mono text-[#047857] dark:text-[#5EEAD4]">
                                {curPatStep?.msg}
                            </div>
                        </>
                    ) : (
                        <>
                            {/* Tab 2: Math Digit Loops */}
                            <div className="flex flex-wrap gap-1.5">
                                {[
                                    { id: 'reverse', label: 'Reverse Number (1234)' },
                                    { id: 'palindrome', label: 'Palindrome (121)' },
                                    { id: 'armstrong', label: 'Armstrong (153)' }
                                ].map((m) => (
                                    <button
                                        key={m.id}
                                        type="button"
                                        onClick={() => handleSelectMathPreset(m.id)}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                                            mathPreset === m.id
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {m.label}
                                    </button>
                                ))}
                            </div>

                            <div className="flex flex-wrap items-center gap-2">
                                <input
                                    type="number"
                                    min={1}
                                    max={99999}
                                    value={mathStartN}
                                    onChange={(e) => {
                                        const v = Math.max(1, Math.min(99999, Number(e.target.value) || 1));
                                        setMathStartN(v);
                                        handleResetMath(v);
                                    }}
                                    className="w-28 px-3 py-1.5 rounded-xl border border-[#CBD5E1] dark:border-[#263B42] bg-[#F8FAFC] dark:bg-[#0D181B] font-mono text-xs"
                                />
                                <button
                                    type="button"
                                    onClick={handlePeelDigit}
                                    disabled={curN <= 0}
                                    className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white dark:bg-[#2DD4BF] dark:text-[#091315] disabled:opacity-40"
                                >
                                    Peel Next Digit ▶
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleResetMath(mathStartN)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs border border-[#CBD5E1] dark:border-[#263B42]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Reset
                                </button>
                            </div>

                            {/* Digit Tiles & Conveyor Belt */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                                <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    <div className="text-[10px] text-[#475569] dark:text-[#94A3B8]">Remaining n (n / 10)</div>
                                    <div className="text-xl font-bold mt-1">{curN}</div>
                                </div>
                                <div className="p-3 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400/30 dark:text-amber-300">
                                    <div className="text-[10px]">Peeled Digit (n % 10)</div>
                                    <div className="text-xl font-bold mt-1">{lastDigit ?? '—'}</div>
                                </div>
                                <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF]/30 dark:text-[#5EEAD4]">
                                    <div className="text-[10px]">{mathPreset === 'armstrong' ? 'Cube Sum' : 'Reversed rev'}</div>
                                    <div className="text-xl font-bold mt-1">{accum}</div>
                                </div>
                            </div>

                            {curN === 0 && (
                                <div className="p-2.5 rounded-xl bg-[#0D181B] border border-[#1E2E33] font-mono text-xs text-[#2DD4BF]">
                                    {mathPreset === 'reverse'
                                        ? `Loop Done! Reversed ${mathStartN} -> ${accum}`
                                        : mathPreset === 'palindrome'
                                            ? `Loop Done! ${mathStartN} == ${accum} -> ${mathStartN === accum ? 'PALINDROME (true)' : 'NOT Palindrome (false)'}`
                                            : `Loop Done! Cube Sum = ${accum} -> ${mathStartN === accum ? 'ARMSTRONG (true)' : 'NOT Armstrong (false)'}`}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            {/* Compact Quick-Reference Table */}
            <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2.5">
                    <Layers className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        Pattern Formulas &amp; Math Loop Idioms Quick-Reference
                    </h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                <th className="py-2 px-3 font-semibold">Idiom / Formula</th>
                                <th className="py-2 px-3 font-semibold">Role</th>
                                <th className="py-2 px-3 font-semibold">Plain-English Meaning</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                            {QUICK_REF_ROWS.map((r) => (
                                <tr key={r.idiom} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                    <td className="py-1.5 px-3 font-mono font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">{r.idiom}</td>
                                    <td className="py-1.5 px-3 font-semibold whitespace-nowrap">{r.role}</td>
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
                        &gt;_ C++ Module 3.6 Grid &amp; Digit-Peeling Trace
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
