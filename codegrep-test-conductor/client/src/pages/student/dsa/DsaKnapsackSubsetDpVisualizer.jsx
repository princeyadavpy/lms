import React, { useEffect, useMemo, useState } from 'react';
import {
    Backpack,
    Check,
    CheckCircle2,
    Copy,
    Pause,
    Play,
    RotateCcw,
    Scale,
    Terminal,
} from 'lucide-react';

const KNAP_PRESETS = [
    {
        id: 'treasure',
        label: 'Treasure Bag (W=7)',
        W: 7,
        items: [
            { name: 'Gem', wt: 1, val: 1 },
            { name: 'Ring', wt: 3, val: 4 },
            { name: 'Crown', wt: 4, val: 5 },
            { name: 'Orb', wt: 5, val: 7 },
        ],
    },
    {
        id: 'trap',
        label: 'Greedy Trap (W=7)',
        W: 7,
        items: [
            { name: 'A', wt: 3, val: 30 },
            { name: 'B', wt: 4, val: 50 },
            { name: 'C', wt: 5, val: 60 },
        ],
    },
];

const SUBSET_PRESETS = [
    { id: 'pos', label: 'Possible [2,3,7,8] → 11', nums: [2, 3, 7, 8], target: 11 },
    { id: 'imp', label: 'Impossible [2,4,6] → 5', nums: [2, 4, 6], target: 5 },
];

const PART_PRESETS = [
    { id: 'even', label: 'Equal Split [1,5,11,5]', nums: [1, 5, 11, 5] },
    { id: 'odd', label: 'Odd Trap [1,2,3,5]', nums: [1, 2, 3, 5] },
];

const QUICK_REF_ROWS = [
    { topic: '0/1 Knapsack', rule: 'max(skip: dp[i-1][w], take: val + dp[i-1][w-wt])' },
    { topic: 'Subset Sum', rule: 'dp[i][s] = dp[i-1][s] || dp[i-1][s-num]' },
    { topic: 'Partition Equal', rule: 'Check if sum is even → Subset Sum(sum / 2)' },
    { topic: 'Complexity', rule: 'Time: O(n × W) | Space: O(n × W) → Optimized O(W)' },
];

function buildKnapsackTrace(preset) {
    const { items, W } = preset;
    const n = items.length;
    const dp = Array.from({ length: n + 1 }, () => Array(W + 1).fill(0));
    const steps = [
        {
            dp: dp.map((r) => [...r]),
            i: 0,
            w: 0,
            decision: 'init',
            packed: [],
            done: false,
            line: 1,
            msg: `0 items = $0 for every weight. Bag capacity W = ${W}.`,
        },
    ];

    for (let i = 1; i <= n; i += 1) {
        const { name, wt, val } = items[i - 1];
        for (let w = 1; w <= W; w += 1) {
            if (wt > w) {
                dp[i][w] = dp[i - 1][w];
                steps.push({
                    dp: dp.map((r) => [...r]),
                    i,
                    w,
                    decision: 'heavy',
                    packed: [],
                    done: false,
                    line: 3,
                    msg: `${name} (${wt}kg) > ${w}kg: Too heavy! Copy UP -> $${dp[i][w]}.`,
                });
            } else {
                const skip = dp[i - 1][w];
                const take = val + dp[i - 1][w - wt];
                dp[i][w] = Math.max(skip, take);
                const took = take > skip;
                steps.push({
                    dp: dp.map((r) => [...r]),
                    i,
                    w,
                    decision: took ? 'take' : 'skip',
                    packed: [],
                    done: false,
                    line: took ? 5 : 4,
                    msg: `${name} (${wt}kg, $${val}) at w=${w}: Skip ($${skip}) vs Take ($${take}) -> $${dp[i][w]}.`,
                });
            }
        }
    }

    // Reconstruct packed items
    const packed = [];
    let cw = W;
    for (let i = n; i >= 1; i -= 1) {
        if (dp[i][cw] !== dp[i - 1][cw]) {
            packed.unshift(items[i - 1]);
            cw -= items[i - 1].wt;
        }
    }

    steps[steps.length - 1] = {
        ...steps[steps.length - 1],
        packed,
        done: true,
        line: 6,
        msg: `MAX VALUE = $${dp[n][W]}! Packed: [${packed.map((p) => p.name).join(', ')}].`,
    };
    return steps;
}

