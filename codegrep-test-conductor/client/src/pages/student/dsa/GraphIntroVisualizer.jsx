import React, { useState, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    ArrowRight,
    Check,
    CheckCircle2,
    ChevronRight,
    Compass,
    Copy,
    GitFork,
    Grid3X3,
    HelpCircle,
    ListTree,
    Navigation,
    Network,
    RotateCcw,
    Sparkles,
    Terminal,
    XCircle
} from 'lucide-react';

const NODE_COORDS = [
    { id: 0, label: '0', city: 'Node 0', x: 210, y: 42 },
    { id: 1, label: '1', city: 'Node 1', x: 350, y: 112 },
    { id: 2, label: '2', city: 'Node 2', x: 300, y: 218 },
    { id: 3, label: '3', city: 'Node 3', x: 120, y: 218 },
    { id: 4, label: '4', city: 'Node 4', x: 70, y: 112 }
];

const PRESETS = {
    social: {
        label: 'Social Network',
        directed: false,
        weighted: false,
        edges: [
            { u: 0, v: 1, w: 5 },
            { u: 0, v: 4, w: 3 },
            { u: 1, v: 2, w: 8 },
            { u: 1, v: 3, w: 12 },
            { u: 3, v: 4, w: 4 }
        ]
    },
    flights: {
        label: 'City Flight Map',
        directed: true,
        weighted: true,
        edges: [
            { u: 0, v: 1, w: 5 },
            { u: 1, v: 3, w: 12 },
            { u: 0, v: 4, w: 3 },
            { u: 4, v: 2, w: 7 },
            { u: 2, v: 1, w: 4 }
        ]
    },
    cyclic: {
        label: 'Cyclic Loop',
        directed: true,
        weighted: false,
        edges: [
            { u: 0, v: 1, w: 6 },
            { u: 1, v: 2, w: 4 },
            { u: 2, v: 0, w: 9 },
            { u: 2, v: 3, w: 5 },
            { u: 3, v: 4, w: 2 }
        ]
    }
};

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const LIST_SNIPPETS = {
    cpp: [
        { tag: 'init', text: 'vector<vector<int>> adj(V); // V empty neighbor buckets' },
        { tag: 'add-dir', text: 'adj[u].push_back(v); // Add directed road u -> v' },
        { tag: 'add-undir', text: 'adj[v].push_back(u); // Mirror for undirected two-way' },
        { tag: 'traverse', text: 'for (int neighbor : adj[u]) { /* visit neighbor */ }' }
    ],
    python: [
        { tag: 'init', text: 'adj = [[] for _ in range(V)]  # V empty neighbor buckets' },
        { tag: 'add-dir', text: 'adj[u].append(v)  # Add directed road u -> v' },
        { tag: 'add-undir', text: 'adj[v].append(u)  # Mirror for undirected two-way' },
        { tag: 'traverse', text: 'for neighbor in adj[u]:  # visit all neighbors of u' }
    ],
    js: [
        { tag: 'init', text: 'const adj = Array.from({ length: V }, () => []);' },
        { tag: 'add-dir', text: 'adj[u].push(v); // Add directed road u -> v' },
        { tag: 'add-undir', text: 'adj[v].push(u); // Mirror for undirected two-way' },
        { tag: 'traverse', text: 'for (const neighbor of adj[u]) { /* visit neighbor */ }' }
    ]
};

