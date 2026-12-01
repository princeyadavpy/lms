import React, { useState } from 'react';
import {
    Copy,
    Check,
    Terminal,
    Database,
    Sliders,
    AlertTriangle,
    Sparkles,
    Layers,
    RotateCcw
} from 'lucide-react';

// ─── Tab 1 Code: Primitive Types ──────────────────────────────────────────────
const TAB1_CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int main() {',
    '    int age = 21;               // 4 bytes: whole numbers',
    '    float price = 19.99f;       // 4 bytes: ~7 decimal digits',
    '    double pi = 3.14159265359;  // 8 bytes: ~15 decimal digits',
    "    char grade = 'A';           // 1 byte: single character (ASCII 65)",
    '    bool isPassed = true;       // 1 byte: true (1) or false (0)',
    '',
    '    cout << "sizeof(double): " << sizeof(double) << " bytes" << endl;',
    '    return 0;',
    '}'
];

// ─── Tab 2 Code: Modifiers, Overflow & Precision ──────────────────────────────
const TAB2_CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int main() {',
    '    short score = 32767;        // 2 bytes: max signed short',
    '    score = score + 1;          // OVERFLOW! Wraps to -32768',
    '    unsigned int u = 4294967295;// 4 bytes: 0 to 4.29B (no negatives)',
    '    long long pop = 8100000000; // 8 bytes: huge integers',
    '    float f = 3.14159265358979f;// ~7 digits accurate',
    '    double d = 3.14159265358979;// ~15 digits accurate',
    '    return 0;',
    '}'
];

// ─── 5 Primitive Types Data ───────────────────────────────────────────────────
const PRIMITIVE_TYPES = [
    {
        id: 'int',
        label: 'int',
        bytes: 4,
        line: 5,
        defaultTest: '9.99',
        desc: 'Stores whole numbers (no decimals).'
    },
    {
        id: 'float',
        label: 'float',
        bytes: 4,
        line: 6,
        defaultTest: '19.99',
        desc: 'Single-precision decimal (~7 digits).'
    },
    {
        id: 'double',
        label: 'double',
        bytes: 8,
        line: 7,
        defaultTest: '3.14159265359',
        desc: 'Double-precision decimal (~15 digits).'
    },
    {
        id: 'char',
        label: 'char',
        bytes: 1,
        line: 8,
        defaultTest: 'A',
        desc: 'Single character stored as 1-byte ASCII number.'
    },
    {
        id: 'bool',
        label: 'bool',
        bytes: 1,
        line: 9,
        defaultTest: '42',
        desc: 'Stores true (1) or false (0).'
    }
];

// ─── Modifiers Data ───────────────────────────────────────────────────────────
const MODIFIERS = [
    { id: 'short', label: 'short int', bytes: 2, range: '-32,768 to 32,767', line: 5 },
    { id: 'int', label: 'int', bytes: 4, range: '-2,147,483,648 to 2,147,483,647', line: 7 },
    { id: 'unsigned', label: 'unsigned int', bytes: 4, range: '0 to 4,294,967,295', line: 7 },
    { id: 'longlong', label: 'long long', bytes: 8, range: '-9.22×10^18 to +9.22×10^18', line: 8 }
];

// ─── Quick-Reference Table ────────────────────────────────────────────────────
const TYPE_REF_ROWS = [
    { type: 'bool', size: '1 byte', stores: 'true / false', literal: 'true, false', note: '0 -> false, any non-zero -> true' },
    { type: 'char', size: '1 byte', stores: 'Single character', literal: "'A', '0'", note: 'Stored as ASCII integer (e.g. A = 65)' },
    { type: 'short', size: '2 bytes', stores: 'Small whole numbers', literal: '32767', note: 'Wraps to -32768 if +1 overflows' },
    { type: 'int', size: '4 bytes', stores: 'Standard integers', literal: '21, -50', note: 'Truncates decimals if assigned 9.99' },
    { type: 'long long', size: '8 bytes', stores: 'Huge integers', literal: '8100000000LL', note: 'Prevents 32-bit int overflow' },
    { type: 'float', size: '4 bytes', stores: 'Decimals', literal: '19.99f', note: '~7 significant digits' },
    { type: 'double', size: '8 bytes', stores: 'High-precision decimals', literal: '3.14159265', note: '~15 significant digits (default)' }
];

