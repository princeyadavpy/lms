import React, { useEffect, useState } from 'react';
import {
    ArrowLeftRight,
    Check,
    Copy,
    Pause,
    Play,
    RotateCcw,
    ShieldAlert,
    Terminal,
    Wrench,
} from 'lucide-react';

const NODE_COORDS = [
    { idx: 0, x: 180, y: 28, parent: null, side: null },
    { idx: 1, x: 95, y: 82, parent: 0, side: 'L' },
    { idx: 2, x: 265, y: 82, parent: 0, side: 'R' },
    { idx: 3, x: 52, y: 138, parent: 1, side: 'L' },
    { idx: 4, x: 138, y: 138, parent: 1, side: 'R' },
    { idx: 5, x: 222, y: 138, parent: 2, side: 'L' },
    { idx: 6, x: 308, y: 138, parent: 2, side: 'R' },
];

const POLICE_PRESETS = [
    { id: 'valid', label: 'Valid BST', nodes: [50, 30, 70, 20, 40, 60, 80] },
    { id: 'sneaky', label: 'Sneaky Invalid (60 under 30)', nodes: [50, 30, 70, 20, 60, null, null] },
    { id: 'dup', label: 'Duplicate Trap (30)', nodes: [50, 30, 70, 30, null, null, null] },
];

const FULL_BST = [50, 30, 70, 20, 40, 60, 80];
const INORDER_SORTED = [20, 30, 40, 50, 60, 70, 80];

const QUICK_REF_ROWS = [
    { item: 'BST Min/Max Fence', detail: 'Every node must satisfy min < node.val < max (not just parent check!)' },
    { item: 'Inorder Property', detail: 'Inorder traversal of a valid BST is strictly increasing' },
    { item: 'Predecessor', detail: 'Biggest smaller value: Left child -> slide Right; else last right-turn ancestor' },
    { item: 'Successor', detail: 'Smallest bigger value: Right child -> slide Left; else last left-turn ancestor' },
];

function fmtLim(v) {
    if (v === -Infinity) return '-∞';
    if (v === Infinity) return '+∞';
    return String(v);
}

function buildValidateTrace(nodes) {
    const steps = [];
    function dfs(idx, minVal, maxVal) {
        if (idx >= nodes.length || nodes[idx] === null) return;
        const val = nodes[idx];
        const ok = val > minVal && val < maxVal;
        steps.push({
            idx,
            val,
            minVal,
            maxVal,
            ok,
            msg: ok
                ? `Node ${val} inside (${fmtLim(minVal)}, ${fmtLim(maxVal)}) ✅`
                : `BUSTED! Node ${val} violates fence (${fmtLim(minVal)}, ${fmtLim(maxVal)}) ❌`,
        });
        if (!ok) return;
        dfs(2 * idx + 1, minVal, val);
        dfs(2 * idx + 2, val, maxVal);
    }
    dfs(0, -Infinity, Infinity);
    return steps;
}

function getInorderList(nodes) {
    const res = [];
    function dfs(idx) {
        if (idx >= nodes.length || nodes[idx] === null) return;
        dfs(2 * idx + 1);
        res.push(nodes[idx]);
        dfs(2 * idx + 2);
    }
    dfs(0);
    return res;
}

function findViolations(nodes) {
    const bad = [];
    function dfs(idx, minVal, maxVal) {
        if (idx >= nodes.length || nodes[idx] === null) return;
        const val = nodes[idx];
        if (!(val > minVal && val < maxVal)) bad.push({ idx, val, minVal, maxVal });
        dfs(2 * idx + 1, minVal, val);
        dfs(2 * idx + 2, val, maxVal);
    }
    dfs(0, -Infinity, Infinity);
    return bad;
}

function buildPredSuccTrace(targetVal, mode) {
    const steps = [];
    let idx = 0;
    let candidate = null;
    while (idx < FULL_BST.length) {
        const cur = FULL_BST[idx];
        if (mode === 'pred') {
            if (cur < targetVal) {
                candidate = cur;
                steps.push({ idx, cur, candidate, msg: `${cur} < ${targetVal} -> save pred=${cur}, go RIGHT` });
                idx = 2 * idx + 2;
            } else {
                steps.push({ idx, cur, candidate, msg: `${cur} >= ${targetVal} -> go LEFT` });
                idx = 2 * idx + 1;
            }
        } else if (cur > targetVal) {
            candidate = cur;
            steps.push({ idx, cur, candidate, msg: `${cur} > ${targetVal} -> save succ=${cur}, go LEFT` });
            idx = 2 * idx + 1;
        } else {
            steps.push({ idx, cur, candidate, msg: `${cur} <= ${targetVal} -> go RIGHT` });
            idx = 2 * idx + 2;
        }
    }
    steps.push({
        idx: -1,
        cur: null,
        candidate,
        done: true,
        msg: `Result: ${mode === 'pred' ? 'Predecessor' : 'Successor'} of ${targetVal} is ${candidate ?? 'None'}!`,
    });
    return steps;
}

