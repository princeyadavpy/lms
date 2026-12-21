import React, { useEffect, useState } from 'react';
import {
    Check,
    Copy,
    GitBranch,
    ListOrdered,
    Pause,
    Play,
    RotateCcw,
    Terminal,
    Users,
} from 'lucide-react';

const DAG_NODES = [
    { id: 'A', x: 70, y: 40 },
    { id: 'B', x: 180, y: 40 },
    { id: 'C', x: 290, y: 40 },
    { id: 'D', x: 125, y: 120 },
    { id: 'E', x: 235, y: 120 },
];

const DAG_BASE_EDGES = [
    ['A', 'B'],
    ['B', 'C'],
    ['A', 'D'],
    ['D', 'E'],
    ['E', 'C'],
];

const TOPO_PRESETS = [
    {
        id: 'course',
        label: 'Course Prereqs (5 Nodes)',
        nodes: DAG_NODES,
        edges: DAG_BASE_EDGES,
    },
    {
        id: 'pipe',
        label: 'Build Pipeline (6 Nodes)',
        nodes: [
            { id: 'A', x: 55, y: 40 },
            { id: 'B', x: 155, y: 40 },
            { id: 'C', x: 255, y: 40 },
            { id: 'D', x: 105, y: 120 },
            { id: 'E', x: 205, y: 120 },
            { id: 'F', x: 305, y: 120 },
        ],
        edges: [
            ['A', 'B'],
            ['A', 'D'],
            ['B', 'C'],
            ['D', 'E'],
            ['B', 'E'],
            ['C', 'F'],
            ['E', 'F'],
        ],
    },
];

const SCC_NODES = [
    { id: 'A', x: 65, y: 38 },
    { id: 'B', x: 145, y: 38 },
    { id: 'C', x: 105, y: 118 },
    { id: 'D', x: 245, y: 38 },
    { id: 'E', x: 295, y: 118 },
];

const SCC_EDGES = [
    ['A', 'B'],
    ['B', 'C'],
    ['C', 'A'],
    ['B', 'D'],
    ['D', 'E'],
    ['E', 'D'],
];

const QUICK_REF_ROWS = [
    { item: 'DAG Check (3-Color DFS)', detail: 'White=unvisited, Amber=active path, Emerald=safe; hitting Amber = Cycle!' },
    { item: "Kahn's Topo Sort", detail: 'Queue in-degree 0 nodes; pop & decrement neighbors | Cycle if count < V' },
    { item: 'Kosaraju SCC', detail: 'Pass 1: Finish Stack -> Flip all edges -> Pass 2: DFS from Stack' },
    { item: 'Complexity', detail: 'O(V + E) Time & Space for all three directed graph algorithms' },
];

function buildDagTrace(hasBackEdge) {
    const edges = hasBackEdge ? [...DAG_BASE_EDGES, ['E', 'A']] : DAG_BASE_EDGES;
    const adj = {};
    DAG_NODES.forEach((n) => {
        adj[n.id] = [];
    });
    edges.forEach(([u, v]) => adj[u].push(v));

    const color = {};
    DAG_NODES.forEach((n) => {
        color[n.id] = 'white';
    });

    const steps = [];
    let cycleEdge = null;

    function dfs(u) {
        if (cycleEdge) return;
        color[u] = 'amber';
        steps.push({ color: { ...color }, cycleEdge: null, msg: `Visiting ${u} (Amber — on active path)` });
        for (let i = 0; i < adj[u].length; i += 1) {
            const v = adj[u][i];
            if (color[v] === 'amber') {
                cycleEdge = [u, v];
                steps.push({
                    color: { ...color },
                    cycleEdge,
                    msg: `CYCLE DETECTED! ${u} → ${v} hit an Amber node on current path ❌`,
                });
                return;
            }
            if (color[v] === 'white') {
                dfs(v);
                if (cycleEdge) return;
            }
        }
        color[u] = 'emerald';
        steps.push({ color: { ...color }, cycleEdge: null, msg: `Cleared ${u} (Emerald — safe!)` });
    }

    DAG_NODES.forEach((n) => {
        if (!cycleEdge && color[n.id] === 'white') dfs(n.id);
    });
    return { edges, steps };
}