export default function CppDataTypesVisualizer() {
    const [activeTab, setActiveTab] = useState(1);

    // ─── Tab 1 State ──────────────────────────────────────────────────────────
    const [selectedTypeId, setSelectedTypeId] = useState('int');
    const [testInput, setTestInput] = useState('9.99');

    // ─── Tab 2 State ──────────────────────────────────────────────────────────
    const [selectedModId, setSelectedModId] = useState('short');
    const [shortScore, setShortScore] = useState(32767);
    const [overflowed, setOverflowed] = useState(false);

    // ─── Shared Copy & Log ────────────────────────────────────────────────────
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'Memory Trace ready: Select any primitive type to inspect its physical RAM bytes!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    const selectedType = PRIMITIVE_TYPES.find((t) => t.id === selectedTypeId) || PRIMITIVE_TYPES[0];
    const selectedMod = MODIFIERS.find((m) => m.id === selectedModId) || MODIFIERS[0];

    // Evaluate Tab 1 Value Tester
    const evalResult = (() => {
        if (selectedTypeId === 'int') {
            const num = Number(testInput);
            if (!Number.isFinite(num)) {
                return { stored: '0', warn: 'Invalid number; default 0.' };
            }
            const chopped = Math.trunc(num);
            const hadDecimal = testInput.includes('.') && num !== chopped;
            return {
                stored: String(chopped),
                warn: hadDecimal
                    ? `Decimal Chop! int has no room for decimals—C++ slices off .${testInput.split('.')[1]} and stores ${chopped}!`
                    : null
            };
        }
        if (selectedTypeId === 'char') {
            const ch = (testInput || 'A')[0];
            return {
                stored: `'${ch}' (ASCII ${ch.charCodeAt(0)})`,
                warn: null
            };
        }
        if (selectedTypeId === 'bool') {
            const num = Number(testInput);
            const isZero = testInput.trim() === 'false' || testInput.trim() === '0' || num === 0;
            return {
                stored: isZero ? 'false (0)' : 'true (1)',
                warn: !isZero && testInput.trim() !== 'true' && testInput.trim() !== '1'
                    ? `Any non-zero value (${testInput}) converts to true (1)!`
                    : null
            };
        }
        if (selectedTypeId === 'float') {
            const num = Number(testInput);
            return {
                stored: Number.isFinite(num) ? String(Math.fround(num)) : '0.0f',
                warn: null
            };
        }
        const num = Number(testInput);
        return {
            stored: Number.isFinite(num) ? String(num) : '0.0',
            warn: null
        };
    })();

    const displayedLines = activeTab === 1 ? TAB1_CODE_LINES : TAB2_CODE_LINES;
    const activeLine = activeTab === 1
        ? selectedType.line
        : overflowed
            ? 6
            : selectedMod.line;

    const handleTriggerOverflow = () => {
        if (!overflowed) {
            setShortScore(-32768);
            setOverflowed(true);
            pushLog('OVERFLOW! short score = 32767 + 1 wrapped around to -32768!');
        } else {
            setShortScore(32767);
            setOverflowed(false);
            pushLog('Reset short score back to max signed value 32767.');
        }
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
                    MODULE 2.3
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-slate-200/80 shadow-xs dark:bg-[#0D181B] dark:border-[#1E2E33]">
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(1);
                            pushLog('Switched to 1. Primitive Types & RAM Boxes');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 1
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <Database className="w-3.5 h-3.5" />
                        <span>1. Primitive Types &amp; RAM Boxes</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(2);
                            pushLog('Switched to 2. Modifiers, Precision & Overflow');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 2
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <Sliders className="w-3.5 h-3.5" />
                        <span>2. Modifiers, Precision &amp; Overflow</span>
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
                                &gt;_ data_types.cpp
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-[#2DD4BF]/15 text-[#5EEAD4] border border-[#2DD4BF]/30">
                                C++17 (64-bit)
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
                            const isOverflowLine = activeTab === 2 && overflowed && lineNum === 6;
                            const isWarnLine = activeTab === 1 && isActive && Boolean(evalResult.warn);
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isOverflowLine
                                            ? 'bg-rose-500/20 border-l-2 border-rose-400 text-rose-200'
                                            : isWarnLine
                                                ? 'bg-amber-500/20 border-l-2 border-amber-400 text-amber-200'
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
                            Inspector: <span className="text-[#2DD4BF] font-semibold">sizeof()</span>
                        </span>
                        <span className="text-slate-400">
                            Architecture: <span className="text-[#2DD4BF] font-semibold">LP64 / LLP64</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Lab */}
                <div className="lg:col-span-7 space-y-4">
                    {activeTab === 1 ? (
                        <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                            {/* 5 Type Cards */}
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                                {PRIMITIVE_TYPES.map((t) => {
                                    const active = selectedTypeId === t.id;
                                    return (
                                        <button
                                            key={t.id}
                                            type="button"
                                            onClick={() => {
                                                setSelectedTypeId(t.id);
                                                setTestInput(t.defaultTest);
                                                pushLog(`Selected ${t.label} (${t.bytes} byte${t.bytes > 1 ? 's' : ''}): ${t.desc}`);
                                            }}
                                            className={`p-2.5 rounded-xl border text-center transition-all ${
                                                active
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            <div className="font-mono text-xs font-bold">{t.label}</div>
                                            <div className="text-[10px] opacity-80 mt-0.5">{t.bytes}B</div>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Visual Byte Grid */}
                            <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] space-y-2">
                                <div className="flex items-center justify-between text-xs">
                                    <span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        RAM Allocation: <code className="font-mono">sizeof({selectedType.label})</code> = {selectedType.bytes} byte{selectedType.bytes > 1 ? 's' : ''}
                                    </span>
                                    <span className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                        {selectedType.bytes * 8} bits
                                    </span>
                                </div>
                                <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                                    {Array.from({ length: selectedType.bytes }).map((_, i) => (
                                        <div
                                            key={i}
                                            className="h-9 rounded-lg border-2 border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4] flex items-center justify-center font-mono text-[10px] font-bold"
                                        >
                                            B{i + 1}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Value Tester */}
                            <div className="space-y-2.5">
                                <label className="block text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                    Test Putting a Value Inside <code className="font-mono">{selectedType.label}</code>:
                                </label>
                                <div className="flex flex-wrap items-center gap-2">
                                    <input
                                        type="text"
                                        value={testInput}
                                        maxLength={18}
                                        onChange={(e) => setTestInput(e.target.value)}
                                        className="flex-1 min-w-[140px] px-3 py-1.5 rounded-xl border border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#0D181B] font-mono text-xs"
                                    />
                                    <span className="px-3 py-1.5 rounded-xl font-mono text-xs font-bold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4] dark:border-[#2DD4BF]/30">
                                        Stored in RAM: {evalResult.stored}
                                    </span>
                                </div>

                                {evalResult.warn ? (
                                    <div className="p-3 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400/30 dark:text-amber-300 text-xs flex items-start gap-2">
                                        <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                                        <span className="font-medium">{evalResult.warn}</span>
                                    </div>
                                ) : (
                                    <div className="p-3 rounded-xl bg-[#ECFDF5] dark:bg-[#2DD4BF]/10 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 text-xs text-[#047857] dark:text-[#5EEAD4] flex items-start gap-2">
                                        <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                                        <span>{selectedType.desc}</span>
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                            {/* Part A: Modifier Switcher */}
                            <div className="space-y-2.5">
                                <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] block">
                                    Part A · Integer Modifier Switcher
                                </span>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                    {MODIFIERS.map((m) => (
                                        <button
                                            key={m.id}
                                            type="button"
                                            onClick={() => {
                                                setSelectedModId(m.id);
                                                setOverflowed(false);
                                                pushLog(`Modifier ${m.label}: ${m.bytes} bytes, range ${m.range}`);
                                            }}
                                            className={`p-2 rounded-xl border text-center font-mono text-[11px] font-bold ${
                                                selectedModId === m.id
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {m.label} ({m.bytes}B)
                                        </button>
                                    ))}
                                </div>
                                <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                                    <span>Size: <strong>{selectedMod.bytes} bytes</strong></span>
                                    <span className="text-[#047857] dark:text-[#5EEAD4]">Range: {selectedMod.range}</span>
                                </div>
                            </div>

                            {/* Part B: Overflow Odometer */}
                            <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#1E2E33] space-y-2.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        Part B · Integer Overflow Odometer (<code className="font-mono">short</code> = 2B)
                                    </span>
                                    <button
                                        type="button"
                                        onClick={handleTriggerOverflow}
                                        className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold ${
                                            overflowed
                                                ? 'bg-white dark:bg-[#0D181B] border border-[#CBD5E1] dark:border-[#263B42]'
                                                : 'bg-rose-600 hover:bg-rose-700 text-white'
                                        }`}
                                    >
                                        {overflowed ? <RotateCcw className="w-3.5 h-3.5" /> : null}
                                        {overflowed ? 'Reset to 32,767' : '+ 1 (Trigger Overflow!)'}
                                    </button>
                                </div>
                                <div
                                    className={`p-3 rounded-xl border font-mono text-sm font-bold flex items-center justify-between ${
                                        overflowed
                                            ? 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C] dark:bg-rose-400/15 dark:border-rose-400/30 dark:text-rose-300'
                                            : 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857] dark:bg-[#2DD4BF]/10 dark:border-[#2DD4BF]/30 dark:text-[#5EEAD4]'
                                    }`}
                                >
                                    <span>short score = {shortScore};</span>
                                    <span className="text-xs font-sans font-medium">
                                        {overflowed ? 'Wrapped past max limit like a car odometer!' : 'At max signed 16-bit limit'}
                                    </span>
                                </div>
                            </div>

                            {/* Precision Comparator */}
                            <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#1E2E33] space-y-2">
                                <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] block">
                                    float (4B) vs. double (8B) Precision Zoom on π
                                </span>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 font-mono text-xs">
                                    <div className="p-2.5 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400/30 dark:text-amber-300">
                                        <div className="text-[10px] font-sans font-bold">float (~7 digits)</div>
                                        <div>3.141592<span className="underline">7410</span> (loses accuracy)</div>
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF]/30 dark:text-[#5EEAD4]">
                                        <div className="text-[10px] font-sans font-bold">double (~15 digits)</div>
                                        <div>3.14159265358979 (sharp!)</div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Compact Fundamental Data Types Quick-Reference Table */}
            <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2.5">
                    <Layers className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        C++ Fundamental Data Types Quick-Reference
                    </h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                <th className="py-2 px-3 font-semibold">Type</th>
                                <th className="py-2 px-3 font-semibold">Size (sizeof)</th>
                                <th className="py-2 px-3 font-semibold">Stores</th>
                                <th className="py-2 px-3 font-semibold">Literal</th>
                                <th className="py-2 px-3 font-semibold">Precision / Note</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                            {TYPE_REF_ROWS.map((row) => (
                                <tr key={row.type} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                    <td className="py-2 px-3 font-mono font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">
                                        {row.type}
                                    </td>
                                    <td className="py-2 px-3 font-mono whitespace-nowrap">{row.size}</td>
                                    <td className="py-2 px-3">{row.stores}</td>
                                    <td className="py-2 px-3 font-mono whitespace-nowrap">{row.literal}</td>
                                    <td className="py-2 px-3 text-[#475569] dark:text-[#94A3B8]">{row.note}</td>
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
                        &gt;_ C++ Module 2.3 Memory &amp; Type Trace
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
