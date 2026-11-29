import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    AlertTriangle,
    Check,
    CheckCircle2,
    ChevronRight,
    Compass,
    Copy,
    Grid,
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

// Section 1: 8-node graph for BFS vs DFS Split-Screen Race
const RACE_NODES = [
    { id: 0, x: 55, y: 100 },
    { id: 1, x: 135, y: 40 },
    { id: 2, x: 135, y: 160 },
    { id: 3, x: 225, y: 35 },
    { id: 4, x: 225, y: 100 },
    { id: 5, x: 225, y: 165 },
    { id: 6, x: 315, y: 65 },
    { id: 7, x: 315, y: 145 }
];
const RACE_EDGES = [
    [0, 1], [0, 2], [1, 3], [1, 4], [2, 4], [2, 5],
    [3, 6], [4, 6], [4, 7], [5, 7], [6, 7]
];

// Section 2: 7x10 Grid Presets
const GRID_ROWS = 7;
const GRID_COLS = 10;

const MAZE_PRESETS = {
    open: {
        label: 'Open Room',
        start: [3, 1],
        goal: [3, 8],
        walls: [[2, 4], [3, 4], [4, 4]]
    },
    uwall: {
        label: 'U-Shaped Wall Trap',
        start: [3, 1],
        goal: [3, 8],
        walls: [
            [1, 3], [1, 4], [1, 5], [1, 6],
            [2, 6], [3, 6], [4, 6], [5, 6],
            [5, 3], [5, 4], [5, 5]
        ]
    },
    spiral: {
        label: 'Spiral Labyrinth',
        start: [0, 0],
        goal: [3, 5],
        walls: [
            [0, 2], [1, 2], [2, 2], [3, 2], [4, 2],
            [4, 3], [4, 4], [4, 5], [4, 6], [4, 7],
            [1, 4], [1, 5], [1, 6], [1, 7], [2, 7], [3, 7]
        ]
    }
};

