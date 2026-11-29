import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    FolderTree,
    GitBranch,
    HelpCircle,
    Pause,
    Play,
    Plus,
    RotateCcw,
    SkipBack,
    SkipForward,
    Sparkles,
    Terminal,
    Trash2,
    TreeDeciduous,
    XCircle
} from 'lucide-react';

// Section 1: 4-level Binary Tree slot presets (heap-indexed 0..14)
const BINARY_PRESETS = {
    full: {
        label: 'Full Binary Tree',
        slots: new Set([0, 1, 2, 3, 4])
    },
    complete: {
        label: 'Complete Binary Tree',
        slots: new Set([0, 1, 2, 3, 4, 5])
    },
    perfect: {
        label: 'Perfect Binary Tree',
        slots: new Set([0, 1, 2, 3, 4, 5, 6])
    },
    balanced: {
        label: 'Balanced Tree',
        slots: new Set([0, 1, 2, 3, 6])
    },
    skewed: {
        label: 'Skewed (Linked-List)',
        slots: new Set([0, 2, 6, 14])
    }
};

// Section 2: N-ary Tree presets
const NARY_PRESETS = {
    folders: {
        label: 'Computer Folders',
        nodes: [
            { id: 1, name: 'C:/', parent: null },
            { id: 2, name: 'Docs', parent: 1 },
            { id: 3, name: 'Pics', parent: 1 },
            { id: 4, name: 'Code', parent: 1 },
            { id: 5, name: 'Resume', parent: 2 },
            { id: 6, name: 'App.js', parent: 4 },
            { id: 7, name: 'CSS', parent: 4 }
        ]
    },
    org: {
        label: 'Company Org Chart',
        nodes: [
            { id: 1, name: 'CEO', parent: null },
            { id: 2, name: 'CTO', parent: 1 },
            { id: 3, name: 'CFO', parent: 1 },
            { id: 4, name: 'COO', parent: 1 },
            { id: 5, name: 'Eng', parent: 2 },
            { id: 6, name: 'QA', parent: 2 }
        ]
    },
    dom: {
        label: 'HTML DOM Tree',
        nodes: [
            { id: 1, name: '<html>', parent: null },
            { id: 2, name: '<head>', parent: 1 },
            { id: 3, name: '<body>', parent: 1 },
            { id: 4, name: '<nav>', parent: 3 },
            { id: 5, name: '<main>', parent: 3 },
            { id: 6, name: '<footer>', parent: 3 }
        ]
    }
};

