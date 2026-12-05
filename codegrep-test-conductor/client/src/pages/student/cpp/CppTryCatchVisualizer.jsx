import React, { useEffect, useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Layers,
    Pause,
    Play,
    RotateCcw,
    ShieldCheck,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    atm: [
        'int balance = 5000;',
        'try {',
        '    if (amount <= 0) throw -1;                     // Error code',
        '    if (amount > balance) throw "Insufficient!";   // Jump to catch!',
        '    balance -= amount;                             // Skipped if thrown!',
        '    cout << "Dispensed! New bal: " << balance;',
        '} catch (int errCode) {',
        '    cout << "Invalid amount code: " << errCode;',
        '} catch (const char* msg) {',
        '    cout << "ATM Alert: " << msg;',
        '}',
        'cout << "Receipt Printed — Program Continues!\\n";',
    ],
    unwind: [
        'void validatePayment() { throw 3.14; } // No try-catch here -> pops!',
        'void processOrder()    { validatePayment(); } // Also pops!',
        '',
        'int main() {',
        '    try {',
        '        processOrder();',
        '    } catch (int code) {',
        '        cout << "Int error: " << code;',
        '    } catch (...) { // Wildcard backup safety net!',
        '        cout << "Caught unknown exception safely!";',
        '    }',
        '}',
    ],
};

const QUICK_REF_ROWS = [
    { item: 'try { ... }', detail: 'Danger zone monitored for thrown exceptions' },
    { item: 'throw val;', detail: 'Emergency eject — immediately skips rest of try block' },
    { item: 'catch (Type e)', detail: 'Safety airbag matching exact thrown type (or base class)' },
    { item: 'catch (...)', detail: 'Wildcard catch-all for any unknown exception type' },
    { item: 'std::terminate()', detail: 'Called if NO matching catch block exists -> program aborts!' },
];

