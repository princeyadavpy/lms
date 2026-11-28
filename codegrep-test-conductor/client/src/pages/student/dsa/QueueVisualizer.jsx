import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowLeft,
    ArrowRight,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Eye,
    HelpCircle,
    Layers,
    Plus,
    Printer,
    RefreshCw,
    RotateCcw,
    Sparkles,
    Terminal,
    Trash2,
    Users,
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
    { id: 1, title: 'The Ticket Counter Line', subtitle: 'FIFO — front & rear Pointers', icon: Users, badge: '1 of 3' },
    { id: 2, title: 'Wasted-Seat Trap & Circular Queue', subtitle: 'Why rear = (rear + 1) % size Works', icon: RefreshCw, badge: '2 of 3' },
    { id: 3, title: 'Special Queues & Real-World', subtitle: 'Deque, Priority Queue & Printer', icon: Printer, badge: '3 of 3' }
];

const QUIZ_QUESTIONS = [
    {
        id: 'q1',
        question: 'If you enqueue 10, then 20, then 30 into an empty Queue and call dequeue() once, which value leaves first?',
        options: ['10', '20', '30', 'None'],
        correctIndex: 0,
        explanation: 'Queues are FIFO (First-In, First-Out). Since 10 joined first at the front, 10 is served first.'
    },
    {
        id: 'q2',
        question: 'In a 5-slot Circular Queue where rear = 4 and slot [0] is empty, what index does (rear + 1) % 5 wrap to?',
        options: ['5', '4', '0', '1'],
        correctIndex: 2,
        explanation: '(4 + 1) % 5 = 5 % 5 = 0! Modulo arithmetic wraps rear smoothly back to index 0.'
    },
    {
        id: 'q3',
        question: 'In a Priority Queue (Emergency Room), if Routine (Priority 3) arrives before Emergency (Priority 1), who is served first?',
        options: [
            'Routine (Priority 3) because they arrived first',
            'Emergency (Priority 1) because higher-priority items jump to the front',
            'Both at the same time',
            'Neither'
        ],
        correctIndex: 1,
        explanation: 'A Priority Queue always dequeues the highest-priority (lowest urgency number) item first, regardless of arrival time.'
    }
];

