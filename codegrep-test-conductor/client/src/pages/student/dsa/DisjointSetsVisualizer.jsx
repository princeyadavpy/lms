import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    AlertTriangle,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Crown,
    Gauge,
    GitBranch,
    HelpCircle,
    Link2,
    Pause,
    Play,
    RotateCcw,
    SkipBack,
    SkipForward,
    Sparkles,
    Terminal,
    Users,
    XCircle
} from 'lucide-react';

const RACE_SEQUENCE = [
    { op: 'union', u: 0, v: 1, label: 'union(0, 1)' },
    { op: 'union', u: 1, v: 2, label: 'union(1, 2)' },
    { op: 'union', u: 2, v: 3, label: 'union(2, 3)' },
    { op: 'union', u: 3, v: 4, label: 'union(3, 4)' },
    { op: 'union', u: 4, v: 5, label: 'union(4, 5)' },
    { op: 'find', x: 5, label: '1st find(5)' },
    { op: 'find', x: 5, label: '2nd find(5)' }
];

const SOCIAL_NODES = [
    { id: 0, label: 'P0', x: 60, y: 55 },
    { id: 1, label: 'P1', x: 185, y: 35 },
    { id: 2, label: 'P2', x: 310, y: 55 },
    { id: 3, label: 'P3', x: 60, y: 170 },
    { id: 4, label: 'P4', x: 185, y: 130 },
    { id: 5, label: 'P5', x: 310, y: 170 },
    { id: 6, label: 'P6', x: 185, y: 215 }
];

