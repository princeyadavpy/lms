import React, { useEffect, useMemo, useState } from 'react';
import {
    Binary,
    Check,
    Copy,
    GitBranch,
    Layers,
    Pause,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const MCM_PRESETS = [
    { id: 'm3', label: '3 Matrices [10,30,5,60]', dims: [10, 30, 5, 60], names: ['A', 'B', 'C'] },
    { id: 'm4', label: '4 Matrices [40,20,30,10,30]', dims: [40, 20, 30, 10, 30], names: ['A', 'B', 'C', 'D'] },
];

const TREE_PRESETS = [
    {
        id: 'bal',
        label: 'Balanced Tree',
        nodes: [
            { id: 0, val: 3, x: 175, y: 28, left: 1, right: 2 },
            { id: 1, val: 2, x: 95, y: 78, left: null, right: 3 },
            { id: 2, val: 3, x: 255, y: 78, left: null, right: 4 },
            { id: 3, val: 3, x: 135, y: 128, left: null, right: null },
            { id: 4, val: 1, x: 295, y: 128, left: null, right: null },
        ],
    },
    {
        id: 'root',
        label: 'Big Root Trap',
        nodes: [
            { id: 0, val: 10, x: 175, y: 28, left: 1, right: 2 },
            { id: 1, val: 4, x: 95, y: 78, left: 3, right: null },
            { id: 2, val: 5, x: 255, y: 78, left: null, right: 4 },
            { id: 3, val: 1, x: 55, y: 128, left: null, right: null },
            { id: 4, val: 2, x: 295, y: 128, left: null, right: null },
        ],
    },
];

const TSP_CITIES = [
    { id: 0, label: 'A', x: 65, y: 38 },
    { id: 1, label: 'B', x: 245, y: 38 },
    { id: 2, label: 'C', x: 245, y: 122 },
    { id: 3, label: 'D', x: 65, y: 122 },
];

const TSP_DIST = [
    [0, 10, 15, 20],
    [10, 0, 35, 25],
    [15, 35, 0, 30],
    [20, 25, 30, 0],
];

const TSP_TRACE = [
    { mask: 0b0001, city: 0, cost: 0, path: [0], line: 1, msg: 'Start at City A: mask = 0001 (1), cost = 0.' },
    { mask: 0b0011, city: 1, cost: 10, path: [0, 1], line: 3, msg: 'A → B (+10): mask = 0011 (3), dp[3][B] = 10.' },
    { mask: 0b0111, city: 2, cost: 45, path: [0, 1, 2], line: 4, msg: 'B → C (+35): mask = 0111 (7), dp[7][C] = 45.' },
    { mask: 0b1001, city: 3, cost: 20, path: [0, 3], line: 3, msg: 'Try better branch A → D (+20): mask = 1001 (9), dp[9][D] = 20.' },
    { mask: 0b1101, city: 2, cost: 50, path: [0, 3, 2], line: 4, msg: 'D → C (+30): mask = 1101 (13), dp[13][C] = 50.' },
    { mask: 0b1111, city: 1, cost: 80, path: [0, 1, 3, 2], line: 5, msg: 'ALL CITIES VISITED! mask = 1111 (15). Best Tour A→B→D→C→A = 80!' },
];

const QUICK_REF_ROWS = [
    { topic: 'MCM / Interval', rule: 'dp[i][j] = min_k(dp[i][k] + dp[k+1][j] + cost), O(n³)' },
    { topic: 'Tree DP', rule: 'Post-order — children return [take, skip] to parent, O(n)' },
    { topic: 'Bitmask DP', rule: 'mask = integer bit checklist of visited items, O(n² · 2ⁿ)' },
];

function buildMcmTrace(dims, names) {
    const n = dims.length - 1;
    const dp = Array.from({ length: n }, () => Array(n).fill(0));
    const split = Array.from({ length: n }, () => Array(n).fill(-1));
    const steps = [
        {
            dp: dp.map((r) => [...r]),
            i: 0,
            j: 0,
            k: -1,
            paren: names.join(' · '),
            done: false,
            line: 1,
            msg: `Single matrices cost 0 ops. Fill diagonals len = 2..${n}!`,
        },
    ];

    for (let len = 2; len <= n; len += 1) {
        for (let i = 0; i <= n - len; i += 1) {
            const j = i + len - 1;
            dp[i][j] = Infinity;
            for (let k = i; k < j; k += 1) {
                const cost = dp[i][k] + dp[k + 1][j] + dims[i] * dims[k + 1] * dims[j + 1];
                if (cost < dp[i][j]) {
                    dp[i][j] = cost;
                    split[i][j] = k;
                }
                steps.push({
                    dp: dp.map((r) => [...r]),
                    i,
                    j,
                    k,
                    paren: '',
                    done: false,
                    line: 4,
                    msg: `Split [${names[i]}..${names[j]}] at k=${names[k]}: cost = ${cost.toLocaleString()} (Best: ${dp[i][j].toLocaleString()})`,
                });
            }
        }
    }

    const fmt = (i, j) => {
        if (i === j) return names[i];
        const k = split[i][j];
        return `(${fmt(i, k)}·${fmt(k + 1, j)})`;
    };

    steps[steps.length - 1] = {
        ...steps[steps.length - 1],
        paren: fmt(0, n - 1),
        done: true,
        line: 6,
        msg: `CHEAPEST ORDER: ${fmt(0, n - 1)} = ${dp[0][n - 1].toLocaleString()} ops!`,
    };
    return steps;
}

function buildTreeDpTrace(preset) {
    const byId = {};
    preset.nodes.forEach((nd) => {
        byId[nd.id] = nd;
    });
    const vals = {};
    const steps = [
        {
            vals: {},
            activeId: null,
            winners: [],
            done: false,
            line: 1,
            msg: 'Post-Order DP: Ask kids [rob, skip] first before deciding at parent!',
        },
    ];

    function dfs(id) {
        if (id === null) return [0, 0];
        const nd = byId[id];
        const [lRob, lSkip] = dfs(nd.left);
        const [rRob, rSkip] = dfs(nd.right);
        const rob = nd.val + lSkip + rSkip;
        const skip = Math.max(lRob, lSkip) + Math.max(rRob, rSkip);
        vals[id] = [rob, skip];
        steps.push({
            vals: { ...vals },
            activeId: id,
            winners: [],
            done: false,
            line: 4,
            msg: `Node ${id} ($${nd.val}): rob = ${nd.val}+${lSkip}+${rSkip} = ${rob} | skip = ${skip}`,
        });
        return [rob, skip];
    }

    const [rootRob, rootSkip] = dfs(0);
    const winners = [];
    const pick = (id, canRob) => {
        if (id === null) return;
        const nd = byId[id];
        const [r, s] = vals[id];
        if (canRob && r >= s) {
            winners.push(id);
            pick(nd.left, false);
            pick(nd.right, false);
        } else {
            pick(nd.left, true);
            pick(nd.right, true);
        }
    };
    pick(0, true);

    steps[steps.length - 1] = {
        ...steps[steps.length - 1],
        winners,
        done: true,
        line: 5,
        msg: `MAX LOOT = $${Math.max(rootRob, rootSkip)}! Robbed nodes: [${winners.join(', ')}]`,
    };
    return steps;
}

export default function DsaAdvancedDpVisualizer() {
    const [activeTab, setActiveTab] = useState('mcm');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 14.6 ready: Split chains (MCM), pass [rob, skip] up trees, and pack sets into bitmasks!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: MCM
    const [mcmPreset, setMcmPreset] = useState(MCM_PRESETS[0]);
    const [mcmStep, setMcmStep] = useState(0);
    const [isPlayingMcm, setIsPlayingMcm] = useState(false);
    const [manualSplitK, setManualSplitK] = useState(0);

    const mcmTrace = useMemo(() => buildMcmTrace(mcmPreset.dims, mcmPreset.names), [mcmPreset]);
    const curMcm = mcmTrace[Math.min(mcmStep, mcmTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingMcm) return undefined;
        const t = setTimeout(() => {
            if (mcmStep < mcmTrace.length - 1) {
                const next = mcmStep + 1;
                setMcmStep(next);
                appendTrace(mcmTrace[next].msg);
            } else {
                setIsPlayingMcm(false);
            }
        }, 700);
        return () => clearTimeout(t);
    }, [isPlayingMcm, mcmStep, mcmTrace]);

    // Quick manual split preview for 3-matrix case
    const manualSplitCost = useMemo(() => {
        const d = mcmPreset.dims;
        if (d.length === 4) {
            return manualSplitK === 0
                ? d[0] * d[1] * d[2] + d[0] * d[2] * d[3]
                : d[1] * d[2] * d[3] + d[0] * d[1] * d[3];
        }
        return d[0] * d[manualSplitK + 1] * d[d.length - 1];
    }, [mcmPreset, manualSplitK]);

    // Tab 2: Tree DP
    const [treePreset, setTreePreset] = useState(TREE_PRESETS[0]);
    const [treeStep, setTreeStep] = useState(0);
    const [isPlayingTree, setIsPlayingTree] = useState(false);

    const treeTrace = useMemo(() => buildTreeDpTrace(treePreset), [treePreset]);
    const curTree = treeTrace[Math.min(treeStep, treeTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingTree) return undefined;
        const t = setTimeout(() => {
            if (treeStep < treeTrace.length - 1) {
                const next = treeStep + 1;
                setTreeStep(next);
                appendTrace(treeTrace[next].msg);
            } else {
                setIsPlayingTree(false);
            }
        }, 850);
        return () => clearTimeout(t);
    }, [isPlayingTree, treeStep, treeTrace]);

    // Tab 3: Bitmask DP
    const [tspStep, setTspStep] = useState(0);
    const [isPlayingTsp, setIsPlayingTsp] = useState(false);
    const [customMask, setCustomMask] = useState(0b0101);
    const [maskSandbox, setMaskSandbox] = useState(false);

    const curTsp = TSP_TRACE[Math.min(tspStep, TSP_TRACE.length - 1)];

    useEffect(() => {
        if (!isPlayingTsp || maskSandbox) return undefined;
        const t = setTimeout(() => {
            if (tspStep < TSP_TRACE.length - 1) {
                const next = tspStep + 1;
                setTspStep(next);
                appendTrace(TSP_TRACE[next].msg);
            } else {
                setIsPlayingTsp(false);
            }
        }, 900);
        return () => clearTimeout(t);
    }, [isPlayingTsp, maskSandbox, tspStep]);

    const activeMask = maskSandbox ? customMask : curTsp.mask;

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'mcm') {
            return [
                'for (int len = 2; len <= n; len++)',
                '  for (int i = 0; i <= n - len; i++) {',
                '    int j = i + len - 1; dp[i][j] = INT_MAX;',
                '    for (int k = i; k < j; k++)',
                '      dp[i][j] = min(dp[i][j], dp[i][k]+dp[k+1][j]+d[i]*d[k+1]*d[j+1]);',
                '} return dp[0][n - 1];',
            ];
        }
        if (activeTab === 'tree') {
            return [
                'pair<int,int> dfs(Node* u) { // returns {rob, skip}',
                '    if (!u) return {0, 0};',
                '    auto [lRob, lSkip] = dfs(u->left); auto [rRob, rSkip] = dfs(u->right);',
                '    int rob = u->val + lSkip + rSkip;',
                '    int skip = max(lRob, lSkip) + max(rRob, rSkip);',
                '    return {rob, skip};',
                '}',
            ];
        }
        return [
            'int dp[1 << 4][4]; // mask = 4-bit checklist!',
            'dp[1][0] = 0; // Start at City A (0001)',
            'for (int mask = 1; mask < (1 << 4); mask++)',
            '  for (int u = 0; u < 4; u++) if (mask & (1 << u))',
            '    for (int v = 0; v < 4; v++) if (!(mask & (1 << v)))',
            '      dp[mask | (1 << v)][v] = min(..., dp[mask][u] + dist[u][v]);',
        ];
    })();

    const activeLine =
        activeTab === 'mcm' ? curMcm.line : activeTab === 'tree' ? curTree.line : curTsp.line;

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
                        MODULE 14.6
                    </span>
                    {[
                        { id: 'mcm', label: '1. MCM & Intervals (Split!)', icon: <Layers className="w-3.5 h-3.5" /> },
                        { id: 'tree', label: '2. DP on Trees (Bottom-Up)', icon: <GitBranch className="w-3.5 h-3.5" /> },
                        { id: 'bitmask', label: '3. Bitmask DP (Binary Sets)', icon: <Binary className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingMcm(false);
                                setIsPlayingTree(false);
                                setIsPlayingTsp(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ advanced_dp.cpp</span>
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
                            const isAct = lineNum === activeLine;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isAct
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
                    {activeTab === 'mcm' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {MCM_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setMcmPreset(p);
                                                setMcmStep(0);
                                                setManualSplitK(0);
                                                setIsPlayingMcm(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                mcmPreset.id === p.id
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
                                        onClick={() => setMcmStep((s) => (s >= mcmTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({mcmStep + 1}/{mcmTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingMcm((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingMcm ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingMcm(false);
                                            setMcmStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Interactive Parentheses Tester */}
                            {mcmPreset.id === 'm3' && (
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-2 p-2 rounded-lg bg-slate-50 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] text-xs font-mono">
                                    <div className="flex gap-1.5">
                                        <button
                                            type="button"
                                            onClick={() => setManualSplitK(0)}
                                            className={`px-2 py-0.5 rounded border font-bold ${
                                                manualSplitK === 0 ? 'bg-[#047857] text-white' : 'bg-white dark:bg-[#111E22]'
                                            }`}
                                        >
                                            (A·B)·C
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setManualSplitK(1)}
                                            className={`px-2 py-0.5 rounded border font-bold ${
                                                manualSplitK === 1 ? 'bg-rose-600 text-white' : 'bg-white dark:bg-[#111E22]'
                                            }`}
                                        >
                                            A·(B·C)
                                        </button>
                                    </div>
                                    <span className="font-bold">Cost = {manualSplitCost.toLocaleString()} ops</span>
                                </div>
                            )}

                            {/* Upper-Triangular DP Table */}
                            <div className="overflow-x-auto my-1">
                                <table className="w-full text-center text-xs font-mono border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    <thead>
                                        <tr className="bg-slate-50 dark:bg-[#0D181B]">
                                            <th className="p-1 border border-[#E2E8F0] dark:border-[#1E2E33]">i \ j</th>
                                            {mcmPreset.names.map((nm) => (
                                                <th key={nm} className="p-1 border border-[#E2E8F0] dark:border-[#1E2E33]">{nm}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {curMcm.dp.map((row, r) => (
                                            <tr key={r}>
                                                <td className="p-1 font-bold bg-slate-50 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">{mcmPreset.names[r]}</td>
                                                {row.map((val, c) => {
                                                    const isCur = curMcm.i === r && curMcm.j === c;
                                                    return (
                                                        <td
                                                            key={c}
                                                            className={`p-1 border border-[#E2E8F0] dark:border-[#1E2E33] font-bold ${
                                                                c < r
                                                                    ? 'opacity-25'
                                                                    : isCur
                                                                    ? 'bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                                    : ''
                                                            }`}
                                                        >
                                                            {c < r ? '-' : val === Infinity ? '∞' : val.toLocaleString()}
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curMcm.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'tree' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {TREE_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setTreePreset(p);
                                                setTreeStep(0);
                                                setIsPlayingTree(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                treePreset.id === p.id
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
                                        onClick={() => setTreeStep((s) => (s >= treeTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({treeStep + 1}/{treeTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingTree((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingTree ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingTree(false);
                                            setTreeStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <svg viewBox="0 0 350 156" className="w-full max-w-[350px] mx-auto select-none">
                                {treePreset.nodes.map((nd) => (
                                    <g key={`edges-${nd.id}`}>
                                        {nd.left !== null && (
                                            <line
                                                x1={nd.x}
                                                y1={nd.y}
                                                x2={treePreset.nodes[nd.left].x}
                                                y2={treePreset.nodes[nd.left].y}
                                                stroke="#94A3B8"
                                                strokeWidth="2"
                                            />
                                        )}
                                        {nd.right !== null && (
                                            <line
                                                x1={nd.x}
                                                y1={nd.y}
                                                x2={treePreset.nodes[nd.right].x}
                                                y2={treePreset.nodes[nd.right].y}
                                                stroke="#94A3B8"
                                                strokeWidth="2"
                                            />
                                        )}
                                    </g>
                                ))}
                                {treePreset.nodes.map((nd) => {
                                    const pair = curTree.vals[nd.id];
                                    const isWin = curTree.winners.includes(nd.id);
                                    const isAct = curTree.activeId === nd.id;
                                    return (
                                        <g key={nd.id}>
                                            <circle
                                                cx={nd.x}
                                                cy={nd.y}
                                                r="14"
                                                fill={isWin ? '#047857' : isAct ? '#134E4A' : '#0D181B'}
                                                stroke={isWin || isAct ? '#2DD4BF' : '#94A3B8'}
                                                strokeWidth="2.5"
                                            />
                                            <text x={nd.x} y={nd.y + 4} textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
                                                ${nd.val}
                                            </text>
                                            {pair && (
                                                <text x={nd.x + 18} y={nd.y + 4} fontSize="8.5" fontFamily="monospace" fontWeight="bold" fill="#2DD4BF">
                                                    [{pair[0]},{pair[1]}]
                                                </text>
                                            )}
                                        </g>
                                    );
                                })}
                            </svg>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curTree.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'bitmask' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setMaskSandbox((m) => !m);
                                        setIsPlayingTsp(false);
                                    }}
                                    className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-teal-500/40 bg-teal-50 text-[#134E4A] dark:bg-[#0D181B] dark:text-[#2DD4BF]"
                                >
                                    {maskSandbox ? 'Switch: Run Mini TSP' : 'Playable: Toggle 4-Bit Switches'}
                                </button>
                                {!maskSandbox && (
                                    <div className="flex items-center gap-1.5">
                                        <button
                                            type="button"
                                            onClick={() => setTspStep((s) => (s >= TSP_TRACE.length - 1 ? 0 : s + 1))}
                                            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            Step ({tspStep + 1}/{TSP_TRACE.length})
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setIsPlayingTsp((p) => !p)}
                                            className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        >
                                            {isPlayingTsp ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setIsPlayingTsp(false);
                                                setTspStep(0);
                                            }}
                                            className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        >
                                            <RotateCcw className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center my-1">
                                <svg viewBox="0 0 310 156" className="w-full max-w-[300px] mx-auto select-none">
                                    {TSP_CITIES.map((u, i) =>
                                        TSP_CITIES.slice(i + 1).map((v) => (
                                            <line key={`${u.id}-${v.id}`} x1={u.x} y1={u.y} x2={v.x} y2={v.y} stroke="currentColor" strokeOpacity="0.2" strokeWidth="1.5" />
                                        ))
                                    )}
                                    {!maskSandbox &&
                                        curTsp.path.slice(0, -1).map((uId, i) => {
                                            const u = TSP_CITIES[uId];
                                            const v = TSP_CITIES[curTsp.path[i + 1]];
                                            return (
                                                <line key={`p-${i}`} x1={u.x} y1={u.y} x2={v.x} y2={v.y} stroke="#2DD4BF" strokeWidth="3.5" />
                                            );
                                        })}
                                    {TSP_CITIES.map((c) => {
                                        const visited = (activeMask & (1 << c.id)) !== 0;
                                        return (
                                            <g key={c.id}>
                                                <circle cx={c.x} cy={c.y} r="14" fill={visited ? '#047857' : '#0D181B'} stroke={visited ? '#2DD4BF' : '#94A3B8'} strokeWidth="2.5" />
                                                <text x={c.x} y={c.y + 4} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="bold">
                                                    {c.label}
                                                </text>
                                            </g>
                                        );
                                    })}
                                </svg>

                                {/* 4-Bit Mask Switchboard */}
                                <div className="space-y-2 font-mono text-xs">
                                    <div className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                        mask = {activeMask.toString(2).padStart(4, '0')} (decimal {activeMask})
                                    </div>
                                    <div className="grid grid-cols-4 gap-1.5">
                                        {[3, 2, 1, 0].map((bit) => {
                                            const on = (activeMask & (1 << bit)) !== 0;
                                            return (
                                                <button
                                                    key={bit}
                                                    type="button"
                                                    onClick={() => {
                                                        if (maskSandbox) setCustomMask((m) => m ^ (1 << bit));
                                                    }}
                                                    className={`p-2 rounded-lg border-2 text-center font-bold ${
                                                        on
                                                            ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                            : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] text-slate-400'
                                                    } ${maskSandbox ? 'cursor-pointer' : 'cursor-default'}`}
                                                >
                                                    <div>{TSP_CITIES[bit].label}</div>
                                                    <div className="text-sm">{on ? '1' : '0'}</div>
                                                </button>
                                            );
                                        })}
                                    </div>
                                    <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                        Visited: {'{'}
                                        {TSP_CITIES.filter((c) => (activeMask & (1 << c.id)) !== 0)
                                            .map((c) => c.label)
                                            .join(', ') || 'None'}
                                        {'}'} (A→B={TSP_DIST[0][1]}, D→C={TSP_DIST[3][2]})
                                    </div>
                                </div>
                            </div>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {maskSandbox
                                    ? `Flip bits A–D! 1111 (15) means all 4 cities visited.`
                                    : curTsp.msg}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Advanced DP</th>
                                    <th className="px-3 py-1.5 font-semibold">State &amp; Complexity</th>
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
