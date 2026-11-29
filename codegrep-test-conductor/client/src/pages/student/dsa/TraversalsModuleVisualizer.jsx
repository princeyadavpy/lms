import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    Check,
    CheckCircle2,
    ChevronRight,
    Compass,
    Copy,
    Flag,
    GitBranch,
    HelpCircle,
    MapPin,
    Pause,
    Play,
    RotateCcw,
    SkipBack,
    SkipForward,
    Sparkles,
    Terminal,
    Waves,
    XCircle
} from 'lucide-react';

// Section 1: 7-node Flag Tree [A..G]
const FLAG_TREE = {
    A: { id: 'A', left: 'B', right: 'C', x: 220, y: 34 },
    B: { id: 'B', left: 'D', right: 'E', x: 120, y: 102 },
    C: { id: 'C', left: 'F', right: 'G', x: 320, y: 102 },
    D: { id: 'D', left: null, right: null, x: 68, y: 174 },
    E: { id: 'E', left: null, right: null, x: 172, y: 174 },
    F: { id: 'F', left: null, right: null, x: 268, y: 174 },
    G: { id: 'G', left: null, right: null, x: 372, y: 174 }
};

// Section 2: 8-node Graph presets with cycles
const GRAPH_PRESETS = {
    metro: {
        label: 'City Metro Map',
        nodes: [
            { id: 0, x: 70, y: 55 },
            { id: 1, x: 185, y: 35 },
            { id: 2, x: 310, y: 55 },
            { id: 3, x: 60, y: 155 },
            { id: 4, x: 185, y: 125 },
            { id: 5, x: 320, y: 155 },
            { id: 6, x: 125, y: 215 },
            { id: 7, x: 265, y: 215 }
        ],
        edges: [
            [0, 1], [1, 2], [0, 3], [1, 4], [2, 5],
            [3, 4], [4, 5], [3, 6], [4, 6], [5, 7], [6, 7]
        ]
    },
    maze: {
        label: 'Grid Maze',
        nodes: [
            { id: 0, x: 80, y: 45 },
            { id: 1, x: 190, y: 45 },
            { id: 2, x: 300, y: 45 },
            { id: 3, x: 80, y: 125 },
            { id: 4, x: 190, y: 125 },
            { id: 5, x: 300, y: 125 },
            { id: 6, x: 135, y: 205 },
            { id: 7, x: 245, y: 205 }
        ],
        edges: [
            [0, 1], [1, 2], [0, 3], [3, 4], [4, 5],
            [1, 4], [3, 6], [6, 7], [5, 7]
        ]
    },
    star: {
        label: 'Star & Cycle Graph',
        nodes: [
            { id: 0, x: 190, y: 125 },
            { id: 1, x: 190, y: 34 },
            { id: 2, x: 305, y: 75 },
            { id: 3, x: 315, y: 180 },
            { id: 4, x: 230, y: 225 },
            { id: 5, x: 115, y: 215 },
            { id: 6, x: 65, y: 135 },
            { id: 7, x: 95, y: 55 }
        ],
        edges: [
            [0, 1], [0, 2], [0, 3], [0, 4], [0, 5], [0, 6], [0, 7],
            [1, 2], [2, 3], [5, 6], [6, 7]
        ]
    }
};

// Section 3A: 9-node Shortest-Hop Map
const GPS_NODES = [
    { id: 0, x: 55, y: 115 },
    { id: 1, x: 135, y: 45 },
    { id: 2, x: 135, y: 185 },
    { id: 3, x: 225, y: 45 },
    { id: 4, x: 225, y: 115 },
    { id: 5, x: 225, y: 185 },
    { id: 6, x: 315, y: 45 },
    { id: 7, x: 315, y: 185 },
    { id: 8, x: 390, y: 115 }
];
const GPS_EDGES = [
    [0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5],
    [3, 6], [4, 6], [4, 7], [5, 7], [6, 8], [7, 8]
];

