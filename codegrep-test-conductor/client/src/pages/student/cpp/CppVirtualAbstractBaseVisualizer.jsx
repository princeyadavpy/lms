import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    Copy,
    Diamond,
    FileCode2,
    Play,
    ShieldCheck,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    virtualBase: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'class Person { public: int id; Person(int x = 0) : id(x) {} };',
        'class Student : virtual public Person {};          // \'virtual\' = share ONE Person!',
        'class Worker  : virtual public Person {};',
        'class Intern  : public Student, public Worker {',
        'public:',
        '    Intern(int x) : Person(x) {}                   // Most-derived class initializes Person!',
        '};',
        '',
        'int main() {',
        '    Intern in(101);',
        '    cout << in.id << endl;                         // Clean! Only 1 shared \'id\' = 101',
        '    return 0;',
        '}',
    ],
    abstractBase: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'class Shape {                                      // Abstract Base Class (has \'= 0\'!)',
        'public:',
        '    virtual double area() const = 0;               // Pure virtual function (no body!)',
        '    virtual ~Shape() = default;',
        '};',
        '',
        'class Circle : public Shape {',
        '    double r;',
        'public:',
        '    Circle(double radius) : r(radius) {}',
        '    double area() const override { return 3.14 * r * r; } // Fulfills contract!',
        '};',
        '',
        'int main() {',
        '    // Shape s;                                    // ERROR: cannot instantiate abstract class!',
        '    Shape* ptr = new Circle(5.0);                  // OK! Base pointer -> Concrete child',
        '    cout << ptr->area() << endl;                   // Output: 78.5',
        '    delete ptr;',
        '    return 0;',
        '}',
    ],
};

const CTOR_SEQUENCE = [
    '1. Person(101) runs FIRST (virtual base initialized by most-derived Intern)',
    '2. Student() runs SECOND',
    '3. Worker() runs THIRD',
    '4. Intern(101) runs FOURTH (final body)',
];

const COMPARE_ROWS = [
    {
        dimension: 'Keyword / Syntax',
        virtualBase: 'class B : virtual public A',
        abstractBase: 'virtual void fn() = 0;',
    },
    {
        dimension: 'Problem It Solves',
        virtualBase: 'Eliminates duplicate grandparent copies in Diamond',
        abstractBase: 'Enforces a mandatory interface contract on children',
    },
    {
        dimension: 'Create Obj x; Directly?',
        virtualBase: 'Yes',
        abstractBase: 'No — Compiler Error',
    },
    {
        dimension: 'Pointer Base* p?',
        virtualBase: 'Yes',
        abstractBase: 'Yes (points to concrete child)',
    },
    {
        dimension: 'Key Rule',
        virtualBase: 'Most-derived class calls virtual base ctor',
        abstractBase: 'Child must override all = 0 methods to be concrete',
    },
];

