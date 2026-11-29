import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    AlertTriangle,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Footprints,
    GitBranch,
    HelpCircle,
    Layers,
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

// Section 1: 8-node anatomy tree (4 levels: 0..3)
const ANATOMY_NODES = [
    { id: 1, label: '10', parent: null, children: [2, 3], level: 0, x: 240, y: 34 },
    { id: 2, label: '20', parent: 1, children: [4, 5], level: 1, x: 130, y: 98 },
    { id: 3, label: '30', parent: 1, children: [6], level: 1, x: 350, y: 98 },
    { id: 4, label: '40', parent: 2, children: [7, 8], level: 2, x: 75, y: 162 },
    { id: 5, label: '50', parent: 2, children: [], level: 2, x: 185, y: 162 },
    { id: 6, label: '60', parent: 3, children: [], level: 2, x: 350, y: 162 },
    { id: 7, label: '70', parent: 4, children: [], level: 3, x: 40, y: 226 },
    { id: 8, label: '80', parent: 4, children: [], level: 3, x: 112, y: 226 }
];

// Section 3: 7-node Binary Tree [10, 20, 30, 40, 50, 60, 70]
const TRAVERSAL_TREE = {
    10: { val: 10, left: 20, right: 30, x: 220, y: 34 },
    20: { val: 20, left: 40, right: 50, x: 120, y: 102 },
    30: { val: 30, left: 60, right: 70, x: 320, y: 102 },
    40: { val: 40, left: null, right: null, x: 68, y: 172 },
    50: { val: 50, left: null, right: null, x: 172, y: 172 },
    60: { val: 60, left: null, right: null, x: 268, y: 172 },
    70: { val: 70, left: null, right: null, x: 372, y: 172 }
};

