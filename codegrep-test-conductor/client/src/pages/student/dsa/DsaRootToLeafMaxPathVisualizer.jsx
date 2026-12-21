import React, { useEffect, useState } from 'react';
import {
    Backpack,
    Check,
    Copy,
    Pause,
    Play,
    RotateCcw,
    Target,
    Terminal,
    Trophy,
} from 'lucide-react';

const NODE_COORDS = [
    { idx: 0, x: 180, y: 26, parent: null },
    { idx: 1, x: 100, y: 78, parent: 0 },
    { idx: 2, x: 260, y: 78, parent: 0 },
    { idx: 3, x: 55, y: 134, parent: 1 },
    { idx: 4, x: 145, y: 134, parent: 1 },
    { idx: 5, x: 215, y: 134, parent: 2 },
    { idx: 6, x: 305, y: 134, parent: 2 },
];

const PATH_PRESETS = [
    { id: 'bal', label: 'Balanced [5,4,8,11,2,13,1]', nodes: [5, 4, 8, 11, 2, 13, 1] },
    { id: 'uneven', label: 'Uneven [10,5,15,3,null,12,20]', nodes: [10, 5, 15, 3, null, 12, 20] },
];

const TARGET_TREE = [5, 4, 8, 11, 2, 13, 1];
const TARGET_PRESETS = [20, 11, 26, 99];

const MAX_PATH_PRESETS = [
    { id: 'mix', label: 'Classic [-10,9,20,null,null,15,7]', nodes: [-10, 9, 20, null, null, 15, 7] },
    { id: 'neg', label: 'All Negatives [-3,-2,-5]', nodes: [-3, -2, -5, null, null, null, null] },
    { id: 'cut', label: 'Neg Cut [2,-1,3]', nodes: [2, -1, 3, null, null, null, null] },
];

const QUICK_REF_ROWS = [
    { topic: 'Root-to-Leaf', detail: 'Push on Enter, save at leaf (left==null && right==null), Pop on Exit' },
    { topic: 'Target Path Sum', detail: 'Subtract node.val down the tree; match only at leaf with rem == 0' },
    { topic: 'Max Path Sum', detail: 'Ignore negative gains with max(0, gain); Bridge = L + node + R' },
    { topic: 'Return Up', detail: 'Send only one arm up to parent: node + max(L, R) (O(n) time, O(h) space)' },
];

function buildBackpackTrace(nodes) {
    const steps = [];
    const curPath = [];
    const curIndices = [];
    const saved = [];
    function dfs(idx) {
        if (idx >= nodes.length || nodes[idx] === null) return;
        curPath.push(nodes[idx]);
        curIndices.push(idx);
        const lIdx = 2 * idx + 1;
        const rIdx = 2 * idx + 2;
        const isLeaf =
            (lIdx >= nodes.length || nodes[lIdx] === null) &&
            (rIdx >= nodes.length || nodes[rIdx] === null);
        if (isLeaf) {
            saved.push([...curPath]);
            steps.push({
                path: [...curPath],
                indices: [...curIndices],
                saved: saved.map((s) => [...s]),
                leafHit: true,
                msg: `Leaf ${nodes[idx]}! Photo Saved: [${curPath.join(' -> ')}]`,
            });
        } else {
            steps.push({
                path: [...curPath],
                indices: [...curIndices],
                saved: saved.map((s) => [...s]),
                leafHit: false,
                msg: `Pushed ${nodes[idx]} into Backpack: [${curPath.join(' -> ')}]`,
            });
            dfs(lIdx);
            dfs(rIdx);
        }
        curPath.pop();
        curIndices.pop();
    }
    dfs(0);
    return steps;
}

