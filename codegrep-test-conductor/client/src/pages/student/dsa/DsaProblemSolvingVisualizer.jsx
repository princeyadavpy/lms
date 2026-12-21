import React, { useEffect, useState } from 'react';
import {
    Check,
    Copy,
    Crown,
    Gauge,
    Pause,
    Play,
    RotateCcw,
    ShieldCheck,
    Terminal,
} from 'lucide-react';

const LIST_PRESETS = [
    { id: 'p1', label: '[4, 9, 2, 7]', arr: [4, 9, 2, 7] },
    { id: 'p2', label: '[15, 3, 8, 12]', arr: [15, 3, 8, 12] },
    { id: 'p3', label: '[-5, -2, -9]', arr: [-5, -2, -9] },
];

const RECIPE_STAGES = [
    { title: '1. Read & Understand', desc: 'Input: list of numbers -> Output: single biggest number.' },
    { title: '2. Plan / Dry Run', desc: 'Start with best = arr[0], then compare each item left-to-right.' },
    { title: '3. Write Simple Code', desc: 'Loop from index 1 to n-1 and update best if arr[i] > best.' },
    { title: '4. Verify Result', desc: 'Confirm the champion matches expectations (even for negatives!).' },
];

const EDGE_CASES = [
    { id: 'normal', label: 'Normal: [3, 8, 1, 5]', arr: [3, 8, 1, 5], tip: 'Standard unsorted list — both loops handle it cleanly.' },
    { id: 'single', label: 'Single: [42]', arr: [42], tip: 'Length 1: loop does 0 extra checks and returns arr[0] = 42.' },
    { id: 'neg', label: 'Negatives: [-10, -3, -7]', arr: [-10, -3, -7], tip: 'Initializing best = 0 fails on all-negative arrays! Use best = arr[0].' },
    { id: 'empty', label: 'Empty: []', arr: [], tip: 'Always guard `if (arr.empty())` before reading arr[0] to prevent a crash!' },
];

const QUICK_REF_ROWS = [
    { step: 'Understand', detail: 'Clarify exact inputs, outputs, and constraints first' },
    { step: 'Plan & Dry Run', detail: 'Trace a tiny example by hand before typing code' },
    { step: 'Brute Force', detail: 'Build the simplest working solution first' },
    { step: 'Optimize', detail: 'Spot repeated work and replace with a smarter formula or pattern' },
    { step: 'Edge Cases', detail: 'Test empty [], single item [x], zeros, and all-negative inputs' },
];

