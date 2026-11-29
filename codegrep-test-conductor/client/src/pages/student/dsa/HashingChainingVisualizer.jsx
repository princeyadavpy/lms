import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    AlertTriangle,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Gauge,
    Hash,
    HelpCircle,
    Layers,
    Pause,
    Play,
    Plus,
    RefreshCw,
    RotateCcw,
    Search,
    SkipBack,
    SkipForward,
    Sparkles,
    Terminal,
    Trash2,
    XCircle
} from 'lucide-react';

const INITIAL_BUCKETS = [[], [15, 22], [], [10], [25], [], [20]];
const TRAP_KEYS = [7, 14, 21, 28, 35, 42];

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const HASH_SNIPPETS = {
    cpp: [
        { tag: 'hash', text: 'int hash(int key) { return (key % M + M) % M; } // Safe 0..M-1' },
        { tag: 'insert', text: 'table[idx].push_back(key); // Separate chaining insert' },
        { tag: 'search', text: 'for (int val : table[idx]) if (val == key) return true;' },
        { tag: 'delete', text: 'table[idx].remove(key); // Unlink key from bucket chain' },
        { tag: 'rehash', text: 'if ((double)N / M > 0.75) rehash(); // Resize when λ > 0.75' }
    ],
    python: [
        { tag: 'hash', text: 'def hash_fn(key, M): return key % M  # Safe 0..M-1' },
        { tag: 'insert', text: 'table[idx].append(key)  # Separate chaining insert' },
        { tag: 'search', text: 'for val in table[idx]:\n    if val == key: return True' },
        { tag: 'delete', text: 'table[idx].remove(key)  # Unlink key from chain' },
        { tag: 'rehash', text: 'if N / M > 0.75: rehash()  # Resize when λ > 0.75' }
    ],
    js: [
        { tag: 'hash', text: 'const hash = (key, M) => ((key % M) + M) % M; // Safe 0..M-1' },
        { tag: 'insert', text: 'table[idx].push(key); // Separate chaining insert' },
        { tag: 'search', text: 'for (const val of table[idx]) if (val === key) return true;' },
        { tag: 'delete', text: 'table[idx] = table[idx].filter(v => v !== key); // Unlink' },
        { tag: 'rehash', text: 'if (N / M > 0.75) rehash(); // Resize when λ > 0.75' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'int hash(int key) { return (key % M + M) % M; }',
        meaning: 'Safe modulo bucket index mapping any integer to 0..M-1.'
    },
    {
        code: 'table[idx].push_back(key);',
        meaning: 'Separate chaining insertion appending to bucket idx\'s linked list.'
    },
    {
        code: 'for (int val : table[idx]) if (val == key) return true;',
        meaning: 'Searching only inside the hashed bucket chain.'
    },
    {
        code: 'table[idx].remove(key);',
        meaning: 'Unlinking and deleting key from its bucket chain.'
    },
    {
        code: 'if ((double)N / M > 0.75) rehash();',
        meaning: 'Load factor threshold check & prime table resizing.'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'When two different keys hash to the exact same bucket index (e.g. 15 % 7 == 1 and 22 % 7 == 1), how does Separate Chaining handle it?',
        options: [
            'It overwrites 15 with 22',
            'It hangs both keys on a Linked List chain at bucket 1 so zero data is lost',
            'It crashes with a Hash Collision Error'
        ],
        correctIdx: 1,
        explanation: 'Separate Chaining stores a Linked List (or vector) at each bucket index so colliding keys peacefully share the locker!'
    },
    {
        question: 'If a Hash Table has M = 10 buckets and N = 8 items, what is its Load Factor (λ = N / M)?',
        options: [
            'λ = 0.8 (above 0.75 — time to rehash!)',
            'λ = 1.25',
            'λ = 80'
        ],
        correctIdx: 0,
        explanation: 'Load Factor λ = N / M = 8 / 10 = 0.8. Most implementations rehash when λ exceeds ~0.75.'
    },
    {
        question: 'Why does Dynamic Rehashing choose a PRIME table size (like M = 17 instead of 14) when doubling?',
        options: [
            'Prime sizes reduce patterns/clusters when keys share common factors (like multiples of 2 or 7)',
            'Prime numbers use less RAM',
            'Modulo only works on prime numbers'
        ],
        correctIdx: 0,
        explanation: 'Non-prime M shares factors with patterned keys (e.g. multiples of 7 all hit 0 when M = 14); primes break those patterns!'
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
    const lines = HASH_SNIPPETS[codeLang] || HASH_SNIPPETS.cpp;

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

export default function HashingChainingVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1: Modulo Magic Bucket Machine
    const [sec1Mode, setSec1Mode] = useState('int'); // 'int' | 'str'
    const [sec1Input, setSec1Input] = useState('15');
    const [sec1Lockers, setSec1Lockers] = useState([[], [], [], [], [], [], []]);
    const [sec1LastIdx, setSec1LastIdx] = useState(null);
    const [sec1Collision, setSec1Collision] = useState(false);
    const [sec1Msg, setSec1Msg] = useState('Pick a number (or click 15, 22, 29) to teleport it into Locker 0..6!');

    // Section 2: Interactive Separate Chaining Lab
    const [buckets, setBuckets] = useState(INITIAL_BUCKETS);
    const [labInput, setLabInput] = useState(29);
    const [opTrace, setOpTrace] = useState([
        {
            bucketIdx: null,
            nodeIdx: null,
            status: 'idle',
            comps: 0,
            tag: 'hash',
            bubble: 'Ready! Try Insert(29), Search(22), or Delete(15) to watch chain traversal step-by-step.'
        }
    ]);
    const [opIdx, setOpIdx] = useState(0);
    const [opPlaying, setOpPlaying] = useState(false);
    const [opSpeed, setOpSpeed] = useState(1);

    // Section 3: Load Factor & Dynamic Rehashing
    const [rehashed, setRehashed] = useState(false);

    // Quiz
    const [quizAnswers, setQuizAnswers] = useState({});

    useEffect(() => {
        if (!opPlaying) return undefined;
        if (opIdx >= opTrace.length - 1) {
            const t = setTimeout(() => setOpPlaying(false), 0);
            return () => clearTimeout(t);
        }
        const delay = opSpeed === 4 ? 250 : opSpeed === 2 ? 500 : 850;
        const timer = setTimeout(() => setOpIdx(i => Math.min(i + 1, opTrace.length - 1)), delay);
        return () => clearTimeout(timer);
    }, [opPlaying, opIdx, opTrace.length, opSpeed]);

    const handleSec1Hash = (rawVal) => {
        const str = String(rawVal).trim();
        if (!str) return;
        let idx = 0;
        let mathDesc = '';
        if (sec1Mode === 'int') {
            const num = Number(str);
            if (Number.isNaN(num)) return;
            idx = ((num % 7) + 7) % 7;
            mathDesc = `${num} % 7 = remainder ${idx} -> Locker #${idx}!`;
        } else {
            const sum = str.split('').reduce((acc, ch) => acc + ch.charCodeAt(0), 0);
            idx = sum % 7;
            mathDesc = `ASCII("${str}") = ${sum} -> ${sum} % 7 = ${idx} -> Locker #${idx}!`;
        }

        const alreadyOccupied = sec1Lockers[idx].length > 0;
        setSec1LastIdx(idx);
        setSec1Collision(alreadyOccupied);
        setSec1Lockers(prev => prev.map((b, i) => (i === idx && !b.includes(str) ? [...b, str] : b)));
        setSec1Msg(
            alreadyOccupied
                ? `COLLISION! ${mathDesc} Locker #${idx} already holds [${sec1Lockers[idx].join(', ')}] — hanging ${str} on the chain!`
                : `Clean Insert! ${mathDesc}`
        );
    };

    const totalItemsN = useMemo(() => buckets.reduce((acc, b) => acc + b.length, 0), [buckets]);
    const loadFactor = (totalItemsN / 7).toFixed(2);
    const opCurrent = opTrace[Math.min(opIdx, opTrace.length - 1)] || opTrace[0];

    const runLabOp = (type) => {
        const key = Number(labInput);
        if (Number.isNaN(key)) return;
        const idx = ((key % 7) + 7) % 7;
        const chain = buckets[idx];
        const steps = [
            {
                bucketIdx: idx,
                nodeIdx: null,
                status: 'hash',
                comps: 0,
                tag: 'hash',
                bubble: `Hash: ${key} % 7 = ${idx}. Jump straight to Bucket ${idx} in O(1)!`
            }
        ];

        if (type === 'insert') {
            if (chain.includes(key)) {
                steps.push({
                    bucketIdx: idx,
                    nodeIdx: chain.indexOf(key),
                    status: 'hit',
                    comps: chain.indexOf(key) + 1,
                    tag: 'insert',
                    bubble: `${key} already exists in Bucket ${idx} — skipped duplicate.`
                });
            } else {
                const nextBuckets = buckets.map((b, i) => (i === idx ? [...b, key] : b));
                setBuckets(nextBuckets);
                steps.push({
                    bucketIdx: idx,
                    nodeIdx: chain.length,
                    status: chain.length > 0 ? 'collision' : 'hit',
                    comps: 1,
                    tag: 'insert',
                    bubble: chain.length > 0
                        ? `COLLISION at Bucket ${idx}! Linked ${key} to tail of chain.`
                        : `Inserted ${key} into empty Bucket ${idx}!`
                });
            }
        } else if (type === 'search') {
            let found = false;
            for (let i = 0; i < chain.length; i++) {
                if (chain[i] === key) {
                    steps.push({
                        bucketIdx: idx,
                        nodeIdx: i,
                        status: 'hit',
                        comps: i + 1,
                        tag: 'search',
                        bubble: `FOUND ${key} at Bucket ${idx}, node ${i} (${i + 1} comparison(s))!`
                    });
                    found = true;
                    break;
                }
                steps.push({
                    bucketIdx: idx,
                    nodeIdx: i,
                    status: 'scan',
                    comps: i + 1,
                    tag: 'search',
                    bubble: `Compare ${chain[i]} != ${key} -> follow next pointer.`
                });
            }
            if (!found) {
                steps.push({
                    bucketIdx: idx,
                    nodeIdx: null,
                    status: 'miss',
                    comps: chain.length,
                    tag: 'search',
                    bubble: `Reached NULL at end of Bucket ${idx} — ${key} NOT FOUND!`
                });
            }
        } else if (type === 'delete') {
            const pos = chain.indexOf(key);
            if (pos === -1) {
                steps.push({
                    bucketIdx: idx,
                    nodeIdx: null,
                    status: 'miss',
                    comps: chain.length,
                    tag: 'delete',
                    bubble: `${key} not in Bucket ${idx} — nothing to delete.`
                });
            } else {
                setBuckets(prev => prev.map((b, i) => (i === idx ? b.filter(v => v !== key) : b)));
                steps.push({
                    bucketIdx: idx,
                    nodeIdx: pos,
                    status: 'hit',
                    comps: pos + 1,
                    tag: 'delete',
                    bubble: `Unlinked & deleted ${key} from Bucket ${idx} in ${pos + 1} step(s)!`
                });
            }
        }

        setOpTrace(steps);
        setOpIdx(0);
        setOpPlaying(true);
        onLog?.(`Hash Table ${type}(${key})`);
    };

    const rehashedBuckets = useMemo(() => {
        const M = rehashed ? 17 : 7;
        const arr = Array.from({ length: M }, () => []);
        TRAP_KEYS.forEach(k => arr[k % M].push(k));
        return arr;
    }, [rehashed]);

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'Modulo Magic Bucket Machine',
            subtitle: 'h(key) = key % M & Collisions',
            icon: Hash
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'Separate Chaining Locker Lab',
            subtitle: 'Insert, Search & Delete Chains',
            icon: Layers
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'Load Factor λ & Dynamic Rehash',
            subtitle: 'Fix O(N) Chains With Prime 2M',
            icon: RefreshCw
        }
    ];

    return (
        <div className="bg-[#F8FAFC] rounded-3xl p-4 sm:p-6 border border-[#E2E8F0] space-y-6 text-[#0F172A]">
            {/* Light Header */}
            <div className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#99F6E4] text-[#0F766E] text-xs font-bold">
                        <Sparkles size={13} />
                        Module 8.1 • Hashing by Chaining (Separate Chaining)
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                        Teleport Keys Into Buckets in O(1) — Handle Collisions With Chains!
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed">
                        A{' '}
                        <JargonTip
                            term="Hash Function h(key)"
                            meaning="Maps any key (e.g. key % M) into a valid bucket index 0..M-1."
                        />{' '}
                        can cause a{' '}
                        <JargonTip
                            term="Hash Collision"
                            meaning="When two distinct keys map to the exact same bucket index."
                        />
                        .{' '}
                        <JargonTip
                            term="Separate Chaining"
                            meaning="Hangs a Linked List off each bucket so colliding keys never overwrite each other!"
                        />
                    </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs space-y-1">
                    <div className="text-[#475569] font-bold">Chaining Complexity</div>
                    <div className="font-mono text-[#047857] font-bold">Average: O(1 + λ)</div>
                    <div className="font-mono text-[#BE123C] font-bold">Worst Case: O(N)</div>
                    <div className="font-mono text-[#134E4A] font-bold">Rehash when λ &gt; 0.75</div>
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
                            onClick={() => { setActiveSection(sec.id); setOpPlaying(false); }}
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

            {/* SECTION 1: MODULO MAGIC BUCKET MACHINE */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    1. The &quot;Modulo Magic Bucket Machine&quot; (M = 7 Lockers)
                                </h3>
                                <p className="text-xs text-[#475569]">Click 15, 22, 29 to see collisions chain peacefully inside Locker #1!</p>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => { setSec1Mode('int'); setSec1Input('15'); setSec1Lockers([[], [], [], [], [], [], []]); }}
                                    className={`px-3 py-1 rounded-xl text-xs font-bold border ${sec1Mode === 'int' ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'}`}
                                >
                                    Integer Keys
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setSec1Mode('str'); setSec1Input('cat'); setSec1Lockers([[], [], [], [], [], [], []]); }}
                                    className={`px-3 py-1 rounded-xl text-xs font-bold border ${sec1Mode === 'str' ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'}`}
                                >
                                    String Key Hasher
                                </button>
                            </div>
                        </div>

                        {/* Calculator Bar */}
                        <div className="flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <input
                                type="text"
                                value={sec1Input}
                                onChange={(e) => setSec1Input(e.target.value)}
                                className="w-24 px-2.5 py-1.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-mono font-bold"
                            />
                            <button type="button" onClick={() => handleSec1Hash(sec1Input)} className="px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                Hash &amp; Drop Into Locker
                            </button>
                            {(sec1Mode === 'int' ? [15, 22, 29, 8, 36] : ['cat', 'act', 'dog']).map(chip => (
                                <button key={chip} type="button" onClick={() => { setSec1Input(String(chip)); handleSec1Hash(chip); }} className="px-2.5 py-1 rounded-lg bg-white border border-[#CBD5E1] text-xs font-mono font-bold">
                                    {chip}
                                </button>
                            ))}
                            <button type="button" onClick={() => { setSec1Lockers([[], [], [], [], [], [], []]); setSec1LastIdx(null); setSec1Collision(false); }} className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs">
                                <RotateCcw size={13} />
                            </button>
                        </div>

                        {/* 7 Lockers */}
                        <div className="space-y-2">
                            {sec1Lockers.map((chain, idx) => (
                                <div key={`lk-${idx}`} className="flex items-center gap-2">
                                    <div className={`w-22 px-2.5 py-2 rounded-xl border font-mono text-xs font-extrabold text-center shrink-0 ${
                                        sec1LastIdx === idx
                                            ? sec1Collision
                                                ? 'bg-[#FEF3C7] border-[#B45309] text-[#B45309]'
                                                : 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]'
                                            : 'bg-[#F8FAFC] border-[#CBD5E1] text-[#0F172A]'
                                    }`}>
                                        Locker {idx}
                                    </div>
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        {chain.map((val, cIdx) => (
                                            <React.Fragment key={`c-${idx}-${cIdx}`}>
                                                <span className="px-3 py-1.5 rounded-xl bg-white border-2 border-[#047857] text-[#047857] font-mono text-xs font-extrabold">
                                                    {val}
                                                </span>
                                                <span className="text-[#475569] text-xs font-mono">-&gt;</span>
                                            </React.Fragment>
                                        ))}
                                        <span className="text-xs font-mono text-[#94A3B8]">NULL</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className={`p-3 rounded-xl border text-xs font-bold ${
                            sec1Collision ? 'bg-[#FEF3C7] border-[#B45309] text-[#B45309]' : 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]'
                        }`}>
                            {sec1Msg}
                        </div>

                        <ReferenceCodeCard
                            title="Hash Function & Separate Chaining"
                            badge="M = 7 Lockers"
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={sec1Collision ? 'insert' : 'hash'}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => setActiveSection(2)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 2: INTERACTIVE SEPARATE CHAINING LAB */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    2. Interactive Separate Chaining Locker Lab
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Insert, Search, or Delete keys and watch{' '}
                                    <JargonTip
                                        term="Average O(1 + λ) vs. Worst-Case O(N)"
                                        meaning="With short chains (small λ), search takes O(1); if all keys collide into 1 bucket, it degrades to O(N)."
                                    />.
                                </p>
                            </div>
                            <div className="flex flex-wrap gap-2 text-xs font-bold">
                                <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8]">N = {totalItemsN}</span>
                                <span className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0]">M = 7</span>
                                <span className={`px-2.5 py-1 rounded-lg border ${Number(loadFactor) > 0.75 ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]' : 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'}`}>
                                    λ = {loadFactor}
                                </span>
                                <span className="px-2.5 py-1 rounded-lg bg-[#FEF3C7] border border-[#FCD34D] text-[#B45309]">
                                    Comps: {opCurrent.comps}
                                </span>
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <div className="flex flex-wrap items-center gap-2">
                                <input type="number" value={labInput} onChange={(e) => setLabInput(e.target.value)} className="w-18 px-2.5 py-1.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-bold" />
                                <button type="button" onClick={() => runLabOp('insert')} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                    <Plus size={13} /> Insert
                                </button>
                                <button type="button" onClick={() => runLabOp('search')} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#EFF6FF] border border-[#1D4ED8] text-[#1D4ED8] text-xs font-bold">
                                    <Search size={13} /> Search
                                </button>
                                <button type="button" onClick={() => runLabOp('delete')} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FFF1F2] border border-[#BE123C] text-[#BE123C] text-xs font-bold">
                                    <Trash2 size={13} /> Delete
                                </button>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button type="button" onClick={() => { setOpPlaying(false); setOpIdx(i => Math.max(0, i - 1)); }} disabled={opIdx === 0} className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipBack size={13} />
                                </button>
                                <button type="button" onClick={() => setOpPlaying(p => !p)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                    {opPlaying ? <Pause size={13} /> : <Play size={13} />}
                                </button>
                                <button type="button" onClick={() => { setOpPlaying(false); setOpIdx(i => Math.min(opTrace.length - 1, i + 1)); }} disabled={opIdx >= opTrace.length - 1} className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipForward size={13} />
                                </button>
                                <div className="flex items-center bg-white rounded-xl p-0.5 border border-[#E2E8F0]">
                                    {[1, 2, 4].map(spd => (
                                        <button key={spd} type="button" onClick={() => setOpSpeed(spd)} className={`px-2 py-1 rounded-lg text-[10px] font-bold ${opSpeed === spd ? 'bg-[#134E4A] text-white' : 'text-[#475569]'}`}>
                                            {spd}x
                                        </button>
                                    ))}
                                </div>
                                <button type="button" onClick={() => { setOpPlaying(false); setBuckets(INITIAL_BUCKETS); setOpIdx(0); }} className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs">
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                        </div>

                        {/* 7-Bucket Table */}
                        <div className="space-y-2">
                            {buckets.map((chain, bIdx) => (
                                <div key={`b-${bIdx}`} className="flex items-center gap-2">
                                    <div className={`w-20 px-2 py-2 rounded-xl border font-mono text-xs font-extrabold text-center shrink-0 ${
                                        opCurrent.bucketIdx === bIdx ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]' : 'bg-[#F8FAFC] border-[#CBD5E1]'
                                    }`}>
                                        [{bIdx}]
                                    </div>
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        {chain.map((val, nIdx) => {
                                            const isTarget = opCurrent.bucketIdx === bIdx && opCurrent.nodeIdx === nIdx;
                                            let cls = 'bg-white border-[#CBD5E1] text-[#0F172A]';
                                            if (isTarget) {
                                                cls = opCurrent.status === 'hit'
                                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                                    : opCurrent.status === 'collision'
                                                        ? 'bg-[#FEF3C7] border-[#B45309] text-[#B45309]'
                                                        : 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]';
                                            }
                                            return (
                                                <React.Fragment key={`n-${bIdx}-${val}`}>
                                                    <span className={`px-3 py-1.5 rounded-xl border-2 font-mono text-xs font-extrabold ${cls}`}>
                                                        {val}
                                                    </span>
                                                    <span className="text-xs font-mono text-[#475569]">-&gt;</span>
                                                </React.Fragment>
                                            );
                                        })}
                                        <span className="text-xs font-mono text-[#94A3B8]">NULL</span>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className={`p-3 rounded-xl border text-xs font-bold ${
                            opCurrent.status === 'miss'
                                ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                                : opCurrent.status === 'hit'
                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A]'
                        }`}>
                            {opCurrent.bubble}
                        </div>

                        <ReferenceCodeCard
                            title="Chaining Operations (Live Highlight)"
                            badge={`Step ${opIdx + 1}/${opTrace.length}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={opCurrent.tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => { setActiveSection(3); setOpPlaying(false); }} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 3: LOAD FACTOR & DYNAMIC REHASHING */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    3. Load Factor λ = N / M &amp; Dynamic Rehashing Rescue
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    All multiples of 7 ({TRAP_KEYS.join(', ')}) pile into Bucket 0 when M = 7!{' '}
                                    <JargonTip
                                        term="Prime Table Size M & Dynamic Rehashing"
                                        meaning="Doubling to a prime size (7 -> 17) and recomputing key % 17 scatters clustered chains back to O(1)!"
                                    />
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => { setRehashed(r => !r); onLog?.('Toggled Dynamic Rehash M=7 -> M=17'); }}
                                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#134E4A] text-white text-xs font-extrabold"
                            >
                                <RefreshCw size={13} /> {rehashed ? 'Reset to M = 7 Trap' : 'Trigger Dynamic Rehash (M = 7 -> 17 Prime)'}
                            </button>
                        </div>

                        <div className={`p-3 rounded-xl border text-xs font-extrabold ${
                            rehashed ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]' : 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                        }`}>
                            {rehashed
                                ? `Rehashed to M = 17 Prime! Load Factor λ = 6 / 17 = 0.35 — every key sits in its own O(1) bucket!`
                                : `Load Factor λ = 6 / 7 = 0.86 (> 0.75)! All 6 keys collided into Bucket 0 -> O(N) chain bottleneck!`}
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                            {rehashedBuckets.map((chain, i) => (
                                <div key={`rh-${i}`} className={`p-2.5 rounded-xl border font-mono text-xs flex items-center gap-2 ${
                                    !rehashed && i === 0 ? 'bg-[#FFF1F2] border-[#BE123C]' : chain.length > 0 ? 'bg-[#ECFDF5] border-[#047857]' : 'bg-[#F8FAFC] border-[#E2E8F0]'
                                }`}>
                                    <span className="font-extrabold">[{i}]</span>
                                    <span>{chain.length > 0 ? chain.join(' -> ') : 'NULL'}</span>
                                </div>
                            ))}
                        </div>

                        <ReferenceCodeCard
                            title="Load Factor & Dynamic Rehashing"
                            badge={rehashed ? 'M = 17 (Balanced)' : 'λ > 0.75 Alert'}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="rehash"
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
                    Check Your Understanding (Module 8.1 Hashing by Chaining Mini-Quiz)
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
