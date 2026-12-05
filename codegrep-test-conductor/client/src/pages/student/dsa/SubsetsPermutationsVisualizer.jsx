import React, { useMemo, useState } from 'react';
import {
    Check,
    Copy,
    GitMerge,
    RotateCcw,
    Shuffle,
    SkipForward,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    subsets: [
        '#include <vector>',
        'using namespace std;',
        '',
        'void subsets(int idx, vector<int>& nums, vector<int>& cur) {',
        '    if (idx == nums.size()) { save(cur); return; }',
        '    subsets(idx + 1, nums, cur);       // 1. Exclude',
        '    cur.push_back(nums[idx]);          // 2. Include',
        '    subsets(idx + 1, nums, cur);',
        '    cur.pop_back();                    // Backtrack!',
        '}',
    ],
    perms: [
        '#include <vector>',
        'using namespace std;',
        '',
        'void permute(int idx, vector<char>& a) {',
        '    if (idx == a.size()) { save(a); return; }',
        '    for (int i = idx; i < a.size(); i++) {',
        '        swap(a[idx], a[i]);            // Choose',
        '        permute(idx + 1, a);           // Explore',
        '        swap(a[idx], a[i]);            // Un-Choose!',
        '    }',
        '}',
    ],
};

function buildSubsetTrace() {
    const nums = [1, 2, 3];
    const cur = [];
    const steps = [];
    function dfs(idx) {
        if (idx === nums.length) {
            steps.push({ cur: [...cur], found: `[${cur.join(',')}]`, line: 5, msg: `Leaf Subset: [${cur.join(', ')}]` });
            return;
        }
        dfs(idx + 1);
        cur.push(nums[idx]);
        steps.push({ cur: [...cur], found: null, line: 7, msg: `Include ${nums[idx]} -> [${cur.join(', ')}]` });
        dfs(idx + 1);
        const popped = cur.pop();
        steps.push({ cur: [...cur], found: null, line: 9, msg: `pop_back(${popped}) -> [${cur.join(', ')}]` });
    }
    dfs(0);
    return steps;
}

function buildPermTrace() {
    const a = ['A', 'B', 'C'];
    const steps = [];
    function perm(idx) {
        if (idx === a.length) {
            steps.push({ arr: [...a], found: `[${a.join('')}]`, line: 5, msg: `Permutation: [${a.join(', ')}]` });
            return;
        }
        for (let i = idx; i < a.length; i++) {
            [a[idx], a[i]] = [a[i], a[idx]];
            steps.push({ arr: [...a], found: null, line: 7, msg: `swap(${idx}, ${i}) -> [${a.join(', ')}]` });
            perm(idx + 1);
            [a[idx], a[i]] = [a[i], a[idx]];
            steps.push({ arr: [...a], found: null, line: 9, msg: `backtrack swap(${idx}, ${i}) -> [${a.join(', ')}]` });
        }
    }
    perm(0);
    return steps;
}

const QUICK_REF_ROWS = [
    {
        topic: 'Subsets ({1, 2, 3})',
        count: '2ⁿ = 8 subsets',
        pattern: 'Include (push_back) vs. Exclude + pop_back',
    },
    {
        topic: 'Permutations ([A, B, C])',
        count: 'N! = 6 permutations',
        pattern: 'swap(idx, i) -> recurse -> swap(idx, i)',
    },
];

export default function SubsetsPermutationsVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('subsets');
    const [copied, setCopied] = useState(false);
    const [stepIdx, setStepIdx] = useState(0);

    const [traceLogs, setTraceLogs] = useState([
        'Subsets of {1, 2, 3}: 2^3 = 8 total subsets via Include/Exclude.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
        if (onLog) onLog(msg);
    };

    const subsetSteps = useMemo(() => buildSubsetTrace(), []);
    const permSteps = useMemo(() => buildPermTrace(), []);

    const activeSteps = activeTab === 'subsets' ? subsetSteps : permSteps;
    const current = activeSteps[Math.min(stepIdx, activeSteps.length - 1)];
    const collected = activeSteps
        .slice(0, stepIdx + 1)
        .map((s) => s.found)
        .filter(Boolean);

    const codeLines = TAB_CODES[activeTab];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const handleStep = () => {
        const next = stepIdx >= activeSteps.length - 1 ? 0 : stepIdx + 1;
        setStepIdx(next);
        appendTrace(activeSteps[next].msg);
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 5.12
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => {
                                setActiveTab('subsets');
                                setStepIdx(0);
                                appendTrace('Switched to Tab 1: Subsets (Include vs. Exclude Tree).');
                            }}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'subsets'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <GitMerge className="w-3.5 h-3.5" />
                            1. Subsets (Include vs. Exclude Tree)
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setActiveTab('perms');
                                setStepIdx(0);
                                appendTrace('Switched to Tab 2: Permutations (Swap & Backtrack).');
                            }}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'perms'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Shuffle className="w-3.5 h-3.5" />
                            2. Permutations (Swap &amp; Backtrack)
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
                                &gt;_ subsets_perms.cpp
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
                            const isActive = current.line === lineNum;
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
                        <span>{activeTab === 'subsets' ? '2^3 = 8 Subsets' : '3! = 6 Perms'}</span>
                        <span className="text-[#2DD4BF]">Collected: {collected.length}</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                onClick={handleStep}
                                className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                            >
                                <SkipForward className="w-3.5 h-3.5" />
                                Step ▶
                            </button>
                            <button
                                type="button"
                                onClick={() => setStepIdx(0)}
                                className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Reset
                            </button>
                        </div>

                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-3 font-mono text-xs">
                            <span className="text-[#475569] dark:text-[#94A3B8]">Current State: </span>
                            <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                {activeTab === 'subsets'
                                    ? `[${current.cur.join(', ')}]`
                                    : `[${current.arr.join(', ')}]`}
                            </span>
                        </div>

                        <div className="flex flex-wrap gap-1.5">
                            {collected.length === 0 ? (
                                <span className="font-mono text-xs text-slate-400">
                                    Step to collect {activeTab === 'subsets' ? 'subsets' : 'permutations'}...
                                </span>
                            ) : (
                                collected.map((item, idx) => (
                                    <span
                                        key={`${item}-${idx}`}
                                        className="font-mono text-xs px-2.5 py-1 rounded-lg border border-emerald-400 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF] font-bold"
                                    >
                                        {item}
                                    </span>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Problem</span>
                            <span className="col-span-3">Total</span>
                            <span className="col-span-5">Backtrack Pattern</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.topic} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.topic}
                                    </span>
                                    <span className="col-span-3 font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        {row.count}
                                    </span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">{row.pattern}</span>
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
                            &gt;_ DSA Module 5.12 Subsets &amp; Permutations Trace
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