// Section 2 presets (each node: { id, label, parent, slot?: 'L'|'R' })
const BUILDER_PRESETS = {
    balanced: {
        label: 'Balanced Binary Tree',
        generalMode: false,
        nodes: [
            { id: 1, label: '10', parent: null, slot: null },
            { id: 2, label: '20', parent: 1, slot: 'L' },
            { id: 3, label: '30', parent: 1, slot: 'R' },
            { id: 4, label: '40', parent: 2, slot: 'L' },
            { id: 5, label: '50', parent: 2, slot: 'R' }
        ]
    },
    skewed: {
        label: 'Skewed (Linked-List-Like)',
        generalMode: false,
        nodes: [
            { id: 1, label: '10', parent: null, slot: null },
            { id: 2, label: '20', parent: 1, slot: 'R' },
            { id: 3, label: '30', parent: 2, slot: 'R' },
            { id: 4, label: '40', parent: 3, slot: 'R' }
        ]
    },
    perfect: {
        label: 'Perfect 7-Node Tree',
        generalMode: false,
        nodes: [
            { id: 1, label: '10', parent: null, slot: null },
            { id: 2, label: '20', parent: 1, slot: 'L' },
            { id: 3, label: '30', parent: 1, slot: 'R' },
            { id: 4, label: '40', parent: 2, slot: 'L' },
            { id: 5, label: '50', parent: 2, slot: 'R' },
            { id: 6, label: '60', parent: 3, slot: 'L' },
            { id: 7, label: '70', parent: 3, slot: 'R' }
        ]
    },
    general: {
        label: 'General Multi-Child Folder Tree',
        generalMode: true,
        nodes: [
            { id: 1, label: 'Root', parent: null, slot: null },
            { id: 2, label: 'Docs', parent: 1, slot: null },
            { id: 3, label: 'Pics', parent: 1, slot: null },
            { id: 4, label: 'Code', parent: 1, slot: null },
            { id: 5, label: 'PDF', parent: 2, slot: null },
            { id: 6, label: 'App', parent: 4, slot: null }
        ]
    }
};

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const TREE_SNIPPETS = {
    cpp: [
        { tag: 'struct', text: 'struct Node { int val; Node* left; Node* right; };' },
        { tag: 'height', text: 'int height(Node* root) { if (!root) return -1; return 1 + max(height(root->left), height(root->right)); }' },
        { tag: 'preorder', text: 'void preorder(Node* r) { if (!r) return; cout << r->val; preorder(r->left); preorder(r->right); }' },
        { tag: 'inorder', text: 'void inorder(Node* r) { if (!r) return; inorder(r->left); cout << r->val; inorder(r->right); }' },
        { tag: 'postorder', text: 'void postorder(Node* r) { if (!r) return; postorder(r->left); postorder(r->right); cout << r->val; }' },
        { tag: 'bfs', text: 'queue<Node*> q; q.push(root); while (!q.empty()) { auto cur = q.front(); q.pop(); /* push kids */ }' }
    ],
    python: [
        { tag: 'struct', text: 'class Node: def __init__(self, val): self.val, self.left, self.right = val, None, None' },
        { tag: 'height', text: 'def height(r): return -1 if not r else 1 + max(height(r.left), height(r.right))' },
        { tag: 'preorder', text: 'def preorder(r): if r: print(r.val); preorder(r.left); preorder(r.right)' },
        { tag: 'inorder', text: 'def inorder(r): if r: inorder(r.left); print(r.val); inorder(r.right)' },
        { tag: 'postorder', text: 'def postorder(r): if r: postorder(r.left); postorder(r.right); print(r.val)' },
        { tag: 'bfs', text: 'q = deque([root])\nwhile q: cur = q.popleft(); # append left & right' }
    ],
    js: [
        { tag: 'struct', text: 'class Node { constructor(val) { this.val = val; this.left = null; this.right = null; } }' },
        { tag: 'height', text: 'const height = (r) => (!r ? -1 : 1 + Math.max(height(r.left), height(r.right)));' },
        { tag: 'preorder', text: 'const preorder = (r) => { if (!r) return; visit(r.val); preorder(r.left); preorder(r.right); };' },
        { tag: 'inorder', text: 'const inorder = (r) => { if (!r) return; inorder(r.left); visit(r.val); inorder(r.right); };' },
        { tag: 'postorder', text: 'const postorder = (r) => { if (!r) return; postorder(r.left); postorder(r.right); visit(r.val); };' },
        { tag: 'bfs', text: 'const q = [root]; while (q.length) { const cur = q.shift(); /* push left & right */ }' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'struct Node { int val; Node* left; Node* right; };',
        meaning: 'Tree node memory block holding a value and pointers to left & right children.'
    },
    {
        code: 'int height(Node* root) { if (!root) return -1; return 1 + max(height(root->left), height(root->right)); }',
        meaning: 'Recursive Height calculation (longest downward path in edges to a leaf).'
    },
    {
        code: 'cout << root->val; preorder(root->left); preorder(root->right);',
        meaning: 'Preorder (Root -> Left -> Right): print FIRST when arriving.'
    },
    {
        code: 'inorder(root->left); cout << root->val; inorder(root->right);',
        meaning: 'Inorder (Left -> Root -> Right): print IN THE MIDDLE after left subtree finishes.'
    },
    {
        code: 'postorder(root->left); postorder(root->right); cout << root->val;',
        meaning: 'Postorder (Left -> Right -> Root): print LAST after both children finish.'
    },
    {
        code: 'queue<Node*> q; q.push(root); while (!q.empty()) ...',
        meaning: 'Level-Order BFS: visit floor by floor using a FIFO queue.'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'If a connected Tree has N = 12 nodes, how many edges does it ALWAYS have?',
        options: [
            '11 edges (always N - 1)',
            '12 edges',
            '24 edges'
        ],
        correctIdx: 0,
        explanation: 'Every node except the single Root has exactly 1 incoming edge from its Parent, so Edges = N - 1!'
    },
    {
        question: 'Which traversal visits Root -> Left -> Right (printing the node FIRST when you arrive)?',
        options: [
            'Inorder',
            'Preorder',
            'Postorder'
        ],
        correctIdx: 1,
        explanation: 'Pre- means BEFORE: Preorder processes the Root before diving into its Left and Right subtrees.'
    },
    {
        question: 'What is the difference between Depth and Height of a node X?',
        options: [
            'Depth counts edges DOWN from the Root to X; Height counts edges on the longest path DOWN from X to a Leaf',
            'They are always the exact same number for every node',
            'Depth is only for Leaves, Height is only for the Root'
        ],
        correctIdx: 0,
        explanation: 'Root has Depth 0 (and max Height), whereas every Leaf has Height 0 (and positive Depth).'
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
    const lines = TREE_SNIPPETS[codeLang] || TREE_SNIPPETS.cpp;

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

function buildTraversalSteps(mode) {
    const steps = [];
    const output = [];
    const visited = new Set();

    if (mode === 'bfs') {
        const q = [10];
        steps.push({
            current: null,
            visited: new Set(),
            output: [],
            dsLabel: 'Queue (FIFO)',
            dsItems: ['10'],
            tag: 'bfs',
            bubble: 'Level-Order BFS: Push Root (10) into the Queue to start at Level 0.'
        });
        while (q.length > 0) {
            const cur = q.shift();
            const node = TRAVERSAL_TREE[cur];
            visited.add(cur);
            output.push(cur);
            if (node.left) q.push(node.left);
            if (node.right) q.push(node.right);
            steps.push({
                current: cur,
                visited: new Set(visited),
                output: [...output],
                dsLabel: 'Queue (FIFO)',
                dsItems: q.map(String),
                tag: 'bfs',
                bubble: `Pop ${cur} from Queue, print ${cur}, and enqueue its children (${[node.left, node.right].filter(Boolean).join(', ') || 'none'}).`
            });
        }
        return steps;
    }

    const walk = (id, stack) => {
        if (!id) return;
        const node = TRAVERSAL_TREE[id];
        const callName = `${mode}(${id})`;
        const nextStack = [...stack, callName];

        if (mode === 'preorder') {
            visited.add(id);
            output.push(id);
            steps.push({
                current: id,
                visited: new Set(visited),
                output: [...output],
                dsLabel: 'Call Stack',
                dsItems: [...nextStack],
                tag: 'preorder',
                bubble: `Preorder arrives at ${id}: Print ${id} FIRST, then walk Left (${node.left ?? 'null'}) and Right (${node.right ?? 'null'}).`
            });
            walk(node.left, nextStack);
            walk(node.right, nextStack);
        } else if (mode === 'inorder') {
            steps.push({
                current: id,
                visited: new Set(visited),
                output: [...output],
                dsLabel: 'Call Stack',
                dsItems: [...nextStack],
                tag: 'inorder',
                bubble: `Inorder pauses at ${id}: Walk Left (${node.left ?? 'null'}) BEFORE printing ${id}!`
            });
            walk(node.left, nextStack);
            visited.add(id);
            output.push(id);
            steps.push({
                current: id,
                visited: new Set(visited),
                output: [...output],
                dsLabel: 'Call Stack',
                dsItems: [...nextStack],
                tag: 'inorder',
                bubble: `Left of ${id} finished! Print ${id} IN THE MIDDLE, then walk Right (${node.right ?? 'null'}).`
            });
            walk(node.right, nextStack);
        } else {
            steps.push({
                current: id,
                visited: new Set(visited),
                output: [...output],
                dsLabel: 'Call Stack',
                dsItems: [...nextStack],
                tag: 'postorder',
                bubble: `Postorder pauses at ${id}: Finish Left (${node.left ?? 'null'}) & Right (${node.right ?? 'null'}) kids FIRST.`
            });
            walk(node.left, nextStack);
            walk(node.right, nextStack);
            visited.add(id);
            output.push(id);
            steps.push({
                current: id,
                visited: new Set(visited),
                output: [...output],
                dsLabel: 'Call Stack',
                dsItems: [...nextStack],
                tag: 'postorder',
                bubble: `Both kids of ${id} finished! Print ${id} LAST.`
            });
        }
    };

    walk(10, []);
    return steps;
}

function layoutBuilderTree(nodes) {
    const byId = Object.fromEntries(nodes.map(n => [n.id, n]));
    const childrenMap = Object.fromEntries(nodes.map(n => [n.id, []]));
    nodes.forEach(n => {
        if (n.parent !== null && childrenMap[n.parent]) {
            childrenMap[n.parent].push(n.id);
        }
    });

    const coords = {};
    const root = nodes.find(n => n.parent === null);
    if (!root) return { coords, childrenMap, maxDepth: 0 };

    let maxDepth = 0;
    const place = (id, depth, xMin, xMax) => {
        maxDepth = Math.max(maxDepth, depth);
        const x = (xMin + xMax) / 2;
        const y = 32 + depth * 58;
        coords[id] = { x, y, depth };
        const kids = childrenMap[id] || [];
        if (kids.length === 0) return;
        if (kids.length === 1 && byId[kids[0]]?.slot === 'R') {
            place(kids[0], depth + 1, (xMin + xMax) / 2, xMax);
            return;
        }
        const slice = (xMax - xMin) / Math.max(kids.length, 1);
        kids.forEach((kidId, idx) => {
            place(kidId, depth + 1, xMin + idx * slice, xMin + (idx + 1) * slice);
        });
    };

    place(root.id, 0, 20, 440);
    return { coords, childrenMap, maxDepth };
}

export default function SimpleTreesVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1 state
    const [sec1Selected, setSec1Selected] = useState(2);
    const [sec1Filter, setSec1Filter] = useState('none'); // 'none' | 'root' | 'leaves' | 'internal' | 'subtree'

    // Section 2 state
    const [builderNodes, setBuilderNodes] = useState(BUILDER_PRESETS.balanced.nodes);
    const [generalMode, setGeneralMode] = useState(false);
    const [builderSelected, setBuilderSelected] = useState(2);

    // Section 3 state
    const [travMode, setTravMode] = useState('preorder');
    const travSteps = useMemo(() => buildTraversalSteps(travMode), [travMode]);
    const [travIdx, setTravIdx] = useState(0);
    const [travPlaying, setTravPlaying] = useState(false);
    const [travSpeed, setTravSpeed] = useState(1);

    // Quiz state
    const [quizAnswers, setQuizAnswers] = useState({});

    // Auto-play Section 3
    useEffect(() => {
        if (!travPlaying) return undefined;
        if (travIdx >= travSteps.length - 1) {
            const t = setTimeout(() => setTravPlaying(false), 0);
            return () => clearTimeout(t);
        }
        const delay = travSpeed === 4 ? 250 : travSpeed === 2 ? 500 : 900;
        const timer = setTimeout(() => setTravIdx(i => Math.min(i + 1, travSteps.length - 1)), delay);
        return () => clearTimeout(timer);
    }, [travPlaying, travIdx, travSteps.length, travSpeed]);

    // Section 1 Anatomy calculations
    const anatomyMap = useMemo(() => Object.fromEntries(ANATOMY_NODES.map(n => [n.id, n])), []);
    const sec1Info = useMemo(() => {
        const node = anatomyMap[sec1Selected] || ANATOMY_NODES[0];
        const ancestors = [];
        let cur = node.parent;
        while (cur !== null) {
            ancestors.push(cur);
            cur = anatomyMap[cur].parent;
        }
        const siblings = node.parent !== null
            ? anatomyMap[node.parent].children.filter(c => c !== node.id)
            : [];

        // Longest downward path to a leaf
        const getLongestPath = (id) => {
            const n = anatomyMap[id];
            if (!n || n.children.length === 0) return [id];
            let best = [];
            n.children.forEach(c => {
                const sub = getLongestPath(c);
                if (sub.length > best.length) best = sub;
            });
            return [id, ...best];
        };
        const heightPath = getLongestPath(node.id);
        const subtreeSet = new Set();
        const collectSub = (id) => {
            subtreeSet.add(id);
            anatomyMap[id].children.forEach(collectSub);
        };
        collectSub(node.id);

        return {
            node,
            ancestors: new Set(ancestors),
            depth: ancestors.length,
            children: new Set(node.children),
            siblings: new Set(siblings),
            degree: node.children.length,
            height: heightPath.length - 1,
            heightEdges: new Set(heightPath.slice(0, -1).map((id, i) => `${id}-${heightPath[i + 1]}`)),
            subtreeSet
        };
    }, [sec1Selected, anatomyMap]);

    // Section 2 Builder calculations
    const builderLayout = useMemo(() => layoutBuilderTree(builderNodes), [builderNodes]);
    const builderStats = useMemo(() => {
        let maxDeg = 0;
        Object.values(builderLayout.childrenMap).forEach(kids => {
            maxDeg = Math.max(maxDeg, kids.length);
        });
        return {
            n: builderNodes.length,
            edges: Math.max(0, builderNodes.length - 1),
            height: builderLayout.maxDepth,
            maxDeg,
            isBinaryValid: maxDeg <= 2
        };
    }, [builderNodes.length, builderLayout]);

    const handleAddChild = (slot) => {
        const kids = builderLayout.childrenMap[builderSelected] || [];
        if (!generalMode && kids.some(k => builderNodes.find(n => n.id === k)?.slot === slot)) {
            onLog?.(`Node already has a ${slot === 'L' ? 'Left' : 'Right'} child!`);
            return;
        }
        if (builderNodes.length >= 12) {
            onLog?.('Max 12 nodes reached in builder canvas.');
            return;
        }
        const nextId = Math.max(...builderNodes.map(n => n.id), 0) + 1;
        setBuilderNodes(prev => [
            ...prev,
            { id: nextId, label: String(nextId * 10), parent: builderSelected, slot }
        ]);
        onLog?.(`Added child ${nextId * 10} to node ${builderSelected}.`);
    };

    const handleDeleteSubtree = () => {
        const target = builderNodes.find(n => n.id === builderSelected);
        if (!target || target.parent === null) {
            onLog?.('Cannot delete the Root node!');
            return;
        }
        const toRemove = new Set();
        const collect = (id) => {
            toRemove.add(id);
            (builderLayout.childrenMap[id] || []).forEach(collect);
        };
        collect(builderSelected);
        setBuilderNodes(prev => prev.filter(n => !toRemove.has(n.id)));
        setBuilderSelected(1);
    };

    const travCurrent = travSteps[Math.min(travIdx, travSteps.length - 1)] || travSteps[0];

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'Tree Anatomy & Family Map',
            subtitle: 'Root, Leaves, Depth & Height',
            icon: TreeDeciduous
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'Interactive Tree Builder',
            subtitle: 'General vs. Binary Tree Rules',
            icon: GitBranch
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'The 4 Tree Traversal Walks',
            subtitle: 'Pre, In, Post & Level-Order BFS',
            icon: Footprints
        }
    ];

    return (
        <div className="bg-[#F8FAFC] rounded-3xl p-4 sm:p-6 border border-[#E2E8F0] space-y-6 text-[#0F172A]">
            {/* Light Header */}
            <div className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#99F6E4] text-[#0F766E] text-xs font-bold">
                        <Sparkles size={13} />
                        Module 7.2 • Simple Trees (Anatomy, Builder &amp; Traversals)
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                        Understand Trees Like an Upside-Down Family Map!
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed">
                        Every Tree starts at one{' '}
                        <JargonTip
                            term="Root"
                            meaning="The single top node with no Parent (Depth 0)."
                        />{' '}
                        and branches into{' '}
                        <JargonTip
                            term="Internal Node"
                            meaning="A node that has at least 1 child."
                        />{' '}
                        and{' '}
                        <JargonTip
                            term="Leaf / External Node"
                            meaning="A bottom node with 0 children (Degree 0, Height 0)."
                        />{' '}
                        where{' '}
                        <JargonTip
                            term="Edges = N - 1"
                            meaning="Every node except the Root has 1 incoming edge from its Parent, so a tree with N nodes always has N - 1 edges!"
                        />.
                    </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs space-y-1">
                    <div className="text-[#475569] font-bold">Tree Golden Rules</div>
                    <div className="font-mono text-[#047857] font-bold">Edges: Always N - 1</div>
                    <div className="font-mono text-[#1D4ED8] font-bold">Binary Max Kids: &lt;= 2</div>
                    <div className="font-mono text-[#134E4A] font-bold">Traversals: O(N) time</div>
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
                            onClick={() => { setActiveSection(sec.id); setTravPlaying(false); }}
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

            {/* SECTION 1: TREE ANATOMY & FAMILY MAP */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    1. Tree Anatomy &amp; Family Map (Click Any Node!)
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Compare{' '}
                                    <JargonTip
                                        term="Depth vs. Height"
                                        meaning="Depth = edges DOWN from Root to X. Height = edges on longest path DOWN from X to a Leaf."
                                    />{' '}
                                    and{' '}
                                    <JargonTip
                                        term="Siblings"
                                        meaning="Nodes that share the exact same Parent."
                                    />{' '}
                                    and{' '}
                                    <JargonTip
                                        term="Degree"
                                        meaning="How many direct children a node has."
                                    />.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                {[
                                    { id: 'none', label: 'Family Inspector' },
                                    { id: 'root', label: 'Highlight Root' },
                                    { id: 'leaves', label: 'Highlight All Leaves' },
                                    { id: 'internal', label: 'Highlight Internal Nodes' },
                                    { id: 'subtree', label: 'Show Subtree' }
                                ].map(pill => (
                                    <button
                                        key={pill.id}
                                        type="button"
                                        onClick={() => setSec1Filter(pill.id)}
                                        className={`px-2.5 py-1 rounded-xl text-[11px] font-bold border ${
                                            sec1Filter === pill.id
                                                ? 'bg-[#134E4A] text-white border-[#134E4A]'
                                                : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                                        }`}
                                    >
                                        {pill.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                            <div className="lg:col-span-7 p-4 rounded-2xl bg-white border border-[#E2E8F0] flex items-center gap-2">
                                {/* Level Ruler */}
                                <div className="flex flex-col justify-between h-[240px] py-3 text-[10px] font-mono text-[#475569] shrink-0">
                                    <div>Level 0 (Depth 0)</div>
                                    <div>Level 1 (Depth 1)</div>
                                    <div>Level 2 (Depth 2)</div>
                                    <div>Level 3 (Depth 3)</div>
                                </div>

                                <svg viewBox="0 0 420 260" className="w-full max-w-[420px] mx-auto select-none">
                                    {/* Edges */}
                                    {ANATOMY_NODES.map(n => {
                                        if (n.parent === null) return null;
                                        const p = anatomyMap[n.parent];
                                        const isAncestorEdge = (sec1Info.ancestors.has(n.id) || n.id === sec1Selected) && (sec1Info.ancestors.has(p.id) || p.id === sec1Selected);
                                        const isHeightEdge = sec1Info.heightEdges.has(`${p.id}-${n.id}`);
                                        return (
                                            <line
                                                key={`anat-e-${p.id}-${n.id}`}
                                                x1={p.x}
                                                y1={p.y}
                                                x2={n.x}
                                                y2={n.y}
                                                stroke={isHeightEdge ? '#0F766E' : isAncestorEdge ? '#B45309' : '#CBD5E1'}
                                                strokeWidth={isHeightEdge || isAncestorEdge ? 3 : 2}
                                                strokeDasharray={isHeightEdge ? '5 3' : undefined}
                                            />
                                        );
                                    })}

                                    {/* Nodes */}
                                    {ANATOMY_NODES.map(n => {
                                        const isSel = n.id === sec1Selected;
                                        const isAnc = sec1Info.ancestors.has(n.id);
                                        const isChildOrSib = sec1Info.children.has(n.id) || sec1Info.siblings.has(n.id);
                                        const isLeaf = n.children.length === 0;

                                        let fill = '#FFFFFF';
                                        let stroke = '#CBD5E1';
                                        let text = '#0F172A';

                                        if (sec1Filter === 'root' && n.parent === null) {
                                            fill = '#EFF6FF'; stroke = '#1D4ED8'; text = '#1D4ED8';
                                        } else if (sec1Filter === 'leaves' && isLeaf) {
                                            fill = '#FFF1F2'; stroke = '#BE123C'; text = '#BE123C';
                                        } else if (sec1Filter === 'internal' && !isLeaf) {
                                            fill = '#ECFDF5'; stroke = '#047857'; text = '#047857';
                                        } else if (sec1Filter === 'subtree' && sec1Info.subtreeSet.has(n.id)) {
                                            fill = isSel ? '#EFF6FF' : '#ECFDF5';
                                            stroke = isSel ? '#1D4ED8' : '#047857';
                                            text = isSel ? '#1D4ED8' : '#047857';
                                        } else if (sec1Filter === 'none') {
                                            if (isSel) { fill = '#EFF6FF'; stroke = '#1D4ED8'; text = '#1D4ED8'; }
                                            else if (isAnc) { fill = '#FEF3C7'; stroke = '#B45309'; text = '#B45309'; }
                                            else if (isChildOrSib) { fill = '#ECFDF5'; stroke = '#047857'; text = '#047857'; }
                                        }

                                        return (
                                            <g key={`anat-n-${n.id}`} onClick={() => setSec1Selected(n.id)} className="cursor-pointer">
                                                <circle cx={n.x} cy={n.y} r={20} fill={fill} stroke={stroke} strokeWidth={2.5} />
                                                <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="13" fontWeight="800" fill={text}>
                                                    {n.label}
                                                </text>
                                            </g>
                                        );
                                    })}
                                </svg>
                            </div>

                            {/* Node Passport Card */}
                            <div className="lg:col-span-5 p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                                <div className="text-sm font-extrabold text-[#1D4ED8] bg-[#EFF6FF] border border-[#BFDBFE] px-3 py-2 rounded-xl">
                                    Node Passport: Node {sec1Info.node.label}
                                </div>
                                <div className="space-y-2 text-xs">
                                    <div className="p-2.5 rounded-xl bg-[#FEF3C7] border border-[#FCD34D] text-[#B45309] font-bold">
                                        Depth = {sec1Info.depth} edges (steps down from Root)
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] font-bold">
                                        Degree = {sec1Info.degree} direct children • Siblings: {sec1Info.siblings.size}
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-white border border-[#134E4A] text-[#134E4A] font-bold">
                                        Height = {sec1Info.height} edges (longest path down to a Leaf)
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-white border border-[#E2E8F0] text-[#475569]">
                                        Role:{' '}
                                        <strong className="text-[#0F172A]">
                                            {sec1Info.node.parent === null
                                                ? 'Root Node'
                                                : sec1Info.node.children.length === 0
                                                    ? 'Leaf / External Node (0 children)'
                                                    : 'Internal Node'}
                                        </strong>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Tree Node Structure & Recursive Height"
                            badge={`Node ${sec1Info.node.label} • Height ${sec1Info.height}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="height"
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

            {/* SECTION 2: INTERACTIVE TREE BUILDER */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    2. Interactive Tree Builder &amp; General vs. Binary Check
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Click a node to select it, then add Left/Right children or load a preset!
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                {Object.entries(BUILDER_PRESETS).map(([key, p]) => (
                                    <button
                                        key={key}
                                        type="button"
                                        onClick={() => {
                                            setBuilderNodes(p.nodes);
                                            setGeneralMode(p.generalMode);
                                            setBuilderSelected(1);
                                            onLog?.(`Loaded "${p.label}" preset.`);
                                        }}
                                        className="px-2.5 py-1 rounded-xl bg-[#F8FAFC] hover:bg-[#ECFDF5] border border-[#E2E8F0] text-[11px] font-bold text-[#0F172A]"
                                    >
                                        {p.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Builder Controls */}
                        <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs font-extrabold text-[#1D4ED8] bg-[#EFF6FF] px-2.5 py-1 rounded-lg border border-[#BFDBFE]">
                                    Selected: {builderNodes.find(n => n.id === builderSelected)?.label || 'Root'}
                                </span>
                                {!generalMode ? (
                                    <>
                                        <button
                                            type="button"
                                            onClick={() => handleAddChild('L')}
                                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                                        >
                                            <Plus size={13} /> Add Left Child
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleAddChild('R')}
                                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                                        >
                                            <Plus size={13} /> Add Right Child
                                        </button>
                                    </>
                                ) : (
                                    <button
                                        type="button"
                                        onClick={() => handleAddChild(null)}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                                    >
                                        <Plus size={13} /> Add Child (General Tree)
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={handleDeleteSubtree}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FFF1F2] border border-[#BE123C] text-[#BE123C] text-xs font-bold"
                                >
                                    <Trash2 size={13} /> Delete Subtree
                                </button>
                            </div>
                            <button
                                type="button"
                                onClick={() => setGeneralMode(m => !m)}
                                className="px-3 py-1.5 rounded-xl bg-white border border-[#CBD5E1] text-xs font-bold text-[#0F172A]"
                            >
                                Mode: {generalMode ? 'General Tree (Unlimited Kids)' : 'Binary Tree (Max 2 Kids)'}
                            </button>
                        </div>

                        {/* Property Badges */}
                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                                <div className="text-[10px] font-bold text-[#475569] uppercase">Total Nodes (N)</div>
                                <div className="text-sm font-extrabold font-mono text-[#0F172A]">{builderStats.n}</div>
                            </div>
                            <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0]">
                                <div className="text-[10px] font-bold text-[#047857] uppercase">Total Edges (N - 1)</div>
                                <div className="text-sm font-extrabold font-mono text-[#047857]">{builderStats.edges}</div>
                            </div>
                            <div className="p-3 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE]">
                                <div className="text-[10px] font-bold text-[#1D4ED8] uppercase">Tree Height (H)</div>
                                <div className="text-sm font-extrabold font-mono text-[#1D4ED8]">{builderStats.height}</div>
                            </div>
                            <div className={`p-3 rounded-xl border ${
                                builderStats.isBinaryValid
                                    ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                                    : 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                            }`}>
                                <div className="text-[10px] font-bold uppercase">Binary Tree Check</div>
                                <div className="text-xs font-extrabold">
                                    {builderStats.isBinaryValid ? `Valid (Max Deg ${builderStats.maxDeg})` : `Not Binary! (Deg ${builderStats.maxDeg} >= 3)`}
                                </div>
                            </div>
                        </div>

                        {!builderStats.isBinaryValid && (
                            <div className="p-3 rounded-xl bg-[#FFF1F2] border border-[#BE123C] text-[#BE123C] text-xs font-bold flex items-center gap-2">
                                <AlertTriangle size={15} />
                                A node has {builderStats.maxDeg} children! A Binary Tree allows at most 2 children (left &amp; right) per node.
                            </div>
                        )}

                        <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0]">
                            <svg viewBox="0 0 460 250" className="w-full max-w-[480px] mx-auto select-none">
                                {builderNodes.map(n => {
                                    if (n.parent === null || !builderLayout.coords[n.parent] || !builderLayout.coords[n.id]) return null;
                                    const p = builderLayout.coords[n.parent];
                                    const c = builderLayout.coords[n.id];
                                    return (
                                        <line
                                            key={`b-e-${n.parent}-${n.id}`}
                                            x1={p.x}
                                            y1={p.y}
                                            x2={c.x}
                                            y2={c.y}
                                            stroke="#CBD5E1"
                                            strokeWidth={2}
                                        />
                                    );
                                })}
                                {builderNodes.map(n => {
                                    const pos = builderLayout.coords[n.id];
                                    if (!pos) return null;
                                    const isSel = n.id === builderSelected;
                                    const deg = (builderLayout.childrenMap[n.id] || []).length;
                                    const isBad = deg > 2;
                                    return (
                                        <g key={`b-n-${n.id}`} onClick={() => setBuilderSelected(n.id)} className="cursor-pointer">
                                            <circle
                                                cx={pos.x}
                                                cy={pos.y}
                                                r={19}
                                                fill={isBad ? '#FFF1F2' : isSel ? '#EFF6FF' : '#FFFFFF'}
                                                stroke={isBad ? '#BE123C' : isSel ? '#1D4ED8' : '#CBD5E1'}
                                                strokeWidth={2.5}
                                            />
                                            <text
                                                x={pos.x}
                                                y={pos.y + 4}
                                                textAnchor="middle"
                                                fontSize="11"
                                                fontWeight="800"
                                                fill={isBad ? '#BE123C' : isSel ? '#1D4ED8' : '#0F172A'}
                                            >
                                                {n.label}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>

                        <ReferenceCodeCard
                            title="Binary Tree Node Memory Block"
                            badge={`N = ${builderStats.n}, Edges = ${builderStats.edges}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="struct"
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => setActiveSection(3)}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold"
                        >
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 3: THE 4 TREE TRAVERSAL WALKS */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    3. The 4 Classic Tree Traversals (Step-by-Step)
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Compare{' '}
                                    <JargonTip
                                        term="Preorder / Inorder / Postorder"
                                        meaning="Pre = Root first, In = Root middle, Post = Root last (all 3 use DFS Call Stack)."
                                    />{' '}
                                    vs.{' '}
                                    <JargonTip
                                        term="Level-Order BFS"
                                        meaning="Visits floor-by-floor from top to bottom using a FIFO Queue."
                                    />.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                {[
                                    { id: 'preorder', label: 'Preorder (R-L-R)' },
                                    { id: 'inorder', label: 'Inorder (L-R-R)' },
                                    { id: 'postorder', label: 'Postorder (L-R-R)' },
                                    { id: 'bfs', label: 'Level-Order BFS' }
                                ].map(m => (
                                    <button
                                        key={m.id}
                                        type="button"
                                        onClick={() => { setTravPlaying(false); setTravMode(m.id); setTravIdx(0); }}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                            travMode === m.id
                                                ? 'bg-[#134E4A] text-white border-[#134E4A]'
                                                : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                                        }`}
                                    >
                                        {m.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {/* Playback Controls */}
                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => { setTravPlaying(false); setTravIdx(i => Math.max(0, i - 1)); }}
                                    disabled={travIdx === 0}
                                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs font-bold"
                                >
                                    <SkipBack size={13} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setTravPlaying(p => !p)}
                                    className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                                >
                                    {travPlaying ? <Pause size={13} /> : <Play size={13} />}
                                    {travPlaying ? 'Pause' : 'Auto-Play'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setTravPlaying(false); setTravIdx(i => Math.min(travSteps.length - 1, i + 1)); }}
                                    disabled={travIdx >= travSteps.length - 1}
                                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs font-bold"
                                >
                                    <SkipForward size={13} />
                                </button>
                                <div className="flex items-center bg-white rounded-xl p-0.5 border border-[#E2E8F0]">
                                    {[1, 2, 4].map(spd => (
                                        <button
                                            key={spd}
                                            type="button"
                                            onClick={() => setTravSpeed(spd)}
                                            className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                                                travSpeed === spd ? 'bg-[#134E4A] text-white' : 'text-[#475569]'
                                            }`}
                                        >
                                            {spd}x
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => { setTravPlaying(false); setTravIdx(0); }}
                                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold"
                                >
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                            <span className="text-xs font-mono text-[#475569]">
                                Step {travIdx + 1} / {travSteps.length}
                            </span>
                        </div>

                        {/* Tree + Call Stack/Queue */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                            <div className="lg:col-span-7 p-4 rounded-2xl bg-white border border-[#E2E8F0]">
                                <svg viewBox="0 0 440 210" className="w-full max-w-[440px] mx-auto select-none">
                                    {Object.values(TRAVERSAL_TREE).map(n => (
                                        <React.Fragment key={`t-e-${n.val}`}>
                                            {n.left && (
                                                <line x1={n.x} y1={n.y} x2={TRAVERSAL_TREE[n.left].x} y2={TRAVERSAL_TREE[n.left].y} stroke="#CBD5E1" strokeWidth={2} />
                                            )}
                                            {n.right && (
                                                <line x1={n.x} y1={n.y} x2={TRAVERSAL_TREE[n.right].x} y2={TRAVERSAL_TREE[n.right].y} stroke="#CBD5E1" strokeWidth={2} />
                                            )}
                                        </React.Fragment>
                                    ))}
                                    {Object.values(TRAVERSAL_TREE).map(n => {
                                        const isCur = travCurrent.current === n.val;
                                        const isVis = travCurrent.visited.has(n.val);
                                        const fill = isCur ? '#EFF6FF' : isVis ? '#ECFDF5' : '#FFFFFF';
                                        const stroke = isCur ? '#1D4ED8' : isVis ? '#047857' : '#CBD5E1';
                                        const text = isCur ? '#1D4ED8' : isVis ? '#047857' : '#0F172A';
                                        return (
                                            <g key={`t-n-${n.val}`}>
                                                <circle cx={n.x} cy={n.y} r={20} fill={fill} stroke={stroke} strokeWidth={2.5} />
                                                <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="13" fontWeight="800" fill={text}>
                                                    {n.val}
                                                </text>
                                            </g>
                                        );
                                    })}
                                </svg>
                            </div>

                            {/* Call Stack / Queue Box */}
                            <div className="lg:col-span-5 p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                                <div className="text-xs font-extrabold text-[#0F172A] flex items-center gap-1.5">
                                    <Layers size={14} className="text-[#134E4A]" /> {travCurrent.dsLabel}
                                </div>
                                <div className="space-y-1.5 min-h-[120px]">
                                    {travCurrent.dsItems.length === 0 ? (
                                        <div className="text-xs text-[#475569] italic py-4 text-center">Empty</div>
                                    ) : (
                                        travCurrent.dsItems.map((item, idx) => (
                                            <div
                                                key={`ds-${idx}-${item}`}
                                                className="px-3 py-1.5 rounded-lg bg-white border border-[#CBD5E1] font-mono text-xs font-bold text-[#0F172A]"
                                            >
                                                {item}
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Live Output Strip + Speech Bubble */}
                        <div className="p-3.5 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] flex flex-wrap items-center gap-2">
                            <span className="text-xs font-extrabold text-[#047857]">Output:</span>
                            {travCurrent.output.length === 0 ? (
                                <span className="text-xs text-[#475569]">[ waiting... ]</span>
                            ) : (
                                travCurrent.output.map((val, idx) => (
                                    <span key={`out-${idx}`} className="px-2.5 py-0.5 rounded-lg bg-white border border-[#047857] text-[#047857] font-mono text-xs font-extrabold">
                                        {val}
                                    </span>
                                ))
                            )}
                        </div>

                        <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]">
                            {travCurrent.bubble}
                        </div>

                        <ReferenceCodeCard
                            title="Tree Traversal Code (Live Highlight)"
                            badge={travMode.toUpperCase()}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={travCurrent.tag}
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
                    Check Your Understanding (Module 7.2 Simple Trees Mini-Quiz)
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
