import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Gift,
    Package,
    Sparkles,
    Terminal,
    Zap,
} from 'lucide-react';

const TAB_CODES = {
    cpp17: [
        '// 1. Structured Bindings (no .first / .second!)',
        'auto [name, score] = make_pair("Anshul"s, 96);',
        '',
        '// 2. std::optional<string> (safe nullable gift box)',
        'optional<string> findUser(int id) {',
        '    if (id == 101) return "Anshul";',
        '    return nullopt;',
        '}',
        'cout << findUser(999).value_or("Guest"); // Safe!',
        '',
        '// 3. if constexpr (erases unused branch at compile time)',
        'if constexpr (is_integral_v<T>) return x * 2;',
    ],
    cpp20: [
        '#include <concepts>',
        '#include <ranges>',
        '',
        '// 1. C++20 Concept Gatekeeper',
        'template <std::integral T>',
        'T add(T a, T b) { return a + b; }',
        '',
        '// 2. C++20 Ranges Lazy Pipe Pipeline',
        'auto res = nums | views::filter([](int x){ return x % 2 == 0; })',
        '                | views::transform([](int x){ return x * x; });',
    ],
};

const QUICK_REF_ROWS = [
    { feat: 'auto [a, b]', ver: 'C++17', detail: 'Unpacks pair/tuple/struct; use `auto& [a, b]` to mutate original!' },
    { feat: 'std::optional<T>', ver: 'C++17', detail: 'Explicitly represents a value or `std::nullopt`; read via `.value_or()`' },
    { feat: 'if constexpr', ver: 'C++17', detail: 'Discards untaken template branch at compile time' },
    { feat: 'concept', ver: 'C++20', detail: 'Clean compile-time type constraint (`std::integral T`)' },
    { feat: 'std::views |', ver: 'C++20', detail: 'Lazy, zero-allocation filter/transform pipeline' },
];

const RANGE_INPUT = [1, 2, 3, 4, 5, 6];