const MATRIX_SNIPPETS = {
    cpp: [
        { tag: 'init', text: 'int matrix[V][V] = {0}; // V x V grid initialized to 0' },
        { tag: 'add-dir', text: 'matrix[u][v] = w; // Mark edge or weight from u to v' },
        { tag: 'add-undir', text: 'matrix[v][u] = w; // Mirror across diagonal if undirected' },
        { tag: 'traverse', text: 'for (int v = 0; v < V; v++) if (matrix[u][v] > 0) /* neighbor */' }
    ],
    python: [
        { tag: 'init', text: 'matrix = [[0] * V for _ in range(V)]  # V x V grid' },
        { tag: 'add-dir', text: 'matrix[u][v] = w  # Mark edge or weight from u to v' },
        { tag: 'add-undir', text: 'matrix[v][u] = w  # Mirror across diagonal if undirected' },
        { tag: 'traverse', text: 'for v in range(V): if matrix[u][v] > 0: # visit neighbor' }
    ],
    js: [
        { tag: 'init', text: 'const matrix = Array.from({ length: V }, () => Array(V).fill(0));' },
        { tag: 'add-dir', text: 'matrix[u][v] = w; // Mark edge or weight from u to v' },
        { tag: 'add-undir', text: 'matrix[v][u] = w; // Mirror across diagonal if undirected' },
        { tag: 'traverse', text: 'for (let v = 0; v < V; v++) if (matrix[u][v] > 0) { /* neighbor */ }' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'vector<vector<int>> adj(V);',
        meaning: 'Create V empty neighbor buckets (one row per vertex).'
    },
    {
        code: 'adj[u].push_back(v);',
        meaning: 'Add directed road u -> v into u\'s neighbor bucket.'
    },
    {
        code: 'adj[v].push_back(u);',
        meaning: 'Mirror the road for an undirected two-way graph.'
    },
    {
        code: 'int matrix[V][V] = {0}; matrix[u][v] = w;',
        meaning: 'Mark an edge (1) or weight (w) inside the V x V Adjacency Matrix grid.'
    },
    {
        code: 'for (int neighbor : adj[u])',
        meaning: 'Visit all neighbors connected to vertex u.'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'In an Undirected graph with E = 5 edges, what is the sum of degrees across all vertices (Handshaking Lemma)?',
        options: [
            '5',
            '10 (always 2 * E because each edge touches 2 endpoints)',
            '25'
        ],
        correctIdx: 1,
        explanation: 'Every undirected edge connects two vertices, contributing +1 to each endpoint\'s degree, so sum(Degree) = 2 * E.'
    },
    {
        question: 'You are building a social network with V = 100,000 users where each user has ~50 friends (sparse graph). Which RAM structure is best?',
        options: [
            'Adjacency Matrix — O(V²) = 10 billion cells',
            'Adjacency List — O(V + E) stores only actual friendships!',
            'Both use the exact same memory'
        ],
        correctIdx: 1,
        explanation: 'An Adjacency Matrix wastes O(V²) space on zeros for sparse graphs, while an Adjacency List only stores existing edges in O(V + E).'
    },
    {
        question: 'In a Directed graph, if an arrow points 1 -> 3, how do degrees change?',
        options: [
            'Out-Degree(1) increases by 1 and In-Degree(3) increases by 1',
            'In-Degree(1) increases by 1 and Out-Degree(3) increases by 1',
            'Neither changes'
        ],
        correctIdx: 0,
        explanation: 'Arrows leave from the tail (Out-Degree of 1) and enter at the head (In-Degree of 3).'
    }
];

function JargonTip({ term, meaning }) {
    const [open, setOpen] = useState(false);
    return (
        <span className="relative inline-flex items-center">
            <button
                type="button"
                onClick={() => setOpen(v => !v)}
                onMouseEnter={() => setOpen(true)}
                onMouseLeave={() => setOpen(false)}
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200 font-semibold text-[11px] hover:bg-blue-100 transition-colors cursor-pointer"
            >
                <span>{term}</span>
                <HelpCircle size={11} className="shrink-0" />
            </button>
            {open && (
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-30 w-60 p-2.5 rounded-xl bg-slate-900 text-white text-[11px] leading-snug shadow-lg pointer-events-none">
                    <strong className="text-blue-300 block mb-0.5">{term}:</strong>
                    {meaning}
                </span>
            )}
        </span>
    );
}

function ReferenceCodeCard({ title, badge, codeLang, onChangeLang, reprMode, onChangeRepr, activeTag }) {
    const [copied, setCopied] = useState(false);
    const snippets = reprMode === 'matrix' ? MATRIX_SNIPPETS : LIST_SNIPPETS;
    const lines = snippets?.[codeLang] || snippets?.cpp || [];

    const handleCopy = () => {
        if (!navigator?.clipboard) return;
        const fullText = lines.map(l => l.text).join('\n');
        navigator.clipboard.writeText(fullText).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        }).catch(() => {});
    };

    return (
        <div className="bg-slate-950 rounded-2xl border border-slate-800 shadow-md overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 mr-1">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <Terminal size={14} className="text-purple-400" />
                    <span className="text-xs font-bold text-slate-200">{title}</span>
                    {badge && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30 font-semibold">
                            {badge}
                        </span>
                    )}
                </div>
                <div className="flex flex-wrap items-center gap-1.5">
                    <div className="flex items-center bg-slate-800 rounded-lg p-0.5 border border-slate-700">
                        <button
                            type="button"
                            onClick={() => onChangeRepr('list')}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                reprMode === 'list' ? 'bg-emerald-600 text-white' : 'text-slate-400'
                            }`}
                        >
                            Adj List
                        </button>
                        <button
                            type="button"
                            onClick={() => onChangeRepr('matrix')}
                            className={`px-2 py-0.5 rounded-md text-[10px] font-bold ${
                                reprMode === 'matrix' ? 'bg-emerald-600 text-white' : 'text-slate-400'
                            }`}
                        >
                            Adj Matrix
                        </button>
                    </div>
                    <div className="flex items-center bg-slate-800 rounded-lg p-0.5 border border-slate-700">
                        {LANG_OPTIONS.map(lang => (
                            <button
                                key={lang.id}
                                type="button"
                                onClick={() => onChangeLang(lang.id)}
                                className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-colors ${
                                    codeLang === lang.id
                                        ? 'bg-purple-600 text-white'
                                        : 'text-slate-400 hover:text-slate-200'
                                }`}
                            >
                                {lang.label}
                            </button>
                        ))}
                    </div>
                    <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-semibold border border-slate-700 transition-colors"
                    >
                        {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                        {copied ? 'Copied' : 'Copy Code'}
                    </button>
                </div>
            </div>
            <div className="p-3 font-mono text-[11px] leading-relaxed overflow-x-auto">
                {lines.map((line, idx) => {
                    const isActive = activeTag && line.tag === activeTag;
                    return (
                        <div
                            key={`${line.tag}-${idx}`}
                            className={`flex items-center gap-3 px-2 py-0.5 rounded transition-colors ${
                                isActive
                                    ? 'bg-purple-500/25 border-l-2 border-purple-400 text-purple-100 font-semibold'
                                    : 'text-slate-300 border-l-2 border-transparent'
                            }`}
                        >
                            <span className="text-slate-600 select-none w-4 text-right shrink-0">{idx + 1}</span>
                            <pre className="whitespace-pre">{highlightCodeLine(line.text, codeLang)}</pre>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function findShortestPath(edges, directed, start, goal) {
    const adj = Array.from({ length: 5 }, () => []);
    edges.forEach(({ u, v }) => {
        adj[u].push(v);
        if (!directed) adj[v].push(u);
    });
    const queue = [[start]];
    const visited = new Set([start]);
    while (queue.length > 0) {
        const path = queue.shift();
        const cur = path[path.length - 1];
        if (cur === goal) return path;
        for (const nxt of adj[cur]) {
            if (!visited.has(nxt)) {
                visited.add(nxt);
                queue.push([...path, nxt]);
            }
        }
    }
    return null;
}

function GraphSvgCanvas({
    edges,
    directed,
    weighted,
    selectedNode,
    onNodeClick,
    highlightedEdge,
    walkPath,
    cycleEdges,
    degreeFocusNode
}) {
    const pathEdgeKeys = new Set();
    if (walkPath && walkPath.length > 1) {
        for (let k = 0; k < walkPath.length - 1; k++) {
            pathEdgeKeys.add(`${walkPath[k]}-${walkPath[k + 1]}`);
            if (!directed) pathEdgeKeys.add(`${walkPath[k + 1]}-${walkPath[k]}`);
        }
    }

    return (
        <svg viewBox="0 0 420 260" className="w-full max-w-[460px] mx-auto select-none">
            <defs>
                <marker id="arrow-slate" markerWidth="8" markerHeight="8" refX="21" refY="4" orient="auto">
                    <path d="M0,0 L8,4 L0,8 Z" fill="#64748b" />
                </marker>
                <marker id="arrow-emerald" markerWidth="8" markerHeight="8" refX="21" refY="4" orient="auto">
                    <path d="M0,0 L8,4 L0,8 Z" fill="#10b981" />
                </marker>
                <marker id="arrow-amber" markerWidth="8" markerHeight="8" refX="21" refY="4" orient="auto">
                    <path d="M0,0 L8,4 L0,8 Z" fill="#f59e0b" />
                </marker>
                <marker id="arrow-blue" markerWidth="8" markerHeight="8" refX="21" refY="4" orient="auto">
                    <path d="M0,0 L8,4 L0,8 Z" fill="#2563eb" />
                </marker>
            </defs>

            {/* Edges */}
            {edges.map(({ u, v, w }) => {
                const a = NODE_COORDS[u];
                const b = NODE_COORDS[v];
                const isHovered =
                    highlightedEdge &&
                    ((highlightedEdge[0] === u && highlightedEdge[1] === v) ||
                        (!directed && highlightedEdge[0] === v && highlightedEdge[1] === u));
                const isPath = pathEdgeKeys.has(`${u}-${v}`);
                const isCycle = cycleEdges?.has(`${u}-${v}`);
                const isIncoming = degreeFocusNode !== null && directed && v === degreeFocusNode;
                const isOutgoing = degreeFocusNode !== null && directed && u === degreeFocusNode;
                const isIncidentUndir = degreeFocusNode !== null && !directed && (u === degreeFocusNode || v === degreeFocusNode);

                let stroke = '#94a3b8';
                let marker = directed ? 'url(#arrow-slate)' : undefined;
                let width = 2.5;

                if (isHovered || isPath || isIncidentUndir) {
                    stroke = '#10b981';
                    marker = directed ? 'url(#arrow-emerald)' : undefined;
                    width = 4;
                } else if (isCycle) {
                    stroke = '#f59e0b';
                    marker = directed ? 'url(#arrow-amber)' : undefined;
                    width = 4;
                } else if (isIncoming) {
                    stroke = '#10b981';
                    marker = 'url(#arrow-emerald)';
                    width = 3.5;
                } else if (isOutgoing) {
                    stroke = '#2563eb';
                    marker = 'url(#arrow-blue)';
                    width = 3.5;
                }

                const midX = (a.x + b.x) / 2;
                const midY = (a.y + b.y) / 2;

                return (
                    <g key={`edge-${u}-${v}`}>
                        <line
                            x1={a.x}
                            y1={a.y}
                            x2={b.x}
                            y2={b.y}
                            stroke={stroke}
                            strokeWidth={width}
                            markerEnd={marker}
                            className="transition-all"
                        />
                        {weighted && (
                            <g transform={`translate(${midX}, ${midY})`}>
                                <rect x="-18" y="-10" width="36" height="20" rx="6" fill="#ffffff" stroke={stroke} strokeWidth="1.5" />
                                <text x="0" y="4" textAnchor="middle" fontSize="10" fontWeight="800" fill="#0f172a">
                                    {w} km
                                </text>
                            </g>
                        )}
                    </g>
                );
            })}

            {/* Nodes */}
            {NODE_COORDS.map(node => {
                const isSelected = selectedNode === node.id || degreeFocusNode === node.id;
                const inWalk = walkPath?.includes(node.id);
                return (
                    <g
                        key={`g-node-${node.id}`}
                        onClick={() => onNodeClick?.(node.id)}
                        className="cursor-pointer"
                    >
                        {isSelected && (
                            <circle cx={node.x} cy={node.y} r={26} fill="none" stroke="#9333ea" strokeWidth="3" />
                        )}
                        <circle
                            cx={node.x}
                            cy={node.y}
                            r={20}
                            fill={inWalk ? '#10b981' : isSelected ? '#7c3aed' : '#ffffff'}
                            stroke={inWalk ? '#047857' : isSelected ? '#5b21b6' : '#334155'}
                            strokeWidth={2.5}
                        />
                        <text
                            x={node.x}
                            y={node.y + 5}
                            textAnchor="middle"
                            fontSize="14"
                            fontWeight="800"
                            fill={inWalk || isSelected ? '#ffffff' : '#0f172a'}
                        >
                            {node.label}
                        </text>
                    </g>
                );
            })}
        </svg>
    );
}

export default function GraphIntroVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');
    const [reprMode, setReprMode] = useState('list');
    const [activeCodeTag, setActiveCodeTag] = useState('add-dir');

    // Graph state shared cleanly across Section 1 & Section 2
    const [directed, setDirected] = useState(false);
    const [weighted, setWeighted] = useState(false);
    const [edges, setEdges] = useState(PRESETS.social.edges);
    const [pendingFrom, setPendingFrom] = useState(null);
    const [walkPath, setWalkPath] = useState(null);
    const [hoveredCell, setHoveredCell] = useState(null);

    // Section 3 state
    const [sec3Mode, setSec3Mode] = useState('cycle'); // 'cycle' | 'islands'
    const [sec3Directed, setSec3Directed] = useState(true);
    const [focusVertex, setFocusVertex] = useState(2);

    // Quiz state
    const [quizAnswers, setQuizAnswers] = useState({});

    const toggleEdge = (u, v) => {
        if (u === v) return;
        setWalkPath(null);
        setEdges(prev => {
            const existsIdx = prev.findIndex(e =>
                directed ? e.u === u && e.v === v : (e.u === u && e.v === v) || (e.u === v && e.v === u)
            );
            if (existsIdx >= 0) {
                onLog?.(`Removed edge ${u} ${directed ? '->' : '—'} ${v}`);
                setActiveCodeTag('init');
                return prev.filter((_, idx) => idx !== existsIdx);
            }
            const weight = ((u + v) * 3) % 11 + 2;
            setActiveCodeTag(directed ? 'add-dir' : 'add-undir');
            onLog?.(`Added edge ${u} ${directed ? '->' : '—'} ${v} (${weight} km)`);
            return [...prev, { u, v, w: weight }];
        });
    };

    const handleNodeClick = (nodeId) => {
        if (pendingFrom === null) {
            setPendingFrom(nodeId);
        } else if (pendingFrom === nodeId) {
            setPendingFrom(null);
        } else {
            toggleEdge(pendingFrom, nodeId);
            setPendingFrom(null);
        }
    };

    const loadPreset = (key) => {
        const p = PRESETS[key];
        setDirected(p.directed);
        setWeighted(p.weighted);
        setEdges(p.edges);
        setPendingFrom(null);
        setWalkPath(null);
        setActiveCodeTag(p.directed ? 'add-dir' : 'add-undir');
        onLog?.(`Loaded "${p.label}" preset.`);
    };

    const handleWalkPath = () => {
        const path = findShortestPath(edges, directed, 0, 3);
        setWalkPath(path || []);
        setActiveCodeTag('traverse');
        onLog?.(path ? `Walked path: ${path.join(' -> ')}` : 'No directed path from Node 0 to Node 3!');
    };

    // Derived Matrix & List for Section 2
    const { matrix, adjList } = useMemo(() => {
        const m = Array.from({ length: 5 }, () => Array(5).fill(0));
        const list = Array.from({ length: 5 }, () => []);
        edges.forEach(({ u, v, w }) => {
            const val = weighted ? w : 1;
            m[u][v] = val;
            list[u].push({ to: v, w });
            if (!directed) {
                m[v][u] = val;
                list[v].push({ to: u, w });
            }
        });
        return { matrix: m, adjList: list };
    }, [edges, directed, weighted]);

    // Section 3 graph & degree calculations
    const sec3Edges = useMemo(() => {
        if (sec3Mode === 'islands') {
            return [
                { u: 0, v: 1, w: 4 },
                { u: 1, v: 2, w: 6 },
                { u: 3, v: 4, w: 5 }
            ];
        }
        return [
            { u: 0, v: 1, w: 5 },
            { u: 1, v: 2, w: 3 },
            { u: 2, v: 0, w: 7 },
            { u: 2, v: 3, w: 4 },
            { u: 3, v: 4, w: 2 }
        ];
    }, [sec3Mode]);

    const sec3CycleSet = useMemo(() => {
        if (sec3Mode !== 'cycle') return new Set();
        return new Set(['0-1', '1-2', '2-0']);
    }, [sec3Mode]);

    const degreeStats = useMemo(() => {
        let inDeg = 0;
        let outDeg = 0;
        let undirDeg = 0;
        sec3Edges.forEach(({ u, v }) => {
            if (sec3Directed) {
                if (u === focusVertex) outDeg += 1;
                if (v === focusVertex) inDeg += 1;
            } else if (u === focusVertex || v === focusVertex) {
                undirDeg += 1;
            }
        });
        return { inDeg, outDeg, undirDeg, totalSum: sec3Edges.length * 2 };
    }, [sec3Edges, sec3Directed, focusVertex]);

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'City Map & Friend Network',
            subtitle: 'Vertices, Edges, Directed Arrows & Weights',
            icon: Network
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'Graphs in RAM (Matrix vs. List)',
            subtitle: '3-Pane Live Converter + Memory Meter',
            icon: Grid3X3
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'Degrees, Cycles & Islands',
            subtitle: 'In/Out-Degree, Cycles & Components',
            icon: Compass
        }
    ];

    return (
        <div className="space-y-6">
            {/* Hero Header */}
            <div className="bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 rounded-2xl p-5 border border-purple-800/40 text-white shadow-lg">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="space-y-1.5 max-w-2xl">
                        <div className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full bg-purple-500/20 border border-purple-400/30 text-purple-200 text-xs font-bold">
                            <Sparkles size={13} />
                            Module 7.1 • Graphs (Vertices, Edges, Matrix &amp; List)
                        </div>
                        <h2 className="text-xl font-extrabold tracking-tight">
                            Build a City Map, Store It in RAM &amp; Inspect Every Connection!
                        </h2>
                        <p className="text-xs text-slate-300 leading-relaxed">
                            A Graph is just a collection of{' '}
                            <JargonTip
                                term="Vertex / Node (V)"
                                meaning="A point, city, or person in the network (here labeled 0 to 4)."
                            />{' '}
                            connected by{' '}
                            <JargonTip
                                term="Edge (E)"
                                meaning="A road, flight, or friendship line connecting two vertices."
                            />{' '}
                            that can be{' '}
                            <JargonTip
                                term="Directed vs. Undirected"
                                meaning="Undirected = two-way street (A — B). Directed = one-way arrow (A -> B)."
                            />{' '}
                            and carry a{' '}
                            <JargonTip
                                term="Weighted Edge"
                                meaning="An edge with a numeric cost like distance (5 km) or flight price."
                            />.
                        </p>
                    </div>
                    <div className="bg-slate-900/70 border border-slate-700/80 rounded-xl px-3.5 py-2.5 text-xs space-y-1">
                        <div className="text-slate-400 font-semibold">Live Network Stats</div>
                        <div className="font-mono text-emerald-300 font-bold">Vertices (V): 5</div>
                        <div className="font-mono text-sky-300 font-bold">Edges (E): {edges.length}</div>
                        <div className="font-mono text-purple-300 font-bold">
                            {directed ? 'Directed' : 'Undirected'} • {weighted ? 'Weighted' : 'Unweighted'}
                        </div>
                    </div>
                </div>
            </div>

            {/* 3 Section Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {sections.map(sec => {
                    const Icon = sec.icon;
                    const active = activeSection === sec.id;
                    return (
                        <button
                            key={sec.id}
                            type="button"
                            onClick={() => setActiveSection(sec.id)}
                            className={`text-left p-4 rounded-2xl border-2 transition-all cursor-pointer ${
                                active
                                    ? 'bg-purple-50 border-purple-500 shadow-md'
                                    : 'bg-white border-slate-200 hover:border-purple-300 hover:bg-slate-50'
                            }`}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                                    active ? 'bg-purple-600 text-white' : 'bg-slate-100 text-slate-600'
                                }`}>
                                    {sec.badge}
                                </span>
                                <Icon size={17} className={active ? 'text-purple-600' : 'text-slate-400'} />
                            </div>
                            <div className="font-extrabold text-sm text-slate-900">{sec.title}</div>
                            <div className="text-xs text-slate-500 mt-0.5">{sec.subtitle}</div>
                        </button>
                    );
                })}
            </div>

            {/* SECTION 1: INTERACTIVE GRAPH BUILDER */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-slate-900">
                                    1. City Map &amp; Friend Network Playground
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Click any two nodes to <strong>Add / Toggle an Edge</strong>, or load a preset below.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => { setDirected(d => !d); setWalkPath(null); }}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                        directed
                                            ? 'bg-purple-600 text-white border-purple-700'
                                            : 'bg-emerald-600 text-white border-emerald-700'
                                    }`}
                                >
                                    {directed ? 'Directed (One-Way ->)' : 'Undirected (Two-Way —)'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setWeighted(w => !w)}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                        weighted
                                            ? 'bg-amber-500 text-white border-amber-600'
                                            : 'bg-slate-100 text-slate-700 border-slate-200'
                                    }`}
                                >
                                    {weighted ? 'Weighted (km ON)' : 'Unweighted'}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleWalkPath}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-sky-600 text-white text-xs font-bold"
                                >
                                    <Navigation size={13} /> Walk Path (0 -&gt; 3)
                                </button>
                            </div>
                        </div>

                        {/* Presets */}
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold text-slate-500">Presets:</span>
                            {Object.entries(PRESETS).map(([key, p]) => (
                                <button
                                    key={key}
                                    type="button"
                                    onClick={() => loadPreset(key)}
                                    className="px-3 py-1 rounded-lg bg-slate-100 hover:bg-purple-100 text-xs font-bold text-slate-700"
                                >
                                    {p.label}
                                </button>
                            ))}
                            <button
                                type="button"
                                onClick={() => { setEdges([]); setPendingFrom(null); setWalkPath(null); }}
                                className="inline-flex items-center gap-1 px-3 py-1 rounded-lg bg-slate-100 hover:bg-rose-100 text-xs font-bold text-slate-700"
                            >
                                <RotateCcw size={12} /> Clear Edges
                            </button>
                        </div>

                        <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-3">
                            <GraphSvgCanvas
                                edges={edges}
                                directed={directed}
                                weighted={weighted}
                                selectedNode={pendingFrom}
                                onNodeClick={handleNodeClick}
                                highlightedEdge={null}
                                walkPath={walkPath}
                                degreeFocusNode={null}
                            />
                            <div className="bg-white border border-purple-200 rounded-xl p-3 text-xs font-semibold text-slate-800 flex flex-wrap items-center justify-between gap-2">
                                <span>
                                    {pendingFrom !== null
                                        ? `Selected Node ${pendingFrom} — now click another node to toggle an edge!`
                                        : walkPath === null
                                            ? 'Tip: Click any node to start adding or removing a road.'
                                            : walkPath.length > 0
                                                ? `Found route: ${walkPath.join(' -> ')}!`
                                                : 'No valid path from Node 0 to Node 3 in this directed graph!'}
                                </span>
                                <span className="font-mono text-purple-700 font-bold">
                                    V = 5 | E = {edges.length}
                                </span>
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Graph Representation Code"
                            badge={directed ? 'Directed' : 'Undirected'}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            reprMode={reprMode}
                            onChangeRepr={setReprMode}
                            activeTag={activeCodeTag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => setActiveSection(2)}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold shadow-sm"
                        >
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 2: 3-PANE RAM CONVERTER */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-slate-900">
                                    2. How Computers Store a Graph in RAM (3-Pane Live Converter)
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Compare{' '}
                                    <JargonTip
                                        term="Adjacency Matrix O(V²)"
                                        meaning="A V x V grid where cell [u][v] = 1 (or weight) if an edge exists. Instant O(1) lookup, but uses O(V²) RAM."
                                    />{' '}
                                    vs.{' '}
                                    <JargonTip
                                        term="Adjacency List O(V + E)"
                                        meaning="An array of V buckets storing only actual neighbors. Saves massive RAM on sparse graphs!"
                                    />.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setDirected(d => !d)}
                                className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                    directed ? 'bg-purple-600 text-white border-purple-700' : 'bg-emerald-600 text-white border-emerald-700'
                                }`}
                            >
                                {directed ? 'Directed Mode' : 'Undirected (Symmetric Matrix)'}
                            </button>
                        </div>

                        {/* 3-Pane Grid */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            {/* Pane 1: Visual Graph */}
                            <div className="lg:col-span-5 p-3 rounded-2xl bg-slate-50 border border-slate-200">
                                <div className="text-[11px] font-extrabold text-slate-700 mb-1">
                                    Pane 1: Visual Graph (Click 2 nodes to toggle edge)
                                </div>
                                <GraphSvgCanvas
                                    edges={edges}
                                    directed={directed}
                                    weighted={weighted}
                                    selectedNode={pendingFrom}
                                    onNodeClick={handleNodeClick}
                                    highlightedEdge={hoveredCell}
                                    walkPath={null}
                                    degreeFocusNode={null}
                                />
                            </div>

                            {/* Pane 2: Adjacency Matrix */}
                            <div className="lg:col-span-4 p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                                <div className="text-[11px] font-extrabold text-slate-700">
                                    Pane 2: Adjacency Matrix (5 × 5 Grid)
                                </div>
                                <div className="overflow-x-auto">
                                    <table className="w-full text-center font-mono text-xs border-collapse">
                                        <thead>
                                            <tr>
                                                <th className="p-1 text-slate-400">u\v</th>
                                                {[0, 1, 2, 3, 4].map(c => (
                                                    <th key={c} className="p-1 text-slate-600">{c}</th>
                                                ))}
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {matrix.map((row, rIdx) => (
                                                <tr key={`m-row-${rIdx}`}>
                                                    <td className="p-1 font-bold text-slate-600">{rIdx}</td>
                                                    {row.map((val, cIdx) => (
                                                        <td key={`m-cell-${rIdx}-${cIdx}`} className="p-0.5">
                                                            <button
                                                                type="button"
                                                                onMouseEnter={() => setHoveredCell([rIdx, cIdx])}
                                                                onMouseLeave={() => setHoveredCell(null)}
                                                                onClick={() => toggleEdge(rIdx, cIdx)}
                                                                className={`w-8 h-8 rounded-lg border font-extrabold transition-colors ${
                                                                    val > 0
                                                                        ? 'bg-emerald-500 border-emerald-700 text-white'
                                                                        : 'bg-white border-slate-200 text-slate-400 hover:border-purple-400'
                                                                }`}
                                                            >
                                                                {val}
                                                            </button>
                                                        </td>
                                                    ))}
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                                <div className="text-[10px] text-slate-500">
                                    Hover a cell to highlight its edge! Click a cell to toggle.
                                </div>
                            </div>

                            {/* Pane 3: Adjacency List */}
                            <div className="lg:col-span-3 p-3 rounded-2xl bg-slate-50 border border-slate-200 space-y-2">
                                <div className="text-[11px] font-extrabold text-slate-700 flex items-center gap-1">
                                    <ListTree size={13} /> Pane 3: Adjacency List
                                </div>
                                <div className="space-y-1.5 font-mono text-xs">
                                    {adjList.map((neighbors, uIdx) => (
                                        <div key={`alist-${uIdx}`} className="p-2 rounded-lg bg-white border border-slate-200 flex items-center gap-2">
                                            <span className="font-extrabold text-purple-700">{uIdx}:</span>
                                            <span className="text-slate-700">
                                                [{neighbors.map(n => (weighted ? `${n.to}(${n.w})` : n.to)).join(', ')}]
                                            </span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Sparse vs Dense Memory Meter */}
                        <div className="p-4 rounded-xl bg-indigo-50 border border-indigo-200 text-xs flex flex-wrap items-center justify-between gap-3">
                            <div className="space-y-0.5">
                                <div className="font-extrabold text-indigo-950">
                                    Sparse vs. Dense Memory Meter
                                </div>
                                <div className="text-indigo-800">
                                    Matrix always allocates <strong>V² = 25</strong> cells. Adjacency List stores only{' '}
                                    <strong>{directed ? edges.length : edges.length * 2}</strong> neighbor entries!
                                </div>
                            </div>
                            <div className="font-mono text-[11px] bg-white px-3 py-1.5 rounded-lg border border-indigo-200 text-indigo-900 font-bold">
                                Matrix: O(V²) • List: O(V + E)
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="RAM Representation Code"
                            badge={reprMode === 'matrix' ? 'Adjacency Matrix' : 'Adjacency List'}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            reprMode={reprMode}
                            onChangeRepr={setReprMode}
                            activeTag={activeCodeTag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => setActiveSection(3)}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-purple-600 hover:bg-purple-700 text-white text-xs font-extrabold shadow-sm"
                        >
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 3: DEGREES, CYCLES & CONNECTED ISLANDS */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-slate-900">
                                    3. Degrees, Cycles &amp; Connected Islands Inspector
                                </h3>
                                <p className="text-xs text-slate-500">
                                    Click any vertex to inspect{' '}
                                    <JargonTip
                                        term="In-Degree & Out-Degree"
                                        meaning="In-Degree = incoming green arrows; Out-Degree = outgoing blue arrows."
                                    />{' '}
                                    or spot a{' '}
                                    <JargonTip
                                        term="Cycle & Connected Component"
                                        meaning="A Cycle is a closed loop (0 -> 1 -> 2 -> 0); a Connected Component is an island of reachable nodes."
                                    />.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => setSec3Mode('cycle')}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                        sec3Mode === 'cycle'
                                            ? 'bg-amber-500 text-white border-amber-600'
                                            : 'bg-slate-100 text-slate-700 border-slate-200'
                                    }`}
                                >
                                    Cyclic Graph (0-&gt;1-&gt;2-&gt;0)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setSec3Mode('islands')}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                        sec3Mode === 'islands'
                                            ? 'bg-purple-600 text-white border-purple-700'
                                            : 'bg-slate-100 text-slate-700 border-slate-200'
                                    }`}
                                >
                                    Disconnected Islands ({`{0,1,2}`} &amp; {`{3,4}`})
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setSec3Directed(d => !d)}
                                    className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-white"
                                >
                                    {sec3Directed ? 'Directed' : 'Undirected'}
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                            <div className="lg:col-span-7 p-4 rounded-2xl bg-slate-50 border border-slate-200">
                                <GraphSvgCanvas
                                    edges={sec3Edges}
                                    directed={sec3Directed}
                                    weighted={false}
                                    selectedNode={focusVertex}
                                    onNodeClick={setFocusVertex}
                                    highlightedEdge={null}
                                    walkPath={null}
                                    cycleEdges={sec3CycleSet}
                                    degreeFocusNode={focusVertex}
                                />
                            </div>

                            <div className="lg:col-span-5 space-y-3">
                                <div className="p-4 rounded-2xl bg-purple-50 border border-purple-200 space-y-2">
                                    <div className="text-xs font-extrabold text-purple-900">
                                        Inspecting Vertex {focusVertex}
                                    </div>
                                    {sec3Directed ? (
                                        <div className="grid grid-cols-2 gap-2 text-xs">
                                            <div className="p-2.5 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-950 font-bold">
                                                In-Degree (Green): {degreeStats.inDeg}
                                            </div>
                                            <div className="p-2.5 rounded-xl bg-blue-100 border border-blue-300 text-blue-950 font-bold">
                                                Out-Degree (Blue): {degreeStats.outDeg}
                                            </div>
                                        </div>
                                    ) : (
                                        <div className="space-y-1.5 text-xs">
                                            <div className="p-2.5 rounded-xl bg-emerald-100 border border-emerald-300 text-emerald-950 font-bold">
                                                Degree({focusVertex}) = {degreeStats.undirDeg} touching edges
                                            </div>
                                            <div className="text-[11px] text-purple-800 font-semibold">
                                                Handshaking Lemma: Sum of all degrees = 2 × {sec3Edges.length} = {degreeStats.totalSum}!
                                            </div>
                                        </div>
                                    )}
                                </div>

                                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-700 space-y-1">
                                    <div className="font-extrabold text-slate-900">
                                        {sec3Mode === 'cycle' ? 'Amber Cycle Highlighted' : '2 Connected Components'}
                                    </div>
                                    <p>
                                        {sec3Mode === 'cycle'
                                            ? 'Nodes 0 -> 1 -> 2 -> 0 form a closed loop (Cycle), so this graph is NOT a DAG/Tree.'
                                            : 'Friend group {0, 1, 2} and {3, 4} have no bridge between them — 2 separate islands!'}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Neighbor Traversal & Edge Setup"
                            badge={`Vertex ${focusVertex}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            reprMode={reprMode}
                            onChangeRepr={setReprMode}
                            activeTag="traverse"
                        />
                    </div>
                </div>
            )}

            {/* Referencing Code & Line-by-Line Lookup Table */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-3">
                <h3 className="text-sm font-extrabold text-slate-900">
                    Referencing Code &amp; Line-by-Line Lookup Table
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left border-collapse">
                        <thead>
                            <tr className="bg-slate-100 text-slate-700">
                                <th className="p-2.5 rounded-tl-lg font-extrabold">Code Line</th>
                                <th className="p-2.5 rounded-tr-lg font-extrabold">What It Does Visually</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-slate-200">
                            {CODE_LOOKUP_ROWS.map((row, idx) => (
                                <tr key={`lookup-${idx}`} className="hover:bg-purple-50/40">
                                    <td className="p-2.5 font-mono text-[11px] text-purple-900 font-semibold whitespace-nowrap">
                                        {row.code}
                                    </td>
                                    <td className="p-2.5 text-slate-700">{row.meaning}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* 3-Question Mini-Quiz */}
            <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm space-y-4">
                <h3 className="text-sm font-extrabold text-slate-900">
                    Check Your Understanding (Graphs 7.1 Mini-Quiz)
                </h3>
                <div className="space-y-4">
                    {QUIZ_QUESTIONS.map((q, qIdx) => {
                        const chosen = quizAnswers[qIdx];
                        const answered = chosen !== undefined;
                        return (
                            <div key={`quiz-${qIdx}`} className="p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-2.5">
                                <div className="text-xs font-extrabold text-slate-900">
                                    {qIdx + 1}. {q.question}
                                </div>
                                <div className="grid grid-cols-1 gap-1.5">
                                    {q.options.map((opt, oIdx) => {
                                        const isSelected = chosen === oIdx;
                                        const isCorrect = oIdx === q.correctIdx;
                                        let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:border-purple-300';
                                        if (answered) {
                                            if (isCorrect) btnStyle = 'bg-emerald-50 border-emerald-500 text-emerald-900 font-bold';
                                            else if (isSelected) btnStyle = 'bg-rose-50 border-rose-400 text-rose-900';
                                        }
                                        return (
                                            <button
                                                key={`opt-${oIdx}`}
                                                type="button"
                                                onClick={() => setQuizAnswers(prev => ({ ...prev, [qIdx]: oIdx }))}
                                                className={`text-left px-3 py-2 rounded-lg border text-xs flex items-center justify-between transition-colors ${btnStyle}`}
                                            >
                                                <span>{opt}</span>
                                                {answered && isCorrect && <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />}
                                                {answered && isSelected && !isCorrect && <XCircle size={14} className="text-rose-500 shrink-0" />}
                                            </button>
                                        );
                                    })}
                                </div>
                                {answered && (
                                    <div className="text-[11px] text-slate-600 bg-white px-3 py-2 rounded-lg border border-slate-200">
                                        {q.explanation}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
