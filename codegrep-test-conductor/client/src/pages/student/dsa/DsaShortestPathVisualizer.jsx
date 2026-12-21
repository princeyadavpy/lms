import React, { useEffect, useState } from 'react';
import {
    Check,
    Copy,
    Grid,
    Navigation,
    Pause,
    Play,
    RotateCcw,
    Route,
    Terminal,
} from 'lucide-react';

const DIJKSTRA_PRESETS = [
    {
        id: 'd1',
        label: 'Road Map (5 Nodes)',
        nodes: [
            { id: 'A', x: 60, y: 78 },
            { id: 'B', x: 155, y: 32 },
            { id: 'C', x: 155, y: 124 },
            { id: 'D', x: 255, y: 32 },
            { id: 'E', x: 295, y: 124 },
        ],
        edges: [
            ['A', 'B', 4],
            ['A', 'C', 2],
            ['C', 'B', 1],
            ['B', 'D', 5],
            ['C', 'D', 8],
            ['C', 'E', 10],
            ['D', 'E', 2],
        ],
    },
    {
        id: 'd2',
        label: 'Dense Map (6 Nodes)',
        nodes: [
            { id: 'A', x: 50, y: 78 },
            { id: 'B', x: 135, y: 30 },
            { id: 'C', x: 135, y: 126 },
            { id: 'D', x: 225, y: 30 },
            { id: 'E', x: 225, y: 126 },
            { id: 'F', x: 310, y: 78 },
        ],
        edges: [
            ['A', 'B', 2],
            ['A', 'C', 5],
            ['B', 'C', 1],
            ['B', 'D', 7],
            ['C', 'E', 3],
            ['D', 'F', 1],
            ['E', 'D', 2],
            ['E', 'F', 5],
        ],
    },
];

const BF_NODES = [
    { id: 'A', x: 60, y: 78 },
    { id: 'B', x: 175, y: 34 },
    { id: 'C', x: 175, y: 122 },
    { id: 'D', x: 295, y: 78 },
];

const BF_PRESETS = [
    {
        id: 'valid',
        label: 'Negative Edge (Valid)',
        edges: [
            ['A', 'B', 4],
            ['A', 'C', 5],
            ['B', 'C', -3],
            ['C', 'D', 3],
            ['B', 'D', 6],
        ],
    },
    {
        id: 'cycle',
        label: 'Negative Cycle Trap!',
        edges: [
            ['A', 'B', 4],
            ['B', 'C', -6],
            ['C', 'B', 1],
            ['C', 'D', 2],
        ],
    },
];

const FW_INIT = [
    [0, 3, Infinity, 7],
    [8, 0, 2, Infinity],
    [5, Infinity, 0, 1],
    [2, Infinity, Infinity, 0],
];

const QUICK_REF_ROWS = [
    { algo: 'Dijkstra', detail: 'Positive weights only; Min-Heap pops closest node | O((V+E) log V)' },
    { algo: 'Bellman-Ford', detail: 'V-1 relax rounds + 1 extra round to catch negative cycles | O(VE)' },
    { algo: 'Floyd-Warshall', detail: 'All-pairs N×N grid testing pit-stop k: i -> k -> j | O(V^3)' },
];

function fmtDist(d) {
    return d === Infinity ? '∞' : String(d);
}

function buildDijkstraTrace(nodes, edges, startId) {
    const dist = {};
    const adj = {};
    nodes.forEach((n) => {
        dist[n.id] = n.id === startId ? 0 : Infinity;
        adj[n.id] = [];
    });
    edges.forEach(([u, v, w]) => adj[u].push([v, w]));
    const visited = new Set();
    const pq = [[0, startId]];
    const steps = [{ dist: { ...dist }, visited: [], pq: [...pq], activeEdge: null, msg: `Start at ${startId}: dist[${startId}] = 0.` }];

    while (pq.length > 0) {
        pq.sort((a, b) => a[0] - b[0]);
        const [d, u] = pq.shift();
        if (visited.has(u)) continue;
        visited.add(u);
        steps.push({ dist: { ...dist }, visited: Array.from(visited), pq: [...pq], activeEdge: null, msg: `Locked ${u} (dist=${d}).` });
        adj[u].forEach(([v, w]) => {
            if (dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                pq.push([dist[v], v]);
                pq.sort((a, b) => a[0] - b[0]);
                steps.push({
                    dist: { ...dist },
                    visited: Array.from(visited),
                    pq: [...pq],
                    activeEdge: [u, v],
                    msg: `Relaxed ${u}→${v} (+${w}): updated dist[${v}] = ${dist[v]}!`,
                });
            }
        });
    }
    return steps;
}

