import React, { useEffect, useMemo, useState } from 'react';
import {
    AlertTriangle,
    Cable,
    Check,
    Copy,
    Crown,
    Pause,
    Play,
    RotateCcw,
    Terminal,
    Users,
} from 'lucide-react';

const MST_PRESETS = [
    {
        id: 'town5',
        label: '5-House Town Map',
        nodes: [
            { id: 'A', x: 60, y: 80 },
            { id: 'B', x: 155, y: 30 },
            { id: 'C', x: 155, y: 130 },
            { id: 'D', x: 265, y: 30 },
            { id: 'E', x: 295, y: 120 },
        ],
        edges: [
            { id: 'A-B', u: 'A', v: 'B', w: 1 },
            { id: 'B-C', u: 'B', v: 'C', w: 3 },
            { id: 'A-C', u: 'A', v: 'C', w: 4 },
            { id: 'B-D', u: 'B', v: 'D', w: 2 },
            { id: 'C-D', u: 'C', v: 'D', w: 5 },
            { id: 'C-E', u: 'C', v: 'E', w: 6 },
            { id: 'D-E', u: 'D', v: 'E', w: 3 },
        ],
    },
    {
        id: 'island6',
        label: '6-Island Power Grid',
        nodes: [
            { id: 'A', x: 50, y: 80 },
            { id: 'B', x: 135, y: 28 },
            { id: 'C', x: 135, y: 132 },
            { id: 'D', x: 230, y: 28 },
            { id: 'E', x: 230, y: 132 },
            { id: 'F', x: 315, y: 80 },
        ],
        edges: [
            { id: 'A-B', u: 'A', v: 'B', w: 2 },
            { id: 'A-C', u: 'A', v: 'C', w: 4 },
            { id: 'B-C', u: 'B', v: 'C', w: 1 },
            { id: 'B-D', u: 'B', v: 'D', w: 5 },
            { id: 'C-E', u: 'C', v: 'E', w: 3 },
            { id: 'D-E', u: 'D', v: 'E', w: 6 },
            { id: 'D-F', u: 'D', v: 'F', w: 2 },
            { id: 'E-F', u: 'E', v: 'F', w: 4 },
        ],
    },
];

const BRIDGE_PRESETS = [
    {
        id: 'two-bridges',
        label: '2 Bridges (Two Triangles)',
        nodes: [
            { id: 0, x: 48, y: 40 },
            { id: 1, x: 48, y: 122 },
            { id: 2, x: 125, y: 80 },
            { id: 3, x: 215, y: 80 },
            { id: 4, x: 295, y: 40 },
            { id: 5, x: 295, y: 122 },
        ],
        edges: [
            [0, 1],
            [1, 2],
            [2, 0],
            [2, 3],
            [3, 4],
            [4, 5],
            [5, 3],
        ],
    },
    {
        id: 'no-bridges',
        label: '0 Bridges (All Backup Loops)',
        nodes: [
            { id: 0, x: 65, y: 80 },
            { id: 1, x: 145, y: 30 },
            { id: 2, x: 255, y: 30 },
            { id: 3, x: 255, y: 130 },
            { id: 4, x: 145, y: 130 },
        ],
        edges: [
            [0, 1],
            [1, 2],
            [2, 3],
            [3, 4],
            [4, 0],
            [1, 4],
        ],
    },
];

const QUICK_REF_ROWS = [
    { topic: "MST (Kruskal's)", rule: 'Sort Edges → Skip Loops → Stop at V-1 Edges, O(E log E)' },
    { topic: 'DSU (Union-Find)', rule: 'Path Compression + Union by Rank ≈ O(α(n)) ≈ O(1)' },
    { topic: "Bridge Rule (Tarjan's)", rule: 'Edge (u, v) is a Bridge if low[v] > disc[u]' },
    { topic: 'Deleting a Bridge', rule: 'Splits the Graph in Two! (No backup loop exists)' },
];

const TEAM_COLORS = ['#0D9488', '#2563EB', '#D97706', '#9333EA', '#E11D48', '#059669'];

function makeDsuFind(parent) {
    const p = { ...parent };
    const find = (x) => (p[x] === x ? x : find(p[x]));
    return find;
}

