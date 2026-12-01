import React, { useState, useEffect } from 'react';
import {
    Play,
    Pause,
    RotateCcw,
    SkipForward,
    Copy,
    Check,
    Terminal,
    Package,
    Lock,
    AlertTriangle,
    Sparkles,
    ShieldAlert
} from 'lucide-react';

// ─── Synchronized Reference C++ Program ───────────────────────────────────────
const VAR_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int bonusPoints = 10;             // Global RAM box (visible everywhere)',
    '',
    'int main() {',
    '    int coins;                    // 1. Declaration (empty box -> garbage value!)',
    '    coins = 50;                   // 2. Assignment (puts 50 inside \'coins\')',
    '    int health = 100;             // 3. Initialization (box + value in one step)',
    '    coins = coins + bonusPoints;  // 4. Reassignment (overwrites 50 -> 60)',
    '    const int MAX_LEVEL = 99;     // 5. Constant (padlocked box—cannot change!)',
    '',
    '    cout << "Coins: " << coins << " | HP: " << health << endl;',
    '    return 0;',
    '}'
];

// ─── Step-by-Step Variable Lifecycle ──────────────────────────────────────────
const VAR_STEPS = [
    {
        line: 4,
        badge: 'Global Box',
        analogy: 'bonusPoints = 10 is created in Global RAM before main() starts—every function can see it!',
        bonusPoints: 10,
        coins: null,
        coinsState: 'none',
        health: null,
        maxLevel: null,
        output: '(waiting for main()...)'
    },
    {
        line: 7,
        badge: '1. Declaration',
        analogy: 'int coins; reserves an empty 4-byte RAM box, but leaves leftover garbage bits inside until you assign a value!',
        bonusPoints: 10,
        coins: '??? (32764)',
        coinsState: 'garbage',
        health: null,
        maxLevel: null,
        output: '(warning: coins is uninitialized!)'
    },
    {
        line: 8,
        badge: '2. Assignment',
        analogy: 'coins = 50; drops the number 50 into the existing coins box, replacing the garbage.',
        bonusPoints: 10,
        coins: 50,
        coinsState: 'valid',
        health: null,
        maxLevel: null,
        output: '(coins = 50)'
    },
    {
        line: 9,
        badge: '3. Initialization',
        analogy: 'int health = 100; creates the box AND fills it in one clean step—safest C++ habit!',
        bonusPoints: 10,
        coins: 50,
        coinsState: 'valid',
        health: 100,
        maxLevel: null,
        output: '(health = 100)'
    },
    {
        line: 10,
        badge: '4. Reassignment',
        analogy: 'coins = coins + bonusPoints; reads 50 + 10 = 60 and overwrites the old 50 in coins.',
        bonusPoints: 10,
        coins: 60,
        coinsState: 'valid',
        health: 100,
        maxLevel: null,
        output: '(coins updated: 50 -> 60)'
    },
    {
        line: 11,
        badge: '5. Constant',
        analogy: 'const int MAX_LEVEL = 99; padlocks the box! Any attempt to overwrite it fails at compile time.',
        bonusPoints: 10,
        coins: 60,
        coinsState: 'valid',
        health: 100,
        maxLevel: 99,
        output: '(MAX_LEVEL = 99 locked)'
    },
    {
        line: 13,
        badge: 'Output',
        analogy: 'cout reads the current values from RAM and prints: Coins: 60 | HP: 100.',
        bonusPoints: 10,
        coins: 60,
        coinsState: 'valid',
        health: 100,
        maxLevel: 99,
        output: 'Coins: 60 | HP: 100'
    }
];

