import React, { useEffect, useState } from 'react';
import {
    AlertTriangle,
    Box,
    Check,
    Copy,
    Pause,
    Play,
    RotateCcw,
    Sparkles,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    fn: [
        'template <typename T>',
        'T getMax(T a, T b) {',
        '    return (a > b) ? a : b;',
        '}',
        '',
        'int main() {',
        '    cout << getMax(14, 29);        // Stamps T = int',
        '    cout << getMax(3.14, 9.81);    // Stamps T = double',
        '    cout << getMax(\'A\', \'Z\');      // Stamps T = char',
        '    cout << getMax<double>(10, 5.5); // Explicit <double>',
        '}',
    ],
    cls: [
        'template <typename T>',
        'class Box {',
        '    T value;',
        'public:',
        '    Box(T v) : value(v) {}',
        '    T getValue() const { return value; }',
        '};',
        '',
        'template <typename K, typename V>',
        'struct Pair { K key; V val; };',
        '',
        'Box<int> b1(42); Box<string> b2("C++ STL");',
    ],
};

const TYPE_PRESETS = [
    { id: 'int', label: 'int', call: 'getMax(14, 29)', args: ['14', '29'], result: '29', line: 7 },
    { id: 'double', label: 'double', call: 'getMax(3.14, 9.81)', args: ['3.14', '9.81'], result: '9.81', line: 8 },
    { id: 'char', label: 'char', call: "getMax('A', 'Z')", args: ["'A'", "'Z'"], result: "'Z'", line: 9 },
    { id: 'string', label: 'string', call: 'getMax("Apple", "Mango")', args: ['"Apple"', '"Mango"'], result: '"Mango"', line: 7 },
];

const BOX_PRESETS = [
    { id: 'int', decl: 'Box<int> b(42);', type: 'int', val: '42' },
    { id: 'double', decl: 'Box<double> b(99.5);', type: 'double', val: '99.5' },
    { id: 'string', decl: 'Box<string> b("C++ STL");', type: 'string', val: '"C++ STL"' },
];

const QUICK_REF_ROWS = [
    { item: 'template <typename T>', detail: 'Declares a generic type placeholder T (also written `template <class T>`)' },
    { item: 'Function Template', detail: 'Compiler auto-deduces T from arguments & stamps a concrete overload' },
    { item: 'Class Template', detail: 'Must specify `<Type>` (e.g. `Box<int>`) at declaration in C++' },
    { item: 'Multi-Type <K, V>', detail: 'Supports multiple independent placeholders (`Pair<string, int>`)' },
];