const SOCIAL_EDGES = [
    { id: '0-1', u: 0, v: 1 },
    { id: '1-2', u: 1, v: 2 },
    { id: '0-3', u: 0, v: 3 },
    { id: '1-4', u: 1, v: 4 },
    { id: '3-4', u: 3, v: 4 },
    { id: '2-5', u: 2, v: 5 },
    { id: '4-5', u: 4, v: 5 },
    { id: '3-6', u: 3, v: 6 },
    { id: '4-6', u: 4, v: 6 }
];

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const DSU_SNIPPETS = {
    cpp: [
        { tag: 'makeset', text: 'iota(parent.begin(), parent.end(), 0); // makeSet(n)' },
        { tag: 'find', text: 'if (parent[x] == x) return x; return parent[x] = find(parent[x]);' },
        { tag: 'cycle', text: 'if (rx == ry) return false; // Same-set / Cycle detected!' },
        { tag: 'union-rank', text: 'if (rank[rx] < rank[ry]) swap(rx, ry); parent[ry] = rx; if (rank[rx] == rank[ry]) rank[rx]++;' },
        { tag: 'components', text: 'components--; // Track active disjoint sets count' }
    ],
    python: [
        { tag: 'makeset', text: 'parent = list(range(n)); rank = [0] * n  # makeSet(n)' },
        { tag: 'find', text: 'if parent[x] != x: parent[x] = find(parent[x])\nreturn parent[x]' },
        { tag: 'cycle', text: 'if rx == ry: return False  # Same-set / Cycle detected!' },
        { tag: 'union-rank', text: 'if rank[rx] < rank[ry]: rx, ry = ry, rx\nparent[ry] = rx\nif rank[rx] == rank[ry]: rank[rx] += 1' },
        { tag: 'components', text: 'components -= 1  # Track active disjoint sets' }
    ],
    js: [
        { tag: 'makeset', text: 'const parent = Array.from({ length: n }, (_, i) => i); // makeSet(n)' },
        { tag: 'find', text: 'if (parent[x] === x) return x; return (parent[x] = find(parent[x]));' },
        { tag: 'cycle', text: 'if (rx === ry) return false; // Same-set / Cycle detected!' },
        { tag: 'union-rank', text: 'if (rank[rx] < rank[ry]) [rx, ry] = [ry, rx]; parent[ry] = rx; if (rank[rx] === rank[ry]) rank[rx]++;' },
        { tag: 'components', text: 'components--; // Track active disjoint sets count' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'iota(parent.begin(), parent.end(), 0);',
        meaning: 'makeSet(n) initializing each element as its own root captain.'
    },
    {
        code: 'if (parent[x] == x) return x; return parent[x] = find(parent[x]);',
        meaning: 'Recursive find(x) with Path Compression flattening nodes onto the root.'
    },
    {
        code: 'if (rx == ry) return false;',
        meaning: 'Same-set / Cycle check: both elements already share a Team Captain.'
    },
    {
        code: 'if (rank[rx] < rank[ry]) swap(rx, ry); parent[ry] = rx; if (rank[rx] == rank[ry]) rank[rx]++;',
        meaning: 'Union by Rank attaching the shorter tree under the taller captain.'
    },
    {
        code: 'components--;',
        meaning: 'Tracks active disjoint sets count dropping from N toward 1.'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'How do you recognize a Set Leader (Root Captain) inside the parent[] array?',
        options: [
            'parent[i] == -1',
            'parent[i] == i (the element points to itself!)',
            'parent[i] == 0'
        ],
        correctIdx: 1,
        explanation: 'Initially makeSet(n) sets parent[i] = i, so every root points to itself until merged under another captain.'
    },
    {
        question: 'What are the two optimizations that give Disjoint Set Union O(α(N)) ≈ O(1) amortized time?',
        options: [
            'Path Compression (in find) + Union by Rank / Size (in union)',
            'Bubble Sort + Binary Search',
            'Adjacency Matrix + BFS'
        ],
        correctIdx: 0,
        explanation: 'Union by Rank keeps trees shallow, and Path Compression flattens visited paths directly onto the root!'
    },
    {
        question: 'When adding an undirected edge (u, v), how does DSU detect a cycle in O(1) time?',
        options: [
            'By checking if find(u) == find(v) before merging',
            'By running DFS from u to v',
            'By checking if u + v is even'
        ],
        correctIdx: 0,
        explanation: 'If find(u) == find(v), u and v are already in the same connected component, so adding (u, v) closes a cycle!'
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
    const lines = DSU_SNIPPETS[codeLang] || DSU_SNIPPETS.cpp;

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

function buildRaceSteps() {
    const naiveP = [0, 1, 2, 3, 4, 5];
    const optP = [0, 1, 2, 3, 4, 5];
    const optR = [0, 0, 0, 0, 0, 0];
    let naiveHops = 0;
    let optHops = 0;

    const naiveFind = (x) => {
        let cur = x;
        while (naiveP[cur] !== cur) {
            naiveHops += 1;
            cur = naiveP[cur];
        }
        return cur;
    };

    const optFind = (x) => {
        if (optP[x] === x) return x;
        optHops += 1;
        optP[x] = optFind(optP[x]);
        return optP[x];
    };

    const steps = [
        {
            opLabel: 'makeSet(6)',
            naiveP: [...naiveP],
            optP: [...optP],
            naiveHops: 0,
            optHops: 0,
            tag: 'makeset',
            bubble: 'Both start with 6 isolated nodes (0..5).'
        }
    ];

    RACE_SEQUENCE.forEach(item => {
        if (item.op === 'union') {
            // Naive attaches first root under second root to create worst-case chain
            const nru = naiveFind(item.u);
            const nrv = naiveFind(item.v);
            if (nru !== nrv) naiveP[nru] = nrv;

            const oru = optFind(item.u);
            const orv = optFind(item.v);
            if (oru !== orv) {
                if (optR[oru] < optR[orv]) optP[oru] = orv;
                else if (optR[orv] < optR[oru]) optP[orv] = oru;
                else {
                    optP[orv] = oru;
                    optR[oru] += 1;
                }
            }
            steps.push({
                opLabel: item.label,
                naiveP: [...naiveP],
                optP: [...optP],
                naiveHops,
                optHops,
                tag: 'union-rank',
                bubble: `${item.label}: Naive builds a deeper chain, while Union by Rank keeps the tree balanced!`
            });
        } else {
            const beforeN = naiveHops;
            const beforeO = optHops;
            naiveFind(item.x);
            optFind(item.x);
            steps.push({
                opLabel: item.label,
                naiveP: [...naiveP],
                optP: [...optP],
                naiveHops,
                optHops,
                tag: 'find',
                bubble: `${item.label}: Naive took ${naiveHops - beforeN} hops! Optimized took ${optHops - beforeO} hop(s) thanks to Path Compression + Rank!`
            });
        }
    });

    return steps;
}

export default function DisjointSetsVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1: Team Captains & Parent Array
    const [parent, setParent] = useState([0, 1, 2, 3, 4, 5, 6, 7]);
    const [size, setSize] = useState([1, 1, 1, 1, 1, 1, 1, 1]);
    const [xNode, setXNode] = useState(0);
    const [yNode, setYNode] = useState(1);
    const [walkTrail, setWalkTrail] = useState([]);
    const [sec1Status, setSec1Status] = useState('idle'); // 'idle' | 'ok' | 'cycle'
    const [sec1Tag, setSec1Tag] = useState('makeset');
    const [sec1Msg, setSec1Msg] = useState('8 players (0..7) initialized via makeSet(8). Everyone is their own captain!');

    // Section 2: Naive vs Optimized Race
    const raceSteps = useMemo(() => buildRaceSteps(), []);
    const [raceIdx, setRaceIdx] = useState(0);
    const [racePlaying, setRacePlaying] = useState(false);
    const [raceSpeed, setRaceSpeed] = useState(1);

    // Section 3: Social Friends & Cycle-Detector Game
    const [socialEdges, setSocialEdges] = useState([]);
    const [socialParent, setSocialParent] = useState([0, 1, 2, 3, 4, 5, 6]);
    const [socialGroups, setSocialGroups] = useState(7);
    const [socialStatus, setSocialStatus] = useState('idle');
    const [socialMsg, setSocialMsg] = useState('Click any dashed bridge to connect two friends via union(u, v)!');
    const [queryA, setQueryA] = useState(0);
    const [queryB, setQueryB] = useState(4);
    const [queryResult, setQueryResult] = useState('');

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

    const componentsCount = useMemo(
        () => parent.filter((p, i) => p === i).length,
        [parent]
    );
    const maxTeamSize = useMemo(() => Math.max(...size), [size]);

    const handleUnionSec1 = () => {
        const p = [...parent];
        const s = [...size];
        const findCompress = (node) => {
            if (p[node] === node) return node;
            p[node] = findCompress(p[node]);
            return p[node];
        };
        const rx = findCompress(xNode);
        const ry = findCompress(yNode);
        if (rx === ry) {
            setWalkTrail([xNode, yNode]);
            setSec1Status('cycle');
            setSec1Tag('cycle');
            setSec1Msg(`union(${xNode}, ${yNode}): Already teammates under Captain ${rx}! Cycle / redundant merge!`);
            return;
        }
        if (s[rx] < s[ry]) {
            p[rx] = ry;
            s[ry] += s[rx];
        } else {
            p[ry] = rx;
            s[rx] += s[ry];
        }
        setParent(p);
        setSize(s);
        setWalkTrail([xNode, yNode]);
        setSec1Status('ok');
        setSec1Tag('union-rank');
        setSec1Msg(`union(${xNode}, ${yNode}): Merged under Captain ${s[rx] >= s[ry] ? rx : ry}! Active disjoint sets = ${p.filter((v, i) => v === i).length}.`);
        onLog?.(`DSU union(${xNode}, ${yNode})`);
    };

    const handleFindSec1 = (target) => {
        const p = [...parent];
        const trail = [];
        let cur = target;
        while (p[cur] !== cur) {
            trail.push(cur);
            cur = p[cur];
        }
        trail.push(cur);
        trail.forEach(n => {
            if (n !== cur) p[n] = cur;
        });
        setParent(p);
        setWalkTrail(trail);
        setSec1Status('ok');
        setSec1Tag('find');
        setSec1Msg(`find(${target}) climbed [${trail.join(' -> ')}] -> Captain ${cur} (Path Compressed!).`);
    };

    const handleIsSameSet = () => {
        const findR = (n) => {
            let cur = n;
            while (parent[cur] !== cur) cur = parent[cur];
            return cur;
        };
        const rx = findR(xNode);
        const ry = findR(yNode);
        setWalkTrail([xNode, yNode]);
        setSec1Status(rx === ry ? 'ok' : 'idle');
        setSec1Tag('cycle');
        setSec1Msg(`isSameSet(${xNode}, ${yNode}) = ${rx === ry ? 'TRUE' : 'FALSE'} (Captains: ${rx} vs ${ry}).`);
    };

    const handleSocialEdgeClick = (edge) => {
        if (socialEdges.includes(edge.id)) return;
        const p = [...socialParent];
        const findR = (x) => (p[x] === x ? x : findR(p[x]));
        const ru = findR(edge.u);
        const rv = findR(edge.v);
        if (ru === rv) {
            setSocialStatus('cycle');
            setSocialMsg(`CYCLE DETECTED! ${edge.u} and ${edge.v} are already in the same friend group (Captain ${ru})!`);
            return;
        }
        p[rv] = ru;
        setSocialParent(p);
        setSocialEdges(prev => [...prev, edge.id]);
        setSocialGroups(g => g - 1);
        setSocialStatus('ok');
        setSocialMsg(`Connected P${edge.u} & P${edge.v}! Isolated groups dropped to ${socialGroups - 1}.`);
    };

    const handleCheckConnected = () => {
        const findR = (x) => (socialParent[x] === x ? x : findR(socialParent[x]));
        const same = findR(queryA) === findR(queryB);
        setQueryResult(same ? `connected(P${queryA}, P${queryB}) = TRUE (O(1)!)` : `connected(P${queryA}, P${queryB}) = FALSE`);
    };

    const raceCurrent = raceSteps[Math.min(raceIdx, raceSteps.length - 1)] || raceSteps[0];

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'Team Captains & Parent Array',
            subtitle: 'makeSet, find & union Sync',
            icon: Users
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'Naive O(N) vs. Optimized O(1) Race',
            subtitle: 'Path Compression + Union by Rank',
            icon: Gauge
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'Social Friends & Cycle Detector',
            subtitle: 'Components & Undirected Cycles',
            icon: Link2
        }
    ];

    return (
        <div className="bg-[#F8FAFC] rounded-3xl p-4 sm:p-6 border border-[#E2E8F0] space-y-6 text-[#0F172A]">
            {/* Light Header */}
            <div className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#99F6E4] text-[#0F766E] text-xs font-bold">
                        <Sparkles size={13} />
                        Module 7.11 • Disjoint Sets (Union-Find)
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                        Track Non-Overlapping Teams &amp; Detect Cycles in Near-O(1) Time!
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed">
                        <JargonTip
                            term="Disjoint Sets"
                            meaning="Mutually exclusive, non-overlapping groups where every member belongs to exactly one team."
                        />{' '}
                        identify each team by its{' '}
                        <JargonTip
                            term="Representative / Root parent[x] == x"
                            meaning="The single Team Captain at the top of the upward-pointing tree."
                        />{' '}
                        and run in{' '}
                        <JargonTip
                            term="Inverse Ackermann O(α(N))"
                            meaning="With Path Compression + Union by Rank/Size, find() and union() take <= 5 operations for any realistic N."
                        />.
                    </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs space-y-1">
                    <div className="text-[#475569] font-bold">DSU Speed Snapshot</div>
                    <div className="font-mono text-[#047857] font-bold">makeSet: O(N)</div>
                    <div className="font-mono text-[#1D4ED8] font-bold">find / union: O(α(N)) ≈ O(1)</div>
                    <div className="font-mono text-[#134E4A] font-bold">Space: O(N) parent[]</div>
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
                            onClick={() => { setActiveSection(sec.id); setRacePlaying(false); }}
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

            {/* SECTION 1: TEAM CAPTAINS & PARENT ARRAY */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    1. Dual Visual Forest + <code className="font-mono">parent[]</code> &amp; <code className="font-mono">size[]</code> Sync
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Practice <code className="font-mono">makeSet</code>, <code className="font-mono">find</code>, <code className="font-mono">union</code>, and <code className="font-mono">isSameSet</code>!
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2 text-xs font-bold">
                                <span className="px-2.5 py-1 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857]">
                                    Disjoint Sets: {componentsCount}
                                </span>
                                <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8]">
                                    Largest Team: {maxTeamSize}
                                </span>
                            </div>
                        </div>

                        {/* Interactive Controls */}
                        <div className="flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold">
                            <span>x:</span>
                            <select value={xNode} onChange={(e) => setXNode(Number(e.target.value))} className="px-2 py-1 rounded-lg border border-[#CBD5E1] bg-white">
                                {[0, 1, 2, 3, 4, 5, 6, 7].map(n => <option key={n} value={n}>{n}</option>)}
                            </select>
                            <span>y:</span>
                            <select value={yNode} onChange={(e) => setYNode(Number(e.target.value))} className="px-2 py-1 rounded-lg border border-[#CBD5E1] bg-white">
                                {[0, 1, 2, 3, 4, 5, 6, 7].map(n => <option key={n} value={n}>{n}</option>)}
                            </select>
                            <button type="button" onClick={handleUnionSec1} className="px-3 py-1.5 rounded-xl bg-[#134E4A] text-white font-bold">
                                union({xNode}, {yNode})
                            </button>
                            <button type="button" onClick={() => handleFindSec1(xNode)} className="px-3 py-1.5 rounded-xl bg-[#EFF6FF] border border-[#1D4ED8] text-[#1D4ED8] font-bold">
                                find({xNode})
                            </button>
                            <button type="button" onClick={handleIsSameSet} className="px-3 py-1.5 rounded-xl bg-white border border-[#CBD5E1] text-[#0F172A] font-bold">
                                isSameSet({xNode}, {yNode})
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setParent([0, 1, 2, 3, 4, 5, 6, 7]);
                                    setSize([1, 1, 1, 1, 1, 1, 1, 1]);
                                    setWalkTrail([]);
                                    setSec1Status('idle');
                                    setSec1Tag('makeset');
                                    setSec1Msg('Reset via makeSet(8)!');
                                }}
                                className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0]"
                            >
                                <RotateCcw size={13} />
                            </button>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div className="lg:col-span-6 p-4 rounded-2xl bg-white border border-[#E2E8F0]">
                                <div className="text-xs font-extrabold text-[#0F172A] mb-3">Upward Parent-Pointer Forest</div>
                                <div className="grid grid-cols-4 gap-2.5">
                                    {parent.map((p, i) => {
                                        const isCap = p === i;
                                        const inTrail = walkTrail.includes(i);
                                        return (
                                            <div
                                                key={`pf-${i}`}
                                                className={`p-2.5 rounded-xl border-2 text-center space-y-0.5 ${
                                                    inTrail
                                                        ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]'
                                                        : isCap
                                                            ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                                            : 'bg-white border-[#CBD5E1] text-[#0F172A]'
                                                }`}
                                            >
                                                <div className="text-xs font-extrabold flex items-center justify-center gap-1">
                                                    {isCap && <Crown size={11} />} {i}
                                                </div>
                                                <div className="text-[10px] font-mono">
                                                    {isCap ? 'Captain' : `-> ${p}`}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>

                            <div className="lg:col-span-6 p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                                <div className="text-xs font-extrabold text-[#0F172A]">Live parent[] &amp; size[] Arrays</div>
                                <div className="grid grid-cols-8 gap-1 text-center font-mono text-xs">
                                    {parent.map((p, i) => (
                                        <div key={`p1-${i}`} className="p-1.5 rounded-lg bg-white border border-[#CBD5E1]">
                                            <div className="text-[9px] text-[#475569]">p[{i}]</div>
                                            <div className="font-extrabold text-[#134E4A]">{p}</div>
                                        </div>
                                    ))}
                                </div>
                                <div className="grid grid-cols-8 gap-1 text-center font-mono text-xs">
                                    {size.map((sz, i) => (
                                        <div key={`s1-${i}`} className="p-1.5 rounded-lg bg-white border border-[#CBD5E1]">
                                            <div className="text-[9px] text-[#475569]">s[{i}]</div>
                                            <div className="font-extrabold text-[#1D4ED8]">{sz}</div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className={`p-3 rounded-xl border text-xs font-bold ${
                            sec1Status === 'cycle'
                                ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                                : sec1Status === 'ok'
                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A]'
                        }`}>
                            {sec1Msg}
                        </div>

                        <ReferenceCodeCard
                            title="DSU Core Operations"
                            badge={`Sets = ${componentsCount}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={sec1Tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => setActiveSection(2)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 2: NAIVE VS OPTIMIZED RACE */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    2. Naive Chain O(N) vs. Path Compression + Union by Rank O(1) Race
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Watch{' '}
                                    <JargonTip
                                        term="Path Compression"
                                        meaning="Snaps every node visited during find(x) straight onto the root captain."
                                    />{' '}
                                    and{' '}
                                    <JargonTip
                                        term="Union by Rank vs. Union by Size"
                                        meaning="Attaches the shorter/smaller tree under the taller/larger root so height stays <= log2(N)."
                                    />!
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

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 rounded-2xl bg-[#FFF1F2] border border-[#FECDD3] space-y-2">
                                <div className="flex justify-between text-xs font-extrabold text-[#BE123C]">
                                    <span>Naive Union-Find (O(N) Chain)</span>
                                    <span className="font-mono">Total Hops: {raceCurrent.naiveHops}</span>
                                </div>
                                <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                                    {raceCurrent.naiveP.map((p, i) => (
                                        <span key={`np-${i}`} className="px-2 py-1 rounded bg-white border border-[#FECDD3] text-[#BE123C] font-bold">
                                            {i}-&gt;{p}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="p-4 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] space-y-2">
                                <div className="flex justify-between text-xs font-extrabold text-[#047857]">
                                    <span>Optimized DSU (Rank + Compression)</span>
                                    <span className="font-mono">Total Hops: {raceCurrent.optHops}</span>
                                </div>
                                <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                                    {raceCurrent.optP.map((p, i) => (
                                        <span key={`op-${i}`} className="px-2 py-1 rounded bg-white border border-[#A7F3D0] text-[#047857] font-bold">
                                            {i}-&gt;{p}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]">
                            <span className="px-2 py-0.5 rounded bg-[#134E4A] text-white text-[10px] font-extrabold mr-2">{raceCurrent.opLabel}</span>
                            {raceCurrent.bubble}
                        </div>

                        <ReferenceCodeCard
                            title="Path Compression & Union by Rank"
                            badge={`Step ${raceIdx + 1}/${raceSteps.length}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={raceCurrent.tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => { setActiveSection(3); setRacePlaying(false); }} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 3: SOCIAL FRIENDS & CYCLE DETECTOR */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    3. Live Social Friends &amp; Cycle-Detector Game
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Click any dashed bridge to run <code className="font-mono">union(u, v)</code> and watch{' '}
                                    <JargonTip
                                        term="Undirected Cycle Detection"
                                        meaning="If find(u) == find(v) before adding an undirected edge, that edge forms a cycle!"
                                    />.
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <span className="px-3 py-1 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] text-xs font-extrabold">
                                    Isolated Groups: {socialGroups}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSocialEdges([]);
                                        setSocialParent([0, 1, 2, 3, 4, 5, 6]);
                                        setSocialGroups(7);
                                        setSocialStatus('idle');
                                        setSocialMsg('Reset to 7 isolated people.');
                                        setQueryResult('');
                                    }}
                                    className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold"
                                >
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <svg viewBox="0 0 380 245" className="w-full max-w-[400px] mx-auto select-none">
                                {SOCIAL_EDGES.map(edge => {
                                    const nu = SOCIAL_NODES[edge.u];
                                    const nv = SOCIAL_NODES[edge.v];
                                    const active = socialEdges.includes(edge.id);
                                    return (
                                        <line
                                            key={edge.id}
                                            x1={nu.x}
                                            y1={nu.y}
                                            x2={nv.x}
                                            y2={nv.y}
                                            onClick={() => handleSocialEdgeClick(edge)}
                                            stroke={active ? '#047857' : '#94A3B8'}
                                            strokeWidth={active ? 4 : 3}
                                            strokeDasharray={active ? undefined : '5 4'}
                                            className="cursor-pointer"
                                        />
                                    );
                                })}
                                {SOCIAL_NODES.map(n => (
                                    <g key={n.id}>
                                        <circle cx={n.x} cy={n.y} r={18} fill="#FFFFFF" stroke="#134E4A" strokeWidth={2.5} />
                                        <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill="#0F172A">{n.label}</text>
                                    </g>
                                ))}
                            </svg>
                        </div>

                        <div className={`p-3 rounded-xl border text-xs font-bold ${
                            socialStatus === 'cycle'
                                ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                                : socialStatus === 'ok'
                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A]'
                        }`}>
                            {socialMsg}
                        </div>

                        {/* O(1) Connectivity Query */}
                        <div className="flex flex-wrap items-center gap-2 p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold">
                            <span>Check connected(</span>
                            <select value={queryA} onChange={(e) => setQueryA(Number(e.target.value))} className="px-2 py-1 rounded border border-[#CBD5E1] bg-white">
                                {SOCIAL_NODES.map(n => <option key={n.id} value={n.id}>{n.label}</option>)}
                            </select>
                            <span>,</span>
                            <select value={queryB} onChange={(e) => setQueryB(Number(e.target.value))} className="px-2 py-1 rounded border border-[#CBD5E1] bg-white">
                                {SOCIAL_NODES.map(n => <option key={n.id} value={n.id}>{n.label}</option>)}
                            </select>
                            <span>)</span>
                            <button type="button" onClick={handleCheckConnected} className="px-3 py-1 rounded-lg bg-[#134E4A] text-white font-bold">
                                Query O(1)
                            </button>
                            {queryResult && <span className="text-[#1D4ED8] font-mono">{queryResult}</span>}
                        </div>

                        <ReferenceCodeCard
                            title="Cycle Detection & Component Count"
                            badge={`Groups = ${socialGroups}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={socialStatus === 'cycle' ? 'cycle' : 'components'}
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
                    Check Your Understanding (Module 7.11 Disjoint Sets Mini-Quiz)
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
