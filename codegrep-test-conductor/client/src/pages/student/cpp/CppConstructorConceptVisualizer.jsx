import React, { useState } from 'react';
import {
    AlertTriangle,
    Bot,
    Check,
    Copy,
    Cpu,
    Plus,
    RotateCcw,
    ShieldAlert,
    Sparkles,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    '#include <string>',
    'using namespace std;',
    '',
    'class Robot {',
    'public:',
    '    string model;',
    '    int battery;',
    '',
    '    Robot() {                            // Same name as class, NO return type!',
    '        model = "Scout-X1";              // Runs automatically when object is born!',
    '        battery = 100;',
    '        cout << "Robot Ready!" << endl;',
    '    }',
    '};',
    '',
    'int main() {',
    '    Robot r1;                            // 1. Allocates RAM -> 2. Auto-calls Robot()!',
    '    Robot r2;                            // Fires Robot() a 2nd time for r2!',
    '    return 0;',
    '}',
];

const CppConstructorConceptVisualizer = () => {
    const [robots, setRobots] = useState([
        { name: 'r1', address: '0x3000', model: 'Scout-X1', battery: '100%', garbage: false },
    ]);
    const [activeLine, setActiveLine] = useState(18);
    const [errorLine, setErrorLine] = useState(null);
    const [trapMode, setTrapMode] = useState(null); // null | 'voidReturn' | 'privateCtor'
    const [copied, setCopied] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Robot r1; -> 1) Allocated RAM @ 0x3000, 2) Auto-called Robot() -> model="Scout-X1", battery=100%.',
        'Console output: "Robot Ready!"',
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

    const handleSpawnR2 = () => {
        setTrapMode(null);
        setErrorLine(null);
        setActiveLine(19);
        if (robots.some((r) => r.name === 'r2')) {
            appendTrace('r2 already exists @ 0x3008. Click Reset to replay object birth.');
            return;
        }
        setRobots((prev) => [
            ...prev,
            { name: 'r2', address: '0x3008', model: 'Scout-X1', battery: '100%', garbage: false },
        ]);
        appendTrace('Robot r2; -> 1) Allocated RAM @ 0x3008, 2) Auto-called Robot() -> "Robot Ready!"');
    };

    const handleWithoutConstructor = () => {
        setTrapMode(null);
        setErrorLine(null);
        setActiveLine(7);
        setRobots([
            {
                name: 'r1 (no ctor)',
                address: '0x3000',
                model: '"" (empty)',
                battery: '-858993460 (garbage!)',
                garbage: true,
            },
        ]);
        appendTrace('Without Robot(): RAM is allocated, but int battery holds unpredictable garbage (-858993460)!');
    };

    const handleTriggerTrap = (mode) => {
        if (trapMode === mode) {
            setTrapMode(null);
            setErrorLine(null);
            setActiveLine(10);
            appendTrace('Restored valid public Robot() constructor with no return type.');
            return;
        }
        setTrapMode(mode);
        setActiveLine(null);
        setErrorLine(10);
        if (mode === 'voidReturn') {
            appendTrace("COMPILER ERROR on 'void Robot()': return type specification for constructor invalid.");
        } else {
            appendTrace("COMPILER ERROR on 'Robot r1;': 'Robot::Robot()' is private within this context.");
        }
    };

    const handleReset = () => {
        setRobots([
            { name: 'r1', address: '0x3000', model: 'Scout-X1', battery: '100%', garbage: false },
        ]);
        setActiveLine(18);
        setErrorLine(null);
        setTrapMode(null);
        appendTrace('Reset: Robot r1 @ 0x3000 initialized via Robot() constructor.');
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Strip Only */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 7.1
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Bot className="w-3.5 h-3.5" />
                        Concept of Constructor (Auto-Setup on Birth)
                    </span>
                </div>
                <span className="font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                    Live Robots: {robots.length}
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
                                &gt;_ constructor_concept.cpp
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
                        <span>Name Rule: Must Match Class</span>
                        <span className="text-[#2DD4BF]">Return Type: NONE (Not even void!)</span>
                    </div>
                </div>

                {/* Right Column: Interactive Object Birth & Rule Checker */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {/* Controls Bar */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <button
                                type="button"
                                onClick={handleSpawnR2}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                            >
                                <Plus className="w-3.5 h-3.5" />
                                Instantiate Robot r2
                            </button>
                            <button
                                type="button"
                                onClick={handleWithoutConstructor}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-amber-100 text-amber-900 hover:bg-amber-200 dark:bg-amber-400/15 dark:text-amber-300 dark:hover:bg-amber-400/25 border border-amber-200 dark:border-amber-400/30 transition-colors"
                            >
                                <Cpu className="w-3.5 h-3.5" />
                                No Constructor (Garbage RAM)
                            </button>
                            <button
                                type="button"
                                onClick={handleReset}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] dark:border-[#1E2E33] hover:bg-slate-100 dark:hover:bg-[#18282D] transition-colors"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Reset
                            </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => handleTriggerTrap('voidReturn')}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                    trapMode === 'voidReturn'
                                        ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300 border border-rose-400/40'
                                        : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30'
                                }`}
                            >
                                <AlertTriangle className="w-3 h-3" />
                                Trap: void Robot()
                            </button>
                            <button
                                type="button"
                                onClick={() => handleTriggerTrap('privateCtor')}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                    trapMode === 'privateCtor'
                                        ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300 border border-rose-400/40'
                                        : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30'
                                }`}
                            >
                                <ShieldAlert className="w-3 h-3" />
                                Trap: private: Robot()
                            </button>
                        </div>
                    </div>

                    {/* Compiler Trap Alert */}
                    {trapMode && (
                        <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300">
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                            <div>
                                <div className="font-mono font-bold">
                                    {trapMode === 'voidReturn'
                                        ? 'error: return type specification for constructor invalid'
                                        : "error: 'Robot::Robot()' is private within this context"}
                                </div>
                                <div className="text-[11px] mt-0.5">
                                    {trapMode === 'voidReturn'
                                        ? 'Constructors NEVER have a return type—not even void!'
                                        : 'Constructors must be public so main() can instantiate objects.'}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 2-Step Birth Cards */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                        <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                            <span className="font-mono text-xs font-bold">
                                Object Birth Pipeline: 1. Allocate RAM → 2. Auto-Fire Robot()
                            </span>
                            <span className="inline-flex items-center gap-1 font-mono text-[10.5px] text-[#047857] dark:text-[#2DD4BF]">
                                <Sparkles className="w-3 h-3" />
                                Zero manual call needed!
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                            {robots.map((r) => (
                                <div
                                    key={r.name}
                                    className={`rounded-xl border p-3 flex flex-col gap-2 ${
                                        r.garbage
                                            ? 'border-amber-300 bg-amber-50/70 dark:border-amber-400/40 dark:bg-amber-400/15'
                                            : 'border-[#A7F3D0] bg-[#ECFDF5]/50 dark:border-[#2DD4BF]/30 dark:bg-[#0B1416]'
                                    }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span
                                            className={`font-mono text-xs font-bold ${
                                                r.garbage
                                                    ? 'text-amber-900 dark:text-amber-300'
                                                    : 'text-[#134E4A] dark:text-[#2DD4BF]'
                                            }`}
                                        >
                                            Robot {r.name}
                                        </span>
                                        <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                            {r.address}
                                        </span>
                                    </div>

                                    <div className="space-y-1.5 font-mono text-xs">
                                        <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[#FFFFFF] dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                            <span className="text-[#475569] dark:text-[#94A3B8]">model</span>
                                            <span className="font-bold">{r.model}</span>
                                        </div>
                                        <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[#FFFFFF] dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                            <span className="text-[#475569] dark:text-[#94A3B8]">battery</span>
                                            <span
                                                className={`font-bold ${
                                                    r.garbage
                                                        ? 'text-amber-800 dark:text-amber-300'
                                                        : 'text-[#047857] dark:text-[#2DD4BF]'
                                                }`}
                                            >
                                                {r.battery}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* 3 Golden Rules Strip */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] px-3 py-2 text-[11px] flex flex-wrap items-center justify-between gap-2 text-[#475569] dark:text-[#94A3B8]">
                        <span>1. Same name as class (<code className="font-mono font-semibold text-[#0F172A] dark:text-[#F8FAFC]">Robot()</code>)</span>
                        <span>2. No return type (not even <code className="font-mono font-semibold text-rose-600 dark:text-rose-300">void</code>)</span>
                        <span>3. Declared <code className="font-mono font-semibold text-[#047857] dark:text-[#2DD4BF]">public</code> &amp; auto-called on birth</span>
                    </div>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="px-3 pb-3">
                <div className="rounded-xl border border-slate-200 dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-200 dark:border-[#1E2E33]">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                            <Terminal className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                            &gt;_ C++ Module 7.1 Object Birth &amp; Constructor Auto-Fire Trace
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

export default CppConstructorConceptVisualizer;
