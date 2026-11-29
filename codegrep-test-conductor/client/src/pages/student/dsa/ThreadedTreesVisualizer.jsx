import React, { useState, useEffect } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    ArrowRight,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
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
    XCircle
} from 'lucide-react';

// Base 7-node BST [40, 20, 60, 10, 30, 50, 70]
const BASE_NODES = {
    40: { val: 40, left: 20, right: 60, x: 220, y: 36, leftThread: false, rightThread: false, pred: 30, succ: 50 },
    20: { val: 20, left: 10, right: 30, x: 120, y: 104, leftThread: false, rightThread: false, pred: 10, succ: 30 },
    60: { val: 60, left: 50, right: 70, x: 320, y: 104, leftThread: false, rightThread: false, pred: 50, succ: 70 },
    10: { val: 10, left: null, right: null, x: 68, y: 174, leftThread: true, rightThread: true, pred: null, succ: 20 },
    30: { val: 30, left: null, right: null, x: 172, y: 174, leftThread: true, rightThread: true, pred: 20, succ: 40 },
    50: { val: 50, left: null, right: null, x: 268, y: 174, leftThread: true, rightThread: true, pred: 40, succ: 60 },
    70: { val: 70, left: null, right: null, x: 372, y: 174, leftThread: true, rightThread: true, pred: 60, succ: null }
};

