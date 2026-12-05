import React, { useState } from 'react';
import {
    Check,
    Copy,
    MoveHorizontal,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    water: [
        'int maxArea(vector<int>& h) {',
        '    int L = 0, R = (int)h.size() - 1, best = 0;',
        '    while (L < R) {',
        '        int area = min(h[L], h[R]) * (R - L);',
        '        best = max(best, area);',
        '        if (h[L] < h[R]) L++; // Always move shorter wall!',
        '        else R--;',
        '    }',
        '    return best; // O(N)',
        '}',
    ],
    threeSum: [
        'sort(nums.begin(), nums.end()); // [-4, -1, -1, 0, 1, 2]',
        'for (int i = 0; i < n - 2; i++) {',
        '    if (i > 0 && nums[i] == nums[i-1]) continue; // Skip dup',
        '    int L = i + 1, R = n - 1;',
        '    while (L < R) {',
        '        int sum = nums[i] + nums[L] + nums[R];',
        '        if (sum == 0) { /* record & skip dups */ L++; R--; }',
        '        else if (sum < 0) L++;',
        '        else R--;',
        '    }',
        '}',
    ],
};

const BARS = [1, 8, 6, 2, 5, 4, 8, 3, 7];
const WATER_STEPS = [
    { l: 0, r: 8, best: 8, msg: 'L=0(1), R=8(7): area = min(1,7)*8 = 8. Move shorter L++!' },
    { l: 1, r: 8, best: 49, msg: 'L=1(8), R=8(7): area = min(8,7)*7 = 49! New best! Move shorter R--!' },
    { l: 1, r: 7, best: 49, msg: 'L=1(8), R=7(3): area = min(8,3)*6 = 18. Move shorter R--!' },
    { l: 1, r: 6, best: 49, msg: 'L=1(8), R=6(8): area = min(8,8)*5 = 40. Best remains 49 in O(N)!' },
];

const THREE_ARR = [-4, -1, -1, 0, 1, 2];
const THREE_STEPS = [
    { i: 0, l: 1, r: 5, msg: 'i=0(-4), L=1(-1), R=5(2): sum=-3 < 0 -> L++.' },
    { i: 1, l: 2, r: 5, msg: 'i=1(-1), L=2(-1), R=5(2): sum=0 -> FOUND [-1, -1, 2]!' },
    { i: 1, l: 3, r: 4, msg: 'i=1(-1), L=3(0), R=4(1): sum=0 -> FOUND [-1, 0, 1]!' },
    { i: 2, l: 3, r: 5, msg: 'i=2(-1 == nums[1]): SKIP duplicate i! Total O(N²).' },
];

const QUICK_REF_ROWS = [
    { pattern: 'Greedy Squeeze (Water)', detail: 'Move shorter wall inward — moving taller wall can never increase min(h[L], h[R])' },
    { pattern: '3-Sum (Fix i + L/R)', detail: 'Sort first, anchor i, run 2-sum with L & R while skipping duplicates -> O(N²)' },
];

export default function AdvancedTwoPointerVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('water');
    const [copied, setCopied] = useState(false);
    const [stepIdx, setStepIdx] = useState(0);

    const [traceLogs, setTraceLogs] = useState([
        'Container With Most Water loaded: [1, 8, 6, 2, 5, 4, 8, 3, 7]. Click "Step"!',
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

    const steps = activeTab === 'water' ? WATER_STEPS : THREE_STEPS;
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
                        MODULE 10.6
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('water');
                            setStepIdx(0);
                            appendTrace('Switched to Container With Most Water.');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'water'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <MoveHorizontal className="w-3.5 h-3.5" />
                        1. Container With Most Water (Greedy Squeeze)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('threeSum');
                            setStepIdx(0);
                            appendTrace('Switched to 3-Sum (Fix i + Two-Pointer L & R).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'threeSum'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <MoveHorizontal className="w-3.5 h-3.5" />
                        2. 3-Sum (Fix i + Two-Pointer L &amp; R)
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
                                &gt;_ {activeTab === 'water' ? 'most_water.cpp' : 'three_sum.cpp'}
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
                                <span className={line.includes('shorter') || line.includes('sum == 0') ? 'text-[#2DD4BF]' : ''}>
                                    {line || ' '}
                                </span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <div className="text-xs font-mono">
                                {activeTab === 'water' ? (
                                    <>
                                        Area = min({BARS[cur.l]}, {BARS[cur.r]}) × {cur.r - cur.l} ={' '}
                                        <b className="text-[#134E4A] dark:text-[#2DD4BF]">
                                            {Math.min(BARS[cur.l], BARS[cur.r]) * (cur.r - cur.l)}
                                        </b>{' '}
                                        | Best: <b>{cur.best}</b>
                                    </>
                                ) : (
                                    <>
                                        i={cur.i} ({THREE_ARR[cur.i]}), L={cur.l} ({THREE_ARR[cur.l]}), R={cur.r} (
                                        {THREE_ARR[cur.r]})
                                    </>
                                )}
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={handleStep}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <Play className="w-3.5 h-3.5" /> Step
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

                        {activeTab === 'water' ? (
                            <div className="flex items-end justify-between gap-1.5 h-32 px-2 pt-4 pb-1 rounded-lg bg-slate-50/70 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                {BARS.map((h, idx) => {
                                    const isL = idx === cur.l;
                                    const isR = idx === cur.r;
                                    const between = idx > cur.l && idx < cur.r;
                                    return (
                                        <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                                            <div className="text-[10px] font-mono font-bold">
                                                {isL ? 'L' : isR ? 'R' : h}
                                            </div>
                                            <div
                                                className={`w-full rounded-t transition-all ${
                                                    isL || isR
                                                        ? 'bg-[#134E4A] dark:bg-[#2DD4BF]'
                                                        : between
                                                        ? 'bg-teal-300/70 dark:bg-teal-700/50'
                                                        : 'bg-slate-300 dark:bg-slate-700'
                                                }`}
                                                style={{ height: `${h * 10}px` }}
                                            />
                                        </div>
                                    );
                                })}
                            </div>
                        ) : (
                            <div className="grid grid-cols-6 gap-1.5">
                                {THREE_ARR.map((val, idx) => {
                                    const tag = idx === cur.i ? 'i' : idx === cur.l ? 'L' : idx === cur.r ? 'R' : '';
                                    return (
                                        <div
                                            key={idx}
                                            className={`rounded-lg border p-2 text-center font-mono ${
                                                tag
                                                    ? 'border-[#047857] bg-[#ECFDF5] dark:bg-[#134E4A] dark:border-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            <div className="text-[10px] font-bold text-amber-600 dark:text-amber-300">
                                                {tag || `idx ${idx}`}
                                            </div>
                                            <div className="text-sm font-bold">{val}</div>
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
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Pattern</th>
                                    <th className="px-3 py-1.5 font-semibold">Core Insight</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.pattern}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.pattern}</td>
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