function buildSubsetTrace(nums, target) {
    const n = nums.length;
    const dp = Array.from({ length: n + 1 }, (_, r) =>
        Array.from({ length: target + 1 }, (__, c) => c === 0 && r >= 0)
    );
    const steps = [
        {
            dp: dp.map((r) => [...r]),
            i: 0,
            s: 0,
            subset: [],
            done: false,
            line: 1,
            msg: `Column 0 is all TRUE (empty set makes 0). Target sum = ${target}.`,
        },
    ];

    for (let i = 1; i <= n; i += 1) {
        const num = nums[i - 1];
        for (let s = 1; s <= target; s += 1) {
            const skip = dp[i - 1][s];
            const take = num <= s ? dp[i - 1][s - num] : false;
            dp[i][s] = skip || take;
            steps.push({
                dp: dp.map((r) => [...r]),
                i,
                s,
                subset: [],
                done: false,
                line: take ? 4 : 3,
                msg: `num=${num}, sum=${s}: skip(${skip ? 'T' : 'F'}) || take(${take ? 'T' : 'F'}) -> ${dp[i][s] ? 'TRUE' : 'FALSE'}`,
            });
        }
    }

    const subset = [];
    if (dp[n][target]) {
        let cs = target;
        for (let i = n; i >= 1; i -= 1) {
            if (!dp[i - 1][cs]) {
                subset.unshift(nums[i - 1]);
                cs -= nums[i - 1];
            }
        }
    }

    steps[steps.length - 1] = {
        ...steps[steps.length - 1],
        subset,
        done: true,
        line: 5,
        msg: dp[n][target]
            ? `TRUE! Subset {${subset.join(' + ')}} = ${target}!`
            : `FALSE! No subset can add up to ${target}.`,
    };
    return steps;
}

function buildPartitionTrace(nums) {
    const total = nums.reduce((a, b) => a + b, 0);
    if (total % 2 !== 0) {
        return [
            {
                total,
                half: null,
                dp: [],
                numIdx: -1,
                leftPile: [],
                rightPile: [],
                possible: false,
                done: true,
                line: 2,
                msg: `Total = ${total} (ODD!) — Impossible to split into 2 equal integer halves! Instant FALSE.`,
            },
        ];
    }

    const half = total / 2;
    const dp = Array(half + 1).fill(false);
    dp[0] = true;
    const steps = [
        {
            total,
            half,
            dp: [...dp],
            numIdx: -1,
            leftPile: [],
            rightPile: [],
            possible: false,
            done: false,
            line: 3,
            msg: `Total = ${total} (EVEN!) -> Run 1D Subset Sum for half = ${half}!`,
        },
    ];

    for (let idx = 0; idx < nums.length; idx += 1) {
        const num = nums[idx];
        for (let s = half; s >= num; s -= 1) {
            if (dp[s - num]) dp[s] = true;
        }
        steps.push({
            total,
            half,
            dp: [...dp],
            numIdx: idx,
            leftPile: [],
            rightPile: [],
            possible: dp[half],
            done: false,
            line: 5,
            msg: `Processed ${num}: dp[${half}] is ${dp[half] ? 'TRUE!' : 'still False.'}`,
        });
    }

    // Reconstruct split piles for balanced scale display
    const leftPile = [];
    const rightPile = [];
    if (dp[half]) {
        // Simple greedy/DP reconstruction
        const n = nums.length;
        const mat = Array.from({ length: n + 1 }, () => Array(half + 1).fill(false));
        for (let i = 0; i <= n; i += 1) mat[i][0] = true;
        for (let i = 1; i <= n; i += 1) {
            for (let s = 1; s <= half; s += 1) {
                mat[i][s] = mat[i - 1][s] || (nums[i - 1] <= s && mat[i - 1][s - nums[i - 1]]);
            }
        }
        let cs = half;
        for (let i = n; i >= 1; i -= 1) {
            if (!mat[i - 1][cs]) {
                leftPile.unshift(nums[i - 1]);
                cs -= nums[i - 1];
            } else {
                rightPile.unshift(nums[i - 1]);
            }
        }
    }

    steps.push({
        total,
        half,
        dp: [...dp],
        numIdx: nums.length - 1,
        leftPile,
        rightPile,
        possible: dp[half],
        done: true,
        line: 6,
        msg: dp[half]
            ? `BALANCED! Left [${leftPile.join('+')}] = ${half} == Right [${rightPile.join('+')}] = ${half}!`
            : `Cannot split evenly into ${half} and ${half}.`,
    });

    return steps;
}

