import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    Copy,
    Layers,
    Play,
    RotateCcw,
    ShieldCheck,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'class Engine {',
    'public:',
    '    int hp;',
    '    Engine(int power) : hp(power) { cout << "1. Engine(" << hp << ")\\n"; }',
    '    virtual ~Engine() { cout << "4. ~Engine()\\n"; }          // virtual = safe child cleanup!',
    '};',
    '',
    'class SportsCar : public Engine {',
    'public:',
    '    int* turbo;',
    '    SportsCar(int power, int boost) : Engine(power) {        // Passes \'power\' up to Base!',
    '        turbo = new int(boost);',
    '        cout << "2. SportsCar(" << *turbo << ")\\n";',
    '    }',
    '    ~SportsCar() {',
    '        delete turbo;',
    '        cout << "3. ~SportsCar()\\n";',
    '    }',
    '};',
    '',
    'int main() {',
    '    SportsCar car(500, 20);                                  // 1->2 on birth, 3->4 on \'}\'!',
    '    return 0;',
    '}',
];

const STEPS = [
    {
        id: 1,
        label: '1. Engine(500)',
        line: 7,
        desc: 'Base constructor runs FIRST via : Engine(power) initializer list.',
    },
    {
        id: 2,
        label: '2. SportsCar(20)',
        line: 16,
        desc: 'Derived constructor runs SECOND and allocates turbo = new int(20) @ 0x8000.',
    },
    {
        id: 3,
        label: '3. ~SportsCar()',
        line: 19,
        desc: 'Derived destructor runs THIRD (first on teardown) and frees turbo @ 0x8000.',
    },
    {
        id: 4,
        label: '4. ~Engine()',
        line: 8,
        desc: 'Base destructor runs FOURTH (last on teardown) to finish cleanup.',
    },
];

