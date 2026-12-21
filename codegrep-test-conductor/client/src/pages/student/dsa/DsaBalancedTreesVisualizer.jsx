import React, { useEffect, useMemo, useState } from 'react';
import {
    Check,
    Copy,
    Database,
    GitFork,
    Palette,
    Pause,
    Play,
    Plus,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const AVL_PRESETS = [
    { id: 'll', label: 'LL (30,20,10)', seq: [30, 20, 10] },
    { id: 'rr', label: 'RR (10,20,30)', seq: [10, 20, 30] },
    { id: 'lr', label: 'LR (30,10,20)', seq: [30, 10, 20] },
    { id: 'rl', label: 'RL (10,30,20)', seq: [10, 30, 20] },
];

const RBT_TRACE = [
    {
        nodes: [{ id: 10, color: 'B', x: 175, y: 30, p: null }],
        violation: false,
        bh: 2,
        line: 2,
        msg: 'Insert 10 -> Root is painted BLACK (Rule 1: Root is Black). Black-Height = 2.',
    },
    {
        nodes: [
            { id: 10, color: 'B', x: 175, y: 30, p: null },
            { id: 20, color: 'R', x: 245, y: 78, p: 10 },
        ],
        violation: false,
        bh: 2,
        line: 3,
        msg: 'Insert 20 as RED -> No Red-Red touch. Valid! Black-Height = 2.',
    },
    {
        nodes: [
            { id: 10, color: 'B', x: 175, y: 30, p: null },
            { id: 20, color: 'R', x: 245, y: 78, p: 10 },
            { id: 30, color: 'R', x: 295, y: 126, p: 20 },
        ],
        violation: true,
        bh: 2,
        line: 4,
        msg: 'RED-RED VIOLATION! 20 (Red) -> 30 (Red)! Uncle is NULL (Black) -> Rotate Left + Recolor!',
    },
    {
        nodes: [
            { id: 20, color: 'B', x: 175, y: 30, p: null },
            { id: 10, color: 'R', x: 105, y: 78, p: 20 },
            { id: 30, color: 'R', x: 245, y: 78, p: 20 },
        ],
        violation: false,
        bh: 2,
        line: 5,
        msg: 'Fixed! Left Rotate at 10, 20 becomes BLACK root, 10 & 30 are RED.',
    },
    {
        nodes: [
            { id: 20, color: 'B', x: 175, y: 30, p: null },
            { id: 10, color: 'R', x: 105, y: 78, p: 20 },
            { id: 30, color: 'R', x: 245, y: 78, p: 20 },
            { id: 15, color: 'R', x: 140, y: 126, p: 10 },
        ],
        violation: true,
        bh: 2,
        line: 4,
        msg: 'Insert 15 (Red) under 10 (Red) -> RED-RED! Uncle 30 is RED -> Just RECOLOR!',
    },
    {
        nodes: [
            { id: 20, color: 'B', x: 175, y: 30, p: null },
            { id: 10, color: 'B', x: 105, y: 78, p: 20 },
            { id: 30, color: 'B', x: 245, y: 78, p: 20 },
            { id: 15, color: 'R', x: 140, y: 126, p: 10 },
        ],
        violation: false,
        bh: 3,
        line: 6,
        msg: 'Recolored 10 & 30 to BLACK! Zero rotations needed. Black-Height = 3.',
    },
    {
        nodes: [
            { id: 20, color: 'B', x: 175, y: 30, p: null },
            { id: 10, color: 'B', x: 105, y: 78, p: 20 },
            { id: 30, color: 'B', x: 245, y: 78, p: 20 },
            { id: 15, color: 'R', x: 140, y: 126, p: 10 },
            { id: 25, color: 'R', x: 210, y: 126, p: 30 },
        ],
        violation: false,
        bh: 3,
        line: 3,
        msg: 'Insert 25 (Red) under 30 (Black) -> All 3 Red-Black rules satisfied!',
    },
];

const B_KEYS = [10, 20, 30, 40, 50, 60];

const QUICK_REF_ROWS = [
    { topic: 'AVL', rule: '|height(L) - height(R)| <= 1 (Strict, Rotations: LL/RR/LR/RL)' },
    { topic: 'Red-Black', rule: 'Root Black, No Red-Red Parent-Child, Equal Black Height (Fewer Rotations!)' },
    { topic: 'B-Tree vs B+', rule: 'B-Tree: Data Everywhere | B+ Tree: Data ONLY in Linked Leaves (DB Range Scans!)' },
    { topic: 'Complexity', rule: 'Search / Insert / Delete: O(log n)' },
];

function cloneTree(node) {
    if (!node) return null;
    return { val: node.val, h: node.h, left: cloneTree(node.left), right: cloneTree(node.right) };
}

function height(n) {
    return n ? n.h : 0;
}

function updateH(n) {
    if (n) n.h = 1 + Math.max(height(n.left), height(n.right));
}

function bf(n) {
    return n ? height(n.left) - height(n.right) : 0;
}

function rotRight(y) {
    const x = y.left;
    const t2 = x.right;
    x.right = y;
    y.left = t2;
    updateH(y);
    updateH(x);
    return x;
}

function rotLeft(x) {
    const y = x.right;
    const t2 = y.left;
    y.left = x;
    x.right = t2;
    updateH(x);
    updateH(y);
    return y;
}

function buildAvlTrace(seq) {
    let root = null;
    const steps = [{ tree: null, rotLabel: null, line: 1, msg: 'Empty AVL tree. Watch Balance Factor (BF)!' }];

    function insertRaw(node, val) {
        if (!node) return { val, h: 1, left: null, right: null };
        if (val < node.val) node.left = insertRaw(node.left, val);
        else if (val > node.val) node.right = insertRaw(node.right, val);
        updateH(node);
        return node;
    }

    function rebalance(node, val) {
        if (!node) return { node: null, rot: null };
        if (val < node.val) {
            const res = rebalance(node.left, val);
            node.left = res.node;
            updateH(node);
            if (res.rot) return { node, rot: res.rot };
        } else if (val > node.val) {
            const res = rebalance(node.right, val);
            node.right = res.node;
            updateH(node);
            if (res.rot) return { node, rot: res.rot };
        }
        const b = bf(node);
        if (b > 1 && val < node.left.val) return { node: rotRight(node), rot: 'LL -> RIGHT ROTATE!' };
        if (b < -1 && val > node.right.val) return { node: rotLeft(node), rot: 'RR -> LEFT ROTATE!' };
        if (b > 1 && val > node.left.val) {
            node.left = rotLeft(node.left);
            return { node: rotRight(node), rot: 'LR -> LEFT + RIGHT ROTATE!' };
        }
        if (b < -1 && val < node.right.val) {
            node.right = rotRight(node.right);
            return { node: rotLeft(node), rot: 'RL -> RIGHT + LEFT ROTATE!' };
        }
        return { node, rot: null };
    }

    seq.forEach((val) => {
        root = insertRaw(root, val);
        const snapRaw = cloneTree(root);
        const unbalanced = Math.abs(bf(snapRaw)) > 1 || (snapRaw.left && Math.abs(bf(snapRaw.left)) > 1) || (snapRaw.right && Math.abs(bf(snapRaw.right)) > 1);
        steps.push({
            tree: snapRaw,
            rotLabel: unbalanced ? 'UNBALANCED! |BF| = 2' : null,
            line: unbalanced ? 3 : 2,
            msg: unbalanced ? `Inserted ${val}: UNBALANCED! (|BF| = 2)` : `Inserted ${val}: All Balance Factors in [-1, 0, +1].`,
        });

        if (unbalanced) {
            const res = rebalance(root, val);
            root = res.node;
            steps.push({
                tree: cloneTree(root),
                rotLabel: res.rot,
                line: 5,
                msg: `${res.rot} Tree is balanced again!`,
            });
        }
    });

    return steps;
}

function layoutTree(root) {
    const nodes = [];
    const edges = [];
    function walk(node, x, y, dx) {
        if (!node) return;
        nodes.push({ val: node.val, bf: bf(node), x, y });
        if (node.left) {
            edges.push({ x1: x, y1: y, x2: x - dx, y2: y + 42 });
            walk(node.left, x - dx, y + 42, Math.max(26, dx * 0.56));
        }
        if (node.right) {
            edges.push({ x1: x, y1: y, x2: x + dx, y2: y + 42 });
            walk(node.right, x + dx, y + 42, Math.max(26, dx * 0.56));
        }
    }
    walk(root, 175, 28, 72);
    return { nodes, edges };
}

function getBTreeState(count, isBPlus) {
    // Order m=3 (max 2 keys per node) for progressive insertion of [10,20,30,40,50,60]
    const keys = B_KEYS.slice(0, count);
    if (count === 0) return { root: [], leaves: [], splitMsg: 'Empty B-Tree (Order 3: max 2 keys per shelf).' };
    if (count <= 2) return { root: keys, leaves: [], splitMsg: `Inserted ${keys[count - 1]} into root shelf [${keys.join(', ')}].` };
    if (count === 3) {
        return isBPlus
            ? { root: [20], leaves: [[10], [20, 30]], splitMsg: 'OVERFLOW! Split & push 20 UP, keep [20, 30] in linked leaves!' }
            : { root: [20], leaves: [[10], [30]], splitMsg: 'OVERFLOW! Split & push middle key 20 UP to root!' };
    }
    if (count === 4) {
        return isBPlus
            ? { root: [20, 30], leaves: [[10], [20], [30, 40]], splitMsg: 'Inserted 40 -> Leaf [20,30,40] split, pushed 30 UP!' }
            : { root: [20], leaves: [[10], [30, 40]], splitMsg: 'Inserted 40 into right shelf [30, 40].' };
    }
    if (count === 5) {
        return isBPlus
            ? { root: [20, 30, 40], leaves: [[10], [20], [30], [40, 50]], splitMsg: 'Inserted 50 -> Split & kept all keys in bottom linked leaves!' }
            : { root: [20, 40], leaves: [[10], [30], [50]], splitMsg: 'OVERFLOW at [30,40,50]! Pushed 40 UP to root [20, 40]!' };
    }
    return isBPlus
        ? { root: [20, 30, 40, 50], leaves: [[10], [20], [30], [40], [50, 60]], splitMsg: '6 keys packed in B+ linked leaves! Ready for O(log n) + Range Scan!' }
        : { root: [20, 40], leaves: [[10], [30], [50, 60]], splitMsg: 'Inserted 60 into [50, 60]. Height stays just 2!' };
}

export default function DsaBalancedTreesVisualizer() {
    const [activeTab, setActiveTab] = useState('avl');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 15.1 ready: Rotate unbalanced AVL trees, color Red-Black trees, and split B/B+ shelves!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: AVL
    const [avlSeq, setAvlSeq] = useState(AVL_PRESETS[0].seq);
    const [avlInput, setAvlInput] = useState('');
    const [avlStep, setAvlStep] = useState(0);
    const [isPlayingAvl, setIsPlayingAvl] = useState(false);

    const avlTrace = useMemo(() => buildAvlTrace(avlSeq), [avlSeq]);
    const curAvl = avlTrace[Math.min(avlStep, avlTrace.length - 1)];
    const avlSvg = useMemo(() => layoutTree(curAvl.tree), [curAvl]);

    useEffect(() => {
        if (!isPlayingAvl) return undefined;
        const t = setTimeout(() => {
            if (avlStep < avlTrace.length - 1) {
                const next = avlStep + 1;
                setAvlStep(next);
                appendTrace(avlTrace[next].msg);
            } else {
                setIsPlayingAvl(false);
            }
        }, 900);
        return () => clearTimeout(t);
    }, [isPlayingAvl, avlStep, avlTrace]);

    const handleAvlInsert = () => {
        const n = parseInt(avlInput, 10);
        if (Number.isNaN(n) || avlSeq.includes(n) || avlSeq.length >= 7) return;
        setAvlSeq((prev) => [...prev, n]);
        setAvlInput('');
        setAvlStep(avlTrace.length);
    };

    // Tab 2: Red-Black
    const [rbtStep, setRbtStep] = useState(0);
    const [isPlayingRbt, setIsPlayingRbt] = useState(false);
    const curRbt = RBT_TRACE[Math.min(rbtStep, RBT_TRACE.length - 1)];

    useEffect(() => {
        if (!isPlayingRbt) return undefined;
        const t = setTimeout(() => {
            if (rbtStep < RBT_TRACE.length - 1) {
                const next = rbtStep + 1;
                setRbtStep(next);
                appendTrace(RBT_TRACE[next].msg);
            } else {
                setIsPlayingRbt(false);
            }
        }, 950);
        return () => clearTimeout(t);
    }, [isPlayingRbt, rbtStep]);

    // Tab 3: B-Tree & B+ Tree
    const [isBPlus, setIsBPlus] = useState(true);
    const [bCount, setBCount] = useState(4);
    const [scanActive, setScanActive] = useState(false);
    const bState = useMemo(() => getBTreeState(bCount, isBPlus), [bCount, isBPlus]);

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'avl') {
            return [
                'int bf = height(node->left) - height(node->right);',
                '// Insert node normally, then check |bf| > 1:',
                'if (bf > 1 && key < node->left->key) return rotRight(node); // LL',
                'if (bf < -1 && key > node->right->key) return rotLeft(node); // RR',
                'if (bf > 1) { node->left = rotLeft(node->left); return rotRight(node); } // LR',
            ];
        }
        if (activeTab === 'rbt') {
            return [
                '// Red-Black Rules: 1. Root=Black 2. No Red-Red 3. Equal Black-Height',
                'root->color = BLACK;',
                'Node* x = bstInsert(root, val, RED);',
                'while (x != root && x->parent->color == RED) {',
                '    if (uncle->color == RED) recolor(parent, uncle, grand);',
                '    else rotateAndRecolor(x); // Uncle is BLACK',
                '}',
            ];
        }
        return [
            '// Order m=3 B-Tree / B+ Tree (max 2 keys per node)',
            'if (node->keys.size() == 3) { // OVERFLOW!',
            '    int mid = node->keys[1];',
            '    splitNode(node, mid); // Push mid UP to parent!',
            '}',
            isBPlus ? '// B+ Tree: Leaves linked (leaf->next) for fast Range Scan!' : '// B-Tree: Keys stored at every level.',
        ];
    })();

    const activeLine =
        activeTab === 'avl' ? curAvl.line : activeTab === 'rbt' ? curRbt.line : bCount >= 3 ? 4 : 1;
    const isErrorLine =
        (activeTab === 'avl' && curAvl.rotLabel?.includes('UNBALANCED')) ||
        (activeTab === 'rbt' && curRbt.violation);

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
                        MODULE 15.1
                    </span>
                    {[
                        { id: 'avl', label: '1. AVL Tree (Auto-Rotate)', icon: <GitFork className="w-3.5 h-3.5" /> },
                        { id: 'rbt', label: '2. Red-Black (Color Rules)', icon: <Palette className="w-3.5 h-3.5" /> },
                        { id: 'btree', label: '3. B-Tree & B+ Tree (Disk)', icon: <Database className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingAvl(false);
                                setIsPlayingRbt(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ balanced_trees.cpp</span>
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
                    {activeTab === 'avl' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1">
                                    {AVL_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setAvlSeq(p.seq);
                                                setAvlStep(0);
                                                setIsPlayingAvl(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[10.5px] font-mono font-semibold border ${
                                                JSON.stringify(avlSeq) === JSON.stringify(p.seq)
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                    <input
                                        type="number"
                                        placeholder="Val"
                                        value={avlInput}
                                        onChange={(e) => setAvlInput(e.target.value)}
                                        className="w-12 px-1.5 py-1 rounded-lg text-[11px] font-mono border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleAvlInsert}
                                        className="inline-flex items-center gap-0.5 px-2 py-1 rounded-lg text-[11px] font-semibold border border-teal-500/40 bg-teal-50 text-[#134E4A] dark:bg-[#0D181B] dark:text-[#2DD4BF]"
                                    >
                                        <Plus className="w-3 h-3" /> Add
                                    </button>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setAvlStep((s) => (s >= avlTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({avlStep + 1}/{avlTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingAvl((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingAvl ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingAvl(false);
                                            setAvlStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <svg viewBox="0 0 350 156" className="w-full max-w-[350px] mx-auto select-none">
                                {avlSvg.edges.map((e, i) => (
                                    <line key={i} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="#94A3B8" strokeWidth="2" />
                                ))}
                                {avlSvg.nodes.map((n) => {
                                    const unbal = Math.abs(n.bf) > 1;
                                    return (
                                        <g key={n.val}>
                                            <circle cx={n.x} cy={n.y} r="14" fill={unbal ? '#E11D48' : '#047857'} stroke={unbal ? '#FDA4AF' : '#2DD4BF'} strokeWidth="2.5" />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
                                                {n.val}
                                            </text>
                                            <text x={n.x + 17} y={n.y - 6} fontSize="8.5" fontFamily="monospace" fontWeight="bold" fill={unbal ? '#FB7185' : '#2DD4BF'}>
                                                BF:{n.bf > 0 ? `+${n.bf}` : n.bf}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>

                            <div
                                className={`mt-2 rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curAvl.rotLabel?.includes('UNBALANCED')
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {curAvl.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'rbt' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <span className="px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]">
                                    Black-Height: {curRbt.bh} (All Paths Equal!)
                                </span>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setRbtStep((s) => (s >= RBT_TRACE.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({rbtStep + 1}/{RBT_TRACE.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingRbt((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingRbt ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingRbt(false);
                                            setRbtStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <svg viewBox="0 0 350 156" className="w-full max-w-[350px] mx-auto select-none">
                                {curRbt.nodes.map((nd) => {
                                    if (nd.p === null) return null;
                                    const par = curRbt.nodes.find((x) => x.id === nd.p);
                                    if (!par) return null;
                                    return <line key={`e-${nd.id}`} x1={par.x} y1={par.y} x2={nd.x} y2={nd.y} stroke="#94A3B8" strokeWidth="2" />;
                                })}
                                {curRbt.nodes.map((nd) => (
                                    <g key={nd.id}>
                                        <circle
                                            cx={nd.x}
                                            cy={nd.y}
                                            r="15"
                                            fill={nd.color === 'R' ? '#E11D48' : '#0D181B'}
                                            stroke={nd.color === 'R' ? '#FDA4AF' : '#94A3B8'}
                                            strokeWidth="2.5"
                                        />
                                        <text x={nd.x} y={nd.y + 4} textAnchor="middle" fill="#FFFFFF" fontSize="11" fontFamily="monospace" fontWeight="bold">
                                            {nd.id}
                                        </text>
                                    </g>
                                ))}
                            </svg>

                            <div
                                className={`mt-2 rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curRbt.violation
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {curRbt.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'btree' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsBPlus((b) => !b);
                                            setScanActive(false);
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        {isBPlus ? 'Mode: B+ Tree (Linked Leaves)' : 'Mode: Classic B-Tree'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setBCount((c) => (c >= 6 ? 1 : c + 1));
                                            setScanActive(false);
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-[#134E4A] text-[#134E4A] dark:border-[#2DD4BF] dark:text-[#2DD4BF]"
                                    >
                                        + Insert Key ({bCount}/6)
                                    </button>
                                    {isBPlus && bCount >= 4 && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setScanActive(true);
                                                appendTrace('Range Scan [10..40]: Jump to 10, then walk leaf pointers → 20 → 30 → 40!');
                                            }}
                                            className="px-2 py-1 rounded-lg text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-300 dark:bg-amber-500/20 dark:text-amber-300"
                                        >
                                            Range Scan [10..40]
                                        </button>
                                    )}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setBCount(1);
                                        setScanActive(false);
                                    }}
                                    className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            {/* Wide Shelf Nodes */}
                            <div className="space-y-4 my-3 font-mono text-xs">
                                {bState.root.length > 0 && (
                                    <div className="flex justify-center">
                                        <div className="px-3 py-1.5 rounded-lg border-2 border-[#2DD4BF] bg-[#0D181B] text-white font-bold">
                                            Root: [ {bState.root.join(' | ')} ]
                                        </div>
                                    </div>
                                )}
                                {bState.leaves.length > 0 && (
                                    <div className="flex flex-wrap items-center justify-center gap-1.5">
                                        {bState.leaves.map((leaf, i) => {
                                            const inScan = scanActive && leaf.some((k) => k >= 10 && k <= 40);
                                            return (
                                                <div key={i} className="flex items-center gap-1.5">
                                                    <div
                                                        className={`px-2.5 py-1.5 rounded-lg border-2 font-bold ${
                                                            inScan
                                                                ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                                : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                                        }`}
                                                    >
                                                        [ {leaf.join(' | ')} ]
                                                    </div>
                                                    {isBPlus && i < bState.leaves.length - 1 && (
                                                        <span className="text-[#2DD4BF] font-bold">→</span>
                                                    )}
                                                </div>
                                            );
                                        })}
                                    </div>
                                )}
                            </div>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {scanActive ? 'Range Scan [10..40]: Walked linked leaves directly in O(log n + k)!' : bState.splitMsg}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Tree Type</th>
                                    <th className="px-3 py-1.5 font-semibold">Rule &amp; Best Use</th>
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