export default function QueueVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [showAllSections, setShowAllSections] = useState(false);
    const [codeLang, setCodeLang] = useState('cpp');

    // ── SECTION 1: TICKET COUNTER LINE ───────────────────────────────────
    const [line, setLine] = useState(['10', '20']);
    const [customVal, setCustomVal] = useState('');
    const [peekGlow, setPeekGlow] = useState(false);
    const [sec1Alert, setSec1Alert] = useState(null);
    const [sec1Op, setSec1Op] = useState('enqueue');

    const handleEnqueue1 = (valOverride) => {
        const val = (valOverride ?? customVal).trim() || String(Math.floor(Math.random() * 80) + 10);
        if (line.length >= 5) {
            setSec1Op('overflow');
            setSec1Alert({ type: 'overflow', text: `QUEUE OVERFLOW! Line is Full (5/5). Cannot enqueue "${val}"!` });
            return;
        }
        setLine(prev => [...prev, val]);
        setCustomVal('');
        setPeekGlow(false);
        setSec1Op('enqueue');
        setSec1Alert({ type: 'ok', text: `enqueue("${val}"): Joined the back of the line at rear = ${line.length} (O(1)).` });
        onLog?.(`Queue enqueue("${val}").`);
    };

    const handleDequeue1 = () => {
        if (line.length === 0) {
            setSec1Op('underflow');
            setSec1Alert({ type: 'underflow', text: 'QUEUE UNDERFLOW! Nobody in Line to serve!' });
            return;
        }
        const served = line[0];
        setLine(prev => prev.slice(1));
        setPeekGlow(false);
        setSec1Op('dequeue');
        setSec1Alert({ type: 'ok', text: `dequeue() -> "${served}": Served the front person! Remaining items move forward.` });
        onLog?.(`Queue dequeue() -> "${served}".`);
    };

    const handlePeek1 = () => {
        if (line.length === 0) {
            setSec1Op('underflow');
            setSec1Alert({ type: 'underflow', text: 'QUEUE UNDERFLOW! Line is empty, nobody to peek!' });
            return;
        }
        setPeekGlow(true);
        setSec1Op('peek');
        setSec1Alert({ type: 'ok', text: `peek() -> "${line[0]}": Next person in line without removing them.` });
        setTimeout(() => setPeekGlow(false), 1200);
    };

    const getSection1Snippets = () => {
        if (sec1Op === 'dequeue') {
            return {
                cpp: `// dequeue(): Serve front person in O(1)\nif (isEmpty()) cout << "Queue Underflow!";\nelse { val = arr[front++]; }`,
                python: `from collections import deque\nq = deque(["10", "20"])\nif q: val = q.popleft()  # O(1) serve front!`,
                js: `// dequeue(): Remove from front\nif (q.length === 0) console.log("Queue Underflow!");\nelse { const val = q.shift(); }`
            };
        }
        if (sec1Op === 'peek') {
            return {
                cpp: `// peek(): Look at front without removing\nif (!isEmpty()) cout << arr[front];`,
                python: `if q: print(q[0])  # Peek at front`,
                js: `if (q.length > 0) console.log(q[0]); // Peek at front`
            };
        }
        return {
            cpp: `// enqueue(val): Join back of line in O(1)\nif (rear == MAX - 1) cout << "Queue Overflow!";\nelse { arr[++rear] = val; }`,
            python: `from collections import deque\nq = deque()\nq.append(val)  # O(1) join back!`,
            js: `// enqueue(val): Join back of line\nq.push(val);`
        };
    };

    // ── SECTION 2: WASTED-SEAT TRAP & CIRCULAR QUEUE ─────────────────────
    const [qMode, setQMode] = useState('linear'); // 'linear' | 'circular'
    const [slots, setSlots] = useState([null, null, null, 40, 50]);
    const [frontIdx, setFrontIdx] = useState(3);
    const [rearIdx, setRearIdx] = useState(4);
    const [trapNote, setTrapNote] = useState('Slots [0..2] are EMPTY, yet rear == 4! Try enqueue(60) in Linear mode vs. Circular mode.');
    const [modFormula, setModFormula] = useState('');

    const simulateTrap = () => {
        setSlots([null, null, null, 40, 50]);
        setFrontIdx(3);
        setRearIdx(4);
        setModFormula('');
        setTrapNote('Trap Ready: Filled 5 seats, then dequeued 10, 20, 30. Seats [0..2] are empty, front = 3, rear = 4!');
    };

    const handleTrapEnqueue60 = () => {
        if (qMode === 'linear') {
            if (rearIdx >= 4) {
                setTrapNote('FALSE OVERFLOW! 3 Empty Seats Wasted Behind front, yet rear == 4 blocks enqueue(60)!');
                setModFormula('');
                return;
            }
        } else {
            const nextRear = (rearIdx + 1) % 5;
            if (slots[nextRear] !== null) {
                setTrapNote('Circular Queue is genuinely full (all 5 seats occupied)!');
                return;
            }
            const nextVal = slots[0] === null ? 60 : slots[1] === null ? 70 : 80;
            setSlots(prev => prev.map((v, i) => (i === nextRear ? nextVal : v)));
            setRearIdx(nextRear);
            setModFormula(`(${rearIdx} + 1) % 5 = ${nextRear}`);
            setTrapNote(`Circular Wrap-Around! (${rearIdx} + 1) % 5 = ${nextRear} -> Placed ${nextVal} smoothly into empty slot [${nextRear}]!`);
            onLog?.(`Circular Queue wrapped (${rearIdx}+1)%5 = ${nextRear}.`);
        }
    };

    const getSection2Snippets = () => qMode === 'circular'
        ? {
            cpp: `// Circular Queue: wrap around with %\nint nextRear = (rear + 1) % 5;\nif (nextRear != front) {\n    rear = nextRear;\n    arr[rear] = 60; // Reuses empty slot [0]!\n}`,
            python: `# Circular Queue: wrap around with %\nnext_rear = (rear + 1) % 5\nif count < 5:\n    rear = next_rear\n    arr[rear] = 60  # Reuses empty slot [0]!`,
            js: `// Circular Queue: wrap around with %\nconst nextRear = (rear + 1) % 5;\nif (count < 5) {\n    rear = nextRear;\n    arr[rear] = 60; // Reuses empty slot [0]!\n}`
        }
        : {
            cpp: `// Linear Queue Bug (False Overflow):\nif (rear == 4) {\n    cout << "Queue Full!"; // Even when slots [0..2] are empty!\n}`,
            python: `# Linear array index check:\nif rear == 4:\n    print("False Overflow! Slots 0..2 wasted!")`,
            js: `// Linear Queue Bug (False Overflow):\nif (rear === 4) {\n    console.log("False Overflow! Slots 0..2 wasted!");\n}`
        };

    // ── SECTION 3: SPECIAL QUEUES & REAL-WORLD MAGIC ─────────────────────
    const [specialTab, setSpecialTab] = useState('deque'); // 'deque' | 'priority' | 'printer'
    const [dequeItems, setDequeItems] = useState([20, 30]);
    const [pqItems, setPqItems] = useState([
        { name: 'Routine Checkup', prio: 3 },
        { name: 'High Fever', prio: 2 }
    ]);
    const [pqMsg, setPqMsg] = useState('Add patients and click Serve Next — Priority 1 (Emergency) always goes first!');
    const [printJobs, setPrintJobs] = useState(['Doc1.pdf', 'Photo2.png']);
    const [printMsg, setPrintMsg] = useState('Jobs print strictly in First-Come, First-Served order.');

    const getSection3Snippets = () => {
        if (specialTab === 'priority') {
            return {
                cpp: `// Min-Heap Priority Queue (lower number = higher urgency)\npriority_queue<pair<int,string>, vector<...>, greater<>> er;\ner.push({3, "Routine"});\ner.push({1, "Emergency"});\ner.top(); // Serves "Emergency" (1) first!`,
                python: `import heapq\ner = []\nheapq.heappush(er, (3, "Routine"))\nheapq.heappush(er, (1, "Emergency"))\nheapq.heappop(er)  # Serves (1, "Emergency") first!`,
                js: `// Priority Queue serves lowest priority number first:\ner.sort((a, b) => a.prio - b.prio);\nconst nextPatient = er.shift(); // Highest urgency!`
            };
        }
        if (specialTab === 'printer') {
            return {
                cpp: `queue<string> printer;\nprinter.push("Doc1.pdf");\nprinter.push("Photo2.png");\nprinter.pop(); // Prints "Doc1.pdf" first (FCFS)!`,
                python: `from collections import deque\nprinter = deque(["Doc1.pdf", "Photo2.png"])\nprinter.popleft()  # Prints "Doc1.pdf" first!`,
                js: `const printer = ["Doc1.pdf", "Photo2.png"];\nprinter.shift(); // Prints "Doc1.pdf" first!`
            };
        }
        return {
            cpp: `deque<int> dq = {20, 30};\ndq.push_front(10); // Enter front -> {10, 20, 30}\ndq.push_back(40);  // Enter rear  -> {10, 20, 30, 40}\ndq.pop_front();    // Exit front`,
            python: `from collections import deque\ndq = deque([20, 30])\ndq.appendleft(10)  # Insert Front\ndq.append(40)      # Insert Rear`,
            js: `const dq = [20, 30];\ndq.unshift(10); // Insert Front\ndq.push(40);    // Insert Rear\ndq.shift();     // Delete Front`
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
                            Module 3.2 Interactive Visualizations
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
                SECTION 1: THE TICKET COUNTER LINE
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(1) && (
                <section className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 1 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">The Ticket Counter Line: FIFO, enqueue, dequeue, Overflow &amp; Underflow</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="FIFO" meaning="First-In, First-Out: the first person to join the line is the first person served." />
                            <JargonTip term="front & rear" meaning="front points to the person being served next; rear points to the last person who joined." />
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                                <input
                                    type="text"
                                    maxLength={6}
                                    value={customVal}
                                    onChange={e => setCustomVal(e.target.value)}
                                    onKeyDown={e => e.key === 'Enter' && handleEnqueue1()}
                                    placeholder="Val / 🎟️"
                                    className="w-24 px-2.5 py-1.5 rounded-xl border border-slate-300 bg-white font-mono text-xs"
                                />
                                <button type="button" onClick={() => handleEnqueue1()} className="flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer">
                                    <Plus size={13} />
                                    <span>enqueue() (O(1))</span>
                                </button>
                                <button type="button" onClick={handleDequeue1} className="flex items-center gap-1 px-3.5 py-1.5 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer">
                                    <Trash2 size={13} />
                                    <span>dequeue() (O(1))</span>
                                </button>
                                <button type="button" onClick={handlePeek1} className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-800 border border-slate-300 hover:bg-slate-100 cursor-pointer">
                                    <Eye size={13} />
                                    <span>peek()</span>
                                </button>
                                <button type="button" onClick={() => { setLine([]); setSec1Alert(null); }} className="px-2.5 py-1.5 rounded-xl text-xs font-semibold text-slate-600 hover:text-slate-900 cursor-pointer">
                                    Clear
                                </button>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                                {['10', '20', '30', '40', '🎟️'].map(v => (
                                    <button key={v} type="button" onClick={() => handleEnqueue1(v)} className="px-2.5 py-1 rounded-lg bg-white border border-slate-200 hover:bg-slate-100 font-mono text-xs font-bold cursor-pointer">
                                        + {v}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Horizontal Ticket Line */}
                    <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                        <div className="flex items-center justify-between text-xs font-mono font-bold text-slate-600">
                            <span className="text-emerald-700">← Exit Door (FRONT)</span>
                            <span>Size: {line.length} / 5</span>
                            <span className="text-blue-700">Join Here (REAR) ←</span>
                        </div>

                        <div className={`grid grid-cols-5 gap-2 p-3 rounded-2xl border-2 bg-white min-h-[96px] ${
                            sec1Alert?.type === 'overflow' ? 'border-rose-400' : sec1Alert?.type === 'underflow' ? 'border-amber-400' : 'border-slate-300'
                        }`}>
                            {Array.from({ length: 5 }).map((_, idx) => {
                                const val = line[idx];
                                const isFront = idx === 0 && line.length > 0;
                                const isRear = idx === line.length - 1 && line.length > 0;
                                return (
                                    <div key={idx} className={`p-2.5 rounded-xl border-2 text-center font-mono transition-all flex flex-col justify-between ${
                                        isFront && peekGlow
                                            ? 'bg-emerald-500 text-white border-emerald-600 scale-105'
                                            : val !== undefined
                                            ? 'bg-slate-900 text-white border-slate-800'
                                            : 'bg-slate-50 border-dashed border-slate-200 text-slate-400'
                                    }`}>
                                        <div className="flex justify-center gap-1 min-h-[16px]">
                                            {isFront && <span className="px-1.5 rounded bg-emerald-500 text-white text-[8px] font-bold">FRONT</span>}
                                            {isRear && <span className="px-1.5 rounded bg-blue-500 text-white text-[8px] font-bold">REAR</span>}
                                        </div>
                                        <div className="text-sm font-extrabold">{val ?? '—'}</div>
                                        <div className="text-[9px] opacity-70">[{idx}]</div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {sec1Alert && (
                        <div className={`p-3 rounded-xl border text-xs font-semibold flex items-center gap-2 ${
                            sec1Alert.type === 'overflow' ? 'bg-rose-50 border-rose-300 text-rose-900' : sec1Alert.type === 'underflow' ? 'bg-amber-50 border-amber-300 text-amber-950' : 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        }`}>
                            {sec1Alert.type === 'ok' ? <Sparkles size={15} className="shrink-0" /> : <AlertTriangle size={15} className="shrink-0" />}
                            <span>{sec1Alert.text}</span>
                        </div>
                    )}

                    <ReferenceCodeCard
                        title="Reference Code: Queue Operations"
                        badge={sec1Op}
                        snippets={getSection1Snippets()}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(2)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Wasted-Seat Trap &amp; Circular Queue</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 2: WASTED-SEAT TRAP & CIRCULAR QUEUE
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(2) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 2 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">The Wasted-Seat Trap &amp; Circular Queue (Ring Buffer Magic)</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="False Overflow" meaning="When a linear array says 'Full' at rear == size-1 even though empty seats sit unused behind front." />
                            <JargonTip term="Modulo Wrap-Around %" meaning="(rear + 1) % size wraps the last index cleanly back to 0, forming a circle." />
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="inline-flex rounded-xl bg-white border border-slate-200 p-1">
                            <button type="button" onClick={() => setQMode('linear')} className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${qMode === 'linear' ? 'bg-rose-600 text-white' : 'text-slate-600'}`}>
                                Linear Array Queue (Broken)
                            </button>
                            <button type="button" onClick={() => setQMode('circular')} className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${qMode === 'circular' ? 'bg-emerald-600 text-white' : 'text-slate-600'}`}>
                                Circular Ring Queue (Fixed)
                            </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <button type="button" onClick={simulateTrap} className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 cursor-pointer">
                                Simulate &apos;False Overflow&apos; Trap
                            </button>
                            <button type="button" onClick={handleTrapEnqueue60} className="px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                                + enqueue(60)
                            </button>
                            <button type="button" onClick={simulateTrap} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer">
                                <RotateCcw size={14} />
                            </button>
                        </div>
                    </div>

                    <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono font-bold">
                            <span>front = {frontIdx} | rear = {rearIdx}</span>
                            {modFormula && <span className="px-2.5 py-0.5 rounded bg-emerald-100 text-emerald-900 border border-emerald-300">Modulo: {modFormula}</span>}
                        </div>

                        <div className={`grid grid-cols-5 gap-2.5 p-3 rounded-2xl border-2 ${
                            qMode === 'circular' ? 'border-emerald-400 bg-emerald-50/30 rounded-full px-6' : 'border-slate-300 bg-white'
                        }`}>
                            {slots.map((val, idx) => (
                                <div key={idx} className={`p-3 rounded-xl border-2 text-center font-mono transition-all ${
                                    val !== null ? 'bg-slate-900 text-white border-blue-500' : 'bg-slate-100 border-dashed border-slate-300 text-slate-400'
                                }`}>
                                    <div className="flex justify-center gap-1 mb-0.5 min-h-[14px]">
                                        {frontIdx === idx && <span className="px-1 rounded bg-emerald-500 text-white text-[8px]">F</span>}
                                        {rearIdx === idx && <span className="px-1 rounded bg-blue-500 text-white text-[8px]">R</span>}
                                    </div>
                                    <div className="text-sm font-extrabold">{val ?? 'EMPTY'}</div>
                                    <div className="text-[9px] opacity-75">[{idx}]</div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <div className={`p-3 rounded-xl border text-xs font-semibold flex items-start gap-2 ${
                        qMode === 'linear' && trapNote.includes('FALSE OVERFLOW') ? 'bg-rose-50 border-rose-300 text-rose-900' : 'bg-blue-50/70 border-blue-200 text-blue-900'
                    }`}>
                        <Sparkles size={15} className="shrink-0 mt-0.5" />
                        <span>{trapNote}</span>
                    </div>

                    <ReferenceCodeCard
                        title={`Reference Code: ${qMode === 'circular' ? 'Circular Ring Queue' : 'Linear Queue Bug'}`}
                        badge={qMode}
                        snippets={getSection2Snippets()}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(3)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Deque, Priority Queue &amp; Printer</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 3: SPECIAL QUEUES & REAL-WORLD MAGIC
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(3) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 3 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Special Queues &amp; Real-World Magic</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="Deque" meaning="Double-Ended Queue: items can enter or leave from BOTH the front and rear." />
                            <JargonTip term="Priority Queue" meaning="Serves the highest-priority item first instead of strict arrival order." />
                        </div>
                    </div>

                    <div className="inline-flex flex-wrap rounded-xl bg-slate-100 p-1 gap-1">
                        {[
                            { id: 'deque', label: 'Tab A: Deque (2-Door)' },
                            { id: 'priority', label: 'Tab B: Priority Queue (ER)' },
                            { id: 'printer', label: 'Tab C: Printer Spooler' }
                        ].map(t => (
                            <button
                                key={t.id}
                                type="button"
                                onClick={() => setSpecialTab(t.id)}
                                className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                                    specialTab === t.id ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                                }`}
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>

                    {specialTab === 'deque' && (
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex gap-1.5">
                                    <button type="button" onClick={() => dequeItems.length < 6 && setDequeItems(p => [10, ...p])} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-600 text-white cursor-pointer">
                                        ← insertFront(10)
                                    </button>
                                    <button type="button" onClick={() => setDequeItems(p => p.slice(1))} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-slate-300 cursor-pointer">
                                        deleteFront()
                                    </button>
                                </div>
                                <div className="flex gap-1.5">
                                    <button type="button" onClick={() => dequeItems.length < 6 && setDequeItems(p => [...p, 40])} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-white cursor-pointer">
                                        insertRear(40) →
                                    </button>
                                    <button type="button" onClick={() => setDequeItems(p => p.slice(0, -1))} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-slate-300 cursor-pointer">
                                        deleteRear()
                                    </button>
                                </div>
                            </div>
                            <div className="flex flex-wrap items-center justify-center gap-2 p-3 rounded-xl bg-white border border-slate-200 min-h-[56px]">
                                <ArrowLeft size={15} className="text-blue-600" />
                                {dequeItems.length === 0 ? <span className="text-xs text-slate-400">[ Empty Deque ]</span> : dequeItems.map((v, i) => (
                                    <div key={i} className="px-3.5 py-1.5 rounded-xl bg-slate-900 text-white font-mono text-xs font-extrabold">{v}</div>
                                ))}
                                <ArrowRight size={15} className="text-blue-600" />
                            </div>
                        </div>
                    )}

                    {specialTab === 'priority' && (
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap gap-1.5">
                                    <button type="button" onClick={() => setPqItems(p => [...p, { name: 'Routine Checkup', prio: 3 }])} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-slate-300 cursor-pointer">+ Routine (P3)</button>
                                    <button type="button" onClick={() => setPqItems(p => [...p, { name: 'Fever', prio: 2 }])} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300 cursor-pointer">+ Fever (P2)</button>
                                    <button type="button" onClick={() => setPqItems(p => [...p, { name: 'Emergency!', prio: 1 }])} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-600 text-white cursor-pointer">+ Emergency (P1)</button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (pqItems.length === 0) return;
                                        const sorted = [...pqItems].sort((a, b) => a.prio - b.prio);
                                        const served = sorted[0];
                                        const idxToRemove = pqItems.findIndex(x => x === served);
                                        setPqItems(p => p.filter((_, i) => i !== idxToRemove));
                                        setPqMsg(`Served "${served.name}" (Priority ${served.prio}) first!`);
                                    }}
                                    className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
                                >
                                    Serve Highest Priority (Dequeue)
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-2 p-3 rounded-xl bg-white border border-slate-200 min-h-[52px]">
                                {pqItems.map((pt, i) => (
                                    <div key={i} className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                        pt.prio === 1 ? 'bg-rose-100 border-rose-300 text-rose-900' : pt.prio === 2 ? 'bg-amber-50 border-amber-300 text-amber-900' : 'bg-slate-100 border-slate-300 text-slate-800'
                                    }`}>
                                        {pt.name} (P{pt.prio})
                                    </div>
                                ))}
                            </div>
                            <div className="text-xs text-blue-900 font-medium">{pqMsg}</div>
                        </div>
                    )}

                    {specialTab === 'printer' && (
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap gap-1.5">
                                    {['Doc1.pdf', 'Photo2.png', 'Slides3.pptx'].map(job => (
                                        <button key={job} type="button" onClick={() => setPrintJobs(p => [...p, job])} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white border border-slate-300 hover:bg-slate-100 cursor-pointer">
                                            Send {job}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (printJobs.length === 0) return;
                                        const done = printJobs[0];
                                        setPrintJobs(p => p.slice(1));
                                        setPrintMsg(`Printed "${done}" (First-Come, First-Served)!`);
                                    }}
                                    className="px-4 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer"
                                >
                                    Process Next Job
                                </button>
                            </div>
                            <div className="flex flex-wrap gap-2 p-3 rounded-xl bg-white border border-slate-200 min-h-[52px]">
                                {printJobs.length === 0 ? <span className="text-xs text-slate-400">[ Printer Idle ]</span> : printJobs.map((j, i) => (
                                    <div key={i} className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold ${i === 0 ? 'bg-emerald-600 text-white' : 'bg-slate-100 text-slate-800'}`}>
                                        {j} {i === 0 ? '(Printing Next)' : ''}
                                    </div>
                                ))}
                            </div>
                            <div className="text-xs text-blue-900 font-medium">{printMsg}</div>
                        </div>
                    )}

                    <ReferenceCodeCard
                        title={`Reference Code: ${specialTab === 'priority' ? 'Priority Queue' : specialTab === 'printer' ? 'Printer Scheduler' : 'Deque'}`}
                        badge={specialTab}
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
