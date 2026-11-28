import React, { useState, useEffect } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Cpu,
    HelpCircle,
    Layers,
    Play,
    Plus,
    Radio,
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
    { id: 1, title: 'The Ferris Wheel Playground', subtitle: 'Circular Ring + Flat RAM Array', icon: RefreshCw, badge: '1 of 3' },
    { id: 2, title: 'The Modulo % Teleport Trick', subtitle: 'Watch (rear + 1) % N Wrap Around', icon: Sparkles, badge: '2 of 3' },
    { id: 3, title: 'Real-World Ring Buffers', subtitle: 'Traffic Lights, CPU & Streaming', icon: Cpu, badge: '3 of 3' }
];

const QUIZ_QUESTIONS = [
    {
        id: 'q1',
        question: 'In a 6-seat Circular Queue (indices 0 to 5), how do you check if the queue is FULL?',
        options: [
            'front == -1',
            '(rear + 1) % 6 == front',
            'rear == 5',
            'front == 0'
        ],
        correctIndex: 1,
        explanation: 'A Circular Queue is full when the next seat after rear wraps right into front: (rear + 1) % size == front!'
    },
    {
        id: 'q2',
        question: 'If capacity N = 5 and rear is at the last seat (index 4), what does (4 + 1) % 5 equal?',
        options: ['5', '1', '0', '4'],
        correctIndex: 2,
        explanation: '5 divided by 5 has a remainder of 0! So % 5 teleports rear straight back to seat 0.'
    },
    {
        id: 'q3',
        question: 'Why do audio/video streaming players and CPU schedulers use a Circular Queue (Ring Buffer)?',
        options: [
            'It reuses fixed memory endlessly without shifting elements or allocating new RAM',
            'It sorts items alphabetically',
            'It never needs a front pointer',
            'It runs in O(N²) time'
        ],
        correctIndex: 0,
        explanation: 'A Ring Buffer continuously overwrites/reuses freed slots in O(1) time with fixed memory!'
    }
];

