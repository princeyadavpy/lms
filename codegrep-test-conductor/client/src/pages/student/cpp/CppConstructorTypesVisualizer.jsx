import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    Copy,
    CopyPlus,
    Layers,
    MoveRight,
    Plus,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    defaultParam: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'class Box {',
        'public:',
        '    int w, h;',
        '    Box() : w(1), h(1) {}                       // 1. Default Constructor (0 args)',
        '    Box(int width, int height) : w(width), h(height) {} // 2. Parameterized Constructor',
        '};',
        '',
        'int main() {',
        '    Box b1;                                     // Calls Box() -> 1 x 1',
        '    Box b2(12, 8);                              // Calls Box(12, 8) -> 12 x 8',
        '    return 0;',
        '}',
    ],
    copy: [
        'class Box {',
        'public:',
        '    int w, h;',
        '    Box(int width, int height) : w(width), h(height) {}',
        '    Box(const Box& other) : w(other.w), h(other.h) {   // Copy Constructor!',
        '        cout << "Cloned Box!" << endl;',
        '    }',
        '    // Box(Box other) {}                               // ILLEGAL: Infinite copy loop!',
        '};',
        '',
        'int main() {',
        '    Box b2(12, 8);',
        '    Box b3 = b2;                                       // Calls Copy Constructor!',
        '    return 0;',
        '}',
    ],
    delegateMove: [
        'class Buffer {',
        'public:',
        '    int* data;',
        '    int size;',
        '    Buffer(int s) : data(new int[s]), size(s) {}       // Target constructor',
        '    Buffer() : Buffer(5) {}                            // Delegating constructor (C++11)!',
        '    Buffer(Buffer&& temp) noexcept                     // Move constructor (steals pointer!)',
        '        : data(temp.data), size(temp.size) {',
        '        temp.data = nullptr; temp.size = 0;            // Leaves temp safely empty!',
        '    }',
        '};',
    ],
};

const QUICK_REF_ROWS = [
    {
        type: 'Default (T())',
        signature: 'Box() : w(1), h(1) {}',
        when: 'Box b1; (0 arguments) — auto-generated only if no custom ctor exists.',
    },
    {
        type: 'Parameterized (T(args...))',
        signature: 'Box(int w, int h)',
        when: 'Box b2(12, 8); — initializes object with custom values at birth.',
    },
    {
        type: 'Copy (T(const T&))',
        signature: 'Box(const Box& other)',
        when: 'Box b3 = b2; — clones an existing object; & prevents infinite recursion.',
    },
    {
        type: 'Delegating (T() : T(x))',
        signature: 'Buffer() : Buffer(5) {}',
        when: 'C++11: forwards setup to another constructor in the same class.',
    },
    {
        type: 'Move (T(T&&))',
        signature: 'Buffer(Buffer&& temp)',
        when: 'C++11: steals heap pointer from a temporary and sets source to nullptr.',
    },
];