// Section 3: Fixed N-ary -> LCRS example
const LCRS_NODES = [
    { id: 'A', parent: null, kids: ['B', 'C', 'D'], firstChild: 'B', nextSibling: null, naryX: 165, naryY: 36, binX: 80, binY: 36 },
    { id: 'B', parent: 'A', kids: ['E', 'F'], firstChild: 'E', nextSibling: 'C', naryX: 60, naryY: 112, binX: 80, binY: 108 },
    { id: 'C', parent: 'A', kids: [], firstChild: null, nextSibling: 'D', naryX: 165, naryY: 112, binX: 175, binY: 108 },
    { id: 'D', parent: 'A', kids: [], firstChild: null, nextSibling: null, naryX: 270, naryY: 112, binX: 270, binY: 108 },
    { id: 'E', parent: 'B', kids: [], firstChild: null, nextSibling: 'F', naryX: 30, naryY: 188, binX: 80, binY: 180 },
    { id: 'F', parent: 'B', kids: [], firstChild: null, nextSibling: null, naryX: 95, naryY: 188, binX: 175, binY: 180 }
];

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const BN_SNIPPETS = {
    cpp: [
        { tag: 'bin-struct', text: 'struct BinaryNode { int val; BinaryNode *left, *right; };' },
        { tag: 'is-full', text: 'bool isFull(Node* r) { if (!r) return true; if (!r->left && !r->right) return true; return r->left && r->right && isFull(r->left) && isFull(r->right); }' },
        { tag: 'nary-struct', text: 'struct NaryNode { int val; vector<NaryNode*> children; };' },
        { tag: 'nary-loop', text: 'for (NaryNode* child : root->children) preorderNary(child);' },
        { tag: 'lcrs-struct', text: 'struct LCRSNode { int val; LCRSNode *firstChild, *nextSibling; };' }
    ],
    python: [
        { tag: 'bin-struct', text: 'class BinaryNode: def __init__(self, val): self.val, self.left, self.right = val, None, None' },
        { tag: 'is-full', text: 'def is_full(r): return True if not r else (not r.left and not r.right) or (bool(r.left and r.right) and is_full(r.left) and is_full(r.right))' },
        { tag: 'nary-struct', text: 'class NaryNode: def __init__(self, val): self.val, self.children = val, []' },
        { tag: 'nary-loop', text: 'for child in root.children: preorder_nary(child)' },
        { tag: 'lcrs-struct', text: 'class LCRSNode: def __init__(self, val): self.val, self.first_child, self.next_sibling = val, None, None' }
    ],
    js: [
        { tag: 'bin-struct', text: 'class BinaryNode { constructor(val) { this.val = val; this.left = null; this.right = null; } }' },
        { tag: 'is-full', text: 'const isFull = (r) => !r ? true : (!r.left && !r.right) || (Boolean(r.left && r.right) && isFull(r.left) && isFull(r.right));' },
        { tag: 'nary-struct', text: 'class NaryNode { constructor(val) { this.val = val; this.children = []; } }' },
        { tag: 'nary-loop', text: 'for (const child of root.children) preorderNary(child);' },
        { tag: 'lcrs-struct', text: 'class LCRSNode { constructor(val) { this.val = val; this.firstChild = null; this.nextSibling = null; } }' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'struct BinaryNode { int val; BinaryNode *left, *right; };',
        meaning: 'Fixed 2-pointer Binary Tree node (always has N + 1 null pointers).'
    },
    {
        code: 'bool isFull(Node* r) { ... }',
        meaning: 'Full/Strict Binary Tree check: every node has 0 or 2 children.'
    },
    {
        code: 'struct NaryNode { int val; vector<NaryNode*> children; };',
        meaning: 'Dynamic N-ary Tree node holding an unlimited list of children.'
    },
    {
        code: 'for (NaryNode* child : root->children) preorderNary(child);',
        meaning: 'N-ary traversal loop iterating across all children.'
    },
    {
        code: 'struct LCRSNode { int val; LCRSNode *firstChild, *nextSibling; };',
        meaning: 'Left-Child Right-Sibling representation turning any N-ary tree into a Binary Tree.'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'In a Binary Tree with N = 7 nodes, how many total NULL (nullptr) child pointers exist?',
        options: [
            '7 null pointers',
            '8 null pointers (always N + 1)',
            '14 null pointers'
        ],
        correctIdx: 1,
        explanation: 'There are 2N total pointer slots and N - 1 edges using them, leaving 2N - (N - 1) = N + 1 null pointers!'
    },
    {
        question: 'Which Binary Tree flavor requires EVERY node to have either 0 or 2 children (no 1-child parents)?',
        options: [
            'Full / Strict Binary Tree',
            'Skewed Binary Tree',
            'General N-ary Tree'
        ],
        correctIdx: 0,
        explanation: 'A Full (Strict) Binary Tree forbids lonely 1-child parents: every node has degree 0 or 2.'
    },
    {
        question: 'In Left-Child Right-Sibling (LCRS) conversion, what do the left and right pointers represent?',
        options: [
            'left = parent, right = youngest child',
            'left = firstChild (eldest child), right = nextSibling (next brother/sister to the right)',
            'left = left half, right = right half'
        ],
        correctIdx: 1,
        explanation: 'LCRS stores the eldest child in left (firstChild) and chains all siblings horizontally via right (nextSibling).'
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
    const lines = BN_SNIPPETS[codeLang] || BN_SNIPPETS.cpp;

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

function getSlotCoord(idx) {
    const level = Math.floor(Math.log2(idx + 1));
    const start = Math.pow(2, level) - 1;
    const pos = idx - start;
    const slots = Math.pow(2, level);
    return {
        x: ((pos + 0.5) / slots) * 440 + 10,
        y: 28 + level * 56
    };
}

function evaluateBinaryFlavors(slots) {
    const arr = Array.from(slots).sort((a, b) => a - b);
    const n = arr.length;
    const oneChildNodes = new Set();

    let isFull = true;
    let isSkewed = n > 1;
    arr.forEach(i => {
        const hasL = slots.has(2 * i + 1);
        const hasR = slots.has(2 * i + 2);
        if ((hasL && !hasR) || (!hasL && hasR)) {
            isFull = false;
            oneChildNodes.add(i);
        }
        if (hasL && hasR) {
            isSkewed = false;
        }
    });

    const maxIdx = arr[arr.length - 1] ?? 0;
    const isComplete = maxIdx === n - 1;

    const getHeight = (i) => {
        if (!slots.has(i)) return -1;
        return 1 + Math.max(getHeight(2 * i + 1), getHeight(2 * i + 2));
    };
    const treeH = getHeight(0);
    const isPerfect = n === Math.pow(2, treeH + 1) - 1;

    let isBalanced = true;
    arr.forEach(i => {
        const lh = getHeight(2 * i + 1);
        const rh = getHeight(2 * i + 2);
        if (Math.abs(lh - rh) > 1) isBalanced = false;
    });

    return { n, nullPtrs: n + 1, isFull, isComplete, isPerfect, isBalanced, isSkewed, oneChildNodes, treeH };
}

function layoutNaryTree(nodes) {
    const childrenMap = Object.fromEntries(nodes.map(n => [n.id, []]));
    nodes.forEach(n => {
        if (n.parent !== null && childrenMap[n.parent]) childrenMap[n.parent].push(n.id);
    });
    const coords = {};
    const root = nodes.find(n => n.parent === null);
    if (!root) return { coords, childrenMap };
    const place = (id, depth, xMin, xMax) => {
        coords[id] = { x: (xMin + xMax) / 2, y: 30 + depth * 64 };
        const kids = childrenMap[id] || [];
        if (kids.length === 0) return;
        const slice = (xMax - xMin) / kids.length;
        kids.forEach((kId, idx) => place(kId, depth + 1, xMin + idx * slice, xMin + (idx + 1) * slice));
    };
    place(root.id, 0, 15, 445);
    return { coords, childrenMap };
}

function buildNaryTraversalSteps(nodes, childrenMap, mode) {
    const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
    const root = nodes.find(n => n.parent === null);
    if (!root) return [];
    const steps = [];
    const visited = new Set();
    const output = [];

    if (mode === 'bfs') {
        const q = [root.id];
        while (q.length > 0) {
            const cur = q.shift();
            visited.add(cur);
            output.push(byId[cur].name);
            (childrenMap[cur] || []).forEach(c => q.push(c));
            steps.push({
                current: cur,
                visited: new Set(visited),
                output: [...output],
                tag: 'nary-loop',
                bubble: `Level-Order BFS visits ${byId[cur].name} and pushes its ${childrenMap[cur].length} children into the Queue.`
            });
        }
        return steps;
    }

    const dfs = (id) => {
        if (mode === 'preorder') {
            visited.add(id);
            output.push(byId[id].name);
            steps.push({
                current: id,
                visited: new Set(visited),
                output: [...output],
                tag: 'nary-loop',
                bubble: `Preorder visits ${byId[id].name} FIRST, then loops over its ${childrenMap[id].length} children.`
            });
            (childrenMap[id] || []).forEach(dfs);
        } else {
            (childrenMap[id] || []).forEach(dfs);
            visited.add(id);
            output.push(byId[id].name);
            steps.push({
                current: id,
                visited: new Set(visited),
                output: [...output],
                tag: 'nary-loop',
                bubble: `Postorder visits ${byId[id].name} LAST after all ${childrenMap[id].length} children finish.`
            });
        }
    };
    dfs(root.id);
    return steps;
}

export default function BinaryNaryTreesVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1: 5 Binary Tree Flavors
    const [slots, setSlots] = useState(() => new Set(BINARY_PRESETS.full.slots));
    const [inspectedSlot, setInspectedSlot] = useState(0);
    const flavorStats = useMemo(() => evaluateBinaryFlavors(slots), [slots]);

    // Section 2: N-ary Explorer
    const [naryNodes, setNaryNodes] = useState(NARY_PRESETS.folders.nodes);
    const [narySelected, setNarySelected] = useState(1);
    const [naryMode, setNaryMode] = useState('preorder');
    const naryLayout = useMemo(() => layoutNaryTree(naryNodes), [naryNodes]);
    const narySteps = useMemo(
        () => buildNaryTraversalSteps(naryNodes, naryLayout.childrenMap, naryMode),
        [naryNodes, naryLayout.childrenMap, naryMode]
    );
    const [naryIdx, setNaryIdx] = useState(0);
    const [naryPlaying, setNaryPlaying] = useState(false);
    const [narySpeed, setNarySpeed] = useState(1);

    // Section 3: LCRS Bridge
    const [lcrsStep, setLcrsStep] = useState(5); // 0..5 pointers wired
    const [lcrsPlaying, setLcrsPlaying] = useState(false);
    const [lcrsFocus, setLcrsFocus] = useState('A');

    // Quiz
    const [quizAnswers, setQuizAnswers] = useState({});

    // Auto-play Section 2 N-ary Traversal
    useEffect(() => {
        if (!naryPlaying) return undefined;
        if (naryIdx >= narySteps.length - 1) {
            const t = setTimeout(() => setNaryPlaying(false), 0);
            return () => clearTimeout(t);
        }
        const delay = narySpeed === 4 ? 250 : narySpeed === 2 ? 500 : 850;
        const timer = setTimeout(() => setNaryIdx(i => Math.min(i + 1, narySteps.length - 1)), delay);
        return () => clearTimeout(timer);
    }, [naryPlaying, naryIdx, narySteps.length, narySpeed]);

    // Auto-play Section 3 LCRS
    useEffect(() => {
        if (!lcrsPlaying) return undefined;
        if (lcrsStep >= 5) {
            const t = setTimeout(() => setLcrsPlaying(false), 0);
            return () => clearTimeout(t);
        }
        const timer = setTimeout(() => setLcrsStep(s => Math.min(s + 1, 5)), 850);
        return () => clearTimeout(timer);
    }, [lcrsPlaying, lcrsStep]);

    const handleToggleSlot = (idx) => {
        if (slots.has(idx)) {
            if (idx === 0) return;
            if (slots.has(2 * idx + 1) || slots.has(2 * idx + 2)) {
                setInspectedSlot(idx);
                return;
            }
            const next = new Set(slots);
            next.delete(idx);
            setSlots(next);
            setInspectedSlot(0);
        } else {
            const next = new Set(slots);
            next.add(idx);
            setSlots(next);
            setInspectedSlot(idx);
        }
    };

    const ghostSlots = useMemo(() => {
        const g = [];
        slots.forEach(i => {
            const l = 2 * i + 1;
            const r = 2 * i + 2;
            if (l < 15 && !slots.has(l)) g.push(l);
            if (r < 15 && !slots.has(r)) g.push(r);
        });
        return g;
    }, [slots]);

    const handleAddNaryChild = () => {
        if (naryNodes.length >= 12) return;
        const nextId = Math.max(...naryNodes.map(n => n.id), 0) + 1;
        setNaryNodes(prev => [...prev, { id: nextId, name: `Node${nextId}`, parent: narySelected }]);
        setNaryIdx(0);
        onLog?.(`Added N-ary child Node${nextId} under parent ${narySelected}`);
    };

    const handleDeleteNaryNode = () => {
        const target = naryNodes.find(n => n.id === narySelected);
        if (!target || target.parent === null) return;
        const remove = new Set();
        const collect = (id) => {
            remove.add(id);
            (naryLayout.childrenMap[id] || []).forEach(collect);
        };
        collect(narySelected);
        setNaryNodes(prev => prev.filter(n => !remove.has(n.id)));
        setNarySelected(1);
        setNaryIdx(0);
    };

    const naryCurrent = narySteps[Math.min(naryIdx, Math.max(0, narySteps.length - 1))] || {
        current: null,
        visited: new Set(),
        output: [],
        bubble: 'Ready'
    };

    const lcrsNodeObj = LCRS_NODES.find(n => n.id === lcrsFocus) || LCRS_NODES[0];
    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'The 5 Binary Tree Flavors',
            subtitle: 'Full, Complete, Perfect, Balanced & Skewed',
            icon: TreeDeciduous
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'N-ary Trees & Folder Explorer',
            subtitle: 'Unlimited children[] + Traversals',
            icon: FolderTree
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'The Magic LCRS Bridge',
            subtitle: 'N-ary -> Binary via firstChild & nextSibling',
            icon: GitBranch
        }
    ];

    return (
        <div className="bg-[#F8FAFC] rounded-3xl p-4 sm:p-6 border border-[#E2E8F0] space-y-6 text-[#0F172A]">
            {/* Light Header */}
            <div className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#99F6E4] text-[#0F766E] text-xs font-bold">
                        <Sparkles size={13} />
                        Module 7.5 • Binary Trees &amp; N-ary Trees
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                        From Rigid 2-Child Binary Trees to Unlimited N-ary Trees &amp; LCRS!
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed">
                        Master{' '}
                        <JargonTip
                            term="Full vs. Complete vs. Perfect Binary Tree"
                            meaning="Full = 0 or 2 kids; Complete = filled left-to-right with zero gaps; Perfect = all internal nodes have 2 kids and all leaves share the bottom floor."
                        />
                        ,{' '}
                        <JargonTip
                            term="N-ary Tree (K-ary)"
                            meaning="A tree where any node can have an unlimited dynamic list of children (like folders or HTML DOM)."
                        />
                        , and{' '}
                        <JargonTip
                            term="Left-Child Right-Sibling (LCRS)"
                            meaning="Stores any N-ary tree inside a 2-pointer Binary Tree using left = firstChild and right = nextSibling."
                        />.
                    </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs space-y-1">
                    <div className="text-[#475569] font-bold">Key Tree Formulas</div>
                    <div className="font-mono text-[#BE123C] font-bold">Null Pointers: N + 1</div>
                    <div className="font-mono text-[#047857] font-bold">Perfect Nodes: 2^(H+1) - 1</div>
                    <div className="font-mono text-[#134E4A] font-bold">LCRS: 2 pointers per node</div>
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
                            onClick={() => { setActiveSection(sec.id); setNaryPlaying(false); setLcrsPlaying(false); }}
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

            {/* SECTION 1: THE 5 BINARY TREE FLAVORS */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    1. Interactive 5 Binary Tree Flavors Playground
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Click any dashed <code className="font-mono">+</code> slot to add a child, or click a leaf to remove it!
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                {Object.entries(BINARY_PRESETS).map(([key, p]) => (
                                    <button
                                        key={key}
                                        type="button"
                                        onClick={() => { setSlots(new Set(p.slots)); setInspectedSlot(0); }}
                                        className="px-2.5 py-1 rounded-xl bg-[#F8FAFC] hover:bg-[#ECFDF5] border border-[#E2E8F0] text-[11px] font-bold text-[#0F172A]"
                                    >
                                        {p.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                            <div className="lg:col-span-8 p-4 rounded-2xl bg-white border border-[#E2E8F0]">
                                <svg viewBox="0 0 460 225" className="w-full max-w-[480px] mx-auto select-none">
                                    {Array.from(slots).map(idx => {
                                        if (idx === 0) return null;
                                        const p = Math.floor((idx - 1) / 2);
                                        const pc = getSlotCoord(p);
                                        const cc = getSlotCoord(idx);
                                        return <line key={`b5-e-${p}-${idx}`} x1={pc.x} y1={pc.y} x2={cc.x} y2={cc.y} stroke="#CBD5E1" strokeWidth={2} />;
                                    })}
                                    {ghostSlots.map(gIdx => {
                                        const p = Math.floor((gIdx - 1) / 2);
                                        const pc = getSlotCoord(p);
                                        const gc = getSlotCoord(gIdx);
                                        return (
                                            <g key={`ghost-${gIdx}`} onClick={() => handleToggleSlot(gIdx)} className="cursor-pointer">
                                                <line x1={pc.x} y1={pc.y} x2={gc.x} y2={gc.y} stroke="#CBD5E1" strokeDasharray="3 3" strokeWidth={1.5} />
                                                <circle cx={gc.x} cy={gc.y} r={13} fill="#F8FAFC" stroke="#94A3B8" strokeDasharray="3 3" strokeWidth={1.5} />
                                                <text x={gc.x} y={gc.y + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill="#475569">+</text>
                                            </g>
                                        );
                                    })}
                                    {Array.from(slots).map(idx => {
                                        const { x, y } = getSlotCoord(idx);
                                        const isBad = flavorStats.oneChildNodes.has(idx);
                                        const isSel = idx === inspectedSlot;
                                        const fill = isBad ? '#FFF1F2' : isSel ? '#EFF6FF' : '#FFFFFF';
                                        const stroke = isBad ? '#BE123C' : isSel ? '#1D4ED8' : '#CBD5E1';
                                        const text = isBad ? '#BE123C' : isSel ? '#1D4ED8' : '#0F172A';
                                        return (
                                            <g key={`b5-n-${idx}`} onClick={() => handleToggleSlot(idx)} className="cursor-pointer">
                                                <circle cx={x} cy={y} r={16} fill={fill} stroke={stroke} strokeWidth={2.5} />
                                                <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill={text}>
                                                    {idx + 1}
                                                </text>
                                            </g>
                                        );
                                    })}
                                </svg>
                            </div>

                            {/* RAM Struct Inspector */}
                            <div className="lg:col-span-4 p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                                <div className="text-xs font-extrabold text-[#0F172A]">RAM Struct Inspector</div>
                                <div className="p-3 rounded-xl bg-white border border-[#E2E8F0] font-mono text-[11px] flex items-center justify-between">
                                    <span className={slots.has(2 * inspectedSlot + 1) ? 'text-[#047857] font-bold' : 'text-[#BE123C] font-bold'}>
                                        {slots.has(2 * inspectedSlot + 1) ? `L:${2 * inspectedSlot + 2}` : 'nullptr'}
                                    </span>
                                    <span className="px-2 py-0.5 rounded bg-[#EFF6FF] text-[#1D4ED8] font-extrabold">
                                        val={inspectedSlot + 1}
                                    </span>
                                    <span className={slots.has(2 * inspectedSlot + 2) ? 'text-[#047857] font-bold' : 'text-[#BE123C] font-bold'}>
                                        {slots.has(2 * inspectedSlot + 2) ? `R:${2 * inspectedSlot + 3}` : 'nullptr'}
                                    </span>
                                </div>
                                <div className="p-2.5 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] text-[#BE123C] text-xs font-bold">
                                    <JargonTip
                                        term="Null Pointers = N + 1"
                                        meaning="Every N-node binary tree has 2N total child slots, N-1 used by edges, leaving N+1 nullptr slots!"
                                    />{' '}
                                    Total <code className="font-mono">nullptr</code> slots: {flavorStats.nullPtrs}
                                </div>
                            </div>
                        </div>

                        {/* 5 Live Rule Badges */}
                        <div className="grid grid-cols-1 sm:grid-cols-5 gap-2.5">
                            {[
                                { label: 'Full / Strict', pass: flavorStats.isFull, desc: '0 or 2 kids only' },
                                { label: 'Complete', pass: flavorStats.isComplete, desc: 'Left-to-right, 0 gaps' },
                                { label: 'Perfect', pass: flavorStats.isPerfect, desc: `N = 2^(${flavorStats.treeH + 1})-1` },
                                { label: 'Balanced', pass: flavorStats.isBalanced, desc: '|hL - hR| <= 1' },
                                { label: 'Skewed', pass: flavorStats.isSkewed, desc: 'Tilted Linked List' }
                            ].map(rule => (
                                <div
                                    key={rule.label}
                                    className={`p-3 rounded-xl border text-xs ${
                                        rule.pass
                                            ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                            : 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C]'
                                    }`}
                                >
                                    <div className="font-extrabold flex items-center justify-between">
                                        <span>{rule.label}</span>
                                        <span>{rule.pass ? 'PASS' : 'FAIL'}</span>
                                    </div>
                                    <div className="text-[10px] mt-0.5 opacity-85">{rule.desc}</div>
                                </div>
                            ))}
                        </div>

                        <ReferenceCodeCard
                            title="Binary Tree Struct & Full Check"
                            badge={`N = ${flavorStats.n}, Nulls = ${flavorStats.nullPtrs}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="is-full"
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => setActiveSection(2)}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold"
                        >
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 2: N-ARY TREES & FOLDER EXPLORER */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    2. N-ary Trees &amp; Real-World Folder Explorer
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Uses{' '}
                                    <JargonTip
                                        term="vector<Node*> children"
                                        meaning="A dynamic list allowing 3, 4, or unlimited children on one parent."
                                    />{' '}
                                    instead of fixed <code className="font-mono">left</code>/<code className="font-mono">right</code>.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                {Object.entries(NARY_PRESETS).map(([key, p]) => (
                                    <button
                                        key={key}
                                        type="button"
                                        onClick={() => {
                                            setNaryPlaying(false);
                                            setNaryNodes(p.nodes);
                                            setNarySelected(1);
                                            setNaryIdx(0);
                                        }}
                                        className="px-2.5 py-1 rounded-xl bg-[#F8FAFC] hover:bg-[#ECFDF5] border border-[#E2E8F0] text-[11px] font-bold"
                                    >
                                        {p.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handleAddNaryChild}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                                >
                                    <Plus size={13} /> Add Child (+)
                                </button>
                                <button
                                    type="button"
                                    onClick={handleDeleteNaryNode}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FFF1F2] border border-[#BE123C] text-[#BE123C] text-xs font-bold"
                                >
                                    <Trash2 size={13} /> Delete Node
                                </button>
                                {['preorder', 'postorder', 'bfs'].map(m => (
                                    <button
                                        key={m}
                                        type="button"
                                        onClick={() => { setNaryPlaying(false); setNaryMode(m); setNaryIdx(0); }}
                                        className={`px-2.5 py-1 rounded-xl text-xs font-bold border ${
                                            naryMode === m ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-white text-[#475569] border-[#E2E8F0]'
                                        }`}
                                    >
                                        {m.toUpperCase()}
                                    </button>
                                ))}
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => { setNaryPlaying(false); setNaryIdx(i => Math.max(0, i - 1)); }}
                                    disabled={naryIdx === 0}
                                    className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs"
                                >
                                    <SkipBack size={13} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setNaryPlaying(p => !p)}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                                >
                                    {naryPlaying ? <Pause size={13} /> : <Play size={13} />}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setNaryPlaying(false); setNaryIdx(i => Math.min(narySteps.length - 1, i + 1)); }}
                                    disabled={naryIdx >= narySteps.length - 1}
                                    className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs"
                                >
                                    <SkipForward size={13} />
                                </button>
                                <div className="flex items-center bg-white rounded-xl p-0.5 border border-[#E2E8F0]">
                                    {[1, 2, 4].map(spd => (
                                        <button
                                            key={spd}
                                            type="button"
                                            onClick={() => setNarySpeed(spd)}
                                            className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                                                narySpeed === spd ? 'bg-[#134E4A] text-white' : 'text-[#475569]'
                                            }`}
                                        >
                                            {spd}x
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0]">
                            <svg viewBox="0 0 460 220" className="w-full max-w-[480px] mx-auto select-none">
                                {naryNodes.map(n => {
                                    if (n.parent === null || !naryLayout.coords[n.parent] || !naryLayout.coords[n.id]) return null;
                                    const p = naryLayout.coords[n.parent];
                                    const c = naryLayout.coords[n.id];
                                    return <line key={`na-e-${n.parent}-${n.id}`} x1={p.x} y1={p.y} x2={c.x} y2={c.y} stroke="#CBD5E1" strokeWidth={2} />;
                                })}
                                {naryNodes.map(n => {
                                    const pos = naryLayout.coords[n.id];
                                    if (!pos) return null;
                                    const isCur = naryCurrent.current === n.id;
                                    const isVis = naryCurrent.visited.has(n.id);
                                    const isSel = n.id === narySelected;
                                    const fill = isCur ? '#EFF6FF' : isVis ? '#ECFDF5' : isSel ? '#FEF3C7' : '#FFFFFF';
                                    const stroke = isCur ? '#1D4ED8' : isVis ? '#047857' : isSel ? '#B45309' : '#CBD5E1';
                                    const text = isCur ? '#1D4ED8' : isVis ? '#047857' : isSel ? '#B45309' : '#0F172A';
                                    return (
                                        <g key={`na-n-${n.id}`} onClick={() => setNarySelected(n.id)} className="cursor-pointer">
                                            <rect x={pos.x - 26} y={pos.y - 14} width={52} height={28} rx={10} fill={fill} stroke={stroke} strokeWidth={2} />
                                            <text x={pos.x} y={pos.y + 4} textAnchor="middle" fontSize="10" fontWeight="800" fill={text}>
                                                {n.name}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>

                        <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-xs font-bold text-[#047857]">
                            Output: [{naryCurrent.output.join(', ')}]
                        </div>

                        <ReferenceCodeCard
                            title="N-ary Tree Children Loop"
                            badge={naryMode.toUpperCase()}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="nary-loop"
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => { setActiveSection(3); setNaryPlaying(false); }}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold"
                        >
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 3: MAGIC LCRS BRIDGE */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    3. The Magic LCRS Bridge (N-ary -&gt; Binary Tree Converter)
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Blue = <code className="font-mono font-bold text-[#1D4ED8]">left (firstChild)</code> • Amber ={' '}
                                    <code className="font-mono font-bold text-[#B45309]">right (nextSibling)</code>. Click any node to trace its true children!
                                </p>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => { setLcrsPlaying(false); setLcrsStep(s => Math.max(0, s - 1)); }}
                                    disabled={lcrsStep === 0}
                                    className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] disabled:opacity-40 text-xs font-bold"
                                >
                                    <SkipBack size={13} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setLcrsPlaying(p => !p)}
                                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                                >
                                    {lcrsPlaying ? <Pause size={13} /> : <Play size={13} />}
                                    {lcrsPlaying ? 'Pause' : 'Step Wire'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setLcrsPlaying(false); setLcrsStep(s => Math.min(5, s + 1)); }}
                                    disabled={lcrsStep >= 5}
                                    className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] disabled:opacity-40 text-xs font-bold"
                                >
                                    <SkipForward size={13} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setLcrsPlaying(false); setLcrsStep(0); }}
                                    className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold"
                                >
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                        </div>

                        {/* Side-by-side Split View */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                                <div className="text-xs font-extrabold text-[#0F172A] mb-1">Left Pane: Original N-ary Tree</div>
                                <svg viewBox="0 0 330 220" className="w-full max-w-[330px] mx-auto select-none">
                                    {LCRS_NODES.map(n =>
                                        n.kids.map(k => {
                                            const child = LCRS_NODES.find(x => x.id === k);
                                            return <line key={`nary-${n.id}-${k}`} x1={n.naryX} y1={n.naryY} x2={child.naryX} y2={child.naryY} stroke="#CBD5E1" strokeWidth={2} />;
                                        })
                                    )}
                                    {LCRS_NODES.map(n => {
                                        const isFoc = n.id === lcrsFocus;
                                        const isKid = lcrsNodeObj.kids.includes(n.id);
                                        return (
                                            <g key={`ln-${n.id}`} onClick={() => setLcrsFocus(n.id)} className="cursor-pointer">
                                                <circle cx={n.naryX} cy={n.naryY} r={18} fill={isFoc ? '#EFF6FF' : isKid ? '#ECFDF5' : '#FFFFFF'} stroke={isFoc ? '#1D4ED8' : isKid ? '#047857' : '#CBD5E1'} strokeWidth={2.5} />
                                                <text x={n.naryX} y={n.naryY + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill="#0F172A">{n.id}</text>
                                            </g>
                                        );
                                    })}
                                </svg>
                            </div>

                            <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0]">
                                <div className="text-xs font-extrabold text-[#0F172A] mb-1">Right Pane: Converted Binary Tree (LCRS)</div>
                                <svg viewBox="0 0 330 220" className="w-full max-w-[330px] mx-auto select-none">
                                    {LCRS_NODES.map((n, idx) => {
                                        if (idx > lcrsStep) return null;
                                        const fc = n.firstChild ? LCRS_NODES.find(x => x.id === n.firstChild) : null;
                                        const ns = n.nextSibling ? LCRS_NODES.find(x => x.id === n.nextSibling) : null;
                                        return (
                                            <React.Fragment key={`lcrs-e-${n.id}`}>
                                                {fc && <line x1={n.binX} y1={n.binY} x2={fc.binX} y2={fc.binY} stroke="#1D4ED8" strokeWidth={3} />}
                                                {ns && <line x1={n.binX} y1={n.binY} x2={ns.binX} y2={ns.binY} stroke="#B45309" strokeWidth={3} />}
                                            </React.Fragment>
                                        );
                                    })}
                                    {LCRS_NODES.map(n => {
                                        const isFoc = n.id === lcrsFocus;
                                        const isKid = lcrsNodeObj.kids.includes(n.id);
                                        return (
                                            <g key={`rb-${n.id}`} onClick={() => setLcrsFocus(n.id)} className="cursor-pointer">
                                                <circle cx={n.binX} cy={n.binY} r={18} fill={isFoc ? '#EFF6FF' : isKid ? '#ECFDF5' : '#FFFFFF'} stroke={isFoc ? '#1D4ED8' : isKid ? '#047857' : '#CBD5E1'} strokeWidth={2.5} />
                                                <text x={n.binX} y={n.binY + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill="#0F172A">{n.id}</text>
                                            </g>
                                        );
                                    })}
                                </svg>
                            </div>
                        </div>

                        <div className="p-3 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] text-xs font-bold">
                            Tracing {lcrsFocus}: {lcrsNodeObj.kids.length > 0
                                ? `${lcrsFocus}.firstChild -> ${lcrsNodeObj.kids.join(' -> nextSibling -> ')} (True N-ary children: [${lcrsNodeObj.kids.join(', ')}])`
                                : `${lcrsFocus} has no children (firstChild = nullptr).`}
                        </div>

                        <ReferenceCodeCard
                            title="LCRS 2-Pointer Struct"
                            badge={`Tracing ${lcrsFocus}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="lcrs-struct"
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
                                    <td className="p-2.5 font-mono text-[11px] text-[#134E4A] font-semibold whitespace-nowrap">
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
                    Check Your Understanding (Module 7.5 Mini-Quiz)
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
