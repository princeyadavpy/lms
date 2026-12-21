import React, { useMemo, useState } from 'react';
import {
    Check,
    Copy,
    Grid,
    List,
    Plus,
    RotateCcw,
    Scale,
    Terminal,
    Trophy,
} from 'lucide-react';

const NODES_5 = [
    { id: 0, x: 52, y: 78 },
    { id: 1, x: 130, y: 30 },
    { id: 2, x: 130, y: 126 },
    { id: 3, x: 225, y: 34 },
    { id: 4, x: 260, y: 118 },
];

const INITIAL_EDGES = [
    { u: 0, v: 1, w: 4 },
    { u: 0, v: 2, w: 2 },
    { u: 1, v: 3, w: 5 },
    { u: 2, v: 4, w: 3 },
];

const QUICK_REF_ROWS = [
    { rep: 'Adjacency Matrix', rule: 'V×V Grid, O(V²) Space, O(1) Edge Check' },
    { rep: 'Adjacency List', rule: 'Neighbors per Node, O(V+E) Space (Best for Sparse!)' },
    { rep: 'Edge List', rule: 'Flat List of (u, v, w), O(E) Space (Best for Kruskal’s!)' },
];

const RACE_OPS = [
    {
        id: 'check',
        label: 'Check: Is 0 connected to 2?',
        winner: 'Matrix',
        times: { Matrix: 'O(1) — Instant cell lookup!', List: 'O(deg(0)) — Scan bucket', Edge: 'O(E) — Scan all edges' },
    },
    {
        id: 'neighbors',
        label: 'List All Neighbors of 1',
        winner: 'List',
        times: { Matrix: 'O(V) — Must scan whole row', List: 'O(deg(1)) — Direct list!', Edge: 'O(E) — Scan all edges' },
    },
    {
        id: 'add',
        label: 'Add Edge (u, v)',
        winner: 'List',
        times: { Matrix: 'O(1) — Set cell (but O(V²) RAM)', List: 'O(1) — push_back()', Edge: 'O(1) — push_back()' },
    },
];

