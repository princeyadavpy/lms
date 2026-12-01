import React, { useState } from 'react';
import {
    Copy,
    Check,
    Terminal,
    Eye,
    Clock,
    Play,
    RotateCcw,
    ShieldAlert,
    Layers
} from 'lucide-react';

// ─── Tab 1 Code: Scope Zones & Shadowing ──────────────────────────────────────
const TAB1_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int x = 100;                     // Global Scope (visible in every room!)',
    '',
    'int main() {',
    "    int x = 50;                  // Local Scope (shadows global 'x' inside main)",
    '    {',
    '        int secret = 999;        // Block Scope (trapped inside these { })',
    '        cout << x << " | " << ::x << " | " << secret << endl;',
    "    }                            // 'secret' dies right here at '}'!",
    "    // cout << secret;           // ERROR! 'secret' was not declared in this scope",
    '    return 0;',
    '}'
];

// ─── Tab 2 Code: Local vs static Lifetime ─────────────────────────────────────
const TAB2_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'void countCalls() {',
    '    int normalCount = 0;         // Automatic Local: reborn as 0 every call!',
    '    static int staticCount = 0;  // Static Local: born ONCE, survives forever!',
    '    normalCount++;',
    '    staticCount++;',
    '    cout << "Normal: " << normalCount << " | Static: " << staticCount << endl;',
    '}',
    '',
    'int main() {',
    '    countCalls();  // Call #1 -> Normal: 1 | Static: 1',
    '    countCalls();  // Call #2 -> Normal: 1 | Static: 2',
    '    return 0;',
    '}'
];

// ─── Quick-Reference Table ────────────────────────────────────────────────────
const SCOPE_REF_ROWS = [
    { kind: 'Block Local ({ int a; })', scope: 'Inside { } only', created: 'At declaration', destroyed: 'At closing }', def: 'Garbage' },
    { kind: 'Function Local (int b;)', scope: 'Inside function', created: 'When function called', destroyed: 'When function returns', def: 'Garbage' },
    { kind: 'Static Local (static int c;)', scope: 'Inside function', created: 'First call ONLY', destroyed: 'When program ends', def: '0 (auto)' },
    { kind: 'Global (int g;)', scope: 'Everywhere in file', created: 'Before main()', destroyed: 'When program ends', def: '0 (auto)' }
];

