import React, { useEffect, useMemo, useState } from 'react';
import {
    Check,
    Copy,
    GitBranch,
    Layers,
    ListOrdered,
    Pause,
    Play,
    Plus,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const INIT_SKIP_NODES = [
    { val: 3, height: 1 },
    { val: 6, height: 2 },
    { val: 7, height: 1 },
    { val: 9, height: 1 },
    { val: 12, height: 3 },
    { val: 19, height: 1 },
    { val: 25, height: 2 },
];

const SUFFIX_WORDS = [
    { id: 'banana', label: '"BANANA$"', word: 'BANANA$' },
    { id: 'ababa', label: '"ABABA$"', word: 'ABABA$' },
];

// Compressed Suffix Tree nodes/edges for "BANANA$"
const COMP_NODES = [
    { id: 'r', label: 'ROOT', x: 175, y: 20, leaf: null },
    { id: 'a', label: 'A', x: 75, y: 65, leaf: null, edge: 'A' },
    { id: 'na', label: 'NA', x: 175, y: 65, leaf: null, edge: 'NA' },
    { id: 'ban', label: '[0]', x: 265, y: 65, leaf: 0, edge: 'BANANA$' },
    { id: 'end', label: '[6]', x: 325, y: 65, leaf: 6, edge: '$' },
    { id: 'a_end', label: '[5]', x: 35, y: 124, leaf: 5, edge: '$' },
    { id: 'a_na', label: 'NA', x: 105, y: 124, leaf: null, edge: 'NA' },
    { id: 'na_end', label: '[4]', x: 155, y: 124, leaf: 4, edge: '$' },
    { id: 'na_na', label: '[2]', x: 210, y: 124, leaf: 2, edge: 'NA$' },
    { id: 'a_na_end', label: '[3]', x: 80, y: 150, leaf: 3, edge: '$' },
    { id: 'a_na_na', label: '[1]', x: 130, y: 150, leaf: 1, edge: 'NA$' },
];

const COMP_EDGES = [
    ['r', 'a'],
    ['r', 'na'],
    ['r', 'ban'],
    ['r', 'end'],
    ['a', 'a_end'],
    ['a', 'a_na'],
    ['na', 'na_end'],
    ['na', 'na_na'],
    ['a_na', 'a_na_end'],
    ['a_na', 'a_na_na'],
];

const QUICK_REF_ROWS = [
    { topic: 'Skip List', rule: 'Multi-level linked list with coin-flip towers → avg O(log n) search/insert' },
    { topic: 'Suffix Array', rule: 'Sorted list of all suffix start indices → O(m log n) pattern search' },
    { topic: 'Suffix Tree', rule: 'Compressed Trie of all suffixes → O(m) pattern search!' },
    { topic: 'Best For', rule: 'Skip List → Redis/LevelDB | Suffix Array/Tree → DNA & Ctrl+F Search' },
];

function buildSkipSearchTrace(nodes, target) {
    const steps = [
        {
            lvl: 2,
            val: null,
            action: 'start',
            hops: 0,
            line: 1,
            msg: `Search ${target}: Start at top-left Express Lane (Level 2).`,
        },
    ];
    let lvl = 2;
    let curIdx = -1; // -1 = HEAD
    let hops = 0;

    while (lvl >= 0) {
        let nextIdx = -1;
        for (let i = curIdx + 1; i < nodes.length; i += 1) {
            if (nodes[i].height > lvl) {
                nextIdx = i;
                break;
            }
        }
        if (nextIdx !== -1 && nodes[nextIdx].val <= target) {
            curIdx = nextIdx;
            hops += 1;
            const found = nodes[curIdx].val === target;
            steps.push({
                lvl,
                val: nodes[curIdx].val,
                action: found ? 'found' : 'right',
                hops,
                line: found ? 5 : 3,
                msg: found
                    ? `FOUND ${target} at Level ${lvl} in ${hops} Skip List hops!`
                    : `Express RIGHT on Level ${lvl} -> ${nodes[curIdx].val} (<= ${target}).`,
            });
            if (found) return steps;
        } else {
            lvl -= 1;
            if (lvl >= 0) {
                hops += 1;
                steps.push({
                    lvl,
                    val: curIdx === -1 ? null : nodes[curIdx].val,
                    action: 'down',
                    hops,
                    line: 4,
                    msg: `Next stop > ${target} -> DROP DOWN to Level ${lvl}!`,
                });
            }
        }
    }

    steps.push({
        lvl: 0,
        val: curIdx === -1 ? null : nodes[curIdx].val,
        action: 'miss',
        hops,
        line: 6,
        msg: `${target} NOT FOUND after ${hops} hops.`,
    });
    return steps;
}

function buildSuffixBSearchTrace(sortedList, pattern) {
    let lo = 0;
    let hi = sortedList.length - 1;
    const steps = [
        {
            lo,
            hi,
            mid: Math.floor((lo + hi) / 2),
            found: false,
            done: false,
            line: 2,
            msg: `Binary Search "${pattern}" across ${sortedList.length} sorted tails.`,
        },
    ];

    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        const suf = sortedList[mid].suf;
        if (suf.startsWith(pattern)) {
            steps.push({
                lo,
                hi,
                mid,
                found: true,
                done: true,
                line: 4,
                msg: `MATCH! Tail[${sortedList[mid].idx}] = "${suf}" starts with "${pattern}"!`,
            });
            return steps;
        }
        if (suf < pattern) {
            lo = mid + 1;
            steps.push({
                lo,
                hi,
                mid,
                found: false,
                done: false,
                line: 5,
                msg: `"${suf}" < "${pattern}" -> move lo = ${lo}.`,
            });
        } else {
            hi = mid - 1;
            steps.push({
                lo,
                hi,
                mid,
                found: false,
                done: false,
                line: 5,
                msg: `"${suf}" > "${pattern}" -> move hi = ${hi}.`,
            });
        }
    }

    steps.push({
        lo,
        hi,
        mid: -1,
        found: false,
        done: true,
        line: 6,
        msg: `"${pattern}" NOT FOUND in Suffix Array.`,
    });
    return steps;
}