export default function CppTryCatchVisualizer() {
    const [activeTab, setActiveTab] = useState('atm'); // 'atm' | 'unwind'
    const [copied, setCopied] = useState(false);

    // Tab 1: ATM state
    const [balance, setBalance] = useState(5000);
    const [amountInput, setAmountInput] = useState('8000');
    const [step, setStep] = useState(0); // 0: idle, 1: enter try, 2: throw/deduct, 3: catch/skip, 4: continue
    const [autoPlay, setAutoPlay] = useState(false);
    const [trapMode, setTrapMode] = useState(null); // null | 'terminate' | 'unreachable'

    // Tab 2: Stack Unwinding
    const [wildcardOn, setWildcardOn] = useState(true);
    const [unwindStep, setUnwindStep] = useState(0); // 0: idle, 1: validatePayment, 2: pop to processOrder, 3: catch/terminate

    const [traceLogs, setTraceLogs] = useState([
        'ATM Safety Net ready (balance = ₹5,000). Try withdrawing ₹2,000, ₹8,000, or ₹-100!',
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

    const amt = parseInt(amountInput, 10) || 0;
    const outcome = amt <= 0 ? 'intErr' : amt > balance ? 'strErr' : 'happy';

    const advanceAtmStep = () => {
        setTrapMode(null);
        if (step >= 4) {
            setStep(0);
            appendTrace('Reset ATM trace.');
            return;
        }
        const next = step + 1;
        setStep(next);
        if (next === 1) appendTrace(`Step 1: Entered try { ... } with amount = ₹${amt}.`);
        if (next === 2) {
            if (outcome === 'intErr') appendTrace(`Step 2: amount <= 0 -> throw -1! Skipping lines 4-6!`);
            else if (outcome === 'strErr') appendTrace(`Step 2: ₹${amt} > ₹${balance} -> throw "Insufficient!"! Skipping lines 5-6!`);
            else {
                setBalance((b) => b - amt);
                appendTrace(`Step 2: Passed checks! Deducted ₹${amt} -> new balance = ₹${balance - amt}.`);
            }
        }
        if (next === 3) {
            if (outcome === 'intErr') appendTrace('Step 3: Caught by catch (int errCode) -> "Invalid amount code: -1".');
            else if (outcome === 'strErr') appendTrace('Step 3: Caught by catch (const char* msg) -> "ATM Alert: Insufficient!".');
            else appendTrace('Step 3: No error thrown -> catch blocks skipped!');
        }
        if (next === 4) appendTrace('Step 4: Reached line 12 -> "Receipt Printed — Program Continues!"');
    };

    const advanceUnwindStep = () => {
        setTrapMode(null);
        if (unwindStep >= 3) {
            setUnwindStep(0);
            appendTrace('Reset Stack Unwinding trace.');
            return;
        }
        const next = unwindStep + 1;
        setUnwindStep(next);
        if (next === 1) appendTrace('Step 1: validatePayment() threw double(3.14) — no local catch!');
        if (next === 2) appendTrace('Step 2: Stack Unwinding -> popped validatePayment() & processOrder()!');
        if (next === 3) {
            if (wildcardOn) appendTrace('Step 3: Wildcard catch (...) in main() caught 3.14 safely!');
            else {
                setTrapMode('terminate');
                appendTrace('CRASH: No catch(double) and no catch(...) -> std::terminate() aborted program!');
            }
        }
    };

    useEffect(() => {
        if (!autoPlay) return undefined;
        const timer = setInterval(() => {
            setStep((prev) => {
                if (prev >= 4) {
                    setAutoPlay(false);
                    return 4;
                }
                return prev + 1;
            });
        }, 900);
        return () => clearInterval(timer);
    }, [autoPlay]);

    const activeLine =
        trapMode === 'unreachable'
            ? 5
            : trapMode === 'terminate'
            ? 1
            : activeTab === 'atm'
            ? [
                  null,
                  2,
                  outcome === 'intErr' ? 3 : outcome === 'strErr' ? 4 : 5,
                  outcome === 'intErr' ? 8 : outcome === 'strErr' ? 10 : 6,
                  12,
              ][step]
            : [null, 1, 2, wildcardOn ? 10 : 7][unwindStep];

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Pill Bar (2 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 11.2
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('atm');
                            setTrapMode(null);
                            appendTrace('Switched to ATM Safe-Box Playground (try -> throw -> catch).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                            activeTab === 'atm'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        1. ATM Safe-Box Playground (try → throw → catch)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('unwind');
                            setTrapMode(null);
                            setAutoPlay(false);
                            appendTrace('Switched to Multiple Catch Blocks & Stack Unwinding.');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                            activeTab === 'unwind'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Layers className="w-3.5 h-3.5" />
                        2. Multiple Catch Blocks &amp; Stack Unwinding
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ try_catch_block.cpp</span>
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
                            const isSkipped =
                                activeTab === 'atm' && step >= 2 && outcome !== 'happy' && (lineNum === 5 || lineNum === 6);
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
                                    className={`flex items-start px-3 py-0.5 ${isSkipped ? 'opacity-40' : ''}`}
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
                    {activeTab === 'atm' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            {/* Quick Amounts + Step Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                                    {[2000, 8000, -100].map((v) => (
                                        <button
                                            key={v}
                                            type="button"
                                            onClick={() => {
                                                setAmountInput(String(v));
                                                setStep(1);
                                                setTrapMode(null);
                                                appendTrace(`Set withdrawal amount = ₹${v}.`);
                                            }}
                                            className={`px-2 py-1 rounded border ${
                                                amt === v
                                                    ? 'border-[#134E4A] bg-[#ECFDF5] text-[#047857] font-bold dark:bg-[#134E4A] dark:text-[#2DD4BF] dark:border-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            ₹{v}
                                        </button>
                                    ))}
                                    <input
                                        type="number"
                                        value={amountInput}
                                        onChange={(e) => {
                                            setAmountInput(e.target.value);
                                            setStep(0);
                                        }}
                                        className="w-20 px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    />
                                </div>

                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={advanceAtmStep}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3.5 h-3.5" />
                                        {step >= 4 ? 'Reset & Replay' : `Step (${step}/4)`}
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
                                            setBalance(5000);
                                            setStep(0);
                                            setAutoPlay(false);
                                            setTrapMode(null);
                                            appendTrace('Reset ATM balance to ₹5,000.');
                                        }}
                                        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>

                            {/* Execution Flow Cards */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-2.5 text-xs font-mono">
                                <div
                                    className={`rounded-lg border p-2.5 ${
                                        step === 1 || step === 2
                                            ? 'border-amber-400 bg-amber-50/70 dark:bg-amber-400/15'
                                            : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/50 dark:bg-[#0D181B]'
                                    }`}
                                >
                                    <div className="text-[10px] uppercase font-bold text-[#475569] dark:text-[#94A3B8]">
                                        1. try Danger Zone
                                    </div>
                                    <div className="font-bold mt-1">Balance: ₹{balance}</div>
                                    {step >= 2 && outcome !== 'happy' && (
                                        <span className="inline-block mt-1 px-1.5 py-0.5 rounded bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300 text-[10px] font-bold">
                                            SKIPPED REST OF TRY!
                                        </span>
                                    )}
                                </div>

                                <div
                                    className={`rounded-lg border p-2.5 ${
                                        step === 3 && outcome !== 'happy'
                                            ? 'border-[#047857] bg-[#ECFDF5] dark:bg-[#134E4A] dark:border-[#2DD4BF]'
                                            : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/50 dark:bg-[#0D181B]'
                                    }`}
                                >
                                    <div className="text-[10px] uppercase font-bold text-[#475569] dark:text-[#94A3B8]">
                                        2. catch Safety Airbag
                                    </div>
                                    <div className="font-bold mt-1">
                                        {outcome === 'intErr'
                                            ? 'catch (int -1)'
                                            : outcome === 'strErr'
                                            ? 'catch (const char*)'
                                            : 'Skipped (No Throw)'}
                                    </div>
                                </div>

                                <div
                                    className={`rounded-lg border p-2.5 ${
                                        step === 4
                                            ? 'border-[#047857] bg-[#ECFDF5] dark:bg-[#134E4A] dark:border-[#2DD4BF]'
                                            : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/50 dark:bg-[#0D181B]'
                                    }`}
                                >
                                    <div className="text-[10px] uppercase font-bold text-[#475569] dark:text-[#94A3B8]">
                                        3. Recovery
                                    </div>
                                    <div className="font-bold mt-1">Program Keeps Running!</div>
                                </div>
                            </div>

                            {/* Trap 2 */}
                            <button
                                type="button"
                                onClick={() => {
                                    setTrapMode('unreachable');
                                    setAmountInput('8000');
                                    setStep(2);
                                    appendTrace(
                                        'TRAP: Statements written after `throw` inside `try` NEVER execute once `throw` fires!'
                                    );
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300"
                            >
                                <AlertTriangle className="w-3.5 h-3.5" /> Trap: Unreachable Code After throw
                            </button>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setWildcardOn((w) => !w);
                                            setTrapMode(null);
                                            setUnwindStep(0);
                                        }}
                                        className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold ${
                                            wildcardOn
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300'
                                        }`}
                                    >
                                        {wildcardOn ? 'Wildcard catch(...) ON' : 'Wildcard catch(...) OFF (Crash!)'}
                                    </button>
                                </div>

                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={advanceUnwindStep}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3.5 h-3.5" />
                                        {unwindStep >= 3 ? 'Reset' : `Step Unwind (${unwindStep}/3)`}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setWildcardOn(false);
                                            setUnwindStep(3);
                                            setTrapMode('terminate');
                                            appendTrace(
                                                'TRAP: Threw double(3.14) with only catch(int) -> std::terminate() ABORT!'
                                            );
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300"
                                    >
                                        <AlertTriangle className="w-3.5 h-3.5" /> Trap: std::terminate()
                                    </button>
                                </div>
                            </div>

                            {/* Call Stack Frames */}
                            <div className="space-y-1.5 font-mono text-xs">
                                {[
                                    { name: 'validatePayment() — throws double(3.14)', popped: unwindStep >= 2 },
                                    { name: 'processOrder() — no catch block', popped: unwindStep >= 2 },
                                    {
                                        name: wildcardOn
                                            ? 'main() — catch(...) catches 3.14!'
                                            : 'main() — only catch(int), NO match!',
                                        popped: false,
                                        caught: unwindStep === 3 && wildcardOn,
                                        crashed: unwindStep === 3 && !wildcardOn,
                                    },
                                ].map((f, idx) => (
                                    <div
                                        key={idx}
                                        className={`rounded-lg border px-3 py-2 ${
                                            f.crashed
                                                ? 'border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300'
                                                : f.caught
                                                ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                : f.popped
                                                ? 'border-dashed border-amber-400 opacity-50 line-through'
                                                : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/50 dark:bg-[#0D181B]'
                                        }`}
                                    >
                                        {f.name}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Keyword / Rule</th>
                                    <th className="px-3 py-1.5 font-semibold">Behavior</th>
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
