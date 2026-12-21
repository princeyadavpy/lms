import React, { useEffect, useMemo, useState } from 'react';
import {
    Check,
    Copy,
    GitBranch,
    Network,
    Pause,
    Play,
    Plus,
    RotateCcw,
    Sliders,
    Terminal,
} from 'lucide-react';

const EXTRA_COORDS = [
    { x: 60, y: 80 },
    { x: 150, y: 32 },
    { x: 150, y: 128 },
    { x: 245, y: 32 },
    { x: 295, y: 112 },
    { x: 215, y: 130 },
    { x: 95, y: 132 },
    { x: 315, y: 42 },
];

const BUILD_PRESETS = {
    friends: {
        label: 'Friendship Network',
        nodes: [
            { id: 'A', x: 60, y: 80 },
            { id: 'B', x: 150, y: 32 },
            { id: 'C', x: 150, y: 128 },
            { id: 'D', x: 255, y: 42 },
            { id: 'E', x: 290, y: 120 },
        ],
        edges: [
            ['A', 'B'],
            ['A', 'C'],
            ['B', 'C'],
            ['B', 'D'],
            ['D', 'E'],
        ],
    },
    islands: {
        label: 'Disconnected Islands',
        nodes: [
            { id: 'A', x: 65, y: 45 },
            { id: 'B', x: 135, y: 115 },
            { id: 'C', x: 240, y: 38 },
            { id: 'D', x: 305, y: 85 },
            { id: 'E', x: 240, y: 126 },
        ],
        edges: [
            ['A', 'B'],
            ['C', 'D'],
            ['D', 'E'],
        ],
    },
};

const TYPES_NODES = [
    { id: 'A', x: 60, y: 80 },
    { id: 'B', x: 150, y: 32 },
    { id: 'C', x: 150, y: 128 },
    { id: 'D', x: 255, y: 38 },
    { id: 'E', x: 290, y: 122 },
];

const TYPES_BASE_EDGES = [
    { u: 'A', v: 'B', w: 4 },
    { u: 'B', v: 'C', w: 2 },
    { u: 'B', v: 'D', w: 5 },
    { u: 'D', v: 'E', w: 3 },
];

const CYCLE_EDGE = { u: 'C', v: 'A', w: 6 };

const TERM_NODES = [
    { id: 'A', x: 65, y: 80 },
    { id: 'B', x: 165, y: 32 },
    { id: 'C', x: 165, y: 128 },
    { id: 'D', x: 280, y: 42 },
    { id: 'E', x: 280, y: 122 },
];

const TERM_EDGES = [
    ['A', 'B'],
    ['B', 'C'],
    ['C', 'A'],
    ['B', 'D'],
    ['D', 'E'],
];

const QUICK_REF_ROWS = [
    { term: 'Vertex (Node)', rule: 'A dot / person / city in the graph (V)' },
    { term: 'Edge', rule: 'A line / road connecting 2 dots (E)' },
    { term: 'Degree', rule: 'Count of edges touching a node (In-Degree / Out-Degree for directed)' },
    { term: 'Path vs. Cycle', rule: 'Path: Walk from A to B | Cycle: Walk that loops back to start' },
];

function isGraphConnected(nodes, edges) {
    if (nodes.length <= 1) return true;
    const adj = {};
    nodes.forEach((n) => {
        adj[n.id] = [];
    });
    edges.forEach(([u, v]) => {
        if (adj[u] && adj[v]) {
            adj[u].push(v);
            adj[v].push(u);
        }
    });
    const seen = new Set([nodes[0].id]);
    const q = [nodes[0].id];
    while (q.length > 0) {
        const cur = q.shift();
        for (const nxt of adj[cur]) {
            if (!seen.has(nxt)) {
                seen.add(nxt);
                q.push(nxt);
            }
        }
    }
    return seen.size === nodes.length;
}

