import React, { useEffect, useMemo, useState } from 'react';
import {
    Calculator,
    Check,
    Copy,
    Grid,
    Layers,
    Pause,
    Play,
    RotateCcw,
    Sparkles,
    Terminal,
} from 'lucide-react';

const QUICK_REF_ROWS = [
    {
        topic: 'Sieve of Eratosthenes',
        rule: 'Cross out multiples starting at p² → O(n log log n)',
    },
    {
        topic: 'GCD (Euclidean)',
        rule: 'gcd(a, b) = gcd(b, a % b) → O(log(min(a, b)))',
    },
    {
        topic: 'LCM Shortcut',
        rule: 'lcm(a, b) = (a / gcd(a, b)) × b (divide first to avoid overflow!)',
    },
    {
        topic: 'Extended Euclidean',
        rule: 'Finds integers x, y so a·x + b·y = gcd(a, b)',
    },
];

const SIEVE_CODE = [
    'vector<bool> isPrime(n + 1, true);',
    'isPrime[0] = isPrime[1] = false; // 1 is not prime',
    'for (int p = 2; p * p <= n; p++) {',
    '    if (!isPrime[p]) continue;',
    '    for (int m = p * p; m <= n; m += p)',
    '        isPrime[m] = false; // stamp multiples',
    '}',
    '// Every unmarked number left is PRIME!',
];

const GCD_CODE = [
    'long long gcd(long long a, long long b) {',
    '    while (b != 0) {',
    '        long long r = a % b; // leftover remainder',
    '        a = b;',
    '        b = r;',
    '    }',
    '    return a; // remainder hit 0 -> GCD found!',
    '}',
    'long long lcm = (origA / gcd(origA, origB)) * origB;',
];

const EXT_GCD_CODE = [
    'int extGcd(int a, int b, int &x, int &y) {',
    '    if (b == 0) { x = 1; y = 0; return a; } // base',
    '    int x1, y1;',
    '    int g = extGcd(b, a % b, x1, y1); // go DOWN',
    '    x = y1;                           // walk UP',
    '    y = x1 - (a / b) * y1;',
    '    return g; // a*x + b*y == g',
    '}',
];

function buildSieveTrace(n) {
    const killedBy = Array(n + 1).fill(null);
    killedBy[1] = 1;
    const confirmedPrimes = [];
    const steps = [
        {
            p: null,
            activeMultiple: null,
            newlyStamped: [],
            killedBy: [...killedBy],
            confirmedPrimes: [],
            done: false,
            line: 2,
            msg: `Cross out 1 immediately — 1 is NOT a prime! Now hunt from p = 2 up to √${n} (p² ≤ ${n}).`,
        },
    ];

    for (let p = 2; p * p <= n; p++) {
        if (killedBy[p] !== null) {
            steps.push({
                p,
                activeMultiple: null,
                newlyStamped: [],
                killedBy: [...killedBy],
                confirmedPrimes: [...confirmedPrimes],
                done: false,
                line: 4,
                msg: `${p} was already stamped by ×${killedBy[p]} — skip it!`,
            });
            continue;
        }

        confirmedPrimes.push(p);
        const start = p * p;
        const multiples = [];
        for (let m = start; m <= n; m += p) {
            if (killedBy[m] === null) {
                killedBy[m] = p;
                multiples.push(m);
            }
        }

        steps.push({
            p,
            activeMultiple: start,
            newlyStamped: multiples,
            killedBy: [...killedBy],
            confirmedPrimes: [...confirmedPrimes],
            done: false,
            line: 6,
            msg: `Found PRIME p = ${p}! Stamp multiples starting at p² = ${start}: [${multiples.length ? multiples.join(', ') : 'none new'}].`,
        });
    }

    const finalPrimes = [];
    for (let i = 2; i <= n; i++) {
        if (killedBy[i] === null) finalPrimes.push(i);
    }

    steps.push({
        p: null,
        activeMultiple: null,
        newlyStamped: [],
        killedBy: [...killedBy],
        confirmedPrimes: finalPrimes,
        done: true,
        line: 8,
        msg: `Stopped because next p² > ${n}! Every surviving number (${finalPrimes.length} total) is PRIME!`,
    });

    return steps;
}

function buildGcdTrace(origA, origB) {
    let a = Math.max(1, Math.min(999, Math.abs(origA) || 48));
    let b = Math.max(1, Math.min(999, Math.abs(origB) || 18));
    const initA = a;
    const initB = b;

    const steps = [
        {
            a,
            b,
            q: Math.floor(a / b),
            r: a % b,
            done: false,
            gcd: null,
            lcm: null,
            line: 1,
            msg: `Start Euclid's Remainder Shrinker on (${a}, ${b}). How many ${b}s fit inside ${a}?`,
        },
    ];

    while (b !== 0) {
        const q = Math.floor(a / b);
        const r = a % b;
        steps.push({
            a,
            b,
            q,
            r,
            done: false,
            gcd: null,
            lcm: null,
            line: 3,
            msg: `${a} = ${q} × ${b} + ${r} → remainder r = ${r}. Next pair becomes (${b}, ${r}).`,
        });
        a = b;
        b = r;
    }

    const lcm = (initA / a) * initB;
    steps.push({
        a,
        b: 0,
        q: 0,
        r: 0,
        done: true,
        gcd: a,
        lcm,
        line: 7,
        msg: `Remainder hit 0! GCD(${initA}, ${initB}) = ${a}. LCM = (${initA} / ${a}) × ${initB} = ${lcm}.`,
    });

    return steps;
}