const INORDER_WALK_STEPS = [
    {
        curr: 40,
        stack: ['inorder(40)'],
        output: [],
        viaThread: false,
        tag: 'leftmost',
        bubble: 'Start at Root 40: slide down left child pointers while (!curr->leftThread) to find the leftmost node.'
    },
    {
        curr: 10,
        stack: ['inorder(40)', 'inorder(20)', 'inorder(10)'],
        output: [10],
        viaThread: false,
        tag: 'leftmost',
        bubble: 'Reached leftmost node 10! Print 10. Normal recursion has 3 frames on the Call Stack; Threaded uses 0!'
    },
    {
        curr: 20,
        stack: ['inorder(40)', 'inorder(20)'],
        output: [10, 20],
        viaThread: true,
        tag: 'succ-step',
        bubble: '10.rightThread == true -> Jump straight up dashed amber thread (10 -> 20) in O(1) with ZERO Stack!'
    },
    {
        curr: 30,
        stack: ['inorder(40)', 'inorder(20)', 'inorder(30)'],
        output: [10, 20, 30],
        viaThread: false,
        tag: 'succ-step',
        bubble: '20.rightThread == false -> step to right child 30, slide leftmost (already 30), print 30.'
    },
    {
        curr: 40,
        stack: ['inorder(40)'],
        output: [10, 20, 30, 40],
        viaThread: true,
        tag: 'succ-step',
        bubble: '30.rightThread == true -> Jump straight up dashed amber thread (30 -> 40) in O(1)! Print 40.'
    },
    {
        curr: 50,
        stack: ['inorder(40)', 'inorder(60)', 'inorder(50)'],
        output: [10, 20, 30, 40, 50],
        viaThread: false,
        tag: 'leftmost',
        bubble: '40.rightThread == false -> step right to 60, slide leftmost to 50, print 50.'
    },
    {
        curr: 60,
        stack: ['inorder(40)', 'inorder(60)'],
        output: [10, 20, 30, 40, 50, 60],
        viaThread: true,
        tag: 'succ-step',
        bubble: '50.rightThread == true -> Jump straight up dashed amber thread (50 -> 60) in O(1)! Print 60.'
    },
    {
        curr: 70,
        stack: ['inorder(40)', 'inorder(60)', 'inorder(70)'],
        output: [10, 20, 30, 40, 50, 60, 70],
        viaThread: false,
        tag: 'succ-step',
        bubble: '60.rightThread == false -> step right to 70, print 70. 70.right == NULL -> Done in O(1) extra RAM!'
    }
];

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const THREADED_SNIPPETS = {
    cpp: [
        { tag: 'struct', text: 'struct Node { int data; Node *left, *right; bool leftThread, rightThread; };' },
        { tag: 'leftmost', text: 'while (curr && !curr->leftThread) curr = curr->left; // Dive to leftmost' },
        { tag: 'succ-step', text: 'if (curr->rightThread) curr = curr->right; else curr = leftMost(curr->right);' },
        { tag: 'insert-right', text: 'newNode->right = parent->right; newNode->rightThread = true; parent->right = newNode; parent->rightThread = false;' }
    ],
    python: [
        { tag: 'struct', text: 'class Node: def __init__(self, d): self.data, self.left, self.right, self.l_th, self.r_th = d, None, None, True, True' },
        { tag: 'leftmost', text: 'while curr and not curr.l_th: curr = curr.left  # Dive to leftmost' },
        { tag: 'succ-step', text: 'curr = curr.right if curr.r_th else left_most(curr.right)  # O(1) thread jump' },
        { tag: 'insert-right', text: 'new_node.right, new_node.r_th = parent.right, True; parent.right, parent.r_th = new_node, False' }
    ],
    js: [
        { tag: 'struct', text: 'class Node { constructor(d) { this.data = d; this.left = null; this.right = null; this.leftThread = true; this.rightThread = true; } }' },
        { tag: 'leftmost', text: 'while (curr && !curr.leftThread) curr = curr.left; // Dive to leftmost' },
        { tag: 'succ-step', text: 'curr = curr.rightThread ? curr.right : leftMost(curr.right);' },
        { tag: 'insert-right', text: 'newNode.right = parent.right; newNode.rightThread = true; parent.right = newNode; parent.rightThread = false;' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'struct Node { int data; Node *left, *right; bool leftThread, rightThread; };',
        meaning: 'Threaded node struct with boolean flags distinguishing real children from threads.'
    },
    {
        code: 'while (curr && !curr->leftThread) curr = curr->left;',
        meaning: 'Find leftmost node without accidentally falling into a left thread.'
    },
    {
        code: 'if (curr->rightThread) curr = curr->right; else curr = leftMost(curr->right);',
        meaning: 'O(1) stackless step directly to the Inorder Successor.'
    },
    {
        code: 'newNode->right = parent->right; newNode->rightThread = true; parent->right = newNode; parent->rightThread = false;',
        meaning: 'Re-wiring right thread when inserting a new right child.'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'Why does a Threaded Binary Tree store `bool leftThread` and `bool rightThread` flags?',
        options: [
            'To distinguish real parent-child pointers from shortcut thread pointers (preventing infinite loops!)',
            'To count the total number of nodes',
            'To sort the array in O(1)'
        ],
        correctIdx: 0,
        explanation: 'Without the boolean flags, traversal wouldn\'t know whether node->right is a real child subtree or an upward thread!'
    },
    {
        question: 'What is the auxiliary space complexity of Inorder Traversal on a Threaded Binary Tree?',
        options: [
            'O(H) Call Stack',
            'O(1) — Stackless! Only one `curr` pointer is needed',
            'O(N) queue'
        ],
        correctIdx: 1,
        explanation: 'Because dangling nullptr slots are recycled into Inorder Successor threads, no Call Stack or explicit stack is needed!'
    },
    {
        question: 'When inserting a new right child `newNode` under `parent`, what happens to `parent->right`?',
        options: [
            'newNode inherits parent\'s old right thread (newNode->right = parent->right; newNode->rightThread = true), and parent->rightThread becomes false',
            'parent->right stays a thread',
            'All threads in the tree are deleted'
        ],
        correctIdx: 0,
        explanation: 'The new right child sits right before parent\'s old Inorder Successor, so it inherits parent\'s old right thread!'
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
    const lines = THREADED_SNIPPETS[codeLang] || THREADED_SNIPPETS.cpp;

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

export default function ThreadedTreesVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1: Recycled NULL Pointers
    const [threadMode, setThreadMode] = useState('right'); // 'none' | 'right' | 'double'
    const [xrayId, setXrayId] = useState(30);

    // Section 2: Stackless O(1) Inorder Walk
    const [walkIdx, setWalkIdx] = useState(0);
    const [walkPlaying, setWalkPlaying] = useState(false);
    const [walkSpeed, setWalkSpeed] = useState(1);

    // Section 3: Interactive Threaded Insert
    const [insertedVal, setInsertedVal] = useState(35);
    const [sec3Nodes, setSec3Nodes] = useState([10, 20, 30, 40, 50, 60, 70]);
    const [insertMsg, setInsertMsg] = useState('Try inserting 25 (left child of 30) or 35 (right child of 30) to watch threads re-wire!');

    // Quiz
    const [quizAnswers, setQuizAnswers] = useState({});

    useEffect(() => {
        if (!walkPlaying) return undefined;
        if (walkIdx >= INORDER_WALK_STEPS.length - 1) {
            const t = setTimeout(() => setWalkPlaying(false), 0);
            return () => clearTimeout(t);
        }
        const delay = walkSpeed === 4 ? 250 : walkSpeed === 2 ? 500 : 850;
        const timer = setTimeout(() => setWalkIdx(i => Math.min(i + 1, INORDER_WALK_STEPS.length - 1)), delay);
        return () => clearTimeout(timer);
    }, [walkPlaying, walkIdx, walkSpeed]);

    const xrayNode = BASE_NODES[xrayId] || BASE_NODES[30];
    const walkCurrent = INORDER_WALK_STEPS[walkIdx] || INORDER_WALK_STEPS[0];

    const handleDemoInsert = (val) => {
        const num = Number(val);
        if (Number.isNaN(num)) return;
        if (sec3Nodes.includes(num)) {
            setInsertMsg(`${num} is already in the tree!`);
            return;
        }
        const next = [...sec3Nodes, num].sort((a, b) => a - b);
        const idx = next.indexOf(num);
        const succ = idx + 1 < next.length ? next[idx + 1] : 'NULL';
        const pred = idx - 1 >= 0 ? next[idx - 1] : 'NULL';
        setSec3Nodes(next);
        setInsertMsg(`Inserted ${num}! Its rightThread points to Inorder Successor ${succ}; ${pred !== 'NULL' ? `${pred}'s rightThread now points to ${num}!` : ''}`);
        onLog?.(`Threaded BST inserted ${num}`);
    };

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'Recycled NULL Pointers',
            subtitle: 'Unthreaded vs Right vs Double',
            icon: GitBranch
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'Stackless O(1) Inorder Walk',
            subtitle: 'O(H) Call Stack vs O(1) curr',
            icon: Layers
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'Threaded Insert & Flags',
            subtitle: 'Re-Wire Threads Without Breaking',
            icon: Plus
        }
    ];

    return (
        <div className="bg-[#F8FAFC] rounded-3xl p-4 sm:p-6 border border-[#E2E8F0] space-y-6 text-[#0F172A]">
            {/* Light Header */}
            <div className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#99F6E4] text-[#0F766E] text-xs font-bold">
                        <Sparkles size={13} />
                        Module 7.15 • Threaded Trees (Threaded Binary Trees)
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                        Recycle Wasted NULL Pointers Into O(1) Inorder Shortcut Bridges!
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed">
                        Normal binary trees waste{' '}
                        <JargonTip
                            term="N + 1 Null Pointers"
                            meaning="An N-node binary tree has 2N pointer slots, N-1 used by edges, leaving N+1 empty nullptr slots."
                        />.{' '}
                        <JargonTip
                            term="Single-Threaded vs. Double-Threaded"
                            meaning="Single-Threaded recycles right NULLs to Inorder Successor (or left NULLs to Predecessor); Double-Threaded recycles both + uses a Dummy Header Node."
                        />{' '}
                        so traversal runs in{' '}
                        <JargonTip
                            term="Stackless O(1) Auxiliary Space"
                            meaning="Walks the entire tree with one curr pointer — zero recursion and zero std::stack!"
                        />.
                    </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs space-y-1">
                    <div className="text-[#475569] font-bold">Threaded Tree Advantage</div>
                    <div className="font-mono text-[#047857] font-bold">Inorder Space: O(1)</div>
                    <div className="font-mono text-[#1D4ED8] font-bold">Inorder Time: O(N)</div>
                    <div className="font-mono text-[#B45309] font-bold">Wasted NULLs: Recycled!</div>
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
                            onClick={() => { setActiveSection(sec.id); setWalkPlaying(false); }}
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

            {/* SECTION 1: RECYCLED NULL POINTERS */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    1. Recycled NULL Pointers &amp; Struct Memory X-Ray
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Click any node to inspect its 5-field struct (<code className="font-mono">leftThread</code> / <code className="font-mono">rightThread</code>).
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                {[
                                    { id: 'none', label: 'Unthreaded (8 NULLs)' },
                                    { id: 'right', label: 'Right-Threaded' },
                                    { id: 'double', label: 'Double-Threaded' }
                                ].map(m => (
                                    <button
                                        key={m.id}
                                        type="button"
                                        onClick={() => setThreadMode(m.id)}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                            threadMode === m.id ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                                        }`}
                                    >
                                        {m.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-white border border-[#E2E8F0]">
                            <svg viewBox="0 0 440 215" className="w-full max-w-[460px] mx-auto select-none">
                                <defs>
                                    <marker id="th-amber" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                                        <path d="M0,0 L7,3.5 L0,7 Z" fill="#B45309" />
                                    </marker>
                                    <marker id="th-blue" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto">
                                        <path d="M0,0 L7,3.5 L0,7 Z" fill="#1D4ED8" />
                                    </marker>
                                </defs>

                                {/* Real solid child edges */}
                                {Object.values(BASE_NODES).map(n => (
                                    <React.Fragment key={`re-${n.val}`}>
                                        {n.left && <line x1={n.x} y1={n.y} x2={BASE_NODES[n.left].x} y2={BASE_NODES[n.left].y} stroke="#94A3B8" strokeWidth={2} />}
                                        {n.right && <line x1={n.x} y1={n.y} x2={BASE_NODES[n.right].x} y2={BASE_NODES[n.right].y} stroke="#94A3B8" strokeWidth={2} />}
                                    </React.Fragment>
                                ))}

                                {/* Right Threads (Dashed Amber) */}
                                {(threadMode === 'right' || threadMode === 'double') &&
                                    [10, 30, 50].map(v => {
                                        const from = BASE_NODES[v];
                                        const to = BASE_NODES[from.succ];
                                        return (
                                            <path
                                                key={`rt-${v}`}
                                                d={`M ${from.x + 12} ${from.y - 12} Q ${(from.x + to.x) / 2 + 18} ${(from.y + to.y) / 2 - 22} ${to.x - 10} ${to.y + 14}`}
                                                fill="none"
                                                stroke="#B45309"
                                                strokeWidth={2}
                                                strokeDasharray="4 3"
                                                markerEnd="url(#th-amber)"
                                            />
                                        );
                                    })}

                                {/* Left Threads (Dashed Blue in Double-Threaded) */}
                                {threadMode === 'double' &&
                                    [30, 50, 70].map(v => {
                                        const from = BASE_NODES[v];
                                        const to = BASE_NODES[from.pred];
                                        return (
                                            <path
                                                key={`lt-${v}`}
                                                d={`M ${from.x - 12} ${from.y - 12} Q ${(from.x + to.x) / 2 - 18} ${(from.y + to.y) / 2 - 22} ${to.x + 10} ${to.y + 14}`}
                                                fill="none"
                                                stroke="#1D4ED8"
                                                strokeWidth={2}
                                                strokeDasharray="4 3"
                                                markerEnd="url(#th-blue)"
                                            />
                                        );
                                    })}

                                {/* Nodes */}
                                {Object.values(BASE_NODES).map(n => {
                                    const isSel = n.val === xrayId;
                                    const isLeaf = !n.left && !n.right;
                                    return (
                                        <g key={`tn-${n.val}`} onClick={() => setXrayId(n.val)} className="cursor-pointer">
                                            <circle cx={n.x} cy={n.y} r={18} fill={isSel ? '#EFF6FF' : '#FFFFFF'} stroke={isSel ? '#1D4ED8' : '#CBD5E1'} strokeWidth={2.5} />
                                            <text x={n.x} y={n.y + 4} textAnchor="middle" fontSize="12" fontWeight="800" fill={isSel ? '#1D4ED8' : '#0F172A'}>{n.val}</text>
                                            {threadMode === 'none' && isLeaf && (
                                                <text x={n.x} y={n.y + 30} textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="700" fill="#BE123C">
                                                    NULL | NULL
                                                </text>
                                            )}
                                        </g>
                                    );
                                })}
                            </svg>
                        </div>

                        {/* 5-Field Struct Memory X-Ray */}
                        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
                            <div className="text-xs font-extrabold text-[#0F172A]">
                                Struct Memory X-Ray for Node {xrayNode.val}
                            </div>
                            <div className="grid grid-cols-5 gap-1.5 font-mono text-[11px] text-center">
                                <div className="p-2 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8] font-bold">
                                    leftThread: {xrayNode.leftThread && threadMode === 'double' ? 'true' : 'false'}
                                </div>
                                <div className="p-2 rounded-lg bg-white border border-[#CBD5E1]">
                                    left: {xrayNode.left ?? (threadMode === 'double' && xrayNode.pred ? `~>${xrayNode.pred}` : 'NULL')}
                                </div>
                                <div className="p-2 rounded-lg bg-[#ECFDF5] border border-[#047857] text-[#047857] font-extrabold">
                                    data: {xrayNode.val}
                                </div>
                                <div className="p-2 rounded-lg bg-white border border-[#CBD5E1]">
                                    right: {xrayNode.right ?? (threadMode !== 'none' && xrayNode.succ ? `~>${xrayNode.succ}` : 'NULL')}
                                </div>
                                <div className="p-2 rounded-lg bg-[#FEF3C7] border border-[#FCD34D] text-[#B45309] font-bold">
                                    rightThread: {xrayNode.rightThread && threadMode !== 'none' ? 'true' : 'false'}
                                </div>
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Threaded Node Struct"
                            badge={threadMode.toUpperCase()}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="struct"
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => setActiveSection(2)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 2: STACKLESS O(1) INORDER WALK */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    2. Stackless O(1) RAM Inorder Walk (Normal Recursion vs. Threaded Tree)
                                </h3>
                                <p className="text-xs text-[#475569]">Watch Threaded Inorder jump straight up dashed amber threads with ZERO Call Stack!</p>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button type="button" onClick={() => { setWalkPlaying(false); setWalkIdx(i => Math.max(0, i - 1)); }} disabled={walkIdx === 0} className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipBack size={13} />
                                </button>
                                <button type="button" onClick={() => setWalkPlaying(p => !p)} className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                    {walkPlaying ? <Pause size={13} /> : <Play size={13} />}
                                    {walkPlaying ? 'Pause' : 'Auto-Play'}
                                </button>
                                <button type="button" onClick={() => { setWalkPlaying(false); setWalkIdx(i => Math.min(INORDER_WALK_STEPS.length - 1, i + 1)); }} disabled={walkIdx >= INORDER_WALK_STEPS.length - 1} className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipForward size={13} />
                                </button>
                                <div className="flex items-center bg-[#F8FAFC] rounded-xl p-0.5 border border-[#E2E8F0]">
                                    {[1, 2, 4].map(spd => (
                                        <button key={spd} type="button" onClick={() => setWalkSpeed(spd)} className={`px-2 py-1 rounded-lg text-[10px] font-bold ${walkSpeed === spd ? 'bg-[#134E4A] text-white' : 'text-[#475569]'}`}>
                                            {spd}x
                                        </button>
                                    ))}
                                </div>
                                <button type="button" onClick={() => { setWalkPlaying(false); setWalkIdx(0); }} className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs">
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <div className="p-4 rounded-2xl bg-[#FFF1F2] border border-[#FECDD3] space-y-2">
                                <div className="text-xs font-extrabold text-[#BE123C]">
                                    Normal Recursion (O(H) Call Stack: {walkCurrent.stack.length} frames)
                                </div>
                                <div className="space-y-1 font-mono text-xs">
                                    {walkCurrent.stack.map((f, i) => (
                                        <div key={`st-${i}`} className="px-2.5 py-1 rounded bg-white border border-[#FECDD3] text-[#BE123C] font-bold">
                                            {f}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="p-4 rounded-2xl bg-[#ECFDF5] border border-[#A7F3D0] space-y-2">
                                <div className="text-xs font-extrabold text-[#047857]">
                                    Threaded Tree Inorder (O(1) Extra RAM — 0 Stack!)
                                </div>
                                <div className="p-3 rounded-xl bg-white border border-[#047857] font-mono text-xs font-extrabold text-[#1D4ED8]">
                                    curr = Node {walkCurrent.curr} {walkCurrent.viaThread ? '(Followed Thread!)' : ''}
                                </div>
                                <div className="text-xs font-mono font-bold text-[#047857]">
                                    Output: [{walkCurrent.output.join(', ')}]
                                </div>
                            </div>
                        </div>

                        <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]">
                            {walkCurrent.bubble}
                        </div>

                        <ReferenceCodeCard
                            title="Stackless Inorder Traversal"
                            badge={`Step ${walkIdx + 1}/${INORDER_WALK_STEPS.length}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={walkCurrent.tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => { setActiveSection(3); setWalkPlaying(false); }} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 3: INTERACTIVE THREADED BST INSERT */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    3. Interactive Threaded BST Insert &amp; Thread Re-Wiring
                                </h3>
                                <p className="text-xs text-[#475569]">Insert a key and watch how its rightThread links straight to its Inorder Successor!</p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                {[25, 35, 55, 65].map(k => (
                                    <button key={k} type="button" onClick={() => handleDemoInsert(k)} className="px-2.5 py-1 rounded-xl bg-[#FEF3C7] border border-[#B45309] text-[#B45309] text-xs font-bold">
                                        + Insert {k}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <input type="number" value={insertedVal} onChange={(e) => setInsertedVal(e.target.value)} className="w-20 px-2.5 py-1.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-bold" />
                            <button type="button" onClick={() => handleDemoInsert(insertedVal)} className="px-3.5 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                Insert Into Threaded BST
                            </button>
                            <button type="button" onClick={() => { setSec3Nodes([10, 20, 30, 40, 50, 60, 70]); setInsertMsg('Reset to 7-node Right-Threaded BST.'); }} className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold">
                                <RotateCcw size={13} />
                            </button>
                        </div>

                        {/* Thread Chain Strip */}
                        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] flex flex-wrap items-center gap-2">
                            {sec3Nodes.map((val, idx) => (
                                <React.Fragment key={`chain-${val}`}>
                                    <span className="px-3 py-1.5 rounded-xl bg-white border-2 border-[#047857] text-[#047857] font-mono text-xs font-extrabold">
                                        {val}
                                    </span>
                                    {idx < sec3Nodes.length - 1 && (
                                        <span className="text-[#B45309] font-mono text-xs font-extrabold">--&gt;</span>
                                    )}
                                </React.Fragment>
                            ))}
                        </div>

                        <div className="p-3 rounded-xl bg-[#FEF3C7] border border-[#FCD34D] text-[#B45309] text-xs font-bold">
                            {insertMsg}
                        </div>

                        <ReferenceCodeCard
                            title="Re-Wiring Right Thread on Insert"
                            badge={`${sec3Nodes.length} Nodes`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="insert-right"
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
                    Check Your Understanding (Module 7.15 Threaded Trees Mini-Quiz)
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
