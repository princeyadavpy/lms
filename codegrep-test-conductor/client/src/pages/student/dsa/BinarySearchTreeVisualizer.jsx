import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    AlertTriangle,
    ArrowDown,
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
    ShieldAlert,
    SkipBack,
    SkipForward,
    Sparkles,
    Terminal,
    Trash2,
    XCircle
} from 'lucide-react';

const SEC1_INITIAL = [50, 30, 70, 20, 40, 60, 80, 35, 65];
const SEC2_INITIAL = [50, 30, 70, 20, 60, 80]; // 20 = Leaf, 30 = 1-Child, 50 = 2-Children

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const BST_SNIPPETS = {
    cpp: [
        { tag: 'search', text: 'if (target == root->val) return root; return (target < root->val) ? search(root->left, target) : search(root->right, target);' },
        { tag: 'insert', text: 'if (!root) return new Node(val); // Base case leaf insertion' },
        { tag: 'successor', text: 'Node* succ = root->right; while (succ->left) succ = succ->left; // Inorder Successor' },
        { tag: 'inorder', text: 'inorder(root->left); res.push_back(root->val); inorder(root->right); // Sorted!' },
        { tag: 'validate', text: 'return isValid(root->left, minVal, root->val) && isValid(root->right, root->val, maxVal);' }
    ],
    python: [
        { tag: 'search', text: 'if not r or target == r.val: return r; return search(r.left, target) if target < r.val else search(r.right, target)' },
        { tag: 'insert', text: 'if not r: return Node(val)  # Base case leaf insertion' },
        { tag: 'successor', text: 'succ = r.right\nwhile succ.left: succ = succ.left  # Inorder Successor' },
        { tag: 'inorder', text: 'inorder(r.left); res.append(r.val); inorder(r.right)  # Sorted!' },
        { tag: 'validate', text: 'return is_valid(r.left, lo, r.val) and is_valid(r.right, r.val, hi)' }
    ],
    js: [
        { tag: 'search', text: 'if (!r || target === r.val) return r; return target < r.val ? search(r.left, target) : search(r.right, target);' },
        { tag: 'insert', text: 'if (!r) return new Node(val); // Base case leaf insertion' },
        { tag: 'successor', text: 'let succ = r.right; while (succ.left) succ = succ.left; // Inorder Successor' },
        { tag: 'inorder', text: 'inorder(r.left); res.push(r.val); inorder(r.right); // Sorted!' },
        { tag: 'validate', text: 'return isValid(r.left, minVal, r.val) && isValid(r.right, r.val, maxVal);' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'if (target == root->val) return root; return (target < root->val) ? search(root->left, target) : search(root->right, target);',
        meaning: 'O(H) BST Search eliminating half the remaining tree at every step.'
    },
    {
        code: 'if (!root) return new Node(val);',
        meaning: 'Base case leaf insertion once search hits nullptr.'
    },
    {
        code: 'Node* succ = root->right; while (succ->left) succ = succ->left;',
        meaning: 'Find Inorder Successor (smallest node in right subtree) for Case 3 Delete.'
    },
    {
        code: 'inorder(root->left); res.push_back(root->val); inorder(root->right);',
        meaning: 'Sorted array extraction — Inorder of any BST is always ascending.'
    },
    {
        code: 'return isValid(root->left, minVal, root->val) && isValid(root->right, root->val, maxVal);',
        meaning: 'Global (min, max) BST validation catching hidden ancestor violations.'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'Which traversal of a Binary Search Tree ALWAYS outputs its elements in sorted ascending order?',
        options: [
            'Preorder (Root -> Left -> Right)',
            'Inorder (Left -> Root -> Right)',
            'Level-Order BFS'
        ],
        correctIdx: 1,
        explanation: 'Because every Left node < Root < Right node, visiting Left -> Root -> Right naturally prints sorted order!'
    },
    {
        question: 'When deleting a BST node that has TWO children (Case 3), what replaces it?',
        options: [
            'Its Inorder Successor (go 1 step Right, then all the way Left)',
            'Always the root of the entire tree',
            'Its Left child directly, discarding the Right subtree'
        ],
        correctIdx: 0,
        explanation: 'The Inorder Successor is the smallest value larger than the deleted node, keeping Left < NewRoot < Right intact.'
    },
    {
        question: 'Why is checking only (node.left.val < node.val < node.right.val) NOT enough to validate a BST?',
        options: [
            'A node deep in the left subtree could still be larger than an ancestor root (violating global (min, max) bounds)',
            'It works for all trees except empty trees',
            'Because BSTs allow duplicate keys on both sides'
        ],
        correctIdx: 0,
        explanation: 'Every node must satisfy the global (min, max) ceiling/floor passed down from all its ancestors!'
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
    const lines = BST_SNIPPETS[codeLang] || BST_SNIPPETS.cpp;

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

// BST Helper Functions (Immutable)
function insertBst(root, val) {
    if (!root) return { val, left: null, right: null };
    if (val < root.val) return { ...root, left: insertBst(root.left, val) };
    if (val > root.val) return { ...root, right: insertBst(root.right, val) };
    return root;
}

function buildBstFromArray(arr) {
    let root = null;
    arr.forEach(v => {
        root = insertBst(root, v);
    });
    return root;
}

function deleteBst(root, val) {
    if (!root) return null;
    if (val < root.val) return { ...root, left: deleteBst(root.left, val) };
    if (val > root.val) return { ...root, right: deleteBst(root.right, val) };
    if (!root.left) return root.right;
    if (!root.right) return root.left;
    let succ = root.right;
    while (succ.left) succ = succ.left;
    return { ...root, val: succ.val, right: deleteBst(root.right, succ.val) };
}

function layoutBst(root) {
    const nodes = [];
    const edges = [];
    const place = (node, depth, xMin, xMax) => {
        if (!node) return null;
        const x = (xMin + xMax) / 2;
        const y = 30 + depth * 56;
        nodes.push({ val: node.val, x, y });
        const mid = (xMin + xMax) / 2;
        if (node.left) {
            const lc = place(node.left, depth + 1, xMin, mid);
            edges.push({ from: node.val, to: node.left.val, x1: x, y1: y, x2: lc.x, y2: lc.y });
        }
        if (node.right) {
            const rc = place(node.right, depth + 1, mid, xMax);
            edges.push({ from: node.val, to: node.right.val, x1: x, y1: y, x2: rc.x, y2: rc.y });
        }
        return { x, y };
    };
    place(root, 0, 15, 445);
    return { nodes, edges };
}

function collectSubtreeVals(node, set) {
    if (!node) return;
    set.add(node.val);
    collectSubtreeVals(node.left, set);
    collectSubtreeVals(node.right, set);
}

function buildSearchTrace(root, target) {
    const steps = [];
    const eliminated = new Set();
    let cur = root;

    while (cur) {
        if (target === cur.val) {
            steps.push({
                current: cur.val,
                found: cur.val,
                eliminated: new Set(eliminated),
                skipped: eliminated.size,
                tag: 'search',
                bubble: `Found ${target}! Matched at node ${cur.val} (skipped ${eliminated.size} nodes!).`
            });
            return steps;
        }
        if (target < cur.val) {
            collectSubtreeVals(cur.right, eliminated);
            steps.push({
                current: cur.val,
                found: null,
                eliminated: new Set(eliminated),
                skipped: eliminated.size,
                tag: 'search',
                bubble: `${target} < ${cur.val} -> Go LEFT! Right subtree (${cur.right ? 'eliminated' : 'empty'}) discarded!`
            });
            cur = cur.left;
        } else {
            collectSubtreeVals(cur.left, eliminated);
            steps.push({
                current: cur.val,
                found: null,
                eliminated: new Set(eliminated),
                skipped: eliminated.size,
                tag: 'search',
                bubble: `${target} > ${cur.val} -> Go RIGHT! Left subtree (${cur.left ? 'eliminated' : 'empty'}) discarded!`
            });
            cur = cur.right;
        }
    }

    steps.push({
        current: null,
        found: null,
        eliminated: new Set(eliminated),
        skipped: eliminated.size,
        tag: 'search',
        bubble: `Hit nullptr! ${target} is NOT in the BST (eliminated ${eliminated.size} nodes along the way).`
    });
    return steps;
}

function buildInsertTrace(root, val) {
    const steps = [];
    let cur = root;
    while (cur) {
        if (val === cur.val) {
            steps.push({ tree: root, active: cur.val, inserted: null, succ: null, tag: 'insert', bubble: `${val} already exists in BST!` });
            return steps;
        }
        steps.push({
            tree: root,
            active: cur.val,
            inserted: null,
            succ: null,
            tag: 'insert',
            bubble: `Comparing ${val} vs ${cur.val}: go ${val < cur.val ? 'LEFT' : 'RIGHT'}.`
        });
        cur = val < cur.val ? cur.left : cur.right;
    }
    const nextTree = insertBst(root, val);
    steps.push({
        tree: nextTree,
        active: null,
        inserted: val,
        succ: null,
        tag: 'insert',
        bubble: `Hit nullptr! Snapped new leaf ${val} into place.`
    });
    return steps;
}

function buildDeleteTrace(root, val) {
    const steps = [];
    let cur = root;
    while (cur && cur.val !== val) {
        steps.push({
            tree: root,
            active: cur.val,
            inserted: null,
            succ: null,
            tag: 'search',
            bubble: `Searching for ${val} to delete: at ${cur.val}, go ${val < cur.val ? 'LEFT' : 'RIGHT'}.`
        });
        cur = val < cur.val ? cur.left : cur.right;
    }
    if (!cur) {
        steps.push({ tree: root, active: null, inserted: null, succ: null, tag: 'search', bubble: `${val} not found in BST.` });
        return steps;
    }

    if (!cur.left && !cur.right) {
        steps.push({
            tree: root,
            active: cur.val,
            inserted: null,
            succ: null,
            tag: 'insert',
            bubble: `Case 1 (Leaf Node): ${val} has 0 children — snip it directly!`
        });
    } else if (!cur.left || !cur.right) {
        const onlyChild = cur.left ? cur.left.val : cur.right.val;
        steps.push({
            tree: root,
            active: cur.val,
            inserted: null,
            succ: onlyChild,
            tag: 'insert',
            bubble: `Case 2 (1 Child): ${val} has 1 child (${onlyChild}) — parent bypasses ${val} and adopts ${onlyChild}!`
        });
    } else {
        let succ = cur.right;
        steps.push({
            tree: root,
            active: cur.val,
            inserted: null,
            succ: succ.val,
            tag: 'successor',
            bubble: `Case 3 (2 Children): Step 1 RIGHT to ${succ.val}, then walk all the way LEFT for Inorder Successor!`
        });
        while (succ.left) {
            succ = succ.left;
            steps.push({
                tree: root,
                active: cur.val,
                inserted: null,
                succ: succ.val,
                tag: 'successor',
                bubble: `Walking left -> Inorder Successor is ${succ.val}! Copy ${succ.val} up to ${cur.val} and delete duplicate leaf.`
            });
        }
    }

    const nextTree = deleteBst(root, val);
    steps.push({
        tree: nextTree,
        active: null,
        inserted: null,
        succ: null,
        tag: 'successor',
        bubble: `Deleted ${val} cleanly! BST Invariant (Left < Root < Right) preserved.`
    });
    return steps;
}

export default function BinarySearchTreeVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1: Detective Search + Magic Inorder Flatten
    const sec1Tree = useMemo(() => buildBstFromArray(SEC1_INITIAL), []);
    const sec1Layout = useMemo(() => layoutBst(sec1Tree), [sec1Tree]);
    const [searchTarget, setSearchTarget] = useState(35);
    const searchSteps = useMemo(() => buildSearchTrace(sec1Tree, Number(searchTarget) || 0), [sec1Tree, searchTarget]);
    const [searchIdx, setSearchIdx] = useState(0);
    const [searchPlaying, setSearchPlaying] = useState(false);
    const [searchSpeed, setSearchSpeed] = useState(1);
    const [showFlattened, setShowFlattened] = useState(false);

    // Section 2: Insert & 3-Case Delete Lab
    const [sec2Tree, setSec2Tree] = useState(() => buildBstFromArray(SEC2_INITIAL));
    const [sec2Input, setSec2Input] = useState(45);
    const [sec2Trace, setSec2Trace] = useState(() => [
        {
            tree: buildBstFromArray(SEC2_INITIAL),
            active: null,
            inserted: null,
            succ: null,
            tag: 'insert',
            bubble: 'Try Insert(45) or click one of the 3 Delete Case demo buttons!'
        }
    ]);
    const [sec2Idx, setSec2Idx] = useState(0);
    const [sec2Playing, setSec2Playing] = useState(false);

    // Section 3: Balanced vs Skewed + Fake BST Validator
    const [validStep, setValidStep] = useState(0); // 0..4

    // Quiz
    const [quizAnswers, setQuizAnswers] = useState({});

    // Auto-play Section 1 Search
    useEffect(() => {
        if (!searchPlaying) return undefined;
        if (searchIdx >= searchSteps.length - 1) {
            const t = setTimeout(() => setSearchPlaying(false), 0);
            return () => clearTimeout(t);
        }
        const delay = searchSpeed === 4 ? 250 : searchSpeed === 2 ? 500 : 900;
        const timer = setTimeout(() => setSearchIdx(i => Math.min(i + 1, searchSteps.length - 1)), delay);
        return () => clearTimeout(timer);
    }, [searchPlaying, searchIdx, searchSteps.length, searchSpeed]);

    // Auto-play Section 2
    useEffect(() => {
        if (!sec2Playing) return undefined;
        if (sec2Idx >= sec2Trace.length - 1) {
            const t = setTimeout(() => setSec2Playing(false), 0);
            return () => clearTimeout(t);
        }
        const timer = setTimeout(() => setSec2Idx(i => Math.min(i + 1, sec2Trace.length - 1)), 900);
        return () => clearTimeout(timer);
    }, [sec2Playing, sec2Idx, sec2Trace.length]);

    const searchCurrent = searchSteps[Math.min(searchIdx, searchSteps.length - 1)] || searchSteps[0];
    const sec2Current = sec2Trace[Math.min(sec2Idx, sec2Trace.length - 1)] || sec2Trace[0];
    const sec2Layout = useMemo(() => layoutBst(sec2Current.tree), [sec2Current.tree]);

    const sortedInorder = useMemo(() => [...SEC1_INITIAL].sort((a, b) => a - b), []);

    const handleRunInsert = () => {
        const v = Number(sec2Input);
        if (Number.isNaN(v)) return;
        const trace = buildInsertTrace(sec2Tree, v);
        setSec2Trace(trace);
        setSec2Idx(0);
        setSec2Playing(true);
        setSec2Tree(trace[trace.length - 1].tree);
        onLog?.(`BST Insert(${v})`);
    };

    const handleRunDelete = (targetVal) => {
        const v = Number(targetVal);
        if (Number.isNaN(v)) return;
        const baseTree = targetVal === 20 || targetVal === 30 || targetVal === 50 ? buildBstFromArray(SEC2_INITIAL) : sec2Tree;
        const trace = buildDeleteTrace(baseTree, v);
        setSec2Trace(trace);
        setSec2Idx(0);
        setSec2Playing(true);
        setSec2Tree(trace[trace.length - 1].tree);
        onLog?.(`BST Delete(${v})`);
    };

    const validatorFrames = [
        { node: null, msg: 'Click "Run (min, max) Validator" to check the global range bounds on each node!' },
        { node: 50, msg: 'Check Root 50 in (-inf, +inf): 50 is valid!' },
        { node: 30, msg: 'Go Left to 30 with ceiling max = 50 -> (-inf, 50): 30 < 50 is valid!' },
        { node: 55, msg: 'TRAP CAUGHT! Right child 55 of 30 must be in (30, 50) — 55 exceeds ancestor 50\'s max bound!' }
    ];
    const validCurrent = validatorFrames[validStep];

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'Search Detective & Inorder Magic',
            subtitle: 'Eliminate Half + Auto-Sorted Array',
            icon: Search
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'Insert & 3-Case Delete Lab',
            subtitle: 'Leaf, 1-Child & Inorder Successor',
            icon: Trash2
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'Balanced vs. Skewed & Validator',
            subtitle: 'O(log N) vs O(N) & (min, max) Trap',
            icon: ShieldAlert
        }
    ];

    return (
        <div className="bg-[#F8FAFC] rounded-3xl p-4 sm:p-6 border border-[#E2E8F0] space-y-6 text-[#0F172A]">
            {/* Light Header */}
            <div className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#99F6E4] text-[#0F766E] text-xs font-bold">
                        <Sparkles size={13} />
                        Module 7.6 • Binary Search Trees (BST)
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                        Left Is Always Smaller, Right Is Always Bigger!
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed">
                        Every node obeys the{' '}
                        <JargonTip
                            term="BST Invariant Left < Root < Right"
                            meaning="Every value in the left subtree is strictly smaller than the root, and every value in the right subtree is strictly larger."
                        />
                        , enabling{' '}
                        <JargonTip
                            term="Search Pruning O(H)"
                            meaning="Each comparison throws away half the remaining tree, taking O(H) steps where H is tree height."
                        />{' '}
                        and{' '}
                        <JargonTip
                            term="Inorder Successor"
                            meaning="The smallest value in the right subtree (1 step right, then all the way left), used to replace a 2-child node on Delete."
                        />.
                    </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs space-y-1">
                    <div className="text-[#475569] font-bold">BST Complexity</div>
                    <div className="font-mono text-[#047857] font-bold">Balanced: O(log N)</div>
                    <div className="font-mono text-[#BE123C] font-bold">Skewed: O(N)</div>
                    <div className="font-mono text-[#134E4A] font-bold">Inorder: Sorted Array</div>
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
                            onClick={() => { setActiveSection(sec.id); setSearchPlaying(false); setSec2Playing(false); }}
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

            {/* SECTION 1: DETECTIVE SEARCH & INORDER MAGIC */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    1. Number-Hunt Search &amp; Magic Inorder Flatten
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Search for a target and watch entire branches get eliminated in soft rose!
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                {[35, 80, 42].map(chip => (
                                    <button
                                        key={chip}
                                        type="button"
                                        onClick={() => { setSearchPlaying(false); setSearchTarget(chip); setSearchIdx(0); }}
                                        className={`px-2.5 py-1 rounded-xl text-xs font-bold border ${
                                            Number(searchTarget) === chip
                                                ? 'bg-[#134E4A] text-white border-[#134E4A]'
                                                : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                                        }`}
                                    >
                                        {chip === 42 ? '42 (Not Found)' : `Find ${chip}`}
                                    </button>
                                ))}
                                <button
                                    type="button"
                                    onClick={() => setShowFlattened(f => !f)}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#ECFDF5] border border-[#047857] text-[#047857] text-xs font-bold"
                                >
                                    <ArrowDown size={13} /> Magic Inorder Flatten
                                </button>
                            </div>
                        </div>

                        {/* Playback Controls */}
                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <div className="flex items-center gap-1.5">
                                <input
                                    type="number"
                                    value={searchTarget}
                                    onChange={(e) => { setSearchPlaying(false); setSearchTarget(e.target.value); setSearchIdx(0); }}
                                    className="w-18 px-2.5 py-1.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-bold"
                                />
                                <button
                                    type="button"
                                    onClick={() => { setSearchPlaying(false); setSearchIdx(i => Math.max(0, i - 1)); }}
                                    disabled={searchIdx === 0}
                                    className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs"
                                >
                                    <SkipBack size={13} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setSearchPlaying(p => !p)}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                                >
                                    {searchPlaying ? <Pause size={13} /> : <Play size={13} />}
                                    {searchPlaying ? 'Pause' : 'Auto-Play'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setSearchPlaying(false); setSearchIdx(i => Math.min(searchSteps.length - 1, i + 1)); }}
                                    disabled={searchIdx >= searchSteps.length - 1}
                                    className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs"
                                >
                                    <SkipForward size={13} />
                                </button>
                                <div className="flex items-center bg-white rounded-xl p-0.5 border border-[#E2E8F0]">
                                    {[1, 2, 4].map(spd => (
                                        <button
                                            key={spd}
                                            type="button"
                                            onClick={() => setSearchSpeed(spd)}
                                            className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                                                searchSpeed === spd ? 'bg-[#134E4A] text-white' : 'text-[#475569]'
                                            }`}
                                        >
                                            {spd}x
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => { setSearchPlaying(false); setSearchIdx(0); }}
                                    className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs"
                                >
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                            <span className="px-3 py-1 rounded-lg bg-[#FFF1F2] border border-[#FECDD3] text-[#BE123C] text-xs font-extrabold">
                                Nodes Skipped: {searchCurrent.skipped}
                            </span>
                        </div>

                        {/* BST Canvas */}
                        <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0]">
                            <svg viewBox="0 0 460 230" className="w-full max-w-[480px] mx-auto select-none">
                                {sec1Layout.edges.map(e => {
                                    const isElim = searchCurrent.eliminated.has(e.to);
                                    return (
                                        <line
                                            key={`s1-e-${e.from}-${e.to}`}
                                            x1={e.x1}
                                            y1={e.y1}
                                            x2={e.x2}
                                            y2={e.y2}
                                            stroke={isElim ? '#FECDD3' : '#CBD5E1'}
                                            strokeWidth={2}
                                        />
                                    );
                                })}
                                {sec1Layout.nodes.map(n => {
                                    const isFound = searchCurrent.found === n.val;
                                    const isCur = searchCurrent.current === n.val && !isFound;
                                    const isElim = searchCurrent.eliminated.has(n.val);
                                    const fill = isFound ? '#ECFDF5' : isCur ? '#EFF6FF' : isElim ? '#FFF1F2' : '#FFFFFF';
                                    const stroke = isFound ? '#047857' : isCur ? '#1D4ED8' : isElim ? '#BE123C' : '#CBD5E1';
                                    const text = isFound ? '#047857' : isCur ? '#1D4ED8' : isElim ? '#BE123C' : '#0F172A';
                                    return (
                                        <g key={`s1-n-${n.val}`} opacity={isElim ? 0.45 : 1}>
                                            <circle cx={n.x} cy={n.y} r={18} fill={fill} stroke={stroke} strokeWidth={2.5} />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill={text}>
                                                {n.val}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>

                        {showFlattened && (
                            <div className="p-4 rounded-2xl bg-[#ECFDF5] border border-[#047857] space-y-2">
                                <div className="text-xs font-extrabold text-[#047857]">
                                    Magic Inorder Flatten (Left -&gt; Root -&gt; Right) = 100% Sorted Array!
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {sortedInorder.map(v => (
                                        <span key={`flat-${v}`} className="px-3 py-1 rounded-lg bg-white border border-[#047857] text-[#047857] font-mono text-xs font-extrabold">
                                            {v}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]">
                            {searchCurrent.bubble}
                        </div>

                        <ReferenceCodeCard
                            title="BST Search & Inorder Traversal"
                            badge={`Step ${searchIdx + 1}/${searchSteps.length}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={showFlattened ? 'inorder' : 'search'}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => { setActiveSection(2); setSearchPlaying(false); }}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold"
                        >
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 2: INSERT & 3-CASE DELETE LAB */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    2. Interactive BST Insert &amp; 3-Case Delete Lab
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Master{' '}
                                    <JargonTip
                                        term="3 Deletion Cases"
                                        meaning="Case 1: Leaf (snip), Case 2: 1 Child (bypass), Case 3: 2 Children (replace with Inorder Successor)."
                                    />.
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => handleRunDelete(20)}
                                    className="px-2.5 py-1 rounded-xl bg-[#ECFDF5] border border-[#047857] text-[#047857] text-[11px] font-bold"
                                >
                                    Demo Case 1: Delete Leaf (20)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleRunDelete(30)}
                                    className="px-2.5 py-1 rounded-xl bg-[#EFF6FF] border border-[#1D4ED8] text-[#1D4ED8] text-[11px] font-bold"
                                >
                                    Demo Case 2: Delete 1-Child (30)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleRunDelete(50)}
                                    className="px-2.5 py-1 rounded-xl bg-[#FEF3C7] border border-[#B45309] text-[#B45309] text-[11px] font-bold"
                                >
                                    Demo Case 3: Delete 2-Child Root (50)
                                </button>
                            </div>
                        </div>

                        {/* Insert / Delete Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <div className="flex flex-wrap items-center gap-2">
                                <input
                                    type="number"
                                    value={sec2Input}
                                    onChange={(e) => setSec2Input(e.target.value)}
                                    className="w-18 px-2.5 py-1.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-bold"
                                />
                                <button
                                    type="button"
                                    onClick={handleRunInsert}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                                >
                                    <Plus size={13} /> Insert(x)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleRunDelete(sec2Input)}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#FFF1F2] border border-[#BE123C] text-[#BE123C] text-xs font-bold"
                                >
                                    <Trash2 size={13} /> Delete(x)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const resetRoot = buildBstFromArray(SEC2_INITIAL);
                                        setSec2Playing(false);
                                        setSec2Tree(resetRoot);
                                        setSec2Trace([{ tree: resetRoot, active: null, inserted: null, succ: null, tag: 'insert', bubble: 'Reset to default BST [50, 30, 70, 20, 60, 80].' }]);
                                        setSec2Idx(0);
                                    }}
                                    className="px-2.5 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs font-bold"
                                >
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => { setSec2Playing(false); setSec2Idx(i => Math.max(0, i - 1)); }}
                                    disabled={sec2Idx === 0}
                                    className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs"
                                >
                                    <SkipBack size={13} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setSec2Playing(p => !p)}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                                >
                                    {sec2Playing ? <Pause size={13} /> : <Play size={13} />}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => { setSec2Playing(false); setSec2Idx(i => Math.min(sec2Trace.length - 1, i + 1)); }}
                                    disabled={sec2Idx >= sec2Trace.length - 1}
                                    className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs"
                                >
                                    <SkipForward size={13} />
                                </button>
                            </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0]">
                            <svg viewBox="0 0 460 220" className="w-full max-w-[480px] mx-auto select-none">
                                {sec2Layout.edges.map(e => (
                                    <line key={`s2-e-${e.from}-${e.to}`} x1={e.x1} y1={e.y1} x2={e.x2} y2={e.y2} stroke="#CBD5E1" strokeWidth={2} />
                                ))}
                                {sec2Layout.nodes.map(n => {
                                    const isIns = sec2Current.inserted === n.val;
                                    const isAct = sec2Current.active === n.val;
                                    const isSucc = sec2Current.succ === n.val;
                                    const fill = isIns ? '#ECFDF5' : isSucc ? '#FEF3C7' : isAct ? '#EFF6FF' : '#FFFFFF';
                                    const stroke = isIns ? '#047857' : isSucc ? '#B45309' : isAct ? '#1D4ED8' : '#CBD5E1';
                                    const text = isIns ? '#047857' : isSucc ? '#B45309' : isAct ? '#1D4ED8' : '#0F172A';
                                    return (
                                        <g key={`s2-n-${n.val}`}>
                                            <circle cx={n.x} cy={n.y} r={18} fill={fill} stroke={stroke} strokeWidth={2.5} />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill={text}>
                                                {n.val}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>

                        <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]">
                            {sec2Current.bubble}
                        </div>

                        <ReferenceCodeCard
                            title="Insert & Inorder Successor Delete"
                            badge={`Step ${sec2Idx + 1}/${sec2Trace.length}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={sec2Current.tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => { setActiveSection(3); setSec2Playing(false); }}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold"
                        >
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 3: BALANCED VS SKEWED & VALIDATOR */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    {/* Part A: Balanced vs Skewed */}
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="text-base font-extrabold text-[#0F172A]">
                                Part A — Insertion Order Race: Balanced O(log N) vs. Skewed O(N)
                            </h3>
                            <JargonTip
                                term="Balanced O(log N) vs. Skewed O(N)"
                                meaning="Inserting sorted numbers creates a skewed 1-sided stick (O(N) height), whereas balanced insertion keeps height O(log N)."
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] space-y-1">
                                <div className="text-xs font-extrabold text-[#047857]">
                                    Balanced Order: [40, 20, 60, 10, 30, 50, 70]
                                </div>
                                <div className="text-xs font-mono font-bold text-[#0F172A]">
                                    Height = 2 • Max Search Steps = 3 (O(log N))
                                </div>
                                <p className="text-[11px] text-[#047857]">Bushy tree — every comparison cuts search space in half!</p>
                            </div>
                            <div className="p-4 rounded-2xl bg-[#FFF1F2] border border-[#FECDD3] space-y-1">
                                <div className="text-xs font-extrabold text-[#BE123C]">
                                    Sorted Order: [10, 20, 30, 40, 50, 60, 70]
                                </div>
                                <div className="text-xs font-mono font-bold text-[#0F172A]">
                                    Height = 6 • Max Search Steps = 7 (O(N))
                                </div>
                                <p className="text-[11px] text-[#BE123C]">Degenerates into a right-tilted Linked List! (Fixed by AVL/Red-Black trees in 7.14)</p>
                            </div>
                        </div>
                    </div>

                    {/* Part B: Spot the Fake BST */}
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    Part B — &quot;Spot the Fake BST!&quot; Global (min, max) Validator
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Uses{' '}
                                    <JargonTip
                                        term="Global (min, max) Range Validation"
                                        meaning="Passes allowed (min, max) bounds down every edge so a deep child cannot violate an ancestor."
                                    />.
                                </p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => setValidStep(s => (s + 1) % validatorFrames.length)}
                                    className="px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                                >
                                    Run (min, max) Validator ({validStep + 1}/{validatorFrames.length})
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setValidStep(0)}
                                    className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold"
                                >
                                    Reset
                                </button>
                            </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <svg viewBox="0 0 360 190" className="w-full max-w-[360px] mx-auto select-none">
                                <line x1="180" y1="34" x2="105" y2="98" stroke="#CBD5E1" strokeWidth="2" />
                                <line x1="180" y1="34" x2="255" y2="98" stroke="#CBD5E1" strokeWidth="2" />
                                <line x1="105" y1="98" x2="155" y2="160" stroke={validStep === 3 ? '#BE123C' : '#CBD5E1'} strokeWidth="2.5" />

                                {[
                                    { val: 50, x: 180, y: 34, range: '(-inf, +inf)' },
                                    { val: 30, x: 105, y: 98, range: '(-inf, 50)' },
                                    { val: 70, x: 255, y: 98, range: '(50, +inf)' },
                                    { val: 55, x: 155, y: 160, range: '(30, 50)!' }
                                ].map(nd => {
                                    const isTrap = nd.val === 55 && validStep === 3;
                                    const isCur = validCurrent.node === nd.val;
                                    return (
                                        <g key={`v-${nd.val}`}>
                                            <circle
                                                cx={nd.x}
                                                cy={nd.y}
                                                r={18}
                                                fill={isTrap ? '#FFF1F2' : isCur ? '#EFF6FF' : '#FFFFFF'}
                                                stroke={isTrap ? '#BE123C' : isCur ? '#1D4ED8' : '#CBD5E1'}
                                                strokeWidth={2.5}
                                            />
                                            <text x={nd.x} y={nd.y + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill={isTrap ? '#BE123C' : '#0F172A'}>
                                                {nd.val}
                                            </text>
                                            <text x={nd.x + 24} y={nd.y + 4} fontSize="9" fontFamily="monospace" fontWeight="700" fill={isTrap ? '#BE123C' : '#B45309'}>
                                                {nd.range}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>

                        <div className={`p-3 rounded-xl border text-xs font-bold ${
                            validStep === 3
                                ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                                : 'bg-[#FEF3C7] border-[#FCD34D] text-[#B45309]'
                        }`}>
                            {validCurrent.msg}
                        </div>

                        <ReferenceCodeCard
                            title="Global (min, max) BST Validator"
                            badge={validStep === 3 ? 'TRAP CAUGHT!' : 'Checking'}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="validate"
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
                    Check Your Understanding (Module 7.6 BST Mini-Quiz)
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
