import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    AlertTriangle,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Database,
    GitBranch,
    HardDrive,
    HelpCircle,
    Layers,
    Pause,
    Play,
    Plus,
    RotateCcw,
    Scale,
    Search,
    SkipBack,
    SkipForward,
    Sparkles,
    Terminal,
    XCircle
} from 'lucide-react';

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const AVL_BTREE_SNIPPETS = {
    cpp: [
        { tag: 'bf', text: 'int bf = height(node->left) - height(node->right); // {-1, 0, +1}' },
        { tag: 'right-rot', text: 'Node* y = z->left; Node* T2 = y->right; y->right = z; z->left = T2; // Right Rotate' },
        { tag: 'lr-rot', text: 'if (bf > 1 && key > node->left->key) { node->left = leftRotate(node->left); return rightRotate(node); }' },
        { tag: 'btree-split', text: 'int mid = M / 2; parent->insertKey(child->keys[mid]); // Promote Median' },
        { tag: 'btree-search', text: 'while (i < n && k > keys[i]) i++; // Intra-node key scan' }
    ],
    python: [
        { tag: 'bf', text: 'bf = height(node.left) - height(node.right)  # Must stay in {-1, 0, +1}' },
        { tag: 'right-rot', text: 'y = z.left; T2 = y.right; y.right = z; z.left = T2  # Right Rotate' },
        { tag: 'lr-rot', text: 'if bf > 1 and key > node.left.key: node.left = left_rotate(node.left); return right_rotate(node)' },
        { tag: 'btree-split', text: 'mid = M // 2; parent.insert_key(child.keys[mid])  # Promote Median' },
        { tag: 'btree-search', text: 'while i < n and k > keys[i]: i += 1  # Intra-node key scan' }
    ],
    js: [
        { tag: 'bf', text: 'const bf = height(node.left) - height(node.right); // {-1, 0, +1}' },
        { tag: 'right-rot', text: 'const y = z.left; const T2 = y.right; y.right = z; z.left = T2; // Right Rotate' },
        { tag: 'lr-rot', text: 'if (bf > 1 && key > node.left.key) { node.left = leftRotate(node.left); return rightRotate(node); }' },
        { tag: 'btree-split', text: 'const mid = Math.floor(M / 2); parent.insertKey(child.keys[mid]); // Promote Median' },
        { tag: 'btree-search', text: 'while (i < n && k > keys[i]) i++; // Intra-node key scan' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'int bf = height(node->left) - height(node->right);',
        meaning: 'Computing AVL Balance Factor (must stay in {-1, 0, +1}).'
    },
    {
        code: 'Node* y = z->left; Node* T2 = y->right; y->right = z; z->left = T2;',
        meaning: 'AVL Right Rotation pointer rewiring & T2 subtree transfer.'
    },
    {
        code: 'if (bf > 1 && key > node->left->key) { node->left = leftRotate(...); return rightRotate(...); }',
        meaning: 'Left-Right (LR) Double Rotation fixing a zig-zag imbalance.'
    },
    {
        code: 'int mid = M / 2; parent->insertKey(child->keys[mid]);',
        meaning: 'B-Tree median key promotion during bottom-up bucket split.'
    },
    {
        code: 'while (i < n && k > keys[i]) i++;',
        meaning: 'B-Tree intra-node key & child pointer search inside one disk page.'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'In an AVL Tree, when does a node trigger an automatic rotation?',
        options: [
            'Whenever its Balance Factor (height(left) - height(right)) becomes +2 or -2',
            'Whenever it has 2 children',
            'Only when the root is deleted'
        ],
        correctIdx: 0,
        explanation: 'AVL Trees keep every node\'s Balance Factor inside {-1, 0, +1}; ±2 triggers LL, RR, LR, or RL rotation!'
    },
    {
        question: 'How does a B-Tree stay 100% balanced with ALL leaves at the exact same depth?',
        options: [
            'By rotating left and right like an AVL Tree',
            'When a node overflows M - 1 keys, it splits and promotes its median key UPWARD into the parent (growing from the root!)',
            'By sorting all keys into a linked list'
        ],
        correctIdx: 1,
        explanation: 'Bottom-up splitting only increases height when the Root itself splits, so every leaf stays at the exact same depth!'
    },
    {
        question: 'Why do databases (PostgreSQL, MySQL) and SSD file systems use B-Trees instead of Binary AVL Trees?',
        options: [
            'B-Trees pack hundreds of keys into one 4KB disk page, cutting 24 disk reads down to ~4 disk reads for 10M rows!',
            'B-Trees use O(N) search per node',
            'AVL Trees cannot store integers'
        ],
        correctIdx: 0,
        explanation: 'Disk I/O is slow; wide B-Tree nodes (high branching factor M) shrink tree height from log2(N) to log_M(N)!'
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
    const lines = AVL_BTREE_SNIPPETS[codeLang] || AVL_BTREE_SNIPPETS.cpp;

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

// AVL Helpers
const h = (n) => (n ? n.height : 0);
const updateH = (n) => ({ ...n, height: 1 + Math.max(h(n.left), h(n.right)) });
const getBF = (n) => (n ? h(n.left) - h(n.right) : 0);

function rightRotate(z) {
    const y = z.left;
    const T2 = y.right;
    const newZ = updateH({ ...z, left: T2 });
    return updateH({ ...y, right: newZ });
}

function leftRotate(z) {
    const y = z.right;
    const T2 = y.left;
    const newZ = updateH({ ...z, right: T2 });
    return updateH({ ...y, left: newZ });
}

function insertRawBst(node, val) {
    if (!node) return { val, left: null, right: null, height: 1 };
    if (val < node.val) return updateH({ ...node, left: insertRawBst(node.left, val) });
    if (val > node.val) return updateH({ ...node, right: insertRawBst(node.right, val) });
    return node;
}

function insertAvlBalanced(node, val) {
    if (!node) return { val, left: null, right: null, height: 1 };
    let cur = node;
    if (val < node.val) cur = updateH({ ...node, left: insertAvlBalanced(node.left, val) });
    else if (val > node.val) cur = updateH({ ...node, right: insertAvlBalanced(node.right, val) });
    else return node;

    const bf = getBF(cur);
    if (bf > 1 && val < cur.left.val) return rightRotate(cur);
    if (bf < -1 && val > cur.right.val) return leftRotate(cur);
    if (bf > 1 && val > cur.left.val) return rightRotate(updateH({ ...cur, left: leftRotate(cur.left) }));
    if (bf < -1 && val < cur.right.val) return leftRotate(updateH({ ...cur, right: rightRotate(cur.right) }));
    return cur;
}

function buildAvlSequenceTrace(keys) {
    let tree = null;
    const steps = [{ tree: null, tag: 'bf', bubble: 'Empty AVL Tree. Insert keys or click a Rotation Demo!' }];

    keys.forEach(k => {
        const raw = insertRawBst(tree, k);
        const bal = insertAvlBalanced(tree, k);

        // Check if raw has any |bf| > 1
        let imbalanced = null;
        const scan = (n) => {
            if (!n) return;
            if (Math.abs(getBF(n)) > 1) imbalanced = n.val;
            scan(n.left);
            scan(n.right);
        };
        scan(raw);

        if (imbalanced !== null) {
            steps.push({
                tree: raw,
                tag: 'bf',
                bubble: `Inserted ${k}: IMBALANCE DETECTED at node ${imbalanced} (|BF| = 2)! Rotation required!`
            });
            steps.push({
                tree: bal,
                tag: 'right-rot',
                bubble: `Rotated around node ${imbalanced} -> Tree snapped back into O(log N) AVL balance!`
            });
        } else {
            steps.push({
                tree: bal,
                tag: 'bf',
                bubble: `Inserted ${k}: All Balance Factors remain in {-1, 0, +1}.`
            });
        }
        tree = bal;
    });
    return steps;
}

function layoutAvl(root) {
    const nodes = [];
    const edges = [];
    const place = (n, depth, xMin, xMax) => {
        if (!n) return null;
        const x = (xMin + xMax) / 2;
        const y = 32 + depth * 56;
        nodes.push({ val: n.val, h: n.height, bf: getBF(n), x, y });
        const mid = (xMin + xMax) / 2;
        if (n.left) {
            const lc = place(n.left, depth + 1, xMin, mid);
            edges.push({ x1: x, y1: y, x2: lc.x, y2: lc.y });
        }
        if (n.right) {
            const rc = place(n.right, depth + 1, mid, xMax);
            edges.push({ x1: x, y1: y, x2: rc.x, y2: rc.y });
        }
        return { x, y };
    };
    place(root, 0, 15, 425);
    return { nodes, edges };
}

// B-Tree simulation (2-3 Tree M=3 or 2-3-4 Tree M=4)
function buildBTreeTrace(keys, orderM) {
    const maxKeys = orderM - 1;
    const steps = [];

    const cloneNode = (n) => ({
        keys: [...n.keys],
        children: n.children.map(cloneNode)
    });

    let root = { keys: [], children: [] };
    steps.push({
        tree: cloneNode(root),
        overflow: false,
        promoted: null,
        tag: 'btree-search',
        bubble: `Empty B-Tree (Order M=${orderM}, max ${maxKeys} keys per node).`
    });

    const insertInto = (node, k) => {
        if (node.children.length === 0) {
            node.keys = [...node.keys, k].sort((a, b) => a - b);
            return;
        }
        let i = 0;
        while (i < node.keys.length && k > node.keys[i]) i++;
        insertInto(node.children[i], k);
        if (node.children[i].keys.length > maxKeys) {
            const full = node.children[i];
            const midIdx = Math.floor(full.keys.length / 2);
            const median = full.keys[midIdx];
            const leftNode = { keys: full.keys.slice(0, midIdx), children: full.children.slice(0, midIdx + 1) };
            const rightNode = { keys: full.keys.slice(midIdx + 1), children: full.children.slice(midIdx + 1) };
            node.keys.splice(i, 0, median);
            node.children.splice(i, 1, leftNode, rightNode);
        }
    };

    keys.forEach(k => {
        insertInto(root, k);
        if (root.keys.length > maxKeys) {
            steps.push({
                tree: cloneNode(root),
                overflow: true,
                promoted: null,
                tag: 'btree-split',
                bubble: `Inserted ${k}: BUCKET FULL (${root.keys.length} == M=${orderM})! Splitting around Median Key!`
            });
            const midIdx = Math.floor(root.keys.length / 2);
            const median = root.keys[midIdx];
            const leftNode = { keys: root.keys.slice(0, midIdx), children: root.children.slice(0, midIdx + 1) };
            const rightNode = { keys: root.keys.slice(midIdx + 1), children: root.children.slice(midIdx + 1) };
            root = { keys: [median], children: [leftNode, rightNode] };
            steps.push({
                tree: cloneNode(root),
                overflow: false,
                promoted: median,
                tag: 'btree-split',
                bubble: `Promoted median ${median} upward! All leaves stay at the exact same depth!`
            });
        } else {
            steps.push({
                tree: cloneNode(root),
                overflow: false,
                promoted: null,
                tag: 'btree-search',
                bubble: `Inserted ${k} into sorted bucket.`
            });
        }
    });

    return steps;
}

export default function AvlAndBTreeVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1: AVL Gym
    const [avlKeys, setAvlKeys] = useState([30, 20, 10]);
    const [avlInput, setAvlInput] = useState(25);
    const avlSteps = useMemo(() => buildAvlSequenceTrace(avlKeys), [avlKeys]);
    const [avlIdx, setAvlIdx] = useState(avlSteps.length - 1);
    const [avlPlaying, setAvlPlaying] = useState(false);

    // Section 2: B-Tree Playground
    const [orderM, setOrderM] = useState(3);
    const [bKeys, setBKeys] = useState([10, 20, 30, 40, 50]);
    const [bInput, setBInput] = useState(60);
    const bSteps = useMemo(() => buildBTreeTrace(bKeys, orderM), [bKeys, orderM]);
    const [bIdx, setBIdx] = useState(bSteps.length - 1);
    const [bPlaying, setBPlaying] = useState(false);

    // Section 3: Disk-Block Showdown
    const [diskStep, setDiskStep] = useState(0);

    // Quiz
    const [quizAnswers, setQuizAnswers] = useState({});

    useEffect(() => {
        if (!avlPlaying) return undefined;
        if (avlIdx >= avlSteps.length - 1) {
            const t = setTimeout(() => setAvlPlaying(false), 0);
            return () => clearTimeout(t);
        }
        const timer = setTimeout(() => setAvlIdx(i => Math.min(i + 1, avlSteps.length - 1)), 900);
        return () => clearTimeout(timer);
    }, [avlPlaying, avlIdx, avlSteps.length]);

    useEffect(() => {
        if (!bPlaying) return undefined;
        if (bIdx >= bSteps.length - 1) {
            const t = setTimeout(() => setBPlaying(false), 0);
            return () => clearTimeout(t);
        }
        const timer = setTimeout(() => setBIdx(i => Math.min(i + 1, bSteps.length - 1)), 900);
        return () => clearTimeout(timer);
    }, [bPlaying, bIdx, bSteps.length]);

    const avlCurrent = avlSteps[Math.min(avlIdx, avlSteps.length - 1)] || avlSteps[0];
    const avlLayout = useMemo(() => layoutAvl(avlCurrent.tree), [avlCurrent.tree]);
    const bCurrent = bSteps[Math.min(bIdx, bSteps.length - 1)] || bSteps[0];

    const runAvlDemo = (seq, label) => {
        setAvlPlaying(false);
        setAvlKeys(seq);
        setAvlIdx(0);
        setAvlPlaying(true);
        onLog?.(`AVL Demo: ${label}`);
    };

    const handleInsertAvl = () => {
        const v = Number(avlInput);
        if (Number.isNaN(v) || avlKeys.includes(v)) return;
        setAvlPlaying(false);
        const next = [...avlKeys, v];
        setAvlKeys(next);
        setAvlIdx(avlSteps.length);
        setAvlPlaying(true);
    };

    const handleInsertBKey = () => {
        const v = Number(bInput);
        if (Number.isNaN(v) || bKeys.includes(v)) return;
        setBPlaying(false);
        const next = [...bKeys, v];
        setBKeys(next);
        setBIdx(bSteps.length);
        setBPlaying(true);
    };

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'AVL "Seesaw" & 4 Rotations',
            subtitle: 'LL, RR, LR & RL Surgery',
            icon: Scale
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'B-Tree "Bucket Split"',
            subtitle: 'Order M=3 & M=4 Bottom-Up',
            icon: Layers
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'Disk-Block Showdown',
            subtitle: 'AVL vs B-Tree for 10M Rows',
            icon: Database
        }
    ];

    return (
        <div className="bg-[#F8FAFC] rounded-3xl p-4 sm:p-6 border border-[#E2E8F0] space-y-6 text-[#0F172A]">
            {/* Light Header */}
            <div className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#99F6E4] text-[#0F766E] text-xs font-bold">
                        <Sparkles size={13} />
                        Module 7.14 • AVL Trees &amp; B-Trees (Self-Balancing)
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                        Keep Trees Shallow Forever — From In-Memory Rotations to SSD Pages!
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed">
                        <JargonTip
                            term="Balance Factor BF ∈ {-1, 0, +1}"
                            meaning="height(left) - height(right). If BF hits ±2, AVL performs LL, RR, LR, or RL rotations."
                        />{' '}
                        keeps RAM trees balanced, while{' '}
                        <JargonTip
                            term="B-Tree Order M (M-1 Keys, M Children)"
                            meaning="Packs multiple sorted keys into one node and splits medians upward so all leaves stay at the exact same depth."
                        />{' '}
                        powers databases in{' '}
                        <JargonTip
                            term="Disk Page / Cache Locality O(log_M N)"
                            meaning="Loads 100+ keys in 1 disk read, cutting 24 reads down to 4!"
                        />.
                    </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs space-y-1">
                    <div className="text-[#475569] font-bold">Self-Balancing Speed</div>
                    <div className="font-mono text-[#047857] font-bold">AVL Search: O(log₂ N)</div>
                    <div className="font-mono text-[#1D4ED8] font-bold">B-Tree Disk I/O: O(log_M N)</div>
                    <div className="font-mono text-[#134E4A] font-bold">Zero Skewed Chains!</div>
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
                            onClick={() => { setActiveSection(sec.id); setAvlPlaying(false); setBPlaying(false); }}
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

            {/* SECTION 1: AVL SEESAW BALANCE & 4-ROTATION GYM */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    1. AVL &quot;Seesaw Balance&quot; &amp; 4-Rotation Gym
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Trigger LL, RR, LR, or RL rotations and watch <code className="font-mono">BF</code> snap back into <code className="font-mono">{'{-1, 0, +1}'}</code>!
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                <button type="button" onClick={() => runAvlDemo([30, 20, 10], 'LL')} className="px-2.5 py-1 rounded-xl bg-[#EFF6FF] border border-[#1D4ED8] text-[#1D4ED8] text-[11px] font-bold">
                                    Demo LL -&gt; Right
                                </button>
                                <button type="button" onClick={() => runAvlDemo([10, 20, 30], 'RR')} className="px-2.5 py-1 rounded-xl bg-[#ECFDF5] border border-[#047857] text-[#047857] text-[11px] font-bold">
                                    Demo RR -&gt; Left
                                </button>
                                <button type="button" onClick={() => runAvlDemo([30, 10, 20], 'LR')} className="px-2.5 py-1 rounded-xl bg-[#FEF3C7] border border-[#B45309] text-[#B45309] text-[11px] font-bold">
                                    Demo LR Double
                                </button>
                                <button type="button" onClick={() => runAvlDemo([10, 30, 20], 'RL')} className="px-2.5 py-1 rounded-xl bg-[#FEF3C7] border border-[#B45309] text-[#B45309] text-[11px] font-bold">
                                    Demo RL Double
                                </button>
                            </div>
                        </div>

                        {/* Insert & Playback */}
                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <div className="flex items-center gap-2">
                                <input type="number" value={avlInput} onChange={(e) => setAvlInput(e.target.value)} className="w-18 px-2.5 py-1.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-bold" />
                                <button type="button" onClick={handleInsertAvl} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                    <Plus size={13} /> Insert(x)
                                </button>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button type="button" onClick={() => { setAvlPlaying(false); setAvlIdx(i => Math.max(0, i - 1)); }} disabled={avlIdx === 0} className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipBack size={13} />
                                </button>
                                <button type="button" onClick={() => setAvlPlaying(p => !p)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                    {avlPlaying ? <Pause size={13} /> : <Play size={13} />}
                                </button>
                                <button type="button" onClick={() => { setAvlPlaying(false); setAvlIdx(i => Math.min(avlSteps.length - 1, i + 1)); }} disabled={avlIdx >= avlSteps.length - 1} className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipForward size={13} />
                                </button>
                                <button type="button" onClick={() => { setAvlPlaying(false); setAvlKeys([30, 20, 10]); setAvlIdx(0); }} className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs">
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                        </div>

                        {/* AVL SVG */}
                        <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0]">
                            <svg viewBox="0 0 440 215" className="w-full max-w-[460px] mx-auto select-none">
                                {avlLayout.edges.map((e, i) => (
                                    <line key={`ae-${i}`} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="#CBD5E1" strokeWidth={2} />
                                ))}
                                {avlLayout.nodes.map(n => {
                                    const isBad = Math.abs(n.bf) > 1;
                                    return (
                                        <g key={`an-${n.val}`}>
                                            <circle cx={n.x} cy={n.y} r={19} fill={isBad ? '#FFF1F2' : '#ECFDF5'} stroke={isBad ? '#BE123C' : '#047857'} strokeWidth={2.5} />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill={isBad ? '#BE123C' : '#0F172A'}>{n.val}</text>
                                            <text x={n.x + 23} y={n.y - 4} fontSize="9" fontFamily="monospace" fontWeight="800" fill={isBad ? '#BE123C' : '#047857'}>
                                                BF={n.bf > 0 ? `+${n.bf}` : n.bf}
                                            </text>
                                            <text x={n.x + 23} y={n.y + 8} fontSize="9" fontFamily="monospace" fill="#475569">
                                                h={n.h}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>

                        <div className={`p-3 rounded-xl border text-xs font-bold ${
                            avlCurrent.bubble.includes('IMBALANCE')
                                ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                                : 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                        }`}>
                            {avlCurrent.bubble}
                        </div>

                        <ReferenceCodeCard
                            title="AVL Balance Factor & Rotations"
                            badge={`Step ${avlIdx + 1}/${avlSteps.length}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={avlCurrent.tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => { setActiveSection(2); setAvlPlaying(false); }} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 2: B-TREE OVERFLOWING BUCKET SPLIT */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    2. B-Tree &quot;Overflowing Bucket Split&quot; Playground
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    All leaves ALWAYS stay at the exact same depth because B-Trees grow UPWARD from the root!
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button type="button" onClick={() => { setBPlaying(false); setOrderM(3); setBIdx(0); }} className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${orderM === 3 ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-white text-[#475569] border-[#E2E8F0]'}`}>
                                    2-3 Tree (Order M=3)
                                </button>
                                <button type="button" onClick={() => { setBPlaying(false); setOrderM(4); setBIdx(0); }} className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${orderM === 4 ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-white text-[#475569] border-[#E2E8F0]'}`}>
                                    2-3-4 Tree (Order M=4)
                                </button>
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <div className="flex items-center gap-2">
                                <input type="number" value={bInput} onChange={(e) => setBInput(e.target.value)} className="w-18 px-2.5 py-1.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-bold" />
                                <button type="button" onClick={handleInsertBKey} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                    <Plus size={13} /> Insert Key
                                </button>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button type="button" onClick={() => { setBPlaying(false); setBIdx(i => Math.max(0, i - 1)); }} disabled={bIdx === 0} className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipBack size={13} />
                                </button>
                                <button type="button" onClick={() => setBPlaying(p => !p)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                    {bPlaying ? <Pause size={13} /> : <Play size={13} />}
                                </button>
                                <button type="button" onClick={() => { setBPlaying(false); setBIdx(i => Math.min(bSteps.length - 1, i + 1)); }} disabled={bIdx >= bSteps.length - 1} className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipForward size={13} />
                                </button>
                                <button type="button" onClick={() => { setBPlaying(false); setBKeys([10, 20, 30, 40, 50]); setBIdx(0); }} className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs">
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                        </div>

                        {/* B-Tree Hierarchical Boxes */}
                        <div className="p-5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-col items-center gap-5">
                            {/* Root */}
                            <div className={`px-4 py-2 rounded-xl border-2 font-mono text-xs font-extrabold flex gap-2 ${
                                bCurrent.overflow
                                    ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                                    : bCurrent.promoted !== null
                                        ? 'bg-[#FEF3C7] border-[#B45309] text-[#B45309]'
                                        : 'bg-white border-[#134E4A] text-[#0F172A]'
                            }`}>
                                {bCurrent.tree.keys.length === 0 ? '[ empty ]' : bCurrent.tree.keys.map(k => (
                                    <span key={`rk-${k}`} className="px-2 py-0.5 rounded bg-[#ECFDF5] text-[#047857]">{k}</span>
                                ))}
                            </div>

                            {/* Children */}
                            {bCurrent.tree.children.length > 0 && (
                                <div className="flex flex-wrap justify-center gap-4">
                                    {bCurrent.tree.children.map((ch, cIdx) => (
                                        <div key={`bch-${cIdx}`} className="px-3 py-2 rounded-xl border-2 border-[#047857] bg-[#ECFDF5] font-mono text-xs font-extrabold flex gap-1.5">
                                            {ch.keys.map(k => (
                                                <span key={`ck-${k}`} className="px-2 py-0.5 rounded bg-white text-[#047857]">{k}</span>
                                            ))}
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>

                        <div className={`p-3 rounded-xl border text-xs font-bold ${
                            bCurrent.overflow
                                ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                                : 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                        }`}>
                            {bCurrent.bubble}
                        </div>

                        <ReferenceCodeCard
                            title="B-Tree Median Promotion & Split"
                            badge={`Order M = ${orderM}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={bCurrent.tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => { setActiveSection(3); setBPlaying(false); }} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 3: DISK-BLOCK SHOWDOWN */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    3. Disk-Block Showdown (N = 10,000,000 Database Records)
                                </h3>
                                <p className="text-xs text-[#475569]">Why PostgreSQL, MySQL, and SSD file systems use wide B-Trees instead of Binary AVL Trees!</p>
                            </div>
                            <button type="button" onClick={() => setDiskStep(s => (s + 1) % 5)} className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                <Search size={13} /> Search Record ID ({diskStep}/4 B-Tree Reads)
                            </button>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 rounded-2xl bg-[#FFF1F2] border border-[#FECDD3] space-y-2">
                                <div className="text-xs font-extrabold text-[#BE123C] flex items-center gap-1.5">
                                    <HardDrive size={14} /> AVL Binary Tree (1 key per node)
                                </div>
                                <div className="text-lg font-mono font-extrabold text-[#0F172A]">~24 Disk Reads (24 ms)</div>
                                <p className="text-xs text-[#BE123C]">
                                    Height ≈ log₂(10,000,000) ≈ 24 levels — every pointer jump triggers a slow SSD page fetch!
                                </p>
                            </div>

                            <div className="p-4 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] space-y-2">
                                <div className="text-xs font-extrabold text-[#047857] flex items-center gap-1.5">
                                    <Database size={14} /> B-Tree (Order M = 100 keys per 4KB page)
                                </div>
                                <div className="text-lg font-mono font-extrabold text-[#0F172A]">~4 Disk Reads (4 ms — 6× Faster!)</div>
                                <p className="text-xs text-[#047857]">
                                    1 disk read loads 100 sorted keys into fast RAM at once; height ≈ log₁₀₀(10,000,000) = 4!
                                </p>
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Intra-Node Binary/Linear Page Scan"
                            badge={`Page Read ${diskStep} / 4`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="btree-search"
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
                    Check Your Understanding (Module 7.14 AVL &amp; B-Trees Mini-Quiz)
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
