import React, { useEffect, useMemo, useState } from 'react';
import {
    Check,
    Copy,
    GitFork,
    Pause,
    Play,
    RotateCcw,
    Search,
    StickyNote,
    Terminal,
} from 'lucide-react';

const ARR_PRESETS = [
    { id: 'p1', label: '[2,1,5,3,4,2,6,1]', arr: [2, 1, 5, 3, 4, 2, 6, 1] },
    { id: 'p2', label: '[1,3,5,7,9,11,2,4]', arr: [1, 3, 5, 7, 9, 11, 2, 4] },
];

const QUICK_REF_ROWS = [
    { topic: 'Build', rule: 'O(n) | Size ≈ 4n' },
    { topic: 'Range Query [L..R]', rule: 'O(log n) (3 cases: No Overlap, Total Overlap, Partial)' },
    { topic: 'Point Update', rule: 'O(log n) — update leaf & bubble UP' },
    { topic: 'Lazy Propagation', rule: 'Range Add [L..R] in O(log n) using lazy[] IOU tags!' },
];

// Fixed clean 4-level layout for 8 leaves (heap indices 1..15)
const NODE_POS = {
    1: { x: 180, y: 22 },
    2: { x: 96, y: 58 },
    3: { x: 264, y: 58 },
    4: { x: 54, y: 96 },
    5: { x: 138, y: 96 },
    6: { x: 222, y: 96 },
    7: { x: 306, y: 96 },
    8: { x: 33, y: 136 },
    9: { x: 75, y: 136 },
    10: { x: 117, y: 136 },
    11: { x: 159, y: 136 },
    12: { x: 201, y: 136 },
    13: { x: 243, y: 136 },
    14: { x: 285, y: 136 },
    15: { x: 327, y: 136 },
};

const NODE_RANGE = {
    1: [0, 7],
    2: [0, 3],
    3: [4, 7],
    4: [0, 1],
    5: [2, 3],
    6: [4, 5],
    7: [6, 7],
    8: [0, 0],
    9: [1, 1],
    10: [2, 2],
    11: [3, 3],
    12: [4, 4],
    13: [5, 5],
    14: [6, 6],
    15: [7, 7],
};

function computeTree(arr, mode) {
    const tree = Array(16).fill(null);
    const build = (idx, l, r) => {
        if (l === r) {
            tree[idx] = arr[l];
            return tree[idx];
        }
        const mid = Math.floor((l + r) / 2);
        const lv = build(idx * 2, l, mid);
        const rv = build(idx * 2 + 1, mid + 1, r);
        tree[idx] = mode === 'sum' ? lv + rv : Math.min(lv, rv);
        return tree[idx];
    };
    build(1, 0, 7);
    return tree;
}

function buildStepTrace(arr, mode) {
    const tree = Array(16).fill(null);
    const steps = [
        {
            tree: [...tree],
            active: 1,
            phase: 'split',
            line: 1,
            msg: `Split [0..7] recursively into halves down to 8 leaves.`,
        },
    ];

    const dfs = (idx, l, r) => {
        if (l === r) {
            tree[idx] = arr[l];
            steps.push({
                tree: [...tree],
                active: idx,
                phase: 'leaf',
                line: 2,
                msg: `Leaf [${l}..${r}] = ${arr[l]}.`,
            });
            return tree[idx];
        }
        const mid = Math.floor((l + r) / 2);
        const lv = dfs(idx * 2, l, mid);
        const rv = dfs(idx * 2 + 1, mid + 1, r);
        tree[idx] = mode === 'sum' ? lv + rv : Math.min(lv, rv);
        steps.push({
            tree: [...tree],
            active: idx,
            phase: 'bubble',
            line: 4,
            msg: `Bubble UP [${l}..${r}] = ${mode === 'sum' ? `${lv} + ${rv}` : `min(${lv}, ${rv})`} = ${tree[idx]}.`,
        });
        return tree[idx];
    };

    dfs(1, 0, 7);
    return steps;
}

