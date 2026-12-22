import React, { useEffect, useMemo, useState } from 'react';
import {
    Check,
    Clock,
    Copy,
    Pause,
    Play,
    RotateCcw,
    Terminal,
    Triangle,
    Zap,
} from 'lucide-react';

const QUICK_REF_ROWS = [
    {
        topic: 'Modular Rules',
        rule: '(a+b)%m, (a×b)%m, (a-b+m)%m — NO direct division!',
    },
    {
        topic: 'Fast Exponentiation',
        rule: 'Square base & halve exp → O(log exp) instead of O(exp)',
    },
    {
        topic: 'Mod Inverse (Prime M)',
        rule: "a⁻¹ ≡ a^(M-2) mod M (Fermat's Little Theorem)",
    },
    {
        topic: 'nCr (Pascal)',
        rule: 'n! / (r! · (n-r)!) or dp[n][r] = dp[n-1][r-1] + dp[n-1][r]',
    },
];

const MOD_CODE = [
    'int addMod(int a, int b, int m) { return (a + b) % m; }',
    'int subMod(int a, int b, int m) { return (a - b + m) % m; }',
    'int mulMod(int a, int b, int m) { return (1LL * a * b) % m; }',
    '// NO direct division! Find b⁻¹ so (b * inv) % m == 1',
    'int divMod(int a, int b, int m) {',
    '    int inv = modInverse(b, m); // Fermat: b^(m-2) % m',
    '    return (1LL * a * inv) % m;',
    '}',
];

const FAST_POW_CODE = [
    'long long fastPow(long long base, long long exp, long long m) {',
    '    long long result = 1;',
    '    base %= m;',
    '    while (exp > 0) {',
    '        if (exp & 1) result = (result * base) % m; // bit is 1!',
    '        base = (base * base) % m;               // square base',
    '        exp >>= 1;                              // halve exp',
    '    }',
    '    return result;',
    '}',
];

const PASCAL_CODE = [
    'long long dp[8][8] = {0};',
    'for (int i = 0; i <= n; i++) {',
    '    dp[i][0] = dp[i][i] = 1;',
    '    for (int j = 1; j < i; j++)',
    '        dp[i][j] = dp[i - 1][j - 1] + dp[i - 1][j];',
    '}',
    '// C(n, r) = dp[n][r] = n! / (r! * (n - r)!)',
];

function gcd(a, b) {
    let x = Math.abs(a);
    let y = Math.abs(b);
    while (y !== 0) {
        const t = x % y;
        x = y;
        y = t;
    }
    return x;
}

function modInverse(b, m) {
    const target = ((b % m) + m) % m;
    for (let x = 1; x < m; x++) {
        if ((target * x) % m === 1) return x;
    }
    return null;
}

function buildModTrace(aVal, bVal, mVal, op) {
    const m = mVal;
    const a = Math.max(0, Math.min(99, aVal));
    const b = Math.max(0, Math.min(99, bVal));
    const startHand = a % m;

    if (op === 'div') {
        const g = gcd(b, m);
        const inv = g === 1 ? modInverse(b, m) : null;
        if (inv === null) {
            return [
                {
                    hand: startHand,
                    wrapped: false,
                    rawLabel: `${a} ÷ ${b}`,
                    safeLabel: 'No Mod Inverse!',
                    line: 4,
                    msg: `Cannot divide by ${b} mod ${m} because gcd(${b}, ${m}) = ${g} ≠ 1! Try a coprime b (or prime M = 7).`,
                },
            ];
        }
        const safeAns = (startHand * inv) % m;
        return [
            {
                hand: startHand,
                wrapped: false,
                rawLabel: `${a} ÷ ${b}`,
                safeLabel: `Start at ${a} % ${m} = ${startHand}`,
                line: 5,
                msg: `Division is forbidden in mod math! First place hand at ${a} % ${m} = ${startHand}.`,
            },
            {
                hand: startHand,
                wrapped: false,
                rawLabel: `${b}⁻¹ mod ${m} = ${inv}`,
                safeLabel: `${b} × ${inv} ≡ 1 (mod ${m})`,
                line: 6,
                msg: `Found Modular Inverse: ${b}⁻¹ ≡ ${inv} (mod ${m}) because (${b} × ${inv}) % ${m} = 1.`,
            },
            {
                hand: safeAns,
                wrapped: startHand * inv >= m,
                rawLabel: `${a} × ${inv} = ${startHand * inv}`,
                safeLabel: `(${startHand} × ${inv}) % ${m} = ${safeAns}`,
                line: 7,
                msg: `Multiply instead of divide: (${startHand} × ${inv}) % ${m} = ${safeAns}!`,
            },
        ];
    }

    const raw = op === 'add' ? a + b : op === 'sub' ? a - b : a * b;
    const safe = ((raw % m) + m) % m;
    const wrapped = op === 'add' ? startHand + b >= m : op === 'sub' ? startHand - b < 0 : startHand * b >= m;
    const opSymbol = op === 'add' ? '+' : op === 'sub' ? '-' : '×';
    const lineNum = op === 'add' ? 1 : op === 'sub' ? 2 : 3;

    return [
        {
            hand: startHand,
            wrapped: false,
            rawLabel: `${a} ${opSymbol} ${b}`,
            safeLabel: `Start: ${a} % ${m} = ${startHand}`,
            line: lineNum,
            msg: `Place the clock hand at ${a} % ${m} = ${startHand}. Now apply ${opSymbol} ${b}.`,
        },
        {
            hand: safe,
            wrapped,
            rawLabel: `${a} ${opSymbol} ${b} = ${raw}`,
            safeLabel:
                op === 'sub'
                    ? `(${a} - ${b} + ${m}) % ${m} = ${safe}`
                    : `(${a} ${opSymbol} ${b}) % ${m} = ${safe}`,
            line: lineNum,
            msg: wrapped
                ? `Hand wrapped around 0 on the mod-${m} clock! Raw = ${raw}, Safe (% ${m}) = ${safe}.`
                : `No wrap needed: ${raw} lands directly on ${safe} (mod ${m}).`,
        },
    ];
}

