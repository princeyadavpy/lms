import React, { useState } from 'react';
import {
    Copy,
    Check,
    Terminal,
    Link2,
    CornerUpLeft,
    Play,
    RotateCcw,
    ShieldAlert,
    Layers,
    AlertTriangle
} from 'lucide-react';

// ─── Synchronized Code per Tab ────────────────────────────────────────────────
const TAB_CODE = {
    1: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'void swapByValue(int a, int b) {      // Gets COPIES at new addresses!',
        '    int temp = a; a = b; b = temp;    // main() untouched!',
        '}',
        '',
        'void swapByRef(int& a, int& b) {      // ALIASES to x & y!',
        '    int temp = a; a = b; b = temp;    // Directly swaps x & y!',
        '}',
        '',
        'int main() {',
        '    int x = 10, y = 25;',
        '    swapByRef(x, y);',
        '    cout << x << " " << y << endl;',
        '    return 0;',
        '}'
    ],
    2: [
        'int& getLarger(int& a, int& b) {',
        "    return (a > b) ? a : b;           // Returns alias to caller's box!",
        '}',
        '',
        'int& badLocalRef() {',
        "    int temp = 50;                    // Lives on badLocalRef's stack!",
        '    return temp;                      // DANGER! temp dies at }!',
        '}',
        '',
        'int main() {',
        '    int x = 15, y = 40;',
        "    getLarger(x, y) = 999;            // Modifies 'y' directly!",
        '    return 0;',
        '}'
    ]
};

const REF_ROWS = [
    { mode: 'Call by Value (int x)', copy: 'Yes (new RAM)', mutates: 'No', safe: 'Safe (small types)' },
    { mode: 'Call by Reference (int& x)', copy: 'No (alias)', mutates: 'Yes', safe: 'Safe (swap / out-param)' },
    { mode: 'Const Ref (const int& x)', copy: 'No (alias)', mutates: 'Read-Only', safe: 'Best for large objects' },
    { mode: 'Safe Return Ref (return a;)', copy: 'No (alias)', mutates: 'Yes (L-value)', safe: 'Safe if caller owns target' },
    { mode: 'Local Return Ref (return temp;)', copy: 'No (dangling)', mutates: 'UB / Crash', safe: 'NEVER do this!' }
];