function buildQueryTrace(tree, ql, qr) {
    const status = {};
    const picked = [];
    const steps = [
        {
            status: {},
            active: 1,
            picked: [],
            visited: 0,
            line: 1,
            msg: `Query Sum [${ql}..${qr}] starting at root [0..7].`,
        },
    ];
    let visited = 0;

    const dfs = (idx, l, r) => {
        visited += 1;
        if (r < ql || l > qr) {
            status[idx] = 'none';
            steps.push({
                status: { ...status },
                active: idx,
                picked: [...picked],
                visited,
                line: 2,
                msg: `[${l}..${r}] -> NO OVERLAP! Return 0.`,
            });
            return 0;
        }
        if (l >= ql && r <= qr) {
            status[idx] = 'total';
            picked.push(tree[idx]);
            steps.push({
                status: { ...status },
                active: idx,
                picked: [...picked],
                visited,
                line: 3,
                msg: `[${l}..${r}] -> TOTAL OVERLAP! Grab ${tree[idx]} immediately!`,
            });
            return tree[idx];
        }
        status[idx] = 'partial';
        steps.push({
            status: { ...status },
            active: idx,
            picked: [...picked],
            visited,
            line: 4,
            msg: `[${l}..${r}] -> PARTIAL OVERLAP! Ask left & right kids.`,
        });
        const mid = Math.floor((l + r) / 2);
        return dfs(idx * 2, l, mid) + dfs(idx * 2 + 1, mid + 1, r);
    };

    const total = dfs(1, 0, 7);
    steps.push({
        status: { ...status },
        active: null,
        picked: [...picked],
        visited,
        line: 5,
        msg: `Answer [${ql}..${qr}] = ${picked.join(' + ')} = ${total}! (Visited ${visited} nodes vs ${qr - ql + 1} brute-force loops)`,
    });
    return steps;
}

