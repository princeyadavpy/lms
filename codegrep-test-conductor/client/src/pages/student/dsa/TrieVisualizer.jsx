import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Gauge,
    GitBranch,
    HelpCircle,
    Pause,
    Play,
    Plus,
    RotateCcw,
    Search,
    SkipBack,
    SkipForward,
    Sparkles,
    Terminal,
    Trash2,
    XCircle
} from 'lucide-react';

const INITIAL_WORDS = ['CAT', 'CAR', 'CART', 'CAP', 'DOG', 'DOT'];

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const TRIE_SNIPPETS = {
    cpp: [
        { tag: 'struct', text: 'struct TrieNode { TrieNode* children[26]; bool isEndOfWord; };' },
        { tag: 'nav', text: "int idx = ch - 'a'; if (!curr->children[idx]) curr->children[idx] = new TrieNode(); curr = curr->children[idx];" },
        { tag: 'end-mark', text: 'curr->isEndOfWord = true; // Mark complete word' },
        { tag: 'search', text: 'return curr != nullptr && curr->isEndOfWord; // Exact match vs startsWith' },
        { tag: 'auto', text: 'collectWords(prefixNode, currentWord, results); // DFS Autocomplete' }
    ],
    python: [
        { tag: 'struct', text: 'class TrieNode: def __init__(self): self.children = {}; self.is_end = False' },
        { tag: 'nav', text: 'if ch not in curr.children: curr.children[ch] = TrieNode()\ncurr = curr.children[ch]' },
        { tag: 'end-mark', text: 'curr.is_end = True  # Mark complete word' },
        { tag: 'search', text: 'return curr is not None and curr.is_end  # Exact vs prefix' },
        { tag: 'auto', text: 'collect_words(prefix_node, current_word, results)  # DFS Autocomplete' }
    ],
    js: [
        { tag: 'struct', text: 'class TrieNode { constructor() { this.children = {}; this.isEndOfWord = false; } }' },
        { tag: 'nav', text: 'if (!curr.children[ch]) curr.children[ch] = new TrieNode(); curr = curr.children[ch];' },
        { tag: 'end-mark', text: 'curr.isEndOfWord = true; // Mark complete word' },
        { tag: 'search', text: 'return curr !== null && curr.isEndOfWord; // Exact match vs startsWith' },
        { tag: 'auto', text: 'collectWords(prefixNode, currentWord, results); // DFS Autocomplete' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'struct TrieNode { TrieNode* children[26]; bool isEndOfWord; };',
        meaning: '26-way branching node + boolean end-of-word flag.'
    },
    {
        code: "int idx = ch - 'a'; if (!curr->children[idx]) curr->children[idx] = new TrieNode();",
        meaning: 'Character-to-index (0..25) navigation & lazy node creation.'
    },
    {
        code: 'curr->isEndOfWord = true;',
        meaning: 'Marks a complete word so prefixes like "CA" are not confused with "CAR".'
    },
    {
        code: 'return curr != nullptr && curr->isEndOfWord;',
        meaning: 'Exact search() checks isEndOfWord, whereas startsWith() only checks curr != nullptr.'
    },
    {
        code: 'collectWords(prefixNode, currentWord, results);',
        meaning: 'DFS Autocomplete collecting all words sharing the prefix.'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'If "CART" is in a Trie, what happens when you call search("CA") vs. startsWith("CA")?',
        options: [
            'search("CA") returns false (isEndOfWord is false), while startsWith("CA") returns true!',
            'Both return true',
            'Both return false'
        ],
        correctIdx: 0,
        explanation: 'The path C -> A exists (so startsWith("CA") is true), but A.isEndOfWord is false because "CA" was never inserted.'
    },
    {
        question: 'When deleting "CAR" from a Trie that also stores "CART", what should happen to the node R?',
        options: [
            'Delete C, A, and R from memory',
            'Simply flip R.isEndOfWord = false (lazy unmark) so "CART" stays intact!',
            'Delete the entire Trie'
        ],
        correctIdx: 1,
        explanation: 'Because "CART" still uses C -> A -> R, we must NOT delete those nodes — we only unmark R.isEndOfWord.'
    },
    {
        question: 'What is the time complexity of searching a word of length L in a Trie with 1,000,000 words?',
        options: [
            'O(1,000,000 * L)',
            'O(L) — depends ONLY on the word length L, not the number of words N!',
            'O(N log N)'
        ],
        correctIdx: 1,
        explanation: 'Each character takes 1 O(1) pointer jump in children[26], so search/insert takes O(L) regardless of dictionary size!'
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
    const lines = TRIE_SNIPPETS[codeLang] || TRIE_SNIPPETS.cpp;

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

// Build Trie data structure from word list
function buildTrie(words) {
    let nextId = 1;
    const root = { id: 0, char: 'ROOT', prefix: '', isEnd: false, children: {} };
    words.forEach(raw => {
        const w = raw.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 8);
        if (!w) return;
        let cur = root;
        for (let i = 0; i < w.length; i++) {
            const ch = w[i];
            if (!cur.children[ch]) {
                cur.children[ch] = {
                    id: nextId++,
                    char: ch,
                    prefix: cur.prefix + ch,
                    isEnd: false,
                    children: {}
                };
            }
            cur = cur.children[ch];
        }
        cur.isEnd = true;
    });
    return root;
}

function layoutTrie(root) {
    const nodes = [];
    const edges = [];
    let leafCounter = 0;

    const assignX = (node, depth) => {
        const keys = Object.keys(node.children).sort();
        const y = 26 + depth * 54;
        if (keys.length === 0) {
            const x = 40 + leafCounter * 64;
            leafCounter += 1;
            nodes.push({ ...node, x, y });
            return x;
        }
        const childXs = keys.map(k => {
            const cx = assignX(node.children[k], depth + 1);
            edges.push({ from: node.id, to: node.children[k].id, ch: k });
            return cx;
        });
        const x = (childXs[0] + childXs[childXs.length - 1]) / 2;
        nodes.push({ ...node, x, y });
        return x;
    };

    assignX(root, 0);
    const maxX = Math.max(420, ...nodes.map(n => n.x + 45));
    const maxY = Math.max(210, ...nodes.map(n => n.y + 35));
    const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
    return { nodes, edges, byId, width: maxX, height: maxY };
}

function buildOpTrace(root, op, rawWord) {
    const word = rawWord.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 8);
    if (!word) return [{ pathIds: [0], status: 'active', tag: 'struct', bubble: 'Type A–Z letters to run an operation.' }];

    const steps = [];
    let cur = root;
    const path = [0];

    for (let i = 0; i < word.length; i++) {
        const ch = word[i];
        if (!cur.children[ch]) {
            if (op === 'insert') {
                steps.push({
                    pathIds: [...path],
                    status: 'create',
                    tag: 'nav',
                    bubble: `Char '${ch}' missing at "${cur.prefix || 'ROOT'}" -> creating new node '${ch}'!`
                });
                return steps;
            }
            steps.push({
                pathIds: [...path],
                status: 'fail',
                tag: 'search',
                bubble: `Dead end at '${ch}' (nullptr)! "${word}" is NOT in the Trie.`
            });
            return steps;
        }
        cur = cur.children[ch];
        path.push(cur.id);
        steps.push({
            pathIds: [...path],
            status: 'active',
            tag: 'nav',
            bubble: `Step ${i + 1}: follow '${ch}' (index ${ch.charCodeAt(0) - 65}) -> prefix "${cur.prefix}".`
        });
    }

    if (op === 'insert') {
        steps.push({
            pathIds: [...path],
            status: 'match',
            tag: 'end-mark',
            bubble: `Inserted "${word}" and set isEndOfWord = true at '${cur.char}'!`
        });
    } else if (op === 'startsWith') {
        steps.push({
            pathIds: [...path],
            status: 'match',
            tag: 'search',
            bubble: `startsWith("${word}") = TRUE! Full prefix path exists in O(${word.length}).`
        });
    } else if (cur.isEnd) {
        steps.push({
            pathIds: [...path],
            status: 'match',
            tag: 'search',
            bubble: `search("${word}") = TRUE! Path exists AND isEndOfWord == true!`
        });
    } else {
        steps.push({
            pathIds: [...path],
            status: 'fail',
            tag: 'search',
            bubble: `Reached '${cur.char}', path exists, BUT isEndOfWord is FALSE — "${word}" was never inserted as a full word!`
        });
    }

    return steps;
}

export default function TrieVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Shared Trie words
    const [words, setWords] = useState(INITIAL_WORDS);
    const trieRoot = useMemo(() => buildTrie(words), [words]);
    const layout = useMemo(() => layoutTrie(trieRoot), [trieRoot]);

    // Section 1 state
    const [inputWord, setInputWord] = useState('CAR');
    const [opType, setOpType] = useState('search'); // 'insert' | 'search' | 'startsWith'
    const [opSteps, setOpSteps] = useState(() => buildOpTrace(buildTrie(INITIAL_WORDS), 'search', 'CAR'));
    const [opIdx, setOpIdx] = useState(0);
    const [opPlaying, setOpPlaying] = useState(false);
    const [opSpeed, setOpSpeed] = useState(1);

    // Section 2 state: Autocomplete + Safe Delete
    const [autoPrefix, setAutoPrefix] = useState('CA');
    const [deleteMsg, setDeleteMsg] = useState('');

    // Section 3 state: TrieNode X-Ray
    const [xrayNodeId, setXrayNodeId] = useState(0);

    // Quiz
    const [quizAnswers, setQuizAnswers] = useState({});

    useEffect(() => {
        if (!opPlaying) return undefined;
        if (opIdx >= opSteps.length - 1) {
            const t = setTimeout(() => setOpPlaying(false), 0);
            return () => clearTimeout(t);
        }
        const delay = opSpeed === 4 ? 250 : opSpeed === 2 ? 500 : 850;
        const timer = setTimeout(() => setOpIdx(i => Math.min(i + 1, opSteps.length - 1)), delay);
        return () => clearTimeout(timer);
    }, [opPlaying, opIdx, opSteps.length, opSpeed]);

    const runOperation = (nextOp, nextWord) => {
        const clean = nextWord.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 8);
        if (!clean) return;
        setOpType(nextOp);
        setInputWord(clean);
        let nextRoot = trieRoot;
        if (nextOp === 'insert' && !words.includes(clean)) {
            const updatedWords = [...words, clean];
            setWords(updatedWords);
            nextRoot = buildTrie(updatedWords);
        }
        const trace = buildOpTrace(nextRoot, nextOp, clean);
        setOpSteps(trace);
        setOpIdx(0);
        setOpPlaying(true);
        onLog?.(`Trie ${nextOp}("${clean}")`);
    };

    const opCurrent = opSteps[Math.min(opIdx, opSteps.length - 1)] || opSteps[0];

    // Section 2 Autocomplete suggestions
    const autoMatches = useMemo(() => {
        const p = autoPrefix.toUpperCase().replace(/[^A-Z]/g, '');
        if (!p) return words;
        return words.filter(w => w.startsWith(p));
    }, [words, autoPrefix]);

    const handleSafeDelete = (targetWord) => {
        if (!words.includes(targetWord)) {
            setDeleteMsg(`"${targetWord}" is already removed.`);
            return;
        }
        setWords(prev => prev.filter(w => w !== targetWord));
        if (targetWord === 'CAR') {
            setDeleteMsg('Deleted "CAR" via Lazy Unmark: flipped R.isEndOfWord = false while keeping C -> A -> R -> T intact for "CART"!');
        } else if (targetWord === 'DOG') {
            setDeleteMsg('Deleted "DOG" and safely pruned unused leaf "G" bottom-up while keeping "DOT" intact!');
        } else {
            setDeleteMsg(`Safely deleted "${targetWord}".`);
        }
        onLog?.(`Trie delete("${targetWord}")`);
    };

    const xrayNode = layout.byId[xrayNodeId] || layout.byId[0];

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'Shared-Letter Road Map',
            subtitle: 'insert, search & startsWith',
            icon: GitBranch
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'Autocomplete & Safe Delete',
            subtitle: 'DFS Prefix Collector & Pruning',
            icon: Search
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'Inside TrieNode & O(L) Race',
            subtitle: 'children[26] X-Ray & Speed',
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
                        Module 7.8 • Trie (Prefix Tree)
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                        Share Letters Instead of Repeating Them — Instant O(L) Autocomplete!
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed">
                        A{' '}
                        <JargonTip
                            term="Trie / Prefix Tree"
                            meaning="A tree where every edge/node represents one letter, compressing shared prefixes like CA in CAT, CAR, CART."
                        />{' '}
                        uses{' '}
                        <JargonTip
                            term="ch - 'a' Index Mapping 0..25"
                            meaning="Turns any uppercase/lowercase letter into slot 0..25 inside children[26] for O(1) jumps."
                        />{' '}
                        and an{' '}
                        <JargonTip
                            term="isEndOfWord Flag"
                            meaning="Marks where a complete word ends, separating search() (exact word) from startsWith() (prefix)."
                        />.
                    </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs space-y-1">
                    <div className="text-[#475569] font-bold">Trie Speed (Length L)</div>
                    <div className="font-mono text-[#047857] font-bold">insert / search: O(L)</div>
                    <div className="font-mono text-[#1D4ED8] font-bold">startsWith: O(L)</div>
                    <div className="font-mono text-[#134E4A] font-bold">Independent of N words!</div>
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

            {/* SECTION 1: SHARED-LETTER ROAD MAP */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    1. Shared-Letter Road Map (<code className="font-mono">insert</code>, <code className="font-mono">search</code> &amp; <code className="font-mono">startsWith</code>)
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Green <code className="font-mono">END</code> badges mark complete words (<code className="font-mono">isEndOfWord = true</code>).
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                <button type="button" onClick={() => runOperation('insert', 'CARD')} className="px-2.5 py-1 rounded-xl bg-[#FEF3C7] border border-[#B45309] text-[#B45309] text-[11px] font-bold">
                                    Insert &quot;CARD&quot;
                                </button>
                                <button type="button" onClick={() => runOperation('search', 'CAR')} className="px-2.5 py-1 rounded-xl bg-[#ECFDF5] border border-[#047857] text-[#047857] text-[11px] font-bold">
                                    Search &quot;CAR&quot;
                                </button>
                                <button type="button" onClick={() => runOperation('search', 'CA')} className="px-2.5 py-1 rounded-xl bg-[#FFF1F2] border border-[#BE123C] text-[#BE123C] text-[11px] font-bold">
                                    Search &quot;CA&quot; (False!)
                                </button>
                                <button type="button" onClick={() => runOperation('startsWith', 'CA')} className="px-2.5 py-1 rounded-xl bg-[#EFF6FF] border border-[#1D4ED8] text-[#1D4ED8] text-[11px] font-bold">
                                    StartsWith &quot;CA&quot; (True!)
                                </button>
                                <button type="button" onClick={() => runOperation('search', 'COW')} className="px-2.5 py-1 rounded-xl bg-[#FFF1F2] border border-[#BE123C] text-[#BE123C] text-[11px] font-bold">
                                    Search &quot;COW&quot; (Dead end)
                                </button>
                            </div>
                        </div>

                        {/* Input & Playback */}
                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <div className="flex flex-wrap items-center gap-2">
                                <input
                                    type="text"
                                    value={inputWord}
                                    maxLength={8}
                                    onChange={(e) => setInputWord(e.target.value.toUpperCase())}
                                    className="w-24 px-2.5 py-1.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-mono font-extrabold uppercase"
                                />
                                <button type="button" onClick={() => runOperation('insert', inputWord)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                    <Plus size={13} /> Insert
                                </button>
                                <button type="button" onClick={() => runOperation('search', inputWord)} className="px-3 py-1.5 rounded-xl bg-[#EFF6FF] border border-[#1D4ED8] text-[#1D4ED8] text-xs font-bold">
                                    Search
                                </button>
                                <button type="button" onClick={() => runOperation('startsWith', inputWord)} className="px-3 py-1.5 rounded-xl bg-[#ECFDF5] border border-[#047857] text-[#047857] text-xs font-bold">
                                    StartsWith
                                </button>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button type="button" onClick={() => { setOpPlaying(false); setOpIdx(i => Math.max(0, i - 1)); }} disabled={opIdx === 0} className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipBack size={13} />
                                </button>
                                <button type="button" onClick={() => setOpPlaying(p => !p)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                    {opPlaying ? <Pause size={13} /> : <Play size={13} />}
                                </button>
                                <button type="button" onClick={() => { setOpPlaying(false); setOpIdx(i => Math.min(opSteps.length - 1, i + 1)); }} disabled={opIdx >= opSteps.length - 1} className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipForward size={13} />
                                </button>
                                <div className="flex items-center bg-white rounded-xl p-0.5 border border-[#E2E8F0]">
                                    {[1, 2, 4].map(spd => (
                                        <button key={spd} type="button" onClick={() => setOpSpeed(spd)} className={`px-2 py-1 rounded-lg text-[10px] font-bold ${opSpeed === spd ? 'bg-[#134E4A] text-white' : 'text-[#475569]'}`}>
                                            {spd}x
                                        </button>
                                    ))}
                                </div>
                                <button type="button" onClick={() => { setOpPlaying(false); setWords(INITIAL_WORDS); setOpIdx(0); }} className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs">
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                        </div>

                        {/* Trie SVG */}
                        <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0] overflow-x-auto">
                            <svg viewBox={`0 0 ${layout.width} ${layout.height}`} className="w-full min-w-[380px] max-h-[270px] mx-auto select-none">
                                {layout.edges.map(e => {
                                    const from = layout.byId[e.from];
                                    const to = layout.byId[e.to];
                                    const onPath = opCurrent.pathIds.includes(e.from) && opCurrent.pathIds.includes(e.to);
                                    return (
                                        <line
                                            key={`te-${e.from}-${e.to}`}
                                            x1={from.x}
                                            y1={from.y}
                                            x2={to.x}
                                            y2={to.y}
                                            stroke={onPath ? (opCurrent.status === 'fail' ? '#BE123C' : opCurrent.status === 'match' ? '#047857' : '#1D4ED8') : '#CBD5E1'}
                                            strokeWidth={onPath ? 3 : 2}
                                        />
                                    );
                                })}
                                {layout.nodes.map(n => {
                                    const onPath = opCurrent.pathIds.includes(n.id);
                                    const isLast = opCurrent.pathIds[opCurrent.pathIds.length - 1] === n.id;
                                    let fill = '#FFFFFF';
                                    let stroke = '#CBD5E1';
                                    let text = '#0F172A';
                                    if (isLast && opCurrent.status === 'fail') { fill = '#FFF1F2'; stroke = '#BE123C'; text = '#BE123C'; }
                                    else if (isLast && opCurrent.status === 'match') { fill = '#ECFDF5'; stroke = '#047857'; text = '#047857'; }
                                    else if (onPath) { fill = '#EFF6FF'; stroke = '#1D4ED8'; text = '#1D4ED8'; }

                                    return (
                                        <g key={`tn-${n.id}`}>
                                            <circle cx={n.x} cy={n.y} r={n.id === 0 ? 18 : 16} fill={fill} stroke={stroke} strokeWidth={2.5} />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize={n.id === 0 ? '9' : '12'} fontWeight="800" fill={text}>
                                                {n.char}
                                            </text>
                                            {n.isEnd && (
                                                <g transform={`translate(${n.x + 15}, ${n.y - 13})`}>
                                                    <rect x="-12" y="-7" width="24" height="14" rx="5" fill="#ECFDF5" stroke="#047857" strokeWidth="1" />
                                                    <text x="0" y="3" textAnchor="middle" fontSize="7.5" fontWeight="800" fill="#047857">END</text>
                                                </g>
                                            )}
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>

                        <div className={`p-3 rounded-xl border text-xs font-bold ${
                            opCurrent.status === 'fail'
                                ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                                : opCurrent.status === 'match'
                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A]'
                        }`}>
                            {opCurrent.bubble}
                        </div>

                        <ReferenceCodeCard
                            title="Trie Insert / Search / StartsWith"
                            badge={`${opType}("${inputWord}")`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={opCurrent.tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => { setActiveSection(2); setOpPlaying(false); }} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 2: AUTOCOMPLETE & SAFE DELETE */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div>
                            <h3 className="text-base font-extrabold text-[#0F172A]">
                                2. Live Autocomplete Search Bar &amp; Safe Delete
                            </h3>
                            <p className="text-xs text-[#475569]">
                                Type a prefix to collect all matching words via DFS, or test{' '}
                                <JargonTip
                                    term="Lazy Unmark vs. Node Pruning on Delete"
                                    meaning="If another word shares the path (like CAR inside CART), just flip isEndOfWord = false. Only prune leaf nodes with 0 children."
                                />.
                            </p>
                        </div>

                        {/* Part A: Autocomplete */}
                        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs font-extrabold text-[#0F172A]">Search Bar Prefix:</span>
                                <input
                                    type="text"
                                    value={autoPrefix}
                                    onChange={(e) => setAutoPrefix(e.target.value.toUpperCase())}
                                    placeholder="Type CA or DO"
                                    className="w-32 px-3 py-1.5 rounded-xl border border-[#1D4ED8] bg-white text-xs font-mono font-extrabold uppercase text-[#1D4ED8]"
                                />
                                {['CA', 'DO', 'CAR'].map(p => (
                                    <button key={p} type="button" onClick={() => setAutoPrefix(p)} className="px-2.5 py-1 rounded-lg bg-white border border-[#CBD5E1] text-xs font-bold">
                                        &quot;{p}&quot;
                                    </button>
                                ))}
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs font-bold text-[#475569]">DFS Suggestions:</span>
                                {autoMatches.length === 0 ? (
                                    <span className="text-xs text-[#BE123C] font-bold">No matching words</span>
                                ) : (
                                    autoMatches.map(w => (
                                        <span key={w} className="px-3 py-1 rounded-xl bg-[#ECFDF5] border border-[#047857] text-[#047857] font-mono text-xs font-extrabold">
                                            {w}
                                        </span>
                                    ))
                                )}
                            </div>
                        </div>

                        {/* Part B: Safe Delete */}
                        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                            <div className="text-xs font-extrabold text-[#0F172A]">Safe Delete (The Shared-Branch Trap)</div>
                            <div className="flex flex-wrap items-center gap-2">
                                <button type="button" onClick={() => handleSafeDelete('CAR')} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FEF3C7] border border-[#B45309] text-[#B45309] text-xs font-bold">
                                    <Trash2 size={13} /> Delete &quot;CAR&quot; (Keep &quot;CART&quot;!)
                                </button>
                                <button type="button" onClick={() => handleSafeDelete('DOG')} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FFF1F2] border border-[#BE123C] text-[#BE123C] text-xs font-bold">
                                    <Trash2 size={13} /> Delete &quot;DOG&quot; (Prune &apos;G&apos;)
                                </button>
                                <button type="button" onClick={() => { setWords(INITIAL_WORDS); setDeleteMsg('Restored all initial words.'); }} className="px-3 py-1.5 rounded-xl bg-white border border-[#CBD5E1] text-xs font-bold">
                                    Restore Words
                                </button>
                            </div>
                            {deleteMsg && (
                                <div className="p-3 rounded-xl bg-white border border-[#CBD5E1] text-xs font-bold text-[#0F172A]">
                                    {deleteMsg}
                                </div>
                            )}
                            <div className="text-[11px] font-mono text-[#475569]">
                                Active Dictionary: [{words.join(', ')}]
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="DFS Autocomplete Collector"
                            badge={`${autoMatches.length} matches`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="auto"
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => setActiveSection(3)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 3: INSIDE TRIENODE & BIG-O SHOWDOWN */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    3. Inside a <code className="font-mono">TrieNode</code> (<code className="font-mono">children[26]</code> X-Ray) &amp; Prefix Race
                                </h3>
                                <p className="text-xs text-[#475569]">Click any node pill to inspect its 26 letter slots!</p>
                            </div>
                            <JargonTip
                                term="O(L) Length-Only Complexity"
                                meaning="Searching a 3-letter prefix takes 3 steps whether the dictionary holds 100 or 10,000,000 words."
                            />
                        </div>

                        {/* Node Selector */}
                        <div className="flex flex-wrap gap-1.5">
                            {layout.nodes.map(n => (
                                <button
                                    key={`xr-${n.id}`}
                                    type="button"
                                    onClick={() => setXrayNodeId(n.id)}
                                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border ${
                                        xrayNodeId === n.id
                                            ? 'bg-[#134E4A] text-white border-[#134E4A]'
                                            : 'bg-[#F8FAFC] text-[#0F172A] border-[#E2E8F0]'
                                    }`}
                                >
                                    {n.prefix || 'ROOT'}
                                </button>
                            ))}
                        </div>

                        {/* 26-Slot Grid */}
                        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                            <div className="flex items-center justify-between text-xs font-extrabold">
                                <span>Inspecting Node: &quot;{xrayNode?.prefix || 'ROOT'}&quot;</span>
                                <span className={xrayNode?.isEnd ? 'text-[#047857]' : 'text-[#475569]'}>
                                    isEndOfWord = {xrayNode?.isEnd ? 'true' : 'false'}
                                </span>
                            </div>
                            <div className="grid grid-cols-7 sm:grid-cols-13 gap-1.5">
                                {'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').map(ch => {
                                    const hasChild = Boolean(xrayNode?.children?.[ch]);
                                    return (
                                        <div
                                            key={ch}
                                            className={`p-1.5 rounded-lg border text-center font-mono text-[11px] font-bold ${
                                                hasChild
                                                    ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]'
                                                    : 'bg-white border-[#E2E8F0] text-[#94A3B8]'
                                            }`}
                                        >
                                            {ch}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Prefix Race */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 rounded-2xl bg-[#FFF1F2] border border-[#FECDD3] space-y-1">
                                <div className="text-xs font-extrabold text-[#BE123C]">Array / HashSet Scan (100,000 Words)</div>
                                <div className="text-xs font-mono font-bold text-[#0F172A]">O(N × L) ≈ 300,000 char checks</div>
                                <p className="text-[11px] text-[#BE123C]">Must loop over every word to check startsWith(&quot;CA&quot;).</p>
                            </div>
                            <div className="p-4 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] space-y-1">
                                <div className="text-xs font-extrabold text-[#047857]">Trie Prefix Walk (100,000 Words)</div>
                                <div className="text-xs font-mono font-bold text-[#0F172A]">O(L) = 2 pointer jumps!</div>
                                <p className="text-[11px] text-[#047857]">Jumps straight to C -&gt; A regardless of dictionary size!</p>
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="TrieNode Memory Layout"
                            badge={xrayNode?.prefix || 'ROOT'}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="struct"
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
                    Check Your Understanding (Module 7.8 Trie Mini-Quiz)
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
