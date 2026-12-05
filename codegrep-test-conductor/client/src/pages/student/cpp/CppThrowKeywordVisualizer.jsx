import React, { useEffect, useState } from 'react';
import {
    AlertTriangle,
    ArrowUpRight,
    Check,
    Copy,
    Flame,
    Pause,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    flare: [
        'double divide(int a, int b) {',
        '    if (b == 0)   throw 0;                              // int flare',
        '    if (b < 0)    throw "Negative divisor!";            // const char*',
        '    if (b > 500)  throw overflow_error("Limit exceeded!"); // object',
        '    return (double)a / b; // Skipped if any throw fires!',
        '}',
        'int main() {',
        '    try { cout << divide(100, b); }',
        '    catch (int err)            { cout << "Int code: " << err; }',
        '    catch (const char* msg)    { cout << "Text: " << msg; }',
        '    catch (const exception& e) { cout << "Obj: " << e.what(); }',
        '}',
    ],
    rethrow: [
        'void databaseWorker() {',
        '    try { throw runtime_error("Disk Full!"); }',
        '    catch (const exception& e) {',
        '        cout << "Worker logged: " << e.what() << endl;',
        '        throw; // Bare throw; preserves EXACT original exception!',
        '    }',
        '}',
        'int main() {',
        '    try { databaseWorker(); }',
        '    catch (const runtime_error& e) {',
        '        cout << "main() caught: " << e.what();',
        '    }',
        '}',
    ],
};

const QUICK_REF_ROWS = [
    { syntax: 'throw 0;', detail: 'Throws an int error code directly out of the function' },
    { syntax: 'throw "msg";', detail: 'Throws a C-string (const char*) flare' },
    { syntax: 'throw overflow_error(...);', detail: 'Throws a rich std::exception object with .what()' },
    { syntax: 'throw; (bare)', detail: 'Re-throws the exact original exception without slicing' },
    { syntax: 'noexcept', detail: 'Promises never to throw; throwing inside noexcept calls std::terminate()' },
];

