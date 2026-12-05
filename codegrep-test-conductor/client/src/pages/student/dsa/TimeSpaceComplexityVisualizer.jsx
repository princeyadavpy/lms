import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Clock,
    Copy,
    Cpu,
    Laptop,
    Smartphone,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    time: [
        '#include <iostream>',
        'using namespace std;',
        '',
        '// 1) O(1) - Direct Formula',
        'int sumFormula(int n) { return n * (n + 1) / 2; }',
        '',
        '// 2) O(N) - Single Loop',
        'int sumLoop(int n) {',
        '    int s = 0;',
        '    for (int i = 1; i <= n; i++) s += i; // N ops',
        '    return s;',
        '}',
        '',
        '// 3) O(N^2) - Nested Loop',
        'int countPairs(int n) {',
        '    int c = 0;',
        '    for (int i = 0; i < n; i++)',
        '        for (int j = 0; j < n; j++) c++;    // N * N ops',
        '    return c;',
        '}',
    ],
    space: [
        '#include <iostream>',
        '#include <vector>',
        'using namespace std;',
        '',
        '// A) O(1) Auxiliary Space (In-Place)',
        'int sumInPlace(const vector<int>& arr) {',
        '    int total = 0;                 // 1 fixed variable',
        '    for (int x : arr) total += x;',
        '    return total;',
        '}',
        '',
        '// B) O(N) Auxiliary Space (Copy Array)',
        'vector<int> copyArray(const vector<int>& arr) {',
        '    vector<int> copy(arr.size());  // N extra RAM cells',
        '    for (size_t i = 0; i < arr.size(); i++) copy[i] = arr[i];',
        '    return copy;',
        '}',
        '',
        '// C) O(N) Auxiliary Space (Recursion Call Stack)',
        'int fact(int n) {',
        '    if (n <= 1) return 1;',
        '    return n * fact(n - 1);        // N stack frames',
        '}',
    ],
};

const QUICK_REF_ROWS = [
    {
        aspect: 'What It Measures',
        time: 'Primitive operations executed as N grows',
        space: 'Extra (auxiliary) + input memory cells used',
    },
    {
        aspect: 'Why Hardware-Free',
        time: 'Counts steps, not CPU seconds (PC vs Phone)',
        space: 'Counts variables/frames/arrays, not clock speed',
    },
    {
        aspect: 'Classic Trade-Off',
        time: 'Precomputing / caching makes lookup O(1)',
        space: 'Costs O(N) extra RAM to store the cache',
    },
    {
        aspect: 'Hidden Cost Trap',
        time: 'Nested loops multiply: N × N = O(N²)',
        space: 'Recursion uses O(N) stack frames even with 0 arrays',
    },
];