function buildTargetTrace(nodes, target) {
    const steps = [];
    const curIndices = [];
    let matchedIndices = null;
    function dfs(idx, rem) {
        if (idx >= nodes.length || nodes[idx] === null || matchedIndices) return;
        const val = nodes[idx];
        const nextRem = rem - val;
        curIndices.push(idx);
        const lIdx = 2 * idx + 1;
        const rIdx = 2 * idx + 2;
        const isLeaf =
            (lIdx >= nodes.length || nodes[lIdx] === null) &&
            (rIdx >= nodes.length || nodes[rIdx] === null);
        const hit = isLeaf && nextRem === 0;
        if (hit) matchedIndices = [...curIndices];
        steps.push({
            idx,
            val,
            rem: nextRem,
            indices: [...curIndices],
            hit,
            matchedIndices: matchedIndices ? [...matchedIndices] : null,
            msg: hit
                ? `MATCH FOUND at leaf ${val}! Remaining = 0 ✅`
                : isLeaf
                ? `Leaf ${val}: remaining=${nextRem} (Miss -> Backtrack)`
                : `At ${val}: remaining = ${rem} - ${val} = ${nextRem}`,
        });
        if (!isLeaf && !hit) {
            dfs(lIdx, nextRem);
            dfs(rIdx, nextRem);
        }
        curIndices.pop();
    }
    dfs(0, target);
    return steps;
}

function buildMaxPathTrace(nodes) {
    const steps = [];
    let globalBest = -Infinity;
    function dfs(idx) {
        if (idx >= nodes.length || nodes[idx] === null) return 0;
        const rawL = dfs(2 * idx + 1);
        const rawR = dfs(2 * idx + 2);
        const gainL = Math.max(0, rawL);
        const gainR = Math.max(0, rawR);
        const bridge = gainL + nodes[idx] + gainR;
        if (bridge > globalBest) globalBest = bridge;
        const passUp = nodes[idx] + Math.max(gainL, gainR);
        steps.push({
            idx,
            val: nodes[idx],
            rawL,
            rawR,
            gainL,
            gainR,
            bridge,
            passUp,
            globalBest,
            msg: `Node ${nodes[idx]}: L=${gainL}${rawL < 0 ? ' (cut)' : ''}, R=${gainR}${rawR < 0 ? ' (cut)' : ''} -> Bridge=${bridge}, PassUp=${passUp} | Best=${globalBest}`,
        });
        return passUp;
    }
    dfs(0);
    return steps;
}