function buildBellmanTrace(edges) {
    const dist = { A: 0, B: Infinity, C: Infinity, D: Infinity };
    const steps = [{ round: 0, dist: { ...dist }, activeEdge: null, negCycle: false, msg: 'Init: A=0, others=∞.' }];
    for (let r = 1; r <= 3; r += 1) {
        edges.forEach(([u, v, w]) => {
            if (dist[u] !== Infinity && dist[u] + w < dist[v]) {
                dist[v] = dist[u] + w;
                steps.push({
                    round: r,
                    dist: { ...dist },
                    activeEdge: [u, v],
                    negCycle: false,
                    msg: `Round ${r}/3: SHORTCUT ${u}→${v} (${w}) -> dist[${v}] = ${dist[v]}`,
                });
            }
        });
    }
    // Extra Round V=4
    let caught = false;
    edges.forEach(([u, v, w]) => {
        if (!caught && dist[u] !== Infinity && dist[u] + w < dist[v]) {
            caught = true;
            dist[v] = dist[u] + w;
            steps.push({
                round: 4,
                dist: { ...dist },
                activeEdge: [u, v],
                negCycle: true,
                msg: `Round 4 (Extra): ${u}→${v} still shrinks! NEGATIVE CYCLE DETECTED! ❌`,
            });
        }
    });
    if (!caught) {
        steps.push({ round: 4, dist: { ...dist }, activeEdge: null, negCycle: false, msg: 'Round 4: No changes -> Valid shortest paths ✅' });
    }
    return steps;
}

function buildFloydTrace() {
    const mat = FW_INIT.map((r) => [...r]);
    const steps = [{ k: 0, mat: mat.map((r) => [...r]), updated: null, msg: 'Pit-stop k=0: testing i → 0 → j shortcuts.' }];
    for (let k = 0; k < 4; k += 1) {
        let anyInK = false;
        for (let i = 0; i < 4; i += 1) {
            for (let j = 0; j < 4; j += 1) {
                if (mat[i][k] !== Infinity && mat[k][j] !== Infinity && mat[i][k] + mat[k][j] < mat[i][j]) {
                    const oldV = mat[i][j];
                    mat[i][j] = mat[i][k] + mat[k][j];
                    anyInK = true;
                    steps.push({
                        k,
                        mat: mat.map((r) => [...r]),
                        updated: [i, j],
                        msg: `k=${k}: ${mat[i][k]} + ${mat[k][j]} = ${mat[i][j]} < ${fmtDist(oldV)} -> Updated [${i}][${j}]!`,
                    });
                }
            }
        }
        if (!anyInK) {
            steps.push({ k, mat: mat.map((r) => [...r]), updated: null, msg: `k=${k}: No shorter detours through node ${k}.` });
        }
    }
    return steps;
}