export default function DsaProblemSolvingVisualizer() {
    const [activeTab, setActiveTab] = useState('recipe'); // 'recipe' | 'race' | 'edge'
    const [copied, setCopied] = useState(false);

    // Tab 1: 4-Step Recipe
    const [preset, setPreset] = useState(LIST_PRESETS[0]);
    const [recipeStage, setRecipeStage] = useState(0); // 0..3
    const [isPlayingRecipe, setIsPlayingRecipe] = useState(false);

    // Tab 2: Brute Force vs Smart Formula
    const [raceN, setRaceN] = useState(25);
    const [bruteTick, setBruteTick] = useState(0);
    const [isRacing, setIsRacing] = useState(false);

    // Tab 3: Edge-Case Tester
    const [edgeCase, setEdgeCase] = useState(EDGE_CASES[2]); // All Negatives
    const [useZeroInitBug, setUseZeroInitBug] = useState(true);

    const [traceLogs, setTraceLogs] = useState([
        'Detective Toolkit ready! Read -> Plan -> Simple Code -> Check Edge Cases.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    // Tab 1 Auto-Play
    useEffect(() => {
        if (!isPlayingRecipe || activeTab !== 'recipe') return undefined;
        const timer = setTimeout(() => {
            if (recipeStage >= RECIPE_STAGES.length - 1) {
                setIsPlayingRecipe(false);
                return;
            }
            const next = recipeStage + 1;
            setRecipeStage(next);
            appendTrace(`${RECIPE_STAGES[next].title}: ${RECIPE_STAGES[next].desc}`);
        }, 700);
        return () => clearTimeout(timer);
    }, [isPlayingRecipe, activeTab, recipeStage]);

    // Tab 2 Race Animation
    useEffect(() => {
        if (!isRacing || activeTab !== 'race') return undefined;
        const timer = setTimeout(() => {
            if (bruteTick >= raceN) {
                setIsRacing(false);
                const total = (raceN * (raceN + 1)) / 2;
                appendTrace(`Race done! Brute Force took ${raceN} steps; Formula took 1 step -> Sum = ${total}`);
                return;
            }
            const stepSize = Math.max(1, Math.ceil(raceN / 10));
            setBruteTick((t) => Math.min(raceN, t + stepSize));
        }, 120);
        return () => clearTimeout(timer);
    }, [isRacing, activeTab, bruteTick, raceN]);

    const championVal = Math.max(...preset.arr);
    const formulaSum = (raceN * (raceN + 1)) / 2;
    const brutePartialSum = (bruteTick * (bruteTick + 1)) / 2;

    const edgeEval = (() => {
        if (edgeCase.id === 'empty') {
            return { pass: true, out: 'Safe Guard: Returned early (no crash!)' };
        }
        if (edgeCase.id === 'neg' && useZeroInitBug) {
            return { pass: false, out: 'BUG CAUGHT: best = 0 returned 0 instead of -3!' };
        }
        return { pass: true, out: `PASS: Returned ${Math.max(...edgeCase.arr)}` };
    })();

    const codeLines = (() => {
        if (activeTab === 'recipe') {
            return [
                `// Find biggest in ${preset.label}`,
                'int best = arr[0];',
                'for (int i = 1; i < n; i++) {',
                '    if (arr[i] > best) best = arr[i];',
                '}',
                `return best; // ${championVal}`,
            ];
        }
        if (activeTab === 'race') {
            return [
                `int n = ${raceN};`,
                '// Brute Force: N steps',
                'int sum = 0; for (int i=1; i<=n; i++) sum += i;',
                '// Smart Formula: 1 step!',
                `int fast = n * (n + 1) / 2; // ${formulaSum}`,
            ];
        }
        return [
            'if (arr.empty()) return -1; // Guard empty!',
            useZeroInitBug && edgeCase.id === 'neg'
                ? 'int best = 0;       // BUG on negatives!'
                : 'int best = arr[0];  // Safe for negatives!',
            'for (int x : arr) if (x > best) best = x;',
            'return best;',
        ];
    })();

    const activeLine = (() => {
        if (activeTab === 'recipe') return recipeStage === 0 ? 1 : recipeStage === 1 ? 2 : recipeStage === 2 ? 4 : 6;
        if (activeTab === 'race') return isRacing ? 3 : 5;
        if (edgeCase.id === 'empty') return 1;
        return 2;
    })();

    const isErrorLine = activeTab === 'edge' && !edgeEval.pass;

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
                        MODULE 1.6
                    </span>
                    {[
                        { id: 'recipe', label: '1. Break It Down (4-Step Recipe)', icon: <Crown className="w-3.5 h-3.5" /> },
                        { id: 'race', label: '2. Brute Force vs. Smart Shortcut', icon: <Gauge className="w-3.5 h-3.5" /> },
                        { id: 'edge', label: '3. Playable Edge-Case Tester', icon: <ShieldCheck className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingRecipe(false);
                                setIsRacing(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ problem_solving.cpp</span>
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
                    {activeTab === 'recipe' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {LIST_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setPreset(p);
                                                setRecipeStage(0);
                                                setIsPlayingRecipe(false);
                                                appendTrace(`Loaded array ${p.label}.`);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border ${
                                                preset.id === p.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = recipeStage >= 3 ? 0 : recipeStage + 1;
                                            setRecipeStage(next);
                                            appendTrace(`${RECIPE_STAGES[next].title}: ${RECIPE_STAGES[next].desc}`);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Next Step ({recipeStage + 1}/4)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingRecipe((p) => !p)}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingRecipe ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingRecipe(false);
                                            setRecipeStage(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 sm:grid-cols-4 gap-2 mb-2.5 text-center font-mono text-xs">
                                {preset.arr.map((val, idx) => {
                                    const isChamp = recipeStage >= 1 && val === championVal;
                                    return (
                                        <div
                                            key={idx}
                                            className={`rounded-xl border-2 p-2.5 ${
                                                isChamp
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            <div className="text-[10px] opacity-70">idx {idx}</div>
                                            <div className="text-lg font-bold">{val}</div>
                                            {isChamp && <div className="text-[10px] font-bold">👑 best</div>}
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5 text-xs font-mono">
                                <strong>{RECIPE_STAGES[recipeStage].title}:</strong> {RECIPE_STAGES[recipeStage].desc}
                            </div>
                        </div>
                    )}

                    {activeTab === 'race' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <label className="text-xs font-mono flex items-center gap-2">
                                    N = <strong>{raceN}</strong>
                                    <input
                                        type="range"
                                        min="5"
                                        max="100"
                                        value={raceN}
                                        onChange={(e) => {
                                            setIsRacing(false);
                                            setBruteTick(0);
                                            setRaceN(Number(e.target.value));
                                        }}
                                        className="w-28"
                                    />
                                </label>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setBruteTick(0);
                                        setIsRacing(true);
                                    }}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <Play className="w-3.5 h-3.5" /> Race Both!
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-3">
                                    <div className="font-bold">🐢 Brute Force (Loop 1..N)</div>
                                    <div className="mt-1">Steps Taken: {bruteTick} / {raceN}</div>
                                    <div className="mt-1 text-sm font-bold">Sum = {brutePartialSum}</div>
                                </div>
                                <div className="rounded-xl border-2 border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-3">
                                    <div className="font-bold">⚡ Smart Formula N*(N+1)/2</div>
                                    <div className="mt-1">Steps Taken: 1 single step!</div>
                                    <div className="mt-1 text-sm font-bold">Sum = {formulaSum}</div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'edge' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {EDGE_CASES.map((ec) => (
                                        <button
                                            key={ec.id}
                                            type="button"
                                            onClick={() => {
                                                setEdgeCase(ec);
                                                appendTrace(`Tested ${ec.label}`);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border ${
                                                edgeCase.id === ec.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {ec.label}
                                        </button>
                                    ))}
                                </div>
                                {edgeCase.id === 'neg' && (
                                    <button
                                        type="button"
                                        onClick={() => setUseZeroInitBug((b) => !b)}
                                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-500/15 dark:text-amber-300"
                                    >
                                        {useZeroInitBug ? 'Fix: best = arr[0]' : 'Show best = 0 Bug'}
                                    </button>
                                )}
                            </div>

                            <div
                                className={`rounded-xl border p-3 text-xs font-mono space-y-1 ${
                                    edgeEval.pass
                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                        : 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                }`}
                            >
                                <div className="font-bold text-sm">{edgeEval.out}</div>
                                <div>💡 {edgeCase.tip}</div>
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Technique</th>
                                    <th className="px-3 py-1.5 font-semibold">What to Do</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.step}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.step}</td>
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