function buildExtGcdTrace(origA, origB) {
    const startA = Math.max(1, Math.min(200, Math.abs(origA) || 35));
    const startB = Math.max(1, Math.min(200, Math.abs(origB) || 15));

    // Build call frames going down
    const frames = [];
    let a = startA;
    let b = startB;
    while (true) {
        if (b === 0) {
            frames.push({
                depth: frames.length,
                a,
                b: 0,
                q: null,
                r: null,
                x: null,
                y: null,
                g: null,
                phase: 'pending',
            });
            break;
        }
        frames.push({
            depth: frames.length,
            a,
            b,
            q: Math.floor(a / b),
            r: a % b,
            x: null,
            y: null,
            g: null,
            phase: 'pending',
        });
        const nextB = a % b;
        a = b;
        b = nextB;
    }

    const cloneFrames = () => frames.map((f) => ({ ...f }));
    const steps = [];

    // Phase 1: Go Down
    for (let i = 0; i < frames.length; i++) {
        frames[i].phase = i === frames.length - 1 ? 'base' : 'down';
        if (i === frames.length - 1) {
            frames[i].g = frames[i].a;
            frames[i].x = 1;
            frames[i].y = 0;
            steps.push({
                frames: cloneFrames(),
                activeDepth: i,
                phaseLabel: 'BASE CASE (b == 0)',
                done: false,
                line: 2,
                msg: `Hit base case (${frames[i].a}, 0)! Set x = 1, y = 0, gcd = ${frames[i].a}. Now walk back UP!`,
            });
        } else {
            steps.push({
                frames: cloneFrames(),
                activeDepth: i,
                phaseLabel: 'PHASE 1: GOING DOWN',
                done: false,
                line: 4,
                msg: `Depth ${i}: ${frames[i].a} = ${frames[i].q} × ${frames[i].b} + ${frames[i].r} → call extGcd(${frames[i].b}, ${frames[i].r}).`,
            });
        }
    }

    // Phase 2: Walk Back Up
    for (let i = frames.length - 2; i >= 0; i--) {
        const child = frames[i + 1];
        const cur = frames[i];
        cur.g = child.g;
        cur.x = child.y;
        cur.y = child.x - cur.q * child.y;
        cur.phase = 'up';
        steps.push({
            frames: cloneFrames(),
            activeDepth: i,
            phaseLabel: 'PHASE 2: WALKING UP',
            done: i === 0,
            line: 6,
            msg: `Unwind Depth ${i}: x = oldY = ${cur.x}, y = oldX - ⌊${cur.a}/${cur.b}⌋·oldY = ${child.x} - ${cur.q}·(${child.y}) = ${cur.y}. Check: ${cur.a}·(${cur.x}) + ${cur.b}·(${cur.y}) = ${cur.g} ✓`,
        });
    }

    return steps;
}