const CppConstructorTypesVisualizer = () => {
    const [activeTab, setActiveTab] = useState('defaultParam');
    const [copied, setCopied] = useState(false);
    const [activeLine, setActiveLine] = useState(7);
    const [errorLine, setErrorLine] = useState(null);

    // Tab 1 state: Default & Parameterized
    const [paramW, setParamW] = useState(12);
    const [paramH, setParamH] = useState(8);
    const [boxes, setBoxes] = useState([
        { name: 'b1', address: '0x1000', w: 1, h: 1, kind: 'Default Box()' },
    ]);
    const [missingDefaultTrap, setMissingDefaultTrap] = useState(false);

    // Tab 2 state: Copy Constructor
    const [clonedB3, setClonedB3] = useState(false);
    const [byValueTrap, setByValueTrap] = useState(false);

    // Tab 3 state: Delegating & Move
    const [buf1, setBuf1] = useState({ exists: true, ptr: '0x5000', size: 5, delegated: true });
    const [buf2, setBuf2] = useState({ exists: false, ptr: 'nullptr', size: 0 });

    // Console trace
    const [traceLogs, setTraceLogs] = useState([
        'Box b1; matched 0-arg Default Box() : w(1), h(1) {} -> 1 x 1 @ 0x1000.',
        'Ready: spawn parameterized Box(w, h) or test the missing-default trap.',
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
        setMissingDefaultTrap(false);
        setByValueTrap(false);
        if (tab === 'defaultParam') {
            setActiveLine(7);
            appendTrace('Switched to Tab 1: Default & Parameterized Constructors.');
        } else if (tab === 'copy') {
            setActiveLine(5);
            appendTrace('Switched to Tab 2: Copy Constructor (const Box& other).');
        } else {
            setActiveLine(6);
            appendTrace('Switched to Tab 3: Delegating (: Buffer(5)) & Move (Buffer&&) Constructors.');
        }
    };

    // Tab 1 Handlers
    const handleSpawnDefault = () => {
        setMissingDefaultTrap(false);
        setErrorLine(null);
        setActiveLine(7);
        setBoxes([{ name: 'b1', address: '0x1000', w: 1, h: 1, kind: 'Default Box()' }]);
        appendTrace('Box b1; -> matched Box() : w(1), h(1) {} -> b1 = 1 x 1.');
    };

    const handleSpawnParam = () => {
        setMissingDefaultTrap(false);
        setErrorLine(null);
        setActiveLine(8);
        setBoxes((prev) => {
            const withoutB2 = prev.filter((b) => b.name !== 'b2');
            return [
                ...withoutB2,
                {
                    name: 'b2',
                    address: '0x1008',
                    w: paramW,
                    h: paramH,
                    kind: `Box(${paramW}, ${paramH})`,
                },
            ];
        });
        appendTrace(`Box b2(${paramW}, ${paramH}); -> matched Box(int, int) : w(${paramW}), h(${paramH}) @ 0x1008.`);
    };

    const handleToggleMissingDefault = () => {
        if (missingDefaultTrap) {
            setMissingDefaultTrap(false);
            setErrorLine(null);
            setActiveLine(7);
            appendTrace('Restored Box() : w(1), h(1) {} — Box b1; compiles cleanly.');
            return;
        }
        setMissingDefaultTrap(true);
        setActiveLine(null);
        setErrorLine(12);
        appendTrace("COMPILER ERROR: no matching function for call to 'Box::Box()' when Box() is removed!");
    };

    // Tab 2 Handlers
    const handleCloneB3 = () => {
        setByValueTrap(false);
        setErrorLine(null);
        setActiveLine(5);
        setClonedB3(true);
        appendTrace('Box b3 = b2; -> bound const Box& other to b2 (0x1000), copied w=12, h=8 into b3 (0x1008) -> "Cloned Box!".');
    };

    const handleByValueTrap = () => {
        setByValueTrap((v) => {
            const next = !v;
            if (next) {
                setActiveLine(null);
                setErrorLine(8);
                appendTrace('ILLEGAL Box(Box other): passing by value calls copy ctor to copy "other", causing infinite recursion!');
            } else {
                setErrorLine(null);
                setActiveLine(5);
                appendTrace('Restored const Box& other reference parameter (no extra copy needed).');
            }
            return next;
        });
    };

    // Tab 3 Handlers
    const handleDelegateBuild = () => {
        setErrorLine(null);
        setActiveLine(6);
        setBuf1({ exists: true, ptr: '0x5000', size: 5, delegated: true });
        setBuf2({ exists: false, ptr: 'nullptr', size: 0 });
        appendTrace('Buffer b1; -> Buffer() delegated to Buffer(5) -> allocated int[5] @ 0x5000.');
    };

    const handleMoveSteal = () => {
        setErrorLine(null);
        setActiveLine(7);
        if (buf1.ptr === 'nullptr') {
            appendTrace('b1 was already moved from (data == nullptr). Click Buffer b1; to re-allocate.');
            return;
        }
        setBuf2({ exists: true, ptr: buf1.ptr, size: buf1.size });
        setBuf1({ exists: true, ptr: 'nullptr', size: 0, delegated: false });
        appendTrace('Buffer b2 = std::move(b1); -> b2 stole heap ptr 0x5000 (0 bytes copied!) and set b1.data = nullptr.');
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 7.2
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('defaultParam')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'defaultParam'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Layers className="w-3.5 h-3.5" />
                            1. Default &amp; Parameterized
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('copy')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'copy'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <CopyPlus className="w-3.5 h-3.5" />
                            2. Copy Constructor (const T&amp;)
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('delegateMove')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'delegateMove'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <MoveRight className="w-3.5 h-3.5" />
                            3. Delegating &amp; Move (C++11)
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
                                &gt;_ constructor_types.cpp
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
                        <span>Overload Match: By Argument List</span>
                        <span className="text-[#2DD4BF]">Init Style: : member(val)</span>
                    </div>
                </div>

                {/* Right Column: Interactive Playground */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'defaultParam' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleSpawnDefault}
                                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] dark:hover:bg-[#2DD4BF]/25 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 transition-colors"
                                    >
                                        Box b1; (Default 0-Arg)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleSpawnParam}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                    >
                                        <Plus className="w-3.5 h-3.5" />
                                        Box b2({paramW}, {paramH});
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleToggleMissingDefault}
                                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                        missingDefaultTrap
                                            ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300 border border-rose-400/40'
                                            : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30'
                                    }`}
                                >
                                    <AlertTriangle className="w-3 h-3" />
                                    {missingDefaultTrap ? 'Restore Box()' : 'Remove Box() & Try Box b1;'}
                                </button>
                            </div>

                            {/* Parameterized Width/Height Steppers */}
                            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">width =</span>
                                    <button
                                        type="button"
                                        onClick={() => setParamW((w) => Math.max(2, w - 2))}
                                        className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                    >
                                        -
                                    </button>
                                    <span className="w-5 text-center font-bold">{paramW}</span>
                                    <button
                                        type="button"
                                        onClick={() => setParamW((w) => Math.min(30, w + 2))}
                                        className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                    >
                                        +
                                    </button>
                                </div>
                                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">height =</span>
                                    <button
                                        type="button"
                                        onClick={() => setParamH((h) => Math.max(2, h - 2))}
                                        className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                    >
                                        -
                                    </button>
                                    <span className="w-5 text-center font-bold">{paramH}</span>
                                    <button
                                        type="button"
                                        onClick={() => setParamH((h) => Math.min(30, h + 2))}
                                        className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                    >
                                        +
                                    </button>
                                </div>
                            </div>

                            {missingDefaultTrap && (
                                <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300">
                                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                                    <span>
                                        <strong>Error: no matching function for call to &apos;Box::Box()&apos;</strong> — Once you define <code className="font-mono">Box(int, int)</code>, the compiler stops generating the free default <code className="font-mono">Box()</code>!
                                    </span>
                                </div>
                            )}

                            {/* Live Box RAM Cards */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {boxes.map((b) => (
                                    <div
                                        key={b.name}
                                        className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5]/50 dark:border-[#2DD4BF]/30 dark:bg-[#0B1416] p-3 flex flex-col gap-1.5 font-mono text-xs"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                                Box {b.name}
                                            </span>
                                            <span className="text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                                {b.address}
                                            </span>
                                        </div>
                                        <div className="text-[11px] text-[#047857] dark:text-[#2DD4BF]">
                                            Fired: {b.kind}
                                        </div>
                                        <div className="flex items-center justify-between px-2 py-1 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                            <span className="text-[#475569] dark:text-[#94A3B8]">w × h</span>
                                            <span className="font-bold">{b.w} × {b.h}</span>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'copy' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleCloneB3}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                    >
                                        <CopyPlus className="w-3.5 h-3.5" />
                                        Box b3 = b2; (Clone!)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setClonedB3(false);
                                            setByValueTrap(false);
                                            setErrorLine(null);
                                            setActiveLine(5);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] dark:border-[#1E2E33] hover:bg-slate-100 dark:hover:bg-[#18282D] transition-colors"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                        Reset
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleByValueTrap}
                                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                        byValueTrap
                                            ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300 border border-rose-400/40'
                                            : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30'
                                    }`}
                                >
                                    <AlertTriangle className="w-3 h-3" />
                                    Why Not Pass By Value: Box(Box other)?
                                </button>
                            </div>

                            {byValueTrap && (
                                <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 text-xs text-rose-700 dark:text-rose-300 space-y-1">
                                    <div className="font-mono font-bold">
                                        error: invalid constructor; you probably meant &apos;Box(const Box&amp;)&apos;
                                    </div>
                                    <div className="font-mono text-[11px]">
                                        Calling Box(other) → needs to copy other → calls Box(other) → calls Box(other) → ∞ Stack Overflow!
                                    </div>
                                </div>
                            )}

                            {/* b2 -> const Box& other -> b3 */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-3 space-y-1.5">
                                    <div className="flex items-center justify-between">
                                        <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">Source: Box b2</span>
                                        <span className="text-[10px]">0x1000</span>
                                    </div>
                                    <div className="text-[11px] text-amber-800 dark:text-amber-300">
                                        const Box&amp; other (alias to 0x1000)
                                    </div>
                                    <div className="px-2 py-1 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        w = 12, h = 8
                                    </div>
                                </div>

                                <div
                                    className={`rounded-xl border p-3 space-y-1.5 ${
                                        clonedB3
                                            ? 'border-[#047857] bg-[#ECFDF5]/60 dark:border-[#2DD4BF] dark:bg-[#0B1416]'
                                            : 'border-dashed border-[#E2E8F0] bg-slate-50/40 dark:border-[#1E2E33] dark:bg-[#0B1416]/50'
                                    }`}
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">Clone: Box b3</span>
                                        <span className="text-[10px]">0x1008</span>
                                    </div>
                                    {clonedB3 ? (
                                        <>
                                            <div className="text-[11px] text-[#047857] dark:text-[#2DD4BF]">
                                                Copied via Box(const Box&amp; other)
                                            </div>
                                            <div className="px-2 py-1 rounded bg-white dark:bg-[#111E22] border border-[#A7F3D0] dark:border-[#2DD4BF]/30">
                                                w = 12, h = 8
                                            </div>
                                        </>
                                    ) : (
                                        <div className="text-[11px] text-[#475569] dark:text-[#94A3B8] py-2">
                                            Click &quot;Box b3 = b2; (Clone!)&quot; to invoke Copy Constructor.
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'delegateMove' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleDelegateBuild}
                                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] dark:hover:bg-[#2DD4BF]/25 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 transition-colors"
                                    >
                                        1. Buffer b1; (Delegate → Buffer(5))
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleMoveSteal}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                    >
                                        <MoveRight className="w-3.5 h-3.5" />
                                        2. Buffer b2 = std::move(b1);
                                    </button>
                                </div>
                            </div>

                            {/* Delegation Chain Banner */}
                            <div className="rounded-lg border border-amber-200 bg-amber-50/70 dark:border-amber-400/30 dark:bg-amber-400/15 px-3 py-2 flex flex-wrap items-center gap-2 font-mono text-[11px] text-amber-900 dark:text-amber-300">
                                <span>Delegation: Buffer()</span>
                                <ArrowRight className="w-3 h-3" />
                                <span>Buffer(5)</span>
                                <ArrowRight className="w-3 h-3" />
                                <span>new int[5] @ 0x5000 (Zero duplicated code!)</span>
                            </div>

                            {/* b1 & b2 Heap Pointer Cards */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                                <div
                                    className={`rounded-xl border p-3 space-y-1.5 ${
                                        buf1.ptr === 'nullptr'
                                            ? 'border-amber-300 bg-amber-50/60 dark:border-amber-400/40 dark:bg-amber-400/15'
                                            : 'border-[#A7F3D0] bg-[#ECFDF5]/50 dark:border-[#2DD4BF]/30 dark:bg-[#0B1416]'
                                    }`}
                                >
                                    <div className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">Buffer b1</div>
                                    <div className="flex items-center justify-between px-2 py-1 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        <span>data</span>
                                        <span className="font-bold">{buf1.ptr}</span>
                                    </div>
                                    <div className="flex items-center justify-between px-2 py-1 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        <span>size</span>
                                        <span className="font-bold">{buf1.size}</span>
                                    </div>
                                </div>

                                <div
                                    className={`rounded-xl border p-3 space-y-1.5 ${
                                        buf2.exists
                                            ? 'border-[#047857] bg-[#ECFDF5]/60 dark:border-[#2DD4BF] dark:bg-[#0B1416]'
                                            : 'border-dashed border-[#E2E8F0] bg-slate-50/40 dark:border-[#1E2E33] dark:bg-[#0B1416]/50'
                                    }`}
                                >
                                    <div className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                        Buffer b2 (Moved)
                                    </div>
                                    <div className="flex items-center justify-between px-2 py-1 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        <span>data</span>
                                        <span className="font-bold">{buf2.ptr}</span>
                                    </div>
                                    <div className="flex items-center justify-between px-2 py-1 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        <span>size</span>
                                        <span className="font-bold">{buf2.size}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Compact Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Constructor Type</span>
                            <span className="col-span-4">Signature</span>
                            <span className="col-span-4">When It Runs</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.type} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.type}
                                    </span>
                                    <code className="col-span-4 font-mono text-[10.5px] text-[#047857] dark:text-[#2DD4BF] truncate">
                                        {row.signature}
                                    </code>
                                    <span className="col-span-4 text-[#475569] dark:text-[#94A3B8]">
                                        {row.when}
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
                            &gt;_ C++ Module 7.2 Constructor Overload &amp; Clone Trace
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

export default CppConstructorTypesVisualizer;
