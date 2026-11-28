import React, { useState, useEffect, useRef } from 'react';
import {
    AlertTriangle,
    ArrowLeft,
    ArrowLeftRight,
    ArrowRight,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    GitBranch,
    HelpCircle,
    Layers,
    Link2,
    Play,
    Plus,
    RefreshCw,
    RotateCcw,
    Sparkles,
    Terminal,
    Trash2,
    XCircle
} from 'lucide-react';

function JargonTip({ term, meaning }) {
    const [open, setOpen] = useState(false);
    return (
        <span className="relative inline-flex items-center">
            <button
                type="button"
                onClick={() => setOpen(v => !v)}
                onMouseEnter={() => setOpen(true)}
                onMouseLeave={() => setOpen(false)}
                className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-blue-50 text-blue-700 border border-blue-200 font-semibold text-[11px] hover:bg-blue-100 transition-colors cursor-pointer"
            >
                <span>{term}</span>
                <HelpCircle size={11} className="shrink-0" />
            </button>
            {open && (
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-30 w-56 p-2.5 rounded-xl bg-slate-900 text-white text-[11px] leading-snug shadow-lg pointer-events-none">
                    <strong className="text-blue-300 block mb-0.5">{term}:</strong>
                    {meaning}
                </span>
            )}
        </span>
    );
}

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