export default function DsaBstValidationPredSuccVisualizer() {
    const [activeTab, setActiveTab] = useState('police'); // 'police' | 'predsucc' | 'fixer'
    const [copied, setCopied] = useState(false);

    // Tab 1: BST Police
    const [policePreset, setPolicePreset] = useState(POLICE_PRESETS[1]); // Sneaky invalid
    const [policeStep, setPoliceStep] = useState(0);
    const [isPlayingPolice, setIsPlayingPolice] = useState(false);

    // Tab 2: Pred & Succ
    const [targetNodeVal, setTargetNodeVal] = useState(40);
    const [psMode, setPsMode] = useState('pred'); // 'pred' | 'succ'
    const [psStep, setPsStep] = useState(0);
    const [isPlayingPs, setIsPlayingPs] = useState(false);

    // Tab 3: Tree Fixer
    const [fixerNodes, setFixerNodes] = useState([50, 30, 70, 20, 60, 55, 80]);
    const [selectedFixIdx, setSelectedFixIdx] = useState(4);

    const [traceLogs, setTraceLogs] = useState([
        'BST Police ready! Every node must stay inside its (min, max) grandparent fence.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const policeTrace = buildValidateTrace(policePreset.nodes);
    const curPolice = policeTrace[Math.min(policeStep, policeTrace.length - 1)];
    const policeInorder = getInorderList(policePreset.nodes);

    const psTrace = buildPredSuccTrace(targetNodeVal, psMode);
    const curPs = psTrace[Math.min(psStep, psTrace.length - 1)];

    const fixerViolations = findViolations(fixerNodes);

    useEffect(() => {
        if (!isPlayingPolice || activeTab !== 'police') return undefined;
        const t = setTimeout(() => {
            if (policeStep >= policeTrace.length - 1) {
                setIsPlayingPolice(false);
                return;
            }
            const next = policeStep + 1;
            setPoliceStep(next);
            appendTrace(policeTrace[next].msg);
        }, 700);
        return () => clearTimeout(t);
    }, [isPlayingPolice, activeTab, policeStep, policeTrace]);

    useEffect(() => {
        if (!isPlayingPs || activeTab !== 'predsucc') return undefined;
        const t = setTimeout(() => {
            if (psStep >= psTrace.length - 1) {
                setIsPlayingPs(false);
                return;
            }
            const next = psStep + 1;
            setPsStep(next);
            appendTrace(psTrace[next].msg);
        }, 700);
        return () => clearTimeout(t);
    }, [isPlayingPs, activeTab, psStep, psTrace]);

    const codeLines = (() => {
        if (activeTab === 'police' || activeTab === 'fixer') {
            return [
                'bool isValidBST(Node* root, long mn, long mx) {',
                '    if (!root) return true;',
                '    if (root->val <= mn || root->val >= mx) return false;',
                '    return isValidBST(root->left, mn, root->val) &&',
                '           isValidBST(root->right, root->val, mx);',
                '}',
            ];
        }
        return psMode === 'pred'
            ? [
                  `// Find Predecessor of ${targetNodeVal}`,
                  'Node* pred = nullptr;',
                  'while (cur) {',
                  '    if (cur->val < key) { pred = cur; cur = cur->right; }',
                  '    else cur = cur->left;',
                  '}',
              ]
            : [
                  `// Find Successor of ${targetNodeVal}`,
                  'Node* succ = nullptr;',
                  'while (cur) {',
                  '    if (cur->val > key) { succ = cur; cur = cur->left; }',
                  '    else cur = cur->right;',
                  '}',
              ];
    })();

    const activeLine = (() => {
        if (activeTab === 'police') return curPolice && !curPolice.ok ? 3 : 4;
        if (activeTab === 'fixer') return fixerViolations.length > 0 ? 3 : 2;
        return curPs?.done ? 2 : 4;
    })();

    const isErrorLine =
        (activeTab === 'police' && curPolice && !curPolice.ok) ||
        (activeTab === 'fixer' && fixerViolations.length > 0);

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const renderSvgTree = (nodes, { activeIdx = -1, badIdx = -1, onNodeClick = null, selectedIdx = -1 } = {}) => (
        <svg viewBox="0 0 360 165" className="w-full max-w-[360px] mx-auto select-none">
            {NODE_COORDS.map((nc) => {
                if (nc.parent === null || nodes[nc.idx] === null) return null;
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
                const isBad = badIdx === nc.idx;
                const isAct = activeIdx === nc.idx;
                const isSel = selectedIdx === nc.idx;
                return (
                    <g
                        key={`n-${nc.idx}`}
                        onClick={() => onNodeClick && onNodeClick(nc.idx, val)}
                        className={onNodeClick ? 'cursor-pointer' : ''}
                    >
                        <circle
                            cx={nc.x}
                            cy={nc.y}
                            r="17"
                            fill={isBad ? '#F43F5E' : isAct || isSel ? '#134E4A' : '#0D181B'}
                            stroke={isBad ? '#FDA4AF' : isAct || isSel ? '#2DD4BF' : '#334155'}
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
                        MODULE 10.16
                    </span>
                    {[
                        { id: 'police', label: '1. BST Police (Min/Max Rule)', icon: <ShieldAlert className="w-3.5 h-3.5" /> },
                        { id: 'predsucc', label: '2. Predecessor & Successor', icon: <ArrowLeftRight className="w-3.5 h-3.5" /> },
                        { id: 'fixer', label: '3. Playable Tree Fixer', icon: <Wrench className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingPolice(false);
                                setIsPlayingPs(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ bst_validate_pred_succ.cpp</span>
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

                {/* Right Panel */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'police' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {POLICE_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setPolicePreset(p);
                                                setPoliceStep(0);
                                                setIsPlayingPolice(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                policePreset.id === p.id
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
                                            const next = policeStep >= policeTrace.length - 1 ? 0 : policeStep + 1;
                                            setPoliceStep(next);
                                            appendTrace(policeTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({policeStep + 1}/{policeTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingPolice((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingPolice ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingPolice(false);
                                            setPoliceStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {renderSvgTree(policePreset.nodes, {
                                activeIdx: curPolice?.ok ? curPolice.idx : -1,
                                badIdx: curPolice && !curPolice.ok ? curPolice.idx : -1,
                            })}

                            <div
                                className={`rounded-lg border p-2 text-xs font-mono font-bold mb-1.5 ${
                                    curPolice?.ok
                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                        : 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                }`}
                            >
                                {curPolice?.msg}
                            </div>
                            <div className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
                                Inorder Strip: [{policeInorder.join(', ')}]
                            </div>
                        </div>
                    )}

                    {activeTab === 'predsucc' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {[
                                        { id: 'pred', label: 'Find Predecessor' },
                                        { id: 'succ', label: 'Find Successor' },
                                    ].map((m) => (
                                        <button
                                            key={m.id}
                                            type="button"
                                            onClick={() => {
                                                setPsMode(m.id);
                                                setPsStep(0);
                                                setIsPlayingPs(false);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                                                psMode === m.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {m.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = psStep >= psTrace.length - 1 ? 0 : psStep + 1;
                                            setPsStep(next);
                                            appendTrace(psTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({psStep + 1}/{psTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingPs((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingPs ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                </div>
                            </div>

                            {renderSvgTree(FULL_BST, {
                                activeIdx: curPs?.idx ?? -1,
                                selectedIdx: FULL_BST.indexOf(targetNodeVal),
                                onNodeClick: (_, val) => {
                                    setTargetNodeVal(val);
                                    setPsStep(0);
                                    setIsPlayingPs(false);
                                    appendTrace(`Selected node ${val}. Click Step to find ${psMode}!`);
                                },
                            })}

                            <div className="flex flex-wrap gap-1 justify-center mb-2 font-mono text-xs">
                                {INORDER_SORTED.map((v) => {
                                    const isTarget = v === targetNodeVal;
                                    const isCand = curPs?.candidate === v;
                                    return (
                                        <span
                                            key={v}
                                            className={`px-2 py-0.5 rounded border font-bold ${
                                                isTarget
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : isCand
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {v}
                                        </span>
                                    );
                                })}
                            </div>
                            <div className="text-xs font-mono font-bold text-[#047857] dark:text-[#2DD4BF]">
                                {curPs?.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'fixer' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                                    <span>Selected: {fixerNodes[selectedFixIdx]}</span>
                                    {[-10, -5, 5, 10].map((delta) => (
                                        <button
                                            key={delta}
                                            type="button"
                                            onClick={() => {
                                                setFixerNodes((prev) => {
                                                    const next = [...prev];
                                                    next[selectedFixIdx] = next[selectedFixIdx] + delta;
                                                    return next;
                                                });
                                            }}
                                            className="px-2 py-1 rounded-lg font-bold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        >
                                            {delta > 0 ? `+${delta}` : delta}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setFixerNodes([50, 30, 70, 20, 60, 55, 80]);
                                        setSelectedFixIdx(4);
                                    }}
                                    className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            {renderSvgTree(fixerNodes, {
                                selectedIdx: selectedFixIdx,
                                badIdx: fixerViolations[0]?.idx ?? -1,
                                onNodeClick: (idx) => setSelectedFixIdx(idx),
                            })}

                            <div
                                className={`rounded-lg border p-2 text-xs font-mono font-bold ${
                                    fixerViolations.length === 0
                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                        : 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                }`}
                            >
                                {fixerViolations.length === 0
                                    ? '✅ VALID BST! Every Fence Passed!'
                                    : `❌ INVALID — ${fixerViolations.length} Rule Breaker(s) Found (Node ${fixerViolations[0].val} outside (${fmtLim(fixerViolations[0].minVal)}, ${fmtLim(fixerViolations[0].maxVal)}))`}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Rule</th>
                                    <th className="px-3 py-1.5 font-semibold">How It Works</th>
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
