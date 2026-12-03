import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    Copy,
    Cpu,
    Radio,
    Terminal,
} from 'lucide-react';

const getCodeLines = (isVirtual) => [
    '#include <iostream>',
    'using namespace std;',
    '',
    'class Animal {',
    'public:',
    `    ${isVirtual ? 'virtual ' : ''}void speak() const { cout << "Generic Animal\\n"; }`,
    '    virtual ~Animal() = default;',
    '};',
    '',
    'class Dog : public Animal {',
    'public:',
    '    void speak() const override { cout << "Woof! (Dog)\\n"; }',
    '};',
    '',
    'class Cat : public Animal {',
    'public:',
    '    void speak() const override { cout << "Meow! (Cat)\\n"; }',
    '};',
    '',
    'int main() {',
    '    Animal* ptr = new Dog();       // Base pointer holding Derived object!',
    '    ptr->speak();                  // virtual ON -> "Woof!" | virtual OFF -> "Generic Animal"!',
    '    delete ptr;',
    '    return 0;',
    '}',
];

const TARGETS = [
    { id: 'Dog', output: 'Woof! (Dog)', vtable: 'Dog_vtable[0] -> Dog::speak()', line: 12 },
    { id: 'Cat', output: 'Meow! (Cat)', vtable: 'Cat_vtable[0] -> Cat::speak()', line: 17 },
    { id: 'Animal', output: 'Generic Animal', vtable: 'Animal_vtable[0] -> Animal::speak()', line: 6 },
];

