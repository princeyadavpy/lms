import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Gauge,
    HelpCircle,
    KeyRound,
    Layers,
    Pause,
    Play,
    RotateCcw,
    Search,
    ShieldCheck,
    SkipBack,
    SkipForward,
    Sparkles,
    Terminal,
    Wand2,
    XCircle
} from 'lucide-react';

const KEYWORDS = [
    { word: 'if', val: 11 },
    { word: 'for', val: 17 },
    { word: 'int', val: 23 },
    { word: 'new', val: 29 },
    { word: 'try', val: 37 },
    { word: 'var', val: 43 }
];

const FKS_KEYS = [10, 22, 37, 40, 52, 75];
const QUERY_CHIPS = [10, 40, 52, 75, 99, 25];

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const PERFECT_SNIPPETS = {
    cpp: [
        { tag: 'h1', text: 'int h1 = ((a * key + b) % P) % N; // Level-1 bucket' },
        { tag: 's2-size', text: 'int m2 = bucket.size() * bucket.size(); // FKS s_i^2 mini-table' },
        { tag: 'seed-search', text: 'while (hasCollision(bucket, a2, b2, m2)) { a2 = rand(); b2 = rand(); }' },
        { tag: 'lookup', text: 'int pos = ((a2 * key + b2) % P) % m2; return subTable[h1][pos] == key;' },
        { tag: 'bound', text: '// Total secondary slots: sum(s_i^2) < 2*N = O(N) space!' }
    ],
    python: [
        { tag: 'h1', text: 'h1 = ((a * key + b) % P) % N  # Level-1 bucket' },
        { tag: 's2-size', text: 'm2 = len(bucket) ** 2  # FKS s_i^2 mini-table' },
        { tag: 'seed-search', text: 'while has_collision(bucket, a2, b2, m2): a2, b2 = rand(), rand()' },
        { tag: 'lookup', text: 'pos = ((a2 * key + b2) % P) % m2; return sub_table[h1][pos] == key' },
        { tag: 'bound', text: '# Total secondary slots: sum(s_i^2) < 2*N = O(N) space!' }
    ],
    js: [
        { tag: 'h1', text: 'const h1 = ((a * key + b) % P) % N; // Level-1 bucket' },
        { tag: 's2-size', text: 'const m2 = bucket.length * bucket.length; // FKS s_i^2 mini-table' },
        { tag: 'seed-search', text: 'while (hasCollision(bucket, a2, b2, m2)) { a2++; b2++; }' },
        { tag: 'lookup', text: 'const pos = ((a2 * key + b2) % P) % m2; return subTable[h1][pos] === key;' },
        { tag: 'bound', text: '// Total secondary slots: sum(s_i^2) < 2*N = O(N) space!' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'int h1 = ((a * key + b) % P) % N;',
        meaning: 'Level-1 universal hash bucket index.'
    },
    {
        code: 'int m2 = bucket.size() * bucket.size();',
        meaning: 'FKS s_i² secondary table sizing for O(N) total space.'
    },
    {
        code: 'while (hasCollision(bucket, a2, b2, m2)) { a2 = rand(); b2 = rand(); }',
        meaning: 'Finding collision-free Level-2 hash parameters.'
    },
    {
        code: 'int pos = ((a2 * key + b2) % P) % m2; return subTable[h1][pos] == key;',
        meaning: 'Guaranteed O(1) worst-case 2-jump lookup.'
    },
    {
        code: '∑ s_i² < 2N',
        meaning: 'Total memory bound proof keeping FKS O(N) space.'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'Why does FKS Two-Level Hashing size each secondary mini-table to s_i² (square of bucket collisions)?',
        options: [
            'By the Birthday Paradox, a random universal hash into s_i² slots has >= 50% chance of 0 collisions — AND total space ∑ s_i² stays < 2N = O(N)!',
            'Because s_i² is always smaller than s_i',
            'To allow dynamic insertions after building'
        ],
        correctIdx: 0,
        explanation: 'Squaring individual bucket counts s_i² gives >= 50% zero-collision probability per bucket while summing to O(N) total!'
    },
    {
        question: 'What is the WORST-CASE lookup time of FKS Perfect Hashing?',
        options: [
            'O(N)',
            'O(log N)',
            'O(1) — strictly 2 array jumps (h1 then h2), even for keys NOT in the table!'
        ],
        correctIdx: 2,
        explanation: 'There are no linked-list chains at all — every lookup takes at most 2 hash jumps!'
    },
    {
        question: 'When is Perfect Hashing the BEST choice compared to Separate Chaining?',
        options: [
            'For Static / Read-Only key sets known in advance (like compiler keywords or ROM dictionaries)',
            'When keys are constantly inserted and deleted every millisecond',
            'When keys are unsorted floats'
        ],
        correctIdx: 0,
        explanation: 'Rebuilding secondary tables on frequent inserts is costly, so Perfect Hashing excels on static/read-only datasets!'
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
    const lines = PERFECT_SNIPPETS[codeLang] || PERFECT_SNIPPETS.cpp;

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

function buildFksStructure() {
    const N = FKS_KEYS.length;
    const P = 97;
    const a1 = 3;
    const b1 = 1;
    const primary = Array.from({ length: N }, () => []);
    FKS_KEYS.forEach(k => {
        const idx = ((a1 * k + b1) % P) % N;
        primary[idx].push(k);
    });

    const secondary = primary.map(bucket => {
        const s = bucket.length;
        if (s === 0) return { m2: 0, a2: 1, b2: 0, slots: [] };
        const m2 = s * s;
        let a2 = 1;
        let b2 = 0;
        let slots = [];
        for (let a = 1; a < 30; a++) {
            let found = false;
            for (let b = 0; b < 30; b++) {
                const candidate = Array(m2).fill(null);
                let ok = true;
                for (const k of bucket) {
                    const pos = ((a * k + b) % P) % m2;
                    if (candidate[pos] !== null) {
                        ok = false;
                        break;
                    }
                    candidate[pos] = k;
                }
                if (ok) {
                    a2 = a;
                    b2 = b;
                    slots = candidate;
                    found = true;
                    break;
                }
            }
            if (found) break;
        }
        return { m2, a2, b2, slots };
    });

    const totalSlots = secondary.reduce((acc, s) => acc + s.m2, 0);
    return { N, P, a1, b1, primary, secondary, totalSlots };
}

export default function PerfectHashingVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1: Zero-Collision Magic Lockers Game
    const [dialA, setDialA] = useState(2);
    const [dialB, setDialB] = useState(1);
    const [tableSizeM, setTableSizeM] = useState(6); // 6 (Minimal) | 36 (N^2)

    // Section 2: FKS Two-Level Machine
    const fks = useMemo(() => buildFksStructure(), []);
    const [fksStep, setFksStep] = useState(0); // 0: L1, 1: Allocate s_i^2, 2: Seed Search, 3: Complete
    const [fksPlaying, setFksPlaying] = useState(false);

    // Section 3: 2-Jump O(1) Lookup
    const [queryKey, setQueryKey] = useState(40);

    // Quiz
    const [quizAnswers, setQuizAnswers] = useState({});

    useEffect(() => {
        if (!fksPlaying) return undefined;
        if (fksStep >= 3) {
            const t = setTimeout(() => setFksPlaying(false), 0);
            return () => clearTimeout(t);
        }
        const timer = setTimeout(() => setFksStep(s => Math.min(3, s + 1)), 950);
        return () => clearTimeout(timer);
    }, [fksPlaying, fksStep]);

    const sec1Lockers = useMemo(() => {
        const arr = Array.from({ length: tableSizeM }, () => []);
        KEYWORDS.forEach(kw => {
            const idx = ((dialA * kw.val + dialB) % 31) % tableSizeM;
            arr[idx].push(kw.word);
        });
        return arr;
    }, [dialA, dialB, tableSizeM]);

    const sec1Collisions = useMemo(
        () => sec1Lockers.filter(b => b.length > 1).length,
        [sec1Lockers]
    );

    const handleAutoFindSeed = () => {
        for (let a = 1; a <= 30; a++) {
            for (let b = 0; b <= 30; b++) {
                const seen = new Set();
                let ok = true;
                for (const kw of KEYWORDS) {
                    const idx = ((a * kw.val + b) % 31) % tableSizeM;
                    if (seen.has(idx)) {
                        ok = false;
                        break;
                    }
                    seen.add(idx);
                }
                if (ok) {
                    setDialA(a);
                    setDialB(b);
                    onLog?.(`Found Perfect Hash Seed (a=${a}, b=${b}) for M=${tableSizeM}`);
                    return;
                }
            }
        }
    };

    // Section 3 2-Jump Lookup Calculation
    const qH1 = ((fks.a1 * queryKey + fks.b1) % fks.P) % fks.N;
    const qBucket = fks.secondary[qH1];
    const qPos = qBucket.m2 > 0 ? ((qBucket.a2 * queryKey + qBucket.b2) % fks.P) % qBucket.m2 : null;
    const qHit = qPos !== null && qBucket.slots[qPos] === queryKey;

    const fksBubbles = [
        `Step 1: Level-1 Primary Table (Size N=${fks.N}) groups keys via h1(k) = ((3k + 1) mod 97) mod 6.`,
        `Step 2: Allocate s_i² private mini-tables! Total RAM = ${fks.totalSlots} slots (< 2N + ... = O(N) vs 36 for N²!).`,
        `Step 3: Pick collision-free (a2, b2) seeds for each mini-table so every key sits alone!`,
        `Complete! 0 Collisions anywhere in ${fks.totalSlots} total slots — every lookup is guaranteed O(1) in 2 jumps!`
    ];

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'Zero-Collision Magic Lockers',
            subtitle: 'Twist (a, b) Dials & Minimal M=N',
            icon: KeyRound
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'FKS Two-Level Hashing',
            subtitle: 's_i² Mini-Tables in O(N) Space',
            icon: Layers
        },
        {
            id: 3,
            badge: '3 of 3',
            title: '2-Jump O(1) Lookup Race',
            subtitle: 'Compiler Keywords & Static Rule',
            icon: Gauge
        }
    ];

    return (
        <div className="bg-[#F8FAFC] rounded-3xl p-4 sm:p-6 border border-[#E2E8F0] space-y-6 text-[#0F172A]">
            {/* Light Header */}
            <div className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#99F6E4] text-[#0F766E] text-xs font-bold">
                        <Sparkles size={13} />
                        Module 8.2 • Perfect Hashing Function (Zero Collisions)
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                        Guaranteed O(1) Worst-Case Lookup With ZERO Collisions!
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed">
                        For a{' '}
                        <JargonTip
                            term="Static Key Set"
                            meaning="All N keys are known in advance (e.g., compiler keywords) with no dynamic insertions."
                        />
                        ,{' '}
                        <JargonTip
                            term="FKS Two-Level Hashing"
                            meaning="Uses a Level-1 table of size N and secondary mini-tables of size s_i² to achieve O(1) worst-case lookup in O(N) total space!"
                        />{' '}
                        using{' '}
                        <JargonTip
                            term="Universal Hashing ((ak + b) mod p) mod m"
                            meaning="Choosing (a, b) from a prime-modulo family avoids adversarial collision patterns."
                        />.
                    </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs space-y-1">
                    <div className="text-[#475569] font-bold">FKS Perfect Hash</div>
                    <div className="font-mono text-[#047857] font-bold">Worst-Case Lookup: O(1)</div>
                    <div className="font-mono text-[#1D4ED8] font-bold">Total Space: O(N)</div>
                    <div className="font-mono text-[#134E4A] font-bold">Collisions: 0!</div>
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
                            onClick={() => { setActiveSection(sec.id); setFksPlaying(false); }}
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

            {/* SECTION 1: ZERO-COLLISION MAGIC LOCKERS */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    1. The &quot;Zero-Collision Magic Lockers&quot; Game (6 Reserved Keywords)
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Twist <code className="font-mono">(a, b)</code> in <code className="font-mono">((a * val + b) % 31) % M</code> until 0 collisions remain!{' '}
                                    <JargonTip
                                        term="Minimal Perfect Hashing (M = N)"
                                        meaning="Zero collisions AND zero empty wasted slots (100% load factor)!"
                                    />
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <button type="button" onClick={() => setTableSizeM(6)} className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${tableSizeM === 6 ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'}`}>
                                    M = 6 (Minimal)
                                </button>
                                <button type="button" onClick={() => setTableSizeM(36)} className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${tableSizeM === 36 ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'}`}>
                                    M = 36 (N² Single-Level)
                                </button>
                                <button type="button" onClick={handleAutoFindSeed} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#EFF6FF] border border-[#1D4ED8] text-[#1D4ED8] text-xs font-bold">
                                    <Wand2 size={13} /> Auto-Find Perfect Hash Seed
                                </button>
                            </div>
                        </div>

                        {/* (a, b) Dials */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold">
                            <label className="flex items-center justify-between gap-2">
                                <span>Multiplier a = {dialA}</span>
                                <input type="range" min={1} max={30} value={dialA} onChange={(e) => setDialA(Number(e.target.value))} className="w-40 accent-[#134E4A]" />
                            </label>
                            <label className="flex items-center justify-between gap-2">
                                <span>Offset b = {dialB}</span>
                                <input type="range" min={0} max={30} value={dialB} onChange={(e) => setDialB(Number(e.target.value))} className="w-40 accent-[#134E4A]" />
                            </label>
                        </div>

                        {/* Lockers Grid */}
                        <div className={`grid gap-2 ${tableSizeM === 6 ? 'grid-cols-2 sm:grid-cols-6' : 'grid-cols-4 sm:grid-cols-9'}`}>
                            {sec1Lockers.map((wordsInSlot, idx) => {
                                const isCol = wordsInSlot.length > 1;
                                const isPerfect = wordsInSlot.length === 1 && sec1Collisions === 0;
                                return (
                                    <div
                                        key={`lkr-${idx}`}
                                        className={`p-2 rounded-xl border text-center font-mono text-[11px] ${
                                            isCol
                                                ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                                                : isPerfect
                                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                                    : wordsInSlot.length === 1
                                                        ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]'
                                                        : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#94A3B8]'
                                        }`}
                                    >
                                        <div className="text-[9px]">[{idx}]</div>
                                        <div className="font-extrabold truncate">
                                            {wordsInSlot.length > 0 ? wordsInSlot.join(', ') : 'EMPTY'}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className={`p-3 rounded-xl border text-xs font-extrabold ${
                            sec1Collisions === 0
                                ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                : 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                        }`}>
                            {sec1Collisions === 0
                                ? tableSizeM === 6
                                    ? `MINIMAL PERFECT HASH UNLOCKED! 100% Full & 0 Collisions with (a=${dialA}, b=${dialB})!`
                                    : `PERFECT HASH FOUND in N² = 36 slots (0 Collisions), but 30 slots sit empty!`
                                : `${sec1Collisions} Collision(s) detected! Twist (a, b) or click Auto-Find Perfect Hash Seed.`}
                        </div>

                        <ReferenceCodeCard
                            title="Universal Hash Seed Search"
                            badge={`(a=${dialA}, b=${dialB})`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={sec1Collisions === 0 ? 'h1' : 'seed-search'}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => setActiveSection(2)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 2: FKS TWO-LEVEL PERFECT HASHING MACHINE */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    2. FKS Two-Level Perfect Hashing Machine (N = 6 Keys)
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Uses{' '}
                                    <JargonTip
                                        term="Why s_i² Secondary Table Size?"
                                        meaning="By the Birthday Paradox, hashing s_i keys into s_i² slots succeeds with >= 50% probability while keeping ∑ s_i² = O(N)."
                                    />.
                                </p>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button type="button" onClick={() => { setFksPlaying(false); setFksStep(s => Math.max(0, s - 1)); }} disabled={fksStep === 0} className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipBack size={13} />
                                </button>
                                <button type="button" onClick={() => setFksPlaying(p => !p)} className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                    {fksPlaying ? <Pause size={13} /> : <Play size={13} />}
                                    {fksPlaying ? 'Pause' : 'Auto-Play'}
                                </button>
                                <button type="button" onClick={() => { setFksPlaying(false); setFksStep(s => Math.min(3, s + 1)); }} disabled={fksStep >= 3} className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipForward size={13} />
                                </button>
                                <button type="button" onClick={() => { setFksPlaying(false); setFksStep(0); }} className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs">
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                        </div>

                        {/* FKS Two-Level Grid */}
                        <div className="space-y-2.5">
                            {fks.primary.map((bucket, idx) => {
                                const sec = fks.secondary[idx];
                                return (
                                    <div key={`fks-${idx}`} className="flex flex-wrap items-center gap-3 p-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                                        <div className="w-24 px-2 py-1.5 rounded-lg bg-[#EFF6FF] border border-[#1D4ED8] text-[#1D4ED8] font-mono text-xs font-extrabold text-center shrink-0">
                                            L1 [{idx}] (s={bucket.length})
                                        </div>

                                        {fksStep === 0 && (
                                            <div className="text-xs font-mono font-bold text-[#B45309]">
                                                {bucket.length > 0 ? `Keys: [${bucket.join(', ')}]` : 'Empty'}
                                            </div>
                                        )}

                                        {fksStep >= 1 && (
                                            <div className="flex flex-wrap items-center gap-1.5">
                                                {sec.m2 === 0 ? (
                                                    <span className="text-xs font-mono text-[#94A3B8]">No mini-table needed (0 slots)</span>
                                                ) : (
                                                    <>
                                                        <span className="text-[11px] font-mono font-bold text-[#B45309]">
                                                            s²={sec.m2} (a={sec.a2},b={sec.b2}):
                                                        </span>
                                                        {sec.slots.map((val, sIdx) => (
                                                            <span
                                                                key={`sub-${idx}-${sIdx}`}
                                                                className={`px-2.5 py-1 rounded-lg border font-mono text-xs font-extrabold ${
                                                                    fksStep >= 2 && val !== null
                                                                        ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                                                        : 'bg-white border-[#CBD5E1] text-[#94A3B8]'
                                                                }`}
                                                            >
                                                                {fksStep >= 2 && val !== null ? val : '—'}
                                                            </span>
                                                        ))}
                                                    </>
                                                )}
                                            </div>
                                        )}
                                    </div>
                                );
                            })}
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] text-xs font-extrabold">
                            <span>{fksBubbles[fksStep]}</span>
                            <span className="font-mono">Total RAM: {fks.totalSlots} slots (vs 36 naive N²)</span>
                        </div>

                        <ReferenceCodeCard
                            title="FKS Two-Level Construction"
                            badge={`Step ${fksStep + 1}/4`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={fksStep === 0 ? 'h1' : fksStep === 1 ? 's2-size' : fksStep === 2 ? 'seed-search' : 'bound'}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => { setActiveSection(3); setFksPlaying(false); }} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 3: 2-JUMP O(1) LOOKUP RACE */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div>
                            <h3 className="text-base font-extrabold text-[#0F172A]">
                                3. Guaranteed 2-Jump O(1) Worst-Case Lookup
                            </h3>
                            <p className="text-xs text-[#475569]">
                                Click any query key (including keys NOT in the set!) to trace the 2-jump lookup:
                            </p>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {QUERY_CHIPS.map(k => (
                                <button
                                    key={`q-${k}`}
                                    type="button"
                                    onClick={() => setQueryKey(k)}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-mono font-bold border ${
                                        queryKey === k ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0]'
                                    }`}
                                >
                                    Query {k} {!FKS_KEYS.includes(k) ? '(Miss)' : ''}
                                </button>
                            ))}
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
                            <div className="p-4 rounded-2xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] space-y-1">
                                <div className="font-extrabold">Jump 1: Level-1 Hash h1({queryKey})</div>
                                <div className="font-mono font-bold">
                                    ((3 × {queryKey} + 1) % 97) % 6 = Bucket [{qH1}]
                                </div>
                                <div>Reads mini-table size m2={qBucket.m2}, a2={qBucket.a2}, b2={qBucket.b2}.</div>
                            </div>

                            <div className={`p-4 rounded-2xl border space-y-1 ${qHit ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]' : 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'}`}>
                                <div className="font-extrabold">Jump 2: Level-2 Hash h2({queryKey})</div>
                                <div className="font-mono font-bold">
                                    {qPos !== null ? `subTable[${qH1}][${qPos}] == ${qBucket.slots[qPos] ?? 'EMPTY'}` : 'Empty L1 bucket'}
                                </div>
                                <div className="font-extrabold">
                                    {qHit ? 'TRUE — Found in 2 O(1) jumps!' : 'FALSE — Instant Miss in 2 jumps (0 chain walking)!'}
                                </div>
                            </div>
                        </div>

                        <div className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#475569]">
                            <strong className="text-[#0F172A]">Static vs. Dynamic Rule:</strong> Perfect Hashing is unbeatable for{' '}
                            <strong>static/read-only</strong> datasets (compilers, ROM dictionaries, routing tables); use Separate Chaining when keys are frequently inserted or deleted!
                        </div>

                        <ReferenceCodeCard
                            title="2-Jump O(1) Lookup"
                            badge={qHit ? 'HIT (2 jumps)' : 'MISS (2 jumps)'}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="lookup"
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
                    Check Your Understanding (Module 8.2 Perfect Hashing Mini-Quiz)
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