export default function CppScopeLifetimeVisualizer() {
    const [activeTab, setActiveTab] = useState(1);

    // ─── Tab 1 State ──────────────────────────────────────────────────────────
    const [room, setRoom] = useState('block'); // 'global' | 'main' | 'block'
    const [shadowOn, setShadowOn] = useState(true);
    const [secretError, setSecretError] = useState(false);

    // ─── Tab 2 State ──────────────────────────────────────────────────────────
    const [callCount, setCallCount] = useState(1);

    // ─── Shared Copy & Log ────────────────────────────────────────────────────
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'Scope & Lifetime Lab ready: Stand inside any { } room or call countCalls() repeatedly!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    const displayedLines = (activeTab === 1 ? TAB1_LINES : TAB2_LINES).map((line, idx) => {
        if (activeTab === 1 && !shadowOn && idx + 1 === 7) {
            return "    // int x = 50;               // Shadowing OFF -> uses global x = 100";
        }
        return line;
    });

    const activeLine =
        activeTab === 1
            ? secretError
                ? 12
                : room === 'global'
                    ? 4
                    : room === 'main'
                        ? 7
                        : 10
            : callCount === 1
                ? 13
                : 14;

    const handleCallCountCalls = () => {
        setCallCount((c) => {
            const next = c + 1;
            pushLog(`Call #${next}: normalCount destroyed on '}' -> reborn as 0 -> 1 | staticCount survived -> ${next}!`);
            return next;
        });
    };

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
                    MODULE 2.7
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-slate-200/80 shadow-xs dark:bg-[#0D181B] dark:border-[#1E2E33]">
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(1);
                            pushLog('Switched to 1. Scope Zones & Shadowing');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 1
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <Eye className="w-3.5 h-3.5" />
                        <span>1. Scope Zones &amp; Shadowing</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(2);
                            setSecretError(false);
                            pushLog('Switched to 2. Lifetime: Local vs. static');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 2
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <Clock className="w-3.5 h-3.5" />
                        <span>2. Lifetime: Local vs. static</span>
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
                                &gt;_ scope_lifetime.cpp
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
                            const isErr = activeTab === 1 && secretError && lineNum === 12;
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isErr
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
                            Scope Rule: <span className="text-[#2DD4BF] font-semibold">Nearest &#123; &#125;</span>
                        </span>
                        <span className="text-slate-400">
                            Persistence: <span className="text-[#2DD4BF] font-semibold">static / Global</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Lab */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    {activeTab === 1 ? (
                        <>
                            {/* Stand Inside Room Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold">Stand Inside Room:</span>
                                <div className="flex flex-wrap gap-1.5">
                                    {[
                                        { id: 'global', label: 'Global World' },
                                        { id: 'main', label: 'main() Room' },
                                        { id: 'block', label: 'Inner { } Closet' }
                                    ].map((r) => (
                                        <button
                                            key={r.id}
                                            type="button"
                                            onClick={() => {
                                                setSecretError(false);
                                                setRoom(r.id);
                                                pushLog(`Standing in ${r.label}.`);
                                            }}
                                            className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                                                room === r.id && !secretError
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {r.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* 3 Concentric Nested Rooms */}
                            <div className="p-3.5 rounded-2xl border-2 border-dashed border-[#CBD5E1] dark:border-[#263B42] bg-[#F8FAFC] dark:bg-[#0D181B] space-y-2.5">
                                <div className="flex items-center justify-between text-xs font-mono">
                                    <span className="font-bold text-[#0F766E] dark:text-[#2DD4BF]">
                                        Global Scope: int x = 100; (::x)
                                    </span>
                                    {room === 'global' && <span className="text-[10px] font-sans font-bold">You are here</span>}
                                </div>

                                <div
                                    className={`p-3 rounded-xl border-2 space-y-2.5 ${
                                        room === 'main'
                                            ? 'border-[#047857] bg-[#ECFDF5]/60 dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/10'
                                            : 'border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#111E22]'
                                    }`}
                                >
                                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                                        <span className="font-bold">
                                            main() Scope: {shadowOn ? 'int x = 50; (shadows 100!)' : '(no local x -> sees 100)'}
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setShadowOn((s) => !s);
                                                pushLog(shadowOn ? 'Turned OFF local x shadowing -> main() sees Global x = 100.' : 'Turned ON local x = 50 -> shadows Global x = 100!');
                                            }}
                                            className="px-2 py-0.5 rounded bg-[#FEF3C7] text-[#B45309] dark:bg-amber-400/15 dark:text-amber-300 text-[10px] font-sans font-bold"
                                        >
                                            {shadowOn ? 'Shadowing: ON' : 'Shadowing: OFF'}
                                        </button>
                                    </div>

                                    <div
                                        className={`p-3 rounded-xl border-2 ${
                                            room === 'block'
                                                ? 'border-[#047857] bg-[#ECFDF5] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/15'
                                                : 'border-dashed border-[#CBD5E1] dark:border-[#263B42] bg-[#F8FAFC] dark:bg-[#0D181B] opacity-75'
                                        }`}
                                    >
                                        <div className="font-mono text-xs font-bold">
                                            Inner &#123; &#125; Block: int secret = 999;
                                        </div>
                                        <div className="text-[11px] text-[#475569] dark:text-[#94A3B8] mt-1 font-mono">
                                            {room === 'block'
                                                ? `Sees: x = ${shadowOn ? 50 : 100}, ::x = 100, secret = 999`
                                                : "secret dies at '}' — invisible outside!"}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Out-of-Scope Error Test */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setRoom('main');
                                        setSecretError(true);
                                        pushLog("ERROR: cout << secret; inside main() -> 'secret' was not declared in this scope!");
                                    }}
                                    className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30"
                                >
                                    Try Reading secret in main()
                                </button>
                                {secretError && (
                                    <span className="inline-flex items-center gap-1 text-xs font-mono text-[#BE123C] dark:text-rose-300 font-bold">
                                        <ShieldAlert className="w-4 h-4" />
                                        &apos;secret&apos; was not declared in this scope!
                                    </span>
                                )}
                            </div>
                        </>
                    ) : (
                        <>
                            {/* Tab 2: Local vs static Lifetime */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold">Function Call Simulator (Call #{callCount})</span>
                                <div className="flex items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={handleCallCountCalls}
                                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white dark:bg-[#2DD4BF] dark:hover:bg-[#5EEAD4] dark:text-[#091315]"
                                    >
                                        <Play className="w-3.5 h-3.5" />
                                        Call countCalls() Again ▶
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setCallCount(1);
                                            pushLog('Reset program: Call #1 -> Normal: 1 | Static: 1');
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                        Reset
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div className="p-3.5 rounded-xl border bg-[#FEF3C7]/70 border-[#FDE68A] dark:bg-amber-400/15 dark:border-amber-400/30 space-y-1.5">
                                    <div className="text-[11px] font-bold text-[#B45309] dark:text-amber-300">
                                        Automatic Local (int normalCount)
                                    </div>
                                    <div className="font-mono text-2xl font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        1
                                    </div>
                                    <div className="text-xs text-[#B45309] dark:text-amber-300">
                                        {callCount > 1
                                            ? "Destroyed on '}' -> Reborn as 0 -> 1 every call!"
                                            : 'Born as 0, incremented to 1.'}
                                    </div>
                                </div>

                                <div className="p-3.5 rounded-xl border bg-[#ECFDF5] border-[#A7F3D0] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF]/30 space-y-1.5">
                                    <div className="text-[11px] font-bold text-[#047857] dark:text-[#5EEAD4]">
                                        Static Local (static int staticCount)
                                    </div>
                                    <div className="font-mono text-2xl font-bold text-[#047857] dark:text-[#2DD4BF]">
                                        {callCount}
                                    </div>
                                    <div className="text-xs text-[#047857] dark:text-[#5EEAD4]">
                                        {callCount > 1
                                            ? `Survived in Static RAM across all ${callCount} calls!`
                                            : 'Initialized ONCE as 0, incremented to 1.'}
                                    </div>
                                </div>
                            </div>

                            <div className="p-2.5 rounded-xl bg-[#0D181B] border border-[#1E2E33] font-mono text-xs text-[#2DD4BF]">
                                <span className="text-slate-400 mr-2">$ ./scope_lifetime &rarr;</span>
                                Normal: 1 | Static: {callCount}
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Compact Scope & Lifetime Quick-Reference Table */}
            <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2.5">
                    <Layers className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        C++ Variable Scope &amp; Lifetime Quick-Reference
                    </h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                <th className="py-2 px-3 font-semibold">Variable Kind</th>
                                <th className="py-2 px-3 font-semibold">Where Visible (Scope)</th>
                                <th className="py-2 px-3 font-semibold">Created</th>
                                <th className="py-2 px-3 font-semibold">Destroyed (Lifetime)</th>
                                <th className="py-2 px-3 font-semibold">Default</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                            {SCOPE_REF_ROWS.map((row) => (
                                <tr key={row.kind} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                    <td className="py-1.5 px-3 font-mono font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">
                                        {row.kind}
                                    </td>
                                    <td className="py-1.5 px-3">{row.scope}</td>
                                    <td className="py-1.5 px-3">{row.created}</td>
                                    <td className="py-1.5 px-3">{row.destroyed}</td>
                                    <td className="py-1.5 px-3 font-mono">{row.def}</td>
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
                        &gt;_ C++ Module 2.7 Scope &amp; Lifetime Trace
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">Real-Time Trace</span>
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
