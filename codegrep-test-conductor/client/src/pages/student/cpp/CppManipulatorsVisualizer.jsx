import React, { useState } from 'react';
import {
    ArrowRight,
    Check,
    Copy,
    Sparkles,
    Terminal,
    Wand2,
    Wrench,
} from 'lucide-react';

const TAB_CODES = {
    builtin: [
        '#include <iostream>',
        '#include <iomanip>',
        'using namespace std;',
        '',
        'int main() {',
        '    bool ok = true;',
        '    int code = 255;',
        '    cout << boolalpha << ok << endl;                   // Prints "true" instead of "1"',
        '    cout << showbase << uppercase << hex << code << \'\\n\'; // Prints "0XFF"',
        '    cout << dec << setw(6) << setfill(\'_\') << 42 << endl; // Prints "____42"',
        '    return 0;',
        '}',
    ],
    custom: [
        '#include <iostream>',
        '#include <iomanip>',
        'using namespace std;',
        '',
        'ostream& rupee(ostream& out) {            // Custom manipulator signature!',
        '    out << "INR " << fixed << setprecision(2);',
        '    return out;                           // MUST return \'out\' so << chaining continues!',
        '}',
        '',
        'int main() {',
        '    cout << rupee << 499.5 << endl;       // Output: INR 499.50',
        '    return 0;',
        '}',
    ],
};

const CUSTOM_PRESETS = [
    {
        id: 'rupee',
        name: 'rupee',
        body: 'out << "INR " << fixed << setprecision(2);',
        input: '499.5',
        output: 'INR 499.50',
        note: 'Prefixes currency and locks 2 decimal places for financial output.',
    },
    {
        id: 'badge',
        name: 'badge',
        body: 'out << "[OK] ";',
        input: '499.5',
        output: '[OK] 499.5',
        note: 'Prepends a status tag without altering numeric formatting.',
    },
    {
        id: 'hexTag',
        name: 'hexTag',
        body: 'out << showbase << hex;',
        input: '499',
        output: '0x1f3',
        note: 'Switches stream to lowercase hex with 0x prefix for the next integer.',
    },
];

const QUICK_REF_ROWS = [
    {
        manipulator: 'boolalpha / noboolalpha',
        header: '<iostream>',
        persistence: 'Sticky',
        effect: 'Prints bool as true/false instead of 1/0.',
    },
    {
        manipulator: 'dec / hex / oct + showbase',
        header: '<iostream>',
        persistence: 'Sticky',
        effect: 'Switches integer base (and optionally prefixes 0x or 0).',
    },
    {
        manipulator: 'setw(n)',
        header: '<iomanip>',
        persistence: 'One-Shot!',
        effect: 'Sets minimum field width ONLY for the very next output item.',
    },
    {
        manipulator: 'setfill(c) / setprecision(n)',
        header: '<iomanip>',
        persistence: 'Sticky',
        effect: 'Sets padding character and decimal precision until changed.',
    },
    {
        manipulator: 'endl vs. \'\\n\'',
        header: '<iostream>',
        persistence: 'Action',
        effect: 'endl inserts newline AND flushes buffer; \'\\n\' skips flush (faster).',
    },
];