function ReferenceCodeCard({ title, badge, snippets, codeLang, onChangeLang }) {
    const [copied, setCopied] = useState(false);
    const code = snippets?.[codeLang] || snippets?.cpp || '';

    const handleCopy = () => {
        if (!navigator?.clipboard) return;
        navigator.clipboard.writeText(code).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        }).catch(() => {});
    };

    return (
        <div className="bg-slate-950 rounded-2xl border border-slate-800 shadow-md overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 mr-1">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <Terminal size={13} className="text-blue-400 shrink-0" />
                    <span className="font-mono text-xs font-semibold text-slate-200">{title}</span>
                    {badge && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-blue-500/15 text-blue-300 border border-blue-500/30">
                            {badge}
                        </span>
                    )}
                </div>

                <div className="flex items-center gap-2">
                    <div className="inline-flex rounded-lg bg-slate-800 p-0.5 border border-slate-700">
                        {LANG_OPTIONS.map(lang => (
                            <button
                                key={lang.id}
                                type="button"
                                onClick={() => onChangeLang(lang.id)}
                                className={`px-2 py-0.5 rounded-md text-[10px] font-mono font-bold transition-colors cursor-pointer ${
                                    codeLang === lang.id
                                        ? 'bg-blue-600 text-white'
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
                        className={`flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-mono font-bold border transition-all cursor-pointer ${
                            copied
                                ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40'
                                : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                        }`}
                    >
                        {copied ? <Check size={11} /> : <Copy size={11} />}
                        <span>{copied ? 'Copied!' : 'Copy Code'}</span>
                    </button>
                </div>
            </div>

            <div className="p-4 font-mono text-xs overflow-x-auto text-slate-300 leading-relaxed select-text">
                <pre>
                    {code.split('\n').map((line, idx) => (
                        <div key={idx} className="flex items-start hover:bg-slate-900/60 px-1 rounded">
                            <span className="w-6 text-right pr-3 select-none text-slate-600 text-[11px]">{idx + 1}</span>
                            <span className="flex-1 whitespace-pre">{line}</span>
                        </div>
                    ))}
                </pre>
            </div>
        </div>
    );
}

const SECTIONS = [
    { id: 1, title: 'Array vs. Linked List in RAM', subtitle: 'Movie Theater Row vs. Treasure Hunt', icon: Layers, badge: '1 of 3' },
    { id: 2, title: 'Interactive Pointer Surgery', subtitle: 'Insert, Delete & Reverse Safely', icon: GitBranch, badge: '2 of 3' },
    { id: 3, title: 'Singly, Doubly & Circular', subtitle: '3 Flavors of Linked Chains', icon: Link2, badge: '3 of 3' }
];

const SCATTERED_NODES = [
    { val: 10, addr: '0x104', nextAddr: '0x11C' },
    { val: 20, addr: '0x11C', nextAddr: '0x108' },
    { val: 30, addr: '0x108', nextAddr: '0x120' },
    { val: 40, addr: '0x120', nextAddr: 'NULL' }
];

const QUIZ_QUESTIONS = [
    {
        id: 'q1',
        question: 'Why does jumping to index 3 take O(N) time in a Linked List instead of O(1) like an Array?',
        options: [
            'Linked Lists are slower at math',
            'Nodes are scattered in RAM, so you must follow next pointers one by one from HEAD',
            'Linked Lists cannot store integers',
            'Arrays have pointers too'
        ],
        correctIndex: 1,
        explanation: 'Because Linked List nodes are scattered in memory, there is no Base + i*4 formula — you must hop from HEAD through each node.'
    },
    {
        id: 'q2',
        question: 'When inserting a newNode after current, what MUST you do FIRST so you do not leak the rest of the list?',
        options: [
            'current->next = newNode',
            'newNode->next = current->next (grab the rest of the train first!)',
            'free(current)',
            'head = NULL'
        ],
        correctIndex: 1,
        explanation: 'Always connect newNode->next = current->next FIRST! If you overwrite current->next first, you lose the address of the rest of the list.'
    },
    {
        id: 'q3',
        question: 'What makes a Circular Linked List different from a Singly Linked List?',
        options: [
            'It has no data values',
            'Its last node points back to HEAD instead of NULL, forming an endless loop',
            'It only works backwards',
            'It stores elements contiguously'
        ],
        correctIndex: 1,
        explanation: 'In a Circular Linked List, tail->next points back to head (zero NULL pointers), ideal for round-robin playlists or OS schedulers.'
    }
];

export default function LinkedListVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [showAllSections, setShowAllSections] = useState(false);
    const [codeLang, setCodeLang] = useState('cpp');

    // ── SECTION 1: ARRAY VS LINKED LIST IN RAM ───────────────────────────
    const [jumpIdx, setJumpIdx] = useState(3);
    const [arrStep, setArrStep] = useState(-1);
    const [llRunnerIdx, setLlRunnerIdx] = useState(-1);
    const [arrShifted, setArrShifted] = useState(false);
    const [sec1Note, setSec1Note] = useState('Click "Jump to Index 3" to compare O(1) Array teleport vs. O(N) Linked List hopping!');
    const sec1TimersRef = useRef([]);

    const clearSec1Timers = () => {
        sec1TimersRef.current.forEach(t => clearTimeout(t));
        sec1TimersRef.current = [];
    };
    useEffect(() => () => clearSec1Timers(), []);

    const runJumpComparison = (targetIdx) => {
        clearSec1Timers();
        setJumpIdx(targetIdx);
        setArrShifted(false);
        setArrStep(targetIdx);
        setLlRunnerIdx(0);

        for (let i = 1; i <= targetIdx; i++) {
            const t = setTimeout(() => {
                setLlRunnerIdx(i);
                if (i === targetIdx) {
                    setSec1Note(`Array jumped to [${targetIdx}] in 1 step (O(1))! Linked List hopped ${targetIdx + 1} nodes from HEAD (O(N)).`);
                }
            }, i * 380);
            sec1TimersRef.current.push(t);
        }
        if (targetIdx === 0) {
            setSec1Note('Both Array[0] and Linked List HEAD are at the start (1 step). Try Index 3!');
        }
        onLog?.(`Section 1 Jump to index ${targetIdx}.`);
    };

    const runArrayMiddleInsert = () => {
        clearSec1Timers();
        setArrStep(-1);
        setLlRunnerIdx(-1);
        setArrShifted(true);
        setSec1Note('Inserting 99 at Array index 1 forced 20, 30, 40 to shift right (O(N))! A Linked List just rewires 2 pointers (O(1) after finding spot).');
    };

    const section1Snippets = {
        cpp: `// Array: contiguous O(1) jump, slow middle insert\nint arr[4] = {10, 20, 30, 40};\nint x = arr[${jumpIdx}]; // Instant: Base + ${jumpIdx} * 4!\n\n// Linked List: scattered in RAM, must hop from head\nNode* curr = head;\nfor (int i = 0; i < ${jumpIdx}; i++) curr = curr->next; // O(N) hops`,
        python: `# Python list: O(1) index jump\narr = [10, 20, 30, 40]\nx = arr[${jumpIdx}]  # Instant jump\n\n# Linked List: follow .next pointers one by one\ncurr = head\nfor _ in range(${jumpIdx}): curr = curr.next`,
        js: `// JS Array: O(1) index jump\nconst arr = [10, 20, 30, 40];\nconst x = arr[${jumpIdx}];\n\n// Linked List: follow .next pointers\nlet curr = head;\nfor (let i = 0; i < ${jumpIdx}; i++) curr = curr.next;`
    };

    // ── SECTION 2: POINTER SURGERY SANDBOX ───────────────────────────────
    const [nodes2, setNodes2] = useState([
        { id: 1, val: 10, addr: '0x200' },
        { id: 2, val: 20, addr: '0x208' },
        { id: 3, val: 30, addr: '0x210' },
        { id: 4, val: 40, addr: '0x218' }
    ]);
    const [surgeryOp, setSurgeryOp] = useState('insert_pos'); // 'insert_head' | 'insert_tail' | 'insert_pos' | 'delete' | 'reverse' | 'bug'
    const [bugMode, setBugMode] = useState(false);
    const [revStep, setRevStep] = useState(-1); // -1 idle, 0..n reversing
    const [surgeryNote, setSurgeryNote] = useState('Try Insert at Head, Insert at Pos 2, Delete, or Reverse! Watch how pointers rewire safely.');

    const nextFreeAddr = () => `0x${(0x220 + nodes2.length * 8).toString(16).toUpperCase()}`;

    const handleInsertHead = () => {
        if (nodes2.length >= 6) return;
        const val = Math.floor(Math.random() * 80) + 10;
        const n = { id: Date.now(), val, addr: nextFreeAddr() };
        setNodes2(prev => [n, ...prev]);
        setSurgeryOp('insert_head');
        setRevStep(-1);
        setSurgeryNote(`Insert at Head (O(1)): Created ${val} (${n.addr}), pointed newNode->next = oldHead, then moved HEAD!`);
        onLog?.(`Linked List Insert Head(${val}).`);
    };

    const handleInsertTail = () => {
        if (nodes2.length >= 6) return;
        const val = Math.floor(Math.random() * 80) + 10;
        const n = { id: Date.now(), val, addr: nextFreeAddr() };
        setNodes2(prev => [...prev, n]);
        setSurgeryOp('insert_tail');
        setRevStep(-1);
        setSurgeryNote(`Insert at Tail: Linked old TAIL->next = ${val} (${n.addr}) and updated TAIL!`);
    };

    const handleInsertPos2 = () => {
        if (bugMode) {
            setSurgeryOp('bug');
            setSurgeryNote('BUG! Connected current->next = newNode FIRST — the rest of the list floated away as a Memory Leak!');
            return;
        }
        if (nodes2.length >= 6) return;
        const n = { id: Date.now(), val: 99, addr: nextFreeAddr() };
        setNodes2(prev => [...prev.slice(0, 1), n, ...prev.slice(1)]);
        setSurgeryOp('insert_pos');
        setRevStep(-1);
        setSurgeryNote('Safe 2-Step Rewire at Pos 1: 1) newNode->next = current->next (grab train!), 2) current->next = newNode!');
    };

    const handleDeleteNode = () => {
        if (nodes2.length <= 1) return;
        const delIdx = nodes2.length > 2 ? 1 : 0;
        const removed = nodes2[delIdx];
        setNodes2(prev => prev.filter((_, i) => i !== delIdx));
        setSurgeryOp('delete');
        setRevStep(-1);
        setSurgeryNote(`Deleted ${removed.val} (${removed.addr}): Rewired prev->next = target->next to bypass it cleanly!`);
    };

    const handleReverseStep = () => {
        setSurgeryOp('reverse');
        if (revStep < nodes2.length - 1) {
            setRevStep(s => s + 1);
            setSurgeryNote(`Reverse Step ${revStep + 2}/${nodes2.length}: Flipping CURR->next = PREV, then advancing PREV, CURR, NEXT!`);
        } else {
            setNodes2(prev => [...prev].reverse());
            setRevStep(-1);
            setSurgeryNote('Reversal Complete! All arrows flipped and HEAD moved to the old TAIL.');
            onLog?.('Linked List reversed.');
        }
    };

    const handleResetSec2 = () => {
        setNodes2([
            { id: 1, val: 10, addr: '0x200' },
            { id: 2, val: 20, addr: '0x208' },
            { id: 3, val: 30, addr: '0x210' },
            { id: 4, val: 40, addr: '0x218' }
        ]);
        setSurgeryOp('insert_pos');
        setBugMode(false);
        setRevStep(-1);
        setSurgeryNote('Reset to [10 -> 20 -> 30 -> 40 -> NULL].');
    };

    const getSection2Snippets = () => {
        if (surgeryOp === 'bug') {
            return {
                cpp: `// BUG: Overwrote curr->next FIRST!\ncurr->next = newNode;\n// Whoops! We lost the address of the rest of the list -> MEMORY LEAK!`,
                python: `# BUG: Overwrote curr.next FIRST!\ncurr.next = new_node  # Lost the rest of the chain!`,
                js: `// BUG: Overwrote curr.next FIRST!\ncurr.next = newNode; // Lost the rest of the chain!`
            };
        }
        if (surgeryOp === 'reverse') {
            return {
                cpp: `Node *prev = NULL, *curr = head, *next = NULL;\nwhile (curr != NULL) {\n    next = curr->next;  // 1. Save rest of chain\n    curr->next = prev;  // 2. Flip arrow backwards\n    prev = curr; curr = next; // 3. Slide forward\n}\nhead = prev;`,
                python: `prev, curr = None, head\nwhile curr:\n    nxt = curr.next    # 1. Save rest\n    curr.next = prev   # 2. Flip arrow\n    prev, curr = curr, nxt\nhead = prev`,
                js: `let prev = null, curr = head;\nwhile (curr) {\n    const next = curr.next; // 1. Save rest\n    curr.next = prev;       // 2. Flip arrow\n    prev = curr; curr = next;\n}\nhead = prev;`
            };
        }
        if (surgeryOp === 'delete') {
            return {
                cpp: `// Bypass target node & free it:\nNode* target = prev->next;\nprev->next = target->next;\ndelete target;`,
                python: `# Bypass target node (GC cleans it up):\nprev.next = prev.next.next`,
                js: `// Bypass target node (GC cleans it up):\nprev.next = prev.next.next;`
            };
        }
        return {
            cpp: `// Safe 2-Step Insert after curr:\nNode* newNode = new Node(99);\nnewNode->next = curr->next; // Step 1: Grab rest of train!\ncurr->next = newNode;       // Step 2: Connect front!`,
            python: `# Safe 2-Step Insert after curr:\nnew_node = Node(99)\nnew_node.next = curr.next  # Step 1: Grab rest of train!\ncurr.next = new_node       # Step 2: Connect front!`,
            js: `// Safe 2-Step Insert after curr:\nconst newNode = new Node(99);\nnewNode.next = curr.next; // Step 1: Grab rest of train!\ncurr.next = newNode;      // Step 2: Connect front!`
        };
    };

    // ── SECTION 3: SINGLY VS DOUBLY VS CIRCULAR ──────────────────────────
    const [flavor, setFlavor] = useState('doubly'); // 'singly' | 'doubly' | 'circular'
    const [walkIdx, setWalkIdx] = useState(0);
    const [isLooping, setIsLooping] = useState(false);
    const flavorItems = [10, 20, 30, 40];

    useEffect(() => {
        if (!isLooping) return;
        const t = setInterval(() => {
            setWalkIdx(i => (i + 1) % flavorItems.length);
        }, 650);
        return () => clearInterval(t);
    }, [isLooping, flavorItems.length]);

    const getSection3Snippets = () => {
        if (flavor === 'doubly') {
            return {
                cpp: `struct DNode {\n    int data;\n    DNode* prev; // Walk backwards!\n    DNode* next; // Walk forwards!\n};`,
                python: `class DNode:\n    def __init__(self, data):\n        self.data = data\n        self.prev = None  # Backward link\n        self.next = None  # Forward link`,
                js: `class DNode {\n    constructor(data) {\n        this.data = data;\n        this.prev = null; // Backward link\n        this.next = null; // Forward link\n    }\n}`
            };
        }
        if (flavor === 'circular') {
            return {
                cpp: `// Circular Linked List: zero NULL pointers!\ntail->next = head; // Last node loops back to first!`,
                python: `# Circular Linked List: zero None pointers!\ntail.next = head  # Last node loops back to first!`,
                js: `// Circular Linked List: zero null pointers!\ntail.next = head; // Last node loops back to first!`
            };
        }
        return {
            cpp: `struct Node {\n    int data;\n    Node* next; // One-way street -> ends at NULL\n};`,
            python: `class Node:\n    def __init__(self, data):\n        self.data = data\n        self.next = None  # One-way street`,
            js: `class Node {\n    constructor(data) {\n        this.data = data;\n        this.next = null; // One-way street\n    }\n}`
        };
    };

    const [quizAnswers, setQuizAnswers] = useState({});
    const visibleSections = showAllSections ? [1, 2, 3] : [activeSection];

    return (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-6">
            {/* ── TOP-LEVEL SECTION SELECTOR ──────────────────────────────── */}
            <div className="space-y-3 pb-5 border-b border-slate-200/80">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                            Module 3.1 Interactive Visualizations
                        </span>
                        {!showAllSections && (
                            <span className="text-[11px] font-mono font-bold text-slate-600 bg-slate-100 px-2.5 py-0.5 rounded-full">
                                {activeSection} of 3
                            </span>
                        )}
                    </div>

                    <button
                        type="button"
                        onClick={() => setShowAllSections(v => !v)}
                        className={`flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                            showAllSections
                                ? 'bg-slate-900 text-white border-slate-900'
                                : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                    >
                        <Layers size={13} />
                        <span>{showAllSections ? 'Focused View (1 at a time)' : 'Show All 3 Visualizations'}</span>
                    </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {SECTIONS.map(sec => {
                        const Icon = sec.icon;
                        const isCurrent = !showAllSections && activeSection === sec.id;
                        return (
                            <button
                                key={sec.id}
                                type="button"
                                onClick={() => {
                                    setShowAllSections(false);
                                    setActiveSection(sec.id);
                                }}
                                className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer flex items-start gap-3 ${
                                    isCurrent
                                        ? 'bg-slate-900 text-white border-slate-900 shadow-md ring-4 ring-blue-500/15'
                                        : 'bg-slate-50 text-slate-800 border-slate-200 hover:bg-slate-100'
                                }`}
                            >
                                <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                                    isCurrent ? 'bg-blue-500 text-white' : 'bg-white text-slate-700 border border-slate-200'
                                }`}>
                                    <Icon size={17} />
                                </div>
                                <div className="min-w-0 flex-1">
                                    <span className={`text-[10px] font-mono font-bold uppercase ${isCurrent ? 'text-blue-300' : 'text-blue-600'}`}>
                                        Section {sec.badge}
                                    </span>
                                    <div className="text-xs font-extrabold truncate">{sec.title}</div>
                                    <div className={`text-[11px] truncate ${isCurrent ? 'text-slate-300' : 'text-slate-500'}`}>
                                        {sec.subtitle}
                                    </div>
                                </div>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* ═════════════════════════════════════════════════════════════
                SECTION 1: ARRAY VS LINKED LIST IN RAM
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(1) && (
                <section className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 1 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Array vs. Linked List in RAM: Movie Theater Row vs. Treasure Hunt</h3>
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                            <JargonTip term="Node" meaning="A capsule holding two parts: the actual data value and a pointer address to the next node." />
                            <JargonTip term="head & tail" meaning="head points to the very first node; tail points to the very last node." />
                            <JargonTip term="NULL Terminator" meaning="A special empty pointer (NULL) at the end of a chain meaning 'stop, no more nodes'." />
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <span className="text-xs font-bold text-slate-700 mr-1">Jump to Index:</span>
                            {[0, 1, 2, 3].map(i => (
                                <button
                                    key={i}
                                    type="button"
                                    onClick={() => runJumpComparison(i)}
                                    className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border cursor-pointer ${
                                        jumpIdx === i && arrStep >= 0 ? 'bg-blue-600 text-white border-blue-700' : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                                    }`}
                                >
                                    Index [{i}]
                                </button>
                            ))}
                        </div>

                        <button
                            type="button"
                            onClick={runArrayMiddleInsert}
                            className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 cursor-pointer"
                        >
                            Insert 99 at Index 1 (Watch Array Shift!)
                        </button>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                        {/* Left: Contiguous Array */}
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-extrabold text-slate-900">Array (Contiguous Lockers)</span>
                                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-emerald-100 text-emerald-800">Jump: O(1)</span>
                            </div>
                            <div className="grid grid-cols-4 gap-2">
                                {(arrShifted ? [10, 99, 20, 30] : [10, 20, 30, 40]).map((val, idx) => (
                                    <div key={idx} className={`p-2.5 rounded-xl border-2 text-center font-mono transition-all ${
                                        arrStep === idx ? 'bg-emerald-500 text-white border-emerald-600 scale-105' : arrShifted && idx >= 1 ? 'bg-amber-50 border-amber-400 text-amber-950' : 'bg-white border-slate-200 text-slate-800'
                                    }`}>
                                        <div className="text-[9px] opacity-75">0x{(0x100 + idx * 4).toString(16).toUpperCase()}</div>
                                        <div className="text-sm font-extrabold">{val}</div>
                                        <div className="text-[9px]">[{idx}]</div>
                                    </div>
                                ))}
                            </div>
                        </div>

                        {/* Right: Scattered Linked List */}
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <div className="flex items-center justify-between">
                                <span className="text-xs font-extrabold text-slate-900">Linked List (Scattered Nodes)</span>
                                <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded bg-amber-100 text-amber-800">Jump: O(N) Hops</span>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                {SCATTERED_NODES.map((node, idx) => {
                                    const active = llRunnerIdx === idx;
                                    const visited = llRunnerIdx > idx;
                                    return (
                                        <React.Fragment key={node.addr}>
                                            <div className={`rounded-xl border-2 overflow-hidden font-mono text-center transition-all ${
                                                active ? 'border-blue-600 ring-4 ring-blue-200 scale-105' : visited ? 'border-emerald-400' : 'border-slate-300'
                                            }`}>
                                                <div className="text-[9px] bg-slate-100 px-2 py-0.5 text-slate-600 font-bold">{node.addr}</div>
                                                <div className="flex">
                                                    <div className={`px-2.5 py-1.5 text-xs font-extrabold ${active ? 'bg-blue-600 text-white' : 'bg-white text-slate-900'}`}>
                                                        {node.val}
                                                    </div>
                                                    <div className="px-2 py-1.5 bg-slate-50 border-l border-slate-200 text-[10px] text-blue-700 font-bold">
                                                        {node.nextAddr}
                                                    </div>
                                                </div>
                                            </div>
                                            {idx < SCATTERED_NODES.length - 1 && <ArrowRight size={13} className="text-blue-500 shrink-0" />}
                                        </React.Fragment>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
                        <Sparkles size={15} className="shrink-0 mt-0.5 text-blue-600" />
                        <span>{sec1Note}</span>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Array vs. Linked List"
                        badge={`Index ${jumpIdx}`}
                        snippets={section1Snippets}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button
                                type="button"
                                onClick={() => setActiveSection(2)}
                                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer"
                            >
                                <span>Next Visualization: Interactive Pointer Surgery</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 2: INTERACTIVE POINTER SURGERY
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(2) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 2 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Interactive Pointer Surgery: Insert, Delete &amp; Reverse</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="Pointer Rewiring" meaning="Changing a node's next address to point somewhere new without moving the node in RAM." />
                            <JargonTip term="Memory Leak" meaning="Losing the pointer to the rest of the list so those nodes stay locked in RAM unreachable." />
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <button type="button" onClick={handleInsertHead} className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer">
                                <Plus size={13} />
                                <span>Insert Head (O(1))</span>
                            </button>
                            <button type="button" onClick={handleInsertTail} className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-800 border border-slate-300 hover:bg-slate-100 cursor-pointer">
                                <Plus size={13} />
                                <span>Insert Tail</span>
                            </button>
                            <button type="button" onClick={handleInsertPos2} className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                                <Plus size={13} />
                                <span>Insert 99 at Pos 1</span>
                            </button>
                            <button type="button" onClick={handleDeleteNode} className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 cursor-pointer">
                                <Trash2 size={13} />
                                <span>Delete Node</span>
                            </button>
                            <button type="button" onClick={handleReverseStep} className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer">
                                <RefreshCw size={13} />
                                <span>{revStep === -1 ? 'Reverse (3-Pointer)' : `Next Reverse Step (${revStep + 1}/${nodes2.length})`}</span>
                            </button>
                            <button type="button" onClick={handleResetSec2} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer">
                                <RotateCcw size={14} />
                            </button>
                        </div>

                        <button
                            type="button"
                            onClick={() => setBugMode(v => !v)}
                            className={`flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold border cursor-pointer ${
                                bugMode ? 'bg-rose-600 text-white border-rose-700' : 'bg-white text-rose-700 border-rose-200 hover:bg-rose-50'
                            }`}
                        >
                            <AlertTriangle size={13} />
                            <span>{bugMode ? 'Bug ON: Connect Front First' : 'Show Common Bug'}</span>
                        </button>
                    </div>

                    {/* Visual Chain */}
                    <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-wrap items-center gap-2 min-h-[120px]">
                        {nodes2.map((node, idx) => {
                            const isHead = idx === 0;
                            const isTail = idx === nodes2.length - 1;
                            const isPrev = revStep >= 0 && idx === revStep - 1;
                            const isCurr = revStep >= 0 && idx === revStep;
                            const isNext = revStep >= 0 && idx === revStep + 1;
                            return (
                                <React.Fragment key={node.id}>
                                    <div className={`rounded-2xl border-2 p-2.5 text-center font-mono transition-all min-w-[82px] ${
                                        isCurr ? 'bg-blue-600 text-white border-blue-700 scale-105' : isPrev ? 'bg-amber-100 border-amber-400 text-amber-950' : isNext ? 'bg-emerald-100 border-emerald-400 text-emerald-950' : 'bg-white border-slate-300 text-slate-900'
                                    }`}>
                                        <div className="flex justify-center gap-1 mb-1">
                                            {isHead && <span className="px-1.5 py-0.2 rounded bg-slate-900 text-white text-[8px] font-bold">HEAD</span>}
                                            {isTail && <span className="px-1.5 py-0.2 rounded bg-purple-600 text-white text-[8px] font-bold">TAIL</span>}
                                            {isPrev && <span className="px-1 rounded bg-amber-500 text-white text-[8px] font-bold">PREV</span>}
                                            {isCurr && <span className="px-1 rounded bg-blue-900 text-white text-[8px] font-bold">CURR</span>}
                                            {isNext && <span className="px-1 rounded bg-emerald-600 text-white text-[8px] font-bold">NEXT</span>}
                                        </div>
                                        <div className="text-[9px] opacity-70">{node.addr}</div>
                                        <div className="text-sm font-extrabold">{node.val}</div>
                                    </div>
                                    {idx < nodes2.length - 1 && (
                                        revStep > idx ? <ArrowLeft size={16} className="text-amber-600 shrink-0" /> : <ArrowRight size={16} className="text-blue-600 shrink-0" />
                                    )}
                                </React.Fragment>
                            );
                        })}
                        <ArrowRight size={16} className="text-slate-400 shrink-0" />
                        <span className="px-2.5 py-1 rounded-lg bg-slate-200 text-slate-700 font-mono text-xs font-bold">NULL</span>
                    </div>

                    <div className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                        surgeryOp === 'bug' ? 'bg-rose-50 border-rose-300 text-rose-900 font-semibold' : 'bg-blue-50/70 border-blue-200 text-blue-900'
                    }`}>
                        {surgeryOp === 'bug' ? <AlertTriangle size={15} className="shrink-0 mt-0.5 text-rose-600" /> : <Sparkles size={15} className="shrink-0 mt-0.5 text-blue-600" />}
                        <span>{surgeryNote}</span>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Pointer Surgery"
                        badge={surgeryOp}
                        snippets={getSection2Snippets()}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button
                                type="button"
                                onClick={() => setActiveSection(3)}
                                className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer"
                            >
                                <span>Next Visualization: Singly, Doubly &amp; Circular</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 3: SINGLY VS DOUBLY VS CIRCULAR
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(3) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 3 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Singly vs. Doubly vs. Circular: 3 Flavors of Chains</h3>
                        </div>
                        <JargonTip term="Doubly vs. Circular" meaning="Doubly adds a backward prev pointer; Circular loops the tail back to HEAD with zero NULLs." />
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex rounded-xl bg-white border border-slate-200 p-1">
                            {[
                                { id: 'singly', label: 'Singly [data | next]' },
                                { id: 'doubly', label: 'Doubly [prev | data | next]' },
                                { id: 'circular', label: 'Circular (Endless Loop)' }
                            ].map(f => (
                                <button
                                    key={f.id}
                                    type="button"
                                    onClick={() => { setFlavor(f.id); setIsLooping(false); setWalkIdx(0); }}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                                        flavor === f.id ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                                    }`}
                                >
                                    {f.label}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-2">
                            {flavor === 'doubly' && (
                                <>
                                    <button type="button" onClick={() => setWalkIdx(i => Math.max(0, i - 1))} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer">
                                        ← Walk Backward
                                    </button>
                                    <button type="button" onClick={() => setWalkIdx(i => Math.min(flavorItems.length - 1, i + 1))} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                                        Walk Forward →
                                    </button>
                                </>
                            )}
                            {flavor === 'circular' && (
                                <button type="button" onClick={() => setIsLooping(v => !v)} className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-purple-600 text-white hover:bg-purple-700 cursor-pointer">
                                    <Play size={13} />
                                    <span>{isLooping ? 'Stop Loop' : 'Round-Robin Loop'}</span>
                                </button>
                            )}
                        </div>
                    </div>

                    <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-wrap items-center justify-center gap-2 min-h-[120px]">
                        {flavorItems.map((val, idx) => {
                            const active = walkIdx === idx;
                            return (
                                <React.Fragment key={idx}>
                                    <div className={`rounded-2xl border-2 overflow-hidden font-mono flex items-center transition-all ${
                                        active ? 'border-blue-600 ring-4 ring-blue-200 scale-105' : 'border-slate-300 bg-white'
                                    }`}>
                                        {flavor === 'doubly' && (
                                            <div className="px-2 py-2 bg-slate-100 text-[10px] text-slate-600 border-r border-slate-200">prev</div>
                                        )}
                                        <div className={`px-3.5 py-2 text-sm font-extrabold ${active ? 'bg-blue-600 text-white' : 'bg-white text-slate-900'}`}>
                                            {val}
                                        </div>
                                        <div className="px-2 py-2 bg-slate-100 text-[10px] text-blue-700 border-l border-slate-200">next</div>
                                    </div>
                                    {idx < flavorItems.length - 1 && (
                                        flavor === 'doubly'
                                            ? <ArrowLeftRight size={16} className="text-blue-600 shrink-0" />
                                            : <ArrowRight size={16} className="text-blue-600 shrink-0" />
                                    )}
                                </React.Fragment>
                            );
                        })}

                        {flavor === 'circular' ? (
                            <span className="px-3 py-1.5 rounded-xl bg-purple-100 text-purple-900 border border-purple-300 font-mono text-xs font-extrabold">
                                ↩ Loops back to HEAD (10)!
                            </span>
                        ) : (
                            <>
                                <ArrowRight size={16} className="text-slate-400 shrink-0" />
                                <span className="px-2.5 py-1 rounded-lg bg-slate-200 text-slate-700 font-mono text-xs font-bold">NULL</span>
                            </>
                        )}
                    </div>

                    <ReferenceCodeCard
                        title={`Reference Code: ${flavor.charAt(0).toUpperCase() + flavor.slice(1)} Linked List`}
                        badge={flavor}
                        snippets={getSection3Snippets()}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                    />
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                CHECK YOUR UNDERSTANDING: 3-QUESTION MINI-QUIZ
               ═════════════════════════════════════════════════════════════ */}
            <div className="pt-5 border-t border-slate-200/80 space-y-3">
                <div className="flex items-center justify-between">
                    <h4 className="text-xs font-extrabold uppercase tracking-wider text-slate-700 flex items-center gap-1.5">
                        <CheckCircle2 size={14} className="text-emerald-600" />
                        Check Your Understanding
                    </h4>
                    {Object.keys(quizAnswers).length > 0 && (
                        <button
                            type="button"
                            onClick={() => setQuizAnswers({})}
                            className="text-[11px] font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
                        >
                            Reset Quiz
                        </button>
                    )}
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {QUIZ_QUESTIONS.map((q, qIdx) => {
                        const chosen = quizAnswers[q.id];
                        const isAnswered = chosen !== undefined;
                        const isCorrect = chosen === q.correctIndex;
                        return (
                            <div key={q.id} className="p-4 rounded-2xl bg-slate-50 border border-slate-200/80 space-y-2.5">
                                <div className="text-xs font-bold text-slate-900">
                                    Q{qIdx + 1}. {q.question}
                                </div>
                                <div className="space-y-1.5">
                                    {q.options.map((opt, optIdx) => {
                                        const selected = chosen === optIdx;
                                        const rightOpt = optIdx === q.correctIndex;
                                        let btnStyle = 'bg-white border-slate-200 text-slate-700 hover:bg-slate-100';
                                        if (isAnswered) {
                                            if (rightOpt) btnStyle = 'bg-emerald-50 border-emerald-400 text-emerald-900 font-bold';
                                            else if (selected) btnStyle = 'bg-rose-50 border-rose-300 text-rose-800';
                                        }
                                        return (
                                            <button
                                                key={optIdx}
                                                type="button"
                                                onClick={() => setQuizAnswers(prev => ({ ...prev, [q.id]: optIdx }))}
                                                className={`w-full text-left px-3 py-2 rounded-xl border text-xs transition-all cursor-pointer flex items-center justify-between gap-2 ${btnStyle}`}
                                            >
                                                <span>{opt}</span>
                                                {isAnswered && rightOpt && <CheckCircle2 size={14} className="text-emerald-600 shrink-0" />}
                                                {isAnswered && selected && !rightOpt && <XCircle size={14} className="text-rose-500 shrink-0" />}
                                            </button>
                                        );
                                    })}
                                </div>
                                {isAnswered && (
                                    <div className={`p-2.5 rounded-xl text-[11px] leading-snug ${
                                        isCorrect ? 'bg-emerald-100/70 text-emerald-900' : 'bg-amber-50 text-amber-900 border border-amber-200'
                                    }`}>
                                        <strong>{isCorrect ? 'Spot on!' : 'Not quite:'}</strong> {q.explanation}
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