function buildKahnTrace(nodes, edges) {
    const inDeg = {};
    const adj = {};
    nodes.forEach((n) => {
        inDeg[n.id] = 0;
        adj[n.id] = [];
    });
    edges.forEach(([u, v]) => {
        adj[u].push(v);
        inDeg[v] += 1;
    });
    const queue = nodes.filter((n) => inDeg[n.id] === 0).map((n) => n.id);
    const order = [];
    const removedEdges = [];
    const steps = [
        {
            inDeg: { ...inDeg },
            queue: [...queue],
            order: [],
            removedEdges: [],
            msg: `Init Ready Queue with 0-indegree nodes: [${queue.join(', ')}]`,
        },
    ];
    while (queue.length > 0) {
        const u = queue.shift();
        order.push(u);
        adj[u].forEach((v) => {
            removedEdges.push(`${u}->${v}`);
            inDeg[v] -= 1;
            if (inDeg[v] === 0) queue.push(v);
        });
        steps.push({
            inDeg: { ...inDeg },
            queue: [...queue],
            order: [...order],
            removedEdges: [...removedEdges],
            msg: `Popped ${u} -> Order: [${order.join(' -> ')}]`,
        });
    }
    return steps;
}

const SCC_STEPS = [
    {
        phase: 'pass1',
        reversed: false,
        stack: ['C', 'B', 'E', 'D', 'A'],
        sccs: [],
        msg: 'Pass 1 (Forward DFS): Pushed finish order onto Stack [C, B, E, D, A].',
    },
    {
        phase: 'flip',
        reversed: true,
        stack: ['C', 'B', 'E', 'D', 'A'],
        sccs: [],
        msg: 'Step 2: Flipped EVERY directed edge (u → v becomes v → u)!',
    },
    {
        phase: 'pass2',
        reversed: true,
        stack: ['E', 'D'],
        sccs: [['A', 'B', 'C']],
        msg: 'Pass 2 (Pop A): Discovered SCC #1 = {A, B, C}!',
    },
    {
        phase: 'pass2',
        reversed: true,
        stack: [],
        sccs: [
            ['A', 'B', 'C'],
            ['D', 'E'],
        ],
        msg: 'Pass 2 (Pop D): Discovered SCC #2 = {D, E}! All SCCs found ✅',
    },
];

