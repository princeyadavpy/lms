import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Crown,
    Gauge,
    GitBranch,
    HelpCircle,
    Pause,
    Play,
    RotateCcw,
    SkipBack,
    SkipForward,
    Sparkles,
    Terminal,
    Trophy,
    Users,
    XCircle
} from 'lucide-react';

const KRUSKAL_PRESETS = {
    fiber: {
        label: 'Town Fiber Map',
        nodes: [
            { id: 0, label: 'A', x: 60, y: 55 },
            { id: 1, label: 'B', x: 185, y: 35 },
            { id: 2, label: 'C', x: 315, y: 55 },
            { id: 3, label: 'D', x: 60, y: 165 },
            { id: 4, label: 'E', x: 185, y: 125 },
            { id: 5, label: 'F', x: 315, y: 165 },
            { id: 6, label: 'G', x: 185, y: 220 }
        ],
        edges: [
            { u: 0, v: 1, w: 4 },
            { u: 0, v: 3, w: 2 },
            { u: 1, v: 2, w: 6 },
            { u: 1, v: 4, w: 5 },
            { u: 2, v: 5, w: 3 },
            { u: 3, v: 4, w: 7 },
            { u: 4, v: 5, w: 1 },
            { u: 3, v: 6, w: 8 },
            { u: 4, v: 6, w: 9 },
            { u: 5, v: 6, w: 11 },
            { u: 0, v: 4, w: 14 }
        ]
    },
    diamond: {
        label: 'Diamond Cycle Trap',
        nodes: [
            { id: 0, label: 'A', x: 185, y: 35 },
            { id: 1, label: 'B', x: 75, y: 115 },
            { id: 2, label: 'C', x: 295, y: 115 },
            { id: 3, label: 'D', x: 185, y: 205 },
            { id: 4, label: 'E', x: 75, y: 215 },
            { id: 5, label: 'F', x: 295, y: 215 },
            { id: 6, label: 'G', x: 185, y: 120 }
        ],
        edges: [
            { u: 0, v: 1, w: 2 },
            { u: 0, v: 2, w: 3 },
            { u: 1, v: 6, w: 1 },
            { u: 2, v: 6, w: 4 },
            { u: 1, v: 3, w: 5 },
            { u: 2, v: 3, w: 6 },
            { u: 3, v: 4, w: 7 },
            { u: 3, v: 5, w: 8 },
            { u: 1, v: 4, w: 9 },
            { u: 2, v: 5, w: 10 },
            { u: 4, v: 5, w: 12 }
        ]
    },
    grid: {
        label: 'Dense Grid',
        nodes: [
            { id: 0, label: '0', x: 65, y: 45 },
            { id: 1, label: '1', x: 185, y: 45 },
            { id: 2, label: '2', x: 305, y: 45 },
            { id: 3, label: '3', x: 65, y: 155 },
            { id: 4, label: '4', x: 185, y: 155 },
            { id: 5, label: '5', x: 305, y: 155 },
            { id: 6, label: '6', x: 185, y: 225 }
        ],
        edges: [
            { u: 0, v: 1, w: 3 },
            { u: 1, v: 2, w: 5 },
            { u: 0, v: 3, w: 4 },
            { u: 1, v: 4, w: 2 },
            { u: 2, v: 5, w: 6 },
            { u: 3, v: 4, w: 7 },
            { u: 4, v: 5, w: 1 },
            { u: 3, v: 6, w: 8 },
            { u: 4, v: 6, w: 9 },
            { u: 5, v: 6, w: 10 },
            { u: 0, v: 4, w: 11 }
        ]
    }
};

const GAME_NODES = [
    { id: 0, label: 'T0', x: 65, y: 55 },
    { id: 1, label: 'T1', x: 195, y: 35 },
    { id: 2, label: 'T2', x: 325, y: 55 },
    { id: 3, label: 'T3', x: 65, y: 175 },
    { id: 4, label: 'T4', x: 195, y: 195 },
    { id: 5, label: 'T5', x: 325, y: 175 }
];