export default function DsaSkipListSuffixVisualizer() {
    const [activeTab, setActiveTab] = useState('skiplist');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 15.5 ready: Hop express lanes (Skip List), sort tails (Suffix Array), and merge edges (Suffix Tree)!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: Skip List
    const [skipNodes, setSkipNodes] = useState(INIT_SKIP_NODES);
    const [skipTarget, setSkipTarget] = useState(19);
    const [skipInput, setSkipInput] = useState('');
    const [skipStep, setSkipStep] = useState(0);
    const [isPlayingSkip, setIsPlayingSkip] = useState(false);

    const skipTrace = useMemo(() => buildSkipSearchTrace(skipNodes, skipTarget), [skipNodes, skipTarget]);
    const curSkip = skipTrace[Math.min(skipStep, skipTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingSkip) return undefined;
        const t = setTimeout(() => {
            if (skipStep < skipTrace.length - 1) {
                const next = skipStep + 1;
                setSkipStep(next);
                appendTrace(skipTrace[next].msg);
            } else {
                setIsPlayingSkip(false);
            }
        }, 750);
        return () => clearTimeout(t);
    }, [isPlayingSkip, skipStep, skipTrace]);

    const handleSkipInsert = () => {
        const val = parseInt(skipInput, 10);
        if (Number.isNaN(val) || skipNodes.some((n) => n.val === val) || skipNodes.length >= 10) return;
        // Coin-flip tower height 1..3
        let h = 1;
        const flips = [];
        while (h < 3 && Math.random() < 0.5) {
            flips.push('Heads');
            h += 1;
        }
        flips.push('Tails');
        const next = [...skipNodes, { val, height: h }].sort((a, b) => a.val - b.val);
        setSkipNodes(next);
        setSkipInput('');
        setSkipTarget(val);
        setSkipStep(0);
        appendTrace(`Inserted ${val}! Coin flips [${flips.join(', ')}] -> tower height ${h}.`);
    };

    // Tab 2: Suffix Array
    const [sufWordObj, setSufWordObj] = useState(SUFFIX_WORDS[0]);
    const [isSorted, setIsSorted] = useState(true);
    const [pattern, setPattern] = useState('ANA');
    const [bsStep, setBsStep] = useState(0);
    const [isPlayingBs, setIsPlayingBs] = useState(false);

    const rawSuffixes = useMemo(
        () =>
            sufWordObj.word.split('').map((_, idx) => ({
                idx,
                suf: sufWordObj.word.slice(idx),
            })),
        [sufWordObj]
    );
    const sortedSuffixes = useMemo(
        () => [...rawSuffixes].sort((a, b) => (a.suf < b.suf ? -1 : a.suf > b.suf ? 1 : 0)),
        [rawSuffixes]
    );
    const dispSuffixes = isSorted ? sortedSuffixes : rawSuffixes;

    const bsTrace = useMemo(() => buildSuffixBSearchTrace(sortedSuffixes, pattern), [sortedSuffixes, pattern]);
    const curBs = bsTrace[Math.min(bsStep, bsTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingBs) return undefined;
        const t = setTimeout(() => {
            if (bsStep < bsTrace.length - 1) {
                const next = bsStep + 1;
                setBsStep(next);
                appendTrace(bsTrace[next].msg);
            } else {
                setIsPlayingBs(false);
            }
        }, 850);
        return () => clearTimeout(t);
    }, [isPlayingBs, bsStep, bsTrace]);

    // Tab 3: Suffix Tree
    const [compressed, setCompressed] = useState(true);
    const [treePat, setTreePat] = useState('ANA');

    const treeMatchPath = useMemo(() => {
        if (treePat === 'ANA') return { nodes: ['r', 'a', 'a_na'], ok: true, msg: 'Walked ROOT → "A" → "NA" in 2 compressed hops! Found at [1, 3]!' };
        if (treePat === 'BAN') return { nodes: ['r', 'ban'], ok: true, msg: 'Walked ROOT → "BANANA$" in 1 compressed hop! Found at [0]!' };
        if (treePat === 'NA') return { nodes: ['r', 'na'], ok: true, msg: 'Walked ROOT → "NA" in 1 compressed hop! Found at [2, 4]!' };
        return { nodes: ['r'], ok: false, msg: `"${treePat}" NOT FOUND — no matching edge from ROOT!` };
    }, [treePat]);

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'skiplist') {
            return [
                'Node* cur = head; // Start at Top Express Lane',
                'for (int lvl = maxLevel; lvl >= 0; lvl--) {',
                '    while (cur->next[lvl] && cur->next[lvl]->val <= target)',
                '        cur = cur->next[lvl]; // Hop RIGHT!',
                '    if (cur->val == target) return cur; // FOUND!',
                '} return nullptr; // Dropped down to bottom & missed',
            ];
        }
        if (activeTab === 'suffixarr') {
            return [
                '// Build: slice all suffixes & sort alphabetically',
                'sort(suffixIdx.begin(), suffixIdx.end(), cmpSuffix);',
                '// Binary Search pattern in O(m log n):',
                'if (s.substr(sa[mid], m) == pat) return sa[mid];',
                'else if (s.substr(sa[mid], m) < pat) lo = mid + 1; else hi = mid - 1;',
                'return -1;',
            ];
        }
        return [
            '// Compress every single-child hallway into 1 edge!',
            'struct SuffixEdge { int start, len; Node* next; };',
            'bool search(string pat) { // O(m) — no log n!',
            '    // Follow compressed edge labels directly',
            '    return walkedAllChars(pat);',
            '}',
        ];
    })();

    const activeLine =
        activeTab === 'skiplist' ? curSkip.line : activeTab === 'suffixarr' ? curBs.line : 3;
    const isErrorLine =
        (activeTab === 'skiplist' && curSkip.action === 'miss') ||
        (activeTab === 'suffixarr' && curBs.done && !curBs.found) ||
        (activeTab === 'suffixtree' && !treeMatchPath.ok);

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
                        MODULE 15.5
                    </span>
                    {[
                        { id: 'skiplist', label: '1. Skip List (Express Lanes)', icon: <Layers className="w-3.5 h-3.5" /> },
                        { id: 'suffixarr', label: '2. Suffix Array (Sorted Tails)', icon: <ListOrdered className="w-3.5 h-3.5" /> },
                        { id: 'suffixtree', label: '3. Suffix Tree (Merged Trie)', icon: <GitBranch className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingSkip(false);
                                setIsPlayingBs(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ skip_list_suffix.cpp</span>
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
                    {activeTab === 'skiplist' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1">
                                    {[7, 19, 25, 15].map((t) => (
                                        <button
                                            key={t}
                                            type="button"
                                            onClick={() => {
                                                setSkipTarget(t);
                                                setSkipStep(0);
                                                setIsPlayingSkip(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                skipTarget === t
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            Find {t}
                                        </button>
                                    ))}
                                    <input
                                        type="number"
                                        placeholder="Val"
                                        value={skipInput}
                                        onChange={(e) => setSkipInput(e.target.value)}
                                        className="w-12 px-1.5 py-1 rounded-lg text-[11px] font-mono border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleSkipInsert}
                                        className="inline-flex items-center gap-0.5 px-2 py-1 rounded-lg text-[11px] font-semibold border border-teal-500/40 bg-teal-50 text-[#134E4A] dark:bg-[#0D181B] dark:text-[#2DD4BF]"
                                    >
                                        <Plus className="w-3 h-3" /> Flip Coin
                                    </button>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setSkipStep((s) => (s >= skipTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({skipStep + 1}/{skipTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingSkip((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingSkip ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSkipNodes(INIT_SKIP_NODES);
                                            setSkipStep(0);
                                            setIsPlayingSkip(false);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* 3 Subway Lanes */}
                            <div className="space-y-1.5 my-2 font-mono text-[11px]">
                                {[2, 1, 0].map((lvl) => (
                                    <div key={lvl} className="flex items-center gap-1.5">
                                        <span className="w-14 text-[10px] font-bold text-[#475569] dark:text-[#94A3B8]">
                                            {lvl === 2 ? 'L2 Exp:' : lvl === 1 ? 'L1 Mid:' : 'L0 All:'}
                                        </span>
                                        <div className="flex flex-wrap gap-1.5 items-center">
                                            {skipNodes.map((nd) => {
                                                if (nd.height <= lvl) return null;
                                                const isCur = curSkip.lvl === lvl && curSkip.val === nd.val;
                                                return (
                                                    <span
                                                        key={`${lvl}-${nd.val}`}
                                                        className={`px-2 py-0.5 rounded border font-bold ${
                                                            isCur && curSkip.action === 'found'
                                                                ? 'bg-[#047857] text-white border-[#047857] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                                : isCur
                                                                ? 'bg-amber-400 text-slate-900 border-amber-500'
                                                                : 'bg-slate-50 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                                        }`}
                                                    >
                                                        {nd.val}
                                                    </span>
                                                );
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div
                                className={`mt-2 rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curSkip.action === 'miss'
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                Hops: {curSkip.hops} | {curSkip.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'suffixarr' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {SUFFIX_WORDS.map((w) => (
                                        <button
                                            key={w.id}
                                            type="button"
                                            onClick={() => {
                                                setSufWordObj(w);
                                                setBsStep(0);
                                                setIsPlayingBs(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                sufWordObj.id === w.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {w.label}
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => setIsSorted((s) => !s)}
                                        className="px-2 py-1 rounded-lg text-[11px] font-semibold border border-teal-500/40 bg-teal-50 text-[#134E4A] dark:bg-[#0D181B] dark:text-[#2DD4BF]"
                                    >
                                        {isSorted ? 'Sorted (Suffix Array)' : 'Unsorted Tails'}
                                    </button>
                                    {['ANA', 'NAN', 'BA', 'XYZ'].map((pat) => (
                                        <button
                                            key={pat}
                                            type="button"
                                            onClick={() => {
                                                setPattern(pat);
                                                setIsSorted(true);
                                                setBsStep(0);
                                                setIsPlayingBs(false);
                                            }}
                                            className={`px-1.5 py-0.5 rounded text-[10.5px] font-mono border ${
                                                pattern === pat
                                                    ? 'border-[#2DD4BF] font-bold'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            &quot;{pat}&quot;
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setBsStep((s) => (s >= bsTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({bsStep + 1}/{bsTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingBs((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingBs ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingBs(false);
                                            setBsStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 my-2 text-xs font-mono">
                                {dispSuffixes.map((row, pos) => {
                                    const isMid = isSorted && curBs.mid === pos;
                                    const inWin = isSorted && pos >= curBs.lo && pos <= curBs.hi;
                                    return (
                                        <div
                                            key={row.idx}
                                            className={`p-1.5 rounded-lg border ${
                                                isMid && curBs.found
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : isMid
                                                    ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                                                    : inWin
                                                    ? 'border-[#2DD4BF]/50 bg-slate-50 dark:bg-[#0D181B]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] opacity-50'
                                            }`}
                                        >
                                            <span className="font-bold mr-1">[{row.idx}]</span>
                                            <span>{row.suf}</span>
                                        </div>
                                    );
                                })}
                            </div>

                            <div
                                className={`mt-2 rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curBs.done && !curBs.found
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {curBs.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'suffixtree' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setCompressed((c) => !c)}
                                        className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        {compressed ? 'Compressed Suffix Tree (11 nodes)' : 'Uncompressed Trie (29 nodes)'}
                                    </button>
                                    {['ANA', 'BAN', 'NA', 'CAT'].map((pat) => (
                                        <button
                                            key={pat}
                                            type="button"
                                            onClick={() => {
                                                setTreePat(pat);
                                                appendTrace(`Suffix Tree search("${pat}")`);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                treePat === pat
                                                    ? 'border-[#2DD4BF] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            Find &quot;{pat}&quot;
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <svg viewBox="0 0 360 165" className="w-full max-w-[360px] mx-auto select-none">
                                {COMP_EDGES.map(([uId, vId], i) => {
                                    const u = COMP_NODES.find((n) => n.id === uId);
                                    const v = COMP_NODES.find((n) => n.id === vId);
                                    const onPath = treeMatchPath.nodes.includes(uId) && treeMatchPath.nodes.includes(vId);
                                    return (
                                        <g key={i}>
                                            <line
                                                x1={u.x}
                                                y1={u.y}
                                                x2={v.x}
                                                y2={v.y}
                                                stroke={onPath ? '#2DD4BF' : '#94A3B8'}
                                                strokeWidth={onPath ? '3' : '1.5'}
                                            />
                                            <text
                                                x={(u.x + v.x) / 2}
                                                y={(u.y + v.y) / 2 - 2}
                                                textAnchor="middle"
                                                fontSize="8"
                                                fontFamily="monospace"
                                                fontWeight="bold"
                                                fill={onPath ? '#2DD4BF' : '#F59E0B'}
                                            >
                                                {v.edge}
                                            </text>
                                        </g>
                                    );
                                })}
                                {COMP_NODES.map((n) => {
                                    const onPath = treeMatchPath.nodes.includes(n.id);
                                    return (
                                        <g key={n.id}>
                                            <circle
                                                cx={n.x}
                                                cy={n.y}
                                                r="10"
                                                fill={onPath ? (treeMatchPath.ok ? '#047857' : '#E11D48') : '#0D181B'}
                                                stroke={onPath ? '#2DD4BF' : '#94A3B8'}
                                                strokeWidth="2"
                                            />
                                            <text x={n.x} y={n.y + 3} textAnchor="middle" fill="#FFFFFF" fontSize="7.5" fontFamily="monospace" fontWeight="bold">
                                                {n.leaf !== null ? `[${n.leaf}]` : n.id === 'r' ? 'R' : ''}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>

                            <div
                                className={`mt-1 rounded-lg border p-2 text-xs font-mono font-bold ${
                                    !treeMatchPath.ok
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {compressed ? 'Saved 18 nodes! ' : '29 nodes (uncompressed). '}
                                {treeMatchPath.msg}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Structure</th>
                                    <th className="px-3 py-1.5 font-semibold">Complexity &amp; Best Use</th>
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