export default function DsaNumberTheoryVisualizer() {
    const [mode, setMode] = useState('sieve'); // 'sieve' | 'gcd' | 'extgcd'
    const [sieveN, setSieveN] = useState(30);
    const [stamperMode, setStamperMode] = useState(false);
    const [manualKilled, setManualKilled] = useState(() => {
        const arr = Array(31).fill(null);
        arr[1] = 1;
        return arr;
    });
    const [manualPrimes, setManualPrimes] = useState([]);

    const [gcdA, setGcdA] = useState(48);
    const [gcdB, setGcdB] = useState(18);
    const [extA, setExtA] = useState(35);
    const [extB, setExtB] = useState(15);

    const [stepIdx, setStepIdx] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [copied, setCopied] = useState(false);

    const sieveTrace = useMemo(() => buildSieveTrace(sieveN), [sieveN]);
    const gcdTrace = useMemo(() => buildGcdTrace(gcdA, gcdB), [gcdA, gcdB]);
    const extGcdTrace = useMemo(() => buildExtGcdTrace(extA, extB), [extA, extB]);

    const activeTrace = mode === 'sieve' ? sieveTrace : mode === 'gcd' ? gcdTrace : extGcdTrace;
    const currentStep = activeTrace[Math.min(stepIdx, activeTrace.length - 1)];

    const isAutoPlaying = playing && stepIdx < activeTrace.length - 1;

    useEffect(() => {
        if (!isAutoPlaying) return undefined;
        const timer = setTimeout(() => {
            setStepIdx((prev) => {
                const next = Math.min(prev + 1, activeTrace.length - 1);
                if (next >= activeTrace.length - 1) {
                    setPlaying(false);
                }
                return next;
            });
        }, 900);
        return () => clearTimeout(timer);
    }, [isAutoPlaying, stepIdx, activeTrace.length]);

    const resetPlayback = () => {
        setStepIdx(0);
        setPlaying(false);
    };

    const resetManualSieve = (nVal) => {
        const arr = Array(nVal + 1).fill(null);
        arr[1] = 1;
        setManualKilled(arr);
        setManualPrimes([]);
    };

    const handleSieveNChange = (nVal) => {
        setSieveN(nVal);
        resetManualSieve(nVal);
        resetPlayback();
    };

    const handleStampPrime = (p) => {
        setPlaying(false);
        setStamperMode(true);
        setManualPrimes((prev) => (prev.includes(p) ? prev : [...prev, p]));
        setManualKilled((prev) => {
            const next = [...prev];
            for (let m = p * p; m <= sieveN; m += p) {
                if (next[m] === null) next[m] = p;
            }
            return next;
        });
    };

    const codeLines = mode === 'sieve' ? SIEVE_CODE : mode === 'gcd' ? GCD_CODE : EXT_GCD_CODE;

    const handleCopy = () => {
        navigator.clipboard.writeText(codeLines.join('\n'));
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    const handleReset = () => {
        setPlaying(false);
        setStepIdx(0);
        if (mode === 'sieve' && stamperMode) {
            resetManualSieve(sieveN);
        }
    };

    const availableStampers = useMemo(() => {
        const list = [];
        const limit = Math.floor(Math.sqrt(sieveN));
        for (let i = 2; i <= limit; i++) {
            let prime = true;
            for (let d = 2; d * d <= i; d++) {
                if (i % d === 0) {
                    prime = false;
                    break;
                }
            }
            if (prime) list.push(i);
        }
        return list;
    }, [sieveN]);

    const displayedKilled = mode === 'sieve' && stamperMode ? manualKilled : currentStep.killedBy;
    const displayedPrimes = useMemo(() => {
        if (mode !== 'sieve') return [];
        if (stamperMode) {
            const surviving = [];
            for (let i = 2; i <= sieveN; i++) {
                if (manualKilled[i] === null) surviving.push(i);
            }
            return surviving;
        }
        return currentStep.confirmedPrimes || [];
    }, [mode, stamperMode, sieveN, manualKilled, currentStep]);

    return (
        <div className="space-y-4 text-slate-800 dark:text-slate-100">
            {/* Slim Single-Row Mode Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#E2E8F0] bg-white px-4 py-2.5 shadow-sm dark:border-[#1E2E33] dark:bg-[#111E22]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-bold tracking-wider text-slate-600 dark:bg-[#0D181B] dark:text-[#2DD4BF]">
                        MODULE 17.1
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setMode('sieve');
                            setStamperMode(false);
                            resetPlayback();
                        }}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                            mode === 'sieve'
                                ? 'bg-[#134E4A] text-white shadow-sm dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:hover:bg-[#17282E]'
                        }`}
                    >
                        <Grid className="h-3.5 w-3.5" />
                        1. Sieve of Eratosthenes (Primes)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setMode('gcd');
                            resetPlayback();
                        }}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                            mode === 'gcd'
                                ? 'bg-[#134E4A] text-white shadow-sm dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:hover:bg-[#17282E]'
                        }`}
                    >
                        <Calculator className="h-3.5 w-3.5" />
                        2. GCD &amp; LCM (Euclid&apos;s Remainder)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setMode('extgcd');
                            resetPlayback();
                        }}
                        className={`flex items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all ${
                            mode === 'extgcd'
                                ? 'bg-[#134E4A] text-white shadow-sm dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:hover:bg-[#17282E]'
                        }`}
                    >
                        <Layers className="h-3.5 w-3.5" />
                        3. Extended Euclidean (ax + by = g)
                    </button>
                </div>
            </div>

            {/* Split Workspace: Code Window + Interactive Stage */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                {/* Left Panel: macOS Reference Code Window */}
                <div className="flex flex-col overflow-hidden rounded-2xl border border-[#1E2E33] bg-[#0D181B] shadow-sm lg:col-span-5">
                    <div className="flex items-center justify-between border-b border-[#1E2E33] bg-[#091215] px-4 py-2.5">
                        <div className="flex items-center gap-2">
                            <span className="h-2.5 w-2.5 rounded-full bg-rose-500/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-amber-400/80" />
                            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" />
                            <span className="ml-2 font-mono text-[11px] text-slate-400">
                                &gt;_ number_theory.cpp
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
                            const isActive = !stamperMode && currentStep?.line === lineNum;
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

                    {/* ELI5 Mental Model */}
                    <div className="border-t border-[#1E2E33] bg-[#091215]/70 px-4 py-3 text-xs text-slate-300">
                        <span className="font-semibold text-[#2DD4BF]">Mental Model: </span>
                        Sieve stamps out multiples so only primes survive; Euclid shrinks two numbers by remainder{' '}
                        <code className="text-amber-300">a % b</code>; Extended Euclid walks that ladder backwards to solve{' '}
                        <code className="text-emerald-300">a·x + b·y = gcd</code>.
                    </div>
                </div>

                {/* Right Panel: Play & Learn Interactive Stage */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm dark:border-[#1E2E33] dark:bg-[#111E22] lg:col-span-7">
                    <div className="space-y-4">
                        {/* Stage Header + Playback Controls */}
                        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E2E8F0] pb-3 dark:border-[#1E2E33]">
                            <div>
                                <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                                    {mode === 'sieve' && 'Sieve of Eratosthenes — Stamp Out the Fake Primes!'}
                                    {mode === 'gcd' && "GCD & LCM — Euclid's Remainder Shrinker!"}
                                    {mode === 'extgcd' && 'Extended Euclidean — Walk the Remainder Ladder Back Up!'}
                                </h3>
                                <p className="text-xs text-slate-500 dark:text-slate-400">
                                    {mode === 'sieve' &&
                                        'Cross out 1, pick prime p, and stamp multiples starting at p² (smaller ones already died!).'}
                                    {mode === 'gcd' &&
                                        'Keep replacing (a, b) with (b, a % b) until remainder hits 0.'}
                                    {mode === 'extgcd' &&
                                        'Phase 1 goes DOWN with Euclid; Phase 2 walks UP updating x = oldY, y = oldX - ⌊a/b⌋·oldY.'}
                                </p>
                            </div>

                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (stamperMode) setStamperMode(false);
                                        setPlaying(false);
                                        setStepIdx((prev) => Math.min(prev + 1, activeTrace.length - 1));
                                    }}
                                    disabled={!stamperMode && stepIdx >= activeTrace.length - 1}
                                    className="rounded-xl bg-[#134E4A] px-3 py-1.5 text-xs font-semibold text-white transition hover:opacity-90 disabled:opacity-40 dark:bg-[#2DD4BF] dark:text-[#0B1416]"
                                >
                                    Step ▶
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (stamperMode) setStamperMode(false);
                                        if (stepIdx >= activeTrace.length - 1) setStepIdx(0);
                                        setPlaying((p) => !p);
                                    }}
                                    className="flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-slate-50 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-[#1E2E33] dark:bg-[#0D181B] dark:text-slate-200 dark:hover:bg-[#17282E]"
                                >
                                    {isAutoPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                                    {isAutoPlaying ? 'Pause' : 'Play'}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="flex items-center gap-1 rounded-xl border border-[#E2E8F0] bg-slate-50 px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 dark:border-[#1E2E33] dark:bg-[#0D181B] dark:text-slate-200 dark:hover:bg-[#17282E]"
                                >
                                    <RotateCcw className="h-3.5 w-3.5" />
                                    Reset
                                </button>
                            </div>
                        </div>

                        {/* TAB 1: SIEVE OF ERATOSTHENES */}
                        {mode === 'sieve' && (
                            <div className="space-y-3">
                                {/* Controls Row */}
                                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-2.5 dark:bg-[#0D181B]">
                                    <div className="flex items-center gap-1.5">
                                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                            Grid Size:
                                        </span>
                                        {[30, 50].map((val) => (
                                            <button
                                                key={val}
                                                type="button"
                                                onClick={() => handleSieveNChange(val)}
                                                className={`rounded-lg px-2.5 py-1 font-mono text-xs font-bold transition ${
                                                    sieveN === val
                                                        ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                                        : 'bg-white text-slate-700 ring-1 ring-[#E2E8F0] dark:bg-[#111E22] dark:text-slate-300 dark:ring-[#1E2E33]'
                                                }`}
                                            >
                                                N = {val}
                                            </button>
                                        ))}
                                    </div>

                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <span className="text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                                            Prime Stamper Mode:
                                        </span>
                                        {availableStampers.map((p) => {
                                            const stamped = stamperMode && manualPrimes.includes(p);
                                            return (
                                                <button
                                                    key={p}
                                                    type="button"
                                                    onClick={() => handleStampPrime(p)}
                                                    className={`rounded-lg px-2 py-1 font-mono text-xs font-bold transition ${
                                                        stamped
                                                            ? 'bg-emerald-600 text-white'
                                                            : 'bg-white text-emerald-700 ring-1 ring-emerald-300 hover:bg-emerald-50 dark:bg-[#111E22] dark:text-emerald-300 dark:ring-emerald-700/60'
                                                    }`}
                                                >
                                                    Stamp ×{p}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>

                                {/* Number Grid 1..N */}
                                <div className="grid grid-cols-6 gap-2 sm:grid-cols-10">
                                    {Array.from({ length: sieveN }, (_, idx) => idx + 1).map((num) => {
                                        const killer = displayedKilled?.[num];
                                        const isActivePrime = !stamperMode && currentStep?.p === num;
                                        const isConfirmedPrime =
                                            !stamperMode &&
                                            (currentStep?.confirmedPrimes?.includes(num) ||
                                                (currentStep?.done && killer === null));
                                        const isNewlyStamped =
                                            !stamperMode && currentStep?.newlyStamped?.includes(num);
                                        const isManualPrime =
                                            stamperMode && (manualPrimes.includes(num) || (num > 1 && killer === null));

                                        let cellStyle =
                                            'border-[#E2E8F0] bg-slate-50 text-slate-700 dark:border-[#1E2E33] dark:bg-[#0D181B] dark:text-slate-200';
                                        if (num === 1) {
                                            cellStyle =
                                                'border-slate-300 bg-slate-200/70 text-slate-400 line-through dark:border-slate-700 dark:bg-slate-800/60 dark:text-slate-500';
                                        } else if (isActivePrime) {
                                            cellStyle =
                                                'border-emerald-500 bg-emerald-500 text-white ring-2 ring-emerald-400/60 shadow-sm';
                                        } else if (isConfirmedPrime || (stamperMode && manualPrimes.includes(num))) {
                                            cellStyle =
                                                'border-emerald-500/60 bg-[#ECFDF5] text-[#047857] dark:border-emerald-500/50 dark:bg-emerald-950/50 dark:text-emerald-300';
                                        } else if (isNewlyStamped) {
                                            cellStyle =
                                                'border-rose-400 bg-rose-100 text-rose-700 ring-2 ring-rose-400/40 dark:border-rose-500/60 dark:bg-rose-950/60 dark:text-rose-300';
                                        } else if (killer !== null) {
                                            cellStyle =
                                                'border-rose-200 bg-rose-50/70 text-rose-400 dark:border-rose-900/50 dark:bg-rose-950/30 dark:text-rose-400/80';
                                        } else if (isManualPrime) {
                                            cellStyle =
                                                'border-[#E2E8F0] bg-white text-slate-800 dark:border-[#1E2E33] dark:bg-[#111E22] dark:text-slate-100';
                                        }

                                        return (
                                            <div
                                                key={num}
                                                className={`relative flex h-11 flex-col items-center justify-center rounded-xl border font-mono text-xs font-bold transition-all ${cellStyle}`}
                                            >
                                                <span>{num}</span>
                                                {num === 1 && (
                                                    <span className="text-[8px] font-semibold uppercase tracking-tight">
                                                        skip
                                                    </span>
                                                )}
                                                {num > 1 && killer !== null && (
                                                    <span className="text-[9px] font-semibold text-rose-500 dark:text-rose-400">
                                                        ×{killer}
                                                    </span>
                                                )}
                                                {num > 1 && (isActivePrime || isConfirmedPrime) && (
                                                    <span className="text-[8px] font-semibold uppercase">
                                                        prime
                                                    </span>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Live Primes Found Counter Strip */}
                                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-emerald-200 bg-[#ECFDF5] px-3 py-2 text-xs dark:border-emerald-800/50 dark:bg-emerald-950/30">
                                    <div className="flex items-center gap-1.5 font-semibold text-[#047857] dark:text-emerald-300">
                                        <Sparkles className="h-3.5 w-3.5" />
                                        {stamperMode
                                            ? `Surviving Numbers (${displayedPrimes.length}):`
                                            : `Primes Found (${displayedPrimes.length}):`}
                                    </div>
                                    <div className="flex flex-wrap gap-1 font-mono text-[11px]">
                                        {displayedPrimes.length > 0 ? (
                                            displayedPrimes.map((pr) => (
                                                <span
                                                    key={pr}
                                                    className="rounded-md bg-white px-1.5 py-0.5 font-bold text-[#047857] ring-1 ring-emerald-300 dark:bg-[#0D181B] dark:text-emerald-300 dark:ring-emerald-700"
                                                >
                                                    {pr}
                                                </span>
                                            ))
                                        ) : (
                                            <span className="text-slate-500 dark:text-slate-400">
                                                Step forward to discover primes!
                                            </span>
                                        )}
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* TAB 2: GCD & LCM */}
                        {mode === 'gcd' && (
                            <div className="space-y-4">
                                {/* Inputs & Presets */}
                                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-2.5 dark:bg-[#0D181B]">
                                    <div className="flex items-center gap-2">
                                        <label className="flex items-center gap-1.5 text-xs font-semibold">
                                            <span>a =</span>
                                            <input
                                                type="number"
                                                min={1}
                                                max={999}
                                                value={gcdA}
                                                onChange={(e) => {
                                                    setGcdA(Math.max(1, Number(e.target.value) || 1));
                                                    resetPlayback();
                                                }}
                                                className="w-16 rounded-lg border border-[#E2E8F0] bg-white px-2 py-1 font-mono text-xs font-bold dark:border-[#1E2E33] dark:bg-[#111E22]"
                                            />
                                        </label>
                                        <label className="flex items-center gap-1.5 text-xs font-semibold">
                                            <span>b =</span>
                                            <input
                                                type="number"
                                                min={1}
                                                max={999}
                                                value={gcdB}
                                                onChange={(e) => {
                                                    setGcdB(Math.max(1, Number(e.target.value) || 1));
                                                    resetPlayback();
                                                }}
                                                className="w-16 rounded-lg border border-[#E2E8F0] bg-white px-2 py-1 font-mono text-xs font-bold dark:border-[#1E2E33] dark:bg-[#111E22]"
                                            />
                                        </label>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-1.5">
                                        {[
                                            { label: '(48, 18)', a: 48, b: 18 },
                                            { label: '(56, 42)', a: 56, b: 42 },
                                            { label: '(17, 13) co-prime', a: 17, b: 13 },
                                        ].map((preset) => (
                                            <button
                                                key={preset.label}
                                                type="button"
                                                onClick={() => {
                                                    setGcdA(preset.a);
                                                    setGcdB(preset.b);
                                                    resetPlayback();
                                                }}
                                                className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold transition ${
                                                    gcdA === preset.a && gcdB === preset.b
                                                        ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                                        : 'bg-white text-slate-700 ring-1 ring-[#E2E8F0] dark:bg-[#111E22] dark:text-slate-300 dark:ring-[#1E2E33]'
                                                }`}
                                            >
                                                {preset.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Proportional Remainder Bars */}
                                {(() => {
                                    const curA = currentStep?.a ?? gcdA;
                                    const curB = currentStep?.b ?? gcdB;
                                    const q = currentStep?.q ?? 0;
                                    const r = currentStep?.r ?? 0;
                                    const maxVal = Math.max(curA, curB, 1);

                                    return (
                                        <div className="space-y-3 rounded-xl border border-[#E2E8F0] bg-slate-50/70 p-4 dark:border-[#1E2E33] dark:bg-[#0D181B]">
                                            <div className="space-y-1">
                                                <div className="flex justify-between font-mono text-xs font-bold">
                                                    <span className="text-[#134E4A] dark:text-[#2DD4BF]">
                                                        a = {curA}
                                                    </span>
                                                    {!currentStep?.done && (
                                                        <span className="text-slate-500 dark:text-slate-400">
                                                            {curA} = {q} × {curB} +{' '}
                                                            <span className="text-amber-600 dark:text-amber-300">
                                                                {r} (remainder)
                                                            </span>
                                                        </span>
                                                    )}
                                                </div>

                                                {/* Bar A broken into q copies of b + remainder r */}
                                                <div className="flex h-9 w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-white p-0.5 dark:border-[#1E2E33] dark:bg-[#111E22]">
                                                    {currentStep?.done ? (
                                                        <div
                                                            style={{ width: '100%' }}
                                                            className="flex items-center justify-center rounded-lg bg-emerald-500 font-mono text-xs font-bold text-white"
                                                        >
                                                            GCD = {curA}
                                                        </div>
                                                    ) : (
                                                        <>
                                                            {Array.from({ length: Math.min(q, 12) }).map((_, i) => (
                                                                <div
                                                                    key={i}
                                                                    style={{
                                                                        width: `${(curB / maxVal) * 100}%`,
                                                                    }}
                                                                    className="mr-0.5 flex items-center justify-center rounded-md bg-[#134E4A] font-mono text-[11px] font-bold text-white dark:bg-[#2DD4BF] dark:text-[#0B1416]"
                                                                >
                                                                    {curB}
                                                                </div>
                                                            ))}
                                                            {q > 12 && (
                                                                <div className="mr-0.5 flex items-center px-2 font-mono text-[11px] font-bold text-slate-500">
                                                                    …×{q}
                                                                </div>
                                                            )}
                                                            {r > 0 && (
                                                                <div
                                                                    style={{
                                                                        width: `${Math.max((r / maxVal) * 100, 10)}%`,
                                                                    }}
                                                                    className="flex items-center justify-center rounded-md bg-amber-400 font-mono text-[11px] font-bold text-slate-900"
                                                                >
                                                                    r={r}
                                                                </div>
                                                            )}
                                                        </>
                                                    )}
                                                </div>
                                            </div>

                                            {/* Bar B */}
                                            <div className="space-y-1">
                                                <div className="font-mono text-xs font-bold text-slate-600 dark:text-slate-300">
                                                    b = {curB}
                                                </div>
                                                <div className="h-7 w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-white p-0.5 dark:border-[#1E2E33] dark:bg-[#111E22]">
                                                    {curB > 0 ? (
                                                        <div
                                                            style={{
                                                                width: `${Math.max((curB / maxVal) * 100, 8)}%`,
                                                            }}
                                                            className="flex h-full items-center justify-center rounded-md bg-teal-600/80 font-mono text-[11px] font-bold text-white"
                                                        >
                                                            {curB}
                                                        </div>
                                                    ) : (
                                                        <div className="flex h-full items-center px-2 font-mono text-[11px] font-semibold text-emerald-600 dark:text-emerald-400">
                                                            0 (Done!)
                                                        </div>
                                                    )}
                                                </div>
                                            </div>
                                        </div>
                                    );
                                })()}

                                {/* Summary GCD & LCM Card */}
                                {currentStep?.done && (
                                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                                        <div className="rounded-xl border border-emerald-200 bg-[#ECFDF5] p-3 dark:border-emerald-800/50 dark:bg-emerald-950/30">
                                            <div className="text-[11px] font-semibold uppercase tracking-wide text-[#047857] dark:text-emerald-300">
                                                Greatest Common Divisor
                                            </div>
                                            <div className="mt-0.5 font-mono text-lg font-extrabold text-[#047857] dark:text-emerald-300">
                                                GCD({gcdA}, {gcdB}) = {currentStep.gcd}
                                            </div>
                                        </div>
                                        <div className="rounded-xl border border-teal-200 bg-teal-50/70 p-3 dark:border-teal-800/50 dark:bg-teal-950/30">
                                            <div className="text-[11px] font-semibold uppercase tracking-wide text-teal-800 dark:text-[#2DD4BF]">
                                                Least Common Multiple (Divide First!)
                                            </div>
                                            <div className="mt-0.5 font-mono text-sm font-bold text-teal-900 dark:text-teal-200">
                                                ({gcdA} / {currentStep.gcd}) × {gcdB} ={' '}
                                                <span className="text-lg font-extrabold">{currentStep.lcm}</span>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>
                        )}

                        {/* TAB 3: EXTENDED EUCLIDEAN */}
                        {mode === 'extgcd' && (
                            <div className="space-y-3">
                                {/* Inputs & Presets */}
                                <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-slate-50 p-2.5 dark:bg-[#0D181B]">
                                    <div className="flex items-center gap-2">
                                        <label className="flex items-center gap-1.5 text-xs font-semibold">
                                            <span>a =</span>
                                            <input
                                                type="number"
                                                min={1}
                                                max={200}
                                                value={extA}
                                                onChange={(e) => {
                                                    setExtA(Math.max(1, Number(e.target.value) || 1));
                                                    resetPlayback();
                                                }}
                                                className="w-16 rounded-lg border border-[#E2E8F0] bg-white px-2 py-1 font-mono text-xs font-bold dark:border-[#1E2E33] dark:bg-[#111E22]"
                                            />
                                        </label>
                                        <label className="flex items-center gap-1.5 text-xs font-semibold">
                                            <span>b =</span>
                                            <input
                                                type="number"
                                                min={1}
                                                max={200}
                                                value={extB}
                                                onChange={(e) => {
                                                    setExtB(Math.max(1, Number(e.target.value) || 1));
                                                    resetPlayback();
                                                }}
                                                className="w-16 rounded-lg border border-[#E2E8F0] bg-white px-2 py-1 font-mono text-xs font-bold dark:border-[#1E2E33] dark:bg-[#111E22]"
                                            />
                                        </label>
                                    </div>

                                    <div className="flex flex-wrap items-center gap-1.5">
                                        {[
                                            { label: '(35, 15)', a: 35, b: 15 },
                                            { label: '(30, 12)', a: 30, b: 12 },
                                        ].map((preset) => (
                                            <button
                                                key={preset.label}
                                                type="button"
                                                onClick={() => {
                                                    setExtA(preset.a);
                                                    setExtB(preset.b);
                                                    resetPlayback();
                                                }}
                                                className={`rounded-lg px-2.5 py-1 font-mono text-[11px] font-bold transition ${
                                                    extA === preset.a && extB === preset.b
                                                        ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#0B1416]'
                                                        : 'bg-white text-slate-700 ring-1 ring-[#E2E8F0] dark:bg-[#111E22] dark:text-slate-300 dark:ring-[#1E2E33]'
                                                }`}
                                            >
                                                {preset.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                {/* Phase Badge */}
                                <div className="flex items-center justify-between">
                                    <span className="rounded-lg bg-slate-100 px-2.5 py-1 font-mono text-[11px] font-bold text-slate-700 dark:bg-[#0D181B] dark:text-[#2DD4BF]">
                                        {currentStep?.phaseLabel}
                                    </span>
                                    <span className="font-mono text-[11px] text-slate-500 dark:text-slate-400">
                                        Step {stepIdx + 1} / {activeTrace.length}
                                    </span>
                                </div>

                                {/* Call-Stack Ladder */}
                                <div className="space-y-2">
                                    {(currentStep?.frames || []).map((f) => {
                                        const isActive = currentStep?.activeDepth === f.depth;
                                        const isSolved = f.phase === 'base' || f.phase === 'up';
                                        const isDown = f.phase === 'down';

                                        return (
                                            <div
                                                key={f.depth}
                                                className={`flex flex-wrap items-center justify-between gap-2 rounded-xl border px-3 py-2 font-mono text-xs transition-all ${
                                                    isActive
                                                        ? 'border-[#134E4A] bg-teal-50/70 ring-2 ring-[#134E4A]/20 dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/10'
                                                        : isSolved
                                                          ? 'border-emerald-200 bg-[#ECFDF5] dark:border-emerald-800/50 dark:bg-emerald-950/30'
                                                          : isDown
                                                            ? 'border-teal-200 bg-white dark:border-teal-900/50 dark:bg-[#0D181B]'
                                                            : 'border-[#E2E8F0] bg-slate-50/50 opacity-50 dark:border-[#1E2E33] dark:bg-[#0D181B]/40'
                                                }`}
                                            >
                                                <div className="flex items-center gap-2">
                                                    <span className="rounded bg-slate-200/80 px-1.5 py-0.5 text-[10px] font-bold text-slate-700 dark:bg-[#111E22] dark:text-slate-300">
                                                        D{f.depth}
                                                    </span>
                                                    <span className="font-bold text-slate-800 dark:text-slate-100">
                                                        extGcd({f.a}, {f.b})
                                                    </span>
                                                    {f.b !== 0 ? (
                                                        <span className="text-[11px] text-teal-700 dark:text-[#2DD4BF]">
                                                            [{f.a} = {f.q}·{f.b} + {f.r}]
                                                        </span>
                                                    ) : (
                                                        <span className="text-[11px] font-bold text-amber-600 dark:text-amber-300">
                                                            [base: b == 0]
                                                        </span>
                                                    )}
                                                </div>

                                                {isSolved ? (
                                                    <div className="flex items-center gap-2">
                                                        <span className="rounded-lg bg-white px-2 py-0.5 text-[11px] font-bold text-[#047857] ring-1 ring-emerald-300 dark:bg-[#0D181B] dark:text-emerald-300 dark:ring-emerald-700">
                                                            x={f.x}, y={f.y}
                                                        </span>
                                                        <span className="rounded-lg bg-emerald-600 px-2 py-0.5 text-[11px] font-bold text-white">
                                                            {f.a}·({f.x}) + {f.b}·({f.y}) = {f.g} ✓
                                                        </span>
                                                    </div>
                                                ) : (
                                                    <span className="text-[11px] text-slate-400">
                                                        waiting for child…
                                                    </span>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* Step Progress Bar */}
                    <div className="mt-4 flex items-center justify-between border-t border-[#E2E8F0] pt-3 text-[11px] text-slate-500 dark:border-[#1E2E33] dark:text-slate-400">
                        <span>
                            {stamperMode
                                ? 'Manual Prime Stamper Mode active — tap Reset or Step ▶ to return to auto trace.'
                                : `Step ${stepIdx + 1} of ${activeTrace.length}`}
                        </span>
                        <div className="flex gap-1">
                            {activeTrace.map((_, idx) => (
                                <button
                                    key={idx}
                                    type="button"
                                    aria-label={`Jump to step ${idx + 1}`}
                                    onClick={() => {
                                        setStamperMode(false);
                                        setPlaying(false);
                                        setStepIdx(idx);
                                    }}
                                    className={`h-1.5 w-4 rounded-full transition-all ${
                                        idx === stepIdx && !stamperMode
                                            ? 'bg-[#134E4A] dark:bg-[#2DD4BF]'
                                            : idx < stepIdx && !stamperMode
                                              ? 'bg-teal-400/60'
                                              : 'bg-slate-200 dark:bg-[#1E2E33]'
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Panel: Real-Time Output Console + Quick-Reference Cheat Sheet */}
            <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                {/* Real-Time Output */}
                <div className="rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-sm dark:border-[#1E2E33] dark:bg-[#111E22] lg:col-span-5">
                    <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-[#2DD4BF]">
                        <Terminal className="h-3.5 w-3.5" />
                        Real-Time Output
                    </div>
                    <div className="rounded-xl border border-[#E2E8F0] bg-slate-50 p-3 font-mono text-xs leading-relaxed text-slate-800 dark:border-[#1E2E33] dark:bg-[#0D181B] dark:text-slate-200">
                        {stamperMode
                            ? `Stamped by [${manualPrimes.length ? manualPrimes.join(', ') : 'none yet'}]. Remaining unmarked numbers (${displayedPrimes.length}): [${displayedPrimes.slice(0, 12).join(', ')}${displayedPrimes.length > 12 ? ', …' : ''}]`
                            : currentStep?.msg}
                    </div>
                </div>

                {/* Quick-Reference Cheat Sheet */}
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