export default function DsaDirectedGraphTopoSccVisualizer() {
    const [activeTab, setActiveTab] = useState('dag'); // 'dag' | 'topo' | 'scc'
    const [copied, setCopied] = useState(false);

    // Tab 1: DAG Check
    const [hasBackEdge, setHasBackEdge] = useState(true);
    const [dagStep, setDagStep] = useState(0);
    const [isPlayingDag, setIsPlayingDag] = useState(false);

    // Tab 2: Kahn's Topo Sort
    const [topoPreset, setTopoPreset] = useState(TOPO_PRESETS[0]);
    const [topoStep, setTopoStep] = useState(0);
    const [isPlayingTopo, setIsPlayingTopo] = useState(false);

    // Tab 3: Kosaraju SCC
    const [sccStep, setSccStep] = useState(0);
    const [isPlayingScc, setIsPlayingScc] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Directed Graph Lab ready! Detect cycles, order prerequisites, and group SCC cliques.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const { edges: dagEdges, steps: dagSteps } = buildDagTrace(hasBackEdge);
    const curDag = dagSteps[Math.min(dagStep, dagSteps.length - 1)];

    const topoSteps = buildKahnTrace(topoPreset.nodes, topoPreset.edges);
    const curTopo = topoSteps[Math.min(topoStep, topoSteps.length - 1)];

    const curScc = SCC_STEPS[Math.min(sccStep, SCC_STEPS.length - 1)];

    useEffect(() => {
        if (!isPlayingDag || activeTab !== 'dag') return undefined;
        const t = setTimeout(() => {
            if (dagStep >= dagSteps.length - 1) {
                setIsPlayingDag(false);
                return;
            }
            const next = dagStep + 1;
            setDagStep(next);
            appendTrace(dagSteps[next].msg);
        }, 650);
        return () => clearTimeout(t);
    }, [isPlayingDag, activeTab, dagStep, dagSteps]);

    useEffect(() => {
        if (!isPlayingTopo || activeTab !== 'topo') return undefined;
        const t = setTimeout(() => {
            if (topoStep >= topoSteps.length - 1) {
                setIsPlayingTopo(false);
                return;
            }
            const next = topoStep + 1;
            setTopoStep(next);
            appendTrace(topoSteps[next].msg);
        }, 650);
        return () => clearTimeout(t);
    }, [isPlayingTopo, activeTab, topoStep, topoSteps]);

    useEffect(() => {
        if (!isPlayingScc || activeTab !== 'scc') return undefined;
        const t = setTimeout(() => {
            if (sccStep >= SCC_STEPS.length - 1) {
                setIsPlayingScc(false);
                return;
            }
            const next = sccStep + 1;
            setSccStep(next);
            appendTrace(SCC_STEPS[next].msg);
        }, 750);
        return () => clearTimeout(t);
    }, [isPlayingScc, activeTab, sccStep]);

    const codeLines = (() => {
        if (activeTab === 'dag') {
            return [
                'bool hasCycle(int u) {',
                '    color[u] = AMBER; // Active trail',
                '    for (int v : adj[u]) {',
                '        if (color[v] == AMBER) return true; // Cycle!',
                '        if (color[v] == WHITE && hasCycle(v)) return true;',
                '    }',
                '    color[u] = EMERALD; return false;',
                '}',
            ];
        }
        if (activeTab === 'topo') {
            return [
                'queue<int> q; // Nodes with indegree == 0',
                'while (!q.empty()) {',
                '    int u = q.front(); q.pop(); order.push_back(u);',
                '    for (int v : adj[u]) if (--inDeg[v] == 0) q.push(v);',
                '}',
            ];
        }
        return [
            '// Kosaraju 3-Step SCC:',
            'dfs1(u, finishStack);     // 1. Forward DFS -> Stack',
            'reverseGraph(adj, rev);   // 2. Flip every edge',
            'dfs2(rev, finishStack);   // 3. Pop & collect SCCs',
        ];
    })();

    const activeLine = (() => {
        if (activeTab === 'dag') return curDag.cycleEdge ? 4 : 2;
        if (activeTab === 'topo') return 3;
        return curScc.phase === 'pass1' ? 2 : curScc.phase === 'flip' ? 3 : 4;
    })();

    const isErrorLine = activeTab === 'dag' && Boolean(curDag.cycleEdge);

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
                        MODULE 12.4
                    </span>
                    {[
                        { id: 'dag', label: '1. DAG Check (Loop Detector)', icon: <GitBranch className="w-3.5 h-3.5" /> },
                        { id: 'topo', label: '2. Topological Sort (Course Order)', icon: <ListOrdered className="w-3.5 h-3.5" /> },
                        { id: 'scc', label: '3. SCC (Kosaraju Friend Cliques)', icon: <Users className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingDag(false);
                                setIsPlayingTopo(false);
                                setIsPlayingScc(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ dag_topo_scc.cpp</span>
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
                    {activeTab === 'dag' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setHasBackEdge((b) => !b);
                                        setDagStep(0);
                                        setIsPlayingDag(false);
                                    }}
                                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                                        hasBackEdge
                                            ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-500/15 dark:text-rose-300'
                                            : 'bg-[#ECFDF5] text-[#047857] border-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                    }`}
                                >
                                    {hasBackEdge ? 'Back-Edge E→A: ON (Cycle Trap)' : 'Back-Edge E→A: OFF (Valid DAG)'}
                                </button>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setDagStep((s) => (s >= dagSteps.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({dagStep + 1}/{dagSteps.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingDag((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingDag ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingDag(false);
                                            setDagStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <svg viewBox="0 0 360 154" className="w-full max-w-[360px] mx-auto">
                                <defs>
                                    <marker id="dag-arrow" viewBox="0 0 10 10" refX="24" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                        <path d="M 0 1 L 10 5 L 0 9 z" fill="currentColor" opacity="0.55" />
                                    </marker>
                                </defs>
                                {dagEdges.map(([u, v]) => {
                                    const nu = DAG_NODES.find((n) => n.id === u);
                                    const nv = DAG_NODES.find((n) => n.id === v);
                                    const isCyc = curDag.cycleEdge && curDag.cycleEdge[0] === u && curDag.cycleEdge[1] === v;
                                    return (
                                        <line
                                            key={`${u}-${v}`}
                                            x1={nu.x}
                                            y1={nu.y}
                                            x2={nv.x}
                                            y2={nv.y}
                                            stroke={isCyc ? '#F43F5E' : 'currentColor'}
                                            strokeOpacity={isCyc ? 1 : 0.35}
                                            strokeWidth={isCyc ? '3' : '2'}
                                            markerEnd="url(#dag-arrow)"
                                        />
                                    );
                                })}
                                {DAG_NODES.map((n) => {
                                    const st = curDag.color[n.id];
                                    const fill = st === 'amber' ? '#D97706' : st === 'emerald' ? '#047857' : '#0D181B';
                                    return (
                                        <g key={n.id}>
                                            <circle cx={n.x} cy={n.y} r="15" fill={fill} stroke="#2DD4BF" strokeWidth="2" />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#F8FAFC" fontSize="11" fontFamily="monospace" fontWeight="bold">
                                                {n.id}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>

                            <div
                                className={`rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curDag.cycleEdge
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {curDag.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'topo' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex gap-1.5">
                                    {TOPO_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setTopoPreset(p);
                                                setTopoStep(0);
                                                setIsPlayingTopo(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                topoPreset.id === p.id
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
                                        onClick={() => setTopoStep((s) => (s >= topoSteps.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({topoStep + 1}/{topoSteps.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingTopo((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingTopo ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingTopo(false);
                                            setTopoStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <svg viewBox="0 0 360 154" className="w-full max-w-[360px] mx-auto">
                                {topoPreset.edges.map(([u, v]) => {
                                    const nu = topoPreset.nodes.find((n) => n.id === u);
                                    const nv = topoPreset.nodes.find((n) => n.id === v);
                                    const faded = curTopo.removedEdges.includes(`${u}->${v}`);
                                    return (
                                        <line
                                            key={`${u}-${v}`}
                                            x1={nu.x}
                                            y1={nu.y}
                                            x2={nv.x}
                                            y2={nv.y}
                                            stroke="currentColor"
                                            strokeOpacity={faded ? 0.12 : 0.35}
                                            strokeWidth="2"
                                        />
                                    );
                                })}
                                {topoPreset.nodes.map((n) => {
                                    const done = curTopo.order.includes(n.id);
                                    const ready = curTopo.queue.includes(n.id);
                                    return (
                                        <g key={n.id}>
                                            <circle
                                                cx={n.x}
                                                cy={n.y}
                                                r="15"
                                                fill={done ? '#047857' : ready ? '#134E4A' : '#0D181B'}
                                                stroke={ready ? '#2DD4BF' : '#334155'}
                                                strokeWidth="2.5"
                                            />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#F8FAFC" fontSize="11" fontFamily="monospace" fontWeight="bold">
                                                {n.id}:{curTopo.inDeg[n.id]}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                Ready Queue: [{curTopo.queue.join(', ')}] | Topo Order: [{curTopo.order.join(' → ')}]
                            </div>
                        </div>
                    )}

                    {activeTab === 'scc' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <span className="text-xs font-mono font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                    Phase: {curScc.phase === 'pass1' ? 'Pass 1: Stack' : curScc.phase === 'flip' ? 'Flip Arrows' : 'Pass 2: Group SCCs'}
                                </span>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setSccStep((s) => (s >= SCC_STEPS.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({sccStep + 1}/{SCC_STEPS.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingScc((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingScc ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingScc(false);
                                            setSccStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <svg viewBox="0 0 360 154" className="w-full max-w-[360px] mx-auto">
                                {SCC_EDGES.map(([u, v]) => {
                                    const src = curScc.reversed ? v : u;
                                    const dst = curScc.reversed ? u : v;
                                    const nu = SCC_NODES.find((n) => n.id === src);
                                    const nv = SCC_NODES.find((n) => n.id === dst);
                                    return (
                                        <line
                                            key={`${u}-${v}`}
                                            x1={nu.x}
                                            y1={nu.y}
                                            x2={nv.x}
                                            y2={nv.y}
                                            stroke={curScc.reversed ? '#D97706' : 'currentColor'}
                                            strokeOpacity="0.45"
                                            strokeWidth="2"
                                        />
                                    );
                                })}
                                {SCC_NODES.map((n) => {
                                    const sccIdx = curScc.sccs.findIndex((g) => g.includes(n.id));
                                    const fill = sccIdx === 0 ? '#047857' : sccIdx === 1 ? '#0284C7' : '#0D181B';
                                    return (
                                        <g key={n.id}>
                                            <circle cx={n.x} cy={n.y} r="15" fill={fill} stroke="#2DD4BF" strokeWidth="2" />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#F8FAFC" fontSize="11" fontFamily="monospace" fontWeight="bold">
                                                {n.id}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curScc.msg} | Stack: [{curScc.stack.join(', ')}]
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Algorithm</th>
                                    <th className="px-3 py-1.5 font-semibold">Core Rule &amp; Complexity</th>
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
