import React, { useState } from 'react';
import {
    AlertTriangle,
    Boxes,
    Check,
    Copy,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <vector>',
    '#include <algorithm>',
    'using namespace std;',
    '',
    'void bucketSort(vector<double>& a) {',
    '    int k = 5; vector<vector<double>> B(k);',
    '    for (double x : a) B[(int)(x * k)].push_back(x); // 1. Scatter',
    '    for (auto& bin : B) sort(bin.begin(), bin.end()); // 2. Sort bins',
    '    int idx = 0;',
    '    for (auto& bin : B) for (double x : bin) a[idx++] = x; // 3. Gather',
    '}',
];

const UNIFORM_ARR = [0.78, 0.17, 0.39, 0.26, 0.72, 0.94, 0.21, 0.12];
const SKEWED_ARR = [0.02, 0.11, 0.05, 0.18, 0.09, 0.14, 0.01, 0.16];

const QUICK_REF_ROWS = [
    {
        stage: '1. Scatter',
        detail: 'Place x into bucket floor(k × x)',
    },
    {
        stage: '2. Sort Bins',
        detail: 'Insertion Sort each small bucket',
    },
    {
        stage: '3. Gather',
        detail: 'Concatenate bins in order -> O(N + k) average (O(N²) if skewed!)',
    },
];

export default function BucketSortVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [stage, setStage] = useState(0); // 0: initial, 1: scattered, 2: sorted bins, 3: gathered
    const [skewTrap, setSkewTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Bucket Sort ready on 8 uniform decimals [0.78, 0.17, ...].',
        'Click Step Stage ▶ for Scatter -> Sort Bins -> Concatenate!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
        if (onLog) onLog(msg);
    };

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(CODE_LINES.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const source = skewTrap ? SKEWED_ARR : UNIFORM_ARR;
    const bins = Array.from({ length: 5 }, () => []);
    if (stage >= 1) {
        source.forEach((v) => {
            const idx = Math.min(4, Math.floor(v * 5));
            bins[idx].push(v);
        });
        if (stage >= 2) {
            bins.forEach((b) => b.sort((a, c) => a - c));
        }
    }
    const outputArr = stage === 3 ? bins.flat() : source;

    const handleStep = () => {
        const next = stage >= 3 ? 0 : stage + 1;
        setStage(next);
        if (next === 1) appendTrace('Stage 1 (Scatter): Placed each value into bin floor(5 × val).');
        else if (next === 2) appendTrace('Stage 2 (Sort Bins): Sorted each small bucket with Insertion Sort.');
        else if (next === 3) appendTrace('Stage 3 (Gather): Concatenated all 5 buckets -> Sorted!');
        else appendTrace('Reset Bucket Sort.');
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 7.9
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Boxes className="w-3.5 h-3.5" />
                        Bucket Sort (Scatter → Sort Bins → Gather)
                    </span>
                </div>
            </div>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ bucket_sort.cpp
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
                        {CODE_LINES.map((line, index) => {
                            const lineNum = index + 1;
                            const isActive =
                                (stage === 1 && lineNum === 7) ||
                                (stage === 2 && lineNum === 8) ||
                                (stage === 3 && lineNum === 10);
                            return (
                                <div
                                    key={lineNum}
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
                        <span>Stage: {stage} / 3</span>
                        <span className={skewTrap ? 'text-rose-400' : 'text-[#2DD4BF]'}>
                            {skewTrap ? 'Worst O(N²)' : 'Avg O(N + k)'}
                        </span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handleStep}
                                    className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <SkipForward className="w-3.5 h-3.5" />
                                    {stage >= 3 ? 'Restart' : 'Step Stage ▶'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setStage(0);
                                        setSkewTrap(false);
                                    }}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    const next = !skewTrap;
                                    setSkewTrap(next);
                                    setStage(1);
                                    appendTrace(
                                        next
                                            ? 'TRAP: Skewed input [0.02..0.18] — ALL 8 items landed in Bucket 0 -> O(N²)!'
                                            : 'Restored uniform distribution.'
                                    );
                                }}
                                className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border ${
                                    skewTrap
                                        ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                <AlertTriangle className="w-3.5 h-3.5" />
                                Skewed Input Trap
                            </button>
                        </div>

                        {/* Array */}
                        <div className="grid grid-cols-4 sm:grid-cols-8 gap-1.5">
                            {outputArr.map((v, idx) => (
                                <div
                                    key={`bk-${idx}-${v}`}
                                    className={`rounded-lg border py-1.5 text-center font-mono text-xs font-bold ${
                                        stage === 3
                                            ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                            : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                    }`}
                                >
                                    {v.toFixed(2)}
                                </div>
                            ))}
                        </div>

                        {/* 5 Range Buckets */}
                        <div className="grid grid-cols-5 gap-1.5">
                            {bins.map((b, i) => (
                                <div
                                    key={`bin-${i}`}
                                    className={`rounded-xl border p-2 min-h-[68px] text-center font-mono text-[10px] ${
                                        skewTrap && i === 0
                                            ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300'
                                            : b.length > 0
                                              ? 'border-amber-300 bg-amber-50/70 dark:border-amber-400/30 dark:bg-amber-400/10'
                                              : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                    }`}
                                >
                                    <div className="font-bold opacity-70 mb-1">
                                        [{(i * 0.2).toFixed(1)}–{((i + 1) * 0.2).toFixed(1)})
                                    </div>
                                    {b.map((v) => (
                                        <div key={v} className="font-bold">
                                            {v.toFixed(2)}
                                        </div>
                                    ))}
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Stage</span>
                            <span className="col-span-8">Operation</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.stage} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.stage}
                                    </span>
                                    <span className="col-span-8 text-[#475569] dark:text-[#94A3B8]">{row.detail}</span>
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
                            &gt;_ DSA Module 7.9 Bucket Sort Trace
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