export default function DsaGraphIntroTerminologyVisualizer() {
    const [activeTab, setActiveTab] = useState('build');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 12.1 ready: Click dots to meet neighbors, flip graph switches, and trace paths vs. cycles!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: Build & Meet Graphs
    const [nodes, setNodes] = useState(BUILD_PRESETS.friends.nodes);
    const [edges, setEdges] = useState(BUILD_PRESETS.friends.edges);
    const [connectMode, setConnectMode] = useState(false);
    const [connectFrom, setConnectFrom] = useState(null);
    const [selectedNode, setSelectedNode] = useState('B');

    const connected = useMemo(() => isGraphConnected(nodes, edges), [nodes, edges]);
    const neighbors = useMemo(() => {
        if (!selectedNode) return [];
        const list = [];
        edges.forEach(([u, v]) => {
            if (u === selectedNode) list.push(v);
            else if (v === selectedNode) list.push(u);
        });
        return list;
    }, [edges, selectedNode]);

    const handleBuildNodeClick = (id) => {
        if (connectMode) {
            if (!connectFrom) {
                setConnectFrom(id);
                appendTrace(`Connect mode: selected ${id}. Now click a second node to draw an edge!`);
                return;
            }
            if (connectFrom === id) {
                setConnectFrom(null);
                return;
            }
            const exists = edges.some(
                ([u, v]) => (u === connectFrom && v === id) || (u === id && v === connectFrom)
            );
            if (!exists) {
                setEdges((prev) => [...prev, [connectFrom, id]]);
                appendTrace(`Added edge (${connectFrom} - ${id})! |E| = ${edges.length + 1}.`);
            } else {
                appendTrace(`Edge (${connectFrom} - ${id}) already exists!`);
            }
            setConnectFrom(null);
            setSelectedNode(id);
            return;
        }
        setSelectedNode(id);
        const nbrs = [];
        edges.forEach(([u, v]) => {
            if (u === id) nbrs.push(v);
            else if (v === id) nbrs.push(u);
        });
        appendTrace(`Node ${id}: Neighbors = [${nbrs.join(', ') || 'None'}] (Degree ${nbrs.length}).`);
    };

    const handleAddNode = () => {
        if (nodes.length >= 8) {
            appendTrace('Max 8 nodes reached in playground!');
            return;
        }
        const label = String.fromCharCode(65 + nodes.length);
        const pos = EXTRA_COORDS[nodes.length];
        setNodes((prev) => [...prev, { id: label, x: pos.x, y: pos.y }]);
        setSelectedNode(label);
        appendTrace(`Added vertex ${label}! |V| = ${nodes.length + 1}.`);
    };

    const loadBuildPreset = (key) => {
        const p = BUILD_PRESETS[key];
        setNodes(p.nodes);
        setEdges(p.edges);
        setConnectFrom(null);
        setSelectedNode(p.nodes[0].id);
        appendTrace(`Loaded "${p.label}" preset.`);
    };

    // Tab 2: Graph Types (Toggle!)
    const [isDirected, setIsDirected] = useState(false);
    const [isWeighted, setIsWeighted] = useState(false);
    const [hasCycle, setHasCycle] = useState(true);

    const typeEdges = hasCycle ? [...TYPES_BASE_EDGES, CYCLE_EDGE] : TYPES_BASE_EDGES;
    const typeLabel = `${isDirected ? 'Directed' : 'Undirected'} ${isWeighted ? 'Weighted' : 'Unweighted'} ${hasCycle ? 'Cyclic' : 'Acyclic (Tree-like)'} Graph`;

    // Tab 3: Degree, Path & Cycle
    const [termMode, setTermMode] = useState('degree'); // 'degree' | 'path' | 'cycle'
    const [termDirected, setTermDirected] = useState(false);
    const [termFocus, setTermFocus] = useState('B');
    const [walkStep, setWalkStep] = useState(0);
    const [isPlayingWalk, setIsPlayingWalk] = useState(false);

    const pathSeq = ['A', 'B', 'D', 'E'];
    const cycleSeq = ['A', 'B', 'C', 'A'];
    const activeSeq = termMode === 'path' ? pathSeq : cycleSeq;

    useEffect(() => {
        if (!isPlayingWalk || termMode === 'degree') return undefined;
        const t = setTimeout(() => {
            if (walkStep < activeSeq.length - 1) {
                const next = walkStep + 1;
                setWalkStep(next);
                appendTrace(`Walk step ${next + 1}: at ${activeSeq[next]}.`);
            } else {
                setIsPlayingWalk(false);
            }
        }, 850);
        return () => clearTimeout(t);
    }, [isPlayingWalk, termMode, walkStep, activeSeq]);

    const degreeMap = useMemo(() => {
        const map = {};
        TERM_NODES.forEach((n) => {
            map[n.id] = { deg: 0, inDeg: 0, outDeg: 0 };
        });
        TERM_EDGES.forEach(([u, v]) => {
            map[u].deg += 1;
            map[v].deg += 1;
            map[u].outDeg += 1;
            map[v].inDeg += 1;
        });
        return map;
    }, []);

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'build') {
            return [
                '// Graph G = (V, E): Vertices + Edges',
                'int V = 5;',
                'vector<vector<int>> adj(V);',
                'void addEdge(int u, int v) {',
                '    adj[u].push_back(v); // u connects to v',
                '    adj[v].push_back(u); // v connects to u',
                '}',
            ];
        }
        if (activeTab === 'types') {
            return [
                isDirected ? '// Directed: one-way street (u -> v)' : '// Undirected: two-way road (u <-> v)',
                isWeighted
                    ? 'vector<pair<int,int>> adj[V]; // {neighbor, weight}'
                    : 'vector<int> adj[V]; // unweighted neighbors',
                `adj[u].push_back(${isWeighted ? '{v, weight}' : 'v'});`,
                isDirected
                    ? '// Skip reverse edge (one-way arrow!)'
                    : `adj[v].push_back(${isWeighted ? '{u, weight}' : 'u'});`,
                hasCycle ? '// Cycle exists: A -> B -> C -> A' : '// Acyclic: no loops!',
            ];
        }
        return [
            '// Degree = number of attached edges',
            'int degree(int u) { return adj[u].size(); }',
            '// Path: A -> B -> D -> E (no repeated nodes)',
            '// Cycle: A -> B -> C -> A (loops back to start!)',
            termDirected
                ? 'outDegree[u] = adj[u].size(); // arrows OUT'
                : 'for (int v : adj[u]) deg[u]++;',
        ];
    })();

    const activeLine =
        activeTab === 'build'
            ? connectMode
                ? 5
                : 3
            : activeTab === 'types'
            ? isWeighted
                ? 2
                : 4
            : termMode === 'degree'
            ? termDirected
                ? 5
                : 2
            : termMode === 'path'
            ? 3
            : 4;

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
                        MODULE 12.1
                    </span>
                    {[
                        { id: 'build', label: '1. Build & Meet Graphs', icon: <Network className="w-3.5 h-3.5" /> },
                        { id: 'types', label: '2. Graph Types (Toggle!)', icon: <Sliders className="w-3.5 h-3.5" /> },
                        { id: 'terms', label: '3. Degree, Path & Cycle', icon: <GitBranch className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingWalk(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ graph_intro_terminology.cpp</span>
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
                                    <button
                                        type="button"
                                        onClick={handleAddNode}
                                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Plus className="w-3 h-3" /> Add Node
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setConnectMode((m) => !m);
                                            setConnectFrom(null);
                                        }}
                                        className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                            connectMode
                                                ? 'bg-amber-50 border-amber-400 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {connectMode ? (connectFrom ? `Click 2nd Node (from ${connectFrom})` : 'Click 1st Node...') : 'Connect Two Nodes'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => loadBuildPreset('friends')}
                                        className="px-2 py-1 rounded-lg text-[11px] font-semibold border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-100 dark:bg-[#0D181B]"
                                    >
                                        Friends
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => loadBuildPreset('islands')}
                                        className="px-2 py-1 rounded-lg text-[11px] font-semibold border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-100 dark:bg-[#0D181B]"
                                    >
                                        Islands
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => loadBuildPreset('friends')}
                                    className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    title="Reset"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <svg viewBox="0 0 365 156" className="w-full max-w-[365px] mx-auto select-none">
                                {edges.map(([u, v], idx) => {
                                    const nu = nodes.find((n) => n.id === u);
                                    const nv = nodes.find((n) => n.id === v);
                                    if (!nu || !nv) return null;
                                    const touches = u === selectedNode || v === selectedNode;
                                    return (
                                        <line
                                            key={`${u}-${v}-${idx}`}
                                            x1={nu.x}
                                            y1={nu.y}
                                            x2={nv.x}
                                            y2={nv.y}
                                            stroke={touches ? '#2DD4BF' : 'currentColor'}
                                            strokeOpacity={touches ? 1 : 0.28}
                                            strokeWidth={touches ? '3' : '2'}
                                        />
                                    );
                                })}
                                {nodes.map((n) => {
                                    const isSel = n.id === selectedNode;
                                    const isNbr = neighbors.includes(n.id);
                                    const isConnFrom = connectFrom === n.id;
                                    return (
                                        <g key={n.id} onClick={() => handleBuildNodeClick(n.id)} className="cursor-pointer">
                                            <circle
                                                cx={n.x}
                                                cy={n.y}
                                                r="15"
                                                fill={isConnFrom ? '#D97706' : isSel ? '#047857' : isNbr ? '#B45309' : '#0D181B'}
                                                stroke={isSel || isNbr ? '#2DD4BF' : '#94A3B8'}
                                                strokeWidth="2.5"
                                            />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="bold">
                                                {n.id}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>

                            <div className="flex flex-wrap items-center justify-between gap-2 mt-2 text-xs font-mono font-bold">
                                <span className="px-2.5 py-1 rounded-lg bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]">
                                    |V| = {nodes.length} | |E| = {edges.length} | Connected? {connected ? 'YES' : 'NO'}
                                </span>
                                <span className="text-[#475569] dark:text-[#94A3B8]">
                                    {selectedNode ? `Neighbors of ${selectedNode}: [${neighbors.join(', ') || 'None'}]` : 'Click any dot!'}
                                </span>
                            </div>
                        </div>
                    )}

                    {activeTab === 'types' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsDirected((d) => !d);
                                            appendTrace(`Flipped to ${!isDirected ? 'Directed (one-way arrows)' : 'Undirected (two-way roads)'}.`);
                                        }}
                                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
                                            isDirected
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {isDirected ? 'Directed (One-Way)' : 'Undirected (Two-Way)'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsWeighted((w) => !w);
                                            appendTrace(`Flipped to ${!isWeighted ? 'Weighted (cost tags)' : 'Unweighted'}.`);
                                        }}
                                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
                                            isWeighted
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {isWeighted ? 'Weighted (km tags)' : 'Unweighted'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setHasCycle((c) => !c);
                                            appendTrace(`Toggled closing edge: ${!hasCycle ? 'Cyclic' : 'Acyclic (Tree-like)'}.`);
                                        }}
                                        className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
                                            hasCycle
                                                ? 'bg-amber-50 border-amber-400 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {hasCycle ? 'Cyclic (Has Loop)' : 'Acyclic (No Loops)'}
                                    </button>
                                </div>
                            </div>

                            <svg viewBox="0 0 365 156" className="w-full max-w-[365px] mx-auto select-none">
                                <defs>
                                    <marker id="g121-arrow" viewBox="0 0 10 10" refX="21" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#2DD4BF" />
                                    </marker>
                                </defs>
                                {typeEdges.map((e) => {
                                    const nu = TYPES_NODES.find((n) => n.id === e.u);
                                    const nv = TYPES_NODES.find((n) => n.id === e.v);
                                    const isCycEdge = e.u === 'C' && e.v === 'A';
                                    return (
                                        <g key={`${e.u}-${e.v}`}>
                                            <line
                                                x1={nu.x}
                                                y1={nu.y}
                                                x2={nv.x}
                                                y2={nv.y}
                                                stroke={isCycEdge ? '#F59E0B' : '#2DD4BF'}
                                                strokeWidth="2.5"
                                                markerEnd={isDirected ? 'url(#g121-arrow)' : undefined}
                                            />
                                            {isWeighted && (
                                                <g>
                                                    <rect x={(nu.x + nv.x) / 2 - 14} y={(nu.y + nv.y) / 2 - 8} width="28" height="15" rx="4" fill="#0D181B" />
                                                    <text x={(nu.x + nv.x) / 2} y={(nu.y + nv.y) / 2 + 2.5} textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="bold" fill="#2DD4BF">
                                                        {e.w}km
                                                    </text>
                                                </g>
                                            )}
                                        </g>
                                    );
                                })}
                                {TYPES_NODES.map((n) => (
                                    <g key={n.id}>
                                        <circle cx={n.x} cy={n.y} r="14" fill="#0D181B" stroke="#2DD4BF" strokeWidth="2" />
                                        <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="bold">
                                            {n.id}
                                        </text>
                                    </g>
                                ))}
                            </svg>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                What Am I Looking At?: {typeLabel}
                            </div>
                        </div>
                    )}

                    {activeTab === 'terms' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {[
                                        { id: 'degree', label: 'Check Degrees' },
                                        { id: 'path', label: 'Trace Path (A→B→D→E)' },
                                        { id: 'cycle', label: 'Trace Cycle (A→B→C→A)' },
                                    ].map((m) => (
                                        <button
                                            key={m.id}
                                            type="button"
                                            onClick={() => {
                                                setTermMode(m.id);
                                                setWalkStep(0);
                                                setIsPlayingWalk(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                termMode === m.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {m.label}
                                        </button>
                                    ))}
                                    {termMode === 'degree' && (
                                        <button
                                            type="button"
                                            onClick={() => setTermDirected((d) => !d)}
                                            className="px-2 py-1 rounded-lg text-[11px] font-semibold border border-teal-500/40 bg-teal-50 text-[#134E4A] dark:bg-[#0D181B] dark:text-[#2DD4BF]"
                                        >
                                            {termDirected ? 'In / Out Degree' : 'Undirected Degree'}
                                        </button>
                                    )}
                                </div>

                                {termMode !== 'degree' && (
                                    <div className="flex items-center gap-1.5">
                                        <button
                                            type="button"
                                            onClick={() => setWalkStep((s) => (s >= activeSeq.length - 1 ? 0 : s + 1))}
                                            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            Step ({walkStep + 1}/{activeSeq.length})
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => setIsPlayingWalk((p) => !p)}
                                            className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        >
                                            {isPlayingWalk ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setIsPlayingWalk(false);
                                                setWalkStep(0);
                                            }}
                                            className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        >
                                            <RotateCcw className="w-3.5 h-3.5" />
                                        </button>
                                    </div>
                                )}
                            </div>

                            <svg viewBox="0 0 365 156" className="w-full max-w-[365px] mx-auto select-none">
                                <defs>
                                    <marker id="g121-dir" viewBox="0 0 10 10" refX="21" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#94A3B8" />
                                    </marker>
                                </defs>
                                {TERM_EDGES.map(([u, v]) => {
                                    const nu = TERM_NODES.find((n) => n.id === u);
                                    const nv = TERM_NODES.find((n) => n.id === v);
                                    let onTrail = false;
                                    if (termMode !== 'degree') {
                                        for (let i = 0; i < walkStep; i += 1) {
                                            const a = activeSeq[i];
                                            const b = activeSeq[i + 1];
                                            if ((a === u && b === v) || (a === v && b === u)) onTrail = true;
                                        }
                                    }
                                    const trailColor = termMode === 'cycle' ? '#F59E0B' : '#10B981';
                                    return (
                                        <line
                                            key={`${u}-${v}`}
                                            x1={nu.x}
                                            y1={nu.y}
                                            x2={nv.x}
                                            y2={nv.y}
                                            stroke={onTrail ? trailColor : 'currentColor'}
                                            strokeOpacity={onTrail ? 1 : 0.3}
                                            strokeWidth={onTrail ? '3.5' : '2'}
                                            markerEnd={termMode === 'degree' && termDirected ? 'url(#g121-dir)' : undefined}
                                        />
                                    );
                                })}
                                {TERM_NODES.map((n) => {
                                    const isCurWalk = termMode !== 'degree' && activeSeq[walkStep] === n.id;
                                    const isSel = termMode === 'degree' && termFocus === n.id;
                                    const d = degreeMap[n.id];
                                    return (
                                        <g key={n.id} onClick={() => setTermFocus(n.id)} className="cursor-pointer">
                                            <circle
                                                cx={n.x}
                                                cy={n.y}
                                                r="15"
                                                fill={isCurWalk ? (termMode === 'cycle' ? '#D97706' : '#047857') : isSel ? '#134E4A' : '#0D181B'}
                                                stroke={isCurWalk || isSel ? '#2DD4BF' : '#94A3B8'}
                                                strokeWidth="2.5"
                                            />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="bold">
                                                {n.id}
                                            </text>
                                            <text x={n.x} y={n.y + 26} textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="currentColor" opacity="0.85">
                                                {termDirected ? `in:${d.inDeg} out:${d.outDeg}` : `deg:${d.deg}`}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {termMode === 'degree'
                                    ? termDirected
                                        ? `Node ${termFocus}: In-Degree = ${degreeMap[termFocus].inDeg} (arrows IN), Out-Degree = ${degreeMap[termFocus].outDeg} (arrows OUT).`
                                        : `Node ${termFocus} touches ${degreeMap[termFocus].deg} edges (Degree = ${degreeMap[termFocus].deg}).`
                                    : termMode === 'path'
                                    ? `Path Trail: ${activeSeq.slice(0, walkStep + 1).join(' → ')} (every node visited once!)`
                                    : `Cycle Trail: ${activeSeq.slice(0, walkStep + 1).join(' → ')}${walkStep === activeSeq.length - 1 ? ' — Looped back to A!' : ''}`}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Term</th>
                                    <th className="px-3 py-1.5 font-semibold">Plain-English Meaning</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.term}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.term}</td>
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
