import React, { useEffect, useMemo, useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Lock,
    Pause,
    Play,
    RotateCcw,
    ShieldAlert,
    ShieldCheck,
    Sparkles,
    Terminal,
} from 'lucide-react';

const QUICK_REF_ROWS = [
    {
        topic: 'Induction',
        rule: '1. Base Case (n=1) + 2. Step (k → k+1) = True for ALL n!',
    },
    {
        topic: 'Loop Invariant',
        rule: '1. Initialization → 2. Maintenance → 3. Termination',
    },
    {
        topic: 'Correctness',
        rule: 'Valid proof covers ALL inputs | 1 Counterexample breaks a buggy algorithm!',
    },
];

const INDUCTION_CODE = [
    '// Prove: 1 + 2 + ... + n == n * (n + 1) / 2',
    'bool baseCase(int n) { return 1 == 1 * (1 + 1) / 2; } // n = 1',
    'int inductiveStep(int k) {',
    '    int assumed = k * (k + 1) / 2;  // Assume Domino k falls',
    '    int nextSum = assumed + (k + 1); // Push Domino k + 1',
    '    return nextSum; // Equals (k + 1) * (k + 2) / 2!',
    '}',
];

const INVARIANT_MAX_CODE = [
    'int findMax(vector<int>& arr) {',
    '    int maxVal = arr[0]; // 1. INIT: max of arr[0..0]',
    '    for (int i = 1; i < arr.size(); i++) {',
    '        if (arr[i] > maxVal) maxVal = arr[i]; // 2. MAINTAIN',
    '    }',
    '    return maxVal; // 3. TERMINATION: max of arr[0..n-1]!',
    '}',
];

const INVARIANT_SUM_CODE = [
    'int prefixSum(vector<int>& arr) {',
    '    int sum = arr[0]; // 1. INIT: sum of arr[0..0]',
    '    for (int i = 1; i < arr.size(); i++) {',
    '        sum += arr[i]; // 2. MAINTAIN: sum of arr[0..i]',
    '    }',
    '    return sum; // 3. TERMINATION: sum of entire array!',
    '}',
];

const BUG_HUNT_CODE = [
    'int findMax(vector<int>& arr, bool buggy) {',
    '    int maxVal = buggy ? 0 : arr[0]; // BUG if maxVal = 0!',
    '    for (int i = (buggy ? 0 : 1); i < arr.size(); i++) {',
    '        if (arr[i] > maxVal) maxVal = arr[i];',
    '    }',
    '    return maxVal; // Fails on all-negative arrays if buggy!',
    '}',
];

const INV_ARR = [4, 2, 9, 5, 7];

function buildInductionTrace(breakBase, removeThree) {
    const steps = [];
    const total = 6;
    const lhs = (n) => (n * (n + 1)) / 2;

    if (breakBase) {
        steps.push({
            fallenCount: 0,
            activeDomino: 1,
            brokenAt: 1,
            lhsVal: 0,
            rhsVal: 1,
            line: 2,
            msg: 'SABOTAGE! Base Case (n = 1) failed — Domino #1 never gets pushed, so NONE of the dominoes fall!',
        });
        return steps;
    }

    steps.push({
        fallenCount: 1,
        activeDomino: 1,
        brokenAt: null,
        lhsVal: 1,
        rhsVal: 1,
        line: 2,
        msg: 'Base Case (n = 1): 1 = 1·(2)/2 = 1 ✓. Domino #1 falls!',
    });

    for (let k = 2; k <= total; k++) {
        if (removeThree && k === 3) {
            steps.push({
                fallenCount: 2,
                activeDomino: 3,
                brokenAt: 3,
                lhsVal: lhs(2),
                rhsVal: lhs(2),
                line: 5,
                msg: 'CHAIN BROKEN at #3! Domino #3 is missing — the inductive step (2 → 3) fails and #4, #5, #6 never fall!',
            });
            return steps;
        }
        const prevSum = lhs(k - 1);
        const curSum = prevSum + k;
        steps.push({
            fallenCount: k,
            activeDomino: k,
            brokenAt: null,
            lhsVal: curSum,
            rhsVal: lhs(k),
            line: k === total ? 6 : 5,
            msg: `Inductive Step (${k - 1} → ${k}): ${prevSum} + ${k} = ${curSum} == ${k}·(${k + 1})/2 ✓. Domino #${k} falls!`,
        });
    }

    return steps;
}

