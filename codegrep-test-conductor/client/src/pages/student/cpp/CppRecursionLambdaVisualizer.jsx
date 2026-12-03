import React, { useState, useEffect, useMemo } from 'react';
import {
    Play,
    Pause,
    RotateCcw,
    SkipForward,
    Copy,
    Check,
    Terminal,
    Layers,
    Code2,
    ShieldAlert
} from 'lucide-react';

// ─── Synchronized Code per Tab ────────────────────────────────────────────────
const TAB_CODE = {
    1: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int factorial(int n) {',
        '    if (n <= 1) return 1;              // Base Case: STOP brake pedal!',
        '    return n * factorial(n - 1);       // Recursive Step: waits!',
        '}',
        '',
        'int main() {',
        '    cout << factorial(4) << endl;      // 4 * 3 * 2 * 1 = 24',
        '    return 0;',
        '}'
    ],
    2: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    int factor = 10;',
        '    auto byVal = [factor](int x) { return x * factor; };   // Snapshot 10',
        '    auto byRef = [&factor](int x) { factor += x; };        // Alias!',
        '    cout << byVal(3) << endl;                              // Prints 30',
        '    byRef(5);                                              // factor -> 15',
        '    cout << factor << endl;',
        '    return 0;',
        '}'
    ]
};

const REF_ROWS = [
    { item: 'Base Case (if (n <= 1))', role: 'Stopping Brake', desc: 'Stops recursion so it does not overflow the call stack.' },
    { item: 'Recursive Step (f(n - 1))', role: 'Smaller Copy', desc: 'Pauses current frame on stack until smaller call returns.' },
    { item: 'Empty Capture []', role: 'No Access', desc: 'Lambda cannot read any outside local variables.' },
    { item: 'Value Capture [x] / [=]', role: 'Snapshot Copy', desc: 'Freezes a read-only copy of x at lambda creation time.' },
    { item: 'Ref Capture [&x] / [&]', role: 'Live Alias', desc: 'Allows lambda to read and mutate the caller variable directly.' }
];

function buildFactorialSteps(n) {
    const steps = [];
    const frames = [];

    for (let k = n; k >= 1; k--) {
        if (k === 1) {
            frames.push({ k: 1, status: 'BASE CASE -> returns 1', state: 'base' });
            steps.push({
                line: 5,
                frames: frames.map((f) => ({ ...f })),
                msg: 'BASE CASE HIT! factorial(1) returns 1 — unwinding starts!'
            });
        } else {
            frames.push({ k, status: `waiting ${k} * fact(${k - 1})`, state: 'wait' });
            steps.push({
                line: 6,
                frames: frames.map((f) => ({ ...f })),
                msg: `PUSH: factorial(${k}) paused on stack, calling factorial(${k - 1}).`
            });
        }
    }

    let acc = 1;
    for (let idx = frames.length - 2; idx >= 0; idx--) {
        const k = frames[idx].k;
        acc = k * acc;
        frames[idx] = { k, status: `returned ${k} * ${acc / k} = ${acc}`, state: 'done' };
        steps.push({
            line: 6,
            frames: frames.slice(0, idx + 1).map((f) => ({ ...f })),
            msg: `UNWIND: factorial(${k}) popped & multiplied -> returns ${acc}!`
        });
    }

    steps.push({
        line: 10,
        frames: [],
        finalVal: acc,
        msg: `DONE: main() printed ${acc} (0 frames left on stack).`
    });
    return steps;
}