export default function DsaShortestPathVisualizer() {
    const [activeTab, setActiveTab] = useState('dijkstra'); // 'dijkstra' | 'bellman' | 'floyd'
    const [copied, setCopied] = useState(false);

    // Tab 1: Dijkstra
    const [dPreset, setDPreset] = useState(DIJKSTRA_PRESETS[0]);
    const [dStart, setDStart] = useState('A');
    const [dStep, setDStep] = useState(0);
    const [isPlayingD, setIsPlayingD] = useState(false);

    // Tab 2: Bellman-Ford
    const [bfPreset, setBfPreset] = useState(BF_PRESETS[0]);
    const [bfStep, setBfStep] = useState(0);
    const [isPlayingBf, setIsPlayingBf] = useState(false);

    // Tab 3: Floyd-Warshall
    const [fwStep, setFwStep] = useState(0);
    const [isPlayingFw, setIsPlayingFw] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Shortest Path Lab ready! Compare Dijkstra, Bellman-Ford, and Floyd-Warshall.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const dTrace = buildDijkstraTrace(dPreset.nodes, dPreset.edges, dStart);
    const curD = dTrace[Math.min(dStep, dTrace.length - 1)];

    const bfTrace = buildBellmanTrace(bfPreset.edges);
    const curBf = bfTrace[Math.min(bfStep, bfTrace.length - 1)];

    const fwTrace = buildFloydTrace();
    const curFw = fwTrace[Math.min(fwStep, fwTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingD || activeTab !== 'dijkstra') return undefined;
        const t = setTimeout(() => {
            if (dStep >= dTrace.length - 1) {
                setIsPlayingD(false);
                return;
            }
            const next = dStep + 1;
            setDStep(next);
            appendTrace(dTrace[next].msg);
        }, 650);
        return () => clearTimeout(t);
    }, [isPlayingD, activeTab, dStep, dTrace]);

    useEffect(() => {
        if (!isPlayingBf || activeTab !== 'bellman') return undefined;
        const t = setTimeout(() => {
            if (bfStep >= bfTrace.length - 1) {
                setIsPlayingBf(false);
                return;
            }
            const next = bfStep + 1;
            setBfStep(next);
            appendTrace(bfTrace[next].msg);
        }, 650);
        return () => clearTimeout(t);
    }, [isPlayingBf, activeTab, bfStep, bfTrace]);

    useEffect(() => {
        if (!isPlayingFw || activeTab !== 'floyd') return undefined;
        const t = setTimeout(() => {
            if (fwStep >= fwTrace.length - 1) {
                setIsPlayingFw(false);
                return;
            }
            const next = fwStep + 1;
            setFwStep(next);
            appendTrace(fwTrace[next].msg);
        }, 650);
        return () => clearTimeout(t);
    }, [isPlayingFw, activeTab, fwStep, fwTrace]);

    const codeLines = (() => {
        if (activeTab === 'dijkstra') {
            return [
                'priority_queue<pair<int,int>, vector<pair<int,int>>, greater<>> pq;',
                'while (!pq.empty()) {',
                '    auto [d, u] = pq.top(); pq.pop();',
                '    for (auto [v, w] : adj[u])',
                '        if (d + w < dist[v]) { dist[v] = d + w; pq.push({dist[v], v}); }',
                '}',
            ];
        }
        if (activeTab === 'bellman') {
            return [
                'for (int r = 1; r <= V - 1; r++)',
                '    for (auto [u, v, w] : edges)',
                '        if (dist[u] + w < dist[v]) dist[v] = dist[u] + w;',
                '// Extra Round V: if any edge still shrinks -> Negative Cycle!',
            ];
        }
        return [
            'for (int k = 0; k < V; k++)',
            '    for (int i = 0; i < V; i++)',
            '        for (int j = 0; j < V; j++)',
            '            dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]);',
        ];
    })();

    const activeLine = activeTab === 'dijkstra' ? 5 : activeTab === 'bellman' ? (curBf.negCycle ? 4 : 3) : 4;
    const isErrorLine = activeTab === 'bellman' && curBf.negCycle;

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
                        MODULE 12.5
                    </span>
                    {[
                        { id: 'dijkstra', label: '1. Dijkstra (Greedy GPS)', icon: <Navigation className="w-3.5 h-3.5" /> },
                        { id: 'bellman', label: '2. Bellman-Ford (Handles Negatives)', icon: <Route className="w-3.5 h-3.5" /> },
                        { id: 'floyd', label: '3. Floyd-Warshall (All-Pairs Grid)', icon: <Grid className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingD(false);
                                setIsPlayingBf(false);
                                setIsPlayingFw(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ shortest_path.cpp</span>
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
                    {activeTab === 'dijkstra' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {DIJKSTRA_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setDPreset(p);
                                                setDStart('A');
                                                setDStep(0);
                                                setIsPlayingD(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                dPreset.id === p.id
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
                                        onClick={() => setDStep((s) => (s >= dTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({dStep + 1}/{dTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingD((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingD ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingD(false);
                                            setDStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <svg viewBox="0 0 360 156" className="w-full max-w-[360px] mx-auto select-none">
                                {dPreset.edges.map(([u, v, w]) => {
                                    const nu = dPreset.nodes.find((n) => n.id === u);
                                    const nv = dPreset.nodes.find((n) => n.id === v);
                                    const act = curD.activeEdge && curD.activeEdge[0] === u && curD.activeEdge[1] === v;
                                    return (
                                        <g key={`${u}-${v}`}>
                                            <line
                                                x1={nu.x}
                                                y1={nu.y}
                                                x2={nv.x}
                                                y2={nv.y}
                                                stroke={act ? '#2DD4BF' : 'currentColor'}
                                                strokeOpacity={act ? 1 : 0.3}
                                                strokeWidth={act ? '3' : '2'}
                                            />
                                            <text x={(nu.x + nv.x) / 2} y={(nu.y + nv.y) / 2 - 4} fontSize="9.5" fontFamily="monospace" fill="currentColor" opacity="0.8">
                                                {w}
                                            </text>
                                        </g>
                                    );
                                })}
                                {dPreset.nodes.map((n) => {
                                    const vis = curD.visited.includes(n.id);
                                    return (
                                        <g
                                            key={n.id}
                                            onClick={() => {
                                                setDStart(n.id);
                                                setDStep(0);
                                                setIsPlayingD(false);
                                            }}
                                            className="cursor-pointer"
                                        >
                                            <circle cx={n.x} cy={n.y} r="16" fill={vis ? '#047857' : '#0D181B'} stroke="#2DD4BF" strokeWidth="2" />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#F8FAFC" fontSize="10" fontFamily="monospace" fontWeight="bold">
                                                {n.id}:{fmtDist(curD.dist[n.id])}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                Min-Heap: [{curD.pq.map(([d, id]) => `${id}:${d}`).join(', ')}] | {curD.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'bellman' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex gap-1.5">
                                    {BF_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setBfPreset(p);
                                                setBfStep(0);
                                                setIsPlayingBf(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                bfPreset.id === p.id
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
                                        onClick={() => setBfStep((s) => (s >= bfTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({bfStep + 1}/{bfTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingBf((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingBf ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingBf(false);
                                            setBfStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <svg viewBox="0 0 360 154" className="w-full max-w-[360px] mx-auto">
                                {bfPreset.edges.map(([u, v, w]) => {
                                    const nu = BF_NODES.find((n) => n.id === u);
                                    const nv = BF_NODES.find((n) => n.id === v);
                                    const neg = w < 0;
                                    const act = curBf.activeEdge && curBf.activeEdge[0] === u && curBf.activeEdge[1] === v;
                                    return (
                                        <g key={`${u}-${v}-${w}`}>
                                            <line
                                                x1={nu.x}
                                                y1={nu.y}
                                                x2={nv.x}
                                                y2={nv.y}
                                                stroke={act ? '#F43F5E' : neg ? '#D97706' : 'currentColor'}
                                                strokeOpacity={act || neg ? 0.9 : 0.3}
                                                strokeWidth={act ? '3' : '2'}
                                            />
                                            <text x={(nu.x + nv.x) / 2} y={(nu.y + nv.y) / 2 - 4} fontSize="10" fontFamily="monospace" fontWeight="bold" fill={neg ? '#D97706' : 'currentColor'}>
                                                {w}
                                            </text>
                                        </g>
                                    );
                                })}
                                {BF_NODES.map((n) => (
                                    <g key={n.id}>
                                        <circle cx={n.x} cy={n.y} r="16" fill="#0D181B" stroke="#2DD4BF" strokeWidth="2" />
                                        <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#F8FAFC" fontSize="10" fontFamily="monospace" fontWeight="bold">
                                            {n.id}:{fmtDist(curBf.dist[n.id])}
                                        </text>
                                    </g>
                                ))}
                            </svg>

                            <div
                                className={`rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curBf.negCycle
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                Round {curBf.round}/3 | {curBf.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'floyd' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <span className="text-xs font-mono font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                    Active Pit-Stop k = {curFw.k}
                                </span>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setFwStep((s) => (s >= fwTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({fwStep + 1}/{fwTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingFw((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingFw ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingFw(false);
                                            setFwStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="overflow-x-auto mb-2">
                                <table className="w-full text-center text-xs font-mono border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    <thead>
                                        <tr className="bg-slate-50 dark:bg-[#0D181B]">
                                            <th className="p-1.5 border border-[#E2E8F0] dark:border-[#1E2E33]">i \ j</th>
                                            {[0, 1, 2, 3].map((c) => (
                                                <th key={c} className={`p-1.5 border border-[#E2E8F0] dark:border-[#1E2E33] ${c === curFw.k ? 'text-[#047857] dark:text-[#2DD4BF]' : ''}`}>
                                                    {c}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {curFw.mat.map((row, r) => (
                                            <tr key={r}>
                                                <td className={`p-1.5 font-bold border border-[#E2E8F0] dark:border-[#1E2E33] ${r === curFw.k ? 'text-[#047857] dark:text-[#2DD4BF]' : ''}`}>
                                                    {r}
                                                </td>
                                                {row.map((val, c) => {
                                                    const isUpd = curFw.updated && curFw.updated[0] === r && curFw.updated[1] === c;
                                                    return (
                                                        <td
                                                            key={c}
                                                            className={`p-1.5 border border-[#E2E8F0] dark:border-[#1E2E33] font-bold ${
                                                                isUpd
                                                                    ? 'bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                                    : r === curFw.k || c === curFw.k
                                                                    ? 'bg-teal-50/50 dark:bg-[#0D181B]'
                                                                    : ''
                                                            }`}
                                                        >
                                                            {fmtDist(val)}
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curFw.msg}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Algorithm</th>
                                    <th className="px-3 py-1.5 font-semibold">Rules &amp; Complexity</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.algo}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.algo}</td>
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