function buildKruskalTrace(preset) {
    const sorted = [...preset.edges].sort((a, b) => a.w - b.w);
    const parent = {};
    preset.nodes.forEach((n) => {
        parent[n.id] = n.id;
    });
    const find = (x) => (parent[x] === x ? x : find(parent[x]));

    const steps = [
        {
            sorted,
            idx: -1,
            accepted: [],
            rejected: [],
            parent: { ...parent },
            cost: 0,
            status: 'idle',
            line: 2,
            msg: `Sorted ${sorted.length} cables from cheapest to priciest. Need V - 1 = ${preset.nodes.length - 1} cables.`,
        },
    ];

    const accepted = [];
    const rejected = [];
    let cost = 0;

    for (let i = 0; i < sorted.length; i += 1) {
        const edge = sorted[i];
        const ru = find(edge.u);
        const rv = find(edge.v);
        if (ru !== rv) {
            parent[rv] = ru;
            accepted.push(edge.id);
            cost += edge.w;
            const done = accepted.length === preset.nodes.length - 1;
            steps.push({
                sorted,
                idx: i,
                accepted: [...accepted],
                rejected: [...rejected],
                parent: { ...parent },
                cost,
                status: done ? 'done' : 'added',
                line: done ? 7 : 5,
                msg: `+ ADDED! (${edge.u}-${edge.v}, cost ${edge.w}) joins two teams. Total = ${cost}${done ? ' — V-1 edges reached! STOP!' : ''}`,
            });
            if (done) break;
        } else {
            rejected.push(edge.id);
            steps.push({
                sorted,
                idx: i,
                accepted: [...accepted],
                rejected: [...rejected],
                parent: { ...parent },
                cost,
                status: 'skipped',
                line: 4,
                msg: `SKIP — Loop! (${edge.u}-${edge.v}, cost ${edge.w}) — both are already in team ${ru}!`,
            });
        }
    }

    return steps;
}

function buildTarjanTrace(preset) {
    const n = preset.nodes.length;
    const adj = Array.from({ length: n }, () => []);
    preset.edges.forEach(([u, v]) => {
        adj[u].push(v);
        adj[v].push(u);
    });

    const disc = Array(n).fill(-1);
    const low = Array(n).fill(-1);
    const bridges = [];
    const safeEdges = [];
    let timer = 0;

    const edgeKey = (a, b) => `${Math.min(a, b)}-${Math.max(a, b)}`;

    const steps = [
        {
            disc: [...disc],
            low: [...low],
            activeNode: null,
            activeEdge: null,
            bridges: [],
            safeEdges: [],
            line: 1,
            msg: 'Ready! Start DFS from node 0 to assign disc[u] (visit time) & low[u] (earliest back-door).',
        },
    ];

    function dfs(u, p) {
        disc[u] = timer;
        low[u] = timer;
        timer += 1;
        steps.push({
            disc: [...disc],
            low: [...low],
            activeNode: u,
            activeEdge: p !== -1 ? edgeKey(p, u) : null,
            bridges: [...bridges],
            safeEdges: [...safeEdges],
            line: 3,
            msg: `Visit node ${u}: disc[${u}] = ${disc[u]}, low[${u}] = ${low[u]}.`,
        });

        for (const v of adj[u]) {
            if (v === p) continue;
            if (disc[v] !== -1) {
                low[u] = Math.min(low[u], disc[v]);
                safeEdges.push(edgeKey(u, v));
                steps.push({
                    disc: [...disc],
                    low: [...low],
                    activeNode: u,
                    activeEdge: edgeKey(u, v),
                    bridges: [...bridges],
                    safeEdges: [...safeEdges],
                    line: 5,
                    msg: `Back-door from ${u} to ${v}! low[${u}] = min(low[${u}], disc[${v}]) = ${low[u]} (Safe loop).`,
                });
            } else {
                dfs(v, u);
                low[u] = Math.min(low[u], low[v]);
                const key = edgeKey(u, v);
                if (low[v] > disc[u]) {
                    bridges.push(key);
                    steps.push({
                        disc: [...disc],
                        low: [...low],
                        activeNode: u,
                        activeEdge: key,
                        bridges: [...bridges],
                        safeEdges: [...safeEdges],
                        line: 7,
                        msg: `FRAGILE BRIDGE! (${u}-${v}): low[${v}]=${low[v]} > disc[${u}]=${disc[u]} — no backup loop!`,
                    });
                } else {
                    safeEdges.push(key);
                    steps.push({
                        disc: [...disc],
                        low: [...low],
                        activeNode: u,
                        activeEdge: key,
                        bridges: [...bridges],
                        safeEdges: [...safeEdges],
                        line: 6,
                        msg: `Safe edge (${u}-${v}): low[${v}]=${low[v]} <= disc[${u}]=${disc[u]} — backup path exists!`,
                    });
                }
            }
        }
    }

    dfs(0, -1);
    return steps;
}