const CppVirtualFunctionsVisualizer = () => {
    const [isVirtual, setIsVirtual] = useState(true);
    const [targetId, setTargetId] = useState('Dog');
    const [trapMode, setTrapMode] = useState(null); // null | 'overrideTypo' | 'virtualCtor'
    const [copied, setCopied] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Animal* ptr = new Dog(); -> Base pointer holds Dog object @ 0x9000.',
        'virtual ON: ptr->speak() followed Dog::vptr -> Dog_vtable[0] -> "Woof! (Dog)".',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const codeLines = getCodeLines(isVirtual);
    const activeTarget = TARGETS.find((t) => t.id === targetId) || TARGETS[0];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const activeLine = trapMode ? null : isVirtual ? activeTarget.line : 6;
    const errorLine = trapMode === 'overrideTypo' ? 12 : trapMode === 'virtualCtor' ? 6 : null;

    const handleToggleVirtual = (nextVirtual) => {
        setTrapMode(null);
        setIsVirtual(nextVirtual);
        if (nextVirtual) {
            appendTrace(`virtual ON: ptr->speak() uses ${activeTarget.vtable} -> "${activeTarget.output}".`);
        } else {
            appendTrace(`virtual OFF (Static Binding): ptr is Animal*, so it ignores ${targetId} and prints "Generic Animal"!`);
        }
    };

    const handleCallSpeak = (id = targetId) => {
        setTrapMode(null);
        setTargetId(id);
        const t = TARGETS.find((item) => item.id === id) || TARGETS[0];
        if (isVirtual) {
            appendTrace(`Dynamic Dispatch (${t.id}): ${t.vtable} -> "${t.output}".`);
        } else {
            appendTrace(`Static Binding (${t.id}): No vtable! Pointer type Animal* won -> "Generic Animal".`);
        }
    };

    const handleTrap = (mode) => {
        if (trapMode === mode) {
            setTrapMode(null);
            appendTrace('Cleared compiler trap.');
            return;
        }
        setTrapMode(mode);
        if (mode === 'overrideTypo') {
            appendTrace("COMPILER ERROR: 'void Dog::speak(int) const' marked 'override', but does not override any base virtual function!");
        } else {
            appendTrace("COMPILER ERROR: constructors cannot be declared 'virtual' (vptr isn't built yet!).");
        }
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Strip Only */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 9.4
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Radio className="w-3.5 h-3.5" />
                        Virtual Functions (Runtime Polymorphism &amp; vtable)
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
                                &gt;_ virtual_functions.cpp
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
                        {codeLines.map((line, idx) => {
                            const lineNum = idx + 1;
                            const isError = errorLine === lineNum;
                            const isAmber = !isError && !isVirtual && activeLine === lineNum;
                            const isActive = !isError && !isAmber && activeLine === lineNum;
                            return (
                                <div
                                    key={lineNum}
                                    style={
                                        isError
                                            ? {
                                                  backgroundColor: 'rgba(244, 63, 94, 0.18)',
                                                  borderLeft: '3px solid #F43F5E',
                                              }
                                            : isAmber
                                              ? {
                                                    backgroundColor: 'rgba(251, 191, 36, 0.16)',
                                                    borderLeft: '3px solid #FBBF24',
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
                        <span>No virtual: Pointer Type Wins</span>
                        <span className="text-[#2DD4BF]">With virtual: Real Object Wins</span>
                    </div>
                </div>

                {/* Right Column: Static vs Dynamic Dispatch Lab */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {/* virtual ON/OFF Switch + Object Selector */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                            <div className="inline-flex rounded-lg p-0.5 bg-slate-100 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33] text-xs font-semibold">
                                <button
                                    type="button"
                                    onClick={() => handleToggleVirtual(true)}
                                    className={`px-2.5 py-1 rounded-md transition-colors ${
                                        isVirtual
                                            ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                            : 'text-slate-600 dark:text-slate-300'
                                    }`}
                                >
                                    virtual ON (Dynamic Dispatch)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleToggleVirtual(false)}
                                    className={`px-2.5 py-1 rounded-md transition-colors ${
                                        !isVirtual
                                            ? 'bg-amber-500 text-white dark:bg-amber-400/25 dark:text-amber-300'
                                            : 'text-slate-600 dark:text-slate-300'
                                    }`}
                                >
                                    virtual OFF (Static Binding)
                                </button>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
                                {TARGETS.map((t) => (
                                    <button
                                        key={t.id}
                                        type="button"
                                        onClick={() => handleCallSpeak(t.id)}
                                        className={`px-2.5 py-1 rounded-lg font-semibold transition-colors ${
                                            targetId === t.id
                                                ? 'bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] dark:border-[#2DD4BF]/30'
                                                : 'bg-slate-50 text-slate-600 border border-[#E2E8F0] dark:bg-[#0B1416] dark:text-slate-300 dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        new {t.id}()
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* vptr -> vtable Dispatch Pipeline */}
                        <div
                            className={`rounded-xl border p-3 space-y-2 font-mono text-xs ${
                                isVirtual
                                    ? 'border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/30 dark:bg-[#0B1416]'
                                    : 'border-amber-200 bg-amber-50/70 dark:border-amber-400/30 dark:bg-amber-400/15'
                            }`}
                        >
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="inline-flex items-center gap-1.5 font-bold">
                                    <Cpu className="w-4 h-4" />
                                    {isVirtual ? 'Runtime vptr -> vtable Lookup' : 'Compile-Time Static Binding'}
                                </span>
                                <span className="text-[11px] font-semibold">
                                    {isVirtual ? 'Real Object Wins' : 'Pointer Type (Animal*) Wins'}
                                </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] px-2.5 py-2 rounded-lg bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                <span>Animal* ptr</span>
                                <ArrowRight className="w-3 h-3" />
                                <span>Heap {targetId}</span>
                                <ArrowRight className="w-3 h-3" />
                                <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                    {isVirtual ? activeTarget.vtable : 'Animal::speak() (no vtable!)'}
                                </span>
                            </div>

                            <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                <span className="text-[#475569] dark:text-[#94A3B8]">ptr-&gt;speak() output:</span>
                                <span className="font-bold text-sm">
                                    &quot;{isVirtual ? activeTarget.output : 'Generic Animal'}&quot;
                                </span>
                            </div>
                        </div>

                        {/* Compiler Trap Buttons */}
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={() => handleTrap('overrideTypo')}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                    trapMode === 'overrideTypo'
                                        ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300 border border-rose-400/40'
                                        : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30'
                                }`}
                            >
                                <AlertTriangle className="w-3 h-3" />
                                Trap: override Typo (speak(int))
                            </button>
                            <button
                                type="button"
                                onClick={() => handleTrap('virtualCtor')}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                    trapMode === 'virtualCtor'
                                        ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300 border border-rose-400/40'
                                        : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30'
                                }`}
                            >
                                <AlertTriangle className="w-3 h-3" />
                                Trap: virtual Animal()
                            </button>
                        </div>

                        {trapMode && (
                            <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300">
                                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                                <span>
                                    {trapMode === 'overrideTypo'
                                        ? "error: 'void Dog::speak(int) const' marked 'override', but does not override — C++11 override catches signature typos at compile time!"
                                        : "error: constructors cannot be declared 'virtual' — vptr is set up during construction, so virtual constructors are illegal (unlike virtual destructors!)."}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="px-3 pb-3">
                <div className="rounded-xl border border-slate-200 dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-200 dark:border-[#1E2E33]">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                            <Terminal className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                            &gt;_ C++ Module 9.4 Static vs. Dynamic Dispatch (vptr -&gt; vtable) Trace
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

export default CppVirtualFunctionsVisualizer;