export default function CppRecursionLambdaVisualizer() {
    const [activeTab, setActiveTab] = useState(1);

    // ─── Tab 1: Recursion State ───────────────────────────────────────────────
    const [nVal, setNVal] = useState(4);
    const [recStepIdx, setRecStepIdx] = useState(0);
    const [recPlaying, setRecPlaying] = useState(false);
    const [stackOverflow, setStackOverflow] = useState(false);

    // ─── Tab 2: Lambda State ──────────────────────────────────────────────────
    const [captureMode, setCaptureMode] = useState('val'); // 'empty' | 'val' | 'ref'
    const [mainFactor, setMainFactor] = useState(10);
    const [snapshotFactor] = useState(10);
    const [lambdaOutput, setLambdaOutput] = useState('byVal(3) = 30');

    // ─── Shared Copy & Log ────────────────────────────────────────────────────
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'Recursion & Lambda Lab ready: Step through the Call Stack or test [capture] modes!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    const recSteps = useMemo(() => buildFactorialSteps(nVal), [nVal]);
    const curRec = recSteps[Math.min(recStepIdx, recSteps.length - 1)];

    useEffect(() => {
        if (!recPlaying || activeTab !== 1 || stackOverflow || recStepIdx >= recSteps.length - 1) return undefined;
        const timer = setTimeout(() => {
            setRecStepIdx((idx) => {
                const next = Math.min(idx + 1, recSteps.length - 1);
                if (next >= recSteps.length - 1) setRecPlaying(false);
                return next;
            });
        }, 900);
        return () => clearTimeout(timer);
    }, [recPlaying, activeTab, stackOverflow, recStepIdx, recSteps.length]);

    const displayedLines = TAB_CODE[activeTab].map((line, i) => {
        if (activeTab === 1 && stackOverflow && i + 1 === 5) {
            return '    // if (n <= 1) return 1;         // BASE CASE REMOVED!';
        }
        if (activeTab === 1 && i + 1 === 10) {
            return `    cout << factorial(${nVal}) << endl;`;
        }
        return line;
    });

    const activeLine =
        activeTab === 1
            ? stackOverflow
                ? 6
                : curRec.line
            : captureMode === 'ref'
                ? 7
                : 6;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(displayedLines.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    const recLogs = stackOverflow
        ? ['CRASH! Infinite frames: factorial(0) -> factorial(-1) -> factorial(-2) -> Stack Overflow!']
        : recSteps.slice(Math.max(0, recStepIdx - 4), recStepIdx + 1).reverse().map((s) => s.msg);

    const displayedLogs = activeTab === 1 ? recLogs : logs;

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 5.4
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-slate-200/80 shadow-xs dark:bg-[#0D181B] dark:border-[#1E2E33]">
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(1);
                            pushLog('Switched to 1. Recursion (Call Stack & Base Case)');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 1
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <Layers className="w-3.5 h-3.5" />
                        <span>1. Recursion (Call Stack &amp; Base Case)</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(2);
                            setRecPlaying(false);
                            pushLog('Switched to 2. Lambda Expressions ([capture](params))');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 2
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <Code2 className="w-3.5 h-3.5" />
                        <span>2. Lambda Expressions ([capture](params))</span>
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
                                &gt;_ recursion_lambda.cpp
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
                            const isDanger = activeTab === 1 && stackOverflow && lineNum === 6;
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isDanger
                                            ? 'bg-rose-500/20 border-l-2 border-rose-400 text-rose-200'
                                            : isActive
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
                            {activeTab === 1 ? 'Stack Depth:' : 'Capture:'}{' '}
                            <span className="text-[#2DD4BF] font-semibold">
                                {activeTab === 1 ? (stackOverflow ? '∞ (OVERFLOW)' : curRec.frames.length) : `[${captureMode === 'empty' ? '' : captureMode === 'val' ? 'factor' : '&factor'}]`}
                            </span>
                        </span>
                        <span className="text-slate-400">
                            Standard: <span className="text-[#2DD4BF] font-semibold">C++11/17</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Lab */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    {activeTab === 1 ? (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5">
                                    <span className="text-xs font-bold mr-1">n =</span>
                                    {[3, 4, 5].map((n) => (
                                        <button
                                            key={n}
                                            type="button"
                                            onClick={() => {
                                                setRecPlaying(false);
                                                setStackOverflow(false);
                                                setNVal(n);
                                                setRecStepIdx(0);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold border ${
                                                nVal === n && !stackOverflow
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {n}
                                        </button>
                                    ))}
                                </div>

                                <div className="flex flex-wrap gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setStackOverflow(false);
                                            setRecPlaying((p) => !p);
                                        }}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        {recPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                        {recPlaying ? 'Pause' : 'Auto-Play'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setRecPlaying(false);
                                            setStackOverflow(false);
                                            setRecStepIdx((i) => Math.min(recSteps.length - 1, i + 1));
                                        }}
                                        disabled={recStepIdx >= recSteps.length - 1 && !stackOverflow}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] disabled:opacity-40"
                                    >
                                        Step ▶
                                        <SkipForward className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setRecPlaying(false);
                                            setStackOverflow(false);
                                            setRecStepIdx(0);
                                        }}
                                        className="inline-flex items-center px-2.5 py-1.5 rounded-xl text-xs border border-[#CBD5E1] dark:border-[#263B42]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Call Stack Elevator */}
                            {stackOverflow ? (
                                <div className="p-3.5 rounded-xl bg-[#FFF1F2] dark:bg-rose-400/15 border border-[#FECDD3] dark:border-rose-400/30 space-y-2 text-xs text-[#BE123C] dark:text-rose-300 font-mono">
                                    <div className="font-bold flex items-center gap-1.5">
                                        <ShieldAlert className="w-4 h-4" />
                                        STACK OVERFLOW (100% RAM Exhausted!)
                                    </div>
                                    <div>factorial(4) &rarr; (3) &rarr; (2) &rarr; (1) &rarr; (0) &rarr; (-1) &rarr; (-2)... Segmentation Fault!</div>
                                </div>
                            ) : (
                                <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] space-y-2 min-h-[140px]">
                                    <div className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                        RAM Call Stack (Top = Active Frame):
                                    </div>
                                    {curRec.frames.length === 0 ? (
                                        <div className="p-3 rounded-lg bg-[#ECFDF5] dark:bg-[#2DD4BF]/15 text-[#047857] dark:text-[#5EEAD4] font-mono text-xs font-bold text-center">
                                            Stack Empty — Returned {curRec.finalVal}!
                                        </div>
                                    ) : (
                                        <div className="space-y-1.5">
                                            {[...curRec.frames].reverse().map((f) => (
                                                <div
                                                    key={f.k}
                                                    className={`px-3 py-2 rounded-lg border font-mono text-xs flex items-center justify-between ${
                                                        f.state === 'base'
                                                            ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#2DD4BF]/20 dark:border-[#2DD4BF] dark:text-[#5EEAD4] font-bold'
                                                            : f.state === 'done'
                                                                ? 'bg-[#ECFDF5]/60 border-[#A7F3D0] text-[#047857] dark:bg-[#2DD4BF]/10 dark:border-[#2DD4BF]/40 dark:text-[#5EEAD4]'
                                                                : 'bg-[#FEF3C7] border-[#FDE68A] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400/30 dark:text-amber-300'
                                                    }`}
                                                >
                                                    <span>factorial({f.k})</span>
                                                    <span>{f.status}</span>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            )}

                            <button
                                type="button"
                                onClick={() => {
                                    setRecPlaying(false);
                                    setStackOverflow((s) => !s);
                                }}
                                className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30"
                            >
                                {stackOverflow ? 'Restore Base Case' : 'Remove Base Case (Stack Overflow!)'}
                            </button>
                        </>
                    ) : (
                        <>
                            {/* Tab 2: 3-Part Lambda Anatomy */}
                            <div className="grid grid-cols-3 gap-2 font-mono text-xs text-center">
                                <div className="p-2.5 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400/30 dark:text-amber-300 font-bold">
                                    <div>[ capture ]</div>
                                    <div className="text-[10px] font-sans mt-0.5">Outside vars</div>
                                </div>
                                <div className="p-2.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF]/30 dark:text-[#5EEAD4] font-bold">
                                    <div>( int x )</div>
                                    <div className="text-[10px] font-sans mt-0.5">Inputs</div>
                                </div>
                                <div className="p-2.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold">
                                    <div>&#123; body &#125;</div>
                                    <div className="text-[10px] font-sans opacity-75 mt-0.5">Code</div>
                                </div>
                            </div>

                            {/* Capture Switcher */}
                            <div className="flex flex-wrap gap-2">
                                {[
                                    { id: 'empty', label: '[] Empty Capture' },
                                    { id: 'val', label: '[factor] By Value' },
                                    { id: 'ref', label: '[&factor] By Reference' }
                                ].map((c) => (
                                    <button
                                        key={c.id}
                                        type="button"
                                        onClick={() => {
                                            setCaptureMode(c.id);
                                            if (c.id === 'empty') {
                                                setLambdaOutput("Error: 'factor' is not captured!");
                                                pushLog("[] Empty Capture: Error — 'factor' is not captured!");
                                            } else if (c.id === 'val') {
                                                setLambdaOutput(`byVal(3) = ${3 * snapshotFactor} (uses snapshot ${snapshotFactor}, even if main factor=${mainFactor})`);
                                                pushLog(`[factor] By Value: snapshot=${snapshotFactor} -> byVal(3) = ${3 * snapshotFactor}`);
                                            } else {
                                                const next = mainFactor + 5;
                                                setMainFactor(next);
                                                setLambdaOutput(`byRef(5) updated main() factor directly -> ${next}!`);
                                                pushLog(`[&factor] By Reference: byRef(5) mutated main() factor to ${next}!`);
                                            }
                                        }}
                                        className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border ${
                                            captureMode === c.id
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {c.label}
                                    </button>
                                ))}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] font-mono text-xs">
                                <span>main() factor = <strong>{mainFactor}</strong></span>
                                <button
                                    type="button"
                                    onClick={() => setMainFactor((f) => f + 10)}
                                    className="px-2.5 py-1 rounded-lg border border-[#CBD5E1] dark:border-[#263B42]"
                                >
                                    Outside factor += 10
                                </button>
                            </div>

                            <div
                                className={`p-3 rounded-xl border font-mono text-xs font-bold ${
                                    captureMode === 'empty'
                                        ? 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C] dark:bg-rose-400/15 dark:border-rose-400/30 dark:text-rose-300'
                                        : 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF]/30 dark:text-[#5EEAD4]'
                                }`}
                            >
                                {lambdaOutput}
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
                        Recursion &amp; Lambda Expressions Quick-Reference
                    </h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                <th className="py-2 px-3 font-semibold">Construct</th>
                                <th className="py-2 px-3 font-semibold">Role</th>
                                <th className="py-2 px-3 font-semibold">Plain-English Meaning</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                            {REF_ROWS.map((r) => (
                                <tr key={r.item} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                    <td className="py-1.5 px-3 font-mono font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">{r.item}</td>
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
                        &gt;_ C++ Module 5.4 Call Stack &amp; Lambda Trace
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">Real-Time Output</span>
                </div>
                {displayedLogs.map((entry, idx) => (
                    <div key={idx} className={idx === 0 ? 'font-semibold text-[#0F172A] dark:text-white' : 'opacity-75'}>
                        &gt; {entry}
                    </div>
                ))}
            </div>
        </div>
    );
}