export default function DsaRootToLeafMaxPathVisualizer() {
    const [activeTab, setActiveTab] = useState('paths'); // 'paths' | 'target' | 'maxpath'
    const [copied, setCopied] = useState(false);

    // Tab 1: Root-to-Leaf Paths
    const [pathPreset, setPathPreset] = useState(PATH_PRESETS[0]);
    const [pathStep, setPathStep] = useState(0);
    const [isPlayingPath, setIsPlayingPath] = useState(false);

    // Tab 2: Target Path Sum
    const [targetSum, setTargetSum] = useState(20);
    const [targetStep, setTargetStep] = useState(0);
    const [isPlayingTarget, setIsPlayingTarget] = useState(false);

    // Tab 3: Max Path Sum
    const [maxPreset, setMaxPreset] = useState(MAX_PATH_PRESETS[0]);
    const [maxStep, setMaxStep] = useState(0);
    const [isPlayingMax, setIsPlayingMax] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Path Backpack ready! Push on Enter, snapshot at leaf, Pop on Backtrack.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const pathTrace = buildBackpackTrace(pathPreset.nodes);
    const curPathStep = pathTrace[Math.min(pathStep, pathTrace.length - 1)];

    const targetTrace = buildTargetTrace(TARGET_TREE, targetSum);
    const curTargetStep = targetTrace[Math.min(targetStep, targetTrace.length - 1)];

    const maxTrace = buildMaxPathTrace(maxPreset.nodes);
    const curMaxStep = maxTrace[Math.min(maxStep, maxTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingPath || activeTab !== 'paths') return undefined;
        const t = setTimeout(() => {
            if (pathStep >= pathTrace.length - 1) {
                setIsPlayingPath(false);
                return;
            }
            const next = pathStep + 1;
            setPathStep(next);
            appendTrace(pathTrace[next].msg);
        }, 650);
        return () => clearTimeout(t);
    }, [isPlayingPath, activeTab, pathStep, pathTrace]);

    useEffect(() => {
        if (!isPlayingTarget || activeTab !== 'target') return undefined;
        const t = setTimeout(() => {
            if (targetStep >= targetTrace.length - 1) {
                setIsPlayingTarget(false);
                return;
            }
            const next = targetStep + 1;
            setTargetStep(next);
            appendTrace(targetTrace[next].msg);
        }, 650);
        return () => clearTimeout(t);
    }, [isPlayingTarget, activeTab, targetStep, targetTrace]);

    useEffect(() => {
        if (!isPlayingMax || activeTab !== 'maxpath') return undefined;
        const t = setTimeout(() => {
            if (maxStep >= maxTrace.length - 1) {
                setIsPlayingMax(false);
                return;
            }
            const next = maxStep + 1;
            setMaxStep(next);
            appendTrace(maxTrace[next].msg);
        }, 700);
        return () => clearTimeout(t);
    }, [isPlayingMax, activeTab, maxStep, maxTrace]);

    const codeLines = (() => {
        if (activeTab === 'paths') {
            return [
                'void dfs(Node* r, vector<int>& bag, vector<vector<int>>& ans) {',
                '    if (!r) return;',
                '    bag.push_back(r->val);',
                '    if (!r->left && !r->right) ans.push_back(bag);',
                '    dfs(r->left, bag, ans); dfs(r->right, bag, ans);',
                '    bag.pop_back(); // Backtrack!',
                '}',
            ];
        }
        if (activeTab === 'target') {
            return [
                `bool hasPathSum(Node* r, int rem) { // target=${targetSum}`,
                '    if (!r) return false;',
                '    if (!r->left && !r->right) return rem == r->val;',
                '    return hasPathSum(r->left, rem - r->val) || hasPathSum(r->right, rem - r->val);',
                '}',
            ];
        }
        return [
            'int maxGain(Node* r, int& best) {',
            '    if (!r) return 0;',
            '    int L = max(0, maxGain(r->left, best));',
            '    int R = max(0, maxGain(r->right, best));',
            '    best = max(best, L + r->val + R); // Bridge',
            '    return r->val + max(L, R);        // Pass up',
            '}',
        ];
    })();

    const activeLine = (() => {
        if (activeTab === 'paths') return curPathStep?.leafHit ? 4 : 3;
        if (activeTab === 'target') return curTargetStep?.hit ? 3 : 4;
        return 5;
    })();

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const renderTree = (nodes, highlightSet = []) => (
        <svg viewBox="0 0 360 158" className="w-full max-w-[360px] mx-auto select-none">
            {NODE_COORDS.map((nc) => {
                if (nc.parent === null || nodes[nc.idx] === null || nodes[nc.idx] === undefined) return null;
                const p = NODE_COORDS[nc.parent];
                return (
                    <line
                        key={`e-${nc.idx}`}
                        x1={p.x}
                        y1={p.y}
                        x2={nc.x}
                        y2={nc.y}
                        stroke="currentColor"
                        strokeOpacity="0.25"
                        strokeWidth="2"
                    />
                );
            })}
            {NODE_COORDS.map((nc) => {
                const val = nodes[nc.idx];
                if (val === null || val === undefined) return null;
                const active = highlightSet.includes(nc.idx);
                return (
                    <g key={`n-${nc.idx}`}>
                        <circle
                            cx={nc.x}
                            cy={nc.y}
                            r="16"
                            fill={active ? '#047857' : '#0D181B'}
                            stroke={active ? '#2DD4BF' : '#334155'}
                            strokeWidth="2.5"
                        />
                        <text
                            x={nc.x}
                            y={nc.y + 4}
                            textAnchor="middle"
                            fill="#F8FAFC"
                            fontSize="11"
                            fontFamily="monospace"
                            fontWeight="bold"
                        >
                            {val}
                        </text>
                    </g>
                );
            })}
        </svg>
    );

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 10.18
                    </span>
                    {[
                        { id: 'paths', label: '1. Root-to-Leaf Paths (Backpack Walk)', icon: <Backpack className="w-3.5 h-3.5" /> },
                        { id: 'target', label: '2. Target Path Sum (Coin Hunt)', icon: <Target className="w-3.5 h-3.5" /> },
                        { id: 'maxpath', label: '3. Max Path Sum (Treasure Bridge)', icon: <Trophy className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingPath(false);
                                setIsPlayingTarget(false);
                                setIsPlayingMax(false);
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
                {/* Left Panel */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ root_to_leaf_max_path.cpp</span>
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

                {/* Right Panel */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'paths' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {PATH_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setPathPreset(p);
                                                setPathStep(0);
                                                setIsPlayingPath(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                pathPreset.id === p.id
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
                                        onClick={() => {
                                            const next = pathStep >= pathTrace.length - 1 ? 0 : pathStep + 1;
                                            setPathStep(next);
                                            appendTrace(pathTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({pathStep + 1}/{pathTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingPath((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingPath ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingPath(false);
                                            setPathStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {renderTree(pathPreset.nodes, curPathStep?.indices || [])}

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold mb-1.5">
                                🎒 Backpack: [{curPathStep?.path.join(' → ')}] {curPathStep?.leafHit ? '📸 Photo Saved!' : ''}
                            </div>
                            <div className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
                                Saved Paths: {curPathStep?.saved.map((s) => `[${s.join('→')}]`).join('  ') || 'none yet'}
                            </div>
                        </div>
                    )}

                    {activeTab === 'target' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="text-xs font-mono">Target:</span>
                                    {TARGET_PRESETS.map((t) => (
                                        <button
                                            key={t}
                                            type="button"
                                            onClick={() => {
                                                setTargetSum(t);
                                                setTargetStep(0);
                                                setIsPlayingTarget(false);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-mono font-semibold border ${
                                                targetSum === t
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {t}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = targetStep >= targetTrace.length - 1 ? 0 : targetStep + 1;
                                            setTargetStep(next);
                                            appendTrace(targetTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({targetStep + 1}/{targetTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingTarget((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingTarget ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                </div>
                            </div>

                            {renderTree(TARGET_TREE, curTargetStep?.matchedIndices || curTargetStep?.indices || [])}

                            <div
                                className={`rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curTargetStep?.hit
                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                        : 'border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300'
                                }`}
                            >
                                {curTargetStep?.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'maxpath' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {MAX_PATH_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setMaxPreset(p);
                                                setMaxStep(0);
                                                setIsPlayingMax(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                maxPreset.id === p.id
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
                                        onClick={() => {
                                            const next = maxStep >= maxTrace.length - 1 ? 0 : maxStep + 1;
                                            setMaxStep(next);
                                            appendTrace(maxTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({maxStep + 1}/{maxTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingMax((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingMax ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingMax(false);
                                            setMaxStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {renderTree(maxPreset.nodes, curMaxStep ? [curMaxStep.idx] : [])}

                            {curMaxStep && (
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 text-xs font-mono">
                                    <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2">
                                        L Gain: <strong>{curMaxStep.gainL}</strong>
                                        {curMaxStep.rawL < 0 ? ' (Cut 0)' : ''}
                                    </div>
                                    <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2">
                                        R Gain: <strong>{curMaxStep.gainR}</strong>
                                        {curMaxStep.rawR < 0 ? ' (Cut 0)' : ''}
                                    </div>
                                    <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2">
                                        Bridge: <strong>{curMaxStep.bridge}</strong>
                                    </div>
                                    <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 font-bold">
                                        🏆 Best: {curMaxStep.globalBest}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Pattern</th>
                                    <th className="px-3 py-1.5 font-semibold">Core Idea &amp; Complexity</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.topic}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.topic}</td>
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