export default function DsaSegmentTreeLazyVisualizer() {
    const [activeTab, setActiveTab] = useState('build');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 15.3 ready: Build manager sums, query ranges in O(log n), and stick yellow LAZY IOU notes!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: Build
    const [arrPreset, setArrPreset] = useState(ARR_PRESETS[0]);
    const [buildMode, setBuildMode] = useState('sum'); // 'sum' | 'min'
    const [buildStep, setBuildStep] = useState(0);
    const [isPlayingBuild, setIsPlayingBuild] = useState(false);

    const buildTrace = useMemo(() => buildStepTrace(arrPreset.arr, buildMode), [arrPreset, buildMode]);
    const curBuild = buildTrace[Math.min(buildStep, buildTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingBuild) return undefined;
        const t = setTimeout(() => {
            if (buildStep < buildTrace.length - 1) {
                const next = buildStep + 1;
                setBuildStep(next);
                appendTrace(buildTrace[next].msg);
            } else {
                setIsPlayingBuild(false);
            }
        }, 550);
        return () => clearTimeout(t);
    }, [isPlayingBuild, buildStep, buildTrace]);

    // Tab 2: Range Query & Point Update
    const [qArr, setQArr] = useState(ARR_PRESETS[0].arr);
    const [ql, setQl] = useState(1);
    const [qr, setQr] = useState(5);
    const [qStep, setQStep] = useState(0);
    const [isPlayingQ, setIsPlayingQ] = useState(false);
    const [updIdx, setUpdIdx] = useState(2);
    const [updVal, setUpdVal] = useState(9);

    const qTree = useMemo(() => computeTree(qArr, 'sum'), [qArr]);
    const qTrace = useMemo(() => buildQueryTrace(qTree, ql, qr), [qTree, ql, qr]);
    const curQ = qTrace[Math.min(qStep, qTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingQ) return undefined;
        const t = setTimeout(() => {
            if (qStep < qTrace.length - 1) {
                const next = qStep + 1;
                setQStep(next);
                appendTrace(qTrace[next].msg);
            } else {
                setIsPlayingQ(false);
            }
        }, 650);
        return () => clearTimeout(t);
    }, [isPlayingQ, qStep, qTrace]);

    const applyPointUpdate = () => {
        const next = [...qArr];
        next[updIdx] = updVal;
        setQArr(next);
        setQStep(0);
        setIsPlayingQ(false);
        appendTrace(`Point Update: arr[${updIdx}] = ${updVal} -> bubbled up O(log n) path to root!`);
    };

    // Tab 3: Lazy Propagation (IOU Notes)
    const [lazyTree, setLazyTree] = useState(() => computeTree(ARR_PRESETS[0].arr, 'sum'));
    const [lazyTags, setLazyTags] = useState(() => Array(16).fill(0));
    const [lazyMsg, setLazyMsg] = useState('Click "1. Add +3 to [0..3]" to stick a yellow LAZY +3 IOU note!');
    const [lazyLine, setLazyLine] = useState(1);

    const resetLazy = () => {
        setLazyTree(computeTree(ARR_PRESETS[0].arr, 'sum'));
        setLazyTags(Array(16).fill(0));
        setLazyMsg('Reset! Click "1. Add +3 to [0..3]" then "2. Query [0..1]" to watch pushDown()!');
        setLazyLine(1);
    };

    const runLazyAdd = (l, r, val) => {
        const t = [...lazyTree];
        const lz = [...lazyTags];
        const updateRange = (idx, nl, nr) => {
            if (nr < l || nl > r) return;
            if (nl >= l && nr <= r) {
                t[idx] += (nr - nl + 1) * val;
                if (nl !== nr) lz[idx] += val;
                return;
            }
            const mid = Math.floor((nl + nr) / 2);
            updateRange(idx * 2, nl, mid);
            updateRange(idx * 2 + 1, mid + 1, nr);
            t[idx] = t[idx * 2] + t[idx * 2 + 1];
        };
        updateRange(1, 0, 7);
        setLazyTree(t);
        setLazyTags(lz);
        const msg = `Range Add +${val} to [${l}..${r}]: Updated manager node & stuck LAZY +${val} IOU note! Children untouched!`;
        setLazyMsg(msg);
        setLazyLine(3);
        appendTrace(msg);
    };

    const runLazyQuery = (l, r) => {
        const t = [...lazyTree];
        const lz = [...lazyTags];
        let pushed = false;
        const queryRange = (idx, nl, nr) => {
            if (nr < l || nl > r) return 0;
            if (lz[idx] !== 0) {
                pushed = true;
                const mid = Math.floor((nl + nr) / 2);
                t[idx * 2] += (mid - nl + 1) * lz[idx];
                t[idx * 2 + 1] += (nr - mid) * lz[idx];
                if (nl !== mid) lz[idx * 2] += lz[idx];
                if (mid + 1 !== nr) lz[idx * 2 + 1] += lz[idx];
                lz[idx] = 0;
            }
            if (nl >= l && nr <= r) return t[idx];
            const mid = Math.floor((nl + nr) / 2);
            return queryRange(idx * 2, nl, mid) + queryRange(idx * 2 + 1, mid + 1, nr);
        };
        const ans = queryRange(1, 0, 7);
        setLazyTree(t);
        setLazyTags(lz);
        const msg = pushed
            ? `pushDown() fired! Passed LAZY IOU down to kids, cleared parent to 0. Query [${l}..${r}] = ${ans}!`
            : `Query [${l}..${r}] = ${ans}!`;
        setLazyMsg(msg);
        setLazyLine(pushed ? 5 : 6);
        appendTrace(msg);
    };

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'build') {
            return [
                'void build(int node, int l, int r) {',
                '    if (l == r) { tree[node] = arr[l]; return; }',
                '    int mid = (l + r) / 2;',
                `    build(2*node, l, mid); build(2*node+1, mid+1, r);`,
                `    tree[node] = ${buildMode === 'sum' ? 'tree[2*node] + tree[2*node+1]' : 'min(tree[2*node], tree[2*node+1])'};`,
                '}',
            ];
        }
        if (activeTab === 'query') {
            return [
                'int query(int node, int l, int r, int ql, int qr) {',
                '    if (r < ql || l > qr) return 0; // NO OVERLAP',
                '    if (l >= ql && r <= qr) return tree[node]; // TOTAL!',
                '    int mid = (l + r) / 2; // PARTIAL',
                '    return query(2*node, l, mid, ql, qr) + query(2*node+1, mid+1, r, ql, qr);',
                '}',
            ];
        }
        return [
            'if (l >= ql && r <= qr) {',
            '    tree[node] += (r - l + 1) * val;',
            '    lazy[node] += val; return; // Stick IOU & STOP!',
            '}',
            'pushDown(node, l, r); // Pass lazy[node] to children when needed!',
            'return query(2*node, ...) + query(2*node+1, ...);',
        ];
    })();

    const activeLine =
        activeTab === 'build' ? curBuild.line : activeTab === 'query' ? curQ.line : lazyLine;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const renderSvgTree = (treeArr, getStyle, lazyArr = null) => (
        <svg viewBox="0 0 360 156" className="w-full max-w-[360px] mx-auto select-none">
            {Array.from({ length: 7 }, (_, i) => i + 1).map((p) => {
                const posP = NODE_POS[p];
                const posL = NODE_POS[p * 2];
                const posR = NODE_POS[p * 2 + 1];
                return (
                    <g key={`edges-${p}`}>
                        <line x1={posP.x} y1={posP.y} x2={posL.x} y2={posL.y} stroke="#94A3B8" strokeOpacity="0.5" strokeWidth="1.5" />
                        <line x1={posP.x} y1={posP.y} x2={posR.x} y2={posR.y} stroke="#94A3B8" strokeOpacity="0.5" strokeWidth="1.5" />
                    </g>
                );
            })}
            {Array.from({ length: 15 }, (_, i) => i + 1).map((idx) => {
                const pos = NODE_POS[idx];
                const [l, r] = NODE_RANGE[idx];
                const val = treeArr[idx];
                const { fill, stroke } = getStyle(idx);
                const lz = lazyArr ? lazyArr[idx] : 0;
                return (
                    <g key={idx}>
                        <circle cx={pos.x} cy={pos.y} r="12" fill={fill} stroke={stroke} strokeWidth="2" />
                        <text x={pos.x} y={pos.y + 3.5} textAnchor="middle" fill="#FFFFFF" fontSize="9.5" fontFamily="monospace" fontWeight="bold">
                            {val === null ? '?' : val}
                        </text>
                        <text x={pos.x} y={pos.y + 18} textAnchor="middle" fontSize="6.5" fontFamily="monospace" fill="currentColor" opacity="0.65">
                            [{l}{l === r ? '' : `..${r}`}]
                        </text>
                        {lz > 0 && (
                            <g>
                                <rect x={pos.x + 6} y={pos.y - 16} width="26" height="11" rx="3" fill="#F59E0B" />
                                <text x={pos.x + 19} y={pos.y - 8} textAnchor="middle" fontSize="7" fontFamily="monospace" fontWeight="bold" fill="#091315">
                                    +{lz}
                                </text>
                            </g>
                        )}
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
                        MODULE 15.3
                    </span>
                    {[
                        { id: 'build', label: '1. Build Segment Tree', icon: <GitFork className="w-3.5 h-3.5" /> },
                        { id: 'query', label: '2. Range Query & Point Update', icon: <Search className="w-3.5 h-3.5" /> },
                        { id: 'lazy', label: '3. Lazy Propagation (IOU Notes)', icon: <StickyNote className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingBuild(false);
                                setIsPlayingQ(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ segment_tree_lazy.cpp</span>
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
                    {activeTab === 'build' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {ARR_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setArrPreset(p);
                                                setBuildStep(0);
                                                setIsPlayingBuild(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[10.5px] font-mono font-semibold border ${
                                                arrPreset.id === p.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setBuildMode((m) => (m === 'sum' ? 'min' : 'sum'));
                                            setBuildStep(0);
                                            setIsPlayingBuild(false);
                                        }}
                                        className="px-2 py-1 rounded-lg text-[11px] font-semibold border border-teal-500/40 bg-teal-50 text-[#134E4A] dark:bg-[#0D181B] dark:text-[#2DD4BF]"
                                    >
                                        Mode: {buildMode === 'sum' ? 'Sum' : 'Min'}
                                    </button>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setBuildStep((s) => (s >= buildTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({buildStep + 1}/{buildTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingBuild((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingBuild ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingBuild(false);
                                            setBuildStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {renderSvgTree(curBuild.tree, (idx) => ({
                                fill: curBuild.active === idx ? '#047857' : curBuild.tree[idx] !== null ? '#134E4A' : '#0D181B',
                                stroke: curBuild.active === idx ? '#2DD4BF' : '#94A3B8',
                            }))}

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curBuild.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'query' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                                    <span>L:</span>
                                    <select
                                        value={ql}
                                        onChange={(e) => {
                                            const v = Number(e.target.value);
                                            setQl(v);
                                            if (v > qr) setQr(v);
                                            setQStep(0);
                                        }}
                                        className="px-1.5 py-0.5 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    >
                                        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                                            <option key={i} value={i}>{i}</option>
                                        ))}
                                    </select>
                                    <span>R:</span>
                                    <select
                                        value={qr}
                                        onChange={(e) => {
                                            const v = Number(e.target.value);
                                            setQr(v);
                                            if (v < ql) setQl(v);
                                            setQStep(0);
                                        }}
                                        className="px-1.5 py-0.5 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    >
                                        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                                            <option key={i} value={i}>{i}</option>
                                        ))}
                                    </select>
                                    <span className="ml-1">arr[</span>
                                    <select
                                        value={updIdx}
                                        onChange={(e) => setUpdIdx(Number(e.target.value))}
                                        className="px-1 py-0.5 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    >
                                        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                                            <option key={i} value={i}>{i}</option>
                                        ))}
                                    </select>
                                    <span>]=</span>
                                    <input
                                        type="number"
                                        value={updVal}
                                        onChange={(e) => setUpdVal(Number(e.target.value))}
                                        className="w-10 px-1 py-0.5 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    />
                                    <button
                                        type="button"
                                        onClick={applyPointUpdate}
                                        className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-300 font-semibold dark:bg-amber-500/20 dark:text-amber-200"
                                    >
                                        Update
                                    </button>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setQStep((s) => (s >= qTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({qStep + 1}/{qTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingQ((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingQ ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingQ(false);
                                            setQStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {renderSvgTree(qTree, (idx) => {
                                const st = curQ.status[idx];
                                return {
                                    fill:
                                        st === 'total'
                                            ? '#047857'
                                            : st === 'partial'
                                            ? '#D97706'
                                            : st === 'none'
                                            ? '#334155'
                                            : '#0D181B',
                                    stroke: curQ.active === idx ? '#2DD4BF' : '#94A3B8',
                                };
                            })}

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curQ.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'lazy' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => runLazyAdd(0, 3, 3)}
                                        className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-amber-500 text-white"
                                    >
                                        1. Add +3 to [0..3]
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => runLazyQuery(0, 1)}
                                        className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        2. Query [0..1] (pushDown!)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => runLazyAdd(4, 7, 2)}
                                        className="px-2 py-1 rounded-lg text-[11px] font-semibold border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-100 dark:bg-[#0D181B]"
                                    >
                                        Add +2 to [4..7]
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={resetLazy}
                                    className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            {renderSvgTree(
                                lazyTree,
                                (idx) => ({
                                    fill: lazyTags[idx] > 0 ? '#B45309' : '#0D181B',
                                    stroke: lazyTags[idx] > 0 ? '#F59E0B' : '#2DD4BF',
                                }),
                                lazyTags
                            )}

                            <div className="mt-2 rounded-lg border border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-500/15 dark:text-amber-200 p-2 text-xs font-mono font-bold">
                                {lazyMsg}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Operation</th>
                                    <th className="px-3 py-1.5 font-semibold">Rule &amp; Complexity</th>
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
