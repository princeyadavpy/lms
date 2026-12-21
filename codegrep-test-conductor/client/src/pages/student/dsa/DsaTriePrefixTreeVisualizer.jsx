import React, { useEffect, useMemo, useState } from 'react';
import {
    Check,
    Copy,
    FolderTree,
    Pause,
    Play,
    Plus,
    RotateCcw,
    Search,
    Sparkles,
    Terminal,
} from 'lucide-react';

const PRESET_WORDS = ['cat', 'car', 'cart', 'dog', 'dot'];
const AUTO_INIT_DICT = ['app', 'apple', 'apply', 'api', 'bat', 'ball', 'banana', 'cat', 'car', 'card'];

const QUICK_REF_ROWS = [
    { topic: 'Trie Node', rule: 'children[26] + isEndOfWord (bool flag)' },
    { topic: 'Insert / Search', rule: 'O(L) where L = word length (ignores dictionary size!)' },
    { topic: 'Space', rule: 'O(total chars) — shared prefixes save memory!' },
    { topic: 'Best For', rule: 'Autocomplete, Spell Check, IP Routing' },
];

function buildTrie(words) {
    let nextId = 1;
    const root = { id: 0, ch: 'ROOT', isEnd: false, children: {} };
    words.forEach((w) => {
        let cur = root;
        for (const ch of w) {
            if (!cur.children[ch]) {
                cur.children[ch] = { id: nextId, ch, isEnd: false, children: {} };
                nextId += 1;
            }
            cur = cur.children[ch];
        }
        cur.isEnd = true;
    });
    return { root, nodeCount: nextId - 1 };
}

function layoutTrie(root) {
    const nodes = [];
    const edges = [];
    let leafX = 0;

    function countLeaves(node) {
        const keys = Object.keys(node.children);
        if (keys.length === 0) return 1;
        return keys.reduce((s, k) => s + countLeaves(node.children[k]), 0);
    }

    const totalLeaves = Math.max(1, countLeaves(root));
    const width = 350;
    const stepX = totalLeaves > 1 ? (width - 40) / (totalLeaves - 1) : 0;

    function walk(node, depth) {
        const keys = Object.keys(node.children).sort();
        const y = 20 + depth * 30;
        if (keys.length === 0) {
            const x = totalLeaves === 1 ? width / 2 : 20 + leafX * stepX;
            leafX += 1;
            nodes.push({ id: node.id, ch: node.ch, isEnd: node.isEnd, x, y });
            return x;
        }
        const childXs = keys.map((k) => {
            const cx = walk(node.children[k], depth + 1);
            edges.push({ from: node.id, to: node.children[k].id, x2: cx, y2: 20 + (depth + 1) * 30 });
            return cx;
        });
        const x = (childXs[0] + childXs[childXs.length - 1]) / 2;
        nodes.push({ id: node.id, ch: node.ch, isEnd: node.isEnd, x, y });
        return x;
    }

    walk(root, 0);
    const byId = {};
    nodes.forEach((n) => {
        byId[n.id] = n;
    });
    const fullEdges = edges.map((e) => ({
        ...e,
        x1: byId[e.from].x,
        y1: byId[e.from].y,
    }));
    return { nodes, edges: fullEdges };
}

function buildSearchTrace(root, query, isPrefixMode) {
    let cur = root;
    const pathIds = [0];
    const steps = [
        {
            pathIds: [0],
            status: 'walking',
            line: 1,
            msg: `Start ${isPrefixMode ? 'startsWith' : 'search'}("${query}") at ROOT.`,
        },
    ];

    for (let i = 0; i < query.length; i += 1) {
        const ch = query[i];
        if (!cur.children[ch]) {
            steps.push({
                pathIds: [...pathIds],
                status: 'fail',
                line: 3,
                msg: `FALSE! Missing branch '${ch}' after "${query.slice(0, i)}".`,
            });
            return steps;
        }
        cur = cur.children[ch];
        pathIds.push(cur.id);
        steps.push({
            pathIds: [...pathIds],
            status: 'walking',
            line: 4,
            msg: `Step '${ch}' -> found node!`,
        });
    }

    if (isPrefixMode) {
        steps.push({
            pathIds: [...pathIds],
            status: 'ok',
            line: 6,
            msg: `TRUE! "${query}" is a valid prefix in the Trie!`,
        });
    } else if (cur.isEnd) {
        steps.push({
            pathIds: [...pathIds],
            status: 'ok',
            line: 5,
            msg: `TRUE! "${query}" has the ★ End-of-Word star!`,
        });
    } else {
        steps.push({
            pathIds: [...pathIds],
            status: 'fail',
            line: 5,
            msg: `FALSE! "${query}" is just a hallway — missing ★ End-of-Word star!`,
        });
    }
    return steps;
}