export default function DsaGraphRepresentationVisualizer() {
    const [activeTab, setActiveTab] = useState('matrix');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 12.2 ready: Toggle Matrix cells, inspect Adjacency List buckets, and race Edge Lists!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Shared Graph State (5 nodes: 0..4)
    const [edges, setEdges] = useState(INITIAL_EDGES);
    const [isDirected, setIsDirected] = useState(false);
    const [isWeighted, setIsWeighted] = useState(false);
    const [hoverCell, setHoverCell] = useState(null);

    // Tab 2: Adjacency List state
    const [selectedNode, setSelectedNode] = useState(0);
    const [nbrStep, setNbrStep] = useState(-1);

    // Tab 3: Race & Density state
    const [raceOp, setRaceOp] = useState(RACE_OPS[0]);
    const [density, setDensity] = useState('sparse'); // 'sparse' | 'dense'

    // Build 5x5 Matrix from edges
    const matrix = useMemo(() => {
        const m = Array.from({ length: 5 }, () => Array(5).fill(0));
        edges.forEach(({ u, v, w }) => {
            const val = isWeighted ? w : 1;
            m[u][v] = val;
            if (!isDirected) m[v][u] = val;
        });
        return m;
    }, [edges, isDirected, isWeighted]);

    // Build Adjacency List from edges
    const adjList = useMemo(() => {
        const list = Array.from({ length: 5 }, () => []);
        edges.forEach(({ u, v, w }) => {
            list[u].push({ to: v, w });
            if (!isDirected && u !== v) list[v].push({ to: u, w });
        });
        return list;
    }, [edges, isDirected]);

    const cellsUsed = matrix.flat().filter((x) => x > 0).length;
    const wastedPct = Math.round(((25 - cellsUsed) / 25) * 100);
    const listSlots = adjList.reduce((acc, row) => acc + row.length, 0);

    const toggleMatrixCell = (r, c) => {
        if (r === c) {
            appendTrace(`Self-loop (${r}, ${r}) skipped in simple graph.`);
            return;
        }
        const exists = edges.some(
            (e) => (e.u === r && e.v === c) || (!isDirected && e.u === c && e.v === r)
        );
        if (exists) {
            setEdges((prev) =>
                prev.filter((e) => !((e.u === r && e.v === c) || (!isDirected && e.u === c && e.v === r)))
            );
            appendTrace(`Removed edge (${r}${isDirected ? ' → ' : ' - '}${c}).`);
        } else {
            const w = ((r + c) % 7) + 2;
            setEdges((prev) => [...prev, { u: r, v: c, w }]);
            appendTrace(`Added edge (${r}${isDirected ? ' → ' : ' - '}${c})${isWeighted ? ` weight ${w}` : ''}!`);
        }
    };

    const addRandomEdge = () => {
        const candidates = [];
        for (let u = 0; u < 5; u += 1) {
            for (let v = 0; v < 5; v += 1) {
                if (u === v) continue;
                if (!isDirected && u > v) continue;
                const exists = edges.some(
                    (e) => (e.u === u && e.v === v) || (!isDirected && e.u === v && e.v === u)
                );
                if (!exists) candidates.push({ u, v, w: ((u * 2 + v) % 7) + 2 });
            }
        }
        if (candidates.length === 0) {
            appendTrace('All possible edges already added!');
            return;
        }
        const pick = candidates[Math.floor(Math.random() * candidates.length)];
        setEdges((prev) => [...prev, pick]);
        appendTrace(`Added (${pick.u}${isDirected ? ' → ' : ' - '}${pick.v}) to adj[${pick.u}]!`);
    };

    const resetGraph = () => {
        setEdges(INITIAL_EDGES);
        setSelectedNode(0);
        setNbrStep(-1);
        setHoverCell(null);
        appendTrace('Reset graph to initial 5-node sample.');
    };

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'matrix') {
            return [
                'int matrix[V][V] = {0}; // V x V Grid',
                `matrix[u][v] = ${isWeighted ? 'weight' : '1'};`,
                isDirected
                    ? '// Directed: only one cell set!'
                    : `matrix[v][u] = ${isWeighted ? 'weight' : '1'}; // Mirror cell!`,
                'bool hasEdge = (matrix[u][v] != 0); // O(1)',
            ];
        }
        if (activeTab === 'list') {
            return [
                isWeighted ? 'vector<pair<int,int>> adj[V];' : 'vector<int> adj[V];',
                `adj[u].push_back(${isWeighted ? '{v, w}' : 'v'});`,
                isDirected
                    ? '// Directed: only push to adj[u]'
                    : `adj[v].push_back(${isWeighted ? '{u, w}' : 'u'});`,
                'for (auto nbr : adj[node]) { /* visit */ }',
            ];
        }
        return [
            'struct Edge { int u, v, w; };',
            'vector<Edge> edges;',
            'edges.push_back({u, v, w}); // O(E) space',
            '// Loved by Kruskal’s MST & Bellman-Ford!',
        ];
    })();

    const activeLine =
        activeTab === 'matrix' ? (isDirected ? 2 : 3) : activeTab === 'list' ? (nbrStep >= 0 ? 4 : 2) : 3;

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
                        MODULE 12.2
                    </span>
                    {[
                        { id: 'matrix', label: '1. Adjacency Matrix (Grid)', icon: <Grid className="w-3.5 h-3.5" /> },
                        { id: 'list', label: '2. Adjacency List (Contacts)', icon: <List className="w-3.5 h-3.5" /> },
                        { id: 'edge', label: '3. Edge List & Showdown', icon: <Scale className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ graph_representation.cpp</span>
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
                    {activeTab === 'matrix' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setIsDirected((d) => !d)}
                                        className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                            isDirected
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {isDirected ? 'Directed (u → v)' : 'Undirected (Mirror)'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsWeighted((w) => !w)}
                                        className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                            isWeighted
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {isWeighted ? 'Weighted (w)' : 'Unweighted (1)'}
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={resetGraph}
                                    className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    title="Reset"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 items-center">
                                <svg viewBox="0 0 300 156" className="w-full max-w-[290px] mx-auto select-none">
                                    <defs>
                                        <marker id="g122-arrow" viewBox="0 0 10 10" refX="21" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
                                            <path d="M 0 1 L 10 5 L 0 9 z" fill="#2DD4BF" />
                                        </marker>
                                    </defs>
                                    {edges.map(({ u, v, w }, i) => {
                                        const nu = NODES_5[u];
                                        const nv = NODES_5[v];
                                        const isHov =
                                            hoverCell &&
                                            ((hoverCell[0] === u && hoverCell[1] === v) ||
                                                (!isDirected && hoverCell[0] === v && hoverCell[1] === u));
                                        return (
                                            <g key={`${u}-${v}-${i}`}>
                                                <line
                                                    x1={nu.x}
                                                    y1={nu.y}
                                                    x2={nv.x}
                                                    y2={nv.y}
                                                    stroke={isHov ? '#10B981' : '#2DD4BF'}
                                                    strokeOpacity={isHov ? 1 : 0.65}
                                                    strokeWidth={isHov ? '3.5' : '2'}
                                                    markerEnd={isDirected ? 'url(#g122-arrow)' : undefined}
                                                />
                                                {isWeighted && (
                                                    <text x={(nu.x + nv.x) / 2} y={(nu.y + nv.y) / 2 - 4} fontSize="9.5" fontFamily="monospace" fontWeight="bold" fill="#F59E0B">
                                                        {w}
                                                    </text>
                                                )}
                                            </g>
                                        );
                                    })}
                                    {NODES_5.map((n) => (
                                        <g key={n.id}>
                                            <circle cx={n.x} cy={n.y} r="14" fill="#0D181B" stroke="#2DD4BF" strokeWidth="2" />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="bold">
                                                {n.id}
                                            </text>
                                        </g>
                                    ))}
                                </svg>

                                {/* 5x5 Clickable Matrix */}
                                <div className="overflow-x-auto">
                                    <table className="w-full text-center text-xs font-mono border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        <thead>
                                            <tr className="bg-slate-50 dark:bg-[#0D181B]">
                                                <th className="p-1 border border-[#E2E8F0] dark:border-[#1E2E33]">u\v</th>
                                                {[0, 1, 2, 3, 4].map((c) => (
                                                    <th key={c} className="p-1 border border-[#E2E8F0] dark:border-[#1E2E33]">{c}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {matrix.map((row, r) => (
                                                <tr key={r}>
                                                    <td className="p-1 font-bold bg-slate-50 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">{r}</td>
                                                    {row.map((val, c) => (
                                                        <td
                                                            key={c}
                                                            onMouseEnter={() => setHoverCell([r, c])}
                                                            onMouseLeave={() => setHoverCell(null)}
                                                            onClick={() => toggleMatrixCell(r, c)}
                                                            className={`p-1 border border-[#E2E8F0] dark:border-[#1E2E33] cursor-pointer font-bold transition-colors ${
                                                                r === c
                                                                    ? 'opacity-40 cursor-not-allowed'
                                                                    : val > 0
                                                                    ? 'bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                                    : 'hover:bg-slate-100 dark:hover:bg-[#0D181B] text-slate-400'
                                                            }`}
                                                        >
                                                            {val}
                                                        </td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                Cells Used: {cellsUsed} / 25 ({wastedPct}% Wasted Zeros!) — Click any cell to toggle an edge!
                            </div>
                        </div>
                    )}

                    {activeTab === 'list' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    <button
                                        type="button"
                                        onClick={addRandomEdge}
                                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Plus className="w-3 h-3" /> Add Random Edge
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsDirected((d) => !d)}
                                        className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                            isDirected
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {isDirected ? 'Directed' : 'Undirected'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const len = adjList[selectedNode].length;
                                            if (len === 0) return;
                                            const next = nbrStep + 1 >= len ? 0 : nbrStep + 1;
                                            setNbrStep(next);
                                            appendTrace(`Traversing adj[${selectedNode}]: neighbor ${adjList[selectedNode][next].to}.`);
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-[#134E4A] text-[#134E4A] dark:border-[#2DD4BF] dark:text-[#2DD4BF]"
                                    >
                                        Step Neighbor ▶
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={resetGraph}
                                    className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            {/* Linked Vector Buckets */}
                            <div className="space-y-1.5 my-2">
                                {adjList.map((bucket, u) => {
                                    const isSel = selectedNode === u;
                                    return (
                                        <div
                                            key={u}
                                            onClick={() => {
                                                setSelectedNode(u);
                                                setNbrStep(-1);
                                            }}
                                            className={`flex items-center gap-2 p-1.5 rounded-lg border cursor-pointer font-mono text-xs transition-all ${
                                                isSel
                                                    ? 'border-[#2DD4BF] bg-[#ECFDF5]/60 dark:bg-[#134E4A]/40'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            <span className="w-12 font-bold text-[#134E4A] dark:text-[#2DD4BF]">adj[{u}]</span>
                                            <span className="text-slate-400">→</span>
                                            <div className="flex flex-wrap gap-1.5">
                                                {bucket.length === 0 ? (
                                                    <span className="text-slate-400">[empty]</span>
                                                ) : (
                                                    bucket.map((item, idx) => (
                                                        <span
                                                            key={`${u}-${item.to}-${idx}`}
                                                            className={`px-2 py-0.5 rounded border text-[11px] font-bold ${
                                                                isSel && nbrStep === idx
                                                                    ? 'bg-[#047857] text-white border-[#047857] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                                    : 'bg-white dark:bg-[#111E22] border-[#E2E8F0] dark:border-[#1E2E33]'
                                                            }`}
                                                        >
                                                            {isWeighted ? `(${item.to}, w=${item.w})` : item.to}
                                                        </span>
                                                    ))
                                                )}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                Space Saved vs. Matrix: List uses {listSlots} slots vs. Matrix 25 slots!
                            </div>
                        </div>
                    )}

                    {activeTab === 'edge' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3 space-y-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {RACE_OPS.map((op) => (
                                        <button
                                            key={op.id}
                                            type="button"
                                            onClick={() => {
                                                setRaceOp(op);
                                                appendTrace(`Race "${op.label}" -> Winner: ${op.winner}!`);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                raceOp.id === op.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {op.label}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setDensity((d) => (d === 'sparse' ? 'dense' : 'sparse'))}
                                    className="px-2 py-1 rounded-lg text-[11px] font-semibold border border-teal-500/40 bg-teal-50 text-[#134E4A] dark:bg-[#0D181B] dark:text-[#2DD4BF]"
                                >
                                    {density === 'sparse' ? 'Graph: Sparse (Few Roads)' : 'Graph: Dense (Full Roads)'}
                                </button>
                            </div>

                            {/* Flat Edge List */}
                            <div className="flex flex-wrap items-center gap-1.5">
                                <span className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8]">Edge List:</span>
                                {edges.map((e, i) => (
                                    <span
                                        key={i}
                                        className="px-2 py-0.5 rounded-md border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] text-[11px] font-mono font-bold"
                                    >
                                        ({e.u}, {e.v}, w={e.w})
                                    </span>
                                ))}
                            </div>

                            {/* Matrix vs List vs Edge List Race Cards */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
                                {['Matrix', 'List', 'Edge'].map((rep) => {
                                    const isWin =
                                        (density === 'dense' && rep === 'Matrix' && raceOp.id === 'check') ||
                                        (density === 'sparse' && rep === raceOp.winner) ||
                                        (density === 'dense' && rep === raceOp.winner && raceOp.id !== 'check');
                                    return (
                                        <div
                                            key={rep}
                                            className={`rounded-lg border p-2 ${
                                                isWin
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            <div className="flex items-center justify-between font-bold mb-1">
                                                <span>{rep === 'Edge' ? 'Edge List' : `Adj ${rep}`}</span>
                                                {isWin && (
                                                    <span className="inline-flex items-center gap-0.5 text-[10px] px-1.5 py-0.5 rounded bg-[#047857] text-white dark:bg-[#2DD4BF] dark:text-[#091315]">
                                                        <Trophy className="w-2.5 h-2.5" /> WINNER!
                                                    </span>
                                                )}
                                            </div>
                                            <div className="text-[11px]">{raceOp.times[rep]}</div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Representation</th>
                                    <th className="px-3 py-1.5 font-semibold">Space &amp; Best Use Case</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.rep}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.rep}</td>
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
