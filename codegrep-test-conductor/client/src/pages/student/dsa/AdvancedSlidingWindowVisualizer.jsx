import React, { useState } from 'react';
import {
    Check,
    Copy,
    MoveHorizontal,
    Play,
    RotateCcw,
    SlidersHorizontal,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    distinct: [
        'int longestKDistinct(const string& s, int K) {',
        '    unordered_map<char, int> freq;',
        '    int left = 0, best = 0;',
        '    for (int right = 0; right < (int)s.size(); right++) {',
        '        freq[s[right]]++; // Expand right',
        '        while ((int)freq.size() > K) {',
        '            if (--freq[s[left]] == 0) freq.erase(s[left]);',
        '            left++;       // Shrink left smoothly!',
        '        }',
        '        best = max(best, right - left + 1);',
        '    }',
        '    return best;',
        '}',
    ],
    subarraySum: [
        'int longestSubarraySumLE(vector<int>& nums, int K) {',
        '    int left = 0, sum = 0, best = 0;',
        '    for (int right = 0; right < (int)nums.size(); right++) {',
        '        sum += nums[right];',
        '        while (sum > K) sum -= nums[left++]; // Never resets right!',
        '        best = max(best, right - left + 1);',
        '    }',
        '    return best; // O(N) amortized!',
        '}',
    ],
};

const STR = 'eceba';
const DISTINCT_STEPS = [
    { l: 0, r: 0, freq: { e: 1 }, best: 1, msg: 'right=0 ("e"): freq={e:1}, distinct=1<=2, best=1.' },
    { l: 0, r: 1, freq: { e: 1, c: 1 }, best: 2, msg: 'right=1 ("c"): freq={e:1,c:1}, distinct=2<=2, best=2.' },
    { l: 0, r: 2, freq: { e: 2, c: 1 }, best: 3, msg: 'right=2 ("e"): freq={e:2,c:1}, distinct=2<=2, best=3 ("ece")!' },
    { l: 3, r: 3, freq: { b: 1, e: 1 }, best: 3, msg: 'right=3 ("b"): distinct=3 > 2 -> shrunk left until "eb" (len 2).' },
    { l: 4, r: 4, freq: { a: 1, b: 1 }, best: 3, msg: 'right=4 ("a"): distinct=3 > 2 -> shrunk left to "ba". Max len = 3!' },
];

const NUMS = [3, 1, 2, 7, 4, 2, 1, 1, 5];
const SUM_STEPS = [
    { l: 0, r: 0, sum: 3, best: 1, msg: 'r=0 (3): sum=3 <= 8, len=1.' },
    { l: 0, r: 2, sum: 6, best: 3, msg: 'r=2 ([3,1,2]): sum=6 <= 8, best=3.' },
    { l: 2, r: 3, sum: 9, best: 3, msg: 'r=3 (+7 -> sum=13 > 8): shrank left to 2 ([2,7] -> still 9), then l=3 ([7], sum=7).' },
    { l: 4, r: 7, sum: 8, best: 4, msg: 'r=7 ([4,2,1,1]): sum=8 <= 8 -> best=4!' },
    { l: 6, r: 8, sum: 7, best: 4, msg: 'r=8 (+5): shrank left smoothly to [1,1,5] (sum=7). Max len = 4 in O(N)!' },
];

const QUICK_REF_ROWS = [
    { item: 'Amortized O(N)', detail: 'Each pointer (left & right) moves forward at most N times total' },
    { item: 'Shrink Condition', detail: 'while (distinct > K) or while (sum > K) -> advance left++' },
];

export default function AdvancedSlidingWindowVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('distinct');
    const [copied, setCopied] = useState(false);
    const [stepIdx, setStepIdx] = useState(0);

    const [traceLogs, setTraceLogs] = useState([
        'Loaded "eceba" with K = 2 distinct chars. Click "Step Window" to expand/shrink!',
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

    const steps = activeTab === 'distinct' ? DISTINCT_STEPS : SUM_STEPS;
    const cur = steps[stepIdx] || steps[0];

    const handleStep = () => {
        const next = stepIdx + 1 >= steps.length ? 0 : stepIdx + 1;
        setStepIdx(next);
        appendTrace(steps[next].msg);
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill Bar (2 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 10.5
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('distinct');
                            setStepIdx(0);
                            appendTrace('Switched to Tab 1: Longest Substring With At Most K Distinct Chars.');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'distinct'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <SlidersHorizontal className="w-3.5 h-3.5" />
                        1. Longest Substring With At Most K Distinct Chars
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('subarraySum');
                            setStepIdx(0);
                            appendTrace('Switched to Tab 2: Longest Subarray With Sum <= K.');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'subarraySum'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <MoveHorizontal className="w-3.5 h-3.5" />
                        2. Variable Shrink / Expand (Sum ≤ K)
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ {activeTab === 'distinct' ? 'k_distinct_window.cpp' : 'variable_window.cpp'}
                            </span>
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

                    <pre className="p-3 text-[11.5px] leading-5 font-mono overflow-x-auto text-slate-200 flex-1">
                        {codeLines.map((line, i) => (
                            <div key={i} className="flex gap-3">
                                <span className="w-4 text-right select-none text-slate-600">{i + 1}</span>
                                <span className={line.includes('while') ? 'text-[#2DD4BF]' : ''}>{line || ' '}</span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <div className="text-xs font-mono">
                                Window: <b>[{cur.l}..{cur.r}]</b> | Best Length:{' '}
                                <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">{cur.best}</span>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={handleStep}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <Play className="w-3.5 h-3.5" />
                                    {stepIdx + 1 >= steps.length ? 'Reset & Replay' : 'Step Window'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setStepIdx(0)}
                                    className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                </button>
                            </div>
                        </div>

                        {activeTab === 'distinct' ? (
                            <>
                                <div className="grid grid-cols-5 gap-2 mb-3">
                                    {STR.split('').map((ch, idx) => {
                                        const inWin = idx >= cur.l && idx <= cur.r;
                                        return (
                                            <div
                                                key={idx}
                                                className={`rounded-lg border p-2 text-center font-mono ${
                                                    inWin
                                                        ? 'border-[#047857] bg-[#ECFDF5] dark:bg-[#134E4A] dark:border-[#2DD4BF]'
                                                        : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0D181B]'
                                                }`}
                                            >
                                                <div className="text-[10px] text-[#475569] dark:text-[#94A3B8]">i={idx}</div>
                                                <div className="text-sm font-bold">{ch}</div>
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] p-2 text-xs font-mono">
                                    freq map (K = 2):{' '}
                                    <b>
                                        {Object.entries(cur.freq)
                                            .map(([k, v]) => `${k}:${v}`)
                                            .join(', ')}
                                    </b>
                                </div>
                            </>
                        ) : (
                            <div className="grid grid-cols-9 gap-1">
                                {NUMS.map((val, idx) => {
                                    const inWin = idx >= cur.l && idx <= cur.r;
                                    return (
                                        <div
                                            key={idx}
                                            className={`rounded-lg border p-2 text-center font-mono ${
                                                inWin
                                                    ? 'border-[#047857] bg-[#ECFDF5] dark:bg-[#134E4A] dark:border-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            <div className="text-[9px] text-[#475569] dark:text-[#94A3B8]">{idx}</div>
                                            <div className="text-xs font-bold">{val}</div>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Concept</th>
                                    <th className="px-3 py-1.5 font-semibold">Why It Works</th>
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
