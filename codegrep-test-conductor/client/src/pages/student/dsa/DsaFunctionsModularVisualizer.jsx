import React, { useEffect, useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    Copy,
    Cpu,
    Layers,
    Link2,
    Pause,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const ARG_PRESETS = [
    { a: 4, b: 6 },
    { a: 10, b: 5 },
    { a: 7, b: 3 },
];

const STACK_TRACE = [
    { frames: ['main() { price = ? }'], msg: '1. Program starts in main(). Calls getPrice().' },
    { frames: ['getPrice() { base = 100 }', 'main() { price = ? }'], msg: '2. Pushed getPrice(). Calls applyTax(100).' },
    { frames: ['applyTax(100) { tax = 18 }', 'getPrice() { base = 100 }', 'main() { price = ? }'], msg: '3. Pushed applyTax(100). Computes 100 + 18 = 118.' },
    { frames: ['getPrice() { return 118 }', 'main() { price = ? }'], msg: '4. applyTax() returned 118 & popped off stack!' },
    { frames: ['main() { price = 118 }'], msg: '5. getPrice() returned 118 & popped! Back in main().' },
];

const QUICK_REF_ROWS = [
    { item: 'Parameters vs Arguments', detail: 'Parameters are input slots (int x); Arguments are passed values (4)' },
    { item: 'return vs void', detail: 'return sends a value back to caller; void only performs work (no return)' },
    { item: 'Pass by Value (int n)', detail: 'Photocopy — changes inside function do NOT affect original variable' },
    { item: 'Pass by Reference (int &n)', detail: 'Original key — changes inside function modify the caller variable' },
    { item: 'Call Stack & Scope', detail: 'LIFO frame tower; local variables stay private inside their function' },
];

export default function DsaFunctionsModularVisualizer() {
    const [activeTab, setActiveTab] = useState('blender'); // 'blender' | 'pass' | 'stack'
    const [copied, setCopied] = useState(false);

    // Tab 1: Function Blender
    const [args, setArgs] = useState(ARG_PRESETS[0]);
    const [isVoid, setIsVoid] = useState(false);
    const [blenderCalled, setBlenderCalled] = useState(true);
    const [twiceLog, setTwiceLog] = useState(null);

    // Tab 2: Pass by Value vs Reference
    const [byRef, setByRef] = useState(false);
    const [origScore, setOrigScore] = useState(50);
    const [copyN, setCopyN] = useState(null);

    // Tab 3: Call Stack
    const [stackStep, setStackStep] = useState(0);
    const [isPlayingStack, setIsPlayingStack] = useState(false);
    const [scopeTrap, setScopeTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Function Blender ready! Pass arguments, run the recipe, and inspect return vs void.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    useEffect(() => {
        if (!isPlayingStack || activeTab !== 'stack') return undefined;
        const timer = setTimeout(() => {
            if (stackStep >= STACK_TRACE.length - 1) {
                setIsPlayingStack(false);
                return;
            }
            const next = stackStep + 1;
            setStackStep(next);
            appendTrace(STACK_TRACE[next].msg);
        }, 700);
        return () => clearTimeout(timer);
    }, [isPlayingStack, activeTab, stackStep]);

    const codeLines = (() => {
        if (activeTab === 'blender') {
            return isVoid
                ? [
                      'void showSum(int x, int y) {',
                      '    cout << (x + y);  // Prints only!',
                      '}',
                      `showSum(${args.a}, ${args.b});     // Cannot store in total!`,
                  ]
                : [
                      'int add(int x, int y) {',
                      '    return x + y;     // Sends answer back',
                      '}',
                      `int total = add(${args.a}, ${args.b}); // total = ${args.a + args.b}`,
                  ];
        }
        if (activeTab === 'pass') {
            return byRef
                ? [
                      'void addTen(int &n) { // Original key (&)',
                      '    n = n + 10;',
                      '}',
                      `int score = ${origScore};`,
                      'addTen(score);        // score modified directly!',
                  ]
                : [
                      'void addTen(int n) {  // Photocopy',
                      '    n = n + 10;       // Only copy changes!',
                      '}',
                      `int score = ${origScore};`,
                      'addTen(score);        // score stays 50!',
                  ];
        }
        return scopeTrap
            ? [
                  'int applyTax(int p) { int tax = 18; return p + tax; }',
                  'int main() {',
                  '    cout << tax; // Error! tax lives inside applyTax()!',
                  '}',
              ]
            : [
                  'int applyTax(int p) { int tax = 18; return p + tax; }',
                  'int getPrice() { return applyTax(100); }',
                  'int main() {',
                  '    int price = getPrice(); // 118',
                  '}',
              ];
    })();

    const activeLine = (() => {
        if (activeTab === 'blender') return blenderCalled ? 2 : 4;
        if (activeTab === 'pass') return 2;
        if (scopeTrap) return 3;
        return stackStep === 2 ? 1 : stackStep === 1 ? 2 : 4;
    })();

    const isErrorLine = activeTab === 'stack' && scopeTrap;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const runAddTen = () => {
        if (byRef) {
            setOrigScore((s) => {
                const next = s + 10;
                setCopyN(null);
                appendTrace(`Pass by Reference (&n): original score changed ${s} -> ${next}!`);
                return next;
            });
        } else {
            setCopyN(origScore + 10);
            appendTrace(`Pass by Value (n): photocopy became ${origScore + 10}, original score stayed ${origScore}!`);
        }
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 1.4
                    </span>
                    {[
                        { id: 'blender', label: '1. Function Machine (Inputs → Return)', icon: <Cpu className="w-3.5 h-3.5" /> },
                        { id: 'pass', label: '2. Copy vs. Original (Pass by Value vs. Reference)', icon: <Link2 className="w-3.5 h-3.5" /> },
                        { id: 'stack', label: '3. Call Stack & Modular Building Blocks', icon: <Layers className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingStack(false);
                                setScopeTrap(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ functions_modular.cpp</span>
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
                    {activeTab === 'blender' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {ARG_PRESETS.map((p) => (
                                        <button
                                            key={`${p.a}-${p.b}`}
                                            type="button"
                                            onClick={() => {
                                                setArgs(p);
                                                setTwiceLog(null);
                                                setBlenderCalled(true);
                                                appendTrace(`Called with (${p.a}, ${p.b}) -> ${p.a + p.b}`);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border ${
                                                args.a === p.a && args.b === p.b
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            ({p.a}, {p.b})
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsVoid((v) => !v);
                                            setTwiceLog(null);
                                            appendTrace(!isVoid ? 'Switched to void (Printing != Returning!).' : 'Switched to return a + b.');
                                        }}
                                        className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border ${
                                            isVoid
                                                ? 'bg-amber-50 text-amber-800 border-amber-300 dark:bg-amber-500/15 dark:text-amber-300'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {isVoid ? 'Mode: void (Prints Only)' : 'Mode: return x + y'}
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setTwiceLog('add(4, 6) -> 10  |  add(10, 5) -> 15 (Write once, reuse anywhere!)');
                                        appendTrace('Called twice: add(4, 6)=10 and add(10, 5)=15!');
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <Play className="w-3 h-3" /> Call It Twice
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2.5 text-center">
                                    <div className="text-[10px] uppercase opacity-70 flex items-center justify-center gap-1">
                                        1. Arguments <ArrowRight className="w-3 h-3" />
                                    </div>
                                    <div className="font-bold text-sm mt-1">
                                        x = {args.a}, y = {args.b}
                                    </div>
                                </div>
                                <div className="rounded-xl border-2 border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5 text-center">
                                    <div className="text-[10px] uppercase font-bold">2. Blender Recipe</div>
                                    <div className="font-bold text-sm mt-1">
                                        {args.a} + {args.b} = {args.a + args.b}
                                    </div>
                                </div>
                                <div
                                    className={`rounded-xl border p-2.5 text-center ${
                                        isVoid
                                            ? 'border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300'
                                            : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                    }`}
                                >
                                    <div className="text-[10px] uppercase font-bold">3. Output / Return</div>
                                    <div className="font-bold text-sm mt-1">
                                        {isVoid ? 'Printed only (total = empty)' : `total = ${args.a + args.b}`}
                                    </div>
                                </div>
                            </div>

                            {twiceLog && (
                                <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono">
                                    ♻️ {twiceLog}
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'pass' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setByRef(false);
                                            setOrigScore(50);
                                            setCopyN(null);
                                        }}
                                        className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border ${
                                            !byRef
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        Pass by Value (int n)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setByRef(true);
                                            setOrigScore(50);
                                            setCopyN(null);
                                        }}
                                        className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border ${
                                            byRef
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        Pass by Reference (int &amp;n)
                                    </button>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={runAddTen}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Run addTen(score)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setOrigScore(50);
                                            setCopyN(null);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
                                <div className="rounded-xl border-2 border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-3 text-center">
                                    <div className="text-[10px] uppercase">Original Variable in main()</div>
                                    <div className="text-xl font-bold my-1">score = {origScore}</div>
                                    <div>{byRef ? '🔗 Linked directly to &n!' : '🛡️ Safe from photocopy edits'}</div>
                                </div>
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-3 text-center">
                                    <div className="text-[10px] uppercase">Inside addTen()</div>
                                    <div className="text-xl font-bold my-1">
                                        {byRef ? `n -> score (${origScore})` : copyN !== null ? `n = ${copyN} (trashed!)` : 'n = ?'}
                                    </div>
                                    <div>{byRef ? 'Modifies original notebook!' : 'Separate photocopy box'}</div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'stack' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setScopeTrap(false);
                                            const next = stackStep >= STACK_TRACE.length - 1 ? 0 : stackStep + 1;
                                            setStackStep(next);
                                            appendTrace(STACK_TRACE[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({stackStep + 1}/{STACK_TRACE.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setScopeTrap(false);
                                            setIsPlayingStack((p) => !p);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingStack ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                                        {isPlayingStack ? 'Pause' : 'Play'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingStack(false);
                                            setScopeTrap(false);
                                            setStackStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsPlayingStack(false);
                                        setScopeTrap((t) => !t);
                                        appendTrace('Local Scope Trap: main() cannot access tax inside applyTax()!');
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/15 dark:text-rose-300"
                                >
                                    <AlertTriangle className="w-3 h-3" /> {scopeTrap ? 'Hide Scope Trap' : 'Local Scope Trap'}
                                </button>
                            </div>

                            {scopeTrap ? (
                                <div className="rounded-lg border border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300 p-3 text-xs font-mono">
                                    ❌ <strong>Scope Error: &apos;tax&apos; was not declared in main()</strong> — Each function room has closed doors; use <code>return</code> to pass values out!
                                </div>
                            ) : (
                                <div className="space-y-1.5 text-xs font-mono">
                                    {STACK_TRACE[stackStep].frames.map((frame, i) => (
                                        <div
                                            key={frame}
                                            className={`rounded-lg border px-3 py-2 font-bold ${
                                                i === 0
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            {i === 0 ? '▶ TOP FRAME: ' : '  WAITING: '}
                                            {frame}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Concept</th>
                                    <th className="px-3 py-1.5 font-semibold">How It Works</th>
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