export default function TimeSpaceComplexityVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('time');
    const [copied, setCopied] = useState(false);

    // Tab 1: Time Complexity state
    const [nValue, setNValue] = useState(6);
    const [selectedPattern, setSelectedPattern] = useState('nested'); // 'constant' | 'linear' | 'nested'
    const [secondsTrap, setSecondsTrap] = useState(false);

    // Tab 2: Space Complexity state
    const [spaceN, setSpaceN] = useState(5);
    const [spaceMode, setSpaceMode] = useState('inplace'); // 'inplace' | 'copy' | 'recursion'

    const [traceLogs, setTraceLogs] = useState([
        'Module 1.5 loaded: Adjust N (1-10) to compare O(1), O(N), and O(N^2) operation ticks.',
        'Operations stay identical across every CPU — only seconds differ!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
        if (onLog) onLog(msg);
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
        setSecondsTrap(false);
        if (tab === 'time') {
            appendTrace('Switched to Tab 1: Time Complexity (Counting Operations, Not Seconds).');
        } else {
            appendTrace('Switched to Tab 2: Space Complexity (Auxiliary RAM + Input RAM).');
        }
    };

    const opsConstant = 1;
    const opsLinear = nValue;
    const opsNested = nValue * nValue;

    const activeCppLine =
        activeTab === 'time'
            ? selectedPattern === 'constant'
                ? 5
                : selectedPattern === 'linear'
                  ? 10
                  : 18
            : spaceMode === 'inplace'
              ? 7
              : spaceMode === 'copy'
                ? 14
                : 22;

    const errorLine = activeTab === 'time' && secondsTrap ? 18 : null;

    const gamingPcMs = (opsNested * 0.0002).toFixed(4);
    const oldPhoneMs = (opsNested * 0.045).toFixed(3);

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 1.5
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('time')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'time'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Clock className="w-3.5 h-3.5" />
                            1. Time Complexity (Counting Operations, Not Seconds)
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('space')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'space'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Cpu className="w-3.5 h-3.5" />
                            2. Space Complexity (Auxiliary RAM + Input RAM)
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
                                &gt;_ time_space_complexity.cpp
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
                            const isActive = !isError && activeCppLine === lineNum;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isError
                                            ? {
                                                  backgroundColor: 'rgba(244, 63, 94, 0.16)',
                                                  borderLeft: '3px solid #FB7185',
                                              }
                                            : isActive
                                              ? {
                                                    backgroundColor: 'rgba(45, 212, 191, 0.14)',
                                                    borderLeft: '3px solid #2DD4BF',
                                                }
                                              : { borderLeft: '3px solid transparent' }
                                    }
                                    className="flex items-start px-3 py-0.5"
                                >
                                    <span className="w-6 shrink-0 select-none text-right pr-3 text-slate-500">
                                        {lineNum}
                                    </span>
                                    <span className="whitespace-pre text-slate-200">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="px-3 py-2 bg-[#111E22] border-t border-[#1E2E33] flex items-center justify-between text-[11px] font-mono text-slate-400">
                        <span>{activeTab === 'time' ? 'Time = Operation Count' : 'Space = Input + Auxiliary'}</span>
                        <span className="text-[#2DD4BF]">
                            {activeTab === 'time' ? `N = ${nValue}` : `N = ${spaceN}`}
                        </span>
                    </div>
                </div>

                {/* Right Column: Interactive Playground + Reference Table */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'time' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                            {/* Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-3">
                                    <label
                                        htmlFor="time-n-slider"
                                        className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                                    >
                                        Input Size <span className="font-mono text-[#047857] dark:text-[#2DD4BF]">N = {nValue}</span>
                                    </label>
                                    <input
                                        id="time-n-slider"
                                        type="range"
                                        min={1}
                                        max={10}
                                        value={nValue}
                                        onChange={(e) => {
                                            const next = Number(e.target.value);
                                            setNValue(next);
                                            appendTrace(
                                                `N = ${next} -> O(1): 1 op | O(N): ${next} ops | O(N^2): ${next * next} ops.`
                                            );
                                        }}
                                        className="w-32 accent-[#134E4A] dark:accent-[#2DD4BF] cursor-pointer"
                                    />
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !secondsTrap;
                                        setSecondsTrap(next);
                                        appendTrace(
                                            next
                                                ? `TRAP DEMO: Gaming PC (${gamingPcMs} ms) vs Old Phone (${oldPhoneMs} ms) — both still ran ${opsNested} ops!`
                                                : 'Closed "Why Seconds Lie" hardware comparison.'
                                        );
                                    }}
                                    className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
                                        secondsTrap
                                            ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] hover:bg-slate-50 dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    {secondsTrap ? 'Hide "Why Seconds Lie" Trap' : '"Why Seconds Lie" Trap'}
                                </button>
                            </div>

                            {/* Live Operation Tick Counter Cards */}
                            <div className="space-y-2.5">
                                {[
                                    {
                                        key: 'constant',
                                        title: 'Direct Formula — O(1)',
                                        desc: 'n * (n + 1) / 2',
                                        ops: opsConstant,
                                        maxOps: 100,
                                        badgeClass:
                                            'bg-[#ECFDF5] text-[#047857] border-emerald-200 dark:bg-emerald-400/15 dark:text-emerald-300 dark:border-emerald-400/30',
                                        barClass: 'bg-[#047857] dark:bg-[#2DD4BF]',
                                    },
                                    {
                                        key: 'linear',
                                        title: 'Single Loop — O(N)',
                                        desc: `for (i = 1..${nValue})`,
                                        ops: opsLinear,
                                        maxOps: 100,
                                        badgeClass:
                                            'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30',
                                        barClass: 'bg-amber-500 dark:bg-amber-400',
                                    },
                                    {
                                        key: 'nested',
                                        title: 'Nested Loop — O(N²)',
                                        desc: `for (i = 0..${nValue - 1}) for (j = 0..${nValue - 1})`,
                                        ops: opsNested,
                                        maxOps: 100,
                                        badgeClass:
                                            'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30',
                                        barClass: 'bg-rose-500 dark:bg-rose-400',
                                    },
                                ].map((item) => {
                                    const isSelected = selectedPattern === item.key;
                                    const pct = Math.max(4, Math.min(100, Math.round((item.ops / item.maxOps) * 100)));
                                    return (
                                        <button
                                            key={item.key}
                                            type="button"
                                            onClick={() => {
                                                setSelectedPattern(item.key);
                                                appendTrace(
                                                    `Selected ${item.title}: ${item.ops} operation${item.ops === 1 ? '' : 's'} at N = ${nValue}.`
                                                );
                                            }}
                                            className={`w-full text-left rounded-xl border p-2.5 transition-all ${
                                                isSelected
                                                    ? 'border-[#134E4A] bg-teal-50/40 dark:border-[#2DD4BF] dark:bg-[#0D181B]'
                                                    : 'border-[#E2E8F0] bg-slate-50/50 hover:bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                            }`}
                                        >
                                            <div className="flex items-center justify-between gap-2 mb-1.5">
                                                <div>
                                                    <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                                        {item.title}
                                                    </span>
                                                    <span className="ml-2 font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                                        {item.desc}
                                                    </span>
                                                </div>
                                                <span
                                                    className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded-full border ${item.badgeClass}`}
                                                >
                                                    {item.ops} {item.ops === 1 ? 'tick' : 'ticks'}
                                                </span>
                                            </div>
                                            <div className="w-full h-2 rounded-full bg-slate-200 dark:bg-[#1E2E33] overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full transition-all duration-300 ${item.barClass}`}
                                                    style={{ width: `${pct}%` }}
                                                />
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* "Why Seconds Lie" Hardware Comparison */}
                            {secondsTrap && (
                                <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-3 space-y-2">
                                    <div className="text-xs font-bold text-rose-700 dark:text-rose-300">
                                        Why Seconds Lie: Same O(N²) Algorithm, Two Devices (N = {nValue})
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                        <div className="rounded-lg bg-white dark:bg-[#0D181B] border border-rose-200 dark:border-[#1E2E33] p-2.5 flex items-center gap-2.5">
                                            <Laptop className="w-5 h-5 text-[#047857] dark:text-[#2DD4BF] shrink-0" />
                                            <div>
                                                <div className="text-[11px] font-semibold">Fast Gaming PC (5.0 GHz)</div>
                                                <div className="font-mono text-xs text-[#047857] dark:text-[#2DD4BF]">
                                                    {gamingPcMs} ms • {opsNested} ops
                                                </div>
                                            </div>
                                        </div>
                                        <div className="rounded-lg bg-white dark:bg-[#0D181B] border border-rose-200 dark:border-[#1E2E33] p-2.5 flex items-center gap-2.5">
                                            <Smartphone className="w-5 h-5 text-amber-600 dark:text-amber-300 shrink-0" />
                                            <div>
                                                <div className="text-[11px] font-semibold">Old Budget Phone (1.2 GHz)</div>
                                                <div className="font-mono text-xs text-amber-700 dark:text-amber-300">
                                                    {oldPhoneMs} ms • {opsNested} ops
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                    <p className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                        Wall-clock milliseconds change with CPU speed and background apps, but the{' '}
                                        <span className="font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                            operation count ({opsNested})
                                        </span>{' '}
                                        is identical everywhere!
                                    </p>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                            {/* Space Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-3">
                                    <label
                                        htmlFor="space-n-slider"
                                        className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]"
                                    >
                                        Array / Depth <span className="font-mono text-[#047857] dark:text-[#2DD4BF]">N = {spaceN}</span>
                                    </label>
                                    <input
                                        id="space-n-slider"
                                        type="range"
                                        min={1}
                                        max={8}
                                        value={spaceN}
                                        onChange={(e) => {
                                            const next = Number(e.target.value);
                                            setSpaceN(next);
                                            appendTrace(`Space RAM updated for N = ${next}.`);
                                        }}
                                        className="w-32 accent-[#134E4A] dark:accent-[#2DD4BF] cursor-pointer"
                                    />
                                </div>

                                <div className="flex flex-wrap items-center gap-1.5">
                                    {[
                                        { id: 'inplace', label: 'O(1) In-Place Sum' },
                                        { id: 'copy', label: 'O(N) Copy Array' },
                                        { id: 'recursion', label: 'O(N) Call Stack' },
                                    ].map((mode) => (
                                        <button
                                            key={mode.id}
                                            type="button"
                                            onClick={() => {
                                                setSpaceMode(mode.id);
                                                appendTrace(`Space mode: ${mode.label} (N = ${spaceN}).`);
                                            }}
                                            className={`text-xs px-2.5 py-1 rounded-lg border font-medium transition-colors ${
                                                spaceMode === mode.id
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : 'bg-white text-[#475569] border-[#E2E8F0] hover:bg-slate-50 dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {mode.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Visual RAM Grid */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {/* Input Space */}
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-3">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                            Input Space
                                        </span>
                                        <span className="font-mono text-[11px] px-2 py-0.5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                            {spaceMode === 'recursion' ? '1 int param' : `${spaceN} cells`}
                                        </span>
                                    </div>
                                    {spaceMode === 'recursion' ? (
                                        <div className="p-2.5 rounded-lg border border-slate-200 dark:border-[#1E2E33] bg-white dark:bg-[#111E22] font-mono text-xs">
                                            int n = {spaceN}
                                        </div>
                                    ) : (
                                        <div className="grid grid-cols-4 gap-1.5">
                                            {Array.from({ length: spaceN }).map((_, idx) => (
                                                <div
                                                    key={`in-${idx}`}
                                                    className="rounded-lg border border-slate-200 dark:border-[#1E2E33] bg-white dark:bg-[#111E22] py-1.5 text-center font-mono text-[11px]"
                                                >
                                                    arr[{idx}]
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>

                                {/* Auxiliary (Extra) Space */}
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-3">
                                    <div className="flex items-center justify-between mb-2">
                                        <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                            Auxiliary (Extra) Space
                                        </span>
                                        <span
                                            className={`font-mono text-[11px] font-bold px-2 py-0.5 rounded border ${
                                                spaceMode === 'inplace'
                                                    ? 'bg-[#ECFDF5] text-[#047857] border-emerald-200 dark:bg-emerald-400/15 dark:text-emerald-300 dark:border-emerald-400/30'
                                                    : 'bg-amber-50 text-amber-700 border-amber-200 dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30'
                                            }`}
                                        >
                                            {spaceMode === 'inplace'
                                                ? 'O(1) — 1 var'
                                                : spaceMode === 'copy'
                                                  ? `O(N) — ${spaceN} cells`
                                                  : `O(N) — ${spaceN} frames`}
                                        </span>
                                    </div>

                                    {spaceMode === 'inplace' && (
                                        <div className="rounded-lg border border-emerald-300 dark:border-emerald-400/30 bg-[#ECFDF5] dark:bg-emerald-400/15 p-2.5 font-mono text-xs text-[#047857] dark:text-emerald-300">
                                            int total = 0; // Always 1 cell regardless of N!
                                        </div>
                                    )}

                                    {spaceMode === 'copy' && (
                                        <div className="grid grid-cols-4 gap-1.5">
                                            {Array.from({ length: spaceN }).map((_, idx) => (
                                                <div
                                                    key={`aux-${idx}`}
                                                    className="rounded-lg border border-amber-300 dark:border-amber-400/30 bg-amber-50 dark:bg-amber-400/15 py-1.5 text-center font-mono text-[11px] text-amber-800 dark:text-amber-300"
                                                >
                                                    copy[{idx}]
                                                </div>
                                            ))}
                                        </div>
                                    )}

                                    {spaceMode === 'recursion' && (
                                        <div className="space-y-1 max-h-36 overflow-y-auto">
                                            {Array.from({ length: spaceN }).map((_, idx) => {
                                                const arg = spaceN - idx;
                                                return (
                                                    <div
                                                        key={`frame-${arg}`}
                                                        className="rounded-md border border-amber-300 dark:border-amber-400/30 bg-amber-50 dark:bg-amber-400/15 px-2.5 py-1 font-mono text-[11px] text-amber-800 dark:text-amber-300 flex justify-between"
                                                    >
                                                        <span>fact({arg})</span>
                                                        <span>frame #{idx + 1}</span>
                                                    </div>
                                                );
                                            })}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Compact Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Aspect</span>
                            <span className="col-span-4">Time Complexity</span>
                            <span className="col-span-5">Space Complexity</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.aspect} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.aspect}
                                    </span>
                                    <span className="col-span-4 text-[#047857] dark:text-[#2DD4BF]">{row.time}</span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">{row.space}</span>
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
                            &gt;_ DSA Module 1.5 Time &amp; Space Complexity Trace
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
}
