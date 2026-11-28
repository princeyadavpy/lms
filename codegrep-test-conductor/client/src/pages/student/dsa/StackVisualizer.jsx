import React, { useState, useEffect } from 'react';
import {
    AlertTriangle,
    ArrowDown,
    ArrowLeft,
    ArrowRight,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Eye,
    Globe,
    HelpCircle,
    Layers,
    Play,
    Plus,
    RotateCcw,
    SkipForward,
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
    { id: 1, title: 'The Stack Playground', subtitle: 'Last-In, First-Out — Like Plates', icon: Layers, badge: '1 of 3' },
    { id: 2, title: 'Under the Hood', subtitle: 'Array Stack vs. Linked-List Stack', icon: Terminal, badge: '2 of 3' },
    { id: 3, title: 'Real-World Stack Magic', subtitle: 'Balanced Brackets & Undo/Back', icon: Sparkles, badge: '3 of 3' }
];

const BRACKET_MATCH = { ')': '(', ']': '[', '}': '{' };

const QUIZ_QUESTIONS = [
    {
        id: 'q1',
        question: 'If you push 10, then 20, then 30 onto an empty Stack and call pop() once, which value comes off?',
        options: ['10', '20', '30', 'All of them'],
        correctIndex: 2,
        explanation: 'Stacks are LIFO (Last-In, First-Out). Since 30 was pushed last onto the top, 30 is the first to be popped.'
    },
    {
        id: 'q2',
        question: 'What is the value of the top index when an Array-based Stack is completely empty?',
        options: ['0', '-1', '1', 'capacity'],
        correctIndex: 1,
        explanation: 'Index 0 holds the first element, so top == -1 is used to indicate an empty stack (Stack Underflow if you pop!).'
    },
    {
        id: 'q3',
        question: 'Why does a Linked-List Stack avoid hitting a fixed Stack Overflow?',
        options: [
            'Because it deletes old items automatically',
            'Because each push() dynamically allocates a new node on the Heap until RAM runs out',
            'Because it uses O(N²) loops',
            'Because it has no top pointer'
        ],
        correctIndex: 1,
        explanation: 'Unlike a fixed-size array, a Linked-List Stack creates new nodes dynamically (newNode->next = top; top = newNode).'
    }
];