const GAME_EDGES = [
    { id: '0-1', u: 0, v: 1, w: 4 },
    { id: '1-2', u: 1, v: 2, w: 2 },
    { id: '0-3', u: 0, v: 3, w: 1 },
    { id: '1-4', u: 1, v: 4, w: 6 },
    { id: '2-5', u: 2, v: 5, w: 5 },
    { id: '3-4', u: 3, v: 4, w: 3 },
    { id: '4-5', u: 4, v: 5, w: 7 },
    { id: '1-3', u: 1, v: 3, w: 8 }
];

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const KRUSKAL_SNIPPETS = {
    cpp: [
        { tag: 'find', text: 'int find(int x) { if (parent[x] == x) return x; return parent[x] = find(parent[x]); }' },
        { tag: 'union', text: 'if (rank[rx] < rank[ry]) swap(rx, ry); parent[ry] = rx; // Union by Rank' },
        { tag: 'sort', text: 'sort(edges.begin(), edges.end()); // Greedy O(E log E)' },
        { tag: 'accept', text: 'if (dsu.unite(e.u, e.v)) { mstCost += e.w; edgesUsed++; }' },
        { tag: 'early-stop', text: 'if (edgesUsed == V - 1) break; // MST complete!' }
    ],
    python: [
        { tag: 'find', text: 'def find(x): parent[x] = x if parent[x] == x else find(parent[x]); return parent[x]' },
        { tag: 'union', text: 'if rank[rx] < rank[ry]: rx, ry = ry, rx\nparent[ry] = rx  # Union by Rank' },
        { tag: 'sort', text: 'edges.sort(key=lambda e: e[2])  # Greedy O(E log E)' },
        { tag: 'accept', text: 'if dsu.unite(u, v): mst_cost += w; edges_used += 1' },
        { tag: 'early-stop', text: 'if edges_used == V - 1: break  # MST complete!' }
    ],
    js: [
        { tag: 'find', text: 'const find = (x) => (parent[x] === x ? x : (parent[x] = find(parent[x])));' },
        { tag: 'union', text: 'if (rank[rx] < rank[ry]) [rx, ry] = [ry, rx]; parent[ry] = rx; // Union by Rank' },
        { tag: 'sort', text: 'edges.sort((a, b) => a.w - b.w); // Greedy O(E log E)' },
        { tag: 'accept', text: 'if (dsu.unite(e.u, e.v)) { mstCost += e.w; edgesUsed++; }' },
        { tag: 'early-stop', text: 'if (edgesUsed === V - 1) break; // MST complete!' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'int find(int x) { if (parent[x] == x) return x; return parent[x] = find(parent[x]); }',
        meaning: 'Recursive find() with Path Compression flattening nodes directly under the root.'
    },
    {
        code: 'if (rank[rx] < rank[ry]) swap(rx, ry); parent[ry] = rx;',
        meaning: 'Union by Rank merging the shorter tree under the taller tree.'
    },
    {
        code: 'sort(edges.begin(), edges.end());',
        meaning: 'Greedy ascending edge sort — O(E log E) time bottleneck.'
    },
    {
        code: 'if (dsu.unite(e.u, e.v)) { mstCost += e.w; edgesUsed++; }',
        meaning: 'Cycle check (find(u) != find(v)) + MST edge acceptance.'
    },
    {
        code: 'if (edgesUsed == V - 1) break;',
        meaning: 'Early termination once all V vertices are connected with V - 1 edges.'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'In Kruskal\'s algorithm, how does Disjoint Set Union (DSU) detect if adding edge (u, v) creates a cycle?',
        options: [
            'If find(u) == find(v), both vertices already share the same Team Captain, so adding (u, v) forms a cycle!',
            'If weight(u, v) > 10',
            'If rank[u] == 0'
        ],
        correctIdx: 0,
        explanation: 'Same root captain (find(u) == find(v)) means u and v are already connected; another edge between them closes a loop!'
    },
    {
        question: 'What is the main time complexity bottleneck of Kruskal\'s MST algorithm?',
        options: [
            'Sorting all edges in ascending weight order: O(E log E)',
            'Initializing parent[i] = i: O(V)',
            'Path compression inside find(): O(V²)'
        ],
        correctIdx: 0,
        explanation: 'DSU operations run in nearly O(1) amortized time (O(α(N))), so sorting the E edges in O(E log E) dominates!'
    },
    {
        question: 'If a connected graph has V = 15 vertices and E = 40 edges, how many edges will its Minimum Spanning Tree have?',
        options: [
            '40 edges',
            '15 edges',
            '14 edges (always V - 1)'
        ],
        correctIdx: 2,
        explanation: 'Any spanning tree of V vertices contains exactly V - 1 edges with zero cycles.'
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
    const lines = KRUSKAL_SNIPPETS[codeLang] || KRUSKAL_SNIPPETS.cpp;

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

function buildKruskalTrace(preset) {
    const n = preset.nodes.length;
    const sorted = [...preset.edges].sort((a, b) => a.w - b.w);
    const parent = Array.from({ length: n }, (_, i) => i);
    const rank = Array(n).fill(0);

    const find = (x) => {
        if (parent[x] === x) return x;
        parent[x] = find(parent[x]);
        return parent[x];
    };

    const accepted = new Set();
    const rejected = new Set();
    let mstCost = 0;

    const steps = [
        {
            edgeIdx: -1,
            accepted: new Set(),
            rejected: new Set(),
            parent: [...parent],
            mstCost: 0,
            status: 'sort',
            tag: 'sort',
            bubble: `Step A: Sorted all ${sorted.length} edges cheapest-first (O(E log E)). Every vertex starts as its own captain.`
        }
    ];

    for (let idx = 0; idx < sorted.length; idx++) {
        const e = sorted[idx];
        const key = `${e.u}-${e.v}`;
        const ru = find(e.u);
        const rv = find(e.v);

        if (ru !== rv) {
            if (rank[ru] < rank[rv]) parent[ru] = rv;
            else if (rank[rv] < rank[ru]) parent[rv] = ru;
            else {
                parent[rv] = ru;
                rank[ru] += 1;
            }
            accepted.add(key);
            mstCost += e.w;
            steps.push({
                edgeIdx: idx,
                accepted: new Set(accepted),
                rejected: new Set(rejected),
                parent: [...parent],
                mstCost,
                status: 'accept',
                tag: 'accept',
                bubble: `Edge (${preset.nodes[e.u].label}-${preset.nodes[e.v].label}, w=${e.w}): Different captains (${ru} vs ${rv}) — ACCEPTED! MST Cost = ${mstCost}.`
            });

            if (accepted.size === n - 1) {
                steps.push({
                    edgeIdx: idx,
                    accepted: new Set(accepted),
                    rejected: new Set(rejected),
                    parent: [...parent],
                    mstCost,
                    status: 'done',
                    tag: 'early-stop',
                    bubble: `MST Complete! Reached V - 1 = ${n - 1} edges (Total Cost = ${mstCost}). Remaining expensive edges skipped!`
                });
                break;
            }
        } else {
            rejected.add(key);
            steps.push({
                edgeIdx: idx,
                accepted: new Set(accepted),
                rejected: new Set(rejected),
                parent: [...parent],
                mstCost,
                status: 'reject',
                tag: 'find',
                bubble: `REJECTED (${preset.nodes[e.u].label}-${preset.nodes[e.v].label}, w=${e.w}): Both report to Captain ${ru}! Adding this road creates a cycle!`
            });
        }
    }

    return { sorted, steps };
}

export default function KruskalMSTVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1: DSU Team Captains Playground
    const [dsuParent, setDsuParent] = useState([0, 1, 2, 3, 4, 5, 6]);
    const [dsuRank, setDsuRank] = useState([0, 0, 0, 0, 0, 0, 0]);
    const [uNode, setUNode] = useState(0);
    const [vNode, setVNode] = useState(1);
    const [dsuWalk, setDsuWalk] = useState([]);
    const [dsuCompressed, setDsuCompressed] = useState([]);
    const [dsuMsg, setDsuMsg] = useState('7 isolated islands (0..6). Each points to itself as Team Captain!');
    const [dsuTag, setDsuTag] = useState('find');

    // Section 2: Kruskal Pipeline
    const [presetKey, setPresetKey] = useState('fiber');
    const kruskalData = useMemo(() => buildKruskalTrace(KRUSKAL_PRESETS[presetKey]), [presetKey]);
    const [kIdx, setKIdx] = useState(0);
    const [kPlaying, setKPlaying] = useState(false);
    const [kSpeed, setKSpeed] = useState(1);

    // Section 3: Beat the Algorithm Game
    const [gamePicked, setGamePicked] = useState([]);
    const [gameMsg, setGameMsg] = useState('Click 5 cheapest roads without creating a cycle!');

    // Quiz
    const [quizAnswers, setQuizAnswers] = useState({});

    useEffect(() => {
        if (!kPlaying) return undefined;
        if (kIdx >= kruskalData.steps.length - 1) {
            const t = setTimeout(() => setKPlaying(false), 0);
            return () => clearTimeout(t);
        }
        const delay = kSpeed === 4 ? 250 : kSpeed === 2 ? 500 : 850;
        const timer = setTimeout(() => setKIdx(i => Math.min(i + 1, kruskalData.steps.length - 1)), delay);
        return () => clearTimeout(timer);
    }, [kPlaying, kIdx, kruskalData.steps.length, kSpeed]);

    const handleDsuUnion = () => {
        const p = [...dsuParent];
        const r = [...dsuRank];
        const findRoot = (x) => (p[x] === x ? x : findRoot(p[x]));
        const ru = findRoot(uNode);
        const rv = findRoot(vNode);
        if (ru === rv) {
            setDsuMsg(`union(${uNode}, ${vNode}): Already on the same team (Captain ${ru})!`);
            setDsuTag('find');
            return;
        }
        if (r[ru] < r[rv]) p[ru] = rv;
        else if (r[rv] < r[ru]) p[rv] = ru;
        else {
            p[rv] = ru;
            r[ru] += 1;
        }
        setDsuParent(p);
        setDsuRank(r);
        setDsuWalk([uNode, vNode]);
        setDsuCompressed([]);
        setDsuTag('union');
        setDsuMsg(`union(${uNode}, ${vNode}): Merged Captain ${ru} & Captain ${rv} via Union by Rank!`);
    };

    const handleDsuFind = (target) => {
        const p = [...dsuParent];
        const walk = [];
        let cur = target;
        while (p[cur] !== cur) {
            walk.push(cur);
            cur = p[cur];
        }
        walk.push(cur);
        const compressed = [];
        walk.forEach(node => {
            if (node !== cur && p[node] !== cur) {
                p[node] = cur;
                compressed.push(node);
            }
        });
        setDsuParent(p);
        setDsuWalk(walk);
        setDsuCompressed(compressed);
        setDsuTag('find');
        setDsuMsg(
            compressed.length > 0
                ? `find(${target}) walked [${walk.join(' -> ')}] and Path Compressed [${compressed.join(', ')}] directly under Captain ${cur}!`
                : `find(${target}) = Captain ${cur} in O(1)!`
        );
    };

    const handleDemoPathCompression = () => {
        // Chain 3 -> 2 -> 1 -> 0, then compress!
        setDsuParent([0, 0, 1, 2, 4, 5, 6]);
        setDsuRank([2, 1, 0, 0, 0, 0, 0]);
        setDsuWalk([3, 2, 1, 0]);
        setDsuCompressed([3, 2]);
        setDsuTag('find');
        setDsuMsg('Demo Chain 3->2->1->0: click find(3) to watch Path Compression snap 3 & 2 directly under Captain 0!');
    };

    const kCurrent = kruskalData.steps[Math.min(kIdx, kruskalData.steps.length - 1)] || kruskalData.steps[0];
    const kPreset = KRUSKAL_PRESETS[presetKey];

    // Section 3 Game DSU check
    const exactGameOptimal = useMemo(() => {
        const sorted = [...GAME_EDGES].sort((a, b) => a.w - b.w);
        const p = [0, 1, 2, 3, 4, 5];
        const f = (x) => (p[x] === x ? x : f(p[x]));
        let sum = 0;
        sorted.forEach(e => {
            const ru = f(e.u);
            const rv = f(e.v);
            if (ru !== rv) {
                p[rv] = ru;
                sum += e.w;
            }
        });
        return sum;
    }, []);

    const handlePickGameEdge = (edge) => {
        if (gamePicked.some(e => e.id === edge.id)) {
            setGamePicked(prev => prev.filter(e => e.id !== edge.id));
            return;
        }
        const p = [0, 1, 2, 3, 4, 5];
        const f = (x) => (p[x] === x ? x : f(p[x]));
        gamePicked.forEach(e => {
            const ru = f(e.u);
            const rv = f(e.v);
            if (ru !== rv) p[rv] = ru;
        });
        if (f(edge.u) === f(edge.v)) {
            setGameMsg(`Oops! Road ${edge.u}-${edge.v} creates a loop — DSU says find(${edge.u}) == find(${edge.v})!`);
            return;
        }
        const next = [...gamePicked, edge];
        setGamePicked(next);
        const cost = next.reduce((acc, e) => acc + e.w, 0);
        if (next.length === 5) {
            setGameMsg(
                cost === exactGameOptimal
                    ? `Perfect! You matched Kruskal's Optimal MST Cost = ${exactGameOptimal}!`
                    : `Connected all 6 towns with cost ${cost} (Kruskal's Optimal = ${exactGameOptimal}). Try swapping an expensive road!`
            );
            onLog?.(`Beat the Algorithm MST Game finished with cost ${cost}`);
        } else {
            setGameMsg(`Added road ${edge.u}-${edge.v} (w=${edge.w}). Need ${5 - next.length} more road(s).`);
        }
    };

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'DSU "Team Captains" Playground',
            subtitle: 'find(), union() & Path Compression',
            icon: Users
        },
        {
            id: 2,
            badge: '2 of 3',
            title: "Kruskal's Greedy Road-Builder",
            subtitle: 'Sort Cheapest First + Cycle Guard',
            icon: GitBranch
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'Beat the Algorithm & MST Rules',
            subtitle: 'Interactive Game & V-1 Properties',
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
                        Module 7.9 • Kruskal&apos;s MST using Disjoint Sets (Union-Find)
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                        Connect Every Town With the Cheapest Roads &amp; Zero Loops!
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed">
                        A{' '}
                        <JargonTip
                            term="Minimum Spanning Tree (MST)"
                            meaning="Connects all V vertices using exactly V - 1 edges with the smallest possible total weight and zero cycles."
                        />{' '}
                        is built by{' '}
                        <JargonTip
                            term="Greedy Edge Sorting O(E log E)"
                            meaning="Sorts all edges cheapest-first and picks each edge that connects two separate teams."
                        />{' '}
                        checked in{' '}
                        <JargonTip
                            term="Inverse Ackermann O(α(N))"
                            meaning="With Path Compression + Union by Rank, DSU find/union runs in practically O(1) time!"
                        />.
                    </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs space-y-1">
                    <div className="text-[#475569] font-bold">Kruskal&apos;s Snapshot</div>
                    <div className="font-mono text-[#047857] font-bold">Edges in MST: V - 1</div>
                    <div className="font-mono text-[#1D4ED8] font-bold">Time: O(E log E)</div>
                    <div className="font-mono text-[#134E4A] font-bold">DSU: O(α(N)) ≈ O(1)</div>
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
                            onClick={() => { setActiveSection(sec.id); setKPlaying(false); }}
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

            {/* SECTION 1: DSU TEAM CAPTAINS PLAYGROUND */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    1. Disjoint Set Union (DSU) &quot;Team Captains&quot; Playground
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Practice{' '}
                                    <JargonTip
                                        term="Path Compression"
                                        meaning="Flattens the parent chain during find(x) so nodes point straight to their Team Captain."
                                    />{' '}
                                    and{' '}
                                    <JargonTip
                                        term="Union by Rank / Size"
                                        meaning="Always attaches the shorter tree under the taller tree's captain."
                                    />.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <button type="button" onClick={handleDemoPathCompression} className="px-3 py-1.5 rounded-xl bg-[#FEF3C7] border border-[#B45309] text-[#B45309] text-xs font-bold">
                                    Demo Chain (3-&gt;2-&gt;1-&gt;0)
                                </button>
                                <button type="button" onClick={() => handleDsuFind(3)} className="px-3 py-1.5 rounded-xl bg-[#EFF6FF] border border-[#1D4ED8] text-[#1D4ED8] text-xs font-bold">
                                    find(3) + Compress
                                </button>
                                <button type="button" onClick={() => { setDsuParent([0, 1, 2, 3, 4, 5, 6]); setDsuRank([0, 0, 0, 0, 0, 0, 0]); setDsuWalk([]); setDsuCompressed([]); setDsuMsg('Reset all 7 islands.'); }} className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold">
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                        </div>

                        {/* Union Controls */}
                        <div className="flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold">
                            <span>u:</span>
                            <select value={uNode} onChange={(e) => setUNode(Number(e.target.value))} className="px-2 py-1 rounded-lg border border-[#CBD5E1] bg-white">
                                {[0, 1, 2, 3, 4, 5, 6].map(x => <option key={x} value={x}>{x}</option>)}
                            </select>
                            <span>v:</span>
                            <select value={vNode} onChange={(e) => setVNode(Number(e.target.value))} className="px-2 py-1 rounded-lg border border-[#CBD5E1] bg-white">
                                {[0, 1, 2, 3, 4, 5, 6].map(x => <option key={x} value={x}>{x}</option>)}
                            </select>
                            <button type="button" onClick={handleDsuUnion} className="px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                union({uNode}, {vNode})
                            </button>
                            <button type="button" onClick={() => handleDsuFind(uNode)} className="px-3 py-1.5 rounded-xl bg-white border border-[#1D4ED8] text-[#1D4ED8] text-xs font-bold">
                                find({uNode})
                            </button>
                        </div>

                        {/* Forest Cards + Arrays */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div className="lg:col-span-7 p-4 rounded-2xl bg-white border border-[#E2E8F0] space-y-3">
                                <div className="text-xs font-extrabold text-[#0F172A]">Team Captains &amp; Parent Pointers</div>
                                <div className="flex flex-wrap gap-2.5 justify-center py-2">
                                    {dsuParent.map((par, i) => {
                                        const isCaptain = par === i;
                                        const isWalked = dsuWalk.includes(i);
                                        const isComp = dsuCompressed.includes(i);
                                        return (
                                            <div
                                                key={`dsu-node-${i}`}
                                                className={`p-3 rounded-2xl border-2 w-22 text-center space-y-1 ${
                                                    isComp
                                                        ? 'bg-[#FEF3C7] border-[#B45309] text-[#B45309]'
                                                        : isWalked
                                                            ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]'
                                                            : isCaptain
                                                                ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                                                : 'bg-white border-[#CBD5E1] text-[#0F172A]'
                                                }`}
                                            >
                                                <div className="text-xs font-extrabold flex items-center justify-center gap-1">
                                                    {isCaptain && <Crown size={12} />} Node {i}
                                                </div>
                                                <div className="text-[10px] font-mono">
                                                    {isCaptain ? 'Captain' : `parent -> ${par}`}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="lg:col-span-5 p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                                <div className="text-xs font-extrabold text-[#0F172A]">Live parent[] &amp; rank[] Arrays</div>
                                <div className="grid grid-cols-7 gap-1 text-center font-mono text-xs">
                                    {dsuParent.map((p, i) => (
                                        <div key={`pa-${i}`} className="p-1.5 rounded-lg bg-white border border-[#CBD5E1]">
                                            <div className="text-[9px] text-[#475569]">p[{i}]</div>
                                            <div className="font-extrabold text-[#134E4A]">{p}</div>
                                        </div>
                                    ))}
                                </div>
                                <div className="grid grid-cols-7 gap-1 text-center font-mono text-xs">
                                    {dsuRank.map((rk, i) => (
                                        <div key={`rk-${i}`} className="p-1.5 rounded-lg bg-white border border-[#CBD5E1]">
                                            <div className="text-[9px] text-[#475569]">r[{i}]</div>
                                            <div className="font-extrabold text-[#1D4ED8]">{rk}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]">
                            {dsuMsg}
                        </div>

                        <ReferenceCodeCard
                            title="Disjoint Set Union (find & union)"
                            badge="O(α(N)) ≈ O(1)"
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={dsuTag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => setActiveSection(2)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 2: KRUSKAL'S GREEDY ROAD-BUILDER MACHINE */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    2. Kruskal&apos;s Greedy Road-Builder Machine
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Sort edges cheapest-first, then accept unless{' '}
                                    <JargonTip
                                        term="Cycle Detection find(u) == find(v)"
                                        meaning="If both endpoints already share the same Team Captain, adding the edge forms a redundant cycle."
                                    />.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                {Object.entries(KRUSKAL_PRESETS).map(([key, p]) => (
                                    <button
                                        key={key}
                                        type="button"
                                        onClick={() => { setKPlaying(false); setPresetKey(key); setKIdx(0); }}
                                        className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border ${
                                            presetKey === key ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                                        }`}
                                    >
                                        {p.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Playback & Stats */}
                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <div className="flex items-center gap-1.5">
                                <button type="button" onClick={() => { setKPlaying(false); setKIdx(i => Math.max(0, i - 1)); }} disabled={kIdx === 0} className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipBack size={13} />
                                </button>
                                <button type="button" onClick={() => setKPlaying(p => !p)} className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                    {kPlaying ? <Pause size={13} /> : <Play size={13} />}
                                    {kPlaying ? 'Pause' : 'Auto-Play'}
                                </button>
                                <button type="button" onClick={() => { setKPlaying(false); setKIdx(i => Math.min(kruskalData.steps.length - 1, i + 1)); }} disabled={kIdx >= kruskalData.steps.length - 1} className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipForward size={13} />
                                </button>
                                <div className="flex items-center bg-white rounded-xl p-0.5 border border-[#E2E8F0]">
                                    {[1, 2, 4].map(spd => (
                                        <button key={spd} type="button" onClick={() => setKSpeed(spd)} className={`px-2 py-1 rounded-lg text-[10px] font-bold ${kSpeed === spd ? 'bg-[#134E4A] text-white' : 'text-[#475569]'}`}>
                                            {spd}x
                                        </button>
                                    ))}
                                </div>
                                <button type="button" onClick={() => { setKPlaying(false); setKIdx(0); }} className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs">
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                            <div className="flex items-center gap-2 text-xs font-bold">
                                <span className="px-2.5 py-1 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857]">
                                    MST Cost: {kCurrent.mstCost}
                                </span>
                                <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8]">
                                    Edges: {kCurrent.accepted.size} / {kPreset.nodes.length - 1}
                                </span>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div className="lg:col-span-7 p-4 rounded-2xl bg-white border border-[#E2E8F0]">
                                <svg viewBox="0 0 380 250" className="w-full max-w-[400px] mx-auto select-none">
                                    {kruskalData.sorted.map((e, idx) => {
                                        const nu = kPreset.nodes[e.u];
                                        const nv = kPreset.nodes[e.v];
                                        const key = `${e.u}-${e.v}`;
                                        const isAcc = kCurrent.accepted.has(key);
                                        const isRej = kCurrent.rejected.has(key);
                                        const isCur = kCurrent.edgeIdx === idx;
                                        const stroke = isCur ? '#1D4ED8' : isAcc ? '#047857' : isRej ? '#FECDD3' : '#CBD5E1';
                                        return (
                                            <g key={`ke-${key}`}>
                                                <line x1={nu.x} y1={nu.y} x2={nv.x} y2={nv.y} stroke={stroke} strokeWidth={isAcc || isCur ? 3.5 : 2} strokeDasharray={isRej ? '4 4' : undefined} />
                                                <rect x={(nu.x + nv.x) / 2 - 10} y={(nu.y + nv.y) / 2 - 9} width={20} height={18} rx={5} fill="#FFFFFF" stroke={stroke} strokeWidth={1.2} />
                                                <text x={(nu.x + nv.x) / 2} y={(nu.y + nv.y) / 2 + 4} textAnchor="middle" fontSize="9.5" fontWeight="800" fill="#0F172A">{e.w}</text>
                                            </g>
                                        );
                                    })}
                                    {kPreset.nodes.map(n => (
                                        <g key={`kn-${n.id}`}>
                                            <circle cx={n.x} cy={n.y} r={16} fill="#FFFFFF" stroke="#134E4A" strokeWidth={2.5} />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F172A">{n.label}</text>
                                        </g>
                                    ))}
                                </svg>
                            </div>

                            {/* Sorted Edge Queue */}
                            <div className="lg:col-span-5 p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2 max-h-[270px] overflow-y-auto">
                                <div className="text-xs font-extrabold text-[#0F172A]">Sorted Edge Queue (Cheapest First)</div>
                                {kruskalData.sorted.map((e, idx) => {
                                    const key = `${e.u}-${e.v}`;
                                    const isAcc = kCurrent.accepted.has(key);
                                    const isRej = kCurrent.rejected.has(key);
                                    const isCur = kCurrent.edgeIdx === idx;
                                    return (
                                        <div
                                            key={`eq-${key}`}
                                            className={`px-3 py-1.5 rounded-lg border text-xs font-mono flex items-center justify-between ${
                                                isCur
                                                    ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8] font-extrabold'
                                                    : isAcc
                                                        ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] font-bold'
                                                        : isRej
                                                            ? 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C] line-through'
                                                            : 'bg-white border-[#E2E8F0] text-[#475569]'
                                            }`}
                                        >
                                            <span>{kPreset.nodes[e.u].label} - {kPreset.nodes[e.v].label}</span>
                                            <span>w = {e.w}</span>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        <div className={`p-3 rounded-xl border text-xs font-bold ${
                            kCurrent.status === 'reject'
                                ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                                : kCurrent.status === 'accept' || kCurrent.status === 'done'
                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A]'
                        }`}>
                            {kCurrent.bubble}
                        </div>

                        <ReferenceCodeCard
                            title="Kruskal's MST Loop (Live Highlight)"
                            badge={`Cost = ${kCurrent.mstCost}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={kCurrent.tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => { setActiveSection(3); setKPlaying(false); }} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 3: BEAT THE ALGORITHM GAME & MST RULES */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    3. &quot;Beat the Algorithm&quot; Road-Builder Game (Click Edges to Pick!)
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Connect all 6 towns with 5 roads (V - 1) and try to match Kruskal&apos;s Optimal Cost ({exactGameOptimal})!
                                </p>
                            </div>
                            <button type="button" onClick={() => { setGamePicked([]); setGameMsg('Click 5 cheapest roads without creating a cycle!'); }} className="px-3 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold">
                                <RotateCcw size={13} className="inline mr-1" /> Reset Game
                            </button>
                        </div>

                        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <svg viewBox="0 0 390 235" className="w-full max-w-[400px] mx-auto select-none">
                                {GAME_EDGES.map(edge => {
                                    const nu = GAME_NODES[edge.u];
                                    const nv = GAME_NODES[edge.v];
                                    const picked = gamePicked.some(e => e.id === edge.id);
                                    return (
                                        <g key={edge.id} onClick={() => handlePickGameEdge(edge)} className="cursor-pointer">
                                            <line x1={nu.x} y1={nu.y} x2={nv.x} y2={nv.y} stroke={picked ? '#047857' : '#CBD5E1'} strokeWidth={picked ? 4.5 : 3} />
                                            <rect x={(nu.x + nv.x) / 2 - 11} y={(nu.y + nv.y) / 2 - 10} width={22} height={20} rx={6} fill={picked ? '#ECFDF5' : '#FFFFFF'} stroke={picked ? '#047857' : '#94A3B8'} strokeWidth={1.5} />
                                            <text x={(nu.x + nv.x) / 2} y={(nu.y + nv.y) / 2 + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill={picked ? '#047857' : '#0F172A'}>{edge.w}</text>
                                        </g>
                                    );
                                })}
                                {GAME_NODES.map(n => (
                                    <g key={n.id}>
                                        <circle cx={n.x} cy={n.y} r={17} fill="#FFFFFF" stroke="#134E4A" strokeWidth={2.5} />
                                        <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F172A">{n.label}</text>
                                    </g>
                                ))}
                            </svg>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs font-bold text-[#047857]">
                            <span>{gameMsg}</span>
                            <span className="font-mono">Your Cost: {gamePicked.reduce((a, e) => a + e.w, 0)} | Optimal: {exactGameOptimal}</span>
                        </div>

                        {/* 3 Quick Visual Rules */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                                <div className="font-extrabold text-[#134E4A]">1. Always V - 1 Edges</div>
                                <div className="text-[#475569] mt-0.5">Any fewer leaves islands disconnected; any more creates a cycle.</div>
                            </div>
                            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                                <div className="font-extrabold text-[#1D4ED8]">2. O(E log E) Bottleneck</div>
                                <div className="text-[#475569] mt-0.5">Sorting edges dominates runtime; DSU runs in nearly O(1).</div>
                            </div>
                            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                                <div className="font-extrabold text-[#B45309]">3. Disconnected = Forest</div>
                                <div className="text-[#475569] mt-0.5">If the graph is disconnected, Kruskal finds a Minimum Spanning Forest.</div>
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Early Termination & MST Complete"
                            badge={`Picked ${gamePicked.length} / 5`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="early-stop"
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
                    Check Your Understanding (Module 7.9 Kruskal&apos;s MST Mini-Quiz)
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