const CppVirtualAbstractBaseVisualizer = () => {
    const [activeTab, setActiveTab] = useState('virtualBase');
    const [copied, setCopied] = useState(false);
    const [activeLine, setActiveLine] = useState(5);
    const [errorLine, setErrorLine] = useState(null);

    // Tab 1 state: Virtual Base
    const [useVirtual, setUseVirtual] = useState(true);
    const [ctorStep, setCtorStep] = useState(0);

    // Tab 2 state: Abstract Base
    const [abstractMode, setAbstractMode] = useState('valid'); // 'valid' | 'trapShape' | 'trapSquare'
    const [radius, setRadius] = useState(5);

    // Console trace
    const [traceLogs, setTraceLogs] = useState([
        'virtual public Person enabled: Student and Worker share ONE Person(101) sub-object.',
        'Intern in(101); -> in.id = 101 cleanly (no ambiguity).',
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

    const handleSwitchTab = (tab) => {
        setActiveTab(tab);
        setErrorLine(null);
        if (tab === 'virtualBase') {
            setActiveLine(useVirtual ? 5 : null);
            setErrorLine(useVirtual ? null : 14);
            appendTrace('Switched to Tab 1: Virtual Base Class (Diamond Fix).');
        } else {
            setActiveLine(abstractMode === 'valid' ? 19 : null);
            setErrorLine(abstractMode === 'valid' ? null : 18);
            appendTrace('Switched to Tab 2: Abstract Base Class (= 0 Blueprint).');
        }
    };

    // Tab 1 Handlers
    const handleToggleVirtual = (virt) => {
        setUseVirtual(virt);
        setCtorStep(0);
        if (virt) {
            setErrorLine(null);
            setActiveLine(5);
            appendTrace('With virtual public Person: Student & Worker share ONE Person(101) block.');
        } else {
            setActiveLine(null);
            setErrorLine(14);
            appendTrace("COMPILER ERROR on 'in.id': request for member 'id' is ambiguous (2 Person copies exist!).");
        }
    };

    const handleStepCtorOrder = () => {
        if (!useVirtual) {
            setUseVirtual(true);
            setErrorLine(null);
        }
        const next = ctorStep >= CTOR_SEQUENCE.length ? 1 : ctorStep + 1;
        setCtorStep(next);
        setActiveLine(next === 1 ? 9 : 13);
        appendTrace(CTOR_SEQUENCE[next - 1]);
    };

    // Tab 2 Handlers
    const handleTrapShape = () => {
        setAbstractMode('trapShape');
        setActiveLine(null);
        setErrorLine(18);
        appendTrace("COMPILER ERROR: cannot declare variable 's' to be of abstract type 'Shape' (= 0 has no body!).");
    };

    const handleTrapSquare = () => {
        setAbstractMode('trapSquare');
        setActiveLine(null);
        setErrorLine(6);
        appendTrace("COMPILER ERROR: 'Square' is ALSO abstract because it forgot to override virtual double area() const = 0!");
    };

    const handleValidCircle = (nextRadius = radius) => {
        setAbstractMode('valid');
        setErrorLine(null);
        setActiveLine(19);
        const area = (3.14 * nextRadius * nextRadius).toFixed(2);
        appendTrace(`Shape* ptr = new Circle(${nextRadius}); -> ptr->area() dispatched to Circle::area() = ${area}.`);
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 9.2
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('virtualBase')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'virtualBase'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Diamond className="w-3.5 h-3.5" />
                            1. Virtual Base Class (Diamond Fix)
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('abstractBase')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'abstractBase'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <FileCode2 className="w-3.5 h-3.5" />
                            2. Abstract Base Class (= 0 Blueprint)
                        </button>
                    </div>
                </div>
            </div>

            {/* Main 2-Column Interactive Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS Reference Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ virtual_abstract_base.cpp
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

                    <div className="py-2.5 text-[11.5px] leading-relaxed font-mono overflow-x-auto flex-1">
                        {codeLines.map((line, index) => {
                            const lineNum = index + 1;
                            const isError = errorLine === lineNum;
                            const isActive = !isError && activeLine === lineNum;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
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
                        <span>Virtual Base: Shared 1 Copy</span>
                        <span className="text-[#2DD4BF]">Abstract Base: Has &gt;= 1 (= 0) Method</span>
                    </div>
                </div>

                {/* Right Column: Interactive Playground */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'virtualBase' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="inline-flex rounded-lg p-0.5 bg-slate-100 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33] text-xs font-semibold">
                                    <button
                                        type="button"
                                        onClick={() => handleToggleVirtual(false)}
                                        className={`px-2.5 py-1 rounded-md transition-colors ${
                                            !useVirtual
                                                ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300'
                                                : 'text-slate-600 dark:text-slate-300'
                                        }`}
                                    >
                                        Without virtual (2 Copies)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleToggleVirtual(true)}
                                        className={`px-2.5 py-1 rounded-md transition-colors ${
                                            useVirtual
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'text-slate-600 dark:text-slate-300'
                                        }`}
                                    >
                                        With virtual public Person
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleStepCtorOrder}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                >
                                    <Play className="w-3.5 h-3.5" />
                                    Step Constructor Order ({ctorStep}/{CTOR_SEQUENCE.length})
                                </button>
                            </div>

                            {/* RAM Memory Layout of Intern */}
                            <div className="space-y-2 font-mono text-xs text-center">
                                {useVirtual ? (
                                    <div className="rounded-xl border border-[#047857] bg-[#ECFDF5] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/15 p-2.5 font-bold text-[#047857] dark:text-[#2DD4BF]">
                                        ONE Shared Person(101) Sub-Object (id = 101)
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 gap-2">
                                        <div className="rounded-xl border border-rose-300 bg-rose-50 dark:border-rose-400/40 dark:bg-rose-400/15 p-2.5 font-bold text-rose-700 dark:text-rose-300">
                                            Student::Person::id = 0
                                        </div>
                                        <div className="rounded-xl border border-rose-300 bg-rose-50 dark:border-rose-400/40 dark:bg-rose-400/15 p-2.5 font-bold text-rose-700 dark:text-rose-300">
                                            Worker::Person::id = 0
                                        </div>
                                    </div>
                                )}

                                <div className="grid grid-cols-2 gap-2">
                                    <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2">
                                        Student part
                                    </div>
                                    <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2">
                                        Worker part
                                    </div>
                                </div>

                                <div
                                    className={`rounded-lg border p-2 font-bold ${
                                        useVirtual
                                            ? 'border-[#A7F3D0] bg-[#ECFDF5]/60 text-[#047857] dark:border-[#2DD4BF]/30 dark:bg-[#0B1416] dark:text-[#2DD4BF]'
                                            : 'border-rose-300 bg-rose-50/80 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300'
                                    }`}
                                >
                                    {useVirtual
                                        ? 'Intern in(101) → in.id == 101 (Clean!)'
                                        : "Compiler Error: request for member 'id' is ambiguous"}
                                </div>
                            </div>

                            {ctorStep > 0 && (
                                <div className="rounded-lg border border-amber-200 bg-amber-50/70 dark:border-amber-400/30 dark:bg-amber-400/15 px-3 py-2 font-mono text-xs text-amber-900 dark:text-amber-300">
                                    {CTOR_SEQUENCE[ctorStep - 1]}
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* 3 Playable Buttons + Radius Control */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleTrapShape}
                                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                            abstractMode === 'trapShape'
                                                ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300'
                                                : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 border border-rose-200 dark:border-rose-400/30'
                                        }`}
                                    >
                                        <AlertTriangle className="w-3 h-3" />
                                        Trap 1: Shape s;
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleTrapSquare}
                                        className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                            abstractMode === 'trapSquare'
                                                ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300'
                                                : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 border border-rose-200 dark:border-rose-400/30'
                                        }`}
                                    >
                                        <AlertTriangle className="w-3 h-3" />
                                        Trap 2: Child Forgets area()
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleValidCircle(radius)}
                                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                    >
                                        Valid: Shape* ptr = new Circle({radius})
                                    </button>
                                </div>
                            </div>

                            {/* Radius Stepper */}
                            <div className="flex items-center justify-between px-3 py-2 rounded-lg bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33] font-mono text-xs">
                                <span className="text-[#475569] dark:text-[#94A3B8]">Circle radius (r = 2..10):</span>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = Math.max(2, radius - 1);
                                            setRadius(next);
                                            handleValidCircle(next);
                                        }}
                                        className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                    >
                                        -
                                    </button>
                                    <span className="w-5 text-center font-bold">{radius}</span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = Math.min(10, radius + 1);
                                            setRadius(next);
                                            handleValidCircle(next);
                                        }}
                                        className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            {abstractMode === 'trapShape' && (
                                <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2.5 flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300">
                                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                                    <span>
                                        <strong>error: cannot declare variable &apos;s&apos; to be of abstract type &apos;Shape&apos;</strong> — Because <code className="font-mono">area() = 0</code> has no implementation, <code className="font-mono">Shape</code> is an incomplete blueprint!
                                    </span>
                                </div>
                            )}

                            {abstractMode === 'trapSquare' && (
                                <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2.5 flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300">
                                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                                    <span>
                                        <strong>error: &apos;Square&apos; is ALSO abstract</strong> because it inherited <code className="font-mono">area() = 0</code> and forgot to override it!
                                    </span>
                                </div>
                            )}

                            {abstractMode === 'valid' && (
                                <div className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/30 dark:bg-[#0B1416] p-3 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                                    <div className="flex items-center gap-1.5 text-[#047857] dark:text-[#2DD4BF] font-bold">
                                        <ShieldCheck className="w-4 h-4" />
                                        <span>Shape* ptr</span>
                                        <ArrowRight className="w-3.5 h-3.5" />
                                        <span>Circle({radius}) on Heap</span>
                                    </div>
                                    <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#111E22] border border-[#A7F3D0] dark:border-[#2DD4BF]/30 font-bold">
                                        ptr-&gt;area() = {(3.14 * radius * radius).toFixed(2)}
                                    </span>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Compact Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Feature</span>
                            <span className="col-span-4">Virtual Base Class</span>
                            <span className="col-span-4">Abstract Base Class</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {COMPARE_ROWS.map((row) => (
                                <div key={row.dimension} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.dimension}
                                    </span>
                                    <span className="col-span-4 font-mono text-[10.5px] text-[#047857] dark:text-[#2DD4BF]">
                                        {row.virtualBase}
                                    </span>
                                    <span className="col-span-4 font-mono text-[10.5px] text-amber-800 dark:text-amber-300">
                                        {row.abstractBase}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="px-3 pb-3">
                <div className="rounded-xl border border-slate-200 dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-200 dark:border-[#1E2E33]">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                            <Terminal className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                            &gt;_ C++ Module 9.2 Memory Layout &amp; Pure Virtual Contract Trace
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

export default CppVirtualAbstractBaseVisualizer;
