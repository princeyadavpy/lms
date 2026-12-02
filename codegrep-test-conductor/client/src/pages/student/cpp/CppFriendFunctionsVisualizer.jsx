import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    KeyRound,
    Lock,
    RotateCcw,
    ShieldAlert,
    ShieldCheck,
    Terminal,
    Unlock,
    Wallet,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'class Wallet;                              // Forward declaration for bridge friend!',
    '',
    'class BankVault {',
    'private:',
    '    int vaultCash = 5000;',
    '    friend int totalNetWorth(BankVault, Wallet); // VIP pass granted by BankVault!',
    '};',
    '',
    'class Wallet {',
    'private:',
    '    int pocketCash = 350;',
    '    friend int totalNetWorth(BankVault, Wallet); // VIP pass granted by Wallet!',
    '};',
    '',
    'int totalNetWorth(BankVault b, Wallet w) { // Normal outside function (NO BankVault::)',
    '    return b.vaultCash + w.pocketCash;     // Reads BOTH private boxes -> 5350!',
    '}',
    '',
    'int strangerAudit(BankVault b) {',
    '    // return b.vaultCash;                  // ERROR: \'vaultCash\' is private!',
    '    return 0;',
    '}',
];

const CppFriendFunctionsVisualizer = () => {
    const [vaultCash, setVaultCash] = useState(5000);
    const [pocketCash, setPocketCash] = useState(350);
    const [activeLine, setActiveLine] = useState(19);
    const [errorLine, setErrorLine] = useState(null);
    const [trapMode, setTrapMode] = useState(null); // null | 'stranger' | 'dotCall'
    const [copied, setCopied] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'BankVault & Wallet each granted a friend VIP pass to totalNetWorth(BankVault, Wallet).',
        'totalNetWorth(b, w) bridged both private boxes: 5000 + 350 = 5350.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(CODE_LINES.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const handleCallFriendBridge = () => {
        setTrapMode(null);
        setErrorLine(null);
        setActiveLine(19);
        const total = vaultCash + pocketCash;
        appendTrace(
            `VIP Pass Verified: totalNetWorth(b, w) read b.vaultCash (${vaultCash}) + w.pocketCash (${pocketCash}) = ${total}.`
        );
    };

    const handleTriggerTrap = (mode) => {
        if (trapMode === mode) {
            setTrapMode(null);
            setErrorLine(null);
            setActiveLine(19);
            appendTrace('Cleared trap and returned to valid totalNetWorth(b, w) bridge call.');
            return;
        }
        setTrapMode(mode);
        setActiveLine(null);
        if (mode === 'stranger') {
            setErrorLine(23);
            appendTrace("ACCESS DENIED in strangerAudit(b): 'int BankVault::vaultCash' is private (no friend VIP pass).");
        } else {
            setErrorLine(18);
            appendTrace("SYNTAX ERROR on b.totalNetWorth(b, w): 'class BankVault' has no member named 'totalNetWorth' — call as totalNetWorth(b, w)!");
        }
    };

    const handleReset = () => {
        setVaultCash(5000);
        setPocketCash(350);
        setActiveLine(19);
        setErrorLine(null);
        setTrapMode(null);
        appendTrace('Reset BankVault (5000) & Wallet (350) -> totalNetWorth = 5350.');
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Strip Only */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 6.5
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <KeyRound className="w-3.5 h-3.5" />
                        Friend Functions (friend VIP Pass)
                    </span>
                </div>
                <span className="font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                    2-Class Private Bridge: {vaultCash + pocketCash}
                </span>
            </div>

            {/* Main 2-Column Single Unified Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS Reference Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ friend_functions.cpp
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B1416] text-[#2DD4BF] border border-[#1E2E33]">
                                C++17
                            </span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-[#18282D] hover:bg-[#1E3238] text-slate-200 border border-[#1E2E33] transition-colors"
                            >
                                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    <div className="py-2 text-[11.5px] leading-relaxed font-mono overflow-x-auto flex-1">
                        {CODE_LINES.map((line, idx) => {
                            const lineNum = idx + 1;
                            const isError = errorLine === lineNum;
                            const isActive = !isError && activeLine === lineNum;
                            return (
                                <div
                                    key={lineNum}
                                    style={
                                        isError
                                            ? {
                                                  backgroundColor: 'rgba(244, 63, 94, 0.18)',
                                                  borderLeft: '3px solid #F43F5E',
                                              }
                                            : isActive
                                              ? {
                                                    backgroundColor: 'rgba(45, 212, 191, 0.16)',
                                                    borderLeft: '3px solid #2DD4BF',
                                                }
                                              : { borderLeft: '3px solid transparent' }
                                    }
                                    className="flex items-start px-3 py-0.5"
                                >
                                    <span className="w-6 shrink-0 select-none text-slate-500 text-right pr-2.5">
                                        {lineNum}
                                    </span>
                                    <span className="whitespace-pre text-slate-200">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-[#111E22] border-t border-[#1E2E33] text-[11px] font-mono text-slate-300">
                        <span>Caller Syntax: fn(obj) (No obj.)</span>
                        <span className="text-[#2DD4BF]">Has &apos;this&apos; Pointer: No</span>
                    </div>
                </div>

                {/* Right Column: Interactive VIP Bridge & Access Gate */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {/* 2 Private Classes Side-by-Side */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* BankVault */}
                        <div className="rounded-xl border border-[#A7F3D0] bg-[#FFFFFF] dark:border-[#2DD4BF]/30 dark:bg-[#111E22] p-3 flex flex-col gap-2">
                            <div className="flex items-center justify-between">
                                <span className="font-mono text-xs font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                    class BankVault b
                                </span>
                                <span className="inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF]">
                                    <Unlock className="w-3 h-3" />
                                    VIP Pass Granted
                                </span>
                            </div>
                            <div className="flex items-center justify-between px-2.5 py-2 rounded-lg bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33] font-mono text-xs">
                                <span className="inline-flex items-center gap-1 text-[#475569] dark:text-[#94A3B8]">
                                    <Lock className="w-3 h-3 text-rose-500" />
                                    vaultCash
                                </span>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setVaultCash((v) => Math.max(500, v - 500))}
                                        className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                    >
                                        -
                                    </button>
                                    <span className="font-bold min-w-[3.2rem] text-center">${vaultCash}</span>
                                    <button
                                        type="button"
                                        onClick={() => setVaultCash((v) => v + 500)}
                                        className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Wallet */}
                        <div className="rounded-xl border border-[#A7F3D0] bg-[#FFFFFF] dark:border-[#2DD4BF]/30 dark:bg-[#111E22] p-3 flex flex-col gap-2">
                            <div className="flex items-center justify-between">
                                <span className="font-mono text-xs font-bold text-[#134E4A] dark:text-[#2DD4BF] inline-flex items-center gap-1.5">
                                    <Wallet className="w-3.5 h-3.5" />
                                    class Wallet w
                                </span>
                                <span className="inline-flex items-center gap-1 font-mono text-[10px] px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF]">
                                    <Unlock className="w-3 h-3" />
                                    VIP Pass Granted
                                </span>
                            </div>
                            <div className="flex items-center justify-between px-2.5 py-2 rounded-lg bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33] font-mono text-xs">
                                <span className="inline-flex items-center gap-1 text-[#475569] dark:text-[#94A3B8]">
                                    <Lock className="w-3 h-3 text-rose-500" />
                                    pocketCash
                                </span>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setPocketCash((p) => Math.max(50, p - 50))}
                                        className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                    >
                                        -
                                    </button>
                                    <span className="font-bold min-w-[3.2rem] text-center">${pocketCash}</span>
                                    <button
                                        type="button"
                                        onClick={() => setPocketCash((p) => p + 50)}
                                        className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* 2-Class Bridge Function Card */}
                    <div className="rounded-xl border border-amber-200 bg-amber-50/70 dark:border-amber-400/30 dark:bg-amber-400/15 p-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                            <div className="p-2 rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-400/20 dark:text-amber-300">
                                <ShieldCheck className="w-4 h-4" />
                            </div>
                            <div>
                                <div className="font-mono text-xs font-bold text-amber-900 dark:text-amber-300">
                                    Bridge: totalNetWorth(b, w) = ${vaultCash} + ${pocketCash} = ${vaultCash + pocketCash}
                                </div>
                                <div className="text-[11px] text-amber-800/85 dark:text-amber-200/85">
                                    Not a member of either class (no <code className="font-mono">BankVault::</code>), yet trusted by BOTH!
                                </div>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={handleCallFriendBridge}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                        >
                            <KeyRound className="w-3.5 h-3.5" />
                            Call totalNetWorth(b, w)
                        </button>
                    </div>

                    {/* Traps & Reset Controls */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => handleTriggerTrap('stranger')}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                    trapMode === 'stranger'
                                        ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300 border border-rose-400/40'
                                        : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30'
                                }`}
                            >
                                <ShieldAlert className="w-3.5 h-3.5" />
                                Test: strangerAudit(b) (Blocked)
                            </button>
                            <button
                                type="button"
                                onClick={() => handleTriggerTrap('dotCall')}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                    trapMode === 'dotCall'
                                        ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300 border border-rose-400/40'
                                        : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30'
                                }`}
                            >
                                <AlertTriangle className="w-3.5 h-3.5" />
                                Trap: b.totalNetWorth(b, w)
                            </button>
                        </div>

                        <button
                            type="button"
                            onClick={handleReset}
                            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] dark:border-[#1E2E33] hover:bg-slate-100 dark:hover:bg-[#18282D] transition-colors"
                        >
                            <RotateCcw className="w-3.5 h-3.5" />
                            Reset
                        </button>
                    </div>

                    {/* Trap Alert Box */}
                    {trapMode && (
                        <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300">
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                            <div>
                                <div className="font-mono font-bold">
                                    {trapMode === 'stranger'
                                        ? "error: 'int BankVault::vaultCash' is private within this context"
                                        : "error: 'class BankVault' has no member named 'totalNetWorth'"}
                                </div>
                                <div className="text-[11px] mt-0.5">
                                    {trapMode === 'stranger'
                                        ? 'strangerAudit(b) has no friend declaration inside BankVault, so the compiler blocks access to private vaultCash.'
                                        : 'A friend function is an external non-member function. Call it as totalNetWorth(b, w), never b.totalNetWorth(...).'}
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="px-3 pb-3">
                <div className="rounded-xl border border-slate-200 dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-200 dark:border-[#1E2E33]">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                            <Terminal className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                            &gt;_ C++ Module 6.5 VIP Access Gate &amp; Bridge Trace
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#111E22] border border-slate-200 dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                            Real-Time Output
                        </span>
                    </div>
                    <div className="p-2.5 space-y-1 font-mono text-[11px] text-[#475569] dark:text-slate-300 max-h-28 overflow-y-auto">
                        {traceLogs.map((entry, idx) => (
                            <div key={`${idx}-${entry.slice(0, 16)}`} className="flex items-start gap-2">
                                <span className="text-[#047857] dark:text-[#2DD4BF] select-none">$</span>
                                <span>{entry}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default CppFriendFunctionsVisualizer;