const CppDerivedConstructorDestructorVisualizer = () => {
    const [step, setStep] = useState(2); // 1..4
    const [trapMode, setTrapMode] = useState(null); // null | 'missingBaseInit' | 'nonVirtualDtor'
    const [copied, setCopied] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        '1. Engine(500) constructed FIRST via : Engine(power).',
        '2. SportsCar(20) constructed SECOND -> turbo allocated @ 0x8000. Click Step ▶ for teardown!',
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

    const activeLine = trapMode ? null : STEPS[step - 1]?.line || 25;
    const errorLine = trapMode === 'missingBaseInit' ? 14 : trapMode === 'nonVirtualDtor' ? 8 : null;

    const handleStep = () => {
        setTrapMode(null);
        const next = step >= 4 ? 1 : step + 1;
        setStep(next);
        appendTrace(STEPS[next - 1].desc);
    };

    const handleTrap = (mode) => {
        if (trapMode === mode) {
            setTrapMode(null);
            appendTrace('Cleared trap and restored valid : Engine(power) + virtual ~Engine().');
            return;
        }
        setTrapMode(mode);
        if (mode === 'missingBaseInit') {
            appendTrace("COMPILER ERROR: no matching function for call to 'Engine::Engine()' — Derived must forward : Engine(power)!");
        } else {
            appendTrace('MEMORY LEAK TRAP: Without virtual ~Engine(), delete basePtr skips ~SportsCar() and leaks turbo @ 0x8000!');
        }
    };

    const handleReset = () => {
        setStep(2);
        setTrapMode(null);
        setTraceLogs([
            '1. Engine(500) constructed FIRST via : Engine(power).',
            '2. SportsCar(20) constructed SECOND -> turbo allocated @ 0x8000. Click Step ▶ for teardown!',
        ]);
    };

    const engineAlive = step >= 1 && step < 4;
    const carAlive = step === 2;
    const carFreed = step >= 3 && trapMode !== 'nonVirtualDtor';
    const carLeaked = step >= 3 && trapMode === 'nonVirtualDtor';

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Strip Only */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 9.3
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Layers className="w-3.5 h-3.5" />
                        Constructor &amp; Destructor in Derived Class (Top-Down Build, Bottom-Up Destroy)
                    </span>
                </div>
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
                                &gt;_ derived_ctor_dtor.cpp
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
                        <span>Constructors: Base -&gt; Derived</span>
                        <span className="text-[#2DD4BF]">Destructors: ~Derived -&gt; ~Base</span>
                    </div>
                </div>

                {/* Right Column: Interactive Build & Teardown Lab */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {/* Controls Bar */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <button
                                type="button"
                                onClick={handleStep}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                            >
                                <Play className="w-3.5 h-3.5" />
                                Step ▶ ({step}/4: {STEPS[step - 1].label})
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
                                onClick={() => handleTrap('missingBaseInit')}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                    trapMode === 'missingBaseInit'
                                        ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300 border border-rose-400/40'
                                        : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30'
                                }`}
                            >
                                <AlertTriangle className="w-3 h-3" />
                                Trap: Omit : Engine(power)
                            </button>
                            <button
                                type="button"
                                onClick={() => handleTrap('nonVirtualDtor')}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                    trapMode === 'nonVirtualDtor'
                                        ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300 border border-rose-400/40'
                                        : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30'
                                }`}
                            >
                                <AlertTriangle className="w-3 h-3" />
                                Trap: Non-virtual ~Engine()
                            </button>
                        </div>
                    </div>

                    {trapMode && (
                        <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300">
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>
                                {trapMode === 'missingBaseInit'
                                    ? "error: no matching function for call to 'Engine::Engine()' — Engine has no 0-arg constructor, so SportsCar MUST pass power via : Engine(power)."
                                    : 'Polymorphic Leak: Engine* p = new SportsCar(500, 20); delete p; skips ~SportsCar() when ~Engine() is not virtual, leaking turbo @ 0x8000!'}
                            </span>
                        </div>
                    )}

                    {/* Initializer List Forwarding Banner */}
                    <div className="rounded-xl border border-amber-200 bg-amber-50/70 dark:border-amber-400/30 dark:bg-amber-400/15 px-3 py-2 flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-amber-900 dark:text-amber-300">
                        <span className="font-bold">Argument Forwarding:</span>
                        <span className="inline-flex items-center gap-1">
                            SportsCar(500, 20) <ArrowRight className="w-3 h-3" /> : Engine(500) <ArrowRight className="w-3 h-3" /> Engine::hp = 500
                        </span>
                    </div>

                    {/* Base & Derived Object Memory Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                        {/* Base: Engine */}
                        <div
                            className={`rounded-xl border p-3 space-y-2 ${
                                engineAlive
                                    ? 'border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/30 dark:bg-[#111E22]'
                                    : 'border-amber-200 bg-amber-50/60 dark:border-amber-400/30 dark:bg-amber-400/10'
                            }`}
                        >
                            <div className="flex items-center justify-between">
                                <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                    Base Sub-Object: Engine
                                </span>
                                <span className="text-[10px]">
                                    {engineAlive ? 'Alive (Built 1st)' : 'Destroyed Last (#4)'}
                                </span>
                            </div>
                            <div className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33] flex items-center justify-between">
                                <span>hp</span>
                                <span className="font-bold">{engineAlive ? '500' : '(destroyed)'}</span>
                            </div>
                        </div>

                        {/* Derived: SportsCar */}
                        <div
                            className={`rounded-xl border p-3 space-y-2 ${
                                carLeaked
                                    ? 'border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15'
                                    : carAlive
                                      ? 'border-[#047857] bg-[#ECFDF5] dark:border-[#2DD4BF] dark:bg-[#111E22]'
                                      : carFreed
                                        ? 'border-amber-200 bg-amber-50/60 dark:border-amber-400/30 dark:bg-amber-400/10'
                                        : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                            }`}
                        >
                            <div className="flex items-center justify-between">
                                <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                    Derived Part: SportsCar
                                </span>
                                <span className="text-[10px]">
                                    {carAlive
                                        ? 'Alive (Built 2nd)'
                                        : carLeaked
                                          ? 'LEAKED!'
                                          : carFreed
                                            ? 'Destroyed First (#3)'
                                            : 'Waiting'}
                                </span>
                            </div>
                            <div className="px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33] flex items-center justify-between">
                                <span>*turbo</span>
                                <span className="font-bold">
                                    {carAlive
                                        ? '20 @ 0x8000'
                                        : carLeaked
                                          ? '0x8000 LEAKED!'
                                          : carFreed
                                            ? 'Freed (delete turbo)'
                                            : '—'}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* 4-Step Order Strip */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-2.5 grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-[11px]">
                        {STEPS.map((s) => (
                            <div
                                key={s.id}
                                className={`rounded-lg border px-2 py-1.5 text-center font-semibold ${
                                    step === s.id
                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF]'
                                        : 'border-[#E2E8F0] bg-slate-50 text-[#475569] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#94A3B8]'
                                }`}
                            >
                                {s.label}
                            </div>
                        ))}
                    </div>

                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] px-3 py-2 flex items-center gap-2 text-xs text-[#475569] dark:text-[#94A3B8]">
                        <ShieldCheck className="w-4 h-4 shrink-0 text-[#047857] dark:text-[#2DD4BF]" />
                        <span>
                            Always mark base destructors <code className="font-mono font-semibold text-[#0F172A] dark:text-[#F8FAFC]">virtual ~Base()</code> whenever a class is meant to be inherited!
                        </span>
                    </div>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="px-3 pb-3">
                <div className="rounded-xl border border-slate-200 dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-200 dark:border-[#1E2E33]">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                            <Terminal className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                            &gt;_ C++ Module 9.3 Inheritance Build &amp; Teardown Trace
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

export default CppDerivedConstructorDestructorVisualizer;