const CppManipulatorsVisualizer = () => {
    const [activeTab, setActiveTab] = useState('builtin');
    const [copied, setCopied] = useState(false);
    const [activeLine, setActiveLine] = useState(8);
    const [amberLine, setAmberLine] = useState(null);

    // Tab 1 state: 4-Switch Manipulator Chain Mixer
    const [useBoolAlpha, setUseBoolAlpha] = useState(true);
    const [base, setBase] = useState('hex'); // 'dec' | 'hex' | 'oct'
    const [showBase, setShowBase] = useState(true);
    const [upperCase, setUpperCase] = useState(true);
    const [useEndl, setUseEndl] = useState(true);

    // Tab 2 state: Custom Manipulator Presets
    const [customId, setCustomId] = useState('rupee');

    // Console trace
    const [traceLogs, setTraceLogs] = useState([
        'Loaded built-in manipulators: boolalpha=ON, base=hex (showbase, uppercase), setw(6)+setfill("_").',
        'Output: "true" | "0XFF" | "____42".',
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
        setAmberLine(null);
        if (tab === 'builtin') {
            setActiveLine(8);
            appendTrace('Switched to Tab 1: Built-In Manipulators (<iostream> & <iomanip>).');
        } else {
            setActiveLine(6);
            appendTrace('Switched to Tab 2: Custom User-Defined Manipulators (ostream& chaining).');
        }
    };

    // Tab 1 Computed Outputs
    const boolOut = useBoolAlpha ? 'true' : '1';
    const baseOut = (() => {
        const raw = 255;
        if (base === 'dec') return String(raw);
        if (base === 'oct') return `${showBase ? '0' : ''}${raw.toString(8)}`;
        const hexStr = upperCase ? raw.toString(16).toUpperCase() : raw.toString(16);
        const prefix = showBase ? (upperCase ? '0X' : '0x') : '';
        return `${prefix}${hexStr}`;
    })();
    const setwBoxes = ['_', '_', '_', '_', '4', '2'];

    const activePreset = CUSTOM_PRESETS.find((p) => p.id === customId) || CUSTOM_PRESETS[0];

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 6.9
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('builtin')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'builtin'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Wrench className="w-3.5 h-3.5" />
                            1. Built-In Manipulators (&lt;iostream&gt; &amp; &lt;iomanip&gt;)
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('custom')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'custom'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Wand2 className="w-3.5 h-3.5" />
                            2. Custom User-Defined Manipulators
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
                                &gt;_ manipulators.cpp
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
                            const isAmber = amberLine === lineNum;
                            const isActive = !isAmber && activeLine === lineNum;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isAmber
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
                        <span>No-Arg Header: &lt;iostream&gt;</span>
                        <span className="text-[#2DD4BF]">With-Arg Header: &lt;iomanip&gt;</span>
                    </div>
                </div>

                {/* Right Column: Interactive Playground */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'builtin' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* Switch 1 & 2: boolalpha + Base/Showbase/Uppercase */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {/* Switch 1: boolalpha */}
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0B1416] p-2.5 flex flex-col justify-between gap-2">
                                    <div className="flex items-center justify-between">
                                        <span className="font-mono text-xs font-bold">1. boolalpha</span>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const next = !useBoolAlpha;
                                                setUseBoolAlpha(next);
                                                setAmberLine(null);
                                                setActiveLine(8);
                                                appendTrace(
                                                    `Toggled ${next ? 'boolalpha' : 'noboolalpha'} -> true prints as "${next ? 'true' : '1'}".`
                                                );
                                            }}
                                            className={`px-2.5 py-1 rounded-md font-mono text-[11px] font-semibold ${
                                                useBoolAlpha
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-200 text-slate-700 dark:bg-[#111E22] dark:text-slate-300'
                                            }`}
                                        >
                                            {useBoolAlpha ? 'boolalpha' : 'noboolalpha'}
                                        </button>
                                    </div>
                                    <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-mono text-xs">
                                        <span className="text-[#475569] dark:text-[#94A3B8]">bool ok = true →</span>
                                        <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">{boolOut}</span>
                                    </div>
                                </div>

                                {/* Switch 2: dec/hex/oct + showbase + uppercase */}
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0B1416] p-2.5 flex flex-col justify-between gap-2">
                                    <div className="flex flex-wrap items-center justify-between gap-1">
                                        <span className="font-mono text-xs font-bold">2. Base (255)</span>
                                        <div className="flex items-center gap-1 font-mono text-[10.5px]">
                                            {['dec', 'hex', 'oct'].map((b) => (
                                                <button
                                                    key={b}
                                                    type="button"
                                                    onClick={() => {
                                                        setBase(b);
                                                        setAmberLine(null);
                                                        setActiveLine(9);
                                                        appendTrace(`Switched integer base to ${b}.`);
                                                    }}
                                                    className={`px-1.5 py-0.5 rounded font-semibold ${
                                                        base === b
                                                            ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                            : 'bg-white dark:bg-[#111E22] text-slate-600 dark:text-slate-300'
                                                    }`}
                                                >
                                                    {b}
                                                </button>
                                            ))}
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setShowBase((s) => !s);
                                                    setAmberLine(null);
                                                    setActiveLine(9);
                                                }}
                                                className={`px-1.5 py-0.5 rounded font-semibold ${
                                                    showBase
                                                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-400/20 dark:text-amber-300'
                                                        : 'bg-white dark:bg-[#111E22] text-slate-500'
                                                }`}
                                            >
                                                showbase
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setUpperCase((u) => !u);
                                                    setAmberLine(null);
                                                    setActiveLine(9);
                                                }}
                                                className={`px-1.5 py-0.5 rounded font-semibold ${
                                                    upperCase
                                                        ? 'bg-amber-100 text-amber-800 dark:bg-amber-400/20 dark:text-amber-300'
                                                        : 'bg-white dark:bg-[#111E22] text-slate-500'
                                                }`}
                                            >
                                                upper
                                            </button>
                                        </div>
                                    </div>
                                    <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-mono text-xs">
                                        <span className="text-[#475569] dark:text-[#94A3B8]">int code = 255 →</span>
                                        <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">{baseOut}</span>
                                    </div>
                                </div>
                            </div>

                            {/* Switch 3: setw(6) + setfill('_') */}
                            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0B1416] p-2.5 flex flex-col gap-2">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setActiveLine(null);
                                            setAmberLine(10);
                                            appendTrace('setw(6) is One-Shot (resets after 42), while hex/boolalpha/setfill("_") are Sticky!');
                                        }}
                                        className="font-mono text-xs font-bold text-left hover:underline"
                                    >
                                        3. setw(6) &lt;&lt; setfill(&apos;_&apos;) &lt;&lt; 42
                                    </button>
                                    <span className="font-mono text-[10px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-400/15 dark:text-amber-300 border border-amber-200 dark:border-amber-400/30">
                                        setw = One-Shot | hex/boolalpha/setfill = Sticky!
                                    </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5 font-mono">
                                    {setwBoxes.map((ch, idx) => (
                                        <span
                                            key={`box-${idx}`}
                                            className={`w-7 h-8 rounded-lg flex items-center justify-center text-xs font-bold border ${
                                                ch === '_'
                                                    ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                    : 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF]/30 dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF]'
                                            }`}
                                        >
                                            {ch}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Switch 4: endl vs '\n' */}
                            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0B1416] p-2.5 flex flex-wrap items-center justify-between gap-2">
                                <div className="text-xs">
                                    <span className="font-mono font-bold">4. Newline Mode: </span>
                                    <span className="text-[#475569] dark:text-[#94A3B8]">
                                        {useEndl
                                            ? "endl = '\\n' + force-flush buffer to screen (slower inside tight loops)"
                                            : "'\\n' = newline only (buffered, much faster in loops!)"}
                                    </span>
                                </div>
                                <div className="inline-flex rounded-lg p-0.5 bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-mono text-[11px]">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setUseEndl(true);
                                            setAmberLine(8);
                                            setActiveLine(null);
                                            appendTrace('endl: inserted newline AND flushed output buffer.');
                                        }}
                                        className={`px-2 py-1 rounded-md font-semibold ${
                                            useEndl
                                                ? 'bg-amber-100 text-amber-900 dark:bg-amber-400/20 dark:text-amber-300'
                                                : 'text-slate-500'
                                        }`}
                                    >
                                        endl (Flush)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setUseEndl(false);
                                            setAmberLine(null);
                                            setActiveLine(9);
                                            appendTrace("'\\n': inserted newline without forcing an immediate flush.");
                                        }}
                                        className={`px-2 py-1 rounded-md font-semibold ${
                                            !useEndl
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'text-slate-500'
                                        }`}
                                    >
                                        &apos;\n&apos; (Fast)
                                    </button>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* Preset Selector */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <span className="font-mono text-xs font-bold">
                                    Choose Custom Manipulator Preset:
                                </span>
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {CUSTOM_PRESETS.map((preset) => (
                                        <button
                                            key={preset.id}
                                            type="button"
                                            onClick={() => {
                                                setCustomId(preset.id);
                                                setAmberLine(null);
                                                setActiveLine(7);
                                                appendTrace(
                                                    `cout << ${preset.name} << ${preset.input} -> "${preset.output}" (returned ostream& out to continue chaining).`
                                                );
                                            }}
                                            className={`px-2.5 py-1 rounded-lg font-mono text-xs font-semibold transition-colors ${
                                                customId === preset.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0B1416] dark:text-slate-300 dark:hover:bg-[#18282D]'
                                            }`}
                                        >
                                            {preset.name}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* 3-Stage Baton Pass */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs">
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2.5 space-y-1">
                                    <div className="text-[10px] uppercase text-[#475569] dark:text-[#94A3B8]">
                                        Stage 1 · Pass Stream
                                    </div>
                                    <div className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                        {activePreset.name}(cout)
                                    </div>
                                    <div className="text-[11px] font-sans text-[#475569] dark:text-[#94A3B8]">
                                        <code className="font-mono">&lt;&lt;</code> passes <code className="font-mono">cout</code> as <code className="font-mono">ostream&amp; out</code>.
                                    </div>
                                </div>

                                <div className="rounded-xl border border-amber-200 dark:border-amber-400/30 bg-amber-50/70 dark:bg-amber-400/15 p-2.5 space-y-1">
                                    <div className="text-[10px] uppercase text-amber-800 dark:text-amber-300">
                                        Stage 2 · Apply Style
                                    </div>
                                    <div className="font-bold text-amber-900 dark:text-amber-200 break-all">
                                        {activePreset.body}
                                    </div>
                                    <div className="text-[11px] font-sans text-amber-800/85 dark:text-amber-200/85">
                                        {activePreset.note}
                                    </div>
                                </div>

                                <div className="rounded-xl border border-[#A7F3D0] dark:border-[#2DD4BF]/30 bg-[#ECFDF5]/60 dark:bg-[#0B1416] p-2.5 space-y-1">
                                    <div className="text-[10px] uppercase text-[#047857] dark:text-[#2DD4BF]">
                                        Stage 3 · Return out
                                    </div>
                                    <div className="font-bold text-[#047857] dark:text-[#2DD4BF] inline-flex items-center gap-1">
                                        return out <ArrowRight className="w-3 h-3" /> &lt;&lt; {activePreset.input}
                                    </div>
                                    <div className="text-[11px] font-sans text-[#475569] dark:text-[#94A3B8]">
                                        Returning <code className="font-mono">ostream&amp;</code> lets the next <code className="font-mono">&lt;&lt;</code> chain!
                                    </div>
                                </div>
                            </div>

                            {/* Final Output Banner */}
                            <div className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/30 dark:bg-[#0B1416] px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                                <span className="inline-flex items-center gap-1.5 text-[#047857] dark:text-[#2DD4BF] font-semibold">
                                    <Sparkles className="w-3.5 h-3.5" />
                                    cout &lt;&lt; {activePreset.name} &lt;&lt; {activePreset.input};
                                </span>
                                <span className="font-bold text-sm text-[#0F172A] dark:text-[#F8FAFC]">
                                    Output: &quot;{activePreset.output}&quot;
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Compact Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Manipulator</span>
                            <span className="col-span-2">Header</span>
                            <span className="col-span-2">Scope</span>
                            <span className="col-span-4">What It Does</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.manipulator} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <code className="col-span-4 font-mono font-semibold text-[#047857] dark:text-[#2DD4BF]">
                                        {row.manipulator}
                                    </code>
                                    <code className="col-span-2 font-mono text-[10.5px] text-[#475569] dark:text-[#94A3B8]">
                                        {row.header}
                                    </code>
                                    <span
                                        className={`col-span-2 font-mono text-[10.5px] font-semibold ${
                                            row.persistence === 'One-Shot!'
                                                ? 'text-amber-700 dark:text-amber-300'
                                                : 'text-[#0F172A] dark:text-[#F8FAFC]'
                                        }`}
                                    >
                                        {row.persistence}
                                    </span>
                                    <span className="col-span-4 text-[#475569] dark:text-[#94A3B8]">
                                        {row.effect}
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
                            &gt;_ C++ Module 6.9 Stream Chain &amp; Manipulator Trace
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

export default CppManipulatorsVisualizer;
