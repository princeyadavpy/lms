import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowDown,
    ArrowRight,
    Check,
    Copy,
    Diamond,
    GitBranch,
    GitMerge,
    Play,
    ShieldCheck,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    chains: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'class Device { public: void powerOn() { cout << "Power ON\\n"; } };',
        'class Phone : public Device { public: void call() { cout << "Calling...\\n"; } }; // Single',
        'class SmartPhone : public Phone { public: void browse() { cout << "5G Web\\n"; } }; // Multilevel',
        '',
        'int main() {',
        '    SmartPhone sp;',
        '    sp.powerOn(); sp.call(); sp.browse();      // Inherits ALL ancestor methods!',
        '    return 0;',
        '}',
    ],
    trees: [
        'class Camera { public: void snap() {} void info() { cout << "Cam\\n"; } };',
        'class GPS    { public: void map()  {} void info() { cout << "GPS\\n"; } };',
        '',
        '// Multiple Inheritance: 1 child inherits from 2 parents!',
        'class Drone : public Camera, public GPS {',
        'public:',
        '    void fly() { snap(); map(); }',
        '};',
        '',
        '// Hierarchical: Vehicle -> Car, Bike, Truck (1 parent, many children)',
    ],
    hybrid: [
        'class Base { public: int id = 1; };',
        'class Left  : virtual public Base {};          // \'virtual\' shares ONE Base copy!',
        'class Right : virtual public Base {};',
        'class Final : public Left, public Right {};    // Hybrid Diamond!',
        '',
        'int main() {',
        '    Final obj;',
        '    cout << obj.id << endl;                    // Clean! Only 1 shared \'id\' exists!',
        '    return 0;',
        '}',
    ],
};

const QUICK_REF_ROWS = [
    {
        type: 'Single (A -> B)',
        syntax: 'class B : public A',
        keyPoint: '1 child inherits directly from 1 parent.',
    },
    {
        type: 'Multilevel (A -> B -> C)',
        syntax: 'class C : public B',
        keyPoint: 'Grandchild inherits full ancestor chain; ctors run A->B->C.',
    },
    {
        type: 'Multiple (A + B -> C)',
        syntax: 'class C : public A, public B',
        keyPoint: '1 child combines 2+ parents; resolve clashes via A::fn().',
    },
    {
        type: 'Hierarchical (A -> B, C)',
        syntax: 'class B : A; class C : A;',
        keyPoint: 'Multiple sibling classes share common base logic.',
    },
    {
        type: 'Hybrid (Diamond + virtual)',
        syntax: 'class B : virtual public A',
        keyPoint: 'virtual base prevents duplicate A copies in D.',
    },
];