export default function CircularQueueVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [showAllSections, setShowAllSections] = useState(false);
    const [codeLang, setCodeLang] = useState('cpp');

    // ── SECTION 1: FERRIS WHEEL PLAYGROUND (6 SEATS) ─────────────────────
    const [wheel, setWheel] = useState([10, 20, 30, null, null, null]);
    const [front1, setFront1] = useState(0);
    const [rear1, setRear1] = useState(2);
    const [nextVal, setNextVal] = useState(40);
    const [sec1Msg, setSec1Msg] = useState('Add Passenger (enqueue) or Drop Off (dequeue) — or try "Quick Wrap-Around Demo"!');
    const [sec1Op, setSec1Op] = useState('enqueue');

    const isEmpty1 = front1 === -1;
    const isFull1 = !isEmpty1 && (rear1 + 1) % 6 === front1;

    const handleEnqueue1 = () => {
        if (isFull1) {
            setSec1Op('full');
            setSec1Msg(`QUEUE FULL! (${rear1} + 1) % 6 == ${front1} (front). Cannot overwrite front passenger!`);
            return;
        }
        if (isEmpty1) {
            setWheel([nextVal, null, null, null, null, null]);
            setFront1(0);
            setRear1(0);
            setSec1Msg(`enqueue(${nextVal}): Queue was empty (front == -1). Placed at seat [0]!`);
        } else {
            const newRear = (rear1 + 1) % 6;
            setWheel(prev => prev.map((v, i) => (i === newRear ? nextVal : v)));
            setRear1(newRear);
            setSec1Msg(`enqueue(${nextVal}): rear = (${rear1} + 1) % 6 = ${newRear}.`);
        }
        setNextVal(v => v + 10);
        setSec1Op('enqueue');
        onLog?.(`Circular Queue enqueue(${nextVal}).`);
    };

    const handleDequeue1 = () => {
        if (isEmpty1) {
            setSec1Op('empty');
            setSec1Msg('QUEUE EMPTY! front == -1, nobody left to drop off.');
            return;
        }
        const removed = wheel[front1];
        const updated = wheel.map((v, i) => (i === front1 ? null : v));
        setWheel(updated);
        if (front1 === rear1) {
            setFront1(-1);
            setRear1(-1);
            setSec1Msg(`dequeue() -> ${removed}: Last passenger left! Queue is now Empty (front = -1).`);
        } else {
            const newFront = (front1 + 1) % 6;
            setFront1(newFront);
            setSec1Msg(`dequeue() -> ${removed}: front stepped to (${front1} + 1) % 6 = ${newFront}. Seat [${front1}] is now free!`);
        }
        setSec1Op('dequeue');
        onLog?.(`Circular Queue dequeue() -> ${removed}.`);
    };

    const handleQuickWrapDemo = () => {
        setWheel([60, 70, null, 40, 50, 55]);
        setFront1(3);
        setRear1(1);
        setNextVal(80);
        setSec1Op('wrap');
        setSec1Msg('Wrap-Around Active! Seats 0–2 were freed, then 60 & 70 wrapped around: rear (1) now sits behind front (3)!');
    };

    const handleResetSec1 = () => {
        setWheel([10, 20, 30, null, null, null]);
        setFront1(0);
        setRear1(2);
        setNextVal(40);
        setSec1Op('enqueue');
        setSec1Msg('Reset: 3 passengers at seats [0, 1, 2].');
    };

    const getSection1Snippets = () => {
        if (sec1Op === 'dequeue') {
            return {
                cpp: `// Circular Dequeue:\nif (front == -1) return; // Empty\nint val = arr[front];\nif (front == rear) front = rear = -1;\nelse front = (front + 1) % 6; // Wrap clockwise!`,
                python: `# Circular Dequeue:\nif front == -1: return None\nval = arr[front]\nif front == rear: front = rear = -1\nelse: front = (front + 1) % 6`,
                js: `// Circular Dequeue:\nif (front === -1) return null;\nconst val = arr[front];\nif (front === rear) front = rear = -1;\nelse front = (front + 1) % 6;`
            };
        }
        return {
            cpp: `// Circular Enqueue:\nif ((rear + 1) % 6 == front) return; // Full!\nif (front == -1) front = rear = 0;\nelse rear = (rear + 1) % 6; // Wrap clockwise!\narr[rear] = val;`,
            python: `# Circular Enqueue:\nif (rear + 1) % 6 == front: return  # Full!\nif front == -1: front = rear = 0\nelse: rear = (rear + 1) % 6\narr[rear] = val`,
            js: `// Circular Enqueue:\nif ((rear + 1) % 6 === front) return; // Full!\nif (front === -1) front = rear = 0;\nelse rear = (rear + 1) % 6;\narr[rear] = val;`
        };
    };

    // ── SECTION 2: MODULO % TELEPORT LAB ─────────────────────────────────
    const [modN, setModN] = useState(5);
    const [modPtr, setModPtr] = useState(0);
    const [useModulo, setUseModulo] = useState(true);
    const [crashed, setCrashed] = useState(false);

    const stepModuloPtr = () => {
        if (!useModulo) {
            const next = modPtr + 1;
            setModPtr(next);
            if (next >= modN) setCrashed(true);
        } else {
            setCrashed(false);
            setModPtr(p => (p + 1) % modN);
        }
    };

    const resetModulo = (newN = modN) => {
        setModN(newN);
        setModPtr(0);
        setCrashed(false);
    };

    const getSection2Snippets = () => useModulo
        ? {
            cpp: `// Safe Orbit with Modulo %:\nint N = ${modN};\nptr = (ptr + 1) % N; // At ${modN - 1}: (${modN - 1} + 1) % ${modN} = 0!`,
            python: `# Safe Orbit with Modulo %:\nN = ${modN}\nptr = (ptr + 1) % N  # Teleports ${modN - 1} -> 0!`,
            js: `// Safe Orbit with Modulo %:\nconst N = ${modN};\nptr = (ptr + 1) % N; // Teleports ${modN - 1} -> 0!`
        }
        : {
            cpp: `// Without Modulo (CRASH!):\nptr = ptr + 1; // Hits index ${modN} -> Out-of-Bounds!`,
            python: `# Without Modulo (CRASH!):\nptr = ptr + 1  # IndexError at index ${modN}!`,
            js: `// Without Modulo (CRASH!):\nptr = ptr + 1; // Reads undefined past index ${modN - 1}!`
        };

    // ── SECTION 3: REAL-WORLD RING BUFFERS ───────────────────────────────
    const [realTab, setRealTab] = useState('traffic'); // 'traffic' | 'cpu' | 'stream'
    const [lightIdx, setLightIdx] = useState(0);
    const [autoLight, setAutoLight] = useState(false);
    const lights = ['North Green', 'East Green', 'South Green', 'West Green'];

    useEffect(() => {
        if (!autoLight) return;
        const t = setInterval(() => setLightIdx(i => (i + 1) % 4), 1000);
        return () => clearInterval(t);
    }, [autoLight]);

    const [cpuApps, setCpuApps] = useState(['Chrome', 'VS Code', 'Spotify']);
    const [cpuMsg, setCpuMsg] = useState('Click "Run 2s Time-Slice" to see Round-Robin dequeue front and re-enqueue at rear!');

    const [streamBuf, setStreamBuf] = useState(['Pkt1', 'Pkt2', null, null, null, null]);
    const [sFront, setSFront] = useState(0);
    const [sRear, setSRear] = useState(1);
    const [pktId, setPktId] = useState(3);

    const getSection3Snippets = () => {
        if (realTab === 'cpu') {
            return {
                cpp: `// CPU Round-Robin Time-Slicing:\nstring app = q.front(); q.pop();\nrunFor2Seconds(app);\nq.push(app); // Put back at rear for next turn!`,
                python: `# CPU Round-Robin Time-Slicing:\napp = q.popleft()\nrun_for_2s(app)\nq.append(app)  # Re-enqueue at rear!`,
                js: `// CPU Round-Robin Time-Slicing:\nconst app = q.shift();\nrunFor2s(app);\nq.push(app); // Put back at rear!`
            };
        }
        if (realTab === 'stream') {
            return {
                cpp: `// Streaming Ring Buffer:\n// Producer writes: rear = (rear + 1) % 6\n// Player reads:    front = (front + 1) % 6`,
                python: `# Streaming Ring Buffer:\n# Producer: rear = (rear + 1) % 6\n# Player:   front = (front + 1) % 6`,
                js: `// Streaming Ring Buffer:\n// Producer: rear = (rear + 1) % 6;\n// Player:   front = (front + 1) % 6;`
            };
        }
        return {
            cpp: `// 4-Way Traffic Light Loop:\nstring dirs[4] = {"North", "East", "South", "West"};\nlight = (light + 1) % 4; // Cycles 0->1->2->3->0`,
            python: `# 4-Way Traffic Light Loop:\ndirs = ["North", "East", "South", "West"]\nlight = (light + 1) % 4`,
            js: `// 4-Way Traffic Light Loop:\nconst dirs = ["North", "East", "South", "West"];\nlight = (light + 1) % 4;`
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
                            Module 3.3 Interactive Visualizations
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
                SECTION 1: FERRIS WHEEL PLAYGROUND
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(1) && (
                <section className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 1 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">The Ferris Wheel Playground: Circular Ring + Flat RAM Array</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="Ring Buffer" meaning="A fixed-size array where the end connects back to the start like a loop." />
                            <JargonTip term="(rear + 1) % N == front" meaning="The exact Full condition: when moving rear forward 1 step would collide with front." />
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                            <button type="button" onClick={handleEnqueue1} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer">
                                <Plus size={13} />
                                <span>Add Passenger ({nextVal})</span>
                            </button>
                            <button type="button" onClick={handleDequeue1} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer">
                                <Trash2 size={13} />
                                <span>Drop Off Front</span>
                            </button>
                            <button type="button" onClick={handleQuickWrapDemo} className="px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                                Quick Wrap-Around Demo
                            </button>
                            <button type="button" onClick={handleResetSec1} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer">
                                <RotateCcw size={14} />
                            </button>
                        </div>

                        <div className="text-xs font-mono font-bold">
                            <span className={`px-2.5 py-1 rounded-lg border ${
                                isEmpty1 ? 'bg-amber-100 text-amber-900 border-amber-300' : isFull1 ? 'bg-rose-100 text-rose-900 border-rose-300' : 'bg-white text-slate-700 border-slate-200'
                            }`}>
                                {isEmpty1 ? 'EMPTY (front == -1)' : isFull1 ? 'FULL ((rear+1)%6 == front)' : `front=${front1} | rear=${rear1}`}
                            </span>
                        </div>
                    </div>

                    {/* Dual View: Circular Ring + Flat RAM */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                        {/* Left: 6-Seat Clock Ring */}
                        <div className="lg:col-span-5 p-4 rounded-2xl border border-slate-200 bg-slate-50/50 flex flex-col items-center">
                            <div className="text-xs font-extrabold text-slate-800 mb-2">1. Logical Ferris Wheel (6 Seats)</div>
                            <div className="relative w-56 h-56">
                                <div className="absolute inset-8 rounded-full border-2 border-dashed border-slate-300" />
                                {wheel.map((val, idx) => {
                                    const angle = (idx / 6) * 2 * Math.PI - Math.PI / 2;
                                    const x = 112 + Math.cos(angle) * 80;
                                    const y = 112 + Math.sin(angle) * 80;
                                    const isF = front1 === idx;
                                    const isR = rear1 === idx;
                                    return (
                                        <div
                                            key={idx}
                                            style={{ left: `${x}px`, top: `${y}px` }}
                                            className={`absolute -translate-x-1/2 -translate-y-1/2 w-14 h-14 rounded-2xl border-2 flex flex-col items-center justify-center font-mono transition-all ${
                                                val !== null ? 'bg-slate-900 text-white border-blue-500 shadow-sm' : 'bg-white text-slate-400 border-slate-300'
                                            }`}
                                        >
                                            <div className="flex gap-0.5">
                                                {isF && <span className="px-1 rounded bg-emerald-500 text-white text-[8px] font-bold">F</span>}
                                                {isR && <span className="px-1 rounded bg-blue-500 text-white text-[8px] font-bold">R</span>}
                                            </div>
                                            <div className="text-xs font-extrabold">{val ?? '—'}</div>
                                            <div className="text-[8px] opacity-70">[{idx}]</div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Right: Flat RAM Array + Wrap Arc */}
                        <div className="lg:col-span-7 p-4 rounded-2xl border border-slate-200 bg-white space-y-3">
                            <div className="text-xs font-extrabold text-slate-800">2. Actual Flat RAM Boxes (arr[0..5])</div>
                            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                                {wheel.map((val, idx) => {
                                    const isF = front1 === idx;
                                    const isR = rear1 === idx;
                                    return (
                                        <div key={idx} className={`p-3 rounded-xl border-2 text-center font-mono ${
                                            val !== null ? 'bg-slate-900 text-white border-blue-500' : 'bg-slate-50 border-dashed border-slate-300 text-slate-400'
                                        }`}>
                                            <div className="flex justify-center gap-1 min-h-[14px]">
                                                {isF && <span className="px-1 rounded bg-emerald-500 text-white text-[8px] font-bold">FRONT</span>}
                                                {isR && <span className="px-1 rounded bg-blue-500 text-white text-[8px] font-bold">REAR</span>}
                                            </div>
                                            <div className="text-sm font-extrabold my-0.5">{val ?? '—'}</div>
                                            <div className="text-[9px] opacity-70">arr[{idx}]</div>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-[11px] font-mono text-blue-900 text-center">
                                ↩ Wrap-Around Arc: Leaving <strong>arr[5]</strong> teleports straight back to <strong>arr[0]</strong> via <code>% 6</code>!
                            </div>
                        </div>
                    </div>

                    <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
                        <Sparkles size={15} className="shrink-0 mt-0.5 text-blue-600" />
                        <span>{sec1Msg}</span>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Circular Queue"
                        badge={sec1Op}
                        snippets={getSection1Snippets()}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(2)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: The Modulo % Teleport Trick</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 2: THE MODULO % TELEPORT LAB
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(2) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 2 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">The Modulo % Teleport Lab: Remainder Machine</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="Modulo Operator %" meaning="Gives the remainder after division. 5 % 5 = 0 because 5 divides into 5 evenly with 0 left over!" />
                            <JargonTip term="Wrap-Around" meaning="Jumping cleanly from the last array index back to index 0." />
                        </div>
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                            <span className="text-xs font-bold text-slate-700">Size (N):</span>
                            {[4, 5, 6].map(n => (
                                <button key={n} type="button" onClick={() => resetModulo(n)} className={`px-3 py-1 rounded-xl font-mono text-xs font-bold border cursor-pointer ${
                                    modN === n ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'
                                }`}>
                                    N = {n}
                                </button>
                            ))}
                            <div className="inline-flex rounded-xl bg-white border border-slate-200 p-0.5 ml-2">
                                <button type="button" onClick={() => { setUseModulo(true); resetModulo(modN); }} className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${useModulo ? 'bg-emerald-600 text-white' : 'text-slate-600'}`}>
                                    With % (Safe Orbit)
                                </button>
                                <button type="button" onClick={() => { setUseModulo(false); resetModulo(modN); }} className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${!useModulo ? 'bg-rose-600 text-white' : 'text-slate-600'}`}>
                                    Without % (Crash!)
                                </button>
                            </div>
                        </div>

                        <div className="flex items-center gap-2">
                            <button type="button" onClick={stepModuloPtr} disabled={crashed} className="flex items-center gap-1 px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-40 cursor-pointer">
                                <ArrowRight size={13} />
                                <span>Step Pointer +1</span>
                            </button>
                            <button type="button" onClick={() => resetModulo(modN)} className="p-2 rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-100 cursor-pointer">
                                <RotateCcw size={14} />
                            </button>
                        </div>
                    </div>

                    <div className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-4">
                        <div className="flex flex-wrap justify-center gap-2">
                            {Array.from({ length: modN }).map((_, i) => (
                                <div key={i} className={`w-16 h-16 rounded-2xl border-2 font-mono flex flex-col items-center justify-center transition-all ${
                                    modPtr === i ? 'bg-blue-600 text-white border-blue-700 scale-110 ring-4 ring-blue-200' : 'bg-white text-slate-700 border-slate-300'
                                }`}>
                                    <div className="text-[9px] opacity-75">Seat</div>
                                    <div className="text-base font-extrabold">{i}</div>
                                </div>
                            ))}
                            {crashed && (
                                <div className="w-24 h-16 rounded-2xl border-2 border-rose-500 bg-rose-600 text-white font-mono flex flex-col items-center justify-center animate-pulse">
                                    <div className="text-[9px]">Index {modPtr}</div>
                                    <div className="text-xs font-extrabold">CRASH!</div>
                                </div>
                            )}
                        </div>

                        <div className={`p-3.5 rounded-xl border text-center font-mono text-xs sm:text-sm font-bold ${
                            crashed ? 'bg-rose-50 border-rose-300 text-rose-900' : 'bg-white border-slate-200 text-slate-900'
                        }`}>
                            {crashed ? (
                                <span><AlertTriangle size={14} className="inline mr-1 text-rose-600" /> Without %: Fell off the edge at index {modPtr}!</span>
                            ) : useModulo ? (
                                <span>
                                    Current Seat: <strong>{modPtr}</strong> | Next move:{' '}
                                    <code>({modPtr} + 1) % {modN} = {(modPtr + 1) % modN}</code>
                                    {modPtr === modN - 1 ? ' → Reached the wall! Remainder is 0, teleports back to Seat 0!' : ' → Step forward by 1.'}
                                </span>
                            ) : (
                                <span>Current Seat: <strong>{modPtr}</strong> | Next move: <code>{modPtr} + 1 = {modPtr + 1}</code></span>
                            )}
                        </div>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Modulo Wrap-Around"
                        badge={useModulo ? 'Safe %' : 'Unsafe +1'}
                        snippets={getSection2Snippets()}
                        codeLang={codeLang}
                        onChangeLang={setCodeLang}
                    />

                    {!showAllSections && (
                        <div className="flex justify-end">
                            <button type="button" onClick={() => setActiveSection(3)} className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 text-white text-xs font-bold hover:bg-slate-800 cursor-pointer">
                                <span>Next Visualization: Real-World Ring Buffers</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 3: REAL-WORLD RING BUFFERS
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(3) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 3 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Real-World Ring Buffers: 3 Everyday Loops</h3>
                        </div>
                        <JargonTip term="Round-Robin" meaning="Giving every task a fair, fixed turn in a circle and moving it to the back when its turn ends." />
                    </div>

                    <div className="inline-flex flex-wrap rounded-xl bg-slate-100 p-1 gap-1">
                        {[
                            { id: 'traffic', label: '1. 4-Way Traffic Light' },
                            { id: 'cpu', label: '2. CPU Round-Robin' },
                            { id: 'stream', label: '3. Audio/Video Buffer' }
                        ].map(t => (
                            <button key={t.id} type="button" onClick={() => setRealTab(t.id)} className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                                realTab === t.id ? 'bg-slate-900 text-white' : 'text-slate-600 hover:text-slate-900'
                            }`}>
                                {t.label}
                            </button>
                        ))}
                    </div>

                    {realTab === 'traffic' && (
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <div className="flex gap-2">
                                <button type="button" onClick={() => setLightIdx(i => (i + 1) % 4)} className="px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white cursor-pointer">
                                    Next Light ((front + 1) % 4)
                                </button>
                                <button type="button" onClick={() => setAutoLight(v => !v)} className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-slate-900 text-white cursor-pointer">
                                    <Play size={13} />
                                    <span>{autoLight ? 'Stop Auto-Cycle' : 'Auto-Cycle'}</span>
                                </button>
                            </div>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                {lights.map((l, i) => (
                                    <div key={l} className={`p-3 rounded-xl border-2 text-center text-xs font-bold ${
                                        lightIdx === i ? 'bg-emerald-500 text-white border-emerald-600 scale-105' : 'bg-white text-slate-500 border-slate-200'
                                    }`}>
                                        {l} {lightIdx === i ? '🟢' : '🔴'}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {realTab === 'cpu' && (
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <button
                                type="button"
                                onClick={() => {
                                    const cur = cpuApps[0];
                                    setCpuApps(p => [...p.slice(1), cur]);
                                    setCpuMsg(`Gave "${cur}" a 2s turn at FRONT, then re-enqueued it at REAR!`);
                                }}
                                className="px-4 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer"
                            >
                                Run 2s Time-Slice (Rotate Front → Rear)
                            </button>
                            <div className="flex flex-wrap gap-2">
                                {cpuApps.map((app, i) => (
                                    <div key={app} className={`px-4 py-2 rounded-xl border font-mono text-xs font-bold ${
                                        i === 0 ? 'bg-emerald-600 text-white border-emerald-700' : 'bg-white text-slate-800 border-slate-200'
                                    }`}>
                                        {app} {i === 0 ? '(Running Now)' : ''}
                                    </div>
                                ))}
                            </div>
                            <div className="text-xs text-blue-900 font-medium">{cpuMsg}</div>
                        </div>
                    )}

                    {realTab === 'stream' && (
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                            <div className="flex flex-wrap gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        const nextR = (sRear + 1) % 6;
                                        if (streamBuf[nextR] !== null) return;
                                        setStreamBuf(p => p.map((v, i) => (i === nextR ? `Pkt${pktId}` : v)));
                                        setSRear(nextR);
                                        setPktId(id => id + 1);
                                    }}
                                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white cursor-pointer"
                                >
                                    + Buffer Packet (rear)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (streamBuf[sFront] === null) return;
                                        setStreamBuf(p => p.map((v, i) => (i === sFront ? null : v)));
                                        setSFront(f => (f + 1) % 6);
                                    }}
                                    className="flex items-center gap-1 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white cursor-pointer"
                                >
                                    <Radio size={13} />
                                    <span>▶ Play Packet (front)</span>
                                </button>
                            </div>
                            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                                {streamBuf.map((pkt, i) => (
                                    <div key={i} className={`p-2.5 rounded-xl border text-center font-mono text-xs font-bold ${
                                        pkt ? 'bg-slate-900 text-white border-blue-500' : 'bg-white text-slate-400 border-dashed border-slate-300'
                                    }`}>
                                        {pkt ?? 'empty'}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <ReferenceCodeCard
                        title={`Reference Code: ${realTab === 'cpu' ? 'CPU Round-Robin' : realTab === 'stream' ? 'Streaming Ring Buffer' : 'Traffic Light Loop'}`}
                        badge={realTab}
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