function buildFastPowTrace(baseVal, expVal, modVal) {
    const initBase = Math.max(1, Math.min(999, baseVal || 3));
    const initExp = Math.max(1, Math.min(31, expVal || 13));
    const m = Math.max(2, Math.min(10000, modVal || 100));

    let base = initBase % m;
    let exp = initExp;
    let result = 1;
    const bitStr = initExp.toString(2);

    const steps = [
        {
            result,
            base,
            exp,
            activeBitIdx: bitStr.length - 1,
            bitVal: exp & 1,
            action: 'init',
            done: false,
            line: 2,
            msg: `Compute ${initBase}^${initExp} mod ${m}. Binary of ${initExp} is ${bitStr}. Start result = 1, base = ${base}.`,
        },
    ];

    let stepOffset = 0;
    while (exp > 0) {
        const bit = exp & 1;
        const activeBitIdx = bitStr.length - 1 - stepOffset;
        const prevResult = result;
        if (bit === 1) {
            result = (result * base) % m;
        }
        steps.push({
            result,
            base,
            exp,
            activeBitIdx,
            bitVal: bit,
            action: bit === 1 ? 'multiply' : 'skip',
            done: false,
            line: 5,
            msg:
                bit === 1
                    ? `Bit is 1! MULTIPLY: result = (${prevResult} × ${base}) % ${m} = ${result}.`
                    : `Bit is 0! SKIP multiplying result (stays ${result}).`,
        });

        const nextBase = (base * base) % m;
        const nextExp = exp >> 1;
        steps.push({
            result,
            base: nextBase,
            exp: nextExp,
            activeBitIdx,
            bitVal: bit,
            action: 'square',
            done: nextExp === 0,
            line: nextExp === 0 ? 9 : 6,
            msg:
                nextExp === 0
                    ? `exp shifted to 0 -> DONE! ${initBase}^${initExp} mod ${m} = ${result} in just ${stepOffset + 1} loop rounds (vs ${initExp} naive steps!).`
                    : `Square base: (${base}²) % ${m} = ${nextBase}, and halve exp: ${exp} >> 1 = ${nextExp}.`,
        });

        base = nextBase;
        exp = nextExp;
        stepOffset += 1;
    }

    return steps;
}

function buildPascalTriangle(maxRow = 7) {
    const tri = [];
    for (let i = 0; i <= maxRow; i++) {
        const row = [1];
        for (let j = 1; j < i; j++) {
            row.push(tri[i - 1][j - 1] + tri[i - 1][j]);
        }
        if (i > 0) row.push(1);
        tri.push(row);
    }
    return tri;
}

function factorial(n) {
    let f = 1;
    for (let i = 2; i <= n; i++) f *= i;
    return f;
}

