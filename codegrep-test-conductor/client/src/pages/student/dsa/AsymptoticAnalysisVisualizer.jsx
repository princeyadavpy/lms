import React, { useState } from 'react';
import {
    Check,
    Copy,
    SlidersHorizontal,
    Terminal,
    TrendingUp,
} from 'lucide-react';

const TAB_CODES = {
    simplify: [
        '#include <iostream>',
        'using namespace std;',
        '',
        '// Exact steps: T(n) = 5n^2 + 100n + 9999',
        'long long work(long long n) {',
        '    long long ops = 0;',
        '    for (long long i = 0; i < 5 * n * n; i++) ops++; // 5n^2',
        '    for (long long j = 0; j < 100 * n; j++) ops++;   // + 100n',
        '    ops += 9999;                                      // + 9999',
        '    return ops; // Asymptotically simplifies to O(n^2)!',
        '}',
    ],
    race: [
        '#include <iostream>',
        '#include <cmath>',
        'using namespace std;',
        '',
        '// Growth Rate Hierarchy (Fastest -> Explodes)',
        '// O(1) < O(log N) < O(N) < O(N log N) < O(N^2) < O(2^N)',
        'void compareGrowth(int n) {',
        '    cout << "O(1): " << 1 << endl;',
        '    cout << "O(log N): " << log2(n) << endl;',
        '    cout << "O(N): " << n << endl;',
        '    cout << "O(N^2): " << 1LL * n * n << endl;',
        '    cout << "O(2^N): " << pow(2, n) << endl;',
        '}',
    ],
};

const QUICK_REF_ROWS = [
    {
        rule: 'Drop Lower Terms',
        example: '5n² + 100n + 9999 -> 5n²',
        why: 'At N = 10,000, n² accounts for 99.8% of total work',
    },
    {
        rule: 'Drop Leading Constant',
        example: '5n² -> O(n²)',
        why: 'Constants depend on compiler/CPU, not scaling curve',
    },
    {
        rule: 'Dominance Order',
        example: 'O(1) < O(log N) < O(N) < O(N log N) < O(N²) < O(2ⁿ)',
        why: 'Exponential O(2ⁿ) explodes even at N = 50',
    },
];

const N_PRESETS = [1, 10, 100, 1000, 10000];
const RACE_PRESETS = [5, 10, 20, 50];