function buildInvariantTrace(preset) {
    const isMax = preset === 'max';
    const steps = [];
    let val = INV_ARR[0];

    steps.push({
        provenEnd: 0,
        activeIdx: 0,
        val,
        phase: 'INIT',
        initOk: true,
        maintOk: false,
        termOk: false,
        line: 2,
        msg: `1. INITIALIZATION: ${isMax ? 'maxVal' : 'sum'} = arr[0] = ${val}. Promise holds for [0..0]!`,
    });

    for (let i = 1; i < INV_ARR.length; i++) {
        if (isMax) {
            const updated = INV_ARR[i] > val;
            if (updated) val = INV_ARR[i];
            steps.push({
                provenEnd: i,
                activeIdx: i,
                val,
                phase: 'MAINTENANCE',
                initOk: true,
                maintOk: true,
                termOk: false,
                line: 4,
                msg: `2. MAINTENANCE (i=${i}): Compare arr[${i}]=${INV_ARR[i]} → ${updated ? `new maxVal=${val}` : `stays ${val}`}. Holds for [0..${i}]!`,
            });
        } else {
            val += INV_ARR[i];
            steps.push({
                provenEnd: i,
                activeIdx: i,
                val,
                phase: 'MAINTENANCE',
                initOk: true,
                maintOk: true,
                termOk: false,
                line: 4,
                msg: `2. MAINTENANCE (i=${i}): Add arr[${i}]=${INV_ARR[i]} → sum=${val}. Holds for [0..${i}]!`,
            });
        }
    }

    steps.push({
        provenEnd: INV_ARR.length - 1,
        activeIdx: -1,
        val,
        phase: 'TERMINATION',
        initOk: true,
        maintOk: true,
        termOk: true,
        line: 6,
        msg: `3. TERMINATION: Loop finished! ${isMax ? `maxVal = ${val}` : `sum = ${val}`} is PROVED for the entire array!`,
    });

    return steps;
}

function buildBugHuntTrace(arr, isBuggy) {
    const expectedMax = Math.max(...arr);
    let maxVal = isBuggy ? 0 : arr[0];
    const initBroken = isBuggy && maxVal > expectedMax;

    const steps = [
        {
            activeIdx: isBuggy ? -1 : 0,
            provenEnd: isBuggy ? -1 : 0,
            maxVal,
            expectedMax,
            broken: initBroken,
            done: false,
            line: 2,
            msg: isBuggy
                ? `INIT (Buggy): maxVal starts at 0 (not in array!). ${initBroken ? 'DANGER: 0 is already larger than every element!' : 'Looks harmless on positive numbers…'}`
                : `INIT (Fixed): maxVal = arr[0] = ${maxVal}. Guaranteed to be a real element in the array!`,
        },
    ];

    const startIdx = isBuggy ? 0 : 1;
    for (let i = startIdx; i < arr.length; i++) {
        const updated = arr[i] > maxVal;
        if (updated) maxVal = arr[i];
        steps.push({
            activeIdx: i,
            provenEnd: i,
            maxVal,
            expectedMax,
            broken: isBuggy && maxVal > expectedMax,
            done: false,
            line: 4,
            msg: `Compare arr[${i}] = ${arr[i]} vs maxVal = ${maxVal} → ${updated ? `updated to ${maxVal}` : `stays ${maxVal}`}.`,
        });
    }

    const failed = maxVal !== expectedMax;
    steps.push({
        activeIdx: -1,
        provenEnd: arr.length - 1,
        maxVal,
        expectedMax,
        broken: failed,
        done: true,
        line: 6,
        msg: failed
            ? `COUNTEREXAMPLE FOUND! Buggy code returned ${maxVal}, expected ${expectedMax}!`
            : `PASSES! Returned ${maxVal} (matches expected ${expectedMax}).`,
    });

    return steps;
}