export default function DsaModularCombinatoricsVisualizer() {
    const [mode, setMode] = useState('mod'); // 'mod' | 'pow' | 'ncr'
    const [copied, setCopied] = useState(false);

    // Tab 1 state
    const [modM, setModM] = useState(12);
    const [modA, setModA] = useState(8);
    const [modB, setModB] = useState(7);
    const [modOp, setModOp] = useState('add');

    // Tab 2 state
    const [powBase, setPowBase] = useState(3);
    const [powExp, setPowExp] = useState(13);
    const [powMod, setPowMod] = useState(100);

    // Tab 3 state
    const [selN, setSelN] = useState(4);
    const [selR, setSelR] = useState(2);
    const [pascalFormulaView, setPascalFormulaView] = useState(false);

    const [stepIdx, setStepIdx] = useState(0);
    const [playing, setPlaying] = useState(false);

    const modTrace = useMemo(() => buildModTrace(modA, modB, modM, modOp), [modA, modB, modM, modOp]);
    const powTrace = useMemo(() => buildFastPowTrace(powBase, powExp, powMod), [powBase, powExp, powMod]);
    const pascalTri = useMemo(() => buildPascalTriangle(7), []);

    const pascalTrace = useMemo(() => {
        const steps = [];
        for (let row = 0; row <= selN; row++) {
            steps.push({
                builtUpTo: row,
                line: row === selN ? 7 : 5,
                msg:
                    row === 0
                        ? 'Row 0: C(0, 0) = 1.'
                        : row < selN
                          ? `Built Row ${row}: [${pascalTri[row].join(', ')}] by adding pairs above.`
                          : `Row ${selN} ready! C(${selN}, ${selR}) = ${pascalTri[selN][selR]} (${
                                selR === 0 || selR === selN
                                    ? 'edge cell = 1'
                                    : `${pascalTri[selN - 1][selR - 1]} + ${pascalTri[selN - 1][selR]} = ${pascalTri[selN][selR]}`
                            }).`,
            });
        }
        return steps;
    }, [selN, selR, pascalTri]);

    const activeTrace = mode === 'mod' ? modTrace : mode === 'pow' ? powTrace : pascalTrace;
    const clampedStepIdx = Math.min(stepIdx, activeTrace.length - 1);
    const currentStep = activeTrace[clampedStepIdx];
    const isAutoPlaying = playing && clampedStepIdx < activeTrace.length - 1;

    useEffect(() => {
        if (!isAutoPlaying) return undefined;
        const timer = setTimeout(() => {
            setStepIdx((prev) => {
                const next = Math.min(prev + 1, activeTrace.length - 1);
                if (next >= activeTrace.length - 1) setPlaying(false);
                return next;
            });
        }, 900);
        return () => clearTimeout(timer);
    }, [isAutoPlaying, clampedStepIdx, activeTrace.length]);

    const resetPlayback = (targetStep = 0) => {
        setPlaying(false);
        setStepIdx(targetStep);
    };

    const codeLines = mode === 'mod' ? MOD_CODE : mode === 'pow' ? FAST_POW_CODE : PASCAL_CODE;

    const handleCopy = () => {
        navigator.clipboard.writeText(codeLines.join('\n'));
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    const expBits = Math.max(1, Math.min(31, powExp || 13)).toString(2).split('');
    const naiveSteps = Math.max(1, Math.min(31, powExp || 13));
    const fastRounds = expBits.length;

    return (
        <div className="space-y-4 text-slate-800 dark:text-slate-100">
            {/* Slim Single-Row Mode Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-2.5 shadow-sm dark:border-[#1E2E33] dark:bg-[#111E22]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-slate-600 dark:bg-[#0D181B] dark:text-[#2DD4BF]">
                        MODULE 17.2
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setMode('mod');
                            resetPlayback(0);
                        }}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                            mode === 'mod'
                                ? 'bg-[#134E4A] text-white shadow-sm dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:hover:bg-[#17282E]'
                        }`}
                    >
                        <Clock className="h-3.5 w-3.5" />
                        1. Modular Clock (% M)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setMode('pow');
                            resetPlayback(0);
                        }}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                            mode === 'pow'
                                ? 'bg-[#134E4A] text-white shadow-sm dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:hover:bg-[#17282E]'
                        }`}
                    >
                        <Zap className="h-3.5 w-3.5" />
                        2. Fast Power (Binary Exp)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setMode('ncr');
                            resetPlayback(selN);
                        }}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                            mode === 'ncr'
                                ? 'bg-[#134E4A] text-white shadow-sm dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:hover:bg-[#17282E]'
                        }`}
                    >
                        <Triangle className="h-3.5 w-3.5" />
                        3. Combinatorics (nCr &amp; Pascal)
                    </button>
                </div>
            </div>

            {/* Split Workspace */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                {/* Left Panel: macOS Reference Code Window */}
                <div className="flex flex-col overflow-hidden rounded-2xl border border-[#1E2E33] bg-[#0D181B] shadow-sm lg:col-span-5">
                    <div className="flex items-center justify-between border-b border-[#1E2E33] bg-[#091215] px-4 py-2.5">
                        <div className="flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                            <span className="ml-2 font-mono text-[11px] text-slate-400">
                                &gt;_ modular_combinatorics.cpp
                            </span>
                        </div>
                        <button
                            type="button"
                            onClick={handleCopy}
                            className="flex items-center gap-1 rounded-lg border border-[#1E2E33] bg-[#111E22] px-2 py-1 text-[11px] font-medium text-slate-300 hover:border-[#2DD4BF]/50 hover:text-white"
                        >
                            {copied ? (
                                <>
                                    <Check className="h-3 w-3 text-[#2DD4BF]" />
                                    Copied
                                </>
                            ) : (
                                <>
                                    <Copy className="h-3 w-3" />
                                    Copy
                                </>
                            )}
                        </button>
                    </div>

                    <div className="flex-1 overflow-x-auto p-3 font-mono text-[12px] leading-relaxed">
                        {codeLines.map((line, idx) => {
                            const lineNum = idx + 1;
                            const isActive = currentStep?.line === lineNum;
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start gap-3 rounded-md px-2 py-0.5 transition-colors ${
                                        isActive
                                            ? 'border-l-2 border-[#2DD4BF] bg-[#2DD4BF]/15 text-[#2DD4BF]'
                                            : 'text-slate-300'
                                    }`}
                                >
                                    <span className="w-5 shrink-0 select-none text-right text-[11px] text-slate-500">
                                        {lineNum}
                                    </span>
                                    <pre className="whitespace-pre">{line}</pre>
                                </div>
                            );
                        })}
                    </div>

                    <div className="border-t border-[#1E2E33] bg-[#091215]/70 px-4 py-3 text-xs text-slate-300">
                        <span className="font-semibold text-[#2DD4BF]">Mental Model: </span>
                        Modulo wraps numbers around a <code className="text-amber-300">0..M-1</code> clock; Fast
                        Exponentiation squares the base across binary bits of <code className="text-emerald-300">exp</code>;
                        Pascal&apos;s Triangle adds two parents to count teams!
                    </div>
                </div>

                {/* Right Panel: Play & Learn Stage */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm dark:border-[#1E2E33] dark:bg-[#111E22] lg:col-span-7">
                    <div className="space-y-4">
                        {/* Stage Header + Controls */}
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3 dark:border-[#1E2E33]">
                            <div>
                                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                                    {mode === 'mod' && 'Modular Arithmetic — The Wrap-Around Clock!'}
                                    {mode === 'pow' && 'Fast Exponentiation — Binary Power Shortcut!'}
                                    {mode === 'ncr' && "Combinatorics — nCr & Pascal's Triangle!"}
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {mode === 'mod' &&
                                        'Numbers wrap around 0..M-1. Subtraction adds +M; division uses Modular Inverse.'}
                                    {mode === 'pow' &&
                                        'Check the right-most binary bit of exp: multiply if 1, skip if 0, then square base.'}
                                    {mode === 'ncr' &&
                                        'Click any cell in rows 0..7 to light up its two parent cells right above it.'}
                                </p>
                            </div>

                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setPlaying(false);
                                        setStepIdx((prev) => Math.min(prev + 1, activeTrace.length - 1));
                                    }}
                                    disabled={clampedStepIdx >= activeTrace.length - 1}
                                    className="rounded-xl bg-[#134E4A] px-3 py-1.5 text-xs font-semibold text-white transition hover:opacity-90 disabled:opacity-40 dark:bg-[#2DD4BF] dark:text-[#0B1416]"
                                >
                                    Step ▶
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (clampedStepIdx >= activeTrace.length - 1) setStepIdx(0);
                                        setPlaying((p) => !p);
                                    }}
                                    className="flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-[#1E2E33] dark:bg-[#0D181B] dark:text-slate-200 dark:hover:bg-[#17282E]"
                                >
                                    {isAutoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                                    {isAutoPlaying ? 'Pause' : 'Play'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => resetPlayback(0)}
                                    className="flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-[#1E2E33] dark:bg-[#0D181B] dark:text-slate-200 dark:hover:bg-[#17282E]"
                                >
                                    <RotateCcw className="h-3.5 w-3.5" />
                                    Reset
                                </button>
                            </div>
                        </div>

                        {/* TAB 1: MODULAR CLOCK */}
                        {mode === 'mod' && (
                            <div className="space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-2.5 dark:bg-[#0D181B]">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                            Mod M:
                                        </span>
                                        {[7, 10, 12].map((mVal) => (
                                            <button
                                                key={mVal}
                                                type="button"
                                                onClick={() => {
                                                    setModM(mVal);
                                                    resetPlayback(0);
                                                }}
                                                className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold transition ${
                                                    modM === mVal
                                                        ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                                        : 'bg-white text-slate-700 ring-1 ring-[#E2E8F0] dark:bg-[#111E22] dark:text-slate-300 dark:ring-[#1E2E33]'
                                                }`}
                                            >
                                                M = {mVal}
                                            </button>
                                        ))}
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <label className="flex items-center gap-1 text-xs font-semibold">
                                            <span>a=</span>
                                            <input
                                                type="number"
                                                min={0}
                                                max={99}
                                                value={modA}
                                                onChange={(e) => {
                                                    setModA(Math.max(0, Number(e.target.value) || 0));
                                                    resetPlayback(0);
                                                }}
                                                className="w-14 rounded-lg border border-[#E2E8F0] bg-white px-2 py-1 font-mono text-xs font-bold dark:border-[#1E2E33] dark:bg-[#111E22]"
                                            />
                                        </label>
                                        <label className="flex items-center gap-1 text-xs font-semibold">
                                            <span>b=</span>
                                            <input
                                                type="number"
                                                min={0}
                                                max={99}
                                                value={modB}
                                                onChange={(e) => {
                                                    setModB(Math.max(0, Number(e.target.value) || 0));
                                                    resetPlayback(0);
                                                }}
                                                className="w-14 rounded-lg border border-[#E2E8F0] bg-white px-2 py-1 font-mono text-xs font-bold dark:border-[#1E2E33] dark:bg-[#111E22]"
                                            />
                                        </label>
                                    </div>
                                </div>

                                {/* Operation Pills */}
                                <div className="flex flex-wrap gap-1.5">
                                    {[
                                        { id: 'add', label: '+ Add' },
                                        { id: 'sub', label: '- Sub' },
                                        { id: 'mul', label: '× Mul' },
                                        { id: 'div', label: '÷ Mod Inverse' },
                                    ].map((op) => (
                                        <button
                                            key={op.id}
                                            type="button"
                                            onClick={() => {
                                                setModOp(op.id);
                                                resetPlayback(0);
                                            }}
                                            className={`rounded-lg px-3 py-1 text-xs font-semibold transition ${
                                                modOp === op.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:hover:bg-[#17282E]'
                                            }`}
                                        >
                                            {op.label}
                                        </button>
                                    ))}
                                </div>

                                {/* SVG Modular Clock + Raw vs Safe Badge */}
                                <div className="grid grid-cols-1 items-center gap-4 sm:grid-cols-2">
                                    <div className="flex justify-center rounded-xl border border-[#E2E8F0] bg-slate-50/70 p-3 dark:border-[#1E2E33] dark:bg-[#0D181B]">
                                        <svg viewBox="0 0 220 220" className="h-52 w-52">
                                            <circle
                                                cx="110"
                                                cy="110"
                                                r="82"
                                                fill="none"
                                                stroke="currentColor"
                                                className="text-slate-200 dark:text-[#1E2E33]"
                                                strokeWidth="4"
                                            />
                                            {currentStep?.wrapped && (
                                                <circle
                                                    cx="110"
                                                    cy="110"
                                                    r="82"
                                                    fill="none"
                                                    stroke="#F59E0B"
                                                    strokeWidth="4"
                                                    strokeDasharray="10 6"
                                                    className="opacity-80"
                                                />
                                            )}
                                            {/* Hand */}
                                            {(() => {
                                                const angle = ((currentStep?.hand ?? 0) / modM) * 2 * Math.PI - Math.PI / 2;
                                                const hx = 110 + 58 * Math.cos(angle);
                                                const hy = 110 + 58 * Math.sin(angle);
                                                return (
                                                    <>
                                                        <line
                                                            x1="110"
                                                            y1="110"
                                                            x2={hx}
                                                            y2={hy}
                                                            stroke="#2DD4BF"
                                                            strokeWidth="4"
                                                            strokeLinecap="round"
                                                        />
                                                        <circle cx="110" cy="110" r="5" fill="#134E4A" />
                                                    </>
                                                );
                                            })()}

                                            {/* Ticks 0..M-1 */}
                                            {Array.from({ length: modM }, (_, i) => {
                                                const angle = (i / modM) * 2 * Math.PI - Math.PI / 2;
                                                const nx = 110 + 82 * Math.cos(angle);
                                                const ny = 110 + 82 * Math.sin(angle);
                                                const isHand = currentStep?.hand === i;
                                                return (
                                                    <g key={i}>
                                                        <circle
                                                            cx={nx}
                                                            cy={ny}
                                                            r={isHand ? 14 : 11}
                                                            fill={isHand ? '#10B981' : '#FFFFFF'}
                                                            stroke={isHand ? '#047857' : '#CBD5E1'}
                                                            strokeWidth="1.5"
                                                        />
                                                        <text
                                                            x={nx}
                                                            y={ny + 4}
                                                            textAnchor="middle"
                                                            className="font-mono text-[11px] font-bold"
                                                            fill={isHand ? '#FFFFFF' : '#0F172A'}
                                                        >
                                                            {i}
                                                        </text>
                                                    </g>
                                                );
                                            })}
                                        </svg>
                                    </div>

                                    <div className="space-y-2.5">
                                        <div className="rounded-xl border border-[#E2E8F0] bg-slate-50 p-3 dark:border-[#1E2E33] dark:bg-[#0D181B]">
                                            <div className="text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                                                Raw Answer
                                            </div>
                                            <div className="mt-0.5 font-mono text-sm font-bold text-slate-800 dark:text-slate-100">
                                                {currentStep?.rawLabel}
                                            </div>
                                        </div>
                                        <div className="rounded-xl border border-emerald-200 bg-[#ECFDF5] p-3 dark:border-emerald-800/50 dark:bg-emerald-950/30">
                                            <div className="text-[11px] font-semibold uppercase text-[#047857] dark:text-emerald-300">
                                                % {modM} Safe Answer
                                            </div>
                                            <div className="mt-0.5 font-mono text-sm font-bold text-[#047857] dark:text-emerald-300">
                                                {currentStep?.safeLabel}
                                            </div>
                                        </div>
                                        {currentStep?.wrapped && (
                                            <div className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-xs font-semibold text-amber-800 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-200">
                                                Wrap-Around Detected! Crossed 0 on the mod-{modM} clock.
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* TAB 2: FAST EXPONENTIATION */}
                        {mode === 'pow' && (
                            <div className="space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-2.5 dark:bg-[#0D181B]">
                                    <div className="flex flex-wrap items-center gap-2">
                                        <label className="flex items-center gap-1 text-xs font-semibold">
                                            <span>base=</span>
                                            <input
                                                type="number"
                                                min={1}
                                                max={999}
                                                value={powBase}
                                                onChange={(e) => {
                                                    setPowBase(Math.max(1, Number(e.target.value) || 1));
                                                    resetPlayback(0);
                                                }}
                                                className="w-14 rounded-lg border border-[#E2E8F0] bg-white px-2 py-1 font-mono text-xs font-bold dark:border-[#1E2E33] dark:bg-[#111E22]"
                                            />
                                        </label>
                                        <label className="flex items-center gap-1 text-xs font-semibold">
                                            <span>exp=</span>
                                            <input
                                                type="number"
                                                min={1}
                                                max={31}
                                                value={powExp}
                                                onChange={(e) => {
                                                    setPowExp(Math.max(1, Math.min(31, Number(e.target.value) || 1)));
                                                    resetPlayback(0);
                                                }}
                                                className="w-14 rounded-lg border border-[#E2E8F0] bg-white px-2 py-1 font-mono text-xs font-bold dark:border-[#1E2E33] dark:bg-[#111E22]"
                                            />
                                        </label>
                                        <label className="flex items-center gap-1 text-xs font-semibold">
                                            <span>mod=</span>
                                            <input
                                                type="number"
                                                min={2}
                                                max={10000}
                                                value={powMod}
                                                onChange={(e) => {
                                                    setPowMod(Math.max(2, Number(e.target.value) || 2));
                                                    resetPlayback(0);
                                                }}
                                                className="w-16 rounded-lg border border-[#E2E8F0] bg-white px-2 py-1 font-mono text-xs font-bold dark:border-[#1E2E33] dark:bg-[#111E22]"
                                            />
                                        </label>
                                    </div>

                                    <div className="flex gap-1.5">
                                        {[
                                            { label: '3^13 mod 100', b: 3, e: 13, m: 100 },
                                            { label: '2^10 mod 1000', b: 2, e: 10, m: 1000 },
                                        ].map((p) => (
                                            <button
                                                key={p.label}
                                                type="button"
                                                onClick={() => {
                                                    setPowBase(p.b);
                                                    setPowExp(p.e);
                                                    setPowMod(p.m);
                                                    resetPlayback(0);
                                                }}
                                                className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold transition ${
                                                    powBase === p.b && powExp === p.e && powMod === p.m
                                                        ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                                        : 'bg-white text-slate-700 ring-1 ring-[#E2E8F0] dark:bg-[#111E22] dark:text-slate-300 dark:ring-[#1E2E33]'
                                                }`}
                                            >
                                                {p.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Binary Bit Strip */}
                                <div className="rounded-xl border border-[#E2E8F0] bg-slate-50/70 p-3 dark:border-[#1E2E33] dark:bg-[#0D181B]">
                                    <div className="mb-2 flex items-center justify-between text-xs font-semibold">
                                        <span>Binary Bits of exp = {powExp}:</span>
                                        <span className="rounded-lg bg-emerald-100 px-2 py-0.5 font-mono text-[11px] font-bold text-[#047857] dark:bg-emerald-950/50 dark:text-emerald-300">
                                            Naive: {naiveSteps} steps vs Fast Exp: {fastRounds} rounds!
                                        </span>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        {expBits.map((bit, idx) => {
                                            const isActive = currentStep?.activeBitIdx === idx;
                                            const isOne = bit === '1';
                                            return (
                                                <div
                                                    key={idx}
                                                    className={`flex h-12 w-12 flex-col items-center justify-center rounded-xl border font-mono text-sm font-extrabold transition-all ${
                                                        isActive && isOne
                                                            ? 'border-emerald-500 bg-emerald-500 text-white ring-2 ring-emerald-400/50'
                                                            : isActive && !isOne
                                                              ? 'border-amber-400 bg-amber-400 text-slate-900 ring-2 ring-amber-300/60'
                                                              : 'border-[#E2E8F0] bg-white text-slate-700 dark:border-[#1E2E33] dark:bg-[#111E22] dark:text-slate-200'
                                                    }`}
                                                >
                                                    <span>{bit}</span>
                                                    {isActive && (
                                                        <span className="text-[9px] font-bold uppercase">
                                                            {isOne ? 'MUL!' : 'SKIP'}
                                                        </span>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Register Card */}
                                <div className="grid grid-cols-3 gap-3">
                                    <div className="rounded-xl border border-emerald-200 bg-[#ECFDF5] p-3 text-center dark:border-emerald-800/50 dark:bg-emerald-950/30">
                                        <div className="text-[11px] font-semibold uppercase text-[#047857] dark:text-emerald-300">
                                            result
                                        </div>
                                        <div className="mt-0.5 font-mono text-xl font-extrabold text-[#047857] dark:text-emerald-300">
                                            {currentStep?.result}
                                        </div>
                                    </div>
                                    <div className="rounded-xl border border-[#E2E8F0] bg-slate-50 p-3 text-center dark:border-[#1E2E33] dark:bg-[#0D181B]">
                                        <div className="text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                                            base
                                        </div>
                                        <div className="mt-0.5 font-mono text-xl font-extrabold text-slate-800 dark:text-[#2DD4BF]">
                                            {currentStep?.base}
                                        </div>
                                    </div>
                                    <div className="rounded-xl border border-[#E2E8F0] bg-slate-50 p-3 text-center dark:border-[#1E2E33] dark:bg-[#0D181B]">
                                        <div className="text-[11px] font-semibold uppercase text-slate-500 dark:text-slate-400">
                                            exp
                                        </div>
                                        <div className="mt-0.5 font-mono text-xl font-extrabold text-slate-800 dark:text-slate-100">
                                            {currentStep?.exp}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* TAB 3: COMBINATORICS (nCr & PASCAL) */}
                        {mode === 'ncr' && (
                            <div className="space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-2.5 dark:bg-[#0D181B]">
                                    <div className="flex flex-wrap items-center gap-3">
                                        <label className="flex items-center gap-1.5 text-xs font-semibold">
                                            <span>n = {selN}</span>
                                            <input
                                                type="range"
                                                min={0}
                                                max={7}
                                                value={selN}
                                                onChange={(e) => {
                                                    const nextN = Number(e.target.value);
                                                    setSelN(nextN);
                                                    if (selR > nextN) setSelR(nextN);
                                                    resetPlayback(nextN);
                                                }}
                                                className="accent-[#134E4A] dark:accent-[#2DD4BF]"
                                            />
                                        </label>
                                        <label className="flex items-center gap-1.5 text-xs font-semibold">
                                            <span>r = {selR}</span>
                                            <input
                                                type="range"
                                                min={0}
                                                max={selN}
                                                value={selR}
                                                onChange={(e) => {
                                                    setSelR(Number(e.target.value));
                                                    resetPlayback(selN);
                                                }}
                                                className="accent-[#134E4A] dark:accent-[#2DD4BF]"
                                            />
                                        </label>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() => setPascalFormulaView((v) => !v)}
                                        className="rounded-lg bg-white px-2.5 py-1 font-mono text-[11px] font-bold text-[#134E4A] ring-1 ring-[#E2E8F0] hover:bg-slate-100 dark:bg-[#111E22] dark:text-[#2DD4BF] dark:ring-[#1E2E33]"
                                    >
                                        {pascalFormulaView ? 'Show Pascal View' : 'Pascal ↔ Formula View'}
                                    </button>
                                </div>

                                {!pascalFormulaView ? (
                                    <div className="flex flex-col items-center gap-1.5 rounded-xl border border-[#E2E8F0] bg-slate-50/60 p-3 dark:border-[#1E2E33] dark:bg-[#0D181B]">
                                        {pascalTri.map((row, rIdx) => {
                                            const built = rIdx <= (currentStep?.builtUpTo ?? selN);
                                            return (
                                                <div
                                                    key={rIdx}
                                                    className={`flex items-center gap-1.5 transition-opacity ${
                                                        built ? 'opacity-100' : 'opacity-25'
                                                    }`}
                                                >
                                                    {row.map((val, cIdx) => {
                                                        const isSelected = rIdx === selN && cIdx === selR;
                                                        const isParent =
                                                            selN > 0 &&
                                                            rIdx === selN - 1 &&
                                                            (cIdx === selR - 1 || cIdx === selR);

                                                        return (
                                                            <button
                                                                key={cIdx}
                                                                type="button"
                                                                onClick={() => {
                                                                    setSelN(rIdx);
                                                                    setSelR(cIdx);
                                                                    resetPlayback(rIdx);
                                                                }}
                                                                className={`flex h-8 min-w-[2.1rem] items-center justify-center rounded-lg border px-1.5 font-mono text-xs font-bold transition-all ${
                                                                    isSelected
                                                                        ? 'border-emerald-500 bg-emerald-500 text-white ring-2 ring-emerald-400/50'
                                                                        : isParent
                                                                          ? 'border-[#134E4A] bg-teal-100 text-[#134E4A] ring-2 ring-teal-400/40 dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                                          : 'border-[#E2E8F0] bg-white text-slate-700 hover:border-teal-400 dark:border-[#1E2E33] dark:bg-[#111E22] dark:text-slate-200'
                                                                }`}
                                                            >
                                                                {val}
                                                            </button>
                                                        );
                                                    })}
                                                </div>
                                            );
                                        })}
                                    </div>
                                ) : (
                                    <div className="rounded-xl border border-[#E2E8F0] bg-slate-50/70 p-4 text-center font-mono text-xs dark:border-[#1E2E33] dark:bg-[#0D181B]">
                                        <div className="text-slate-500 dark:text-slate-400">
                                            C({selN}, {selR}) = {selN}! / ({selR}! · ({selN}-{selR})!)
                                        </div>
                                        <div className="mt-2 text-sm font-bold text-slate-800 dark:text-slate-100">
                                            = {factorial(selN)} / ({factorial(selR)} × {factorial(selN - selR)}) ={' '}
                                            <span className="text-emerald-600 dark:text-emerald-400">
                                                {pascalTri[selN][selR]}
                                            </span>
                                        </div>
                                    </div>
                                )}

                                {/* Bottom Result Badge */}
                                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-[#ECFDF5] px-3 py-2 text-xs dark:border-emerald-800/50 dark:bg-emerald-950/30">
                                    <span className="font-mono font-bold text-[#047857] dark:text-emerald-300">
                                        {selN > 0 && selR > 0 && selR < selN
                                            ? `${pascalTri[selN - 1][selR - 1]} + ${pascalTri[selN - 1][selR]} = ${pascalTri[selN][selR]}`
                                            : 'Boundary cell = 1'}
                                    </span>
                                    <span className="rounded-lg bg-emerald-600 px-2.5 py-0.5 font-mono text-xs font-extrabold text-white">
                                        C({selN}, {selR}) = {pascalTri[selN][selR]} ways
                                    </span>
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Step Progress Bar */}
                    <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-[11px] text-slate-500 dark:border-[#1E2E33] dark:text-slate-400">
                        <span>
                            Step {clampedStepIdx + 1} of {activeTrace.length}
                        </span>
                        <div className="flex gap-1">
                            {activeTrace.map((_, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    aria-label={`Jump to step ${idx + 1}`}
                                    onClick={() => {
                                        setPlaying(false);
                                        setStepIdx(idx);
                                    }}
                                    className={`h-1.5 w-4 rounded-full transition-all ${
                                        idx === clampedStepIdx
                                            ? 'bg-[#134E4A] dark:bg-[#2DD4BF]'
                                            : idx < clampedStepIdx
                                              ? 'bg-teal-400/60'
                                              : 'bg-slate-200 dark:bg-[#1E2E33]'
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Panel: Real-Time Output + Quick-Reference Cheat Sheet */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm dark:border-[#1E2E33] dark:bg-[#111E22] lg:col-span-5">
                    <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#2DD4BF]">
                        <Terminal className="h-3.5 w-3.5" />
                        Real-Time Output
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-slate-50 p-3 font-mono text-xs leading-relaxed text-slate-800 dark:border-[#1E2E33] dark:bg-[#0D181B] dark:text-slate-200">
                        {currentStep?.msg}
                    </div>
                </div>

                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm dark:border-[#1E2E33] dark:bg-[#111E22] lg:col-span-7">
                    <div className="mb-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#2DD4BF]">
                        Quick-Reference Cheat Sheet
                    </div>
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                        {QUICK_REF_ROWS.map((row) => (
                            <div
                                key={row.topic}
                                className="rounded-xl border border-[#E2E8F0] bg-slate-50/70 px-3 py-2 dark:border-[#1E2E33] dark:bg-[#0D181B]"
                            >
                                <div className="text-[11px] font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                    {row.topic}
                                </div>
                                <div className="mt-0.5 font-mono text-[11px] text-slate-600 dark:text-slate-300">
                                    {row.rule}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