const CppInheritanceTypesVisualizer = () => {
    const [activeTab, setActiveTab] = useState('chains');
    const [copied, setCopied] = useState(false);
    const [activeLine, setActiveLine] = useState(6);
    const [errorLine, setErrorLine] = useState(null);

    // Tab 1 state: Single vs Multilevel + Ctor/Dtor stepper
    const [chainMode, setChainMode] = useState('multilevel'); // 'single' | 'multilevel'
    const [orderStep, setOrderStep] = useState(0); // 0..6

    // Tab 2 state: Multiple vs Hierarchical + Ambiguity trap
    const [treeMode, setTreeMode] = useState('multiple'); // 'multiple' | 'hierarchical'
    const [ambiguityState, setAmbiguityState] = useState('clean'); // 'clean' | 'ambiguous' | 'fixed'

    // Tab 3 state: Diamond Trap (without virtual vs with virtual)
    const [useVirtual, setUseVirtual] = useState(true);

    // Console trace
    const [traceLogs, setTraceLogs] = useState([
        'Multilevel Chain: Device -> Phone -> SmartPhone.',
        'SmartPhone sp inherits powerOn() from Device, call() from Phone, plus browse().',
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
        if (tab === 'chains') {
            setActiveLine(chainMode === 'single' ? 5 : 6);
            appendTrace('Switched to Tab 1: Single & Multilevel Inheritance Chains.');
        } else if (tab === 'trees') {
            setActiveLine(treeMode === 'multiple' ? 5 : 10);
            appendTrace('Switched to Tab 2: Multiple & Hierarchical Inheritance Trees.');
        } else {
            setActiveLine(useVirtual ? 2 : null);
            setErrorLine(useVirtual ? null : 8);
            appendTrace('Switched to Tab 3: Hybrid & Diamond Trap (virtual base class).');
        }
    };

    // Tab 1 Stepper
    const chainSequence =
        chainMode === 'single'
            ? [
                  'Ctor 1: Device() runs first (base)',
                  'Ctor 2: Phone() runs second (derived)',
                  'Dtor 1: ~Phone() runs first (LIFO)',
                  'Dtor 2: ~Device() runs last',
              ]
            : [
                  'Ctor 1: Device() runs first (grandparent)',
                  'Ctor 2: Phone() runs second (parent)',
                  'Ctor 3: SmartPhone() runs third (child)',
                  'Dtor 1: ~SmartPhone() runs first (LIFO)',
                  'Dtor 2: ~Phone() runs second',
                  'Dtor 3: ~Device() runs last',
              ];

    const handleStepOrder = () => {
        const next = orderStep >= chainSequence.length ? 1 : orderStep + 1;
        setOrderStep(next);
        setErrorLine(null);
        setActiveLine(next <= (chainMode === 'single' ? 2 : 3) ? 9 : 11);
        appendTrace(chainSequence[next - 1]);
    };

    // Tab 2 Handlers
    const handleTriggerAmbiguity = () => {
        setTreeMode('multiple');
        setAmbiguityState('ambiguous');
        setActiveLine(null);
        setErrorLine(5);
        appendTrace("COMPILER ERROR: request for member 'info' is ambiguous — both Camera::info() and GPS::info() exist!");
    };

    const handleFixAmbiguity = () => {
        setTreeMode('multiple');
        setAmbiguityState('fixed');
        setErrorLine(null);
        setActiveLine(5);
        appendTrace('Resolved via Scope Resolution: d.Camera::info() printed "Cam" cleanly!');
    };

    // Tab 3 Toggle
    const handleToggleVirtual = (virt) => {
        setUseVirtual(virt);
        if (virt) {
            setErrorLine(null);
            setActiveLine(2);
            appendTrace('virtual public Base enabled: Left and Right share ONE single [Base::id] box!');
        } else {
            setActiveLine(null);
            setErrorLine(8);
            appendTrace("AMBIGUOUS BASE ERROR: Without virtual, Final obj has TWO [Base::id] copies -> obj.id fails!");
        }
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 9.1
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('chains')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'chains'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <GitBranch className="w-3.5 h-3.5" />
                            1. Single &amp; Multilevel (Chains)
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('trees')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'trees'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <GitMerge className="w-3.5 h-3.5" />
                            2. Multiple &amp; Hierarchical (Trees)
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('hybrid')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'hybrid'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Diamond className="w-3.5 h-3.5" />
                            3. Hybrid &amp; Diamond Trap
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
                                &gt;_ inheritance_types.cpp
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
                        <span>Syntax: class Child : public Parent</span>
                        <span className="text-[#2DD4BF]">Build Order: Base -&gt; Derived</span>
                    </div>
                </div>

                {/* Right Column: Interactive Playground */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'chains' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="inline-flex rounded-lg p-0.5 bg-slate-100 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33] text-xs font-semibold">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setChainMode('single');
                                            setOrderStep(0);
                                            setActiveLine(5);
                                            appendTrace('Topology: Single Inheritance (Device -> Phone).');
                                        }}
                                        className={`px-2.5 py-1 rounded-md transition-colors ${
                                            chainMode === 'single'
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'text-slate-600 dark:text-slate-300'
                                        }`}
                                    >
                                        Single (A → B)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setChainMode('multilevel');
                                            setOrderStep(0);
                                            setActiveLine(6);
                                            appendTrace('Topology: Multilevel Inheritance (Device -> Phone -> SmartPhone).');
                                        }}
                                        className={`px-2.5 py-1 rounded-md transition-colors ${
                                            chainMode === 'multilevel'
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'text-slate-600 dark:text-slate-300'
                                        }`}
                                    >
                                        Multilevel (A → B → C)
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleStepOrder}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                >
                                    <Play className="w-3.5 h-3.5" />
                                    Step Ctor / Dtor Order ({orderStep}/{chainSequence.length})
                                </button>
                            </div>

                            {/* RAM Compartments Stack */}
                            <div className="space-y-2 font-mono text-xs">
                                <div className="rounded-lg border border-amber-200 bg-amber-50/70 dark:border-amber-400/30 dark:bg-amber-400/15 px-3 py-2 flex items-center justify-between">
                                    <span className="font-bold text-amber-900 dark:text-amber-300">
                                        [Base: Device] → powerOn()
                                    </span>
                                    <span className="text-[10.5px]">Constructed 1st · Destroyed Last</span>
                                </div>
                                <div className="flex justify-center">
                                    <ArrowDown className="w-4 h-4 text-[#047857] dark:text-[#2DD4BF]" />
                                </div>
                                <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/30 dark:bg-[#0B1416] px-3 py-2 flex items-center justify-between">
                                    <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                        [Derived: Phone] → call()
                                    </span>
                                    <span className="text-[10.5px]">Inherits Device::powerOn()</span>
                                </div>

                                {chainMode === 'multilevel' && (
                                    <>
                                        <div className="flex justify-center">
                                            <ArrowDown className="w-4 h-4 text-[#047857] dark:text-[#2DD4BF]" />
                                        </div>
                                        <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/15 px-3 py-2 flex items-center justify-between">
                                            <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                                [Grandchild: SmartPhone] → browse()
                                            </span>
                                            <span className="text-[10.5px]">Has powerOn() + call() + browse()</span>
                                        </div>
                                    </>
                                )}
                            </div>

                            {orderStep > 0 && (
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] px-3 py-2 font-mono text-xs text-[#047857] dark:text-[#2DD4BF]">
                                    Active Step: {chainSequence[orderStep - 1]}
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'trees' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="inline-flex rounded-lg p-0.5 bg-slate-100 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33] text-xs font-semibold">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTreeMode('multiple');
                                            setAmbiguityState('clean');
                                            setErrorLine(null);
                                            setActiveLine(5);
                                            appendTrace('Topology: Multiple Inheritance (Camera + GPS -> Drone).');
                                        }}
                                        className={`px-2.5 py-1 rounded-md transition-colors ${
                                            treeMode === 'multiple'
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'text-slate-600 dark:text-slate-300'
                                        }`}
                                    >
                                        Multiple (A + B → C)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTreeMode('hierarchical');
                                            setAmbiguityState('clean');
                                            setErrorLine(null);
                                            setActiveLine(10);
                                            appendTrace('Topology: Hierarchical Inheritance (Vehicle -> Car, Bike, Truck).');
                                        }}
                                        className={`px-2.5 py-1 rounded-md transition-colors ${
                                            treeMode === 'hierarchical'
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'text-slate-600 dark:text-slate-300'
                                        }`}
                                    >
                                        Hierarchical (A → B, C, D)
                                    </button>
                                </div>

                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleTriggerAmbiguity}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30 transition-colors"
                                    >
                                        <AlertTriangle className="w-3 h-3" />
                                        Trap: d.info();
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleFixAmbiguity}
                                        className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                    >
                                        Fix: d.Camera::info()
                                    </button>
                                </div>
                            </div>

                            {treeMode === 'multiple' ? (
                                <div className="space-y-2.5 font-mono text-xs">
                                    <div className="grid grid-cols-2 gap-2.5">
                                        <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2.5">
                                            <div className="font-bold">Parent 1: Camera</div>
                                            <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                                snap(), info()
                                            </div>
                                        </div>
                                        <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2.5">
                                            <div className="font-bold">Parent 2: GPS</div>
                                            <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                                map(), info()
                                            </div>
                                        </div>
                                    </div>
                                    <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/30 dark:bg-[#0B1416] p-2.5 text-center">
                                        <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                            Child: Drone (inherits Camera + GPS)
                                        </span>
                                    </div>
                                </div>
                            ) : (
                                <div className="space-y-2.5 font-mono text-xs">
                                    <div className="rounded-lg border border-amber-200 bg-amber-50/70 dark:border-amber-400/30 dark:bg-amber-400/15 p-2.5 text-center font-bold text-amber-900 dark:text-amber-300">
                                        Single Parent: Vehicle (engine, speed)
                                    </div>
                                    <div className="grid grid-cols-3 gap-2 text-center">
                                        {['Car', 'Bike', 'Truck'].map((child) => (
                                            <div
                                                key={child}
                                                className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/30 dark:bg-[#0B1416] p-2 font-bold text-[#047857] dark:text-[#2DD4BF]"
                                            >
                                                {child}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            )}

                            {ambiguityState === 'ambiguous' && (
                                <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300">
                                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                                    <span>
                                        <strong>error: request for member &apos;info&apos; is ambiguous</strong> — Compiler doesn&apos;t know whether to call <code className="font-mono">Camera::info()</code> or <code className="font-mono">GPS::info()</code>!
                                    </span>
                                </div>
                            )}
                            {ambiguityState === 'fixed' && (
                                <div className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5]/70 dark:border-[#2DD4BF]/30 dark:bg-[#2DD4BF]/15 px-3 py-2 flex items-center gap-2 text-xs text-[#047857] dark:text-[#2DD4BF]">
                                    <ShieldCheck className="w-4 h-4 shrink-0" />
                                    <span>
                                        <strong>Resolved!</strong> <code className="font-mono font-bold">d.Camera::info();</code> explicitly selects <code className="font-mono">Camera</code>&apos;s version.
                                    </span>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'hybrid' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <span className="font-mono text-xs font-bold">
                                    Diamond RAM Inspector (Base → Left &amp; Right → Final)
                                </span>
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
                                        Without virtual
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
                                        With virtual public Base
                                    </button>
                                </div>
                            </div>

                            {/* Visual Diamond Layout */}
                            <div className="space-y-2 font-mono text-xs text-center">
                                {useVirtual ? (
                                    <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/15 p-2 font-bold text-[#047857] dark:text-[#2DD4BF]">
                                        ONE Shared [Base::id = 1] (virtual)
                                    </div>
                                ) : (
                                    <div className="grid grid-cols-2 gap-2">
                                        <div className="rounded-lg border border-rose-300 bg-rose-50 dark:border-rose-400/40 dark:bg-rose-400/15 p-2 font-bold text-rose-700 dark:text-rose-300">
                                            Copy #1 [Base::id = 1]
                                        </div>
                                        <div className="rounded-lg border border-rose-300 bg-rose-50 dark:border-rose-400/40 dark:bg-rose-400/15 p-2 font-bold text-rose-700 dark:text-rose-300">
                                            Copy #2 [Base::id = 1]
                                        </div>
                                    </div>
                                )}

                                <div className="grid grid-cols-2 gap-2">
                                    <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2">
                                        Left
                                    </div>
                                    <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2">
                                        Right
                                    </div>
                                </div>

                                <div
                                    className={`rounded-lg border p-2 font-bold ${
                                        useVirtual
                                            ? 'border-[#A7F3D0] bg-[#ECFDF5]/60 text-[#047857] dark:border-[#2DD4BF]/30 dark:bg-[#0B1416] dark:text-[#2DD4BF]'
                                            : 'border-rose-300 bg-rose-50/70 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300'
                                    }`}
                                >
                                    {useVirtual
                                        ? 'Final obj → obj.id == 1 (Unambiguous!)'
                                        : "Final obj → Error: 'Base' is an ambiguous base of 'Final'"}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Compact Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Inheritance Type</span>
                            <span className="col-span-4">Syntax</span>
                            <span className="col-span-4">Key Takeaway</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.type} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.type}
                                    </span>
                                    <code className="col-span-4 font-mono text-[10.5px] text-[#047857] dark:text-[#2DD4BF] truncate">
                                        {row.syntax}
                                    </code>
                                    <span className="col-span-4 text-[#475569] dark:text-[#94A3B8]">
                                        {row.keyPoint}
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
                            &gt;_ C++ Module 9.1 Class Hierarchy &amp; Memory Layout Trace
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

export default CppInheritanceTypesVisualizer;
