import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    AlertTriangle,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    FastForward,
    HelpCircle,
    Pause,
    Plane,
    Play,
    RotateCcw,
    SkipBack,
    SkipForward,
    Sparkles,
    Terminal,
    XCircle
} from 'lucide-react';

const FW_NODES = [
    { id: 0, label: '0', x: 65, y: 50 },
    { id: 1, label: '1', x: 255, y: 50 },
    { id: 2, label: '2', x: 255, y: 175 },
    { id: 3, label: '3', x: 65, y: 175 }
];

const FW_DEFAULT_EDGES = [
    { u: 0, v: 1, w: 3 },
    { u: 1, v: 3, w: 2 },
    { u: 0, v: 3, w: 9 },
    { u: 1, v: 2, w: 4 },
    { u: 2, v: 0, w: 5 },
    { u: 3, v: 2, w: 1 }
];

const FW_NEG_EDGES = [
    { u: 0, v: 1, w: 2 },
    { u: 1, v: 2, w: -5 },
    { u: 2, v: 0, w: 1 },
    { u: 2, v: 3, w: 4 }
];

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const FW_SNIPPETS = {
    cpp: [
        { tag: 'init', text: 'dist[i][i] = 0; dist[u][v] = w; // Initialize V x V matrix' },
        { tag: 'k-loop', text: 'for (int k = 0; k < V; k++) // Outer stopover hub k' },
        { tag: 'ij-loop', text: '    for (int i = 0; i < V; i++) for (int j = 0; j < V; j++)' },
        { tag: 'relax', text: '        if (dist[i][k] + dist[k][j] < dist[i][j]) { dist[i][j] = dist[i][k] + dist[k][j]; next[i][j] = next[i][k]; }' },
        { tag: 'neg-check', text: 'if (dist[i][i] < 0) hasNegativeCycle = true; // Diagonal check' }
    ],
    python: [
        { tag: 'init', text: 'dist[i][i] = 0; dist[u][v] = w  # Initialize V x V matrix' },
        { tag: 'k-loop', text: 'for k in range(V):  # Outer stopover hub k' },
        { tag: 'ij-loop', text: '    for i in range(V):\n        for j in range(V):' },
        { tag: 'relax', text: '            if dist[i][k] + dist[k][j] < dist[i][j]: dist[i][j] = dist[i][k] + dist[k][j]; nxt[i][j] = nxt[i][k]' },
        { tag: 'neg-check', text: 'if any(dist[i][i] < 0 for i in range(V)): has_neg_cycle = True' }
    ],
    js: [
        { tag: 'init', text: 'dist[i][i] = 0; dist[u][v] = w; // Initialize V x V matrix' },
        { tag: 'k-loop', text: 'for (let k = 0; k < V; k++) // Outer stopover hub k' },
        { tag: 'ij-loop', text: '    for (let i = 0; i < V; i++) for (let j = 0; j < V; j++)' },
        { tag: 'relax', text: '        if (dist[i][k] + dist[k][j] < dist[i][j]) { dist[i][j] = dist[i][k] + dist[k][j]; next[i][j] = next[i][k]; }' },
        { tag: 'neg-check', text: 'if (dist[i][i] < 0) hasNegativeCycle = true; // Diagonal check' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'dist[i][i] = 0; dist[u][v] = w;',
        meaning: 'Initialize V x V distance matrix (0 on diagonal, edge weights, ∞ otherwise).'
    },
    {
        code: 'for (int k = 0; k < V; k++)',
        meaning: 'Outer intermediate stopover vertex loop — MUST be outermost!'
    },
    {
        code: 'for (int i = 0; i < V; i++) for (int j = 0; j < V; j++)',
        meaning: 'Check all (source i, destination j) pairs for stopover k.'
    },
    {
        code: 'if (dist[i][k] + dist[k][j] < dist[i][j]) { ... next[i][j] = next[i][k]; }',
        meaning: 'Layover relaxation & next[i][j] path reconstruction tracking.'
    },
    {
        code: 'if (dist[i][i] < 0) hasNegativeCycle = true;',
        meaning: 'Diagonal negative-cycle check: returning to i with negative cost.'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'In Floyd-Warshall\'s triple nested loop, why MUST `k` (intermediate stopover) be the OUTERMOST loop?',
        options: [
            'Because DP builds solutions using vertices {0..k-1} first before allowing vertex k as a stopover',
            'Because JavaScript requires k before i and j',
            'It does not matter — i, j, k can be in any order'
        ],
        correctIdx: 0,
        explanation: 'Phase k assumes dist[i][k] and dist[k][j] already include optimal paths through {0..k-1}; putting k inside breaks DP optimality!'
    },
    {
        question: 'How does Floyd-Warshall detect a Negative Cycle after finishing?',
        options: [
            'Any cell on the main diagonal becomes negative: dist[i][i] < 0',
            'All cells become Infinity',
            'Row 0 sums to 0'
        ],
        correctIdx: 0,
        explanation: 'A round-trip from i back to i should cost 0; if dist[i][i] < 0, a negative-weight loop exists!'
    },
    {
        question: 'When should you prefer Floyd-Warshall (O(V³)) over running Dijkstra V times (O(V * (V + E) log V))?',
        options: [
            'When V is small/moderate (<= 400), graph is dense, or negative edges (without negative cycles) exist',
            'When V = 1,000,000',
            'When you only need shortest paths from 1 single source'
        ],
        correctIdx: 0,
        explanation: 'Floyd-Warshall shines on small-to-medium dense graphs (V <= 400) and supports negative edges cleanly.'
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
    const lines = FW_SNIPPETS[codeLang] || FW_SNIPPETS.cpp;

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

function buildFloydWarshallTrace(edges) {
    const V = 4;
    const dist = Array.from({ length: V }, (_, i) =>
        Array.from({ length: V }, (__, j) => (i === j ? 0 : Infinity))
    );
    const next = Array.from({ length: V }, () => Array(V).fill(null));

    edges.forEach(({ u, v, w }) => {
        dist[u][v] = w;
        next[u][v] = v;
    });

    const steps = [
        {
            k: null,
            i: null,
            j: null,
            improved: false,
            dist: dist.map(r => [...r]),
            next: next.map(r => [...r]),
            tag: 'init',
            bubble: 'Initialized 4x4 matrix: 0 on diagonal, direct edge weights, and ∞ where no direct flight exists.'
        }
    ];

    for (let k = 0; k < V; k++) {
        for (let i = 0; i < V; i++) {
            for (let j = 0; j < V; j++) {
                if (dist[i][k] !== Infinity && dist[k][j] !== Infinity && dist[i][k] + dist[k][j] < dist[i][j]) {
                    const old = dist[i][j];
                    dist[i][j] = dist[i][k] + dist[k][j];
                    next[i][j] = next[i][k];
                    steps.push({
                        k,
                        i,
                        j,
                        improved: true,
                        dist: dist.map(r => [...r]),
                        next: next.map(r => [...r]),
                        tag: 'relax',
                        bubble: `Checking ${i} -> ${j} via Layover ${k}: dist[${i}][${k}] (${dist[i][k]}) + dist[${k}][${j}] (${dist[k][j]}) = ${dist[i][j]} < old ${old === Infinity ? '∞' : old} -> Updated to ${dist[i][j]}!`
                    });
                } else {
                    steps.push({
                        k,
                        i,
                        j,
                        improved: false,
                        dist: dist.map(r => [...r]),
                        next: next.map(r => [...r]),
                        tag: 'ij-loop',
                        bubble: `Checking ${i} -> ${j} via Layover ${k}: no improvement.`
                    });
                }
            }
        }
    }

    return steps;
}

export default function FloydWarshallVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1: Layover Game
    const [directCost, setDirectCost] = useState(900);
    const [leg1, setLeg1] = useState(300);
    const [leg2, setLeg2] = useState(250);
    const [layoverTested, setLayoverTested] = useState(false);

    // Section 2: 4x4 All-Pairs Matrix Sync
    const fwSteps = useMemo(() => buildFloydWarshallTrace(FW_DEFAULT_EDGES), []);
    const [fwIdx, setFwIdx] = useState(0);
    const [fwPlaying, setFwPlaying] = useState(false);
    const [fwSpeed, setFwSpeed] = useState(1);

    // Section 3: Route Reconstructor + Negative Cycle Radar
    const [useNegGraph, setUseNegGraph] = useState(false);
    const sec3Steps = useMemo(
        () => buildFloydWarshallTrace(useNegGraph ? FW_NEG_EDGES : FW_DEFAULT_EDGES),
        [useNegGraph]
    );
    const sec3Final = sec3Steps[sec3Steps.length - 1];
    const [routePair, setRoutePair] = useState([0, 3]);

    // Quiz
    const [quizAnswers, setQuizAnswers] = useState({});

    useEffect(() => {
        if (!fwPlaying) return undefined;
        if (fwIdx >= fwSteps.length - 1) {
            const t = setTimeout(() => setFwPlaying(false), 0);
            return () => clearTimeout(t);
        }
        const delay = fwSpeed === 4 ? 120 : fwSpeed === 2 ? 280 : 600;
        const timer = setTimeout(() => setFwIdx(i => Math.min(i + 1, fwSteps.length - 1)), delay);
        return () => clearTimeout(timer);
    }, [fwPlaying, fwIdx, fwSteps.length, fwSpeed]);

    const fwCurrent = fwSteps[Math.min(fwIdx, fwSteps.length - 1)] || fwSteps[0];

    const jumpNextK = () => {
        setFwPlaying(false);
        const curK = fwCurrent.k === null ? -1 : fwCurrent.k;
        const targetK = Math.min(3, curK + 1);
        const lastIdxForK = fwSteps.reduce((acc, s, idx) => (s.k === targetK ? idx : acc), fwSteps.length - 1);
        setFwIdx(lastIdxForK);
    };

    const reconstructedRoute = useMemo(() => {
        const [u, v] = routePair;
        if (sec3Final.dist[u][v] === Infinity || sec3Final.next[u][v] === null) return [];
        const path = [u];
        let cur = u;
        let guard = 0;
        while (cur !== v && guard < 6) {
            cur = sec3Final.next[cur][v];
            if (cur === null) break;
            path.push(cur);
            guard += 1;
        }
        return path;
    }, [routePair, sec3Final]);

    const hasNegCycle = useMemo(
        () => [0, 1, 2, 3].some(i => sec3Final.dist[i][i] < 0),
        [sec3Final]
    );

    const layoverSum = Number(leg1) + Number(leg2);
    const layoverWins = layoverSum < Number(directCost);

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'Flight Layover / Stopover k',
            subtitle: 'min(Direct, i->k + k->j) Game',
            icon: Plane
        },
        {
            id: 2,
            badge: '2 of 3',
            title: '4x4 All-Pairs Matrix Machine',
            subtitle: 'Live k -> i -> j Crosshair Sync',
            icon: FastForward
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'Route Finder & Negative Radar',
            subtitle: 'next[i][j] & dist[i][i] < 0',
            icon: AlertTriangle
        }
    ];

    return (
        <div className="bg-[#F8FAFC] rounded-3xl p-4 sm:p-6 border border-[#E2E8F0] space-y-6 text-[#0F172A]">
            {/* Light Header */}
            <div className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#99F6E4] text-[#0F766E] text-xs font-bold">
                        <Sparkles size={13} />
                        Module 7.12 • Floyd-Warshall&apos;s Algorithm (All-Pairs Shortest Path)
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                        Find Every City-to-City Shortest Route via Stopover Hubs!
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed">
                        Solves{' '}
                        <JargonTip
                            term="All-Pairs Shortest Path (APSP)"
                            meaning="Computes shortest distance between EVERY pair (i, j) in one V x V matrix."
                        />{' '}
                        using{' '}
                        <JargonTip
                            term="Intermediate Vertex k (Why Outermost?)"
                            meaning="Phase k tests allowing vertex k as a stopover after {0..k-1} are already solved — so k MUST sit outside i and j."
                        />{' '}
                        in{' '}
                        <JargonTip
                            term="O(V³) Time & O(V²) Space"
                            meaning="Triple nested loop over V vertices; ideal for dense graphs with V <= 400."
                        />.
                    </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs space-y-1">
                    <div className="text-[#475569] font-bold">Floyd-Warshall Snapshot</div>
                    <div className="font-mono text-[#047857] font-bold">Time: O(V³)</div>
                    <div className="font-mono text-[#1D4ED8] font-bold">Space: O(V²)</div>
                    <div className="font-mono text-[#BE123C] font-bold">Neg Cycle: dist[i][i] &lt; 0</div>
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
                            onClick={() => { setActiveSection(sec.id); setFwPlaying(false); }}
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

            {/* SECTION 1: FLIGHT LAYOVER GAME */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    1. The &quot;Flight Layover / Stopover k&quot; Game
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Adjust ticket prices and click <strong>Test Layover</strong> to see when a 1-stop flight beats a direct flight!
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setLayoverTested(true)}
                                className="px-4 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                            >
                                Test Layover
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
                            <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5">
                                <div className="font-extrabold text-[#0F172A]">Direct Flight (i -&gt; j)</div>
                                <input type="number" value={directCost} onChange={(e) => { setDirectCost(e.target.value); setLayoverTested(false); }} className="w-full px-2.5 py-1.5 rounded-lg border border-[#CBD5E1] bg-white font-mono font-bold" />
                            </div>
                            <div className="p-3.5 rounded-xl bg-[#FEF3C7] border border-[#FCD34D] space-y-1.5">
                                <div className="font-extrabold text-[#B45309]">Leg 1 (i -&gt; k)</div>
                                <input type="number" value={leg1} onChange={(e) => { setLeg1(e.target.value); setLayoverTested(false); }} className="w-full px-2.5 py-1.5 rounded-lg border border-[#FCD34D] bg-white font-mono font-bold" />
                            </div>
                            <div className="p-3.5 rounded-xl bg-[#FEF3C7] border border-[#FCD34D] space-y-1.5">
                                <div className="font-extrabold text-[#B45309]">Leg 2 (k -&gt; j)</div>
                                <input type="number" value={leg2} onChange={(e) => { setLeg2(e.target.value); setLayoverTested(false); }} className="w-full px-2.5 py-1.5 rounded-lg border border-[#FCD34D] bg-white font-mono font-bold" />
                            </div>
                        </div>

                        <div className={`p-4 rounded-2xl border text-xs font-extrabold ${
                            layoverTested && layoverWins
                                ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                : 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]'
                        }`}>
                            min( Direct: ${directCost} , Layover: ${leg1} + ${leg2} = ${layoverSum} ) = ${Math.min(Number(directCost), layoverSum)}
                            {layoverTested && (layoverWins ? ' -> Layover via Hub k WINS! Update dist[i][j]!' : ' -> Direct flight is already cheaper or tied.')}
                        </div>

                        <ReferenceCodeCard
                            title="Layover DP Recurrence"
                            badge="k Outermost"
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

            {/* SECTION 2: 4x4 ALL-PAIRS MATRIX MACHINE */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    2. Full 4×4 All-Pairs Matrix &amp; Graph Sync Machine
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Blue Crosshair = Active Stopover Row k &amp; Col k • Amber = <code className="font-mono">dist[i][k]</code> &amp; <code className="font-mono">dist[k][j]</code>
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                <button type="button" onClick={() => { setFwPlaying(false); setFwIdx(i => Math.max(0, i - 1)); }} disabled={fwIdx === 0} className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipBack size={13} />
                                </button>
                                <button type="button" onClick={() => setFwPlaying(p => !p)} className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                    {fwPlaying ? <Pause size={13} /> : <Play size={13} />}
                                    {fwPlaying ? 'Pause' : 'Auto-Play'}
                                </button>
                                <button type="button" onClick={() => { setFwPlaying(false); setFwIdx(i => Math.min(fwSteps.length - 1, i + 1)); }} disabled={fwIdx >= fwSteps.length - 1} className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipForward size={13} />
                                </button>
                                <button type="button" onClick={jumpNextK} className="px-3 py-1.5 rounded-xl bg-[#EFF6FF] border border-[#1D4ED8] text-[#1D4ED8] text-xs font-bold">
                                    Jump Next k
                                </button>
                                <div className="flex items-center bg-[#F8FAFC] rounded-xl p-0.5 border border-[#E2E8F0]">
                                    {[1, 2, 4].map(spd => (
                                        <button key={spd} type="button" onClick={() => setFwSpeed(spd)} className={`px-2 py-1 rounded-lg text-[10px] font-bold ${fwSpeed === spd ? 'bg-[#134E4A] text-white' : 'text-[#475569]'}`}>
                                            {spd}x
                                        </button>
                                    ))}
                                </div>
                                <button type="button" onClick={() => { setFwPlaying(false); setFwIdx(0); }} className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs">
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                            <div className="lg:col-span-5 p-4 rounded-2xl bg-white border border-[#E2E8F0]">
                                <svg viewBox="0 0 320 220" className="w-full max-w-[320px] mx-auto select-none">
                                    <defs>
                                        <marker id="fw-arrow" markerWidth="7" markerHeight="7" refX="20" refY="3.5" orient="auto">
                                            <path d="M0,0 L7,3.5 L0,7 Z" fill="#64748B" />
                                        </marker>
                                    </defs>
                                    {FW_DEFAULT_EDGES.map((e, idx) => {
                                        const nu = FW_NODES[e.u];
                                        const nv = FW_NODES[e.v];
                                        return (
                                            <g key={`fe-${idx}`}>
                                                <line x1={nu.x} y1={nu.y} x2={nv.x} y2={nv.y} stroke="#CBD5E1" strokeWidth={2} markerEnd="url(#fw-arrow)" />
                                                <rect x={(nu.x + nv.x) / 2 - 9} y={(nu.y + nv.y) / 2 - 8} width={18} height={16} rx={4} fill="#FFFFFF" stroke="#94A3B8" strokeWidth={1} />
                                                <text x={(nu.x + nv.x) / 2} y={(nu.y + nv.y) / 2 + 3.5} textAnchor="middle" fontSize="9" fontWeight="800" fill="#0F172A">{e.w}</text>
                                            </g>
                                        );
                                    })}
                                    {FW_NODES.map(n => {
                                        const isK = fwCurrent.k === n.id;
                                        return (
                                            <g key={n.id}>
                                                <circle cx={n.x} cy={n.y} r={18} fill={isK ? '#EFF6FF' : '#FFFFFF'} stroke={isK ? '#1D4ED8' : '#134E4A'} strokeWidth={2.5} />
                                                <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill={isK ? '#1D4ED8' : '#0F172A'}>{n.label}</text>
                                            </g>
                                        );
                                    })}
                                </svg>
                            </div>

                            <div className="lg:col-span-7 p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                                <div className="text-xs font-extrabold text-[#0F172A] mb-2">
                                    4×4 Distance Matrix {fwCurrent.k !== null ? `(Active Layover Hub k = ${fwCurrent.k})` : '(Initial)'}
                                </div>
                                <table className="w-full text-center font-mono text-xs border-collapse">
                                    <thead>
                                        <tr>
                                            <th className="p-1.5 text-[#475569]">i \ j</th>
                                            {[0, 1, 2, 3].map(c => (
                                                <th key={c} className={`p-1.5 ${fwCurrent.k === c ? 'text-[#1D4ED8] font-extrabold' : 'text-[#475569]'}`}>{c}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {fwCurrent.dist.map((row, rIdx) => (
                                            <tr key={`fw-r-${rIdx}`}>
                                                <td className={`p-1.5 font-bold ${fwCurrent.k === rIdx ? 'text-[#1D4ED8]' : 'text-[#475569]'}`}>{rIdx}</td>
                                                {row.map((val, cIdx) => {
                                                    const isTarget = fwCurrent.i === rIdx && fwCurrent.j === cIdx;
                                                    const isLeg =
                                                        fwCurrent.k !== null &&
                                                        ((rIdx === fwCurrent.i && cIdx === fwCurrent.k) ||
                                                            (rIdx === fwCurrent.k && cIdx === fwCurrent.j));
                                                    const isCrosshair = fwCurrent.k !== null && (rIdx === fwCurrent.k || cIdx === fwCurrent.k);
                                                    let cellCls = rIdx === cIdx ? 'bg-[#F8FAFC] border-[#CBD5E1] text-[#475569]' : 'bg-white border-[#CBD5E1] text-[#0F172A]';
                                                    if (isTarget && fwCurrent.improved) cellCls = 'bg-[#ECFDF5] border-[#047857] text-[#047857] font-extrabold';
                                                    else if (isLeg) cellCls = 'bg-[#FEF3C7] border-[#B45309] text-[#B45309] font-bold';
                                                    else if (isCrosshair) cellCls = 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]';
                                                    return (
                                                        <td key={`fw-c-${rIdx}-${cIdx}`} className="p-0.5">
                                                            <div className={`py-2 rounded-lg border ${cellCls}`}>
                                                                {val === Infinity ? '∞' : val}
                                                            </div>
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]">
                            {fwCurrent.bubble}
                        </div>

                        <ReferenceCodeCard
                            title="Floyd-Warshall Triple Loop"
                            badge={`Step ${fwIdx + 1}/${fwSteps.length}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={fwCurrent.tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => { setActiveSection(3); setFwPlaying(false); }} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 3: ROUTE FINDER & NEGATIVE CYCLE RADAR */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    3. Click-Any-Two-Cities Route Finder &amp; Negative Cycle Radar
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Uses{' '}
                                    <JargonTip
                                        term="next[i][j] Path Reconstruction"
                                        meaning="Stores the next hop after i on the shortest path to j so any route reconstructs in O(V)."
                                    />{' '}
                                    and{' '}
                                    <JargonTip
                                        term="Negative Cycle dist[i][i] < 0"
                                        meaning="If any diagonal entry drops below 0, a negative-weight loop exists!"
                                    />.
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setUseNegGraph(n => !n);
                                    onLog?.('Toggled Negative Cycle graph in Floyd-Warshall.');
                                }}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border ${
                                    useNegGraph ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]' : 'bg-[#134E4A] text-white border-[#134E4A]'
                                }`}
                            >
                                {useNegGraph ? 'Restore Normal Graph' : 'Load Graph With Negative Cycle'}
                            </button>
                        </div>

                        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] overflow-x-auto">
                            <table className="w-full text-center font-mono text-xs border-collapse">
                                <thead>
                                    <tr>
                                        <th className="p-1.5 text-[#475569]">Click (i, j)</th>
                                        {[0, 1, 2, 3].map(c => <th key={c} className="p-1.5 text-[#475569]">City {c}</th>)}
                                    </tr>
                                </thead>
                                <tbody>
                                    {sec3Final.dist.map((row, rIdx) => (
                                        <tr key={`s3-r-${rIdx}`}>
                                            <td className="p-1.5 font-bold text-[#475569]">City {rIdx}</td>
                                            {row.map((val, cIdx) => {
                                                const isNegDiag = rIdx === cIdx && val < 0;
                                                const isPicked = routePair[0] === rIdx && routePair[1] === cIdx;
                                                return (
                                                    <td key={`s3-c-${rIdx}-${cIdx}`} className="p-0.5">
                                                        <button
                                                            type="button"
                                                            onClick={() => setRoutePair([rIdx, cIdx])}
                                                            className={`w-full py-2 rounded-lg border font-bold cursor-pointer ${
                                                                isNegDiag
                                                                    ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                                                                    : isPicked
                                                                        ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                                                        : 'bg-white border-[#CBD5E1] text-[#0F172A]'
                                                            }`}
                                                        >
                                                            {val === Infinity ? '∞' : val}
                                                        </button>
                                                    </td>
                                                );
                                            })}
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>

                        {hasNegCycle ? (
                            <div className="p-3.5 rounded-xl bg-[#FFF1F2] border border-[#BE123C] text-[#BE123C] text-xs font-extrabold">
                                NEGATIVE CYCLE DETECTED! dist[0][0] &lt; 0 means going around 0 -&gt; 1 -&gt; 2 -&gt; 0 shrinks cost forever!
                            </div>
                        ) : (
                            <div className="p-3.5 rounded-xl bg-[#ECFDF5] border border-[#047857] text-[#047857] text-xs font-extrabold">
                                Route {routePair[0]} -&gt; {routePair[1]}: [{reconstructedRoute.join(' -> ')}] | Total Cost: {sec3Final.dist[routePair[0]][routePair[1]]}
                            </div>
                        )}

                        <ReferenceCodeCard
                            title="Diagonal Negative Cycle Check"
                            badge={hasNegCycle ? 'Negative Cycle!' : 'All Valid'}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="neg-check"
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
                    Check Your Understanding (Module 7.12 Floyd-Warshall Mini-Quiz)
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
