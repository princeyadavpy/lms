import React, { useEffect, useState } from 'react';
import {
    Check,
    Compass,
    Copy,
    Eye,
    GitFork,
    Pause,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const BUILD_PRESETS = [
    {
        id: 'bal',
        label: 'Balanced Tree',
        pre: [1, 2, 4, 5, 3, 6],
        ino: [4, 2, 5, 1, 3, 6],
        steps: [
            { root: 1, left: [4, 2, 5], right: [3, 6], placed: [1], msg: 'Pre[0]=1 is Root! Inorder splits [4,2,5] | [3,6].' },
            { root: 2, left: [4], right: [5], placed: [1, 2], msg: 'Next Pre=2 is Left Boss! Splits [4] | [5].' },
            { root: 4, left: [], right: [], placed: [1, 2, 4], msg: 'Placed leaf 4 under 2.' },
            { root: 5, left: [], right: [], placed: [1, 2, 4, 5], msg: 'Placed leaf 5 under 2.' },
            { root: 3, left: [], right: [6], placed: [1, 2, 4, 5, 3], msg: 'Next Pre=3 is Right Boss! Right child [6].' },
            { root: 6, left: [], right: [], placed: [1, 2, 4, 5, 3, 6], msg: 'Placed leaf 6 under 3. Tree complete ✅!' },
        ],
        coords: [
            { val: 1, x: 180, y: 26, px: null, py: null },
            { val: 2, x: 100, y: 78, px: 180, py: 26 },
            { val: 4, x: 55, y: 134, px: 100, py: 78 },
            { val: 5, x: 145, y: 134, px: 100, py: 78 },
            { val: 3, x: 260, y: 78, px: 180, py: 26 },
            { val: 6, x: 305, y: 134, px: 260, py: 78 },
        ],
    },
    {
        id: 'skew',
        label: 'Tricky Tree',
        pre: [3, 9, 20, 15, 7],
        ino: [9, 3, 15, 20, 7],
        steps: [
            { root: 3, left: [9], right: [15, 20, 7], placed: [3], msg: 'Pre[0]=3 is Root! Inorder splits [9] | [15,20,7].' },
            { root: 9, left: [], right: [], placed: [3, 9], msg: 'Placed leaf 9 on left of 3.' },
            { root: 20, left: [15], right: [7], placed: [3, 9, 20], msg: 'Next Pre=20 is Right Boss! Splits [15] | [7].' },
            { root: 15, left: [], right: [], placed: [3, 9, 20, 15], msg: 'Placed 15 on left of 20.' },
            { root: 7, left: [], right: [], placed: [3, 9, 20, 15, 7], msg: 'Placed 7 on right of 20. Tree complete ✅!' },
        ],
        coords: [
            { val: 3, x: 180, y: 26, px: null, py: null },
            { val: 9, x: 100, y: 78, px: 180, py: 26 },
            { val: 20, x: 260, y: 78, px: 180, py: 26 },
            { val: 15, x: 215, y: 134, px: 260, py: 78 },
            { val: 7, x: 305, y: 134, px: 260, py: 78 },
        ],
    },
];

// Shared 7-node tree for Views & Boundary
const VIEW_NODES = [
    { val: 1, x: 180, y: 26, px: null, py: null, lvl: 0, hd: 0 },
    { val: 2, x: 100, y: 78, px: 180, py: 26, lvl: 1, hd: -1 },
    { val: 3, x: 260, y: 78, px: 180, py: 26, lvl: 1, hd: 1 },
    { val: 4, x: 55, y: 134, px: 100, py: 78, lvl: 2, hd: -2 },
    { val: 5, x: 145, y: 134, px: 100, py: 78, lvl: 2, hd: 0 },
    { val: 6, x: 215, y: 134, px: 260, py: 78, lvl: 2, hd: 0 },
    { val: 7, x: 305, y: 134, px: 260, py: 78, lvl: 2, hd: 2 },
];

const VIEW_MODES = {
    left: { label: 'Left View', visible: [1, 2, 4], desc: 'First node at each level (from left)' },
    right: { label: 'Right View', visible: [1, 3, 7], desc: 'Last node at each level (from right)' },
    top: { label: 'Top View', visible: [4, 2, 1, 3, 7], desc: 'First node per HD column (-2..+2)' },
    bottom: { label: 'Bottom View', visible: [4, 2, 6, 3, 7], desc: 'Last node per HD column (-2..+2)' },
};

const BOUNDARY_STAGES = [
    { id: 'root', label: '1. Root', nodes: [1], color: '#134E4A', msg: 'Root: [1]' },
    { id: 'left', label: '2. Left Wall', nodes: [2], color: '#0284C7', msg: 'Left Wall (skip leaf 4): [2]' },
    { id: 'leaves', label: '3. Bottom Leaves', nodes: [4, 5, 6, 7], color: '#047857', msg: 'Leaves (L->R): [4, 5, 6, 7]' },
    { id: 'right', label: '4. Right Wall (Rev)', nodes: [3], color: '#D97706', msg: 'Right Wall reversed (skip leaf 7): [3]' },
];

const QUICK_REF_ROWS = [
    { topic: 'Build from Traversals', detail: 'Preorder[0] = Root; find Root in Inorder to split Left | Right' },
    { topic: 'Left / Right View', detail: 'BFS/DFS keeping first (Left) or last (Right) node at each level' },
    { topic: 'Top / Bottom View', detail: 'BFS with Horizontal Distance (HD): first (Top) or last (Bottom) per HD' },
    { topic: 'Boundary Traversal', detail: 'Root + Left Wall (no leaves) + All Leaves + Reverse Right Wall (no leaves)' },
];

export default function DsaTreeViewsBoundaryVisualizer() {
    const [activeTab, setActiveTab] = useState('build'); // 'build' | 'views' | 'boundary'
    const [copied, setCopied] = useState(false);

    // Tab 1: Build Tree
    const [buildPreset, setBuildPreset] = useState(BUILD_PRESETS[0]);
    const [buildStep, setBuildStep] = useState(0);
    const [isPlayingBuild, setIsPlayingBuild] = useState(false);

    // Tab 2: Flashlight Views
    const [viewMode, setViewMode] = useState('left');
    const [viewStep, setViewStep] = useState(3);
    const [isPlayingView, setIsPlayingView] = useState(false);

    // Tab 3: Boundary
    const [boundStep, setBoundStep] = useState(3);
    const [isPlayingBound, setIsPlayingBound] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Tree Traversals & Views ready! Preorder picks the Boss; Inorder splits Left | Right.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const curBuild = buildPreset.steps[Math.min(buildStep, buildPreset.steps.length - 1)];
    const curView = VIEW_MODES[viewMode];
    const shownViewNodes = curView.visible.slice(0, viewStep);

    useEffect(() => {
        if (!isPlayingBuild || activeTab !== 'build') return undefined;
        const t = setTimeout(() => {
            if (buildStep >= buildPreset.steps.length - 1) {
                setIsPlayingBuild(false);
                return;
            }
            const next = buildStep + 1;
            setBuildStep(next);
            appendTrace(buildPreset.steps[next].msg);
        }, 700);
        return () => clearTimeout(t);
    }, [isPlayingBuild, activeTab, buildStep, buildPreset]);

    useEffect(() => {
        if (!isPlayingView || activeTab !== 'views') return undefined;
        const t = setTimeout(() => {
            if (viewStep >= curView.visible.length) {
                setIsPlayingView(false);
                return;
            }
            setViewStep((s) => s + 1);
        }, 600);
        return () => clearTimeout(t);
    }, [isPlayingView, activeTab, viewStep, curView.visible.length]);

    useEffect(() => {
        if (!isPlayingBound || activeTab !== 'boundary') return undefined;
        const t = setTimeout(() => {
            if (boundStep >= BOUNDARY_STAGES.length - 1) {
                setIsPlayingBound(false);
                return;
            }
            const next = boundStep + 1;
            setBoundStep(next);
            appendTrace(BOUNDARY_STAGES[next].msg);
        }, 700);
        return () => clearTimeout(t);
    }, [isPlayingBound, activeTab, boundStep]);

    const codeLines = (() => {
        if (activeTab === 'build') {
            return [
                'Node* build(int preIdx, int inL, int inR) {',
                '    Node* root = new Node(pre[preIdx]);',
                '    int mid = inMap[root->val]; // Split Left | Right',
                '    root->left = build(preIdx + 1, inL, mid - 1);',
                '    root->right = build(preIdx + 1 + (mid - inL), mid + 1, inR);',
                '}',
            ];
        }
        if (activeTab === 'views') {
            return [
                `// ${curView.label}: ${curView.desc}`,
                viewMode === 'left' || viewMode === 'right'
                    ? 'if (lvl == ans.size()) ans.push_back(node->val);'
                    : 'if (!hdMap.count(hd)) hdMap[hd] = node->val; // or overwrite for Bottom',
            ];
        }
        return [
            'ans.push_back(root->val);          // 1. Root',
            'addLeftBoundary(root->left, ans);  // 2. Left Wall (no leaves)',
            'addLeaves(root, ans);              // 3. Bottom Leaves',
            'addRightBoundary(root->right, ans);// 4. Reverse Right Wall',
        ];
    })();

    const activeLine = (() => {
        if (activeTab === 'build') return 3;
        if (activeTab === 'views') return 2;
        return boundStep + 1;
    })();

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const boundaryCombined = BOUNDARY_STAGES.slice(0, boundStep + 1).flatMap((s) => s.nodes);

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 10.17
                    </span>
                    {[
                        { id: 'build', label: '1. Build Tree from Lists', icon: <GitFork className="w-3.5 h-3.5" /> },
                        { id: 'views', label: '2. Flashlight Views (L/R/Top/Bottom)', icon: <Eye className="w-3.5 h-3.5" /> },
                        { id: 'boundary', label: '3. Boundary Walk (Outline)', icon: <Compass className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingBuild(false);
                                setIsPlayingView(false);
                                setIsPlayingBound(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ tree_views_boundary.cpp</span>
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
                    {activeTab === 'build' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {BUILD_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setBuildPreset(p);
                                                setBuildStep(0);
                                                setIsPlayingBuild(false);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                                                buildPreset.id === p.id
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
                                            const next = buildStep >= buildPreset.steps.length - 1 ? 0 : buildStep + 1;
                                            setBuildStep(next);
                                            appendTrace(buildPreset.steps[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({buildStep + 1}/{buildPreset.steps.length})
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

                            <div className="flex flex-wrap gap-2 text-[11px] font-mono mb-2">
                                <span>Pre: [{buildPreset.pre.join(', ')}]</span>
                                <span>In: [{buildPreset.ino.join(', ')}]</span>
                            </div>

                            <svg viewBox="0 0 360 158" className="w-full max-w-[360px] mx-auto">
                                {buildPreset.coords.map((n) => {
                                    if (!curBuild.placed.includes(n.val) || n.px === null) return null;
                                    return (
                                        <line
                                            key={`e-${n.val}`}
                                            x1={n.px}
                                            y1={n.py}
                                            x2={n.x}
                                            y2={n.y}
                                            stroke="currentColor"
                                            strokeOpacity="0.25"
                                            strokeWidth="2"
                                        />
                                    );
                                })}
                                {buildPreset.coords.map((n) => {
                                    const isPlaced = curBuild.placed.includes(n.val);
                                    if (!isPlaced) return null;
                                    const isBoss = curBuild.root === n.val;
                                    return (
                                        <g key={`n-${n.val}`}>
                                            <circle
                                                cx={n.x}
                                                cy={n.y}
                                                r="16"
                                                fill={isBoss ? '#134E4A' : '#0D181B'}
                                                stroke={isBoss ? '#2DD4BF' : '#334155'}
                                                strokeWidth="2.5"
                                            />
                                            <text
                                                x={n.x}
                                                y={n.y + 4}
                                                textAnchor="middle"
                                                fill="#F8FAFC"
                                                fontSize="11"
                                                fontFamily="monospace"
                                                fontWeight="bold"
                                            >
                                                {n.val}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curBuild.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'views' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-1.5 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {Object.entries(VIEW_MODES).map(([id, cfg]) => (
                                        <button
                                            key={id}
                                            type="button"
                                            onClick={() => {
                                                setViewMode(id);
                                                setViewStep(cfg.visible.length);
                                                setIsPlayingView(false);
                                                appendTrace(`${cfg.label}: [${cfg.visible.join(', ')}]`);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                                                viewMode === id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {cfg.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setViewStep((s) => (s >= curView.visible.length ? 1 : s + 1))}
                                        className="px-2 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({shownViewNodes.length}/{curView.visible.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (viewStep >= curView.visible.length) setViewStep(0);
                                            setIsPlayingView((p) => !p);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingView ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                </div>
                            </div>

                            <svg viewBox="0 0 360 158" className="w-full max-w-[360px] mx-auto">
                                {VIEW_NODES.map((n) =>
                                    n.px !== null ? (
                                        <line
                                            key={`ve-${n.val}`}
                                            x1={n.px}
                                            y1={n.py}
                                            x2={n.x}
                                            y2={n.y}
                                            stroke="currentColor"
                                            strokeOpacity="0.25"
                                            strokeWidth="2"
                                        />
                                    ) : null
                                )}
                                {VIEW_NODES.map((n) => {
                                    const vis = shownViewNodes.includes(n.val);
                                    return (
                                        <g key={`vn-${n.val}`} opacity={vis ? 1 : 0.35}>
                                            <circle
                                                cx={n.x}
                                                cy={n.y}
                                                r="16"
                                                fill={vis ? '#047857' : '#0D181B'}
                                                stroke={vis ? '#2DD4BF' : '#334155'}
                                                strokeWidth="2.5"
                                            />
                                            <text
                                                x={n.x}
                                                y={n.y + 4}
                                                textAnchor="middle"
                                                fill="#F8FAFC"
                                                fontSize="11"
                                                fontFamily="monospace"
                                                fontWeight="bold"
                                            >
                                                {n.val}
                                            </text>
                                            {(viewMode === 'top' || viewMode === 'bottom') && (
                                                <text
                                                    x={n.x}
                                                    y={n.y + 27}
                                                    textAnchor="middle"
                                                    fill="currentColor"
                                                    fontSize="8.5"
                                                    fontFamily="monospace"
                                                    opacity="0.7"
                                                >
                                                    HD:{n.hd}
                                                </text>
                                            )}
                                        </g>
                                    );
                                })}
                            </svg>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                🔦 {curView.label}: [{shownViewNodes.join(', ')}] — {curView.desc}
                            </div>
                        </div>
                    )}

                    {activeTab === 'boundary' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {BOUNDARY_STAGES.map((st, idx) => (
                                        <button
                                            key={st.id}
                                            type="button"
                                            onClick={() => {
                                                setBoundStep(idx);
                                                setIsPlayingBound(false);
                                                appendTrace(st.msg);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                boundStep === idx
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {st.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingBound((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingBound ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingBound(false);
                                            setBoundStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <svg viewBox="0 0 360 158" className="w-full max-w-[360px] mx-auto">
                                {VIEW_NODES.map((n) =>
                                    n.px !== null ? (
                                        <line
                                            key={`be-${n.val}`}
                                            x1={n.px}
                                            y1={n.py}
                                            x2={n.x}
                                            y2={n.y}
                                            stroke="currentColor"
                                            strokeOpacity="0.25"
                                            strokeWidth="2"
                                        />
                                    ) : null
                                )}
                                {VIEW_NODES.map((n) => {
                                    const stage = BOUNDARY_STAGES.slice(0, boundStep + 1).find((s) => s.nodes.includes(n.val));
                                    return (
                                        <g key={`bn-${n.val}`}>
                                            <circle
                                                cx={n.x}
                                                cy={n.y}
                                                r="16"
                                                fill={stage ? stage.color : '#0D181B'}
                                                stroke={stage ? '#2DD4BF' : '#334155'}
                                                strokeWidth="2.5"
                                            />
                                            <text
                                                x={n.x}
                                                y={n.y + 4}
                                                textAnchor="middle"
                                                fill="#F8FAFC"
                                                fontSize="11"
                                                fontFamily="monospace"
                                                fontWeight="bold"
                                            >
                                                {n.val}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                Boundary Output: [{boundaryCombined.join(', ')}] (Corner leaves 4 &amp; 7 counted once!)
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Technique</th>
                                    <th className="px-3 py-1.5 font-semibold">Core Rule (O(n) Time)</th>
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