export default function DsaKnapsackSubsetDpVisualizer() {
    const [activeTab, setActiveTab] = useState('knapsack');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 14.4 ready: Pack 0/1 items, hit exact Subset Sums, and balance equal partitions!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: 0/1 Knapsack
    const [knapPreset, setKnapPreset] = useState(KNAP_PRESETS[0]);
    const [knapStep, setKnapStep] = useState(0);
    const [isPlayingKnap, setIsPlayingKnap] = useState(false);

    const knapTrace = useMemo(() => buildKnapsackTrace(knapPreset), [knapPreset]);
    const curKnap = knapTrace[Math.min(knapStep, knapTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingKnap) return undefined;
        const t = setTimeout(() => {
            if (knapStep < knapTrace.length - 1) {
                const next = knapStep + 1;
                setKnapStep(next);
                appendTrace(knapTrace[next].msg);
            } else {
                setIsPlayingKnap(false);
            }
        }, 420);
        return () => clearTimeout(t);
    }, [isPlayingKnap, knapStep, knapTrace]);

    // Tab 2: Subset Sum
    const [subPreset, setSubPreset] = useState(SUBSET_PRESETS[0]);
    const [subStep, setSubStep] = useState(0);
    const [isPlayingSub, setIsPlayingSub] = useState(false);

    const subTrace = useMemo(() => buildSubsetTrace(subPreset.nums, subPreset.target), [subPreset]);
    const curSub = subTrace[Math.min(subStep, subTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingSub) return undefined;
        const t = setTimeout(() => {
            if (subStep < subTrace.length - 1) {
                const next = subStep + 1;
                setSubStep(next);
                appendTrace(subTrace[next].msg);
            } else {
                setIsPlayingSub(false);
            }
        }, 320);
        return () => clearTimeout(t);
    }, [isPlayingSub, subStep, subTrace]);

    // Tab 3: Partition Equal
    const [partPreset, setPartPreset] = useState(PART_PRESETS[0]);
    const [partStep, setPartStep] = useState(0);
    const [isPlayingPart, setIsPlayingPart] = useState(false);

    const partTrace = useMemo(() => buildPartitionTrace(partPreset.nums), [partPreset]);
    const curPart = partTrace[Math.min(partStep, partTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingPart) return undefined;
        const t = setTimeout(() => {
            if (partStep < partTrace.length - 1) {
                const next = partStep + 1;
                setPartStep(next);
                appendTrace(partTrace[next].msg);
            } else {
                setIsPlayingPart(false);
            }
        }, 850);
        return () => clearTimeout(t);
    }, [isPlayingPart, partStep, partTrace]);

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'knapsack') {
            return [
                'vector<vector<int>> dp(n + 1, vector<int>(W + 1, 0));',
                'for (int i = 1; i <= n; i++) for (int w = 1; w <= W; w++) {',
                '    if (wt[i-1] > w) dp[i][w] = dp[i-1][w]; // Too heavy',
                '    else dp[i][w] = max(dp[i-1][w],',
                '                        val[i-1] + dp[i-1][w - wt[i-1]]);',
                '} return dp[n][W];',
            ];
        }
        if (activeTab === 'subset') {
            return [
                'vector<vector<bool>> dp(n + 1, vector<bool>(sum + 1, false));',
                'for (int i = 0; i <= n; i++) dp[i][0] = true;',
                'for (int i = 1; i <= n; i++) for (int s = 1; s <= sum; s++)',
                '    dp[i][s] = dp[i-1][s] || (nums[i-1] <= s && dp[i-1][s-nums[i-1]]);',
                'return dp[n][sum];',
            ];
        }
        return [
            'int total = accumulate(nums.begin(), nums.end(), 0);',
            'if (total % 2 != 0) return false; // Odd sum = impossible!',
            'int half = total / 2; vector<bool> dp(half + 1, false); dp[0] = true;',
            'for (int num : nums)',
            '    for (int s = half; s >= num; s--) dp[s] = dp[s] || dp[s - num];',
            'return dp[half];',
        ];
    })();

    const activeLine =
        activeTab === 'knapsack' ? curKnap.line : activeTab === 'subset' ? curSub.line : curPart.line;
    const isErrorLine = activeTab === 'partition' && curPart.total % 2 !== 0;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 14.4
                    </span>
                    {[
                        { id: 'knapsack', label: '1. 0/1 Knapsack (Pack Best!)', icon: <Backpack className="w-3.5 h-3.5" /> },
                        { id: 'subset', label: '2. Subset Sum (Hit Target?)', icon: <CheckCircle2 className="w-3.5 h-3.5" /> },
                        { id: 'partition', label: '3. Partition Equal (Split 50/50)', icon: <Scale className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingKnap(false);
                                setIsPlayingSub(false);
                                setIsPlayingPart(false);
                                appendTrace(`Switched to ${tab.label}.`);
                            }}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                                activeTab === tab.id
                                    ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                            }`}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Panel: macOS Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ knapsack_subset_dp.cpp</span>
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
                            const isErr = isErrorLine && lineNum === activeLine;
                            const isAct = !isErr && lineNum === activeLine;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isErr
                                            ? { backgroundColor: 'rgba(244, 63, 94, 0.18)', borderLeft: '3px solid #F43F5E' }
                                            : isAct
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

                {/* Right Panel: Play & Learn Stage */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'knapsack' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {KNAP_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setKnapPreset(p);
                                                setKnapStep(0);
                                                setIsPlayingKnap(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                knapPreset.id === p.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setKnapStep((s) => (s >= knapTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({knapStep + 1}/{knapTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingKnap((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingKnap ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingKnap(false);
                                            setKnapStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="overflow-x-auto my-1">
                                <table className="w-full text-center text-[11px] font-mono border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    <thead>
                                        <tr className="bg-slate-50 dark:bg-[#0D181B]">
                                            <th className="p-1 border border-[#E2E8F0] dark:border-[#1E2E33]">Item \ w</th>
                                            {Array.from({ length: knapPreset.W + 1 }, (_, w) => (
                                                <th key={w} className="p-1 border border-[#E2E8F0] dark:border-[#1E2E33]">{w}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {curKnap.dp.map((row, r) => (
                                            <tr key={r}>
                                                <td className="p-1 font-bold bg-slate-50 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] whitespace-nowrap">
                                                    {r === 0 ? 'Ø' : `${knapPreset.items[r - 1].name}(${knapPreset.items[r - 1].wt}k,$${knapPreset.items[r - 1].val})`}
                                                </td>
                                                {row.map((val, c) => {
                                                    const isCur = curKnap.i === r && curKnap.w === c;
                                                    return (
                                                        <td
                                                            key={c}
                                                            className={`p-1 border border-[#E2E8F0] dark:border-[#1E2E33] font-bold ${
                                                                isCur
                                                                    ? 'bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                                    : ''
                                                            }`}
                                                        >
                                                            {val}
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            {curKnap.done && (
                                <div className="mt-2 flex flex-wrap gap-1.5 items-center text-xs font-mono">
                                    <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">Packed Backpack:</span>
                                    {curKnap.packed.map((p) => (
                                        <span key={p.name} className="px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#047857] border border-[#047857]/40 dark:bg-[#134E4A] dark:text-[#2DD4BF] font-bold">
                                            {p.name} ({p.wt}kg, ${p.val})
                                        </span>
                                    ))}
                                </div>
                            )}

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curKnap.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'subset' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {SUBSET_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setSubPreset(p);
                                                setSubStep(0);
                                                setIsPlayingSub(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                subPreset.id === p.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setSubStep((s) => (s >= subTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({subStep + 1}/{subTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingSub((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingSub ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingSub(false);
                                            setSubStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="overflow-x-auto my-1">
                                <table className="w-full text-center text-[10.5px] font-mono border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    <thead>
                                        <tr className="bg-slate-50 dark:bg-[#0D181B]">
                                            <th className="p-1 border border-[#E2E8F0] dark:border-[#1E2E33]">num \ s</th>
                                            {Array.from({ length: subPreset.target + 1 }, (_, s) => (
                                                <th key={s} className="p-1 border border-[#E2E8F0] dark:border-[#1E2E33]">{s}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {curSub.dp.map((row, r) => (
                                            <tr key={r}>
                                                <td className="p-1 font-bold bg-slate-50 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                                    {r === 0 ? 'Ø' : subPreset.nums[r - 1]}
                                                </td>
                                                {row.map((val, c) => {
                                                    const isCur = curSub.i === r && curSub.s === c;
                                                    return (
                                                        <td
                                                            key={c}
                                                            className={`p-1 border border-[#E2E8F0] dark:border-[#1E2E33] font-bold ${
                                                                val
                                                                    ? 'bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                                    : 'text-slate-400'
                                                            } ${isCur ? 'ring-2 ring-[#2DD4BF]' : ''}`}
                                                        >
                                                            {val ? 'T' : 'F'}
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curSub.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'partition' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {PART_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setPartPreset(p);
                                                setPartStep(0);
                                                setIsPlayingPart(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                partPreset.id === p.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setPartStep((s) => (s >= partTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({partStep + 1}/{partTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingPart((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingPart ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingPart(false);
                                            setPartStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Balance Scale */}
                            <div className="grid grid-cols-2 gap-2.5 my-2 text-xs font-mono">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2.5 text-center">
                                    <div className="font-bold text-[#134E4A] dark:text-[#2DD4BF] mb-1">Left Pan</div>
                                    <div className="min-h-[24px] font-bold">
                                        {curPart.done && curPart.possible ? `[${curPart.leftPile.join(' + ')}] = ${curPart.half}` : '?'}
                                    </div>
                                </div>
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2.5 text-center">
                                    <div className="font-bold text-[#134E4A] dark:text-[#2DD4BF] mb-1">Right Pan</div>
                                    <div className="min-h-[24px] font-bold">
                                        {curPart.done && curPart.possible ? `[${curPart.rightPile.join(' + ')}] = ${curPart.half}` : '?'}
                                    </div>
                                </div>
                            </div>

                            {/* Compact 1D dp[0..half] Strip */}
                            {curPart.dp.length > 0 && (
                                <div className="flex flex-wrap gap-1 justify-center my-2 text-[10.5px] font-mono">
                                    {curPart.dp.map((ok, s) => (
                                        <span
                                            key={s}
                                            className={`px-1.5 py-0.5 rounded border font-bold ${
                                                ok
                                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'bg-slate-50 border-[#E2E8F0] text-slate-400 dark:bg-[#0D181B] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {s}:{ok ? 'T' : 'F'}
                                        </span>
                                    ))}
                                </div>
                            )}

                            <div
                                className={`mt-2 rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curPart.total % 2 !== 0
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {curPart.msg}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Pattern</th>
                                    <th className="px-3 py-1.5 font-semibold">Recurrence &amp; Complexity</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.topic}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.topic}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.rule}</td>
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