export default function DsaInductionInvariantsVisualizer() {
    const [mode, setMode] = useState('induction'); // 'induction' | 'invariant' | 'bughunt'
    const [copied, setCopied] = useState(false);

    // Tab 1
    const [breakBase, setBreakBase] = useState(false);
    const [removeThree, setRemoveThree] = useState(false);

    // Tab 2
    const [invPreset, setInvPreset] = useState('max');

    // Tab 3
    const [isBuggy, setIsBuggy] = useState(true);
    const [testCaseKey, setTestCaseKey] = useState('neg');

    const [stepIdx, setStepIdx] = useState(0);
    const [playing, setPlaying] = useState(false);

    const testCases = useMemo(
        () => ({
            pos: { label: 'Positive [3, 7, 2, 9]', arr: [3, 7, 2, 9] },
            neg: { label: 'All Negative [-5, -2, -9]', arr: [-5, -2, -9] },
            single: { label: 'Single [-4]', arr: [-4] },
        }),
        [],
    );

    const inductionTrace = useMemo(
        () => buildInductionTrace(breakBase, removeThree),
        [breakBase, removeThree],
    );
    const invariantTrace = useMemo(() => buildInvariantTrace(invPreset), [invPreset]);
    const bugHuntTrace = useMemo(
        () => buildBugHuntTrace(testCases[testCaseKey].arr, isBuggy),
        [testCases, testCaseKey, isBuggy],
    );

    const activeTrace =
        mode === 'induction' ? inductionTrace : mode === 'invariant' ? invariantTrace : bugHuntTrace;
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

    const resetPlayback = (target = 0) => {
        setPlaying(false);
        setStepIdx(target);
    };

    const codeLines =
        mode === 'induction'
            ? INDUCTION_CODE
            : mode === 'invariant'
              ? invPreset === 'max'
                  ? INVARIANT_MAX_CODE
                  : INVARIANT_SUM_CODE
              : BUG_HUNT_CODE;

    const handleCopy = () => {
        navigator.clipboard.writeText(codeLines.join('\n'));
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="space-y-4 text-slate-800 dark:text-slate-100">
            {/* Slim Single-Row Mode Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-2.5 shadow-sm dark:border-[#1E2E33] dark:bg-[#111E22]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-slate-600 dark:bg-[#0D181B] dark:text-[#2DD4BF]">
                        MODULE 17.3
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setMode('induction');
                            resetPlayback(0);
                        }}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                            mode === 'induction'
                                ? 'bg-[#134E4A] text-white shadow-sm dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:hover:bg-[#17282E]'
                        }`}
                    >
                        <Sparkles className="h-3.5 w-3.5" />
                        1. Induction (Dominoes)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setMode('invariant');
                            resetPlayback(0);
                        }}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                            mode === 'invariant'
                                ? 'bg-[#134E4A] text-white shadow-sm dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:hover:bg-[#17282E]'
                        }`}
                    >
                        <ShieldCheck className="h-3.5 w-3.5" />
                        2. Loop Invariants (Promise)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setMode('bughunt');
                            resetPlayback(0);
                        }}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                            mode === 'bughunt'
                                ? 'bg-[#134E4A] text-white shadow-sm dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:hover:bg-[#17282E]'
                        }`}
                    >
                        <ShieldAlert className="h-3.5 w-3.5" />
                        3. Correctness &amp; Bug Hunt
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
                                &gt;_ induction_invariants.cpp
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
                        Induction = push Domino #1 + space them so each knocks the next. Loop Invariant = a pinky
                        promise kept at Init, Maintenance, and Termination. One counterexample breaks a buggy loop!
                    </div>
                </div>

                {/* Right Panel: Play & Learn Stage */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm dark:border-[#1E2E33] dark:bg-[#111E22] lg:col-span-7">
                    <div className="space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3 dark:border-[#1E2E33]">
                            <div>
                                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                                    {mode === 'induction' && 'Mathematical Induction — The Domino Chain!'}
                                    {mode === 'invariant' && 'Loop Invariants — The 3-Check Promise Shield!'}
                                    {mode === 'bughunt' && 'Correctness & Bug Hunt — Break It With 1 Counterexample!'}
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {mode === 'induction' &&
                                        'Prove 1 + 2 + … + n = n(n+1)/2. Try sabotaging Base Case or Domino #3!'}
                                    {mode === 'invariant' &&
                                        'Watch the proven prefix lock in emerald as INIT → MAINTENANCE → TERMINATION hold.'}
                                    {mode === 'bughunt' &&
                                        'A buggy maxVal = 0 passes positive arrays, then crashes on all-negative inputs!'}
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

                        {/* TAB 1: INDUCTION DOMINOES */}
                        {mode === 'induction' && (
                            <div className="space-y-4">
                                <div className="flex flex-wrap items-center gap-2 rounded-xl bg-slate-50 p-2.5 dark:bg-[#0D181B]">
                                    <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                        Sabotage Controls:
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setBreakBase((v) => !v);
                                            resetPlayback(0);
                                        }}
                                        className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                                            breakBase
                                                ? 'bg-rose-600 text-white'
                                                : 'bg-white text-slate-700 ring-1 ring-[#E2E8F0] hover:bg-rose-50 dark:bg-[#111E22] dark:text-slate-200 dark:ring-[#1E2E33]'
                                        }`}
                                    >
                                        {breakBase ? 'Base Case Broken ✕' : 'Break Base Case (n=1)'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setRemoveThree((v) => !v);
                                            resetPlayback(0);
                                        }}
                                        className={`rounded-lg px-2.5 py-1 text-xs font-bold transition ${
                                            removeThree
                                                ? 'bg-rose-600 text-white'
                                                : 'bg-white text-slate-700 ring-1 ring-[#E2E8F0] hover:bg-rose-50 dark:bg-[#111E22] dark:text-slate-200 dark:ring-[#1E2E33]'
                                        }`}
                                    >
                                        {removeThree ? 'Domino #3 Removed ✕' : 'Remove Domino #3 (Break k → k+1)'}
                                    </button>
                                </div>

                                {/* Animated SVG Domino Chain */}
                                <div className="rounded-xl border border-[#E2E8F0] bg-slate-50/70 p-3 dark:border-[#1E2E33] dark:bg-[#0D181B]">
                                    <svg viewBox="0 0 540 150" className="h-36 w-full">
                                        {[1, 2, 3, 4, 5, 6].map((n, idx) => {
                                            const x = 55 + idx * 82;
                                            const isRemoved = removeThree && n === 3;
                                            const hasFallen = n <= (currentStep?.fallenCount ?? 0) && !isRemoved;
                                            const isBrokenHere = currentStep?.brokenAt === n;
                                            const tilt = hasFallen ? 38 : 0;
                                            const fill = isBrokenHere
                                                ? '#E11D48'
                                                : hasFallen
                                                  ? '#10B981'
                                                  : '#334155';

                                            if (isRemoved) {
                                                return (
                                                    <g key={n}>
                                                        <rect
                                                            x={x - 15}
                                                            y={42}
                                                            width="30"
                                                            height="76"
                                                            rx="6"
                                                            fill="none"
                                                            stroke="#F43F5E"
                                                            strokeWidth="2"
                                                            strokeDasharray="5 4"
                                                        />
                                                        <text
                                                            x={x}
                                                            y={84}
                                                            textAnchor="middle"
                                                            fill="#F43F5E"
                                                            className="font-mono text-[11px] font-bold"
                                                        >
                                                            GAP
                                                        </text>
                                                    </g>
                                                );
                                            }

                                            return (
                                                <g
                                                    key={n}
                                                    onClick={() => {
                                                        setPlaying(false);
                                                        setStepIdx(Math.min(idx, activeTrace.length - 1));
                                                    }}
                                                    className="cursor-pointer"
                                                >
                                                    <g
                                                        transform={`rotate(${tilt} ${x} 118)`}
                                                        style={{ transition: 'transform 350ms ease' }}
                                                    >
                                                        <rect
                                                            x={x - 16}
                                                            y={40}
                                                            width="32"
                                                            height="78"
                                                            rx="7"
                                                            fill={fill}
                                                            stroke={isBrokenHere ? '#FDA4AF' : '#2DD4BF'}
                                                            strokeWidth="1.5"
                                                        />
                                                        <text
                                                            x={x}
                                                            y={78}
                                                            textAnchor="middle"
                                                            fill="#FFFFFF"
                                                            className="font-mono text-xs font-extrabold"
                                                        >
                                                            n={n}
                                                        </text>
                                                    </g>
                                                    <text
                                                        x={x}
                                                        y={138}
                                                        textAnchor="middle"
                                                        fill={hasFallen ? '#10B981' : isBrokenHere ? '#F43F5E' : '#94A3B8'}
                                                        className="font-mono text-[10px] font-bold"
                                                    >
                                                        {hasFallen ? 'PROVED!' : isBrokenHere ? 'BROKEN!' : `sum=${(n * (n + 1)) / 2}`}
                                                    </text>
                                                </g>
                                            );
                                        })}
                                    </svg>
                                </div>

                                {/* Verification Pill */}
                                <div
                                    className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 font-mono text-xs font-bold ${
                                        currentStep?.brokenAt
                                            ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-800/60 dark:bg-rose-950/40 dark:text-rose-300'
                                            : 'border-emerald-200 bg-[#ECFDF5] text-[#047857] dark:border-emerald-800/50 dark:bg-emerald-950/30 dark:text-emerald-300'
                                    }`}
                                >
                                    <span>
                                        {currentStep?.brokenAt
                                            ? `CHAIN BROKEN at Domino #${currentStep.brokenAt}!`
                                            : `LHS Sum = ${currentStep?.lhsVal} == RHS Formula = ${currentStep?.rhsVal} ✓`}
                                    </span>
                                    <span>
                                        {currentStep?.fallenCount} / 6 Dominoes Fallen
                                    </span>
                                </div>
                            </div>
                        )}

                        {/* TAB 2: LOOP INVARIANTS */}
                        {mode === 'invariant' && (
                            <div className="space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-2.5 dark:bg-[#0D181B]">
                                    <div className="flex gap-1.5">
                                        {[
                                            { id: 'max', label: 'Find Max' },
                                            { id: 'sum', label: 'Prefix Sum' },
                                        ].map((p) => (
                                            <button
                                                key={p.id}
                                                type="button"
                                                onClick={() => {
                                                    setInvPreset(p.id);
                                                    resetPlayback(0);
                                                }}
                                                className={`rounded-lg px-3 py-1 text-xs font-bold transition ${
                                                    invPreset === p.id
                                                        ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                                        : 'bg-white text-slate-700 ring-1 ring-[#E2E8F0] dark:bg-[#111E22] dark:text-slate-300 dark:ring-[#1E2E33]'
                                                }`}
                                            >
                                                {p.label}
                                            </button>
                                        ))}
                                    </div>
                                    <span className="font-mono text-xs font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                        {invPreset === 'max' ? 'maxVal' : 'sum'} = {currentStep?.val}
                                    </span>
                                </div>

                                {/* Invariant Shield Status Card */}
                                <div className="grid grid-cols-3 gap-2">
                                    {[
                                        { label: '1. INIT', ok: currentStep?.initOk },
                                        { label: '2. MAINTENANCE', ok: currentStep?.maintOk },
                                        { label: '3. TERMINATION', ok: currentStep?.termOk },
                                    ].map((chk) => (
                                        <div
                                            key={chk.label}
                                            className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 font-mono text-xs font-bold transition ${
                                                chk.ok
                                                    ? 'border-emerald-300 bg-[#ECFDF5] text-[#047857] dark:border-emerald-700/60 dark:bg-emerald-950/40 dark:text-emerald-300'
                                                    : 'border-[#E2E8F0] bg-slate-50 text-slate-400 dark:border-[#1E2E33] dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            <ShieldCheck className="h-3.5 w-3.5" />
                                            {chk.label} {chk.ok ? '✓' : ''}
                                        </div>
                                    ))}
                                </div>

                                {/* Array Cells with Proven Prefix */}
                                <div className="flex flex-wrap items-center justify-center gap-2.5 rounded-xl border border-[#E2E8F0] bg-slate-50/70 p-4 dark:border-[#1E2E33] dark:bg-[#0D181B]">
                                    {INV_ARR.map((num, idx) => {
                                        const isActive = currentStep?.activeIdx === idx;
                                        const isProven = idx <= (currentStep?.provenEnd ?? -1);
                                        return (
                                            <div
                                                key={idx}
                                                className={`relative flex h-14 w-14 flex-col items-center justify-center rounded-xl border font-mono transition-all ${
                                                    isActive
                                                        ? 'border-[#134E4A] bg-teal-500 text-white ring-2 ring-teal-400/50'
                                                        : isProven
                                                          ? 'border-emerald-400 bg-[#ECFDF5] text-[#047857] dark:border-emerald-600/60 dark:bg-emerald-950/40 dark:text-emerald-300'
                                                          : 'border-[#E2E8F0] bg-white text-slate-400 opacity-60 dark:border-[#1E2E33] dark:bg-[#111E22]'
                                                }`}
                                            >
                                                <span className="text-sm font-extrabold">{num}</span>
                                                <span className="text-[9px] font-semibold">i={idx}</span>
                                                {isProven && !isActive && (
                                                    <Lock className="absolute -right-1 -top-1 h-3.5 w-3.5 rounded-full bg-emerald-600 p-0.5 text-white" />
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* TAB 3: CORRECTNESS & BUG HUNT */}
                        {mode === 'bughunt' && (
                            <div className="space-y-4">
                                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-2.5 dark:bg-[#0D181B]">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsBuggy((v) => !v);
                                            resetPlayback(0);
                                        }}
                                        className={`rounded-lg px-3 py-1 font-mono text-xs font-bold transition ${
                                            isBuggy
                                                ? 'bg-rose-600 text-white'
                                                : 'bg-emerald-600 text-white'
                                        }`}
                                    >
                                        {isBuggy ? 'Buggy Code (max = 0) ↔ Switch to Fixed' : 'Fixed Code (max = arr[0]) ✓'}
                                    </button>

                                    <div className="flex flex-wrap gap-1.5">
                                        {Object.entries(testCases).map(([key, tc]) => (
                                            <button
                                                key={key}
                                                type="button"
                                                onClick={() => {
                                                    setTestCaseKey(key);
                                                    resetPlayback(0);
                                                }}
                                                className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold transition ${
                                                    testCaseKey === key
                                                        ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                                        : 'bg-white text-slate-700 ring-1 ring-[#E2E8F0] dark:bg-[#111E22] dark:text-slate-300 dark:ring-[#1E2E33]'
                                                }`}
                                            >
                                                {tc.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Array Elements */}
                                <div className="flex flex-wrap items-center justify-center gap-3 rounded-xl border border-[#E2E8F0] bg-slate-50/70 p-4 dark:border-[#1E2E33] dark:bg-[#0D181B]">
                                    {testCases[testCaseKey].arr.map((num, idx) => {
                                        const isActive = currentStep?.activeIdx === idx;
                                        return (
                                            <div
                                                key={idx}
                                                className={`flex h-14 w-14 flex-col items-center justify-center rounded-xl border font-mono transition-all ${
                                                    isActive
                                                        ? 'border-[#134E4A] bg-teal-500 text-white ring-2 ring-teal-400/50'
                                                        : 'border-[#E2E8F0] bg-white text-slate-800 dark:border-[#1E2E33] dark:bg-[#111E22] dark:text-slate-100'
                                                }`}
                                            >
                                                <span className="text-sm font-extrabold">{num}</span>
                                                <span className="text-[9px] font-semibold opacity-75">[{idx}]</span>
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Invariant Shield Banner */}
                                <div
                                    className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-3 font-mono text-xs font-bold ${
                                        currentStep?.broken
                                            ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-700/60 dark:bg-rose-950/40 dark:text-rose-300'
                                            : 'border-emerald-200 bg-[#ECFDF5] text-[#047857] dark:border-emerald-800/50 dark:bg-emerald-950/30 dark:text-emerald-300'
                                    }`}
                                >
                                    <div className="flex items-center gap-2">
                                        {currentStep?.broken ? (
                                            <AlertTriangle className="h-4 w-4 text-rose-500" />
                                        ) : (
                                            <ShieldCheck className="h-4 w-4 text-emerald-500" />
                                        )}
                                        <span>
                                            {currentStep?.broken
                                                ? `COUNTEREXAMPLE FOUND — RETURNS ${currentStep.maxVal}, EXPECTED ${currentStep.expectedMax}!`
                                                : `INVARIANT HOLDS — maxVal = ${currentStep?.maxVal}`}
                                        </span>
                                    </div>
                                    <span>Expected: {currentStep?.expectedMax}</span>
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
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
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