// Section 3A: 6x8 Island Map
const ISLAND_GRID = [
    [1, 1, 0, 0, 0, 1, 1, 0],
    [1, 0, 0, 1, 0, 0, 1, 0],
    [0, 0, 1, 1, 0, 0, 0, 0],
    [0, 0, 0, 0, 0, 1, 1, 1],
    [1, 1, 0, 0, 0, 1, 0, 1],
    [1, 1, 0, 0, 0, 0, 0, 0]
];

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const SEARCH_SNIPPETS = {
    cpp: [
        { tag: 'bfs-init', text: 'queue<int> q; q.push(src); visited[src] = true; dist[src] = 0;' },
        { tag: 'bfs-expand', text: 'for (int nb : adj[u]) if (!visited[nb]) { visited[nb] = true; dist[nb] = dist[u] + 1; parent[nb] = u; q.push(nb); }' },
        { tag: 'dfs', text: 'void dfs(int u) { visited[u] = true; for (int nb : adj[u]) if (!visited[nb]) dfs(nb); }' },
        { tag: 'cycle', text: 'if (visited[nb] && nb != parent) return true; // Undirected cycle!' },
        { tag: 'islands', text: "for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) if (grid[r][c] == '1') { islands++; dfsGrid(r, c); }" }
    ],
    python: [
        { tag: 'bfs-init', text: 'q = deque([src]); visited.add(src); dist[src] = 0' },
        { tag: 'bfs-expand', text: 'for nb in adj[u]:\n    if nb not in visited: visited.add(nb); dist[nb] = dist[u] + 1; parent[nb] = u; q.append(nb)' },
        { tag: 'dfs', text: 'def dfs(u): visited.add(u); [dfs(nb) for nb in adj[u] if nb not in visited]' },
        { tag: 'cycle', text: 'if nb in visited and nb != parent: return True  # Undirected cycle!' },
        { tag: 'islands', text: 'for r in range(R):\n    for c in range(C):\n        if grid[r][c] == 1: islands += 1; dfs_grid(r, c)' }
    ],
    js: [
        { tag: 'bfs-init', text: 'const q = [src]; visited.add(src); dist[src] = 0;' },
        { tag: 'bfs-expand', text: 'for (const nb of adj[u]) if (!visited.has(nb)) { visited.add(nb); dist[nb] = dist[u] + 1; parent[nb] = u; q.push(nb); }' },
        { tag: 'dfs', text: 'const dfs = (u) => { visited.add(u); for (const nb of adj[u]) if (!visited.has(nb)) dfs(nb); };' },
        { tag: 'cycle', text: 'if (visited.has(nb) && nb !== parent) return true; // Undirected cycle!' },
        { tag: 'islands', text: 'for (let r = 0; r < R; r++) for (let c = 0; c < C; c++) if (grid[r][c] === 1) { islands++; dfsGrid(r, c); }' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'queue<int> q; q.push(src); visited[src] = true; dist[src] = 0;',
        meaning: 'BFS Queue start & immediate visited mark on push.'
    },
    {
        code: 'for (int nb : adj[u]) if (!visited[nb]) { ... q.push(nb); }',
        meaning: 'BFS level expansion & shortest-path parent tracking.'
    },
    {
        code: 'void dfs(int u) { visited[u] = true; for (int nb : adj[u]) if (!visited[nb]) dfs(nb); }',
        meaning: 'Recursive DFS depth-first exploration.'
    },
    {
        code: 'if (visited[nb] && nb != parent) return true;',
        meaning: 'Undirected graph cycle check (ignoring the edge we just arrived from).'
    },
    {
        code: "for (int r = 0; r < R; r++) for (int c = 0; c < C; c++) if (grid[r][c] == '1') { islands++; dfsGrid(r, c); }",
        meaning: 'Flood-fill connected components on a 2D grid.'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'In a 2D unweighted grid maze, which algorithm GUARANTEES the fewest-steps shortest path from Start (S) to Treasure (T)?',
        options: [
            'Breadth-First Search (BFS) using a FIFO Queue',
            'Depth-First Search (DFS) using a LIFO Stack',
            'Both always return the exact same shortest path'
        ],
        correctIdx: 0,
        explanation: 'BFS explores all cells at distance 1, then 2, then 3..., so the first time it reaches T is guaranteed optimal!'
    },
    {
        question: 'In an undirected graph, why does DFS check `if (visited[nb] && nb != parent)` instead of just `if (visited[nb])`?',
        options: [
            'Because every undirected edge goes both ways, so your own parent is always in visited[] — that is NOT a cycle!',
            'Because parent is never visited',
            'To count disconnected islands'
        ],
        correctIdx: 0,
        explanation: 'Walking back along the exact edge you came from (to parent) is normal in undirected graphs; hitting any OTHER visited node proves a cycle!'
    },
    {
        question: 'What is the Time Complexity of both BFS and DFS on a graph with V vertices and E edges (using an Adjacency List)?',
        options: [
            'O(V²)',
            'O(V + E)',
            'O(V log E)'
        ],
        correctIdx: 1,
        explanation: 'Each vertex is visited at most once and each edge is inspected at most twice, giving O(V + E) linear time!'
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
    const lines = SEARCH_SNIPPETS[codeLang] || SEARCH_SNIPPETS.cpp;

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

function buildSplitRaceSteps(startNode) {
    const n = RACE_NODES.length;
    const adj = Array.from({ length: n }, () => []);
    RACE_EDGES.forEach(([u, v]) => {
        adj[u].push(v);
        adj[v].push(u);
    });
    adj.forEach(list => list.sort((a, b) => a - b));

    // BFS trace
    const bfsOrder = [];
    const bfsVis = Array(n).fill(0);
    const bfsDist = Array(n).fill(-1);
    const q = [startNode];
    bfsVis[startNode] = 1;
    bfsDist[startNode] = 0;
    const bfsSnapshots = [{ cur: null, q: [...q], vis: [...bfsVis], dist: [...bfsDist] }];

    while (q.length > 0) {
        const u = q.shift();
        bfsVis[u] = 2;
        bfsOrder.push(u);
        for (const nb of adj[u]) {
            if (bfsVis[nb] === 0) {
                bfsVis[nb] = 1;
                bfsDist[nb] = bfsDist[u] + 1;
                q.push(nb);
            }
        }
        bfsSnapshots.push({ cur: u, q: [...q], vis: [...bfsVis], dist: [...bfsDist] });
    }

    // DFS trace
    const dfsVis = Array(n).fill(0);
    const stack = [startNode];
    const dfsSnapshots = [{ cur: null, stack: [...stack], vis: [...dfsVis] }];
    while (stack.length > 0) {
        const u = stack.pop();
        if (dfsVis[u] === 2) continue;
        dfsVis[u] = 2;
        const rev = [...adj[u]].reverse();
        rev.forEach(nb => {
            if (dfsVis[nb] === 0) {
                dfsVis[nb] = 1;
                stack.push(nb);
            }
        });
        dfsSnapshots.push({ cur: u, stack: [...stack], vis: [...dfsVis] });
    }

    const total = Math.max(bfsSnapshots.length, dfsSnapshots.length);
    return Array.from({ length: total }, (_, idx) => ({
        bfs: bfsSnapshots[Math.min(idx, bfsSnapshots.length - 1)],
        dfs: dfsSnapshots[Math.min(idx, dfsSnapshots.length - 1)],
        tag: idx === 0 ? 'bfs-init' : 'bfs-expand'
    }));
}

function buildMazeTrace(wallsSet, start, goal, mode) {
    const key = (r, c) => `${r}-${c}`;
    const dirs = [[-1, 0], [0, 1], [1, 0], [0, -1]];
    const visited = new Set([key(start[0], start[1])]);
    const parent = {};
    const frontier = [start];
    const steps = [];
    let maxMem = 1;

    while (frontier.length > 0) {
        maxMem = Math.max(maxMem, frontier.length);
        const cur = mode === 'bfs' ? frontier.shift() : frontier.pop();
        const [r, c] = cur;
        steps.push({
            cur,
            visited: new Set(visited),
            path: [],
            maxMem,
            tag: mode === 'bfs' ? 'bfs-expand' : 'dfs'
        });

        if (r === goal[0] && c === goal[1]) {
            const path = [];
            let pKey = key(r, c);
            while (pKey) {
                const [pr, pc] = pKey.split('-').map(Number);
                path.unshift([pr, pc]);
                pKey = parent[pKey];
            }
            steps.push({
                cur,
                visited: new Set(visited),
                path,
                maxMem,
                tag: 'bfs-expand'
            });
            return steps;
        }

        const neighbors = mode === 'bfs' ? dirs : [...dirs].reverse();
        for (const [dr, dc] of neighbors) {
            const nr = r + dr;
            const nc = c + dc;
            const nk = key(nr, nc);
            if (nr >= 0 && nr < GRID_ROWS && nc >= 0 && nc < GRID_COLS && !wallsSet.has(nk) && !visited.has(nk)) {
                visited.add(nk);
                parent[nk] = key(r, c);
                frontier.push([nr, nc]);
            }
        }
    }
    return steps;
}

export default function BfsDfsSearchesVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1: Split-Screen Race
    const [raceStart, setRaceStart] = useState(0);
    const raceSteps = useMemo(() => buildSplitRaceSteps(raceStart), [raceStart]);
    const [raceIdx, setRaceIdx] = useState(0);
    const [racePlaying, setRacePlaying] = useState(false);
    const [raceSpeed, setRaceSpeed] = useState(1);

    // Section 2: 2D Grid Maze
    const [walls, setWalls] = useState(() => new Set(MAZE_PRESETS.uwall.walls.map(([r, c]) => `${r}-${c}`)));
    const [mazeStart, setMazeStart] = useState(MAZE_PRESETS.uwall.start);
    const [mazeGoal, setMazeGoal] = useState(MAZE_PRESETS.uwall.goal);
    const [mazeTool, setMazeTool] = useState('wall'); // 'wall' | 'start' | 'goal'
    const [mazeMode, setMazeMode] = useState('bfs');
    const mazeSteps = useMemo(
        () => buildMazeTrace(walls, mazeStart, mazeGoal, mazeMode),
        [walls, mazeStart, mazeGoal, mazeMode]
    );
    const [mazeIdx, setMazeIdx] = useState(0);
    const [mazePlaying, setMazePlaying] = useState(false);

    // Section 3: Island Counter & Cycle Detective
    const [islandsScanned, setIslandsScanned] = useState(false);
    const [cycleHasLoop, setCycleHasLoop] = useState(true);
    const [cycleChecked, setCycleChecked] = useState(false);

    // Quiz
    const [quizAnswers, setQuizAnswers] = useState({});

    useEffect(() => {
        if (!racePlaying) return undefined;
        if (raceIdx >= raceSteps.length - 1) {
            const t = setTimeout(() => setRacePlaying(false), 0);
            return () => clearTimeout(t);
        }
        const delay = raceSpeed === 4 ? 250 : raceSpeed === 2 ? 500 : 850;
        const timer = setTimeout(() => setRaceIdx(i => Math.min(i + 1, raceSteps.length - 1)), delay);
        return () => clearTimeout(timer);
    }, [racePlaying, raceIdx, raceSteps.length, raceSpeed]);

    useEffect(() => {
        if (!mazePlaying) return undefined;
        if (mazeIdx >= mazeSteps.length - 1) {
            const t = setTimeout(() => setMazePlaying(false), 0);
            return () => clearTimeout(t);
        }
        const timer = setTimeout(() => setMazeIdx(i => Math.min(i + 1, mazeSteps.length - 1)), 90);
        return () => clearTimeout(timer);
    }, [mazePlaying, mazeIdx, mazeSteps.length]);

    const raceCurrent = raceSteps[Math.min(raceIdx, raceSteps.length - 1)] || raceSteps[0];
    const mazeCurrent = mazeSteps[Math.min(mazeIdx, Math.max(0, mazeSteps.length - 1))] || {
        cur: null,
        visited: new Set(),
        path: [],
        maxMem: 1,
        tag: 'bfs-init'
    };

    const handleGridCellClick = (r, c) => {
        setMazePlaying(false);
        setMazeIdx(0);
        const k = `${r}-${c}`;
        if (mazeTool === 'start') {
            if (!walls.has(k)) setMazeStart([r, c]);
        } else if (mazeTool === 'goal') {
            if (!walls.has(k)) setMazeGoal([r, c]);
        } else {
            if ((r === mazeStart[0] && c === mazeStart[1]) || (r === mazeGoal[0] && c === mazeGoal[1])) return;
            setWalls(prev => {
                const next = new Set(prev);
                if (next.has(k)) next.delete(k);
                else next.add(k);
                return next;
            });
        }
    };

    const islandColors = useMemo(() => {
        const map = {};
        let count = 0;
        const vis = new Set();
        const dirs = [[-1, 0], [1, 0], [0, -1], [0, 1]];
        for (let r = 0; r < ISLAND_GRID.length; r++) {
            for (let c = 0; c < ISLAND_GRID[0].length; c++) {
                const k = `${r}-${c}`;
                if (ISLAND_GRID[r][c] === 1 && !vis.has(k)) {
                    count += 1;
                    const q = [[r, c]];
                    vis.add(k);
                    while (q.length > 0) {
                        const [cr, cc] = q.shift();
                        map[`${cr}-${cc}`] = count;
                        for (const [dr, dc] of dirs) {
                            const nr = cr + dr;
                            const nc = cc + dc;
                            const nk = `${nr}-${nc}`;
                            if (nr >= 0 && nr < ISLAND_GRID.length && nc >= 0 && nc < ISLAND_GRID[0].length && ISLAND_GRID[nr][nc] === 1 && !vis.has(nk)) {
                                vis.add(nk);
                                q.push([nr, nc]);
                            }
                        }
                    }
                }
            }
        }
        return { map, total: count };
    }, []);

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'BFS Ripple vs. DFS Maze-Runner',
            subtitle: 'Queue (FIFO) vs. Stack (LIFO) Race',
            icon: Waves
        },
        {
            id: 2,
            badge: '2 of 3',
            title: '2D Grid Maze & Treasure Game',
            subtitle: 'Draw Walls & Compare Path Lengths',
            icon: Grid
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'Island Counter & Cycle Detective',
            subtitle: 'Flood Fill & nb != parent Rule',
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
                        Module 7.13 • BFS and DFS Searches
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                        Water Ripple (BFS) vs. Maze Explorer (DFS) — Head-to-Head!
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed">
                        <JargonTip
                            term="Breadth-First Search (BFS)"
                            meaning="Explores level-by-level using a FIFO Queue, guaranteeing the Shortest Unweighted Path."
                        />{' '}
                        vs.{' '}
                        <JargonTip
                            term="Depth-First Search (DFS)"
                            meaning="Dives deep down one branch using Recursion / LIFO Stack before backtracking."
                        />{' '}
                        both run in{' '}
                        <JargonTip
                            term="O(V + E) Time Complexity"
                            meaning="Every vertex is visited once and every edge checked at most twice."
                        />.
                    </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs space-y-1">
                    <div className="text-[#475569] font-bold">Search Snapshot</div>
                    <div className="font-mono text-[#047857] font-bold">Time: O(V + E)</div>
                    <div className="font-mono text-[#1D4ED8] font-bold">BFS: Shortest Hops</div>
                    <div className="font-mono text-[#B45309] font-bold">DFS: Cycles &amp; Islands</div>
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
                            onClick={() => { setActiveSection(sec.id); setRacePlaying(false); setMazePlaying(false); }}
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

            {/* SECTION 1: SPLIT-SCREEN BFS VS DFS RACE */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    1. Side-by-Side Race: Water Ripple (BFS) vs. Maze Explorer (DFS)
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Click any node to change Start Node (currently {raceStart})!
                                </p>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button type="button" onClick={() => { setRacePlaying(false); setRaceIdx(i => Math.max(0, i - 1)); }} disabled={raceIdx === 0} className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipBack size={13} />
                                </button>
                                <button type="button" onClick={() => setRacePlaying(p => !p)} className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                    {racePlaying ? <Pause size={13} /> : <Play size={13} />}
                                    {racePlaying ? 'Pause' : 'Auto-Play'}
                                </button>
                                <button type="button" onClick={() => { setRacePlaying(false); setRaceIdx(i => Math.min(raceSteps.length - 1, i + 1)); }} disabled={raceIdx >= raceSteps.length - 1} className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipForward size={13} />
                                </button>
                                <div className="flex items-center bg-[#F8FAFC] rounded-xl p-0.5 border border-[#E2E8F0]">
                                    {[1, 2, 4].map(spd => (
                                        <button key={spd} type="button" onClick={() => setRaceSpeed(spd)} className={`px-2 py-1 rounded-lg text-[10px] font-bold ${raceSpeed === spd ? 'bg-[#134E4A] text-white' : 'text-[#475569]'}`}>
                                            {spd}x
                                        </button>
                                    ))}
                                </div>
                                <button type="button" onClick={() => { setRacePlaying(false); setRaceIdx(0); }} className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs">
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            {/* Left: BFS */}
                            <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                                <div className="text-xs font-extrabold text-[#1D4ED8]">BFS (std::queue FIFO Wave)</div>
                                <svg viewBox="0 0 365 200" className="w-full max-w-[365px] mx-auto select-none">
                                    {RACE_EDGES.map(([u, v], i) => (
                                        <line key={`be-${i}`} x1={RACE_NODES[u].x} y1={RACE_NODES[u].y} x2={RACE_NODES[v].x} y2={RACE_NODES[v].y} stroke="#CBD5E1" strokeWidth={2} />
                                    ))}
                                    {RACE_NODES.map(n => {
                                        const st = raceCurrent.bfs.vis[n.id];
                                        const isCur = raceCurrent.bfs.cur === n.id;
                                        const fill = isCur ? '#EFF6FF' : st === 2 ? '#ECFDF5' : st === 1 ? '#FEF3C7' : '#FFFFFF';
                                        const stroke = isCur ? '#1D4ED8' : st === 2 ? '#047857' : st === 1 ? '#B45309' : '#CBD5E1';
                                        return (
                                            <g key={`bn-${n.id}`} onClick={() => { setRacePlaying(false); setRaceStart(n.id); setRaceIdx(0); }} className="cursor-pointer">
                                                <circle cx={n.x} cy={n.y} r={16} fill={fill} stroke={stroke} strokeWidth={2.5} />
                                                <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F172A">{n.id}</text>
                                                <text x={n.x} y={n.y + 27} textAnchor="middle" fontSize="9" fontFamily="monospace" fill="#475569">
                                                    d={raceCurrent.bfs.dist[n.id] === -1 ? '∞' : raceCurrent.bfs.dist[n.id]}
                                                </text>
                                            </g>
                                        );
                                    })}
                                </svg>
                                <div className="text-[11px] font-mono font-bold text-[#B45309]">
                                    Queue: [{raceCurrent.bfs.q.join(', ')}]
                                </div>
                            </div>

                            {/* Right: DFS */}
                            <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                                <div className="text-xs font-extrabold text-[#B45309]">DFS (std::stack LIFO Runner)</div>
                                <svg viewBox="0 0 365 200" className="w-full max-w-[365px] mx-auto select-none">
                                    {RACE_EDGES.map(([u, v], i) => (
                                        <line key={`de-${i}`} x1={RACE_NODES[u].x} y1={RACE_NODES[u].y} x2={RACE_NODES[v].x} y2={RACE_NODES[v].y} stroke="#CBD5E1" strokeWidth={2} />
                                    ))}
                                    {RACE_NODES.map(n => {
                                        const st = raceCurrent.dfs.vis[n.id];
                                        const isCur = raceCurrent.dfs.cur === n.id;
                                        const fill = isCur ? '#EFF6FF' : st === 2 ? '#ECFDF5' : st === 1 ? '#FEF3C7' : '#FFFFFF';
                                        const stroke = isCur ? '#1D4ED8' : st === 2 ? '#047857' : st === 1 ? '#B45309' : '#CBD5E1';
                                        return (
                                            <g key={`dn-${n.id}`} onClick={() => { setRacePlaying(false); setRaceStart(n.id); setRaceIdx(0); }} className="cursor-pointer">
                                                <circle cx={n.x} cy={n.y} r={16} fill={fill} stroke={stroke} strokeWidth={2.5} />
                                                <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F172A">{n.id}</text>
                                            </g>
                                        );
                                    })}
                                </svg>
                                <div className="text-[11px] font-mono font-bold text-[#B45309]">
                                    Stack: [{raceCurrent.dfs.stack.join(', ')}]
                                </div>
                            </div>
                        </div>

                        {/* Live visited[] Strip */}
                        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                            <span className="font-sans font-bold text-[#475569]">BFS visited[]:</span>
                            {raceCurrent.bfs.vis.map((v, i) => (
                                <span key={`vs-${i}`} className={`px-2 py-0.5 rounded border font-bold ${v === 2 ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]' : v === 1 ? 'bg-[#FEF3C7] border-[#B45309] text-[#B45309]' : 'bg-white border-[#CBD5E1]'}`}>
                                    {i}:{v}
                                </span>
                            ))}
                        </div>

                        <ReferenceCodeCard
                            title="BFS Queue vs. DFS Stack"
                            badge={`Step ${raceIdx + 1}/${raceSteps.length}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={raceCurrent.tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => { setActiveSection(2); setRacePlaying(false); }} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 2: 2D GRID MAZE & TREASURE ESCAPE GAME */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    2. Interactive 7×10 Grid Maze &amp; Treasure Escape Game
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Draw walls, move S/T, and compare{' '}
                                    <JargonTip
                                        term="Shortest Unweighted Path"
                                        meaning="BFS guarantees the fewest steps from S to T; DFS finds ANY winding path."
                                    />.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                {Object.entries(MAZE_PRESETS).map(([key, p]) => (
                                    <button
                                        key={key}
                                        type="button"
                                        onClick={() => {
                                            setMazePlaying(false);
                                            setWalls(new Set(p.walls.map(([r, c]) => `${r}-${c}`)));
                                            setMazeStart(p.start);
                                            setMazeGoal(p.goal);
                                            setMazeIdx(0);
                                        }}
                                        className="px-2.5 py-1 rounded-xl bg-[#F8FAFC] hover:bg-[#ECFDF5] border border-[#E2E8F0] text-[11px] font-bold"
                                    >
                                        {p.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <div className="flex flex-wrap items-center gap-1.5">
                                {[
                                    { id: 'wall', label: 'Toggle Wall' },
                                    { id: 'start', label: 'Move S' },
                                    { id: 'goal', label: 'Move T' }
                                ].map(t => (
                                    <button key={t.id} type="button" onClick={() => setMazeTool(t.id)} className={`px-2.5 py-1 rounded-lg text-xs font-bold border ${mazeTool === t.id ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-white text-[#475569] border-[#E2E8F0]'}`}>
                                        {t.label}
                                    </button>
                                ))}
                                <button type="button" onClick={() => { setMazePlaying(false); setMazeMode('bfs'); setMazeIdx(0); }} className={`px-3 py-1 rounded-lg text-xs font-bold border ${mazeMode === 'bfs' ? 'bg-[#1D4ED8] text-white border-[#1D4ED8]' : 'bg-white text-[#475569] border-[#E2E8F0]'}`}>
                                    BFS (Shortest)
                                </button>
                                <button type="button" onClick={() => { setMazePlaying(false); setMazeMode('dfs'); setMazeIdx(0); }} className={`px-3 py-1 rounded-lg text-xs font-bold border ${mazeMode === 'dfs' ? 'bg-[#B45309] text-white border-[#B45309]' : 'bg-white text-[#475569] border-[#E2E8F0]'}`}>
                                    DFS (Any Path)
                                </button>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button type="button" onClick={() => setMazePlaying(p => !p)} className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                    {mazePlaying ? <Pause size={13} /> : <Play size={13} />}
                                    {mazePlaying ? 'Pause' : 'Play'}
                                </button>
                                <button type="button" onClick={() => { setMazePlaying(false); setMazeIdx(0); }} className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs">
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                        </div>

                        {/* 7x10 Grid */}
                        <div className="grid grid-cols-10 gap-1 max-w-[460px] mx-auto">
                            {Array.from({ length: GRID_ROWS }).map((_, r) =>
                                Array.from({ length: GRID_COLS }).map((__, c) => {
                                    const k = `${r}-${c}`;
                                    const isS = r === mazeStart[0] && c === mazeStart[1];
                                    const isT = r === mazeGoal[0] && c === mazeGoal[1];
                                    const isWall = walls.has(k);
                                    const onPath = mazeCurrent.path.some(([pr, pc]) => pr === r && pc === c);
                                    const isCur = mazeCurrent.cur && mazeCurrent.cur[0] === r && mazeCurrent.cur[1] === c;
                                    const isVis = mazeCurrent.visited.has(k);

                                    let cls = 'bg-white border-[#CBD5E1] text-[#0F172A]';
                                    if (isWall) cls = 'bg-[#E2E8F0] border-[#CBD5E1] text-[#475569]';
                                    else if (isS) cls = 'bg-[#134E4A] border-[#134E4A] text-white font-extrabold';
                                    else if (isT) cls = 'bg-[#FEF3C7] border-[#B45309] text-[#B45309] font-extrabold';
                                    else if (onPath) cls = 'bg-[#ECFDF5] border-[#047857] text-[#047857] font-extrabold';
                                    else if (isCur) cls = 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]';
                                    else if (isVis) cls = 'bg-[#FEF3C7]/60 border-[#FCD34D]';

                                    return (
                                        <button
                                            key={k}
                                            type="button"
                                            onClick={() => handleGridCellClick(r, c)}
                                            className={`aspect-square rounded-lg border text-[11px] flex items-center justify-center cursor-pointer ${cls}`}
                                        >
                                            {isS ? 'S' : isT ? 'T' : isWall ? '■' : ''}
                                        </button>
                                    );
                                })
                            )}
                        </div>

                        {/* Stats */}
                        <div className="grid grid-cols-3 gap-2.5 text-xs">
                            <div className="p-2.5 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] font-bold">
                                Cells Explored: {mazeCurrent.visited.size}
                            </div>
                            <div className="p-2.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] font-bold">
                                Final Path Length: {mazeCurrent.path.length > 0 ? mazeCurrent.path.length - 1 : '—'}
                            </div>
                            <div className="p-2.5 rounded-xl bg-[#FEF3C7] border border-[#FCD34D] text-[#B45309] font-bold">
                                Max Frontier: {mazeCurrent.maxMem}
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="2D Grid Search"
                            badge={mazeMode.toUpperCase()}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={mazeCurrent.tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => { setActiveSection(3); setMazePlaying(false); }} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 3: ISLAND COUNTER & CYCLE DETECTIVE */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    {/* Part A: Island Counter */}
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    Part A — &quot;Count the Islands&quot; (6×8 2D Grid Flood Fill)
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Uses{' '}
                                    <JargonTip
                                        term="Flood Fill / Connected Components"
                                        meaning="Each unvisited '1' increments islands++ and floods its entire landmass via DFS/BFS."
                                    />.
                                </p>
                            </div>
                            <button type="button" onClick={() => { setIslandsScanned(s => !s); onLog?.('Ran Island Flood Fill Scanner'); }} className="px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                {islandsScanned ? 'Reset Map' : 'Run Island Scanner'}
                            </button>
                        </div>

                        <div className="grid grid-cols-8 gap-1.5 max-w-[380px] mx-auto">
                            {ISLAND_GRID.map((row, r) =>
                                row.map((cell, c) => {
                                    const id = islandColors.map[`${r}-${c}`];
                                    return (
                                        <div
                                            key={`isl-${r}-${c}`}
                                            className={`aspect-square rounded-lg border flex items-center justify-center font-mono text-xs font-extrabold ${
                                                cell === 0
                                                    ? 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8]'
                                                    : islandsScanned
                                                        ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                                        : 'bg-[#FEF3C7] border-[#B45309] text-[#B45309]'
                                            }`}
                                        >
                                            {cell === 0 ? '0' : islandsScanned ? `#${id}` : '1'}
                                        </div>
                                    );
                                })
                            )}
                        </div>

                        <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] text-xs font-extrabold">
                            {islandsScanned ? `Islands Found: ${islandColors.total} distinct landmasses!` : 'Click "Run Island Scanner" to flood-fill all connected 1s.'}
                        </div>
                    </div>

                    {/* Part B: Undirected Cycle Detective */}
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    Part B — Undirected Cycle Detective (<code className="font-mono">nb != parent</code> Rule)
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    <JargonTip
                                        term="Back-Edge Cycle Rule nb != parent"
                                        meaning="Seeing a visited neighbor that is NOT the parent you just came from proves a cycle!"
                                    />
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button type="button" onClick={() => { setCycleHasLoop(l => !l); setCycleChecked(false); }} className="px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold">
                                    {cycleHasLoop ? 'Graph: With Loop (0-1-2-0)' : 'Graph: Tree (No Loop)'}
                                </button>
                                <button type="button" onClick={() => setCycleChecked(true)} className="px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                    Check for Cycle
                                </button>
                            </div>
                        </div>

                        {cycleChecked && (
                            <div className={`p-3 rounded-xl border text-xs font-extrabold ${cycleHasLoop ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]' : 'bg-[#ECFDF5] border-[#047857] text-[#047857]'}`}>
                                {cycleHasLoop
                                    ? 'CYCLE FOUND! At node 2 (parent=1), neighbor 0 is ALREADY visited and 0 != 1!'
                                    : 'No Cycle! Every visited neighbor encountered was just the direct parent.'}
                            </div>
                        )}

                        <ReferenceCodeCard
                            title="Flood Fill & Cycle Check"
                            badge={islandsScanned ? `${islandColors.total} Islands` : 'Ready'}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={cycleChecked && cycleHasLoop ? 'cycle' : 'islands'}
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
                    Check Your Understanding (Module 7.13 BFS &amp; DFS Mini-Quiz)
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
