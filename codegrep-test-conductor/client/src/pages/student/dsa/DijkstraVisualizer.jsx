import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    AlertTriangle,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Gauge,
    HelpCircle,
    Lock,
    MapPin,
    Navigation,
    Pause,
    Play,
    RotateCcw,
    SkipBack,
    SkipForward,
    Sparkles,
    Terminal,
    Trophy,
    XCircle
} from 'lucide-react';

// Section 1: Edge Relaxation Shortcut Game
const RELAX_NODES = [
    { id: 0, label: 'S', x: 55, y: 105 },
    { id: 1, label: 'A', x: 165, y: 40 },
    { id: 2, label: 'B', x: 165, y: 170 },
    { id: 3, label: 'C', x: 295, y: 40 },
    { id: 4, label: 'D', x: 295, y: 170 }
];
const RELAX_EDGES = [
    { id: '0-1', u: 0, v: 1, w: 4 },
    { id: '0-2', u: 0, v: 2, w: 2 },
    { id: '2-1', u: 2, v: 1, w: 1 },
    { id: '1-3', u: 1, v: 3, w: 5 },
    { id: '2-4', u: 2, v: 4, w: 8 },
    { id: '3-4', u: 3, v: 4, w: 2 }
];

// Section 2: 7-vertex City Maps
const DIJKSTRA_PRESETS = {
    highway: {
        label: 'City Highway Map',
        nodes: [
            { id: 0, label: 'Home (0)', short: '0', x: 50, y: 115 },
            { id: 1, label: 'Mall (1)', short: '1', x: 145, y: 42 },
            { id: 2, label: 'Park (2)', short: '2', x: 145, y: 188 },
            { id: 3, label: 'Uni (3)', short: '3', x: 245, y: 42 },
            { id: 4, label: 'Hub (4)', short: '4', x: 245, y: 188 },
            { id: 5, label: 'Port (5)', short: '5', x: 325, y: 115 },
            { id: 6, label: 'Air (6)', short: '6', x: 405, y: 115 }
        ],
        edges: [
            { u: 0, v: 1, w: 6 },
            { u: 0, v: 2, w: 2 },
            { u: 2, v: 1, w: 3 },
            { u: 1, v: 3, w: 5 },
            { u: 2, v: 4, w: 4 },
            { u: 3, v: 5, w: 2 },
            { u: 4, v: 5, w: 3 },
            { u: 4, v: 6, w: 9 },
            { u: 5, v: 6, w: 2 }
        ]
    },
    detour: {
        label: 'Shortcut Detour Trap',
        nodes: [
            { id: 0, label: '0', short: '0', x: 50, y: 115 },
            { id: 1, label: '1', short: '1', x: 145, y: 42 },
            { id: 2, label: '2', short: '2', x: 145, y: 188 },
            { id: 3, label: '3', short: '3', x: 245, y: 42 },
            { id: 4, label: '4', short: '4', x: 245, y: 188 },
            { id: 5, label: '5', short: '5', x: 330, y: 115 },
            { id: 6, label: '6', short: '6', x: 405, y: 115 }
        ],
        edges: [
            { u: 0, v: 1, w: 10 },
            { u: 0, v: 2, w: 2 },
            { u: 2, v: 1, w: 3 },
            { u: 1, v: 3, w: 2 },
            { u: 2, v: 4, w: 7 },
            { u: 3, v: 5, w: 1 },
            { u: 4, v: 5, w: 2 },
            { u: 5, v: 6, w: 3 }
        ]
    },
    diamond: {
        label: 'Dense Diamond Network',
        nodes: [
            { id: 0, label: '0', short: '0', x: 50, y: 115 },
            { id: 1, label: '1', short: '1', x: 145, y: 42 },
            { id: 2, label: '2', short: '2', x: 145, y: 188 },
            { id: 3, label: '3', short: '3', x: 245, y: 42 },
            { id: 4, label: '4', short: '4', x: 245, y: 188 },
            { id: 5, label: '5', short: '5', x: 325, y: 115 },
            { id: 6, label: '6', short: '6', x: 405, y: 115 }
        ],
        edges: [
            { u: 0, v: 1, w: 4 },
            { u: 0, v: 2, w: 1 },
            { u: 2, v: 1, w: 2 },
            { u: 1, v: 3, w: 3 },
            { u: 2, v: 4, w: 6 },
            { u: 1, v: 4, w: 2 },
            { u: 3, v: 5, w: 4 },
            { u: 4, v: 5, w: 1 },
            { u: 5, v: 6, w: 2 }
        ]
    }
};