export default function CppModernFeaturesVisualizer() {
    const [activeTab, setActiveTab] = useState('cpp17'); // 'cpp17' | 'cpp20'
    const [copied, setCopied] = useState(false);

    // Tab 1: C++17 Switches
    const [cpp17Feature, setCpp17Feature] = useState('bindings'); // 'bindings' | 'optional' | 'constexpr'
    const [lookupId, setLookupId] = useState(101);
    const [constexprType, setConstexprType] = useState('int'); // 'int' | 'string'

    // Tab 2: C++20 Playgrounds
    const [rangeStage, setRangeStage] = useState(2); // 0: raw, 1: filtered, 2: transformed
    const [conceptInput, setConceptInput] = useState('int'); // 'int' | 'str'

    const [trapMode, setTrapMode] = useState(null); // null | 'emptyOpt' | 'copyBinding'

    const [traceLogs, setTraceLogs] = useState([
        'Modern C++17/20 Upgrades loaded. Try Structured Bindings, std::optional, or C++20 Ranges!',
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

    const activeLine = trapMode === 'emptyOpt' ? 9 : trapMode === 'copyBinding' ? 2 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Pill Bar (2 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 12.5
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('cpp17');
                            setTrapMode(null);
                            appendTrace('Switched to C++17 Everyday Upgrades.');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                            activeTab === 'cpp17'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Sparkles className="w-3.5 h-3.5" />
                        1. C++17 Upgrades (Structured Bindings, std::optional, if constexpr)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('cpp20');
                            setTrapMode(null);
                            appendTrace('Switched to C++20 Superpowers (Concepts & Ranges).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                            activeTab === 'cpp20'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Zap className="w-3.5 h-3.5" />
                        2. C++20 Superpowers (Concepts &amp; Ranges Pipeline)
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ modern_cpp17_20.cpp</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B1416] text-[#2DD4BF] border border-[#1E2E33]">
                                C++20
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
                            return (
                                <div
                                    key={lineNum}
                                    style={
                                        isError
                                            ? { backgroundColor: 'rgba(244, 63, 94, 0.18)', borderLeft: '3px solid #F43F5E' }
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
                    {activeTab === 'cpp17' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            {/* Feature Switcher */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="inline-flex rounded-lg p-0.5 bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] text-xs font-mono">
                                    {[
                                        { id: 'bindings', label: 'Structured Bindings' },
                                        { id: 'optional', label: 'std::optional' },
                                        { id: 'constexpr', label: 'if constexpr' },
                                    ].map((f) => (
                                        <button
                                            key={f.id}
                                            type="button"
                                            onClick={() => {
                                                setCpp17Feature(f.id);
                                                setTrapMode(null);
                                            }}
                                            className={`px-2.5 py-1 rounded ${
                                                cpp17Feature === f.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] font-bold'
                                                    : 'text-slate-600 dark:text-slate-300'
                                            }`}
                                        >
                                            {f.label}
                                        </button>
                                    ))}
                                </div>

                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setCpp17Feature('optional');
                                            setLookupId(999);
                                            setTrapMode('emptyOpt');
                                            appendTrace('TRAP: `*findUser(999)` on std::nullopt throws std::bad_optional_access / UB!');
                                        }}
                                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300"
                                    >
                                        <AlertTriangle className="w-3 h-3" /> *nullopt Trap
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setCpp17Feature('bindings');
                                            setTrapMode('copyBinding');
                                            appendTrace('TRAP: `auto [k, v]` copies by value! Use `auto& [k, v]` to mutate original map!');
                                        }}
                                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300"
                                    >
                                        <AlertTriangle className="w-3 h-3" /> Value Copy Trap
                                    </button>
                                </div>
                            </div>

                            {cpp17Feature === 'bindings' && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                                    <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] p-2.5">
                                        <div className="text-[10px] uppercase text-slate-500">Old C++98</div>
                                        <div className="mt-1">pair.first → &quot;Anshul&quot;</div>
                                        <div>pair.second → 96</div>
                                    </div>
                                    <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5">
                                        <div className="text-[10px] uppercase font-bold">Modern C++17</div>
                                        <div className="mt-1 font-bold">name = &quot;Anshul&quot;</div>
                                        <div className="font-bold">score = 96</div>
                                    </div>
                                </div>
                            )}

                            {cpp17Feature === 'optional' && (
                                <>
                                    <div className="flex items-center gap-1.5 mb-2.5 text-xs font-mono">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setLookupId(101);
                                                setTrapMode(null);
                                                appendTrace('findUser(101) -> Gift Box FULL: "Anshul" (.has_value() == true).');
                                            }}
                                            className={`px-2.5 py-1 rounded border ${
                                                lookupId === 101
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] font-bold dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            findUser(101)
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setLookupId(999);
                                                setTrapMode(null);
                                                appendTrace('findUser(999) -> std::nullopt (Empty Box). value_or("Guest") = "Guest"!');
                                            }}
                                            className={`px-2.5 py-1 rounded border ${
                                                lookupId === 999
                                                    ? 'border-amber-400 bg-amber-50 text-amber-800 font-bold dark:bg-amber-400/15 dark:text-amber-300'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            findUser(999)
                                        </button>
                                    </div>
                                    <div
                                        className={`rounded-lg border p-2.5 text-xs font-mono flex items-center gap-2 ${
                                            trapMode === 'emptyOpt'
                                                ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300'
                                                : lookupId === 101
                                                ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                : 'border-amber-400 bg-amber-50/70 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300'
                                        }`}
                                    >
                                        {lookupId === 101 ? <Gift className="w-4 h-4" /> : <Package className="w-4 h-4" />}
                                        {trapMode === 'emptyOpt'
                                            ? 'CRASH: *findUser(999) unwrapped an empty std::nullopt!'
                                            : lookupId === 101
                                            ? 'has_value() == true | value_or("Guest") -> "Anshul"'
                                            : 'std::nullopt (has_value() == false) | value_or("Guest") -> "Guest"'}
                                    </div>
                                </>
                            )}

                            {cpp17Feature === 'constexpr' && (
                                <>
                                    <div className="flex items-center gap-1.5 mb-2.5 text-xs font-mono">
                                        {['int', 'string'].map((t) => (
                                            <button
                                                key={t}
                                                type="button"
                                                onClick={() => {
                                                    setConstexprType(t);
                                                    appendTrace(`if constexpr with T=${t}: compiler erased the unused branch!`);
                                                }}
                                                className={`px-2.5 py-1 rounded border ${
                                                    constexprType === t
                                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] font-bold dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                        : 'border-[#E2E8F0] dark:border-[#1E2E33]'
                                                }`}
                                            >
                                                T = {t}
                                            </button>
                                        ))}
                                    </div>
                                    <div className="space-y-1 text-xs font-mono">
                                        <div
                                            className={`rounded border px-2.5 py-1.5 ${
                                                constexprType === 'int'
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] font-bold dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'opacity-40 line-through border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            if constexpr (is_integral_v&lt;T&gt;) return x * 2;
                                        </div>
                                        <div
                                            className={`rounded border px-2.5 py-1.5 ${
                                                constexprType === 'string'
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] font-bold dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'opacity-40 line-through border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            else return x + &quot;!&quot;;
                                        </div>
                                    </div>
                                </>
                            )}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            {/* Ranges Conveyor */}
                            <div className="mb-3 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                                    <div className="text-xs font-bold uppercase tracking-wider text-[#134E4A] dark:text-[#2DD4BF]">
                                        C++20 Ranges Lazy Pipeline (|)
                                    </div>
                                    <div className="flex items-center gap-1 text-[11px] font-mono">
                                        {[
                                            { s: 0, label: 'Raw' },
                                            { s: 1, label: 'views::filter(even)' },
                                            { s: 2, label: 'views::transform(x*x)' },
                                        ].map((st) => (
                                            <button
                                                key={st.s}
                                                type="button"
                                                onClick={() => setRangeStage(st.s)}
                                                className={`px-2 py-1 rounded border ${
                                                    rangeStage === st.s
                                                        ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] font-bold'
                                                        : 'border-[#E2E8F0] dark:border-[#1E2E33]'
                                                }`}
                                            >
                                                {st.label}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <div className="grid grid-cols-6 gap-1.5 font-mono text-xs">
                                    {RANGE_INPUT.map((n) => {
                                        const isEven = n % 2 === 0;
                                        const dimmed = rangeStage >= 1 && !isEven;
                                        const val = rangeStage === 2 && isEven ? n * n : n;
                                        return (
                                            <div
                                                key={n}
                                                className={`rounded-lg border p-2 text-center font-bold ${
                                                    dimmed
                                                        ? 'opacity-30 border-slate-300 dark:border-slate-700'
                                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                }`}
                                            >
                                                {val}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* C++20 Concept Gatekeeper */}
                            <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setConceptInput('int');
                                            appendTrace('add(10, 20): satisfies std::integral -> returns 30!');
                                        }}
                                        className={`px-2.5 py-1 rounded border ${
                                            conceptInput === 'int'
                                                ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] font-bold dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                : 'border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        add(10, 20)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setConceptInput('str');
                                            appendTrace('add("Hi", "Bro"): BLOCKED by std::integral concept with clean error!');
                                        }}
                                        className={`px-2.5 py-1 rounded border ${
                                            conceptInput === 'str'
                                                ? 'border-rose-400 bg-rose-50 text-rose-800 font-bold dark:bg-rose-400/15 dark:text-rose-300'
                                                : 'border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        add(&quot;Hi&quot;, &quot;Bro&quot;)
                                    </button>
                                </div>
                                <span
                                    className={
                                        conceptInput === 'int'
                                            ? 'text-[#047857] dark:text-[#2DD4BF] font-bold'
                                            : 'text-rose-600 dark:text-rose-300 font-bold'
                                    }
                                >
                                    {conceptInput === 'int'
                                        ? 'std::integral OK -> 30'
                                        : 'Blocked: const char* not integral!'}
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Feature</th>
                                    <th className="px-3 py-1.5 font-semibold">Std</th>
                                    <th className="px-3 py-1.5 font-semibold">Upgrade</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.feat}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.feat}</td>
                                        <td className="px-3 py-1.5 font-mono text-[#134E4A] dark:text-[#2DD4BF]">{row.ver}</td>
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