export default function DsaMstDsuBridgesVisualizer() {
    const [activeTab, setActiveTab] = useState('mst');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        "MODULE 12.6 ready: Connect houses cheaply (MST), track teams (DSU), and spot fragile bridges!",
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: MST Kruskal's
    const [mstPreset, setMstPreset] = useState(MST_PRESETS[0]);
    const [mstPlayMode, setMstPlayMode] = useState('auto'); // 'auto' | 'pick'
    const [mstStep, setMstStep] = useState(0);
    const [isPlayingMst, setIsPlayingMst] = useState(false);

    // Interactive Pick-an-Edge state
    const [pickParent, setPickParent] = useState(() => {
        const p = {};
        MST_PRESETS[0].nodes.forEach((n) => {
            p[n.id] = n.id;
        });
        return p;
    });
    const [pickAccepted, setPickAccepted] = useState([]);
    const [pickRejected, setPickRejected] = useState([]);
    const [pickCost, setPickCost] = useState(0);
    const [pickBanner, setPickBanner] = useState({
        tone: 'info',
        text: 'Click the cheapest cable that connects two DIFFERENT teams!',
        line: 3,
    });

    const kruskalTrace = useMemo(() => buildKruskalTrace(mstPreset), [mstPreset]);
    const curMst = kruskalTrace[Math.min(mstStep, kruskalTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingMst || mstPlayMode !== 'auto') return undefined;
        const t = setTimeout(() => {
            if (mstStep < kruskalTrace.length - 1) {
                const next = mstStep + 1;
                setMstStep(next);
                appendTrace(kruskalTrace[next].msg);
            } else {
                setIsPlayingMst(false);
            }
        }, 950);
        return () => clearTimeout(t);
    }, [isPlayingMst, mstPlayMode, mstStep, kruskalTrace]);

    const resetMst = (preset = mstPreset) => {
        setIsPlayingMst(false);
        setMstStep(0);
        const p = {};
        preset.nodes.forEach((n) => {
            p[n.id] = n.id;
        });
        setPickParent(p);
        setPickAccepted([]);
        setPickRejected([]);
        setPickCost(0);
        setPickBanner({
            tone: 'info',
            text: `Click the cheapest cable that connects two DIFFERENT teams! Target: ${preset.nodes.length - 1} cables.`,
            line: 3,
        });
    };

    const handlePickEdge = (edge) => {
        if (mstPlayMode !== 'pick') return;
        if (pickAccepted.includes(edge.id)) return;
        if (pickAccepted.length >= mstPreset.nodes.length - 1) {
            setPickBanner({ tone: 'ok', text: `MST already complete with V-1 = ${mstPreset.nodes.length - 1} cables!`, line: 7 });
            return;
        }
        const find = makeDsuFind(pickParent);
        const ru = find(edge.u);
        const rv = find(edge.v);
        if (ru === rv) {
            if (!pickRejected.includes(edge.id)) setPickRejected((prev) => [...prev, edge.id]);
            const msg = `SKIP — Loop! (${edge.u}-${edge.v}: ${edge.w}) connects two houses already in team ${ru}!`;
            setPickBanner({ tone: 'err', text: msg, line: 4 });
            appendTrace(msg);
            return;
        }
        // Check if a strictly cheaper valid edge exists
        const cheaperValid = mstPreset.edges.find(
            (e) => !pickAccepted.includes(e.id) && e.w < edge.w && find(e.u) !== find(e.v)
        );
        if (cheaperValid) {
            const msg = `Wait! (${cheaperValid.u}-${cheaperValid.v}: ${cheaperValid.w}) is cheaper than (${edge.u}-${edge.v}: ${edge.w}). Kruskal's always picks cheapest first!`;
            setPickBanner({ tone: 'warn', text: msg, line: 2 });
            appendTrace(msg);
            return;
        }

        const nextParent = { ...pickParent, [rv]: ru };
        const nextAccepted = [...pickAccepted, edge.id];
        const nextCost = pickCost + edge.w;
        setPickParent(nextParent);
        setPickAccepted(nextAccepted);
        setPickCost(nextCost);
        const done = nextAccepted.length === mstPreset.nodes.length - 1;
        const msg = `+ ADDED! (${edge.u}-${edge.v}: ${edge.w}) -> Total Cost = ${nextCost}${done ? ' — MST Complete!' : ''}`;
        setPickBanner({ tone: 'ok', text: msg, line: done ? 7 : 5 });
        appendTrace(msg);
    };

    // Tab 2: DSU (Union-Find)
    const [dsuParent, setDsuParent] = useState([0, 1, 2, 3, 4, 5]);
    const [dsuRank, setDsuRank] = useState([0, 0, 0, 0, 0, 0]);
    const [unionU, setUnionU] = useState(0);
    const [unionV, setUnionV] = useState(1);
    const [findTarget, setFindTarget] = useState(3);
    const [compressedNodes, setCompressedNodes] = useState([]);
    const [dsuMsg, setDsuMsg] = useState('Every node starts as its own boss: parent[i] = i, rank[i] = 0.');
    const [dsuLine, setDsuLine] = useState(1);

    const findRootPure = (p, x) => {
        let cur = x;
        while (p[cur] !== cur) cur = p[cur];
        return cur;
    };

    const handleDsuUnion = (a = unionU, b = unionV) => {
        const p = [...dsuParent];
        const r = [...dsuRank];
        const ra = findRootPure(p, a);
        const rb = findRootPure(p, b);
        setCompressedNodes([]);
        if (ra === rb) {
            const msg = `Union(${a}, ${b}): Already on the same team (Boss ${ra})!`;
            setDsuMsg(msg);
            setDsuLine(5);
            appendTrace(msg);
            return;
        }
        if (r[ra] < r[rb]) {
            p[ra] = rb;
        } else if (r[ra] > r[rb]) {
            p[rb] = ra;
        } else {
            p[rb] = ra;
            r[ra] += 1;
        }
        setDsuParent(p);
        setDsuRank(r);
        const newBoss = p[ra] === ra ? ra : rb;
        const msg = `Union(${a}, ${b}): Merged teams under Boss ${newBoss} (Union by Rank)!`;
        setDsuMsg(msg);
        setDsuLine(6);
        appendTrace(msg);
    };

    const handleDsuFind = () => {
        const p = [...dsuParent];
        const path = [];
        let cur = findTarget;
        while (p[cur] !== cur) {
            path.push(cur);
            cur = p[cur];
        }
        const boss = cur;
        const flattened = [];
        path.forEach((node) => {
            if (p[node] !== boss) {
                p[node] = boss;
                flattened.push(node);
            }
        });
        setDsuParent(p);
        setCompressedNodes(flattened);
        const msg =
            flattened.length > 0
                ? `Find(${findTarget}) -> Boss ${boss}! Compressed [${flattened.join(', ')}] directly to Boss ${boss}!`
                : `Find(${findTarget}) -> Boss ${boss} (already flat in 1 hop!).`;
        setDsuMsg(msg);
        setDsuLine(3);
        appendTrace(msg);
    };

    const buildTallChainPreset = () => {
        // Creates a deliberately unflattened chain 3 -> 2 -> 1 -> 0 so Path Compression shines
        setDsuParent([0, 0, 1, 2, 4, 4]);
        setDsuRank([2, 1, 0, 0, 1, 0]);
        setFindTarget(3);
        setCompressedNodes([]);
        const msg = 'Loaded tall chain 3 -> 2 -> 1 -> Boss 0! Click Find(3) to watch Path Compression flatten it!';
        setDsuMsg(msg);
        setDsuLine(2);
        appendTrace(msg);
    };

    const resetDsu = () => {
        setDsuParent([0, 1, 2, 3, 4, 5]);
        setDsuRank([0, 0, 0, 0, 0, 0]);
        setCompressedNodes([]);
        setDsuMsg('Reset! Every node is its own tiny team of 1 (parent[i] = i).');
        setDsuLine(1);
    };

    // Tab 3: Tarjan's Bridges
    const [bridgePreset, setBridgePreset] = useState(BRIDGE_PRESETS[0]);
    const [bridgeStep, setBridgeStep] = useState(0);
    const [isPlayingBridge, setIsPlayingBridge] = useState(false);

    const bridgeTrace = useMemo(() => buildTarjanTrace(bridgePreset), [bridgePreset]);
    const curBridge = bridgeTrace[Math.min(bridgeStep, bridgeTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingBridge) return undefined;
        const t = setTimeout(() => {
            if (bridgeStep < bridgeTrace.length - 1) {
                const next = bridgeStep + 1;
                setBridgeStep(next);
                appendTrace(bridgeTrace[next].msg);
            } else {
                setIsPlayingBridge(false);
            }
        }, 900);
        return () => clearTimeout(t);
    }, [isPlayingBridge, bridgeStep, bridgeTrace]);

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'mst') {
            return [
                'sort(edges.begin(), edges.end()); // Cheapest first',
                'for (auto &[w, u, v] : edges) {',
                '    if (dsu.find(u) == dsu.find(v))',
                '        continue; // SKIP — forms a loop!',
                '    dsu.unite(u, v);',
                '    mstCost += w; picked++;',
                '    if (picked == V - 1) break; // All connected!',
                '}',
            ];
        }
        if (activeTab === 'dsu') {
            return [
                'int find(int x) { // Find Boss + Path Compression',
                '    if (parent[x] == x) return x;',
                '    return parent[x] = find(parent[x]);',
                '}',
                'void unite(int a, int b) { // Union by Rank',
                '    a = find(a); b = find(b); if (a == b) return;',
                '    if (rank[a] < rank[b]) swap(a, b);',
                '    parent[b] = a; if (rank[a] == rank[b]) rank[a]++;',
                '}',
            ];
        }
        return [
            'void dfs(int u, int p) {',
            '    disc[u] = low[u] = timer++;',
            '    for (int v : adj[u]) {',
            '        if (v == p) continue;',
            '        if (disc[v] != -1) low[u] = min(low[u], disc[v]);',
            '        else { dfs(v, u); low[u] = min(low[u], low[v]);',
            '            if (low[v] > disc[u]) bridges.push_back({u, v}); }',
            '    }',
            '}',
        ];
    })();

    const activeLine =
        activeTab === 'mst'
            ? mstPlayMode === 'pick'
                ? pickBanner.line
                : curMst.line
            : activeTab === 'dsu'
            ? dsuLine
            : curBridge.line;

    const isErrorLine =
        (activeTab === 'mst' &&
            ((mstPlayMode === 'auto' && curMst.status === 'skipped') ||
                (mstPlayMode === 'pick' && pickBanner.tone === 'err'))) ||
        (activeTab === 'bridges' && curBridge.line === 7);

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    // Active MST display values
    const activeAccepted = mstPlayMode === 'pick' ? pickAccepted : curMst.accepted;
    const activeRejected = mstPlayMode === 'pick' ? pickRejected : curMst.rejected;
    const activeCost = mstPlayMode === 'pick' ? pickCost : curMst.cost;
    const activeParent = mstPlayMode === 'pick' ? pickParent : curMst.parent;
    const activeFind = makeDsuFind(activeParent);

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 12.6
                    </span>
                    {[
                        { id: 'mst', label: '1. MST (Cheapest Wire Network)', icon: <Cable className="w-3.5 h-3.5" /> },
                        { id: 'dsu', label: '2. Disjoint Set Union (Friend Teams)', icon: <Users className="w-3.5 h-3.5" /> },
                        { id: 'bridges', label: '3. Bridges (Fragile Edges)', icon: <AlertTriangle className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingMst(false);
                                setIsPlayingBridge(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ mst_dsu_bridges.cpp</span>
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

                {/* Right Panel: Play & Learn Stage */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'mst' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {MST_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setMstPreset(p);
                                                resetMst(p);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                mstPreset.id === p.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = mstPlayMode === 'auto' ? 'pick' : 'auto';
                                            setMstPlayMode(next);
                                            resetMst(mstPreset);
                                        }}
                                        className="px-2 py-1 rounded-lg text-[11px] font-semibold border border-teal-500/40 bg-teal-50 text-[#134E4A] dark:bg-[#0D181B] dark:text-[#2DD4BF]"
                                    >
                                        {mstPlayMode === 'auto' ? 'Switch: Playable Pick-an-Edge' : "Switch: Auto-Step Kruskal's"}
                                    </button>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    {mstPlayMode === 'auto' && (
                                        <>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    const next = mstStep >= kruskalTrace.length - 1 ? 0 : mstStep + 1;
                                                    setMstStep(next);
                                                    appendTrace(kruskalTrace[next].msg);
                                                }}
                                                className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                            >
                                                Step ({mstStep + 1}/{kruskalTrace.length})
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setIsPlayingMst((p) => !p)}
                                                className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                            >
                                                {isPlayingMst ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                            </button>
                                        </>
                                    )}
                                    <button
                                        type="button"
                                        onClick={() => resetMst(mstPreset)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        title="Reset"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Sorted Edge Queue Strip */}
                            <div className="flex flex-wrap items-center gap-1.5 mb-2">
                                <span className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8]">Sorted Cables:</span>
                                {curMst.sorted.map((e, i) => {
                                    const isAcc = activeAccepted.includes(e.id);
                                    const isRej = activeRejected.includes(e.id);
                                    const isCur = mstPlayMode === 'auto' && curMst.idx === i;
                                    return (
                                        <button
                                            key={e.id}
                                            type="button"
                                            onClick={() => handlePickEdge(e)}
                                            className={`px-2 py-0.5 rounded-md text-[11px] font-mono font-semibold border transition-all ${
                                                isAcc
                                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : isRej
                                                    ? 'bg-rose-50 border-rose-400 text-rose-700 line-through dark:bg-rose-500/15 dark:text-rose-300'
                                                    : isCur
                                                    ? 'border-[#2DD4BF] ring-1 ring-[#2DD4BF]'
                                                    : 'bg-slate-50 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            } ${mstPlayMode === 'pick' && !isAcc ? 'cursor-pointer hover:border-[#2DD4BF]' : 'cursor-default'}`}
                                        >
                                            ({e.id}: {e.w})
                                        </button>
                                    );
                                })}
                            </div>

                            <svg viewBox="0 0 365 156" className="w-full max-w-[365px] mx-auto select-none">
                                {mstPreset.edges.map((e) => {
                                    const nu = mstPreset.nodes.find((n) => n.id === e.u);
                                    const nv = mstPreset.nodes.find((n) => n.id === e.v);
                                    const isAcc = activeAccepted.includes(e.id);
                                    const isRej = activeRejected.includes(e.id);
                                    const isCur = mstPlayMode === 'auto' && curMst.sorted[curMst.idx]?.id === e.id;
                                    const stroke = isAcc ? '#10B981' : isRej ? '#F43F5E' : isCur ? '#2DD4BF' : 'currentColor';
                                    return (
                                        <g
                                            key={e.id}
                                            onClick={() => handlePickEdge(e)}
                                            className={mstPlayMode === 'pick' ? 'cursor-pointer' : ''}
                                        >
                                            <line
                                                x1={nu.x}
                                                y1={nu.y}
                                                x2={nv.x}
                                                y2={nv.y}
                                                stroke={stroke}
                                                strokeOpacity={isAcc || isRej || isCur ? 1 : 0.3}
                                                strokeDasharray={isRej ? '4 3' : undefined}
                                                strokeWidth={isAcc ? '3.5' : isCur ? '3' : '2'}
                                            />
                                            <circle cx={(nu.x + nv.x) / 2} cy={(nu.y + nv.y) / 2} r="8" fill="#0D181B" />
                                            <text
                                                x={(nu.x + nv.x) / 2}
                                                y={(nu.y + nv.y) / 2 + 3.5}
                                                textAnchor="middle"
                                                fontSize="9.5"
                                                fontFamily="monospace"
                                                fontWeight="bold"
                                                fill={isAcc ? '#34D399' : isRej ? '#FB7185' : '#F8FAFC'}
                                            >
                                                {e.w}
                                            </text>
                                        </g>
                                    );
                                })}
                                {mstPreset.nodes.map((n, idx) => {
                                    const boss = activeFind(n.id);
                                    const bossIdx = mstPreset.nodes.findIndex((x) => x.id === boss);
                                    const color = TEAM_COLORS[(bossIdx >= 0 ? bossIdx : idx) % TEAM_COLORS.length];
                                    return (
                                        <g key={n.id}>
                                            <circle cx={n.x} cy={n.y} r="15" fill={color} stroke="#F8FAFC" strokeWidth="2" />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="bold">
                                                {n.id}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>

                            <div className="flex flex-wrap items-center justify-between gap-2 mt-2">
                                <span className="text-xs font-mono font-bold px-2.5 py-1 rounded-lg bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]">
                                    Total Cost: {activeCost} | Cables: {activeAccepted.length}/{mstPreset.nodes.length - 1}
                                </span>
                                <span
                                    className={`text-xs font-mono font-semibold px-2.5 py-1 rounded-lg border ${
                                        (mstPlayMode === 'auto' && curMst.status === 'skipped') ||
                                        (mstPlayMode === 'pick' && pickBanner.tone === 'err')
                                            ? 'border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300'
                                            : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                    }`}
                                >
                                    {mstPlayMode === 'pick' ? pickBanner.text : curMst.msg}
                                </span>
                            </div>
                        </div>
                    )}

                    {activeTab === 'dsu' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <select
                                        value={unionU}
                                        onChange={(e) => setUnionU(Number(e.target.value))}
                                        className="px-2 py-1 rounded-lg text-xs font-mono border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    >
                                        {[0, 1, 2, 3, 4, 5].map((n) => (
                                            <option key={n} value={n}>{n}</option>
                                        ))}
                                    </select>
                                    <select
                                        value={unionV}
                                        onChange={(e) => setUnionV(Number(e.target.value))}
                                        className="px-2 py-1 rounded-lg text-xs font-mono border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    >
                                        {[0, 1, 2, 3, 4, 5].map((n) => (
                                            <option key={n} value={n}>{n}</option>
                                        ))}
                                    </select>
                                    <button
                                        type="button"
                                        onClick={() => handleDsuUnion()}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Union({unionU}, {unionV})
                                    </button>
                                    <select
                                        value={findTarget}
                                        onChange={(e) => setFindTarget(Number(e.target.value))}
                                        className="px-2 py-1 rounded-lg text-xs font-mono border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    >
                                        {[0, 1, 2, 3, 4, 5].map((n) => (
                                            <option key={n} value={n}>{n}</option>
                                        ))}
                                    </select>
                                    <button
                                        type="button"
                                        onClick={handleDsuFind}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold border border-[#134E4A] text-[#134E4A] dark:border-[#2DD4BF] dark:text-[#2DD4BF]"
                                    >
                                        Find({findTarget})
                                    </button>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={buildTallChainPreset}
                                        className="px-2 py-1 rounded-lg text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-300 dark:bg-amber-500/15 dark:text-amber-300 dark:border-amber-500/40"
                                    >
                                        Tall Chain Demo
                                    </button>
                                    <button
                                        type="button"
                                        onClick={resetDsu}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        title="Reset"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Mini-Tree SVG showing Crown Bosses & Parent Pointers */}
                            {(() => {
                                const depthOf = (x) => {
                                    let d = 0;
                                    let cur = x;
                                    while (dsuParent[cur] !== cur && d < 6) {
                                        cur = dsuParent[cur];
                                        d += 1;
                                    }
                                    return d;
                                };
                                const coords = [0, 1, 2, 3, 4, 5].map((i) => ({
                                    id: i,
                                    x: 36 + i * 58,
                                    y: 32 + depthOf(i) * 34,
                                    isBoss: dsuParent[i] === i,
                                    boss: findRootPure(dsuParent, i),
                                }));
                                return (
                                    <svg viewBox="0 0 365 150" className="w-full max-w-[365px] mx-auto select-none">
                                        {coords.map((c) => {
                                            if (c.isBoss) return null;
                                            const par = coords[dsuParent[c.id]];
                                            const comp = compressedNodes.includes(c.id);
                                            return (
                                                <line
                                                    key={`edge-${c.id}`}
                                                    x1={c.x}
                                                    y1={c.y}
                                                    x2={par.x}
                                                    y2={par.y}
                                                    stroke={comp ? '#2DD4BF' : '#94A3B8'}
                                                    strokeWidth={comp ? '3' : '2'}
                                                    strokeDasharray={comp ? undefined : '4 2'}
                                                />
                                            );
                                        })}
                                        {coords.map((c) => {
                                            const color = TEAM_COLORS[c.boss % TEAM_COLORS.length];
                                            const comp = compressedNodes.includes(c.id);
                                            return (
                                                <g key={`node-${c.id}`}>
                                                    {c.isBoss && (
                                                        <text x={c.x} y={c.y - 17} textAnchor="middle" fontSize="10" fill="#F59E0B" fontWeight="bold">
                                                            BOSS
                                                        </text>
                                                    )}
                                                    <circle
                                                        cx={c.x}
                                                        cy={c.y}
                                                        r="14"
                                                        fill={color}
                                                        stroke={comp ? '#2DD4BF' : '#F8FAFC'}
                                                        strokeWidth={comp ? '3' : '2'}
                                                    />
                                                    <text x={c.x} y={c.y + 4} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="bold">
                                                        {c.id}
                                                    </text>
                                                    {comp && (
                                                        <text x={c.x} y={c.y + 24} textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="#10B981" fontWeight="bold">
                                                            Compressed!
                                                        </text>
                                                    )}
                                                </g>
                                            );
                                        })}
                                    </svg>
                                );
                            })()}

                            {/* Live parent[] and rank[] arrays */}
                            <div className="grid grid-cols-2 gap-2 mt-2 text-xs font-mono">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] px-2.5 py-1.5">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">parent[]: </span>
                                    <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">[{dsuParent.join(', ')}]</span>
                                </div>
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] px-2.5 py-1.5">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">rank[]: </span>
                                    <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">[{dsuRank.join(', ')}]</span>
                                </div>
                            </div>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold flex items-center gap-1.5">
                                <Crown className="w-3.5 h-3.5 shrink-0" />
                                <span>{dsuMsg}</span>
                            </div>
                        </div>
                    )}

                    {activeTab === 'bridges' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {BRIDGE_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setBridgePreset(p);
                                                setBridgeStep(0);
                                                setIsPlayingBridge(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                bridgePreset.id === p.id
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
                                            const next = bridgeStep >= bridgeTrace.length - 1 ? 0 : bridgeStep + 1;
                                            setBridgeStep(next);
                                            appendTrace(bridgeTrace[next].msg);
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({bridgeStep + 1}/{bridgeTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingBridge((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingBridge ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingBridge(false);
                                            setBridgeStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <svg viewBox="0 0 365 156" className="w-full max-w-[365px] mx-auto select-none">
                                {bridgePreset.edges.map(([u, v]) => {
                                    const nu = bridgePreset.nodes.find((n) => n.id === u);
                                    const nv = bridgePreset.nodes.find((n) => n.id === v);
                                    const key = `${Math.min(u, v)}-${Math.max(u, v)}`;
                                    const isBr = curBridge.bridges.includes(key);
                                    const isSafe = curBridge.safeEdges.includes(key);
                                    const isAct = curBridge.activeEdge === key;
                                    const stroke = isBr ? '#F43F5E' : isSafe ? '#10B981' : isAct ? '#2DD4BF' : 'currentColor';
                                    return (
                                        <g key={key}>
                                            <line
                                                x1={nu.x}
                                                y1={nu.y}
                                                x2={nv.x}
                                                y2={nv.y}
                                                stroke={stroke}
                                                strokeOpacity={isBr || isSafe || isAct ? 1 : 0.35}
                                                strokeWidth={isBr ? '4' : isSafe || isAct ? '3' : '2'}
                                            />
                                            {isBr && (
                                                <text
                                                    x={(nu.x + nv.x) / 2}
                                                    y={(nu.y + nv.y) / 2 - 7}
                                                    textAnchor="middle"
                                                    fontSize="8.5"
                                                    fontFamily="monospace"
                                                    fontWeight="bold"
                                                    fill="#F43F5E"
                                                >
                                                    FRAGILE BRIDGE!
                                                </text>
                                            )}
                                        </g>
                                    );
                                })}
                                {bridgePreset.nodes.map((n) => {
                                    const d = curBridge.disc[n.id];
                                    const l = curBridge.low[n.id];
                                    const isAct = curBridge.activeNode === n.id;
                                    return (
                                        <g key={n.id}>
                                            <circle
                                                cx={n.x}
                                                cy={n.y}
                                                r="15"
                                                fill={isAct ? '#134E4A' : d !== -1 ? '#047857' : '#0D181B'}
                                                stroke={isAct ? '#2DD4BF' : '#94A3B8'}
                                                strokeWidth="2"
                                            />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="bold">
                                                {n.id}
                                            </text>
                                            <text x={n.x} y={n.y + 26} textAnchor="middle" fontSize="8.5" fontFamily="monospace" fill="currentColor" opacity="0.85">
                                                {d === -1 ? '-/-' : `d:${d} l:${l}`}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>

                            <div
                                className={`mt-2 rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curBridge.line === 7
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                Bridges Found: {curBridge.bridges.length} | {curBridge.msg}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Concept</th>
                                    <th className="px-3 py-1.5 font-semibold">Core Rule &amp; Complexity</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.topic}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.topic}</td>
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