export default function CppVariablesVisualizer() {
    const [stepIdx, setStepIdx] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [customCoins, setCustomCoins] = useState(null);
    const [constError, setConstError] = useState(false);
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'RAM Trace ready: Step through variable declaration, garbage values, assignment, and const locks!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    useEffect(() => {
        if (!isPlaying || stepIdx >= VAR_STEPS.length - 1) return undefined;
        const timer = setTimeout(() => {
            setStepIdx((idx) => {
                const next = Math.min(idx + 1, VAR_STEPS.length - 1);
                setCustomCoins(null);
                setConstError(false);
                pushLog(`[${VAR_STEPS[next].badge}] ${VAR_STEPS[next].analogy}`);
                if (next >= VAR_STEPS.length - 1) setIsPlaying(false);
                return next;
            });
        }, 1150);
        return () => clearTimeout(timer);
    }, [isPlaying, stepIdx]);

    const cur = VAR_STEPS[stepIdx];
    const displayedCoins = customCoins !== null ? customCoins : cur.coins;

    const handleOverwriteCoins = (delta) => {
        setIsPlaying(false);
        setConstError(false);
        const base = typeof displayedCoins === 'number' ? displayedCoins : 50;
        const nextVal = Math.max(0, base + delta);
        setCustomCoins(nextVal);
        setStepIdx(4);
        pushLog(`Reassigned coins = ${nextVal} (overwrote previous value in Stack RAM 0x4000).`);
    };

    const handleTestConstLock = () => {
        setIsPlaying(false);
        setStepIdx(5);
        setConstError(true);
        pushLog("BLOCKED: MAX_LEVEL = 100 -> error: assignment of read-only variable 'MAX_LEVEL'!");
    };

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(VAR_LINES.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Header Strip Only */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 2.2
                </span>
                <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold">
                    <Package className="w-3.5 h-3.5" />
                    <span>Variables &amp; Memory Boxes</span>
                </div>
            </div>

            {/* Single Unified Two-Column Studio */}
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
                                &gt;_ variables_memory.cpp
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
                        {VAR_LINES.map((line, idx) => {
                            const lineNum = idx + 1;
                            const isActive = cur.line === lineNum;
                            const isConstErr = constError && lineNum === 11;
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isConstErr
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
                            RAM Model: <span className="text-[#2DD4BF] font-semibold">Stack + Global</span>
                        </span>
                        <span className="text-slate-400">
                            Entry: <span className="text-[#2DD4BF] font-semibold">int main()</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive RAM Boxes Playground */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    {/* Playback Controls */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#ECFDF5] text-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4]">
                            {cur.badge} · Step {stepIdx + 1} / {VAR_STEPS.length}
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => {
                                    setConstError(false);
                                    setIsPlaying((p) => !p);
                                }}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white dark:bg-[#2DD4BF] dark:hover:bg-[#5EEAD4] dark:text-[#091315]"
                            >
                                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                {isPlaying ? 'Pause' : 'Auto-Play'}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsPlaying(false);
                                    setConstError(false);
                                    setCustomCoins(null);
                                    const next = (stepIdx + 1) % VAR_STEPS.length;
                                    setStepIdx(next);
                                    pushLog(`[${VAR_STEPS[next].badge}] ${VAR_STEPS[next].analogy}`);
                                }}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#0D181B]"
                            >
                                Step
                                <SkipForward className="w-3.5 h-3.5" />
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsPlaying(false);
                                    setConstError(false);
                                    setCustomCoins(null);
                                    setStepIdx(0);
                                    pushLog('Reset RAM boxes to Global initialization.');
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#0D181B] text-[#475569] dark:text-[#94A3B8]"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>

                    {/* Visual RAM Boxes Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* Global: bonusPoints */}
                        <div className="p-3 rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#F8FAFC] dark:bg-[#0D181B] space-y-1">
                            <div className="flex items-center justify-between text-[10px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                <span>Global RAM · 0x2000</span>
                                <span>int (4B)</span>
                            </div>
                            <div className="font-mono text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                bonusPoints = <span className="text-[#047857] dark:text-[#2DD4BF]">{cur.bonusPoints}</span>
                            </div>
                        </div>

                        {/* Stack: coins */}
                        <div
                            className={`p-3 rounded-xl border space-y-1 transition-all ${
                                cur.coinsState === 'garbage' && customCoins === null
                                    ? 'bg-[#FEF3C7] border-[#FDE68A] dark:bg-amber-400/15 dark:border-amber-400/30'
                                    : displayedCoins !== null
                                        ? 'bg-[#ECFDF5] border-[#A7F3D0] dark:bg-[#2DD4BF]/10 dark:border-[#2DD4BF]/40'
                                        : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] opacity-60'
                            }`}
                        >
                            <div className="flex items-center justify-between text-[10px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                <span>Stack RAM · 0x4000</span>
                                <span>int (4B)</span>
                            </div>
                            <div className="font-mono text-sm font-bold flex items-center gap-1.5">
                                <span>coins =</span>
                                {displayedCoins === null ? (
                                    <span className="text-[#94A3B8]">(not created)</span>
                                ) : cur.coinsState === 'garbage' && customCoins === null ? (
                                    <span className="inline-flex items-center gap-1 text-[#B45309] dark:text-amber-300">
                                        <AlertTriangle className="w-3.5 h-3.5" />
                                        {displayedCoins}
                                    </span>
                                ) : (
                                    <span className="text-[#047857] dark:text-[#5EEAD4]">{displayedCoins}</span>
                                )}
                            </div>
                        </div>

                        {/* Stack: health */}
                        <div
                            className={`p-3 rounded-xl border space-y-1 ${
                                cur.health !== null
                                    ? 'bg-[#ECFDF5] border-[#A7F3D0] dark:bg-[#2DD4BF]/10 dark:border-[#2DD4BF]/40'
                                    : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] opacity-60'
                            }`}
                        >
                            <div className="flex items-center justify-between text-[10px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                <span>Stack RAM · 0x4004</span>
                                <span>int (4B)</span>
                            </div>
                            <div className="font-mono text-sm font-bold">
                                health ={' '}
                                <span className={cur.health !== null ? 'text-[#047857] dark:text-[#5EEAD4]' : 'text-[#94A3B8]'}>
                                    {cur.health ?? '(not created)'}
                                </span>
                            </div>
                        </div>

                        {/* Padlocked Constant: MAX_LEVEL */}
                        <div
                            className={`p-3 rounded-xl border space-y-1 ${
                                constError
                                    ? 'bg-[#FFF1F2] border-[#FECDD3] dark:bg-rose-400/15 dark:border-rose-400/40'
                                    : cur.maxLevel !== null
                                        ? 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#134E4A] dark:border-[#2DD4BF]/50'
                                        : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] opacity-60'
                            }`}
                        >
                            <div className="flex items-center justify-between text-[10px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                <span className="inline-flex items-center gap-1">
                                    <Lock className="w-3 h-3" />
                                    const Read-Only
                                </span>
                                <span>0x4008</span>
                            </div>
                            <div className="font-mono text-sm font-bold">
                                MAX_LEVEL ={' '}
                                <span className={cur.maxLevel !== null ? 'text-[#0F766E] dark:text-[#2DD4BF]' : 'text-[#94A3B8]'}>
                                    {cur.maxLevel ?? '(not created)'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Interactive Overwrite & const Lock Playground */}
                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0] dark:border-[#1E2E33]">
                        <span className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
                            Experiment with RAM:
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                            <button
                                type="button"
                                onClick={() => handleOverwriteCoins(10)}
                                className="px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4] dark:border-[#2DD4BF]/30"
                            >
                                coins += 10;
                            </button>
                            <button
                                type="button"
                                onClick={() => handleOverwriteCoins(-10)}
                                className="px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4] dark:border-[#2DD4BF]/30"
                            >
                                coins -= 10;
                            </button>
                            <button
                                type="button"
                                onClick={handleTestConstLock}
                                className="px-2.5 py-1 rounded-lg font-mono text-[11px] font-semibold bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30"
                            >
                                MAX_LEVEL = 100;
                            </button>
                        </div>
                    </div>

                    {/* Analogy / Error Banner */}
                    {constError ? (
                        <div className="p-3 rounded-xl bg-[#FFF1F2] dark:bg-rose-400/15 border border-[#FECDD3] dark:border-rose-400/30 text-xs text-[#BE123C] dark:text-rose-300 flex items-center gap-2 font-mono">
                            <ShieldAlert className="w-4 h-4 shrink-0" />
                            error: assignment of read-only variable &apos;MAX_LEVEL&apos;!
                        </div>
                    ) : (
                        <div className="p-3 rounded-xl bg-[#ECFDF5] dark:bg-[#2DD4BF]/10 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 text-xs text-[#047857] dark:text-[#5EEAD4] flex items-start gap-2">
                            <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                            <span className="font-medium leading-relaxed">{cur.analogy}</span>
                        </div>
                    )}

                    {/* Simulated Terminal Output */}
                    <div className="p-2.5 rounded-xl bg-[#0D181B] border border-[#1E2E33] font-mono text-xs text-[#2DD4BF]">
                        <span className="text-slate-400 mr-2">$ ./variables &rarr;</span>
                        {customCoins !== null ? `Coins: ${customCoins} | HP: 100` : cur.output}
                    </div>
                </div>
            </div>

            {/* Bottom Console Card: Variable & RAM Trace */}
            <div className="rounded-2xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-slate-300 p-4 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1E2E33] pb-1.5 mb-1.5">
                    <span className="font-bold text-[#0F172A] dark:text-[#2DD4BF]">
                        &gt;_ C++ Module 2.2 Variable &amp; RAM Trace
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