export default function DsaTriePrefixTreeVisualizer() {
    const [activeTab, setActiveTab] = useState('insert');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 15.2 ready: Share letter hallways (Insert), test ★ stars (Search), and run Autocomplete!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: Insert & Build
    const [words, setWords] = useState(['cat', 'car']);
    const [wordInput, setWordInput] = useState('');

    const trieData = useMemo(() => buildTrie(words), [words]);
    const trieSvg = useMemo(() => layoutTrie(trieData.root), [trieData]);
    const totalChars = words.reduce((s, w) => s + w.length, 0);

    const addWord = (raw) => {
        const clean = raw.toLowerCase().replace(/[^a-z]/g, '').slice(0, 8);
        if (!clean || words.includes(clean)) return;
        setWords((prev) => [...prev, clean]);
        setWordInput('');
        appendTrace(`Inserted "${clean}" into Trie — shared existing prefix nodes!`);
    };

    // Tab 2: Search vs StartsWith
    const [query, setQuery] = useState('ca');
    const [isPrefixMode, setIsPrefixMode] = useState(false);
    const [searchStep, setSearchStep] = useState(0);
    const [isPlayingSearch, setIsPlayingSearch] = useState(false);

    const searchTrie = useMemo(() => buildTrie(['cat', 'car', 'cart', 'dog', 'dot']), []);
    const searchSvg = useMemo(() => layoutTrie(searchTrie.root), [searchTrie]);
    const searchTrace = useMemo(
        () => buildSearchTrace(searchTrie.root, query.toLowerCase().replace(/[^a-z]/g, ''), isPrefixMode),
        [searchTrie, query, isPrefixMode]
    );
    const curSearch = searchTrace[Math.min(searchStep, searchTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingSearch) return undefined;
        const t = setTimeout(() => {
            if (searchStep < searchTrace.length - 1) {
                const next = searchStep + 1;
                setSearchStep(next);
                appendTrace(searchTrace[next].msg);
            } else {
                setIsPlayingSearch(false);
            }
        }, 700);
        return () => clearTimeout(t);
    }, [isPlayingSearch, searchStep, searchTrace]);

    // Tab 3: Live Autocomplete Playground
    const [dict, setDict] = useState(AUTO_INIT_DICT);
    const [prefix, setPrefix] = useState('ap');

    const cleanPrefix = prefix.toLowerCase().replace(/[^a-z]/g, '');
    const suggestions = useMemo(
        () => dict.filter((w) => w.startsWith(cleanPrefix)),
        [dict, cleanPrefix]
    );

    const deleteWord = (w) => {
        setDict((prev) => prev.filter((x) => x !== w));
        appendTrace(`Deleted "${w}" (turned off ★ star without breaking longer words like "card"!)`);
    };

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'insert') {
            return [
                'void insert(string word) {',
                '    TrieNode* cur = root;',
                '    for (char c : word) {',
                '        if (!cur->child[c - \'a\']) cur->child[c - \'a\'] = new TrieNode();',
                '        cur = cur->child[c - \'a\'];',
                '    } cur->isEndOfWord = true; // ★ Star!',
                '}',
            ];
        }
        if (activeTab === 'search') {
            return [
                'bool find(string word, bool prefixOnly) {',
                '    TrieNode* cur = root;',
                '    for (char c : word) {',
                '        if (!cur->child[c - \'a\']) return false; // Missing branch',
                '        cur = cur->child[c - \'a\'];',
                '    } return prefixOnly ? true : cur->isEndOfWord;',
                '}',
            ];
        }
        return [
            'vector<string> autocomplete(string prefix) {',
            '    TrieNode* node = walkTo(prefix); // O(L)',
            '    vector<string> res;',
            '    dfsCollect(node, prefix, res); // Collect ★ words!',
            '    return res;',
            '}',
        ];
    })();

    const activeLine =
        activeTab === 'insert'
            ? 6
            : activeTab === 'search'
            ? curSearch.line
            : 4;
    const isErrorLine = activeTab === 'search' && curSearch.status === 'fail';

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
                        MODULE 15.2
                    </span>
                    {[
                        { id: 'insert', label: '1. Insert & Build (Share Prefixes)', icon: <FolderTree className="w-3.5 h-3.5" /> },
                        { id: 'search', label: '2. Search vs. StartsWith', icon: <Search className="w-3.5 h-3.5" /> },
                        { id: 'autocomplete', label: '3. Autocomplete Playground', icon: <Sparkles className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingSearch(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ trie_prefix_tree.cpp</span>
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
                    {activeTab === 'insert' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {PRESET_WORDS.map((w) => (
                                        <button
                                            key={w}
                                            type="button"
                                            onClick={() => addWord(w)}
                                            disabled={words.includes(w)}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                words.includes(w)
                                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] hover:border-[#2DD4BF]'
                                            }`}
                                        >
                                            +{w}
                                        </button>
                                    ))}
                                    <input
                                        type="text"
                                        placeholder="word"
                                        value={wordInput}
                                        onChange={(e) => setWordInput(e.target.value)}
                                        className="w-20 px-2 py-1 rounded-lg text-[11px] font-mono border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => addWord(wordInput)}
                                        className="inline-flex items-center gap-0.5 px-2 py-1 rounded-lg text-[11px] font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Plus className="w-3 h-3" /> Insert
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setWords(['cat', 'car'])}
                                    className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <svg viewBox="0 0 350 156" className="w-full max-w-[350px] mx-auto select-none">
                                {trieSvg.edges.map((e, i) => (
                                    <line key={i} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="#94A3B8" strokeWidth="2" />
                                ))}
                                {trieSvg.nodes.map((n) => (
                                    <g key={n.id}>
                                        <circle
                                            cx={n.x}
                                            cy={n.y}
                                            r={n.id === 0 ? 13 : 11}
                                            fill={n.isEnd ? '#047857' : '#0D181B'}
                                            stroke={n.isEnd ? '#2DD4BF' : '#94A3B8'}
                                            strokeWidth="2"
                                        />
                                        <text x={n.x} y={n.y + 3.5} textAnchor="middle" fill="#FFFFFF" fontSize={n.id === 0 ? '7.5' : '10'} fontFamily="monospace" fontWeight="bold">
                                            {n.ch}
                                        </text>
                                        {n.isEnd && (
                                            <text x={n.x + 12} y={n.y - 6} fontSize="10" fill="#F59E0B">★</text>
                                        )}
                                    </g>
                                ))}
                            </svg>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                Letters Saved by Sharing: {totalChars} chars total → only {trieData.nodeCount} Trie nodes! (★ = isEndOfWord)
                            </div>
                        </div>
                    )}

                    {activeTab === 'search' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <input
                                        type="text"
                                        value={query}
                                        onChange={(e) => {
                                            setQuery(e.target.value);
                                            setSearchStep(0);
                                            setIsPlayingSearch(false);
                                        }}
                                        className="w-20 px-2 py-1 rounded-lg text-xs font-mono border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPrefixMode(false);
                                            setSearchStep(0);
                                            setIsPlayingSearch(true);
                                        }}
                                        className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                            !isPrefixMode
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        Run search()
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPrefixMode(true);
                                            setSearchStep(0);
                                            setIsPlayingSearch(true);
                                        }}
                                        className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                            isPrefixMode
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        Run startsWith()
                                    </button>
                                    {['car', 'ca', 'cart', 'cab'].map((chip) => (
                                        <button
                                            key={chip}
                                            type="button"
                                            onClick={() => {
                                                setQuery(chip);
                                                setSearchStep(0);
                                                setIsPlayingSearch(false);
                                            }}
                                            className="px-1.5 py-0.5 rounded text-[10.5px] font-mono border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                        >
                                            &quot;{chip}&quot;
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setSearchStep((s) => (s >= searchTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({searchStep + 1}/{searchTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingSearch((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingSearch ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingSearch(false);
                                            setSearchStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <svg viewBox="0 0 350 156" className="w-full max-w-[350px] mx-auto select-none">
                                {searchSvg.edges.map((e, i) => {
                                    const onPath = curSearch.pathIds.includes(e.from) && curSearch.pathIds.includes(e.to);
                                    return (
                                        <line
                                            key={i}
                                            x1={e.x1}
                                            y1={e.y1}
                                            x2={e.x2}
                                            y2={e.y2}
                                            stroke={onPath ? '#2DD4BF' : '#94A3B8'}
                                            strokeWidth={onPath ? '3' : '1.5'}
                                        />
                                    );
                                })}
                                {searchSvg.nodes.map((n) => {
                                    const onPath = curSearch.pathIds.includes(n.id);
                                    return (
                                        <g key={n.id}>
                                            <circle
                                                cx={n.x}
                                                cy={n.y}
                                                r={n.id === 0 ? 13 : 11}
                                                fill={onPath ? (curSearch.status === 'fail' ? '#E11D48' : '#047857') : '#0D181B'}
                                                stroke={onPath ? '#2DD4BF' : '#94A3B8'}
                                                strokeWidth="2"
                                            />
                                            <text x={n.x} y={n.y + 3.5} textAnchor="middle" fill="#FFFFFF" fontSize={n.id === 0 ? '7.5' : '10'} fontFamily="monospace" fontWeight="bold">
                                                {n.ch}
                                            </text>
                                            {n.isEnd && <text x={n.x + 12} y={n.y - 6} fontSize="10" fill="#F59E0B">★</text>}
                                        </g>
                                    );
                                })}
                            </svg>

                            <div
                                className={`mt-2 rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curSearch.status === 'fail'
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {curSearch.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'autocomplete' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3 space-y-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <input
                                        type="text"
                                        placeholder="Type prefix..."
                                        value={prefix}
                                        onChange={(e) => setPrefix(e.target.value)}
                                        className="w-28 px-2.5 py-1 rounded-lg text-xs font-mono border border-[#2DD4BF] bg-slate-50 dark:bg-[#0D181B]"
                                    />
                                    {['ap', 'ba', 'ca'].map((p) => (
                                        <button
                                            key={p}
                                            type="button"
                                            onClick={() => setPrefix(p)}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                cleanPrefix === p
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            &quot;{p}&quot;
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setDict(AUTO_INIT_DICT);
                                        setPrefix('ap');
                                    }}
                                    className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    title="Reset Dictionary"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <div className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
                                Suggestions for &quot;{cleanPrefix}&quot; (click × to delete a word — its ★ turns off without breaking longer words!):
                            </div>

                            <div className="flex flex-wrap gap-2 min-h-[42px]">
                                {suggestions.length === 0 ? (
                                    <span className="text-xs font-mono text-rose-500">No matches in Trie!</span>
                                ) : (
                                    suggestions.map((w) => (
                                        <span
                                            key={w}
                                            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-mono font-bold bg-[#ECFDF5] text-[#047857] border border-[#047857]/40 dark:bg-[#134E4A] dark:text-[#2DD4BF]"
                                        >
                                            <span>
                                                <u>{cleanPrefix}</u>
                                                {w.slice(cleanPrefix.length)}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => deleteWord(w)}
                                                className="text-rose-500 hover:text-rose-700 font-bold"
                                                title={`Delete ${w}`}
                                            >
                                                ×
                                            </button>
                                        </span>
                                    ))
                                )}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Trie Concept</th>
                                    <th className="px-3 py-1.5 font-semibold">Rule &amp; Complexity</th>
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