// Section 3B: 3 Disconnected Islands
const ISLAND_NODES = [
    { id: 0, x: 55, y: 55, comp: 1 },
    { id: 1, x: 135, y: 45, comp: 1 },
    { id: 2, x: 95, y: 125, comp: 1 },
    { id: 3, x: 215, y: 55, comp: 2 },
    { id: 4, x: 295, y: 55, comp: 2 },
    { id: 5, x: 255, y: 130, comp: 2 },
    { id: 6, x: 365, y: 95, comp: 3 }
];
const ISLAND_EDGES = [
    [0, 1], [1, 2], [2, 0],
    [3, 4], [4, 5]
];

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const TRAVERSAL_SNIPPETS = {
    cpp: [
        { tag: 'bfs-init', text: 'queue<int> q; q.push(start); visited[start] = true;' },
        { tag: 'bfs-expand', text: 'int u = q.front(); q.pop(); for (int v : adj[u]) if (!visited[v]) { visited[v] = true; dist[v] = dist[u] + 1; q.push(v); }' },
        { tag: 'dfs-rec', text: 'void dfs(int u) { visited[u] = true; for (int v : adj[u]) if (!visited[v]) dfs(v); }' },
        { tag: 'outer-loop', text: 'for (int i = 0; i < V; i++) if (!visited[i]) { components++; bfs(i); }' }
    ],
    python: [
        { tag: 'bfs-init', text: 'q = deque([start]); visited.add(start)' },
        { tag: 'bfs-expand', text: 'u = q.popleft()\nfor v in adj[u]:\n    if v not in visited: visited.add(v); dist[v] = dist[u] + 1; q.append(v)' },
        { tag: 'dfs-rec', text: 'def dfs(u): visited.add(u); [dfs(v) for v in adj[u] if v not in visited]' },
        { tag: 'outer-loop', text: 'for i in range(V):\n    if i not in visited: components += 1; bfs(i)' }
    ],
    js: [
        { tag: 'bfs-init', text: 'const q = [start]; visited.add(start);' },
        { tag: 'bfs-expand', text: 'const u = q.shift(); for (const v of adj[u]) if (!visited.has(v)) { visited.add(v); dist[v] = dist[u] + 1; q.push(v); }' },
        { tag: 'dfs-rec', text: 'const dfs = (u) => { visited.add(u); for (const v of adj[u]) if (!visited.has(v)) dfs(v); };' },
        { tag: 'outer-loop', text: 'for (let i = 0; i < V; i++) if (!visited.has(i)) { components++; bfs(i); }' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'queue<int> q; q.push(start); visited[start] = true;',
        meaning: 'BFS Queue initialization & immediate visited mark on push.'
    },
    {
        code: 'int u = q.front(); q.pop(); for (int v : adj[u]) if (!visited[v]) ...',
        meaning: 'BFS level-by-level neighbor expansion updating dist[v] = dist[u] + 1.'
    },
    {
        code: 'void dfs(int u) { visited[u] = true; for (int v : adj[u]) if (!visited[v]) dfs(v); }',
        meaning: 'Recursive DFS depth-first dive with visited[] cycle guard.'
    },
    {
        code: 'for (int i = 0; i < V; i++) if (!visited[i]) { components++; bfs(i); }',
        meaning: 'Disconnected components outer loop rescuing isolated islands.'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'In BFS, when should you mark a neighbor v as visited[v] = true?',
        options: [
            'Immediately when pushing v into the Queue (so it never gets pushed twice!)',
            'Only after popping v out of the Queue',
            'Never — BFS does not need visited[]'
        ],
        correctIdx: 0,
        explanation: 'Marking visited[v] = true on push prevents duplicate entries in the Queue from multiple parents!'
    },
    {
        question: 'Why is BFS guaranteed to find the Shortest Unweighted Path (minimum hops)?',
        options: [
            'Because BFS explores all 1-hop nodes before any 2-hop nodes (FIFO Queue wave)',
            'Because BFS uses a LIFO Stack',
            'Because BFS sorts all edges by weight'
        ],
        correctIdx: 0,
        explanation: 'BFS expands in concentric distance rings (Layer 0, Layer 1, Layer 2...), so the first time it hits target is optimal!'
    },
    {
        question: 'What happens if you run BFS/DFS from node 0 alone on a graph with 3 disconnected islands?',
        options: [
            'It visits all 3 islands automatically',
            'It only visits Island 1 — you need an outer loop for (i = 0..V-1) if (!visited[i]) to reach Islands 2 & 3',
            'It throws an infinite loop'
        ],
        correctIdx: 1,
        explanation: 'Single-source traversal cannot cross missing bridges; the outer loop launches a fresh wave for each unvisited component.'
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
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#ECFDF5] text-[#0F766E] border border-[#99F6E4] font-semibold text-[11px] hover:bg-[#CCFBF1] transition-colors cursor-pointer"
            >
                <span>{term}</span>
                <HelpCircle size={11} className="shrink-0" />
            </button>
            {open && (
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-30 w-60 p-2.5 rounded-xl bg-white border border-slate-200 text-[#0F172A] text-[11px] leading-snug shadow-lg pointer-events-none">
                    <strong className="text-[#134E4A] block mb-0.5">{term}:</strong>
                    {meaning}
                </span>
            )}
        </span>
    );
}

function ReferenceCodeCard({ title, badge, codeLang, onChangeLang, activeTag }) {
    const [copied, setCopied] = useState(false);
    const lines = TRAVERSAL_SNIPPETS[codeLang] || TRAVERSAL_SNIPPETS.cpp;

    const handleCopy = () => {
        if (!navigator?.clipboard) return;
        navigator.clipboard.writeText(lines.map(l => l.text).join('\n')).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        }).catch(() => {});
    };

    return (
        <div className="bg-[#0F172A] rounded-2xl border border-slate-800 shadow-sm overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 mr-1">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <Terminal size={14} className="text-teal-400" />
                    <span className="text-xs font-bold text-slate-100">{title}</span>
                    {badge && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-200 border border-teal-500/30 font-semibold">
                            {badge}
                        </span>
                    )}
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="flex items-center bg-slate-800 rounded-lg p-0.5 border border-slate-700">
                        {LANG_OPTIONS.map(lang => (
                            <button
                                key={lang.id}
                                type="button"
                                onClick={() => onChangeLang(lang.id)}
                                className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-colors ${
                                    codeLang === lang.id
                                        ? 'bg-[#134E4A] text-white'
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
                                    ? 'bg-teal-500/20 border-l-2 border-teal-400 text-teal-100 font-semibold'
                                    : 'text-slate-300 border-l-2 border-transparent'
                            }`}
                        >
                            <span className="text-slate-500 select-none w-4 text-right shrink-0">{idx + 1}</span>
                            <pre className="whitespace-pre">{highlightCodeLine(line.text, codeLang)}</pre>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function buildFlagSteps(mode) {
    const steps = [];
    const output = [];
    const visited = new Set();

    if (mode === 'bfs') {
        const q = ['A'];
        while (q.length > 0) {
            const cur = q.shift();
            visited.add(cur);
            output.push(cur);
            const node = FLAG_TREE[cur];
            if (node.left) q.push(node.left);
            if (node.right) q.push(node.right);
            steps.push({
                current: cur,
                visited: new Set(visited),
                output: [...output],
                tag: 'bfs-expand',
                bubble: `Level-Order Elevator pops ${cur} and enqueues its children (${[node.left, node.right].filter(Boolean).join(', ') || 'none'}).`
            });
        }
        return steps;
    }

    const dfs = (id) => {
        if (!id) return;
        const n = FLAG_TREE[id];
        if (mode === 'preorder') {
            visited.add(id);
            output.push(id);
            steps.push({ current: id, visited: new Set(visited), output: [...output], tag: 'dfs-rec', bubble: `Blue Left Flag touched at ${id}: print ${id} FIRST!` });
            dfs(n.left);
            dfs(n.right);
        } else if (mode === 'inorder') {
            dfs(n.left);
            visited.add(id);
            output.push(id);
            steps.push({ current: id, visited: new Set(visited), output: [...output], tag: 'dfs-rec', bubble: `Amber Bottom Flag touched at ${id}: print ${id} IN THE MIDDLE!` });
            dfs(n.right);
        } else {
            dfs(n.left);
            dfs(n.right);
            visited.add(id);
            output.push(id);
            steps.push({ current: id, visited: new Set(visited), output: [...output], tag: 'dfs-rec', bubble: `Emerald Right Flag touched at ${id}: print ${id} LAST!` });
        }
    };
    dfs('A');
    return steps;
}

function buildGraphTrace(preset, startNode, mode) {
    const adj = Array.from({ length: preset.nodes.length }, () => []);
    preset.edges.forEach(([u, v]) => {
        adj[u].push(v);
        adj[v].push(u);
    });
    adj.forEach(list => list.sort((a, b) => a - b));

    const steps = [];
    const visited = new Set([startNode]);
    const completed = new Set();
    const order = [];

    if (mode === 'bfs') {
        const q = [startNode];
        steps.push({
            current: null,
            frontier: [...q],
            visited: new Set(visited),
            completed: new Set(),
            skippedEdge: null,
            order: [],
            tag: 'bfs-init',
            bubble: `BFS Init: push ${startNode} into FIFO Queue & mark visited[${startNode}] = true immediately!`
        });
        while (q.length > 0) {
            const u = q.shift();
            completed.add(u);
            order.push(u);
            let skipped = null;
            for (const v of adj[u]) {
                if (!visited.has(v)) {
                    visited.add(v);
                    q.push(v);
                } else if (v !== u) {
                    skipped = [u, v];
                }
            }
            steps.push({
                current: u,
                frontier: [...q],
                visited: new Set(visited),
                completed: new Set(completed),
                skippedEdge: skipped,
                order: [...order],
                tag: 'bfs-expand',
                bubble: skipped
                    ? `Pop ${u} from Queue! Enqueued new neighbors; skipped edge ${skipped[0]}-${skipped[1]} (already in visited[]!).`
                    : `Pop ${u} from Queue and enqueue unvisited neighbors.`
            });
        }
        return steps;
    }

    // DFS explicit stack trace
    const stack = [startNode];
    const seenDfs = new Set();
    steps.push({
        current: null,
        frontier: [...stack],
        visited: new Set([startNode]),
        completed: new Set(),
        skippedEdge: null,
        order: [],
        tag: 'dfs-rec',
        bubble: `DFS Init: push ${startNode} onto LIFO Stack.`
    });

    while (stack.length > 0) {
        const u = stack.pop();
        if (seenDfs.has(u)) continue;
        seenDfs.add(u);
        completed.add(u);
        order.push(u);
        let skipped = null;
        const neighbors = [...adj[u]].reverse();
        neighbors.forEach(v => {
            if (!seenDfs.has(v)) {
                stack.push(v);
            } else {
                skipped = [u, v];
            }
        });
        steps.push({
            current: u,
            frontier: [...stack],
            visited: new Set([...seenDfs, ...stack]),
            completed: new Set(completed),
            skippedEdge: skipped,
            order: [...order],
            tag: 'dfs-rec',
            bubble: skipped
                ? `DFS dives into ${u}! Skipped already-visited edge ${skipped[0]}-${skipped[1]} to prevent infinite loops.`
                : `DFS dives into ${u} and pushes unvisited neighbors onto Stack.`
        });
    }
    return steps;
}

function computeGpsShortestPath(start, goal) {
    const adj = Array.from({ length: GPS_NODES.length }, () => []);
    GPS_EDGES.forEach(([u, v]) => {
        adj[u].push(v);
        adj[v].push(u);
    });
    const dist = Array(GPS_NODES.length).fill(-1);
    const parent = Array(GPS_NODES.length).fill(null);
    const q = [start];
    dist[start] = 0;

    while (q.length > 0) {
        const u = q.shift();
        if (u === goal) break;
        for (const v of adj[u]) {
            if (dist[v] === -1) {
                dist[v] = dist[u] + 1;
                parent[v] = u;
                q.push(v);
            }
        }
    }

    const path = [];
    if (dist[goal] !== -1) {
        let cur = goal;
        while (cur !== null) {
            path.unshift(cur);
            cur = parent[cur];
        }
    }
    return { dist, path };
}

export default function TraversalsModuleVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1: Flag-Game
    const [flagMode, setFlagMode] = useState('preorder');
    const flagSteps = useMemo(() => buildFlagSteps(flagMode), [flagMode]);
    const [flagIdx, setFlagIdx] = useState(0);
    const [flagPlaying, setFlagPlaying] = useState(false);
    const [flagSpeed, setFlagSpeed] = useState(1);
    const [predictMsg, setPredictMsg] = useState('');

    // Section 2: BFS vs DFS Graph Race
    const [presetKey, setPresetKey] = useState('metro');
    const [graphMode, setGraphMode] = useState('bfs');
    const [startNode, setStartNode] = useState(0);
    const graphSteps = useMemo(
        () => buildGraphTrace(GRAPH_PRESETS[presetKey], startNode, graphMode),
        [presetKey, startNode, graphMode]
    );
    const [graphIdx, setGraphIdx] = useState(0);
    const [graphPlaying, setGraphPlaying] = useState(false);

    // Section 3: Shortest-Hop GPS + Disconnected Islands
    const [gpsStart, setGpsStart] = useState(0);
    const [gpsGoal, setGpsGoal] = useState(8);
    const gpsResult = useMemo(() => computeGpsShortestPath(gpsStart, gpsGoal), [gpsStart, gpsGoal]);
    const [islandsRescued, setIslandsRescued] = useState(false);

    // Quiz
    const [quizAnswers, setQuizAnswers] = useState({});

    useEffect(() => {
        if (!flagPlaying) return undefined;
        if (flagIdx >= flagSteps.length - 1) {
            const t = setTimeout(() => setFlagPlaying(false), 0);
            return () => clearTimeout(t);
        }
        const delay = flagSpeed === 4 ? 250 : flagSpeed === 2 ? 500 : 850;
        const timer = setTimeout(() => setFlagIdx(i => Math.min(i + 1, flagSteps.length - 1)), delay);
        return () => clearTimeout(timer);
    }, [flagPlaying, flagIdx, flagSteps.length, flagSpeed]);

    useEffect(() => {
        if (!graphPlaying) return undefined;
        if (graphIdx >= graphSteps.length - 1) {
            const t = setTimeout(() => setGraphPlaying(false), 0);
            return () => clearTimeout(t);
        }
        const timer = setTimeout(() => setGraphIdx(i => Math.min(i + 1, graphSteps.length - 1)), 850);
        return () => clearTimeout(timer);
    }, [graphPlaying, graphIdx, graphSteps.length]);

    const flagCurrent = flagSteps[Math.min(flagIdx, flagSteps.length - 1)] || flagSteps[0];
    const graphCurrent = graphSteps[Math.min(graphIdx, graphSteps.length - 1)] || graphSteps[0];
    const activePreset = GRAPH_PRESETS[presetKey];

    const handlePredictClick = (nodeId) => {
        const nextStep = flagSteps[flagIdx + 1];
        if (!nextStep) return;
        if (nextStep.current === nodeId) {
            setFlagIdx(i => i + 1);
            setPredictMsg(`Correct! Next node in ${flagMode.toUpperCase()} is ${nodeId}!`);
            onLog?.(`Predicted ${nodeId} correctly!`);
        } else {
            setPredictMsg(`Not ${nodeId} — check the ${flagMode} flag order!`);
        }
    };

    const gpsPathEdges = useMemo(() => {
        const set = new Set();
        for (let i = 0; i < gpsResult.path.length - 1; i++) {
            set.add(`${gpsResult.path[i]}-${gpsResult.path[i + 1]}`);
            set.add(`${gpsResult.path[i + 1]}-${gpsResult.path[i]}`);
        }
        return set;
    }, [gpsResult.path]);

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'Tree Traversal Flag-Game',
            subtitle: 'Pre, In, Post & Level-Order BFS',
            icon: Flag
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'BFS Wave vs. DFS Maze-Runner',
            subtitle: 'Queue FIFO vs Stack LIFO + visited[]',
            icon: Waves
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'Shortest-Hop GPS & Islands',
            subtitle: 'Unweighted Path & Outer Loop',
            icon: Compass
        }
    ];

    return (
        <div className="bg-[#F8FAFC] rounded-3xl p-4 sm:p-6 border border-[#E2E8F0] space-y-6 text-[#0F172A]">
            {/* Light Header */}
            <div className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#99F6E4] text-[#0F766E] text-xs font-bold">
                        <Sparkles size={13} />
                        Module 7.7 • Traversals (Tree &amp; Graph BFS / DFS)
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                        Explore Every Node Without Getting Lost in Cycles!
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed">
                        Compare{' '}
                        <JargonTip
                            term="Queue FIFO vs. Stack LIFO"
                            meaning="BFS uses a FIFO Queue to ripple layer-by-layer; DFS uses a LIFO Stack (or recursion) to dive deep down one branch."
                        />
                        , protect against loops with{' '}
                        <JargonTip
                            term="visited[] Cycle Guard"
                            meaning="Marks visited[v] = true immediately on push so cycles never cause infinite loops."
                        />
                        , and find{' '}
                        <JargonTip
                            term="Unweighted Shortest Path dist[]"
                            meaning="BFS guarantees minimum-hop distance because it visits all k-hop nodes before (k+1)-hop nodes."
                        />.
                    </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs space-y-1">
                    <div className="text-[#475569] font-bold">Traversal Complexity</div>
                    <div className="font-mono text-[#047857] font-bold">Graph BFS/DFS: O(V + E)</div>
                    <div className="font-mono text-[#1D4ED8] font-bold">Tree Traversals: O(N)</div>
                    <div className="font-mono text-[#134E4A] font-bold">Shortest Hops: BFS</div>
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
                            onClick={() => { setActiveSection(sec.id); setFlagPlaying(false); setGraphPlaying(false); }}
                            className={`text-left p-4 rounded-2xl border transition-all cursor-pointer bg-white ${
                                active
                                    ? 'border-[#134E4A] ring-2 ring-[#CCFBF1] shadow-sm'
                                    : 'border-[#E2E8F0] hover:border-[#99F6E4]'
                            }`}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                                    active ? 'bg-[#134E4A] text-white' : 'bg-[#ECFDF5] text-[#0F766E]'
                                }`}>
                                    {sec.badge}
                                </span>
                                <Icon size={17} className={active ? 'text-[#134E4A]' : 'text-[#475569]'} />
                            </div>
                            <div className="font-extrabold text-sm text-[#0F172A]">{sec.title}</div>
                            <div className="text-xs text-[#475569] mt-0.5">{sec.subtitle}</div>
                        </button>
                    );
                })}
            </div>

            {/* SECTION 1: TREE TRAVERSAL FLAG-GAME */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    1. The Tree Traversal Flag-Game (Click a Node to Predict Next!)
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Blue Left Dot = Preorder • Amber Bottom Dot = Inorder • Emerald Right Dot = Postorder
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                {[
                                    { id: 'preorder', label: 'Preorder' },
                                    { id: 'inorder', label: 'Inorder' },
                                    { id: 'postorder', label: 'Postorder' },
                                    { id: 'bfs', label: 'Level-Order BFS' }
                                ].map(m => (
                                    <button
                                        key={m.id}
                                        type="button"
                                        onClick={() => { setFlagPlaying(false); setFlagMode(m.id); setFlagIdx(0); setPredictMsg(''); }}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                            flagMode === m.id ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                                        }`}
                                    >
                                        {m.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => { setFlagPlaying(false); setFlagIdx(i => Math.max(0, i - 1)); }}
                                    disabled={flagIdx === 0}
                                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs"
                                >
                                    <SkipBack size={13} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setFlagPlaying(p => !p)}
                                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                                >
                                    {flagPlaying ? <Pause size={13} /> : <Play size={13} />}
                                    {flagPlaying ? 'Pause' : 'Auto-Play'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setFlagPlaying(false); setFlagIdx(i => Math.min(flagSteps.length - 1, i + 1)); }}
                                    disabled={flagIdx >= flagSteps.length - 1}
                                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs"
                                >
                                    <SkipForward size={13} />
                                </button>
                                <div className="flex items-center bg-white rounded-xl p-0.5 border border-[#E2E8F0]">
                                    {[1, 2, 4].map(spd => (
                                        <button
                                            key={spd}
                                            type="button"
                                            onClick={() => setFlagSpeed(spd)}
                                            className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                                                flagSpeed === spd ? 'bg-[#134E4A] text-white' : 'text-[#475569]'
                                            }`}
                                        >
                                            {spd}x
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => { setFlagPlaying(false); setFlagIdx(0); setPredictMsg(''); }}
                                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs"
                                >
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                            <span className="text-xs font-mono text-[#475569]">Step {flagIdx + 1}/{flagSteps.length}</span>
                        </div>

                        <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0]">
                            <svg viewBox="0 0 440 215" className="w-full max-w-[460px] mx-auto select-none">
                                {Object.values(FLAG_TREE).map(n => (
                                    <React.Fragment key={`fe-${n.id}`}>
                                        {n.left && <line x1={n.x} y1={n.y} x2={FLAG_TREE[n.left].x} y2={FLAG_TREE[n.left].y} stroke="#CBD5E1" strokeWidth={2} />}
                                        {n.right && <line x1={n.x} y1={n.y} x2={FLAG_TREE[n.right].x} y2={FLAG_TREE[n.right].y} stroke="#CBD5E1" strokeWidth={2} />}
                                    </React.Fragment>
                                ))}
                                {Object.values(FLAG_TREE).map(n => {
                                    const isCur = flagCurrent.current === n.id;
                                    const isVis = flagCurrent.visited.has(n.id);
                                    const fill = isCur ? '#EFF6FF' : isVis ? '#ECFDF5' : '#FFFFFF';
                                    const stroke = isCur ? '#1D4ED8' : isVis ? '#047857' : '#CBD5E1';
                                    const text = isCur ? '#1D4ED8' : isVis ? '#047857' : '#0F172A';
                                    return (
                                        <g key={`fn-${n.id}`} onClick={() => handlePredictClick(n.id)} className="cursor-pointer">
                                            <circle cx={n.x} cy={n.y} r={19} fill={fill} stroke={stroke} strokeWidth={2.5} />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="13" fontWeight="800" fill={text}>{n.id}</text>
                                            {/* 3 Tiny Flag Dots */}
                                            <circle cx={n.x - 22} cy={n.y} r={3.5} fill={flagMode === 'preorder' ? '#1D4ED8' : '#CBD5E1'} />
                                            <circle cx={n.x} cy={n.y + 22} r={3.5} fill={flagMode === 'inorder' ? '#B45309' : '#CBD5E1'} />
                                            <circle cx={n.x + 22} cy={n.y} r={3.5} fill={flagMode === 'postorder' ? '#047857' : '#CBD5E1'} />
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>

                        <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs font-bold text-[#047857]">
                            Output: [{flagCurrent.output.join(', ')}]
                        </div>
                        {predictMsg && (
                            <div className="p-2.5 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-xs font-bold">
                                {predictMsg}
                            </div>
                        )}
                        <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]">
                            {flagCurrent.bubble}
                        </div>

                        <ReferenceCodeCard
                            title="Tree Traversal Execution"
                            badge={flagMode.toUpperCase()}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={flagCurrent.tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => { setActiveSection(2); setFlagPlaying(false); }}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold"
                        >
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 2: BFS WATER-RIPPLE VS DFS MAZE-RUNNER */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    2. BFS Water-Ripple vs. DFS Maze-Runner Race (Click Node to Set Start)
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Watch how <code className="font-mono">visited[]</code> prevents infinite loops on cycles!
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                {Object.entries(GRAPH_PRESETS).map(([key, p]) => (
                                    <button
                                        key={key}
                                        type="button"
                                        onClick={() => { setGraphPlaying(false); setPresetKey(key); setGraphIdx(0); }}
                                        className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border ${
                                            presetKey === key ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                                        }`}
                                    >
                                        {p.label}
                                    </button>
                                ))}
                                <button
                                    type="button"
                                    onClick={() => { setGraphPlaying(false); setGraphMode('bfs'); setGraphIdx(0); }}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                        graphMode === 'bfs' ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]' : 'bg-white text-[#475569] border-[#E2E8F0]'
                                    }`}
                                >
                                    BFS (Queue FIFO)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setGraphPlaying(false); setGraphMode('dfs'); setGraphIdx(0); }}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                        graphMode === 'dfs' ? 'bg-[#B45309] text-white border-[#B45309]' : 'bg-white text-[#475569] border-[#E2E8F0]'
                                    }`}
                                >
                                    DFS (Stack LIFO)
                                </button>
                            </div>
                        </div>

                        {/* Playback */}
                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => { setGraphPlaying(false); setGraphIdx(i => Math.max(0, i - 1)); }}
                                    disabled={graphIdx === 0}
                                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs"
                                >
                                    <SkipBack size={13} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setGraphPlaying(p => !p)}
                                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                                >
                                    {graphPlaying ? <Pause size={13} /> : <Play size={13} />}
                                    {graphPlaying ? 'Pause' : 'Auto-Play'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setGraphPlaying(false); setGraphIdx(i => Math.min(graphSteps.length - 1, i + 1)); }}
                                    disabled={graphIdx >= graphSteps.length - 1}
                                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs"
                                >
                                    <SkipForward size={13} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setGraphPlaying(false); setGraphIdx(0); }}
                                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs"
                                >
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                            <span className="text-xs font-bold text-[#475569]">Start Node: {startNode}</span>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div className="lg:col-span-7 p-4 rounded-2xl bg-white border border-[#E2E8F0]">
                                <svg viewBox="0 0 380 250" className="w-full max-w-[400px] mx-auto select-none">
                                    {activePreset.edges.map(([u, v], idx) => {
                                        const nu = activePreset.nodes[u];
                                        const nv = activePreset.nodes[v];
                                        const isSkipped =
                                            graphCurrent.skippedEdge &&
                                            ((graphCurrent.skippedEdge[0] === u && graphCurrent.skippedEdge[1] === v) ||
                                                (graphCurrent.skippedEdge[0] === v && graphCurrent.skippedEdge[1] === u));
                                        return (
                                            <line
                                                key={`ge-${idx}`}
                                                x1={nu.x}
                                                y1={nu.y}
                                                x2={nv.x}
                                                y2={nv.y}
                                                stroke={isSkipped ? '#BE123C' : '#CBD5E1'}
                                                strokeWidth={isSkipped ? 3.5 : 2}
                                                strokeDasharray={isSkipped ? '4 4' : undefined}
                                            />
                                        );
                                    })}
                                    {activePreset.nodes.map(n => {
                                        const isCur = graphCurrent.current === n.id;
                                        const isComp = graphCurrent.completed.has(n.id);
                                        const isFront = graphCurrent.frontier.includes(n.id);
                                        const fill = isCur ? '#EFF6FF' : isComp ? '#ECFDF5' : isFront ? '#FEF3C7' : '#FFFFFF';
                                        const stroke = isCur ? '#1D4ED8' : isComp ? '#047857' : isFront ? '#B45309' : '#CBD5E1';
                                        const text = isCur ? '#1D4ED8' : isComp ? '#047857' : isFront ? '#B45309' : '#0F172A';
                                        return (
                                            <g key={`gn-${n.id}`} onClick={() => { setGraphPlaying(false); setStartNode(n.id); setGraphIdx(0); }} className="cursor-pointer">
                                                <circle cx={n.x} cy={n.y} r={18} fill={fill} stroke={stroke} strokeWidth={2.5} />
                                                <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill={text}>{n.id}</text>
                                            </g>
                                        );
                                    })}
                                </svg>
                            </div>

                            <div className="lg:col-span-5 p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                                <div className="text-xs font-extrabold text-[#0F172A]">
                                    {graphMode === 'bfs' ? 'FIFO Queue (Front -> Back)' : 'LIFO Stack (Top -> Bottom)'}
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {graphCurrent.frontier.length === 0 ? (
                                        <span className="text-xs text-[#475569] italic">Empty</span>
                                    ) : (
                                        graphCurrent.frontier.map((id, idx) => (
                                            <span key={`fr-${idx}-${id}`} className="px-2.5 py-1 rounded-lg bg-[#FEF3C7] border border-[#B45309] text-[#B45309] font-mono text-xs font-extrabold">
                                                {id}
                                            </span>
                                        ))
                                    )}
                                </div>
                                <div className="text-xs font-extrabold text-[#047857]">
                                    Visited Order: [{graphCurrent.order.join(' -> ')}]
                                </div>
                                {graphCurrent.skippedEdge && (
                                    <div className="p-2.5 rounded-xl bg-[#FFF1F2] border border-[#BE123C] text-[#BE123C] text-[11px] font-bold">
                                        Already in visited[]! Skipped {graphCurrent.skippedEdge[0]}-{graphCurrent.skippedEdge[1]} so we don&apos;t loop forever!
                                    </div>
                                )}
                            </div>
                        </div>

                        <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]">
                            {graphCurrent.bubble}
                        </div>

                        <ReferenceCodeCard
                            title="Graph BFS / DFS (Live Highlight)"
                            badge={graphMode.toUpperCase()}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={graphCurrent.tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => { setActiveSection(3); setGraphPlaying(false); }}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold"
                        >
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 3: SHORTEST-HOP GPS & DISCONNECTED ISLANDS */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    {/* Part A: Shortest-Hop GPS */}
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    Part A — Unweighted Shortest-Hop GPS (BFS dist[] &amp; parent[])
                                </h3>
                                <p className="text-xs text-[#475569]">Pick Start and Destination to trace the minimum-hop path in emerald!</p>
                            </div>
                            <div className="flex items-center gap-2 text-xs font-bold">
                                <label>
                                    Start:
                                    <select value={gpsStart} onChange={(e) => setGpsStart(Number(e.target.value))} className="ml-1 px-2 py-1 rounded-lg border border-[#CBD5E1] bg-white">
                                        {GPS_NODES.map(n => <option key={n.id} value={n.id}>{n.id}</option>)}
                                    </select>
                                </label>
                                <label>
                                    Goal:
                                    <select value={gpsGoal} onChange={(e) => setGpsGoal(Number(e.target.value))} className="ml-1 px-2 py-1 rounded-lg border border-[#CBD5E1] bg-white">
                                        {GPS_NODES.map(n => <option key={n.id} value={n.id}>{n.id}</option>)}
                                    </select>
                                </label>
                            </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <svg viewBox="0 0 445 230" className="w-full max-w-[460px] mx-auto select-none">
                                {GPS_EDGES.map(([u, v], idx) => {
                                    const nu = GPS_NODES[u];
                                    const nv = GPS_NODES[v];
                                    const onPath = gpsPathEdges.has(`${u}-${v}`);
                                    return <line key={`gp-e-${idx}`} x1={nu.x} y1={nu.y} x2={nv.x} y2={nv.y} stroke={onPath ? '#047857' : '#CBD5E1'} strokeWidth={onPath ? 4 : 2} />;
                                })}
                                {GPS_NODES.map(n => {
                                    const onPath = gpsResult.path.includes(n.id);
                                    return (
                                        <g key={`gp-n-${n.id}`}>
                                            <circle cx={n.x} cy={n.y} r={17} fill={onPath ? '#ECFDF5' : '#FFFFFF'} stroke={onPath ? '#047857' : '#CBD5E1'} strokeWidth={2.5} />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill={onPath ? '#047857' : '#0F172A'}>{n.id}</text>
                                            <text x={n.x} y={n.y + 29} textAnchor="middle" fontSize="9" fontFamily="monospace" fill="#475569">d={gpsResult.dist[n.id]}</text>
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>

                        <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] text-xs font-extrabold">
                            Shortest Path ({gpsResult.path.length - 1} hops): [{gpsResult.path.join(' -> ')}]
                        </div>
                    </div>

                    {/* Part B: Disconnected Islands Rescue */}
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    Part B — Disconnected Islands Rescue (Outer Loop 0 .. V - 1)
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Uses the{' '}
                                    <JargonTip
                                        term="Connected Components Outer Loop"
                                        meaning="Loops for (i = 0..V-1) and starts a new BFS/DFS whenever !visited[i], rescuing isolated islands."
                                    />.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setIslandsRescued(r => !r)}
                                className="px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                            >
                                {islandsRescued ? 'Reset to Single-Start (0 Only)' : 'Run Full Outer Loop (0 .. V-1)'}
                            </button>
                        </div>

                        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <svg viewBox="0 0 420 165" className="w-full max-w-[420px] mx-auto select-none">
                                {ISLAND_EDGES.map(([u, v], idx) => (
                                    <line key={`is-e-${idx}`} x1={ISLAND_NODES[u].x} y1={ISLAND_NODES[u].y} x2={ISLAND_NODES[v].x} y2={ISLAND_NODES[v].y} stroke="#CBD5E1" strokeWidth={2.5} />
                                ))}
                                {ISLAND_NODES.map(n => {
                                    const reached = n.comp === 1 || islandsRescued;
                                    return (
                                        <g key={`is-n-${n.id}`}>
                                            <circle
                                                cx={n.x}
                                                cy={n.y}
                                                r={18}
                                                fill={reached ? '#ECFDF5' : '#FFF1F2'}
                                                stroke={reached ? '#047857' : '#BE123C'}
                                                strokeWidth={2.5}
                                            />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill={reached ? '#047857' : '#BE123C'}>
                                                {n.id}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>

                        <div className={`p-3 rounded-xl border text-xs font-bold ${
                            islandsRescued ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]' : 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                        }`}>
                            {islandsRescued
                                ? 'All 3 Components Rescued! Component #1 {0,1,2}, Component #2 {3,4,5}, Component #3 {6}.'
                                : 'Single-start from 0 only reached Island 1! Islands 2 & 3 remain stranded until you run the outer loop!'}
                        </div>

                        <ReferenceCodeCard
                            title="Disconnected Components Outer Loop"
                            badge={islandsRescued ? '3 Components' : 'Island 1 Only'}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="outer-loop"
                        />
                    </div>
                </div>
            )}

            {/* Crisp Light Referencing Code Table */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-3">
                <h3 className="text-sm font-extrabold text-[#0F172A]">
                    Referencing Code &amp; Line-by-Line Lookup Table
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left border-collapse">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[#475569] border-b border-[#E2E8F0]">
                                <th className="p-2.5 font-extrabold">Code Line</th>
                                <th className="p-2.5 font-extrabold">What It Does Visually</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                            {CODE_LOOKUP_ROWS.map((row, idx) => (
                                <tr key={`lookup-${idx}`} className="bg-white hover:bg-[#F8FAFC]">
                                    <td className="p-2.5 font-mono text-[11px] text-[#134E4A] font-semibold">
                                        {row.code}
                                    </td>
                                    <td className="p-2.5 text-[#475569]">{row.meaning}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Light Mini-Quiz */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-4">
                <h3 className="text-sm font-extrabold text-[#0F172A]">
                    Check Your Understanding (Module 7.7 Traversals Mini-Quiz)
                </h3>
                <div className="space-y-4">
                    {QUIZ_QUESTIONS.map((q, qIdx) => {
                        const chosen = quizAnswers[qIdx];
                        const answered = chosen !== undefined;
                        return (
                            <div key={`quiz-${qIdx}`} className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2.5">
                                <div className="text-xs font-extrabold text-[#0F172A]">
                                    {qIdx + 1}. {q.question}
                                </div>
                                <div className="grid grid-cols-1 gap-1.5">
                                    {q.options.map((opt, oIdx) => {
                                        const isSelected = chosen === oIdx;
                                        const isCorrect = oIdx === q.correctIdx;
                                        let btnStyle = 'bg-white border-[#E2E8F0] text-[#0F172A] hover:border-[#134E4A]';
                                        if (answered) {
                                            if (isCorrect) btnStyle = 'bg-[#ECFDF5] border-[#047857] text-[#047857] font-bold';
                                            else if (isSelected) btnStyle = 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]';
                                        }
                                        return (
                                            <button
                                                key={`opt-${oIdx}`}
                                                type="button"
                                                onClick={() => setQuizAnswers(prev => ({ ...prev, [qIdx]: oIdx }))}
                                                className={`text-left px-3 py-2 rounded-lg border text-xs flex items-center justify-between transition-colors ${btnStyle}`}
                                            >
                                                <span>{opt}</span>
                                                {answered && isCorrect && <CheckCircle2 size={14} className="text-[#047857] shrink-0" />}
                                                {answered && isSelected && !isCorrect && <XCircle size={14} className="text-[#BE123C] shrink-0" />}
                                            </button>
                                        );
                                    })}
                                </div>
                                {answered && (
                                    <div className="text-[11px] text-[#475569] bg-white px-3 py-2 rounded-lg border border-[#E2E8F0]">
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