// Section 3A: Beat Google Maps Game
const MAPS_NODES = [
    { id: 0, label: 'A', x: 50, y: 105 },
    { id: 1, label: 'B', x: 145, y: 40 },
    { id: 2, label: 'C', x: 145, y: 170 },
    { id: 3, label: 'D', x: 255, y: 40 },
    { id: 4, label: 'E', x: 255, y: 170 },
    { id: 5, label: 'F', x: 355, y: 105 }
];
const MAPS_EDGES = [
    { id: '0-1', u: 0, v: 1, w: 5 },
    { id: '0-2', u: 0, v: 2, w: 2 },
    { id: '2-1', u: 2, v: 1, w: 1 },
    { id: '1-3', u: 1, v: 3, w: 4 },
    { id: '2-4', u: 2, v: 4, w: 7 },
    { id: '3-4', u: 3, v: 4, w: 1 },
    { id: '3-5', u: 3, v: 5, w: 6 },
    { id: '4-5', u: 4, v: 5, w: 2 }
]; // Optimal A -> C(2) -> B(3) -> D(7) -> E(8) -> F(10)!

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python heapq' },
    { id: 'js', label: 'JavaScript' }
];

const DIJKSTRA_SNIPPETS = {
    cpp: [
        { tag: 'init', text: 'vector<int> dist(V, INF); dist[src] = 0;' },
        { tag: 'pq', text: 'priority_queue<pii, vector<pii>, greater<pii>> pq; pq.push({0, src});' },
        { tag: 'stale', text: 'if (d > dist[u]) continue; // Skip outdated stale entry' },
        { tag: 'relax', text: 'if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; parent[v] = u; pq.push({dist[v], v}); }' },
        { tag: 'path', text: 'while (curr != -1) { path.push_back(curr); curr = parent[curr]; }' }
    ],
    python: [
        { tag: 'init', text: "dist = [float('inf')] * V; dist[src] = 0" },
        { tag: 'pq', text: 'pq = [(0, src)]  # Min-Priority Queue' },
        { tag: 'stale', text: 'if d > dist[u]: continue  # Skip outdated stale entry' },
        { tag: 'relax', text: 'if dist[u] + w < dist[v]: dist[v] = dist[u] + w; parent[v] = u; heapq.heappush(pq, (dist[v], v))' },
        { tag: 'path', text: 'while curr != -1: path.append(curr); curr = parent[curr]' }
    ],
    js: [
        { tag: 'init', text: 'const dist = Array(V).fill(Infinity); dist[src] = 0;' },
        { tag: 'pq', text: 'const pq = [[0, src]]; // Sort/Min-Heap by distance' },
        { tag: 'stale', text: 'if (d > dist[u]) continue; // Skip outdated stale entry' },
        { tag: 'relax', text: 'if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; parent[v] = u; pq.push([dist[v], v]); }' },
        { tag: 'path', text: 'while (curr !== -1) { path.push(curr); curr = parent[curr]; }' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'vector<int> dist(V, INF); dist[src] = 0;',
        meaning: 'Initialize distance scoreboard (0 for Source, ∞ for everyone else).'
    },
    {
        code: 'priority_queue<pii, vector<pii>, greater<pii>> pq; pq.push({0, src});',
        meaning: 'Min-Priority Queue greedy frontier picking the smallest distance next.'
    },
    {
        code: 'if (d > dist[u]) continue;',
        meaning: 'Lazy deletion skipping outdated/stale queue entries.'
    },
    {
        code: 'if (dist[u] + w < dist[v]) { dist[v] = dist[u] + w; parent[v] = u; pq.push({dist[v], v}); }',
        meaning: 'Edge Relaxation & parent tracking when a faster shortcut is found.'
    },
    {
        code: 'while (curr != -1) { path.push_back(curr); curr = parent[curr]; }',
        meaning: 'Backtracking parent[] to reconstruct the shortest path.'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'What does "Edge Relaxation" on directed edge (u -> v, weight w) mean?',
        options: [
            'If dist[u] + w < dist[v], update dist[v] = dist[u] + w and parent[v] = u',
            'Delete edge (u -> v) from the graph',
            'Set dist[v] = w regardless of dist[u]'
        ],
        correctIdx: 0,
        explanation: 'Relaxing an edge checks whether going through u gives a strictly shorter path to v than the best known path so far.'
    },
    {
        question: 'Why does Dijkstra check `if (d > dist[u]) continue;` right after popping (d, u) from the Priority Queue?',
        options: [
            'To skip stale/outdated pairs pushed before a better shortcut to u was discovered',
            'Because negative weights exist',
            'To reverse the shortest path'
        ],
        correctIdx: 0,
        explanation: 'Instead of deleting old pairs inside the heap, Dijkstra pushes the improved distance and lazily skips stale entries when popped.'
    },
    {
        question: 'Why does Dijkstra FAIL when a graph contains negative edge weights?',
        options: [
            'Because Priority Queues crash on negative integers',
            'Because Dijkstra greedily locks a node\'s distance as final when popped, assuming future edges can only add >= 0 cost',
            'Because dist[src] becomes negative'
        ],
        correctIdx: 1,
        explanation: 'A later negative edge can lower an already-locked node\'s cost (e.g. A->B=4, B->C=-3 beats A->C=5). Use Bellman-Ford instead!'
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
    const lines = DIJKSTRA_SNIPPETS[codeLang] || DIJKSTRA_SNIPPETS.cpp;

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

function buildDijkstraTrace(preset, src) {
    const n = preset.nodes.length;
    const adj = Array.from({ length: n }, () => []);
    preset.edges.forEach(({ u, v, w }) => {
        adj[u].push({ to: v, w });
    });

    const dist = Array(n).fill(Infinity);
    const parent = Array(n).fill(-1);
    const locked = new Set();
    dist[src] = 0;

    let pq = [{ d: 0, u: src }];
    const steps = [
        {
            dist: [...dist],
            parent: [...parent],
            locked: new Set(),
            pq: [...pq],
            currentU: null,
            activeEdge: null,
            status: 'init',
            tag: 'init',
            bubble: `Initialize dist[${src}] = 0 and all others = ∞. Push (0, ${src}) into Min-PQ.`
        }
    ];

    while (pq.length > 0) {
        pq.sort((a, b) => a.d - b.d);
        const { d, u } = pq.shift();

        if (d > dist[u]) {
            steps.push({
                dist: [...dist],
                parent: [...parent],
                locked: new Set(locked),
                pq: [...pq],
                currentU: u,
                activeEdge: null,
                status: 'stale',
                tag: 'stale',
                bubble: `Stale Entry Skip! Popped (${d}, ${u}), but dist[${u}] is already ${dist[u]} < ${d}. Skip it!`
            });
            continue;
        }

        locked.add(u);
        steps.push({
            dist: [...dist],
            parent: [...parent],
            locked: new Set(locked),
            pq: [...pq],
            currentU: u,
            activeEdge: null,
            status: 'pop',
            tag: 'pq',
            bubble: `Popped (${d}, ${u}) from Min-PQ! Locked dist[${u}] = ${d} forever.`
        });

        for (const { to: v, w } of adj[u]) {
            if (dist[u] + w < dist[v]) {
                const old = dist[v];
                dist[v] = dist[u] + w;
                parent[v] = u;
                pq.push({ d: dist[v], u: v });
                pq.sort((a, b) => a.d - b.d);
                steps.push({
                    dist: [...dist],
                    parent: [...parent],
                    locked: new Set(locked),
                    pq: [...pq],
                    currentU: u,
                    activeEdge: [u, v],
                    status: 'relax',
                    tag: 'relax',
                    bubble: `Relaxed ${u} -> ${v} (w=${w}): ${d} + ${w} = ${dist[v]} < ${old === Infinity ? '∞' : old}! Updated dist[${v}] & pushed (${dist[v]}, ${v}).`
                });
            } else {
                steps.push({
                    dist: [...dist],
                    parent: [...parent],
                    locked: new Set(locked),
                    pq: [...pq],
                    currentU: u,
                    activeEdge: [u, v],
                    status: 'ignore',
                    tag: 'relax',
                    bubble: `No shortcut on ${u} -> ${v} (w=${w}): ${d} + ${w} >= ${dist[v]}. Keep ${dist[v]}.`
                });
            }
        }
    }

    return steps;
}

export default function DijkstraVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1: Edge Relaxation Shortcut Game
    const [relaxDist, setRelaxDist] = useState([0, Infinity, Infinity, Infinity, Infinity]);
    const [relaxParent, setRelaxParent] = useState([-1, -1, -1, -1, -1]);
    const [relaxEdgeIdx, setRelaxEdgeIdx] = useState(0);
    const [relaxStatus, setRelaxStatus] = useState('idle'); // 'idle' | 'ok' | 'no'
    const [relaxMsg, setRelaxMsg] = useState('Click any edge (or "Test Next Edge") to try relaxing dist[u] + w < dist[v]!');

    // Section 2: Full Dijkstra GPS Engine
    const [presetKey, setPresetKey] = useState('highway');
    const [srcNode, setSrcNode] = useState(0);
    const dSteps = useMemo(() => buildDijkstraTrace(DIJKSTRA_PRESETS[presetKey], srcNode), [presetKey, srcNode]);
    const [dIdx, setDIdx] = useState(0);
    const [dPlaying, setDPlaying] = useState(false);
    const [dSpeed, setDSpeed] = useState(1);
    const [destNode, setDestNode] = useState(6);

    // Section 3: Beat Google Maps + Negative Trap
    const [mapRoute, setMapRoute] = useState([0]);
    const [mapCost, setMapCost] = useState(0);
    const [negStep, setNegStep] = useState(0);

    // Quiz
    const [quizAnswers, setQuizAnswers] = useState({});

    useEffect(() => {
        if (!dPlaying) return undefined;
        if (dIdx >= dSteps.length - 1) {
            const t = setTimeout(() => setDPlaying(false), 0);
            return () => clearTimeout(t);
        }
        const delay = dSpeed === 4 ? 250 : dSpeed === 2 ? 500 : 850;
        const timer = setTimeout(() => setDIdx(i => Math.min(i + 1, dSteps.length - 1)), delay);
        return () => clearTimeout(timer);
    }, [dPlaying, dIdx, dSteps.length, dSpeed]);

    const handleTestEdge = (edge) => {
        if (relaxDist[edge.u] === Infinity) {
            setRelaxStatus('no');
            setRelaxMsg(`Cannot relax ${RELAX_NODES[edge.u].label} -> ${RELAX_NODES[edge.v].label} yet because dist[${RELAX_NODES[edge.u].label}] is still ∞!`);
            return;
        }
        const candidate = relaxDist[edge.u] + edge.w;
        const old = relaxDist[edge.v];
        if (candidate < old) {
            const nextD = [...relaxDist];
            const nextP = [...relaxParent];
            nextD[edge.v] = candidate;
            nextP[edge.v] = edge.u;
            setRelaxDist(nextD);
            setRelaxParent(nextP);
            setRelaxStatus('ok');
            setRelaxMsg(`Shortcut Found! Old path to ${RELAX_NODES[edge.v].label} cost ${old === Infinity ? '∞' : old}, new road via ${RELAX_NODES[edge.u].label} costs ${relaxDist[edge.u]} + ${edge.w} = ${candidate}!`);
        } else {
            setRelaxStatus('no');
            setRelaxMsg(`No improvement: old path (${old}) is already <= ${relaxDist[edge.u]} + ${edge.w} = ${candidate}.`);
        }
    };

    const dCurrent = dSteps[Math.min(dIdx, dSteps.length - 1)] || dSteps[0];
    const dPreset = DIJKSTRA_PRESETS[presetKey];

    const reconstructedPath = useMemo(() => {
        const path = [];
        let cur = destNode;
        const seen = new Set();
        while (cur !== -1 && !seen.has(cur)) {
            seen.add(cur);
            path.unshift(cur);
            cur = dCurrent.parent[cur];
        }
        return path[0] === srcNode ? path : [];
    }, [destNode, dCurrent.parent, srcNode]);

    const handleClickMapEdge = (edge) => {
        const last = mapRoute[mapRoute.length - 1];
        if (last === 5) return;
        if (edge.u !== last) return;
        setMapRoute(r => [...r, edge.v]);
        setMapCost(c => c + edge.w);
        if (edge.v === 5) onLog?.(`Google Maps Game reached F with cost ${mapCost + edge.w}`);
    };

    const negFrames = [
        'Triangle: A -> B (4), A -> C (5), B -> C (-3). Start Dijkstra at A: dist[A] = 0.',
        'Dijkstra relaxes A->B (4) and A->C (5), pushing (4, B) and (5, C) into Min-PQ.',
        'Pop (4, B): locks B = 4, then relaxes B->C: 4 + (-3) = 1 < 5! Wait: what if A->C was 3 and B->C was -2? Once C is locked at 3, Dijkstra NEVER revisits C when B finishes later — missing 4 + (-2) = 2!'
    ];

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'The "Edge Relaxation" Game',
            subtitle: 'Replace ∞ With Faster Shortcuts',
            icon: Navigation
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'Full Dijkstra GPS Engine',
            subtitle: 'Min-PQ + dist[] + parent[] Tree',
            icon: MapPin
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'Beat Google Maps & Negative Trap',
            subtitle: 'Route Game & Why >= 0 Is Required',
            icon: Trophy
        }
    ];

    return (
        <div className="bg-[#F8FAFC] rounded-3xl p-4 sm:p-6 border border-[#E2E8F0] space-y-6 text-[#0F172A]">
            {/* Light Header */}
            <div className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#99F6E4] text-[#0F766E] text-xs font-bold">
                        <Sparkles size={13} />
                        Module 7.10 • Dijkstra&apos;s Algorithm (Shortest Path)
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                        Find the Fastest GPS Route Using Greedy Edge Relaxation!
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed">
                        Solves{' '}
                        <JargonTip
                            term="Single-Source Shortest Path"
                            meaning="Finds the minimum total weight from one Source vertex to every other reachable vertex."
                        />{' '}
                        via{' '}
                        <JargonTip
                            term="Edge Relaxation"
                            meaning="Checks if dist[u] + w < dist[v]; if yes, updates dist[v] and parent[v] = u."
                        />{' '}
                        and{' '}
                        <JargonTip
                            term="Min-Priority Queue O((V + E) log V)"
                            meaning="Always pops the unvisited vertex with the smallest tentative distance next."
                        />.
                    </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs space-y-1">
                    <div className="text-[#475569] font-bold">Dijkstra Snapshot</div>
                    <div className="font-mono text-[#047857] font-bold">Time: O((V + E) log V)</div>
                    <div className="font-mono text-[#1D4ED8] font-bold">Space: O(V + E)</div>
                    <div className="font-mono text-[#BE123C] font-bold">Requires: Weights &gt;= 0</div>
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
                            onClick={() => { setActiveSection(sec.id); setDPlaying(false); }}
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

            {/* SECTION 1: EDGE RELAXATION SHORTCUT GAME */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    1. The &quot;Edge Relaxation&quot; Shortcut Game (Click Any Edge!)
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Try <code className="font-mono">S -&gt; A (4)</code>, then <code className="font-mono">S -&gt; B (2)</code>, then <code className="font-mono">B -&gt; A (1)</code> to watch <code className="font-mono">dist[A]</code> relax from 4 -&gt; 3!
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        handleTestEdge(RELAX_EDGES[relaxEdgeIdx]);
                                        setRelaxEdgeIdx(i => (i + 1) % RELAX_EDGES.length);
                                    }}
                                    className="px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                                >
                                    Test Next Edge
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setRelaxDist([0, Infinity, Infinity, Infinity, Infinity]);
                                        setRelaxParent([-1, -1, -1, -1, -1]);
                                        setRelaxEdgeIdx(0);
                                        setRelaxStatus('idle');
                                        setRelaxMsg('Reset scoreboard! S = 0, others = ∞.');
                                    }}
                                    className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold"
                                >
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <svg viewBox="0 0 350 215" className="w-full max-w-[380px] mx-auto select-none">
                                <defs>
                                    <marker id="d-arrow" markerWidth="8" markerHeight="8" refX="21" refY="4" orient="auto">
                                        <path d="M0,0 L8,4 L0,8 Z" fill="#64748B" />
                                    </marker>
                                </defs>
                                {RELAX_EDGES.map(e => {
                                    const nu = RELAX_NODES[e.u];
                                    const nv = RELAX_NODES[e.v];
                                    return (
                                        <g key={e.id} onClick={() => handleTestEdge(e)} className="cursor-pointer">
                                            <line x1={nu.x} y1={nu.y} x2={nv.x} y2={nv.y} stroke="#94A3B8" strokeWidth={3} markerEnd="url(#d-arrow)" />
                                            <rect x={(nu.x + nv.x) / 2 - 11} y={(nu.y + nv.y) / 2 - 10} width={22} height={20} rx={6} fill="#FFFFFF" stroke="#64748B" strokeWidth={1.5} />
                                            <text x={(nu.x + nv.x) / 2} y={(nu.y + nv.y) / 2 + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill="#0F172A">{e.w}</text>
                                        </g>
                                    );
                                })}
                                {RELAX_NODES.map(n => (
                                    <g key={n.id}>
                                        <circle cx={n.x} cy={n.y} r={19} fill={n.id === 0 ? '#ECFDF5' : '#FFFFFF'} stroke={n.id === 0 ? '#047857' : '#1D4ED8'} strokeWidth={2.5} />
                                        <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill="#0F172A">{n.label}</text>
                                        <text x={n.x} y={n.y + 32} textAnchor="middle" fontSize="10" fontFamily="monospace" fontWeight="800" fill="#B45309">
                                            d={relaxDist[n.id] === Infinity ? '∞' : relaxDist[n.id]}
                                        </text>
                                    </g>
                                ))}
                            </svg>
                        </div>

                        <div className={`p-3 rounded-xl border text-xs font-bold ${
                            relaxStatus === 'ok'
                                ? 'bg-[#FEF3C7] border-[#B45309] text-[#B45309]'
                                : relaxStatus === 'no'
                                    ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A]'
                        }`}>
                            {relaxMsg}
                        </div>

                        <ReferenceCodeCard
                            title="Edge Relaxation Formula"
                            badge="dist[u] + w < dist[v]"
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="relax"
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => setActiveSection(2)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 2: FULL DIJKSTRA GPS ENGINE */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    2. Full Dijkstra GPS Engine (Click Any Destination to Trace Shortest Path!)
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Includes{' '}
                                    <JargonTip
                                        term="Stale Entry d > dist[u]"
                                        meaning="When an outdated higher-cost pair pops from the Priority Queue, Dijkstra skips it in O(1)."
                                    />{' '}
                                    and{' '}
                                    <JargonTip
                                        term="parent[] Backtracking"
                                        meaning="Walks backward from Destination to Source via parent[] to reconstruct the exact shortest route."
                                    />.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                {Object.entries(DIJKSTRA_PRESETS).map(([key, p]) => (
                                    <button
                                        key={key}
                                        type="button"
                                        onClick={() => { setDPlaying(false); setPresetKey(key); setDIdx(0); }}
                                        className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border ${
                                            presetKey === key ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                                        }`}
                                    >
                                        {p.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Playback & Source */}
                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <div className="flex items-center gap-1.5">
                                <button type="button" onClick={() => { setDPlaying(false); setDIdx(i => Math.max(0, i - 1)); }} disabled={dIdx === 0} className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipBack size={13} />
                                </button>
                                <button type="button" onClick={() => setDPlaying(p => !p)} className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                    {dPlaying ? <Pause size={13} /> : <Play size={13} />}
                                    {dPlaying ? 'Pause' : 'Auto-Play'}
                                </button>
                                <button type="button" onClick={() => { setDPlaying(false); setDIdx(i => Math.min(dSteps.length - 1, i + 1)); }} disabled={dIdx >= dSteps.length - 1} className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipForward size={13} />
                                </button>
                                <div className="flex items-center bg-white rounded-xl p-0.5 border border-[#E2E8F0]">
                                    {[1, 2, 4].map(spd => (
                                        <button key={spd} type="button" onClick={() => setDSpeed(spd)} className={`px-2 py-1 rounded-lg text-[10px] font-bold ${dSpeed === spd ? 'bg-[#134E4A] text-white' : 'text-[#475569]'}`}>
                                            {spd}x
                                        </button>
                                    ))}
                                </div>
                                <button type="button" onClick={() => { setDPlaying(false); setDIdx(0); }} className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs">
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                            <label className="text-xs font-bold text-[#475569]">
                                Source:
                                <select value={srcNode} onChange={(e) => { setDPlaying(false); setSrcNode(Number(e.target.value)); setDIdx(0); }} className="ml-1 px-2 py-1 rounded-lg border border-[#CBD5E1] bg-white">
                                    {dPreset.nodes.map(n => <option key={n.id} value={n.id}>{n.short}</option>)}
                                </select>
                            </label>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            {/* Map */}
                            <div className="lg:col-span-7 p-4 rounded-2xl bg-white border border-[#E2E8F0]">
                                <svg viewBox="0 0 450 230" className="w-full max-w-[460px] mx-auto select-none">
                                    <defs>
                                        <marker id="g-arrow" markerWidth="7" markerHeight="7" refX="20" refY="3.5" orient="auto">
                                            <path d="M0,0 L7,3.5 L0,7 Z" fill="#64748B" />
                                        </marker>
                                    </defs>
                                    {dPreset.edges.map((e, idx) => {
                                        const nu = dPreset.nodes[e.u];
                                        const nv = dPreset.nodes[e.v];
                                        const isActive = dCurrent.activeEdge && dCurrent.activeEdge[0] === e.u && dCurrent.activeEdge[1] === e.v;
                                        const onRoute = reconstructedPath.includes(e.u) && reconstructedPath.includes(e.v) && dCurrent.parent[e.v] === e.u;
                                        const stroke = isActive ? '#B45309' : onRoute ? '#047857' : '#CBD5E1';
                                        return (
                                            <g key={`de-${idx}`}>
                                                <line x1={nu.x} y1={nu.y} x2={nv.x} y2={nv.y} stroke={stroke} strokeWidth={isActive || onRoute ? 3.5 : 2} markerEnd="url(#g-arrow)" />
                                                <rect x={(nu.x + nv.x) / 2 - 9} y={(nu.y + nv.y) / 2 - 8} width={18} height={16} rx={4} fill="#FFFFFF" stroke={stroke} strokeWidth={1} />
                                                <text x={(nu.x + nv.x) / 2} y={(nu.y + nv.y) / 2 + 3.5} textAnchor="middle" fontSize="9" fontWeight="800" fill="#0F172A">{e.w}</text>
                                            </g>
                                        );
                                    })}
                                    {dPreset.nodes.map(n => {
                                        const isCur = dCurrent.currentU === n.id;
                                        const isLocked = dCurrent.locked.has(n.id);
                                        const fill = isCur ? '#EFF6FF' : isLocked ? '#ECFDF5' : '#FFFFFF';
                                        const stroke = isCur ? '#1D4ED8' : isLocked ? '#047857' : '#CBD5E1';
                                        const text = isCur ? '#1D4ED8' : isLocked ? '#047857' : '#0F172A';
                                        return (
                                            <g key={`dn-${n.id}`} onClick={() => setDestNode(n.id)} className="cursor-pointer">
                                                <circle cx={n.x} cy={n.y} r={17} fill={fill} stroke={stroke} strokeWidth={2.5} />
                                                <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill={text}>{n.short}</text>
                                            </g>
                                        );
                                    })}
                                </svg>
                            </div>

                            {/* Live Min-PQ + Scoreboard */}
                            <div className="lg:col-span-5 p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                                <div className="text-xs font-extrabold text-[#0F172A]">Min-Priority Queue (minPQ)</div>
                                <div className="flex flex-wrap gap-1.5">
                                    {dCurrent.pq.length === 0 ? (
                                        <span className="text-xs text-[#475569] italic">Empty</span>
                                    ) : (
                                        dCurrent.pq.map((item, i) => (
                                            <span key={`pq-${i}`} className={`px-2 py-1 rounded-lg border font-mono text-[11px] font-bold ${i === 0 ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]' : 'bg-white border-[#CBD5E1] text-[#0F172A]'}`}>
                                                (d={item.d}, {item.u})
                                            </span>
                                        ))
                                    )}
                                </div>

                                <div className="text-xs font-extrabold text-[#0F172A]">dist[] &amp; parent[] Scoreboard</div>
                                <div className="grid grid-cols-2 gap-1.5 text-[11px] font-mono">
                                    {dCurrent.dist.map((d, i) => (
                                        <div key={`sb-${i}`} className={`px-2.5 py-1 rounded-lg border flex items-center justify-between ${dCurrent.locked.has(i) ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] font-bold' : 'bg-white border-[#E2E8F0]'}`}>
                                            <span>[{i}] d={d === Infinity ? '∞' : d} p={dCurrent.parent[i]}</span>
                                            {dCurrent.locked.has(i) && <Lock size={10} />}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {reconstructedPath.length > 0 && (
                            <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] text-xs font-extrabold">
                                Shortest Route to Node {destNode}: {reconstructedPath.join(' -> ')} | Total Cost: {dCurrent.dist[destNode]}
                            </div>
                        )}

                        <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]">
                            {dCurrent.bubble}
                        </div>

                        <ReferenceCodeCard
                            title="Dijkstra's Algorithm (Live Highlight)"
                            badge={`Step ${dIdx + 1}/${dSteps.length}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={dCurrent.tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => { setActiveSection(3); setDPlaying(false); }} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 3: BEAT GOOGLE MAPS & NEGATIVE-EDGE TRAP */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    Part A — &quot;Beat Google Maps&quot; Route Challenge (Start A -&gt; Target F)
                                </h3>
                                <p className="text-xs text-[#475569]">Click outgoing edges from your current node to reach F with minimum cost!</p>
                            </div>
                            <button type="button" onClick={() => { setMapRoute([0]); setMapCost(0); }} className="px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold">
                                Reset Route
                            </button>
                        </div>

                        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <svg viewBox="0 0 400 215" className="w-full max-w-[420px] mx-auto select-none">
                                <defs>
                                    <marker id="m-arrow" markerWidth="8" markerHeight="8" refX="21" refY="4" orient="auto">
                                        <path d="M0,0 L8,4 L0,8 Z" fill="#64748B" />
                                    </marker>
                                </defs>
                                {MAPS_EDGES.map(edge => {
                                    const nu = MAPS_NODES[edge.u];
                                    const nv = MAPS_NODES[edge.v];
                                    const isNext = edge.u === mapRoute[mapRoute.length - 1] && mapRoute[mapRoute.length - 1] !== 5;
                                    return (
                                        <g key={edge.id} onClick={() => handleClickMapEdge(edge)} className="cursor-pointer">
                                            <line x1={nu.x} y1={nu.y} x2={nv.x} y2={nv.y} stroke={isNext ? '#1D4ED8' : '#CBD5E1'} strokeWidth={isNext ? 3.5 : 2} markerEnd="url(#m-arrow)" />
                                            <rect x={(nu.x + nv.x) / 2 - 10} y={(nu.y + nv.y) / 2 - 9} width={20} height={18} rx={5} fill="#FFFFFF" stroke={isNext ? '#1D4ED8' : '#94A3B8'} strokeWidth={1.2} />
                                            <text x={(nu.x + nv.x) / 2} y={(nu.y + nv.y) / 2 + 4} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F172A">{edge.w}</text>
                                        </g>
                                    );
                                })}
                                {MAPS_NODES.map(n => {
                                    const inRoute = mapRoute.includes(n.id);
                                    return (
                                        <g key={n.id}>
                                            <circle cx={n.x} cy={n.y} r={18} fill={inRoute ? '#ECFDF5' : '#FFFFFF'} stroke={inRoute ? '#047857' : '#CBD5E1'} strokeWidth={2.5} />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill="#0F172A">{n.label}</text>
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>

                        <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] text-xs font-extrabold flex flex-wrap justify-between">
                            <span>Your Route: {mapRoute.map(id => MAPS_NODES[id].label).join(' -> ')} (Cost: {mapCost})</span>
                            <span>Dijkstra Optimal (A-&gt;C-&gt;B-&gt;D-&gt;E-&gt;F): 10</span>
                        </div>
                    </div>

                    {/* Part B: Negative-Edge Trap */}
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="inline-flex items-center gap-2 text-sm font-extrabold text-[#BE123C]">
                                <AlertTriangle size={15} /> Part B — Why Negative Edges Break Dijkstra (Non-Negative Weights Requirement)
                            </div>
                            <button type="button" onClick={() => setNegStep(s => (s + 1) % negFrames.length)} className="px-3 py-1.5 rounded-xl bg-[#FFF1F2] border border-[#BE123C] text-[#BE123C] text-xs font-bold">
                                Step Trap ({negStep + 1}/{negFrames.length})
                            </button>
                        </div>
                        <div className="p-3.5 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] text-[#BE123C] text-xs font-bold">
                            {negFrames[negStep]}
                        </div>
                        <ReferenceCodeCard
                            title="Path Reconstruction & Non-Negative Assumption"
                            badge="Use Bellman-Ford for < 0"
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="path"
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
                    Check Your Understanding (Module 7.10 Dijkstra Mini-Quiz)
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
