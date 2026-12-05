import React, { useState } from 'react';
import {
    Check,
    Copy,
    Cpu,
    ShieldCheck,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    stability: [
        '#include <algorithm>',
        'using namespace std;',
        '',
        'struct Card { int grade; char name; };',
        '// Input: (5, A), (3, B), (5, C), (2, D)',
        '// Stable Sort (Merge / Insertion):',
        '//   -> (2, D), (3, B), (5, A), (5, C)  // A stays BEFORE C!',
        '// Unstable Sort (Selection / Quick):',
        '//   -> (2, D), (3, B), (5, C), (5, A)  // C jumped ahead of A!',
    ],
    inplace: [
        '#include <vector>',
        'using namespace std;',
        '',
        '// In-Place O(1) Aux: Insertion / Heap / Quick (O(log N) stack)',
        'void sortInPlace(vector<int>& a) { /* mutates a directly */ }',
        '',
        '// Out-of-Place O(N) Aux: Merge Sort / Counting Sort',
        'void mergeSort(vector<int>& a) {',
        '    vector<int> temp(a.size()); // Allocates N extra RAM!',
        '}',
    ],
};

const QUICK_REF_ROWS = [
    {
        algo: 'Insertion / Merge Sort',
        stable: 'Stable ✓',
        inplace: 'Insertion: In-Place | Merge: O(N) RAM',
    },
    {
        algo: 'Quick / Selection / Heap',
        stable: 'Unstable ✗',
        inplace: 'In-Place (O(log N) / O(1) RAM)',
    },
];

export default function SortingStabilityInPlaceVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('stability');
    const [copied, setCopied] = useState(false);
    const [stableMode, setStableMode] = useState(true);
    const [ramMode, setRamMode] = useState('inplace'); // 'inplace' | 'outplace'

    const [traceLogs, setTraceLogs] = useState([
        'Tagged Cards: [(5, A), (3, B), (5, C), (2, D)].',
        'Toggle Stable vs. Unstable Sort to watch (5, A) vs (5, C) tie-breaking!',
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

    const sortedCards = stableMode
        ? [
              { g: 2, n: 'D' },
              { g: 3, n: 'B' },
              { g: 5, n: 'A' },
              { g: 5, n: 'C' },
          ]
        : [
              { g: 2, n: 'D' },
              { g: 3, n: 'B' },
              { g: 5, n: 'C' },
              { g: 5, n: 'A' },
          ];

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 7.11
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => {
                                setActiveTab('stability');
                                appendTrace('Switched to Tab 1: Stability (Keeping Equal Keys in Original Order).');
                            }}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'stability'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <ShieldCheck className="w-3.5 h-3.5" />
                            1. Stability (Keeping Equal Keys in Original Order)
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setActiveTab('inplace');
                                appendTrace('Switched to Tab 2: In-Place vs. Out-of-Place RAM.');
                            }}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'inplace'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Cpu className="w-3.5 h-3.5" />
                            2. In-Place vs. Out-of-Place RAM
                        </button>
                    </div>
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
                                &gt;_ stability_inplace.cpp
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
                            const isActive =
                                activeTab === 'stability'
                                    ? stableMode
                                        ? lineNum === 7
                                        : lineNum === 9
                                    : ramMode === 'inplace'
                                      ? lineNum === 5
                                      : lineNum === 9;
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
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'stability' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setStableMode(true);
                                        appendTrace('Stable Sort: (5, A) stayed BEFORE (5, C)!');
                                    }}
                                    className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                        stableMode
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    Stable Sort (Merge / Insertion)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setStableMode(false);
                                        appendTrace('Unstable Sort: Long-range swap flipped (5, C) ahead of (5, A)!');
                                    }}
                                    className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                        !stableMode
                                            ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    Unstable Sort (Selection / Quick)
                                </button>
                            </div>

                            <div className="grid grid-cols-4 gap-2">
                                {sortedCards.map((c, idx) => {
                                    const isTie = c.g === 5;
                                    return (
                                        <div
                                            key={`card-${idx}`}
                                            className={`rounded-xl border p-2.5 text-center font-mono ${
                                                isTie
                                                    ? stableMode
                                                        ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                        : 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300'
                                                    : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                            }`}
                                        >
                                            <div className="text-base font-bold">({c.g}, {c.n})</div>
                                            <div className="text-[10px] opacity-75">pos {idx}</div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setRamMode('inplace');
                                        appendTrace('In-Place: Modifies input array directly with O(1) / O(log N) extra RAM.');
                                    }}
                                    className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                        ramMode === 'inplace'
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    In-Place (O(1) Extra RAM)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setRamMode('outplace');
                                        appendTrace('Out-of-Place: Allocates separate O(N) helper array in Heap RAM.');
                                    }}
                                    className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                        ramMode === 'outplace'
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    Out-of-Place (O(N) Copy Array)
                                </button>
                            </div>

                            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-3 font-mono text-xs">
                                {ramMode === 'inplace'
                                    ? 'Auxiliary RAM: 1 temp swap variable -> O(1) extra space!'
                                    : 'Auxiliary RAM: temp[0..N-1] copy buffer -> O(N) extra space!'}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Algorithms</span>
                            <span className="col-span-3">Stability</span>
                            <span className="col-span-5">Extra Space</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.algo} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.algo}
                                    </span>
                                    <span className="col-span-3 font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        {row.stable}
                                    </span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">{row.inplace}</span>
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
                            &gt;_ DSA Module 7.11 Stability &amp; In-Place Trace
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