export default function CppCallReturnByRefVisualizer() {
    const [activeTab, setActiveTab] = useState(1);

    // ─── Tab 1: Call by Value vs Ref ──────────────────────────────────────────
    const [callMode, setCallMode] = useState('ref'); // 'value' | 'ref'
    const [mainX, setMainX] = useState(10);
    const [mainY, setMainY] = useState(25);
    const [swapRan, setSwapRan] = useState(false);

    // ─── Tab 2: Return by Ref & Dangling Trap ─────────────────────────────────
    const [retX, setRetX] = useState(15);
    const [retY, setRetY] = useState(40);
    const [danglingHit, setDanglingHit] = useState(false);
    const [retLine, setRetLine] = useState(12);

    // ─── Shared Copy & Log ────────────────────────────────────────────────────
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'Stack Frame Lab ready: Compare Call by Value vs. Call by Reference, or test Return by Ref!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    const handleRunSwap = () => {
        setSwapRan(true);
        if (callMode === 'value') {
            pushLog('swapByValue(10, 25): Swapped copies (0x2000, 0x2004). main() x=10, y=25 untouched!');
        } else {
            const nextX = mainY;
            const nextY = mainX;
            setMainX(nextX);
            setMainY(nextY);
            pushLog(`swapByRef(x, y): Aliases modified 0x1000 & 0x1004 directly -> x=${nextX}, y=${nextY}!`);
        }
    };

    const handleResetSwap = () => {
        setMainX(10);
        setMainY(25);
        setSwapRan(false);
        pushLog('Reset main() Stack Frame: x = 10, y = 25.');
    };

    const handleAssignLarger = () => {
        setDanglingHit(false);
        setRetLine(12);
        if (retX > retY) {
            setRetX(999);
            pushLog('getLarger(x, y) returned alias to x (0x1000) -> x = 999!');
        } else {
            setRetY(999);
            pushLog('getLarger(x, y) returned alias to y (0x1004) -> y = 999!');
        }
    };

    const handleBadLocalRef = () => {
        setDanglingHit(true);
        setRetLine(7);
        pushLog('DANGLING REFERENCE! temp @ 0x3000 was destroyed when badLocalRef() exited!');
    };

    const displayedLines = TAB_CODE[activeTab].map((line, i) => {
        if (activeTab === 1 && i + 1 === 14 && callMode === 'value') {
            return '    swapByValue(x, y);                // Passes COPIES!';
        }
        return line;
    });

    const activeLine =
        activeTab === 1
            ? swapRan
                ? callMode === 'value'
                    ? 5
                    : 9
                : 14
            : retLine;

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
                    MODULE 5.1
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-slate-200/80 shadow-xs dark:bg-[#0D181B] dark:border-[#1E2E33]">
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(1);
                            setDanglingHit(false);
                            pushLog('Switched to 1. Call by Reference (Nickname Alias)');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 1
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <Link2 className="w-3.5 h-3.5" />
                        <span>1. Call by Reference (Nickname Alias)</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(2);
                            pushLog('Switched to 2. Return by Reference & Dangling Trap');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 2
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <CornerUpLeft className="w-3.5 h-3.5" />
                        <span>2. Return by Reference &amp; Dangling Trap</span>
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
                                &gt;_ call_return_ref.cpp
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
                            const isDanger = activeTab === 2 && danglingHit && lineNum === 7;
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
                            Stack Frame: <span className="text-[#2DD4BF] font-semibold">main() &harr; func()</span>
                        </span>
                        <span className="text-slate-400">
                            Alias: <span className="text-[#2DD4BF] font-semibold">Same Address</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Lab */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    {activeTab === 1 ? (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setCallMode('value');
                                            handleResetSwap();
                                        }}
                                        className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border ${
                                            callMode === 'value'
                                                ? 'bg-[#FEF3C7] text-[#B45309] border-[#B45309] dark:bg-amber-400/20 dark:text-amber-300 dark:border-amber-400'
                                                : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        Call by Value (int a)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setCallMode('ref');
                                            handleResetSwap();
                                        }}
                                        className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border ${
                                            callMode === 'ref'
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        Call by Reference (int&amp; a)
                                    </button>
                                </div>
                                <div className="flex gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleRunSwap}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3.5 h-3.5" />
                                        Run Swap ▶
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleResetSwap}
                                        className="inline-flex items-center px-2.5 py-1.5 rounded-xl text-xs border border-[#CBD5E1] dark:border-[#263B42]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* 2 Stack Frames */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 font-mono text-xs">
                                <div className="p-3.5 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/40 dark:bg-[#0D181B] space-y-2">
                                    <div className="font-bold text-[#047857] dark:text-[#5EEAD4]">main() Stack Frame</div>
                                    <div className="p-2 rounded-lg bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] flex justify-between">
                                        <span>x @ 0x1000</span>
                                        <strong className="text-[#047857] dark:text-[#2DD4BF]">{mainX}</strong>
                                    </div>
                                    <div className="p-2 rounded-lg bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] flex justify-between">
                                        <span>y @ 0x1004</span>
                                        <strong className="text-[#047857] dark:text-[#2DD4BF]">{mainY}</strong>
                                    </div>
                                </div>

                                <div
                                    className={`p-3.5 rounded-xl border space-y-2 ${
                                        callMode === 'value'
                                            ? 'border-[#FDE68A] bg-[#FEF3C7]/60 dark:border-amber-400/30 dark:bg-amber-400/10'
                                            : 'border-[#047857] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/40 dark:bg-[#2DD4BF]/10'
                                    }`}
                                >
                                    <div className="font-bold">
                                        {callMode === 'value' ? 'swapByValue() Copies' : 'swapByRef() Aliases'}
                                    </div>
                                    <div className="p-2 rounded-lg bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] flex justify-between">
                                        <span>{callMode === 'value' ? 'a @ 0x2000' : 'a -> 0x1000'}</span>
                                        <strong>{callMode === 'value' ? (swapRan ? 25 : 10) : mainX}</strong>
                                    </div>
                                    <div className="p-2 rounded-lg bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] flex justify-between">
                                        <span>{callMode === 'value' ? 'b @ 0x2004' : 'b -> 0x1004'}</span>
                                        <strong>{callMode === 'value' ? (swapRan ? 10 : 25) : mainY}</strong>
                                    </div>
                                </div>
                            </div>

                            {callMode === 'value' && swapRan && (
                                <div className="p-2.5 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400/30 dark:text-amber-300 text-xs flex items-center gap-2">
                                    <AlertTriangle className="w-4 h-4 shrink-0" />
                                    <span>Only the photocopies at 0x2000/0x2004 swapped! main()&apos;s x and y are still 10 and 25.</span>
                                </div>
                            )}
                        </>
                    ) : (
                        <>
                            {/* Tab 2: Return by Reference & Dangling Trap */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold">
                                    Caller Boxes: <code className="font-mono">x={retX}, y={retY}</code>
                                </span>
                                <div className="flex flex-wrap gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleAssignLarger}
                                        className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        getLarger(x, y) = 999;
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleBadLocalRef}
                                        className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30"
                                    >
                                        Test badLocalRef() Trap
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setRetX(15);
                                            setRetY(40);
                                            setDanglingHit(false);
                                            setRetLine(12);
                                        }}
                                        className="inline-flex items-center px-2.5 py-1.5 rounded-xl text-xs border border-[#CBD5E1] dark:border-[#263B42]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 gap-3 font-mono text-xs text-center">
                                <div className="p-3 rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#F8FAFC] dark:bg-[#0D181B]">
                                    <div className="text-[10px] opacity-75">x @ 0x1000</div>
                                    <div className="text-xl font-bold mt-1">{retX}</div>
                                </div>
                                <div className="p-3 rounded-xl border border-[#047857] bg-[#ECFDF5]/60 text-[#047857] dark:border-[#2DD4BF]/40 dark:bg-[#0D181B] dark:text-[#5EEAD4]">
                                    <div className="text-[10px] opacity-75">y @ 0x1004</div>
                                    <div className="text-xl font-bold mt-1">{retY}</div>
                                </div>
                            </div>

                            {danglingHit && (
                                <div className="p-3 rounded-xl bg-[#FFF1F2] dark:bg-rose-400/15 border border-[#FECDD3] dark:border-rose-400/30 text-xs text-[#BE123C] dark:text-rose-300 flex items-center gap-2 font-mono">
                                    <ShieldAlert className="w-4 h-4 shrink-0" />
                                    Dangling Reference! temp @ 0x3000 was destroyed when badLocalRef() hit &#125; — Undefined Behavior!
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
                        Pass / Return Modes Quick-Reference
                    </h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                <th className="py-2 px-3 font-semibold">Mode</th>
                                <th className="py-2 px-3 font-semibold">Copies?</th>
                                <th className="py-2 px-3 font-semibold">Mutates Caller?</th>
                                <th className="py-2 px-3 font-semibold">Safety / Use</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                            {REF_ROWS.map((r) => (
                                <tr key={r.mode} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                    <td className="py-1.5 px-3 font-mono font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">{r.mode}</td>
                                    <td className="py-1.5 px-3">{r.copy}</td>
                                    <td className="py-1.5 px-3 font-semibold">{r.mutates}</td>
                                    <td className="py-1.5 px-3 text-[#475569] dark:text-[#94A3B8]">{r.safe}</td>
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
                        &gt;_ C++ Module 5.1 Stack Frame &amp; Reference Alias Trace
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