export default function StackVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [showAllSections, setShowAllSections] = useState(false);
    const [codeLang, setCodeLang] = useState('cpp');

    // ── SECTION 1: STACK PLAYGROUND ──────────────────────────────────────
    const [capacity, setCapacity] = useState(5);
    const [stack1, setStack1] = useState(['10', '20']);
    const [customInput, setCustomInput] = useState('');
    const [peekGlow, setPeekGlow] = useState(false);
    const [sec1Alert, setSec1Alert] = useState(null); // { type: 'overflow'|'underflow'|'ok', text }
    const [sec1Op, setSec1Op] = useState('push'); // 'push' | 'pop' | 'peek' | 'overflow' | 'underflow'

    const handlePush1 = (valOverride) => {
        const val = (valOverride ?? customInput).trim() || String(Math.floor(Math.random() * 80) + 10);
        if (stack1.length >= capacity) {
            setSec1Op('overflow');
            setSec1Alert({ type: 'overflow', text: `STACK OVERFLOW! Tube is Full (top == ${capacity - 1}). Cannot push "${val}"!` });
            onLog?.(`Stack Overflow! Capacity ${capacity} reached.`);
            return;
        }
        setStack1(prev => [...prev, val]);
        setCustomInput('');
        setPeekGlow(false);
        setSec1Op('push');
        setSec1Alert({ type: 'ok', text: `push("${val}"): Dropped onto slot [${stack1.length}]. top moved to ${stack1.length} (O(1)).` });
        onLog?.(`Stack push("${val}") -> top = ${stack1.length}.`);
    };

    const handlePop1 = () => {
        if (stack1.length === 0) {
            setSec1Op('underflow');
            setSec1Alert({ type: 'underflow', text: 'STACK UNDERFLOW! Nothing Left to Pop (top == -1)!' });
            onLog?.('Stack Underflow! Empty stack.');
            return;
        }
        const popped = stack1[stack1.length - 1];
        setStack1(prev => prev.slice(0, -1));
        setPeekGlow(false);
        setSec1Op('pop');
        setSec1Alert({ type: 'ok', text: `pop() -> "${popped}": Lifted top plate off! top dropped to ${stack1.length - 2}.` });
        onLog?.(`Stack pop() -> "${popped}".`);
    };

    const handlePeek1 = () => {
        if (stack1.length === 0) {
            setSec1Op('underflow');
            setSec1Alert({ type: 'underflow', text: 'STACK UNDERFLOW! Stack is empty (top == -1), nothing to peek!' });
            return;
        }
        setPeekGlow(true);
        setSec1Op('peek');
        setSec1Alert({ type: 'ok', text: `peek() -> "${stack1[stack1.length - 1]}": Looked at top without removing it!` });
        setTimeout(() => setPeekGlow(false), 1200);
    };

    const getSection1Snippets = () => {
        if (sec1Op === 'pop') {
            return {
                cpp: `// pop(): Lift top item off in O(1)\nif (top == -1) { cout << "Stack Underflow!"; }\nelse { val = arr[top--]; } // Returns top & lowers top by 1`,
                python: `# pop(): Lift top item off in O(1)\nif len(stack) == 0:\n    print("Stack Underflow!")\nelse:\n    val = stack.pop()  # Removes & returns top`,
                js: `// pop(): Lift top item off in O(1)\nif (stack.length === 0) console.log("Stack Underflow!");\nelse { const val = stack.pop(); }`
            };
        }
        if (sec1Op === 'peek') {
            return {
                cpp: `// peek(): Look at top without removing in O(1)\nif (top != -1) cout << arr[top]; // Just reads arr[top]`,
                python: `# peek(): Look at top without removing in O(1)\nif stack: print(stack[-1])`,
                js: `// peek(): Look at top without removing in O(1)\nif (stack.length > 0) console.log(stack[stack.length - 1]);`
            };
        }
        return {
            cpp: `// push(val): Drop item onto top in O(1)\nif (top == MAX - 1) { cout << "Stack Overflow!"; }\nelse { arr[++top] = val; } // Moves top up & stores val`,
            python: `# push(val): Drop item onto top in O(1)\nif len(stack) >= MAX:\n    print("Stack Overflow!")\nelse:\n    stack.append(val)`,
            js: `// push(val): Drop item onto top in O(1)\nif (stack.length >= MAX) console.log("Stack Overflow!");\nelse stack.push(val);`
        };
    };

    // ── SECTION 2: UNDER THE HOOD (ARRAY VS LINKED LIST) ─────────────────
    const [implMode, setImplMode] = useState('array'); // 'array' | 'linked'
    const [hoodStack, setHoodStack] = useState([10, 20, 30]);
    const [hoodNote, setHoodNote] = useState('Toggle between Array (fixed 5 slots) and Linked-List (dynamic nodes) while pushing/popping!');

    const handleHoodPush = () => {
        const nextVal = (hoodStack.length + 1) * 10;
        if (implMode === 'array' && hoodStack.length >= 5) {
            setHoodNote('Array Overflow! Fixed 5-slot array is full. Switch to Linked-List mode to keep growing dynamically!');
            return;
        }
        if (implMode === 'linked' && hoodStack.length >= 7) {
            setHoodNote('Demo capped at 7 nodes for readability — in real RAM, Linked-List Stack grows until RAM is full!');
            return;
        }
        setHoodStack(prev => [...prev, nextVal]);
        setHoodNote(
            implMode === 'array'
                ? `Array push(${nextVal}): Placed in arr[${hoodStack.length}], top = ${hoodStack.length}.`
                : `Linked push(${nextVal}): Created newNode(${nextVal}) -> next = oldTop, updated top pointer!`
        );
    };

    const handleHoodPop = () => {
        if (hoodStack.length === 0) {
            setHoodNote('Stack is empty! Nothing left to pop.');
            return;
        }
        const popped = hoodStack[hoodStack.length - 1];
        setHoodStack(prev => prev.slice(0, -1));
        setHoodNote(
            implMode === 'array'
                ? `Array pop() -> ${popped}: Decremented top index to ${hoodStack.length - 2}.`
                : `Linked pop() -> ${popped}: Moved top = top->next and freed old node.`
        );
    };

    const getSection2Snippets = () => {
        if (implMode === 'linked') {
            return {
                cpp: `struct Node { int data; Node* next; };\nNode* top = nullptr;\nvoid push(int val) {\n    Node* n = new Node{val, top}; // Point to old top\n    top = n;                      // New node becomes top!\n}`,
                python: `class Node:\n    def __init__(self, data, next=None):\n        self.data, self.next = data, next\n\ntop = Node(val, top)  # New node points to old top!`,
                js: `// Linked-List Stack: dynamic, no fixed capacity\nlet top = null;\nfunction push(val) {\n    top = { data: val, next: top }; // O(1) prepend\n}`
            };
        }
        return {
            cpp: `int arr[5]; // Fixed 5 contiguous slots\nint top = ${hoodStack.length - 1};\nvoid push(int val) {\n    if (top < 4) arr[++top] = val; // O(1), zero pointer overhead\n}`,
            python: `# Fixed-capacity Array simulation:\narr = [None] * 5\ntop = ${hoodStack.length - 1}\n# arr[top + 1] = val if top < 4 else Overflow`,
            js: `// Fixed-capacity Array Stack:\nconst arr = new Array(5);\nlet top = ${hoodStack.length - 1};\n// arr[++top] = val (fast, zero pointer overhead)`
        };
    };

    // ── SECTION 3: REAL-WORLD STACK MAGIC ────────────────────────────────
    const [magicTab, setMagicTab] = useState('brackets'); // 'brackets' | 'history'
    const [bracketStr, setBracketStr] = useState('{[()]}');
    const [bracketStepIdx, setBracketStepIdx] = useState(-1);
    const [bracketStack, setBracketStack] = useState([]);
    const [bracketStatus, setBracketStatus] = useState(null); // null | { ok: bool, msg: string }
    const [autoBracket, setAutoBracket] = useState(false);

    const resetBrackets = (newStr = bracketStr) => {
        setAutoBracket(false);
        setBracketStr(newStr);
        setBracketStepIdx(-1);
        setBracketStack([]);
        setBracketStatus(null);
    };

    const stepBrackets = () => {
        if (bracketStatus && !bracketStatus.ok) return;
        const nextIdx = bracketStepIdx + 1;
        if (nextIdx >= bracketStr.length) {
            setAutoBracket(false);
            if (bracketStack.length === 0) {
                setBracketStatus({ ok: true, msg: 'Balanced! Stack is completely empty at the end.' });
            } else {
                setBracketStatus({ ok: false, msg: `Unbalanced! "${bracketStack.join('')}" left unclosed on the stack.` });
            }
            return;
        }

        const ch = bracketStr[nextIdx];
        setBracketStepIdx(nextIdx);
        if ('([{'.includes(ch)) {
            setBracketStack(prev => [...prev, ch]);
            setBracketStatus({ ok: true, msg: `Read '${ch}' -> Opening bracket! Pushed onto stack.` });
        } else if (')]}'.includes(ch)) {
            const topCh = bracketStack[bracketStack.length - 1];
            if (!topCh || topCh !== BRACKET_MATCH[ch]) {
                setAutoBracket(false);
                setBracketStatus({
                    ok: false,
                    msg: `Mismatch Detected! Read '${ch}', expected '${topCh ? Object.keys(BRACKET_MATCH).find(k => BRACKET_MATCH[k] === topCh) : 'opening bracket'}', but stack top was '${topCh || 'EMPTY'}'.`
                });
            } else {
                setBracketStack(prev => prev.slice(0, -1));
                setBracketStatus({ ok: true, msg: `Read '${ch}' -> Matches top '${topCh}'! Popped '${topCh}' off stack.` });
            }
        }
    };

    useEffect(() => {
        if (!autoBracket) return;
        const t = setInterval(() => {
            stepBrackets();
        }, 700);
        return () => clearInterval(t);
    });

    // Demo B: Browser Back / Undo
    const [historyStack, setHistoryStack] = useState(['Home', 'DSA Course']);
    const [historyMsg, setHistoryMsg] = useState('Click a page to visit (push), or click Back / Undo (pop)!');

    const visitPage = (page) => {
        if (historyStack.length >= 6) return;
        setHistoryStack(prev => [...prev, page]);
        setHistoryMsg(`Visited "${page}" -> Pushed onto History Stack.`);
    };

    const goBack = () => {
        if (historyStack.length <= 1) {
            setHistoryMsg('Already at the starting page ("Home") — nothing earlier to go back to!');
            return;
        }
        const popped = historyStack[historyStack.length - 1];
        const prevPage = historyStack[historyStack.length - 2];
        setHistoryStack(prev => prev.slice(0, -1));
        setHistoryMsg(`Clicked Back! Popped "${popped}" -> Returned to "${prevPage}".`);
    };

    const getSection3Snippets = () => {
        if (magicTab === 'history') {
            return {
                cpp: `stack<string> history;\nhistory.push("Home");\nhistory.push("DSA Course");\nhistory.pop(); // Browser Back returns to "Home"!`,
                python: `history = ["Home"]\nhistory.append("DSA Course")  # Visit page\nhistory.pop()                 # Back button -> "Home"`,
                js: `const history = ["Home"];\nhistory.push("DSA Course"); // Visit page\nhistory.pop();              // Back / Ctrl+Z Undo!`
            };
        }
        return {
            cpp: `stack<char> st;\nfor (char ch : "${bracketStr}") {\n    if (ch == '(' || ch == '[' || ch == '{') st.push(ch);\n    else if (st.empty() || !matches(st.top(), ch)) return false;\n    else st.pop();\n}\nreturn st.empty();`,
            python: `st = []\nfor ch in "${bracketStr}":\n    if ch in "([{": st.append(ch)\n    elif not st or st[-1] != match[ch]: return False\n    else: st.pop()\nreturn len(st) == 0`,
            js: `const st = [];\nfor (const ch of "${bracketStr}") {\n    if ("([{".includes(ch)) st.push(ch);\n    else if (!st.length || st.pop() !== match[ch]) return false;\n}\nreturn st.length === 0;`
        };
    };

    // ── QUIZ STATE ───────────────────────────────────────────────────────
    const [quizAnswers, setQuizAnswers] = useState({});
    const visibleSections = showAllSections ? [1, 2, 3] : [activeSection];

    return (
        <div className="bg-white rounded-2xl border border-slate-200/90 shadow-xs p-5 space-y-6">
            {/* ── TOP-LEVEL SECTION SELECTOR ──────────────────────────────── */}
            <div className="space-y-3 pb-5 border-b border-slate-200/80">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-700 bg-blue-50 px-2.5 py-0.5 rounded-full border border-blue-200">
                            Module 2.1 Interactive Visualizations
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
                SECTION 1: THE STACK PLAYGROUND
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(1) && (
                <section className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 1 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">The Stack Playground: LIFO, top Pointer, Overflow &amp; Underflow</h3>
                        </div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                            <JargonTip term="LIFO" meaning="Last-In, First-Out: the newest item placed on top is always the first one removed." />
                            <JargonTip term="top Index" meaning="Tracks the position of the topmost item (-1 when empty)." />
                            <JargonTip term="Stack Overflow" meaning="Trying to push onto a stack that is already at max capacity." />
                            <JargonTip term="Stack Underflow" meaning="Trying to pop or peek from an empty stack (top == -1)." />
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                                <input
                                    type="text"
                                    maxLength={6}
                                    value={customInput}
                                    onChange={e => setCustomInput(e.target.value)}
                                    onKeyDown={e => e.key === 'Enter' && handlePush1()}
                                    placeholder="Val / Emoji"
                                    className="w-24 px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white font-mono text-xs"
                                />
                                <button type="button" onClick={() => handlePush1()} className="flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer">
                                    <Plus size={13} />
                                    <span>push() (O(1))</span>
                                </button>
                                <button type="button" onClick={handlePop1} className="flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-rose-600 text-white hover:bg-rose-700 cursor-pointer">
                                    <Trash2 size={13} />
                                    <span>pop() (O(1))</span>
                                </button>
                                <button type="button" onClick={handlePeek1} className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-800 border border-slate-300 hover:bg-slate-100 cursor-pointer">
                                    <Eye size={13} />
                                    <span>peek()</span>
                                </button>
                                <button type="button" onClick={() => { setStack1([]); setSec1Alert(null); }} className="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer">
                                    Clear
                                </button>
                            </div>

                            <div className="flex items-center gap-1.5 text-xs font-mono">
                                <span className="text-slate-600 font-bold">Max Capacity:</span>
                                {[4, 5, 6].map(cap => (
                                    <button
                                        key={cap}
                                        type="button"
                                        onClick={() => { setCapacity(cap); setStack1(p => p.slice(0, cap)); setSec1Alert(null); }}
                                        className={`px-2.5 py-1 rounded-lg font-bold border cursor-pointer ${
                                            capacity === cap ? 'bg-blue-600 text-white border-blue-700' : 'bg-white text-slate-700 border-slate-200'
                                        }`}
                                    >
                                        {cap}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5 text-xs">
                            <span className="text-[11px] font-bold text-slate-500">Quick Push:</span>
                            {['10', '20', '30', '40', '🍽️'].map(v => (
                                <button
                                    key={v}
                                    type="button"
                                    onClick={() => handlePush1(v)}
                                    className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 font-mono font-bold text-xs cursor-pointer"
                                >
                                    + {v}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Glass Cylinder Tube */}
                    <div className="p-5 rounded-2xl border border-slate-200 bg-gradient-to-b from-slate-50 to-slate-100/70 flex flex-col items-center gap-3">
                        <div className="flex items-center gap-2 text-xs font-mono font-bold text-slate-600">
                            <ArrowDown size={14} className="text-blue-600 animate-bounce" />
                            <span>top = {stack1.length - 1} {stack1.length === 0 ? '(Empty Floor)' : ''} | Size = {stack1.length} / {capacity}</span>
                        </div>

                        <div className={`w-72 border-x-4 border-b-4 rounded-b-2xl bg-white/90 p-2.5 flex flex-col-reverse gap-2 min-h-[210px] transition-all ${
                            sec1Alert?.type === 'overflow' ? 'border-rose-500 ring-4 ring-rose-200' : sec1Alert?.type === 'underflow' ? 'border-amber-500 ring-4 ring-amber-200' : 'border-slate-800'
                        }`}>
                            {stack1.length === 0 ? (
                                <div className="h-40 flex flex-col items-center justify-center text-slate-400 font-mono text-xs">
                                    <span>[ Empty Floor ]</span>
                                    <span className="text-[10px]">top == -1</span>
                                </div>
                            ) : (
                                stack1.map((val, idx) => {
                                    const isTop = idx === stack1.length - 1;
                                    return (
                                        <div
                                            key={idx}
                                            className={`h-10 rounded-xl px-3 flex items-center justify-between font-mono font-bold transition-all ${
                                                isTop && peekGlow
                                                    ? 'bg-emerald-500 text-white scale-105 ring-4 ring-emerald-200'
                                                    : isTop
                                                    ? 'bg-slate-900 text-white border-2 border-blue-400'
                                                    : 'bg-slate-100 text-slate-800 border border-slate-200'
                                            }`}
                                        >
                                            <div className="flex items-center gap-2">
                                                {isTop && <span className="px-1.5 py-0.5 rounded bg-blue-500 text-[9px] font-black uppercase">top →</span>}
                                                <span className="text-sm">{val}</span>
                                            </div>
                                            <span className="text-[10px] opacity-70">[{idx}]</span>
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>

                    {sec1Alert && (
                        <div className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                            sec1Alert.type === 'overflow'
                                ? 'bg-rose-50 border-rose-300 text-rose-900'
                                : sec1Alert.type === 'underflow'
                                ? 'bg-amber-50 border-amber-300 text-amber-950'
                                : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        }`}>
                            {sec1Alert.type === 'ok' ? <Sparkles size={15} className="shrink-0" /> : <AlertTriangle size={15} className="shrink-0" />}
                            <span>{sec1Alert.text}</span>
                        </div>
                    )}

                    <ReferenceCodeCard
                        title="Reference Code: Stack Operations"
                        badge={sec1Op}
                        snippets={getSection1Snippets()}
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
                                <span>Next Visualization: Under the Hood</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 2: UNDER THE HOOD (ARRAY VS LINKED LIST)
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(2) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 2 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Under the Hood: Array Stack vs. Linked-List Stack</h3>
                        </div>
                        <JargonTip term="Amortized O(1)" meaning="Average O(1) time per push even when dynamic arrays occasionally resize." />
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                        <div className="inline-flex rounded-xl bg-white border border-slate-200 p-1">
                            <button
                                type="button"
                                onClick={() => setImplMode('array')}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                                    implMode === 'array' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                                }`}
                            >
                                Array Implementation (Fixed 5)
                            </button>
                            <button
                                type="button"
                                onClick={() => setImplMode('linked')}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                                    implMode === 'linked' ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                                }`}
                            >
                                Linked-List Implementation (Dynamic)
                            </button>
                        </div>

                        <div className="flex items-center gap-2">
                            <button type="button" onClick={handleHoodPush} className="px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                                + push({(hoodStack.length + 1) * 10})
                            </button>
                            <button type="button" onClick={handleHoodPop} className="px-3.5 py-2 rounded-xl text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 cursor-pointer">
                                pop()
                            </button>
                        </div>
                    </div>

                    <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                        {implMode === 'array' ? (
                            <div className="space-y-2">
                                <div className="text-xs font-mono font-bold text-slate-700">
                                    top = {hoodStack.length - 1} (Contiguous array slots arr[0..4])
                                </div>
                                <div className="grid grid-cols-5 gap-2">
                                    {Array.from({ length: 5 }).map((_, i) => {
                                        const hasVal = i < hoodStack.length;
                                        const isTop = i === hoodStack.length - 1;
                                        return (
                                            <div key={i} className={`p-3 rounded-xl border-2 text-center font-mono ${
                                                isTop ? 'bg-slate-900 text-white border-blue-500' : hasVal ? 'bg-white border-slate-300 text-slate-800' : 'bg-slate-100 border-dashed border-slate-300 text-slate-400'
                                            }`}>
                                                <div className="text-[9px] opacity-75">arr[{i}]</div>
                                                <div className="text-sm font-extrabold">{hasVal ? hoodStack[i] : '—'}</div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        ) : (
                            <div className="space-y-2">
                                <div className="text-xs font-mono font-bold text-slate-700">
                                    top (head) points to newest node (grows dynamically!)
                                </div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <span className="px-2.5 py-1 rounded-lg bg-blue-600 text-white font-mono text-xs font-bold">top →</span>
                                    {[...hoodStack].reverse().map((val, idx) => (
                                        <React.Fragment key={idx}>
                                            <div className={`px-3 py-2 rounded-xl border-2 font-mono text-xs font-bold ${
                                                idx === 0 ? 'bg-slate-900 text-white border-blue-400' : 'bg-white border-cyan-500 text-slate-800'
                                            }`}>
                                                {val} | next
                                            </div>
                                            <ArrowRight size={14} className="text-cyan-600 shrink-0" />
                                        </React.Fragment>
                                    ))}
                                    <span className="text-xs font-mono text-slate-400">NULL</span>
                                </div>
                            </div>
                        )}
                    </div>

                    <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
                        <Sparkles size={15} className="shrink-0 mt-0.5 text-blue-600" />
                        <span>{hoodNote}</span>
                    </div>

                    <ReferenceCodeCard
                        title={`Reference Code: ${implMode === 'array' ? 'Array-Backed Stack' : 'Linked-List Stack'}`}
                        badge={implMode}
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
                                <span>Next Visualization: Real-World Stack Magic</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 3: REAL-WORLD STACK MAGIC
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(3) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 3 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Real-World Stack Magic: Balanced Brackets &amp; Browser Back/Undo</h3>
                        </div>

                        <div className="inline-flex rounded-xl bg-slate-100 p-1">
                            <button
                                type="button"
                                onClick={() => setMagicTab('brackets')}
                                className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                                    magicTab === 'brackets' ? 'bg-slate-900 text-white' : 'text-slate-600'
                                }`}
                            >
                                Demo A: Balanced Brackets
                            </button>
                            <button
                                type="button"
                                onClick={() => setMagicTab('history')}
                                className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                                    magicTab === 'history' ? 'bg-slate-900 text-white' : 'text-slate-600'
                                }`}
                            >
                                Demo B: Browser Back / Undo
                            </button>
                        </div>
                    </div>

                    {magicTab === 'brackets' ? (
                        <div className="space-y-4">
                            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="text-xs font-bold text-slate-700 mr-1">Presets:</span>
                                    {['{[()]}', '{[(])}', '((()))', '())'].map(p => (
                                        <button
                                            key={p}
                                            type="button"
                                            onClick={() => resetBrackets(p)}
                                            className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold border cursor-pointer ${
                                                bracketStr === p ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'
                                            }`}
                                        >
                                            {p}
                                        </button>
                                    ))}
                                </div>

                                <div className="flex items-center gap-2">
                                    <button type="button" onClick={stepBrackets} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                                        <SkipForward size={13} />
                                        <span>Step Forward</span>
                                    </button>
                                    <button type="button" onClick={() => setAutoBracket(v => !v)} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer">
                                        <Play size={13} />
                                        <span>{autoBracket ? 'Pause' : 'Auto-Run'}</span>
                                    </button>
                                    <button type="button" onClick={() => resetBrackets(bracketStr)} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer">
                                        <RotateCcw size={14} />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center p-4 rounded-2xl border border-slate-200 bg-slate-50/50">
                                <div className="space-y-2">
                                    <div className="text-xs font-extrabold text-slate-800">Input Bracket String:</div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {bracketStr.split('').map((ch, idx) => (
                                            <div key={idx} className={`w-10 h-10 rounded-xl border font-mono text-base font-extrabold flex items-center justify-center ${
                                                bracketStepIdx === idx ? 'bg-blue-600 text-white border-blue-700 scale-110' : idx < bracketStepIdx ? 'bg-slate-200 text-slate-500 border-slate-300' : 'bg-white text-slate-900 border-slate-300'
                                            }`}>
                                                {ch}
                                            </div>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <div className="text-xs font-extrabold text-slate-800">Bracket Stack:</div>
                                    <div className="flex items-center gap-1.5 min-h-[44px] p-2 rounded-xl bg-white border border-slate-200">
                                        {bracketStack.length === 0 ? (
                                            <span className="text-xs font-mono text-slate-400">[ Empty Stack ]</span>
                                        ) : bracketStack.map((ch, i) => (
                                            <div key={i} className={`px-3 py-1.5 rounded-lg font-mono text-sm font-extrabold ${
                                                i === bracketStack.length - 1 ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-800'
                                            }`}>
                                                {ch}
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>

                            {bracketStatus && (
                                <div className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                                    bracketStatus.ok ? 'bg-emerald-50 border-emerald-200 text-emerald-950' : 'bg-rose-50 border-rose-300 text-rose-900'
                                }`}>
                                    {bracketStatus.ok ? <CheckCircle2 size={15} className="text-emerald-600 shrink-0" /> : <XCircle size={15} className="text-rose-600 shrink-0" />}
                                    <span>{bracketStatus.msg}</span>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="space-y-4">
                            <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-2">
                                    {['Modules', 'Visualizer', 'Quiz', 'Profile'].map(p => (
                                        <button
                                            key={p}
                                            type="button"
                                            onClick={() => visitPage(p)}
                                            className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer"
                                        >
                                            <Globe size={12} className="text-blue-600" />
                                            <span>Visit &quot;{p}&quot;</span>
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={goBack}
                                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
                                >
                                    <ArrowLeft size={13} />
                                    <span>Back / Ctrl+Z Undo (Pop)</span>
                                </button>
                            </div>

                            <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2">
                                <div className="text-xs font-mono font-bold text-slate-600">Browser History Stack (Current Page is on Top):</div>
                                <div className="flex flex-wrap items-center gap-2">
                                    {historyStack.map((page, idx) => (
                                        <div key={idx} className={`px-3.5 py-2 rounded-xl border text-xs font-bold ${
                                            idx === historyStack.length - 1 ? 'bg-blue-600 text-white border-blue-700 shadow-xs' : 'bg-white text-slate-700 border-slate-200'
                                        }`}>
                                            {page} {idx === historyStack.length - 1 ? '(Current)' : ''}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900">{historyMsg}</div>
                        </div>
                    )}

                    <ReferenceCodeCard
                        title={magicTab === 'brackets' ? 'Reference Code: Balanced Brackets' : 'Reference Code: Browser Back / Undo'}
                        badge={magicTab === 'brackets' ? 'LIFO Match' : 'History Stack'}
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