export default function AsymptoticAnalysisVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('simplify');
    const [copied, setCopied] = useState(false);

    // Tab 1: Expression Simplifier
    const [nVal, setNVal] = useState(10000);
    const [dropLower, setDropLower] = useState(false);
    const [dropConst, setDropConst] = useState(false);

    // Tab 2: Growth Rate Race
    const [raceN, setRaceN] = useState(20);

    const [traceLogs, setTraceLogs] = useState([
        'Module 1.8 loaded: At N = 10,000, 5n^2 is 500,000,000 ops (99.8% of total!).',
        'Toggle Drop Lower-Order Terms & Drop Leading Constant to see asymptotic simplification.',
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
        if (tab === 'simplify') {
            appendTrace('Switched to Tab 1: Drop Constants & Lower Terms.');
        } else {
            appendTrace(`Switched to Tab 2: Growth Rate Race at N = ${raceN}.`);
        }
    };

    const termN2 = 5 * nVal * nVal;
    const termN1 = 100 * nVal;
    const termConst = 9999;
    const totalExact = termN2 + termN1 + termConst;
    const n2SharePct = ((termN2 / totalExact) * 100).toFixed(2);

    const simplifiedLabel = dropLower
        ? dropConst
            ? 'O(n²)'
            : '5n²'
        : dropConst
          ? 'n² + 100n + 9999'
          : '5n² + 100n + 9999';

    const raceRows = [
        {
            name: 'O(1)',
            ops: '1',
            raw: 1,
            speed: 'Instant',
            badge: 'bg-[#ECFDF5] text-[#047857] border-emerald-200 dark:bg-emerald-400/15 dark:text-emerald-300 dark:border-emerald-400/30',
        },
        {
            name: 'O(log N)',
            ops: Math.max(1, Math.round(Math.log2(raceN))).toLocaleString(),
            raw: Math.max(1, Math.round(Math.log2(raceN))),
            speed: 'Instant',
            badge: 'bg-[#ECFDF5] text-[#047857] border-emerald-200 dark:bg-emerald-400/15 dark:text-emerald-300 dark:border-emerald-400/30',
        },
        {
            name: 'O(N)',
            ops: raceN.toLocaleString(),
            raw: raceN,
            speed: 'Fast',
            badge: 'bg-teal-50 text-teal-800 border-teal-200 dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] dark:border-[#2DD4BF]/30',
        },
        {
            name: 'O(N log N)',
            ops: Math.round(raceN * Math.log2(raceN)).toLocaleString(),
            raw: Math.round(raceN * Math.log2(raceN)),
            speed: 'Moderate',
            badge: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30',
        },
        {
            name: 'O(N²)',
            ops: (raceN * raceN).toLocaleString(),
            raw: raceN * raceN,
            speed: raceN >= 50 ? 'Slow' : 'Moderate',
            badge: 'bg-amber-50 text-amber-800 border-amber-200 dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30',
        },
        {
            name: 'O(2ⁿ)',
            ops: Math.pow(2, raceN).toLocaleString(),
            raw: Math.pow(2, raceN),
            speed: raceN >= 20 ? 'Explodes / Timeout!' : 'Slow',
            badge: 'bg-rose-50 text-rose-700 border-rose-200 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30',
        },
    ];

    const activeCppLine = activeTab === 'simplify' ? (dropLower || dropConst ? 10 : 7) : 12;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 1.8
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('simplify')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'simplify'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <SlidersHorizontal className="w-3.5 h-3.5" />
                            1. Drop Constants &amp; Lower Terms (Simplification Rules)
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('race')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'race'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <TrendingUp className="w-3.5 h-3.5" />
                            2. Growth Rate Race at Large N (O(1) to O(2ⁿ))
                        </button>
                    </div>
                </div>
            </div>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS Reference Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ asymptotic_analysis.cpp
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
                            const isActive = activeCppLine === lineNum;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isActive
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
                        <span>{activeTab === 'simplify' ? simplifiedLabel : `N = ${raceN}`}</span>
                        <span className="text-[#2DD4BF]">
                            {activeTab === 'simplify' ? `${n2SharePct}% from n²` : `2^N = ${Math.pow(2, raceN).toLocaleString()}`}
                        </span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'simplify' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                            {/* Simplifier Expression Banner */}
                            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-3 flex flex-wrap items-center justify-between gap-2">
                                <div>
                                    <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                        Simplified Expression:
                                    </div>
                                    <div className="font-mono text-lg font-bold text-[#047857] dark:text-[#2DD4BF]">
                                        {simplifiedLabel}
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                        Dominance of 5n² at N = {nVal.toLocaleString()}:
                                    </div>
                                    <div className="font-mono text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {n2SharePct}%
                                    </div>
                                </div>
                            </div>

                            {/* 2 Toggle Switches */}
                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !dropLower;
                                        setDropLower(next);
                                        appendTrace(
                                            next
                                                ? 'Dropped lower-order terms (+100n + 9999) — negligible at large N.'
                                                : 'Restored lower-order terms (+100n + 9999).'
                                        );
                                    }}
                                    className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
                                        dropLower
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    {dropLower ? '✓ ' : ''}Drop Lower-Order Terms (+100n + 9999)
                                </button>

                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !dropConst;
                                        setDropConst(next);
                                        appendTrace(
                                            next
                                                ? 'Dropped leading constant (5 ×) -> Pure asymptotic class O(n²).'
                                                : 'Restored leading constant (5 ×).'
                                        );
                                    }}
                                    className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
                                        dropConst
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    {dropConst ? '✓ ' : ''}Drop Leading Constant (5 ×)
                                </button>
                            </div>

                            {/* N Presets + Slider */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {N_PRESETS.map((preset) => (
                                        <button
                                            key={preset}
                                            type="button"
                                            onClick={() => {
                                                setNVal(preset);
                                                const share = (
                                                    ((5 * preset * preset) /
                                                        (5 * preset * preset + 100 * preset + 9999)) *
                                                    100
                                                ).toFixed(2);
                                                appendTrace(`N = ${preset.toLocaleString()} -> 5n^2 share = ${share}%.`);
                                            }}
                                            className={`font-mono text-xs px-2.5 py-1 rounded-lg border ${
                                                nVal === preset
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            N={preset.toLocaleString()}
                                        </button>
                                    ))}
                                </div>
                                <input
                                    type="range"
                                    min={1}
                                    max={10000}
                                    value={nVal}
                                    onChange={(e) => setNVal(Number(e.target.value))}
                                    className="w-36 accent-[#134E4A] dark:accent-[#2DD4BF] cursor-pointer"
                                />
                            </div>

                            {/* Term Breakdown Cards */}
                            <div className="grid grid-cols-3 gap-2">
                                <div className="rounded-xl border border-emerald-300 dark:border-emerald-400/30 bg-[#ECFDF5] dark:bg-emerald-400/15 p-2.5">
                                    <div className="text-[10px] font-mono text-[#047857] dark:text-emerald-300">
                                        {dropConst ? 'n² (Constant Dropped)' : '5n² (Dominant)'}
                                    </div>
                                    <div className="font-mono text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {termN2.toLocaleString()}
                                    </div>
                                    <div className="text-[10px] font-mono text-[#047857] dark:text-emerald-300">
                                        {n2SharePct}% of work
                                    </div>
                                </div>

                                <div
                                    className={`rounded-xl border p-2.5 transition-opacity ${
                                        dropLower
                                            ? 'opacity-40 border-slate-200 dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416]'
                                            : 'border-amber-200 dark:border-amber-400/30 bg-amber-50 dark:bg-amber-400/15'
                                    }`}
                                >
                                    <div className="text-[10px] font-mono text-amber-800 dark:text-amber-300">
                                        + 100n
                                    </div>
                                    <div className="font-mono text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {termN1.toLocaleString()}
                                    </div>
                                    <div className="text-[10px] font-mono text-amber-700 dark:text-amber-300">
                                        {((termN1 / totalExact) * 100).toFixed(2)}%
                                    </div>
                                </div>

                                <div
                                    className={`rounded-xl border p-2.5 transition-opacity ${
                                        dropLower
                                            ? 'opacity-40 border-slate-200 dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416]'
                                            : 'border-slate-200 dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416]'
                                    }`}
                                >
                                    <div className="text-[10px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                        + 9999
                                    </div>
                                    <div className="font-mono text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {termConst.toLocaleString()}
                                    </div>
                                    <div className="text-[10px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                        {((termConst / totalExact) * 100).toFixed(2)}%
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                            {/* N Multiplier */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                    Select Input Size N to Race Growth Curves:
                                </span>
                                <div className="flex items-center gap-1.5">
                                    {RACE_PRESETS.map((preset) => (
                                        <button
                                            key={preset}
                                            type="button"
                                            onClick={() => {
                                                setRaceN(preset);
                                                appendTrace(
                                                    `Growth Race at N = ${preset}: O(log N)=${Math.max(1, Math.round(Math.log2(preset)))}, O(N^2)=${(preset * preset).toLocaleString()}, O(2^N)=${Math.pow(2, preset).toLocaleString()}.`
                                                );
                                            }}
                                            className={`font-mono text-xs px-3 py-1 rounded-lg border ${
                                                raceN === preset
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            N = {preset}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Race Bars */}
                            <div className="space-y-2">
                                {raceRows.map((row) => {
                                    const logWidth = Math.min(
                                        100,
                                        Math.max(5, Math.round((Math.log10(row.raw + 1) / Math.log10(Math.pow(2, 50) + 1)) * 100))
                                    );
                                    return (
                                        <div
                                            key={row.name}
                                            className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0B1416] p-2"
                                        >
                                            <div className="flex items-center justify-between text-xs mb-1">
                                                <span className="font-mono font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                                    {row.name}
                                                </span>
                                                <div className="flex items-center gap-2">
                                                    <span className="font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                                        {row.ops} ops
                                                    </span>
                                                    <span
                                                        className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${row.badge}`}
                                                    >
                                                        {row.speed}
                                                    </span>
                                                </div>
                                            </div>
                                            <div className="w-full h-1.5 rounded-full bg-slate-200 dark:bg-[#1E2E33] overflow-hidden">
                                                <div
                                                    className={`h-full rounded-full transition-all duration-300 ${
                                                        row.speed.includes('Explodes')
                                                            ? 'bg-rose-500'
                                                            : row.speed === 'Instant'
                                                              ? 'bg-[#047857] dark:bg-[#2DD4BF]'
                                                              : 'bg-amber-500'
                                                    }`}
                                                    style={{ width: `${logWidth}%` }}
                                                />
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Rule</span>
                            <span className="col-span-4">Example</span>
                            <span className="col-span-5">Why It Works</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.rule} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.rule}
                                    </span>
                                    <span className="col-span-4 font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        {row.example}
                                    </span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">{row.why}</span>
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
                            &gt;_ DSA Module 1.8 Asymptotic Analysis Trace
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