export default function CppThrowKeywordVisualizer() {
    const [activeTab, setActiveTab] = useState('flare'); // 'flare' | 'rethrow'
    const [copied, setCopied] = useState(false);

    // Tab 1: Flare Gun
    const [bVal, setBVal] = useState('0');
    const [step, setStep] = useState(0); // 0..3
    const [autoPlay, setAutoPlay] = useState(false);

    // Tab 2: Re-throw
    const [rethrowStep, setRethrowStep] = useState(0); // 0..3
    const [trapMode, setTrapMode] = useState(null); // null | 'sliceRethrow' | 'noexceptTrap'

    const [traceLogs, setTraceLogs] = useState([
        'Flare Gun ready: divide(100, b). Pick b = 5, 0, -2, or 999 and click "Step ▶"!',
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

    const bNum = parseInt(bVal, 10);
    const bSafe = Number.isNaN(bNum) ? 0 : bNum;
    const flareType = bSafe === 0 ? 'int' : bSafe < 0 ? 'cstr' : bSafe > 500 ? 'obj' : 'ok';

    const advanceFlareStep = () => {
        setTrapMode(null);
        if (step >= 3) {
            setStep(0);
            appendTrace('Reset divide(100, b) trace.');
            return;
        }
        const next = step + 1;
        setStep(next);
        if (next === 1) appendTrace(`Step 1: main() called divide(100, ${bSafe}) inside try.`);
        if (next === 2) {
            if (flareType === 'int') appendTrace('Step 2: b == 0 -> fired `throw 0;`! Skipped return.');
            else if (flareType === 'cstr') appendTrace('Step 2: b < 0 -> fired `throw "Negative divisor!";`!');
            else if (flareType === 'obj') appendTrace('Step 2: b > 500 -> fired `throw overflow_error("Limit exceeded!");`!');
            else appendTrace(`Step 2: Valid b=${bSafe} -> returned ${(100 / bSafe).toFixed(2)} cleanly!`);
        }
        if (next === 3) {
            if (flareType === 'int') appendTrace('Step 3: main() caught `int err = 0` -> "Int code: 0".');
            else if (flareType === 'cstr') appendTrace('Step 3: main() caught `const char* msg` -> "Text: Negative divisor!".');
            else if (flareType === 'obj') appendTrace('Step 3: main() caught `const exception& e` -> "Obj: Limit exceeded!".');
            else appendTrace('Step 3: No exception thrown -> all catch blocks skipped!');
        }
    };

    const advanceRethrowStep = () => {
        setTrapMode(null);
        if (rethrowStep >= 3) {
            setRethrowStep(0);
            appendTrace('Reset Relay Race trace.');
            return;
        }
        const next = rethrowStep + 1;
        setRethrowStep(next);
        if (next === 1) appendTrace('Step 1: databaseWorker() caught runtime_error("Disk Full!") and logged it.');
        if (next === 2) appendTrace('Step 2: Executed bare `throw;` -> passed EXACT original runtime_error upward!');
        if (next === 3) appendTrace('Step 3: main() caught `const runtime_error& e` -> "main() caught: Disk Full!"');
    };

    useEffect(() => {
        if (!autoPlay) return undefined;
        const timer = setInterval(() => {
            setStep((prev) => {
                if (prev >= 3) {
                    setAutoPlay(false);
                    return 3;
                }
                return prev + 1;
            });
        }, 900);
        return () => clearInterval(timer);
    }, [autoPlay]);

    const activeLine =
        trapMode === 'sliceRethrow'
            ? 5
            : trapMode === 'noexceptTrap'
            ? 2
            : activeTab === 'flare'
            ? [
                  null,
                  8,
                  flareType === 'int' ? 2 : flareType === 'cstr' ? 3 : flareType === 'obj' ? 4 : 5,
                  flareType === 'int' ? 9 : flareType === 'cstr' ? 10 : flareType === 'obj' ? 11 : 8,
              ][step]
            : [null, 4, 5, 11][rethrowStep];

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Pill Bar (2 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 11.3
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('flare');
                            setTrapMode(null);
                            appendTrace('Switched to Throwing Values & Objects From Functions.');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                            activeTab === 'flare'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Flame className="w-3.5 h-3.5" />
                        1. Throwing Values &amp; Objects From Functions
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('rethrow');
                            setTrapMode(null);
                            setAutoPlay(false);
                            appendTrace('Switched to Re-Throwing With Bare throw; (Relay Race).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                            activeTab === 'rethrow'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <ArrowUpRight className="w-3.5 h-3.5" />
                        2. Re-Throwing With Bare throw; (Relay Race)
                    </button>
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ throw_keyword.cpp</span>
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
                            const isError = trapMode && lineNum === activeLine;
                            const isActive = !trapMode && lineNum === activeLine;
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
                    {activeTab === 'flare' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            {/* Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                                    {[
                                        { v: 5, label: 'b=5 (OK)' },
                                        { v: 0, label: 'b=0 (int)' },
                                        { v: -2, label: 'b=-2 (str)' },
                                        { v: 999, label: 'b=999 (obj)' },
                                    ].map((p) => (
                                        <button
                                            key={p.v}
                                            type="button"
                                            onClick={() => {
                                                setBVal(String(p.v));
                                                setStep(2);
                                                setTrapMode(null);
                                                appendTrace(`Selected ${p.label}.`);
                                            }}
                                            className={`px-2 py-1 rounded border ${
                                                bSafe === p.v
                                                    ? 'border-[#134E4A] bg-[#ECFDF5] text-[#047857] font-bold dark:bg-[#134E4A] dark:text-[#2DD4BF] dark:border-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                    <input
                                        type="number"
                                        value={bVal}
                                        onChange={(e) => {
                                            setBVal(e.target.value);
                                            setStep(0);
                                        }}
                                        className="w-16 px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    />
                                </div>

                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={advanceFlareStep}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3.5 h-3.5" />
                                        {step >= 3 ? 'Reset' : `Step (${step}/3)`}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setAutoPlay((p) => !p)}
                                        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setStep(0);
                                            setAutoPlay(false);
                                            setTrapMode(null);
                                            appendTrace('Reset Flare Gun.');
                                        }}
                                        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>

                            {/* Flare Visual */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2.5 text-xs font-mono">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] p-2.5">
                                    <div className="text-[10px] uppercase font-bold text-[#475569] dark:text-[#94A3B8]">
                                        divide(100, {bSafe})
                                    </div>
                                    <div className="font-bold mt-1">
                                        {flareType === 'ok'
                                            ? `Returns ${(100 / bSafe).toFixed(2)}`
                                            : flareType === 'int'
                                            ? 'Fires: throw 0;'
                                            : flareType === 'cstr'
                                            ? 'Fires: throw "Negative divisor!";'
                                            : 'Fires: throw overflow_error(...);'}
                                    </div>
                                </div>

                                <div
                                    className={`rounded-lg border p-2.5 ${
                                        step === 3 && flareType !== 'ok'
                                            ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                            : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B]'
                                    }`}
                                >
                                    <div className="text-[10px] uppercase font-bold text-[#475569] dark:text-[#94A3B8]">
                                        main() Catch Target
                                    </div>
                                    <div className="font-bold mt-1">
                                        {flareType === 'int'
                                            ? 'catch (int err)'
                                            : flareType === 'cstr'
                                            ? 'catch (const char* msg)'
                                            : flareType === 'obj'
                                            ? 'catch (const exception& e)'
                                            : 'No catch needed'}
                                    </div>
                                </div>
                            </div>

                            {/* Trap 2: noexcept */}
                            <button
                                type="button"
                                onClick={() => {
                                    setTrapMode('noexceptTrap');
                                    appendTrace(
                                        'TRAP: `void safeFunc() noexcept { throw 1; }` -> immediately calls std::terminate() without checking catch!'
                                    );
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300"
                            >
                                <AlertTriangle className="w-3.5 h-3.5" /> Trap: Throwing Inside noexcept
                            </button>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                <button
                                    type="button"
                                    onClick={advanceRethrowStep}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <Play className="w-3.5 h-3.5" />
                                    {rethrowStep >= 3 ? 'Reset Relay' : `Step Relay (${rethrowStep}/3)`}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setTrapMode('sliceRethrow');
                                        appendTrace(
                                            'TRAP: `throw e;` copies/slices derived runtime_error into base std::exception! Use bare `throw;` instead!'
                                        );
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300"
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" /> Trap: throw e; vs. Bare throw;
                                </button>
                            </div>

                            {trapMode === 'sliceRethrow' && (
                                <div className="mb-2.5 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-400/15 p-2 text-xs text-rose-800 dark:text-rose-300 font-mono">
                                    <b>Slicing Bug!</b> Writing <code className="font-bold">throw e;</code> inside{' '}
                                    <code className="font-bold">catch (const exception&amp; e)</code> slices the object into a plain{' '}
                                    <code className="font-bold">std::exception</code> — so <code className="font-bold">catch (const runtime_error&amp;)</code> in{' '}
                                    <code className="font-bold">main()</code> MISSES it! Always use bare <code className="font-bold">throw;</code>!
                                </div>
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                                <div
                                    className={`rounded-lg border p-2.5 ${
                                        rethrowStep === 1 || rethrowStep === 2
                                            ? 'border-amber-400 bg-amber-50/60 dark:bg-amber-400/15'
                                            : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/50 dark:bg-[#0D181B]'
                                    }`}
                                >
                                    <div className="font-bold">Runner 1: databaseWorker()</div>
                                    <div className="text-[11px] text-[#475569] dark:text-[#94A3B8] mt-1">
                                        Logs &quot;Disk Full!&quot; then runs bare <b>throw;</b>
                                    </div>
                                </div>
                                <div
                                    className={`rounded-lg border p-2.5 ${
                                        rethrowStep === 3
                                            ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                            : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/50 dark:bg-[#0D181B]'
                                    }`}
                                >
                                    <div className="font-bold">Runner 2: main()</div>
                                    <div className="text-[11px] mt-1">
                                        Catches exact <b>runtime_error</b> baton intact!
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Syntax</th>
                                    <th className="px-3 py-1.5 font-semibold">Behavior</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.syntax}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.syntax}</td>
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