export default function CppTemplatesGenericVisualizer() {
    const [activeTab, setActiveTab] = useState('fn'); // 'fn' | 'cls'
    const [copied, setCopied] = useState(false);

    // Tab 1: Function Template
    const [selectedType, setSelectedType] = useState('int');
    const [step, setStep] = useState(0); // 0: idle, 1: read call, 2: deduce & stamp T, 3: execute
    const [autoPlay, setAutoPlay] = useState(false);

    // Tab 2: Class Template
    const [selectedBox, setSelectedBox] = useState('int');
    const [boxCreated, setBoxCreated] = useState(true);
    const [trapMode, setTrapMode] = useState(null); // null | 'ambiguous' | 'missingAngle'

    const [traceLogs, setTraceLogs] = useState([
        'Cookie-Cutter Blueprint `template <typename T>` ready. Pick int, double, char, or string!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const codeLines = TAB_CODES[activeTab];
    const activePreset = TYPE_PRESETS.find((t) => t.id === selectedType) || TYPE_PRESETS[0];
    const activeBox = BOX_PRESETS.find((b) => b.id === selectedBox) || BOX_PRESETS[0];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const advanceStep = () => {
        setTrapMode(null);
        if (step >= 3) {
            setStep(0);
            appendTrace('Reset Function Template stamp trace.');
            return;
        }
        const next = step + 1;
        setStep(next);
        if (next === 1) appendTrace(`Step 1: Compiler sees call \`${activePreset.call}\` in main().`);
        if (next === 2) {
            appendTrace(
                `Step 2: Deduced T = ${activePreset.label} -> Stamped \`${activePreset.label} getMax(${activePreset.label}, ${activePreset.label})\`!`
            );
        }
        if (next === 3) appendTrace(`Step 3: Executed stamped function -> returned ${activePreset.result}!`);
    };

    useEffect(() => {
        if (!autoPlay) return undefined;
        const timer = setInterval(() => {
            setStep((prev) => {
                if (prev >= 3) {
                    setAutoPlay(false);
                    return 3;
                }
                return prev + 1;
            });
        }, 900);
        return () => clearInterval(timer);
    }, [autoPlay]);

    const activeLine =
        trapMode === 'ambiguous'
            ? 10
            : trapMode === 'missingAngle'
            ? 12
            : activeTab === 'fn'
            ? [null, activePreset.line, 2, 3][step]
            : 12;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Pill Bar (2 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 12.1
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('fn');
                            setTrapMode(null);
                            appendTrace('Switched to Function Template Stamp Machine (getMax<T>).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                            activeTab === 'fn'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Sparkles className="w-3.5 h-3.5" />
                        1. Function Template Stamp Machine (getMax&lt;T&gt;)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('cls');
                            setTrapMode(null);
                            setAutoPlay(false);
                            appendTrace('Switched to Class Template Magic Box (Box<T>).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                            activeTab === 'cls'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Box className="w-3.5 h-3.5" />
                        2. Class Template Magic Box (Box&lt;T&gt;)
                    </button>
                </div>
            </div>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS Code */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ templates_generic.cpp</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B1416] text-[#2DD4BF] border border-[#1E2E33]">
                                C++17
                            </span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-[#1E2E33] hover:bg-slate-700 text-slate-200"
                            >
                                {copied ? <Check className="w-3 h-3 text-[#2DD4BF]" /> : <Copy className="w-3 h-3" />}
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    <div className="py-2 text-[11.5px] leading-5 font-mono overflow-x-auto text-slate-200 flex-1">
                        {codeLines.map((line, i) => {
                            const lineNum = i + 1;
                            const isError = trapMode && lineNum === activeLine;
                            const isActive = !trapMode && lineNum === activeLine;
                            return (
                                <div
                                    key={lineNum}
                                    style={
                                        isError
                                            ? { backgroundColor: 'rgba(244, 63, 94, 0.18)', borderLeft: '3px solid #F43F5E' }
                                            : isActive
                                            ? { backgroundColor: 'rgba(45, 212, 191, 0.16)', borderLeft: '3px solid #2DD4BF' }
                                            : { borderLeft: '3px solid transparent' }
                                    }
                                    className="flex items-start px-3 py-0.5"
                                >
                                    <span className="w-5 shrink-0 select-none text-slate-500 text-right pr-2">{lineNum}</span>
                                    <span className="whitespace-pre text-slate-200">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'fn' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            {/* Type Selector + Step Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                                    {TYPE_PRESETS.map((t) => (
                                        <button
                                            key={t.id}
                                            type="button"
                                            onClick={() => {
                                                setSelectedType(t.id);
                                                setStep(2);
                                                setTrapMode(null);
                                                appendTrace(`Selected T = ${t.label} (${t.call}).`);
                                            }}
                                            className={`px-2.5 py-1 rounded border ${
                                                selectedType === t.id
                                                    ? 'border-[#134E4A] bg-[#ECFDF5] text-[#047857] font-bold dark:bg-[#134E4A] dark:text-[#2DD4BF] dark:border-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            {t.label}
                                        </button>
                                    ))}
                                </div>

                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={advanceStep}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3.5 h-3.5" />
                                        {step >= 3 ? 'Reset' : `Step (${step}/3)`}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setAutoPlay((p) => !p)}
                                        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setStep(0);
                                            setAutoPlay(false);
                                            setTrapMode(null);
                                            appendTrace('Reset Stamp Machine.');
                                        }}
                                        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>

                            {/* Blueprint -> Stamped Overload */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-2.5 text-xs font-mono">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] p-2.5">
                                    <div className="text-[10px] uppercase font-bold text-[#475569] dark:text-[#94A3B8]">
                                        1 Blueprint (Code Saved: 4x!)
                                    </div>
                                    <div className="font-bold mt-1">
                                        <span className="text-[#134E4A] dark:text-[#2DD4BF]">T</span> getMax(
                                        <span className="text-[#134E4A] dark:text-[#2DD4BF]">T</span> a,{' '}
                                        <span className="text-[#134E4A] dark:text-[#2DD4BF]">T</span> b)
                                    </div>
                                </div>

                                <div
                                    className={`rounded-lg border p-2.5 ${
                                        step >= 2
                                            ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                            : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B]'
                                    }`}
                                >
                                    <div className="text-[10px] uppercase font-bold text-[#475569] dark:text-[#94A3B8]">
                                        Compiler Stamped (T = {activePreset.label})
                                    </div>
                                    <div className="font-bold mt-1">
                                        {activePreset.label} getMax({activePreset.args[0]}, {activePreset.args[1]}) →{' '}
                                        {activePreset.result}
                                    </div>
                                </div>
                            </div>

                            {/* Trap 1: Ambiguous Deduction */}
                            <button
                                type="button"
                                onClick={() => {
                                    setTrapMode('ambiguous');
                                    appendTrace(
                                        'TRAP: getMax(10, 5.5) fails: conflicting T (int vs double)! Fix: getMax<double>(10, 5.5).'
                                    );
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300"
                            >
                                <AlertTriangle className="w-3.5 h-3.5" /> Trap: Ambiguous getMax(10, 5.5)
                            </button>

                            {trapMode === 'ambiguous' && (
                                <div className="mt-2 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-400/15 p-2 text-xs text-rose-800 dark:text-rose-300 font-mono">
                                    <b>Compiler Error:</b> deduced conflicting types for parameter <b>T</b> (<code>int</code> vs{' '}
                                    <code>double</code>). Fix with explicit <code>getMax&lt;double&gt;(10, 5.5)</code>!
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                                    {BOX_PRESETS.map((b) => (
                                        <button
                                            key={b.id}
                                            type="button"
                                            onClick={() => {
                                                setSelectedBox(b.id);
                                                setBoxCreated(true);
                                                setTrapMode(null);
                                                appendTrace(`Stamped ${b.decl} -> box.getValue() = ${b.val}.`);
                                            }}
                                            className={`px-2.5 py-1 rounded border ${
                                                selectedBox === b.id
                                                    ? 'border-[#134E4A] bg-[#ECFDF5] text-[#047857] font-bold dark:bg-[#134E4A] dark:text-[#2DD4BF] dark:border-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            Box&lt;{b.type}&gt;
                                        </button>
                                    ))}
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setTrapMode('missingAngle');
                                        appendTrace(
                                            'TRAP: `Box b(10);` without `<int>` fails in classic C++! Use `Box<int> b(10);`.'
                                        );
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300"
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" /> Trap: Missing &lt;T&gt;
                                </button>
                            </div>

                            {trapMode === 'missingAngle' && (
                                <div className="mb-2.5 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-400/15 p-2 text-xs text-rose-800 dark:text-rose-300 font-mono">
                                    <b>Syntax Error:</b> Class templates require explicit <code>&lt;Type&gt;</code> (write{' '}
                                    <code>Box&lt;int&gt; b(10);</code>, not <code>Box b(10);</code>).
                                </div>
                            )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5">
                                    <div className="font-bold">{activeBox.decl}</div>
                                    <div className="mt-1">
                                        {boxCreated ? `box.getValue() -> ${activeBox.val}` : ''}
                                    </div>
                                </div>
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/60 dark:bg-[#0D181B] p-2.5">
                                    <div className="font-bold">2-Type Pair&lt;K, V&gt;</div>
                                    <div className="mt-1 text-[#475569] dark:text-[#94A3B8]">
                                        Pair&lt;string, int&gt;(&quot;Anshul&quot;, 98)
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Concept</th>
                                    <th className="px-3 py-1.5 font-semibold">Generic Programming Rule</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.item}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.item}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.detail}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Bottom Console */}
            <div className="mx-3 mb-3 rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-200 px-3 py-2">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#2DD4BF] mb-1">
                    <Terminal className="w-3.5 h-3.5" />
                    Real-Time Output
                </div>
                <div className="space-y-0.5 font-mono text-[11px] text-slate-300">
                    {traceLogs.map((log, i) => (
                        <div key={i} className="truncate">
                            <span className="text-slate-500 mr-1.5">&gt;</span>
                            {log}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
