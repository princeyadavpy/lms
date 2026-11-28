import React, { useState, useEffect, useRef } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Cpu,
    Eraser,
    HelpCircle,
    Layers,
    Lock,
    Maximize2,
    Minimize2,
    RotateCcw,
    ShieldAlert,
    ShieldCheck,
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
    { id: 'c', label: 'C' },
    { id: 'cpp', label: 'C++' },
    { id: 'pyjs', label: 'Python / JS' }
];

function ReferenceCodeCard({ title, badge, snippets, codeLang, onChangeLang }) {
    const [copied, setCopied] = useState(false);
    const code = snippets?.[codeLang] || snippets?.c || '';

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
    { id: 1, title: 'malloc() vs calloc()', subtitle: 'Unwashed vs. Freshly Cleaned RAM', icon: Eraser, badge: '1 of 3' },
    { id: 2, title: 'realloc() Live Resizer', subtitle: 'In-Place Stretch vs. Relocate & Copy', icon: Maximize2, badge: '2 of 3' },
    { id: 3, title: 'free(), Leaks & Dangling Pointers', subtitle: 'Returning Keys & Avoiding Trap Doors', icon: ShieldAlert, badge: '3 of 3' }
];

const INITIAL_GARBAGE = [7391, -42, 998, 12, 514, -9, 2048, 77, 401, -88, 612, 33];

const QUIZ_QUESTIONS = [
    {
        id: 'q1',
        question: 'What is the main difference between malloc(4 * sizeof(int)) and calloc(4, sizeof(int))?',
        options: [
            'malloc() is only for strings; calloc() is only for ints',
            'malloc() leaves old garbage values inside; calloc() wipes every byte to 0',
            'calloc() automatically frees memory for you',
            'There is no difference at all'
        ],
        correctIndex: 1,
        explanation: 'malloc() reserves raw bytes as-is (leaving leftover garbage), while calloc() initializes every allocated slot to 0.'
    },
    {
        id: 'q2',
        question: 'When calling realloc() to grow an array, when does it move the data to a brand-new RAM address?',
        options: [
            'Always — realloc() never grows in place',
            'Only when the neighboring RAM lockers next door are already occupied',
            'Only when shrinking the array',
            'Never — it overwrites neighboring variables'
        ],
        correctIndex: 1,
        explanation: 'If the lockers right next door are free, realloc() stretches in-place. If blocked, it allocates a bigger block elsewhere, copies your data, and frees the old block.'
    },
    {
        id: 'q3',
        question: 'Why should you always write ptr = NULL; right after calling free(ptr)?',
        options: [
            'To prevent a Dangling Pointer that still points to freed memory',
            'Because free() crashes without it',
            'To double the size of your Heap',
            'To convert the pointer into an int'
        ],
        correctIndex: 0,
        explanation: 'Setting ptr = NULL after free(ptr) ensures you cannot accidentally dereference memory that was already returned to the OS.'
    }
];

export default function DynamicMemoryVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [showAllSections, setShowAllSections] = useState(false);
    const [codeLang, setCodeLang] = useState('c');

    // ── SECTION 1: MALLOC VS CALLOC ──────────────────────────────────────
    const [allocCount, setAllocCount] = useState(4);
    const [heap1, setHeap1] = useState([...INITIAL_GARBAGE]);
    const [alloc1Mode, setAlloc1Mode] = useState(null); // null | 'malloc' | 'calloc' | 'written'
    const [allocatedLen1, setAllocatedLen1] = useState(0);
    const [sweepingIdx, setSweepingIdx] = useState(-1);
    const sec1TimersRef = useRef([]);

    const clearSec1Timers = () => {
        sec1TimersRef.current.forEach(t => clearTimeout(t));
        sec1TimersRef.current = [];
    };
    useEffect(() => () => clearSec1Timers(), []);

    const handleResetSec1 = () => {
        clearSec1Timers();
        setHeap1([...INITIAL_GARBAGE]);
        setAlloc1Mode(null);
        setAllocatedLen1(0);
        setSweepingIdx(-1);
    };

    const handleRunMalloc = () => {
        clearSec1Timers();
        setHeap1([...INITIAL_GARBAGE]);
        setAllocatedLen1(allocCount);
        setAlloc1Mode('malloc');
        setSweepingIdx(-1);
        onLog?.(`malloc(${allocCount} * sizeof(int)) reserved ${allocCount * 4} bytes with raw garbage.`);
    };

    const handleRunCalloc = () => {
        clearSec1Timers();
        setHeap1([...INITIAL_GARBAGE]);
        setAllocatedLen1(allocCount);
        setAlloc1Mode('calloc');
        for (let i = 0; i < allocCount; i++) {
            const t = setTimeout(() => {
                setSweepingIdx(i);
                setHeap1(prev => prev.map((v, idx) => (idx === i ? 0 : v)));
                if (i === allocCount - 1) {
                    setTimeout(() => setSweepingIdx(-1), 250);
                }
            }, i * 200);
            sec1TimersRef.current.push(t);
        }
        onLog?.(`calloc(${allocCount}, sizeof(int)) reserved ${allocCount * 4} bytes and zero-washed them.`);
    };

    const handleWriteValues = () => {
        if (allocatedLen1 === 0) return;
        clearSec1Timers();
        setSweepingIdx(-1);
        setHeap1(prev => prev.map((v, idx) => (idx < allocatedLen1 ? (idx + 1) * 10 : v)));
        setAlloc1Mode('written');
    };

    const getSection1Snippets = () => {
        if (alloc1Mode === 'calloc') {
            return {
                c: `// calloc(count, size): allocates AND wipes every slot to 0\nint* arr = (int*)calloc(${allocCount}, sizeof(int)); // ${allocCount * 4} bytes at 0x400\n// arr[0] == 0, arr[1] == 0, ... (Clean Zeros Guaranteed!)`,
                cpp: `// C++ zero-initialized dynamic array:\nint* arr = new int[${allocCount}](); // () zero-initializes all ${allocCount} slots\n// Or modern C++: std::vector<int> arr(${allocCount}, 0);`,
                pyjs: `# Python & JS automatically initialize allocated lists/arrays:\narr = [0] * ${allocCount}          # Python: [${Array(allocCount).fill(0).join(', ')}]\nconst arr = new Int32Array(${allocCount}); // JS: zero-filled by default`
            };
        }
        if (alloc1Mode === 'written') {
            return {
                c: `// Writing real values into our rented Heap lockers:\nfor (int i = 0; i < ${allocatedLen1}; i++) {\n    arr[i] = (i + 1) * 10; // arr[0]=10, arr[1]=20...\n}`,
                cpp: `for (int i = 0; i < ${allocatedLen1}; i++) {\n    arr[i] = (i + 1) * 10; // Writes into contiguous Heap slots\n}`,
                pyjs: `# Updating slots in-place:\nfor i in range(${allocatedLen1}): arr[i] = (i + 1) * 10`
            };
        }
        return {
            c: `// malloc(total_bytes): fast, but leaves old garbage inside!\nint* arr = (int*)malloc(${allocCount} * sizeof(int)); // ${allocCount * 4} bytes at 0x400\n// WARNING: arr[0] holds leftover garbage (${INITIAL_GARBAGE[0]}) until you write to it!`,
            cpp: `// C++ raw 'new' without () also leaves garbage values:\nint* arr = new int[${allocCount}]; // Uninitialized!\n// Always initialize or use std::vector<int>(${allocCount}, 0)`,
            pyjs: `# Python/JS don't expose uninitialized garbage memory for safety:\n# Creating an array always gives clean default values (0 / undefined).`
        };
    };

    // ── SECTION 2: REALLOC LIVE RESIZER ─────────────────────────────────
    const [neighborBlocked, setNeighborBlocked] = useState(false);
    const [reallocPhase, setReallocPhase] = useState('initial'); // 'initial' | 'stretched' | 'moving' | 'relocated' | 'shrunk'
    const [arrStartSlot, setArrStartSlot] = useState(0);
    const [arrLen2, setArrLen2] = useState(3);
    const [arrData2, setArrData2] = useState([10, 20, 30]);
    const [copyHighlightIdx, setCopyHighlightIdx] = useState(-1);
    const [reallocNote, setReallocNote] = useState(
        'arr starts at 0x500 with 3 ints [10, 20, 30]. Toggle Neighbor Occupied, then click realloc(5)!'
    );
    const sec2TimersRef = useRef([]);

    const clearSec2Timers = () => {
        sec2TimersRef.current.forEach(t => clearTimeout(t));
        sec2TimersRef.current = [];
    };
    useEffect(() => () => clearSec2Timers(), []);

    const resetSec2 = () => {
        clearSec2Timers();
        setReallocPhase('initial');
        setArrStartSlot(0);
        setArrLen2(3);
        setArrData2([10, 20, 30]);
        setCopyHighlightIdx(-1);
        setReallocNote('Reset: arr holds [10, 20, 30] at 0x500 (slots 0..2).');
    };

    const handleReallocGrow = () => {
        clearSec2Timers();
        if (!neighborBlocked) {
            setArrStartSlot(0);
            setArrLen2(5);
            setArrData2([10, 20, 30, '?', '?']);
            setReallocPhase('stretched');
            setReallocNote('In-Place Stretch! Neighbor slots were free, so arr grew to 5 slots at the EXACT same address 0x500.');
            onLog?.('realloc() stretched in-place at 0x500.');
        } else {
            setReallocPhase('moving');
            setArrStartSlot(0);
            setArrLen2(3);
            setArrData2([10, 20, 30]);
            setReallocNote('Neighbor at 0x50C is occupied! Step 1: Found 5 free slots at 0x514. Copying items...');

            [0, 1, 2].forEach(i => {
                const t = setTimeout(() => {
                    setCopyHighlightIdx(i);
                }, (i + 1) * 380);
                sec2TimersRef.current.push(t);
            });

            const doneTimer = setTimeout(() => {
                setCopyHighlightIdx(-1);
                setArrStartSlot(5);
                setArrLen2(5);
                setArrData2([10, 20, 30, '?', '?']);
                setReallocPhase('relocated');
                setReallocNote('Relocated! Copied [10, 20, 30] to 0x514, freed old 0x500 block, and updated arr pointer!');
                onLog?.('realloc() relocated block from 0x500 to 0x514.');
            }, 1550);
            sec2TimersRef.current.push(doneTimer);
        }
    };

    const handleReallocShrink = () => {
        clearSec2Timers();
        setCopyHighlightIdx(-1);
        setArrLen2(2);
        setArrData2([10, 20]);
        setReallocPhase('shrunk');
        setReallocNote('Shrunk to size 2! Trailing slots were released back to the OS.');
    };

    const getSection2Snippets = () => {
        if (reallocPhase === 'relocated' || reallocPhase === 'moving') {
            return {
                c: `// Neighbor blocked! realloc() moves to 0x514 & frees 0x500:\nint* tmp = (int*)realloc(arr, 5 * sizeof(int));\nif (tmp != NULL) { arr = tmp; } // arr now points to 0x514!`,
                cpp: `// std::vector::resize() handles reallocation automatically:\nstd::vector<int> arr = {10, 20, 30};\narr.resize(5); // Allocates bigger buffer, copies, frees old!`,
                pyjs: `# Python list.append() & JS Array.push() resize automatically:\narr = [10, 20, 30]\narr.extend([0, 0])  # Grows capacity under the hood`
            };
        }
        if (reallocPhase === 'shrunk') {
            return {
                c: `// Shrink from 3 to 2 ints (releases trailing locker):\narr = (int*)realloc(arr, 2 * sizeof(int)); // Keeps [10, 20]`,
                cpp: `arr.resize(2); // Keeps [10, 20], releases trailing elements`,
                pyjs: `arr = arr[:2]  // Keeps [10, 20]`
            };
        }
        return {
            c: `// Free space next door -> stretches in-place at 0x500!\narr = (int*)realloc(arr, 5 * sizeof(int));\n// Base address stays 0x500; new slots 3 & 4 start as '?'`,
            cpp: `// Reserve/resize in-place when capacity allows:\narr.resize(5); // Keeps existing [10, 20, 30] intact`,
            pyjs: `# Dynamic arrays in Python/JS stretch when spare capacity exists!`
        };
    };

    // ── SECTION 3: FREE(), MEMORY LEAKS & DANGLING POINTERS ──────────────
    const [sec3State, setSec3State] = useState('allocated'); // 'allocated' | 'clean' | 'leaked' | 'freed_no_null' | 'dangling_crash'
    const [leakedBlocks, setLeakedBlocks] = useState(0); // count of leaked 12-byte blocks
    const [sec3PtrAddr, setSec3PtrAddr] = useState('0x600');
    const [sec3Note, setSec3Note] = useState(
        'ptr currently owns 12 bytes at 0x600. Try proper cleanup, or trigger a Memory Leak / Dangling Pointer!'
    );

    const handleSec3Malloc = () => {
        if (sec3State === 'allocated') {
            setLeakedBlocks(b => b + 1);
            setSec3State('leaked');
            setSec3PtrAddr('0x610');
            setSec3Note('Memory Leak! You overwrote ptr with 0x610 without calling free(0x600) first — 12 bytes are orphaned forever!');
            onLog?.('Memory Leak triggered (+12 bytes leaked).');
        } else {
            setSec3State('allocated');
            setSec3PtrAddr('0x600');
            setSec3Note('Allocated 12 bytes at 0x600. ptr points to your active block.');
        }
    };

    const handleSec3CleanFree = () => {
        setSec3State('clean');
        setSec3PtrAddr('NULL (0x0)');
        setSec3Note('Proper Cleanup! free(ptr) returned the keys to the OS, and ptr = NULL prevents accidental access.');
        onLog?.('Clean free(ptr); ptr = NULL; executed.');
    };

    const handleSec3ForgetNull = () => {
        setSec3State('freed_no_null');
        setSec3PtrAddr('0x600 (STALE!)');
        setSec3Note('Uh-oh! You called free(ptr) but forgot ptr = NULL. Another variable just moved into 0x600!');
    };

    const handleSec3DerefDangling = () => {
        if (sec3State !== 'freed_no_null') {
            setSec3Note('First click "free(ptr) (Forget NULL!)" to create a dangling pointer, then try *ptr = 99!');
            return;
        }
        setSec3State('dangling_crash');
        setSec3Note('Dangling Pointer Bug! *ptr = 99 corrupted another variable inside 0x600 — Undefined Behavior!');
        onLog?.('Dangling pointer dereference triggered!');
    };

    const handleResetSec3 = () => {
        setSec3State('allocated');
        setLeakedBlocks(0);
        setSec3PtrAddr('0x600');
        setSec3Note('Reset: ptr owns 12 bytes at 0x600.');
    };

    const getSection3Snippets = () => {
        if (sec3State === 'leaked' || leakedBlocks > 0) {
            return {
                c: `int* ptr = (int*)malloc(12);\n// BUG: Forgot free(ptr) before reassigning!\nptr = (int*)malloc(12); // Old 12 bytes are LEAKED!`,
                cpp: `int* ptr = new int[3];\nptr = new int[3]; // Old block leaked! Use std::unique_ptr or vector`,
                pyjs: `# Python & JS have Garbage Collectors (GC) that\n# automatically reclaim unreachable memory for you!`
            };
        }
        if (sec3State === 'freed_no_null' || sec3State === 'dangling_crash') {
            return {
                c: `free(ptr);     // Returned 0x600 to OS\n// BUG: Forgot ptr = NULL!\n*ptr = 99;     // DANGLING POINTER! Corrupts memory / crashes!`,
                cpp: `delete[] ptr;\n// BUG: Forgot ptr = nullptr!\n*ptr = 99;     // Undefined Behavior!`,
                pyjs: `# Python & JS prevent dangling pointers because\n# memory isn't freed while a reference still exists.`
            };
        }
        return {
            c: `int* ptr = (int*)malloc(3 * sizeof(int));\n// ... use ptr ...\nfree(ptr);     // 1. Return memory to OS\nptr = NULL;    // 2. Erase stale address so ptr is safe!`,
            cpp: `int* ptr = new int[3];\ndelete[] ptr;  // 1. Return memory to OS\nptr = nullptr; // 2. Erase stale address!`,
            pyjs: `# In Python/JS, setting a reference to None/null lets\n# the Garbage Collector safely clean up unused objects.`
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
                            Module 1.5 Interactive Visualizations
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
                SECTION 1: MALLOC() VS CALLOC()
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(1) && (
                <section className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 1 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">malloc() vs calloc(): Raw Garbage vs. Clean Zeros</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="Heap vs. Stack" meaning="Stack is automatic short-term memory; Heap is a giant pool where you manually rent & return blocks." />
                            <JargonTip term="Garbage Value" meaning="Leftover random data from a previous program still sitting inside unwashed RAM lockers." />
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                        <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold text-slate-700 mr-1">Integers (N):</span>
                            {[3, 4, 5].map(n => (
                                <button
                                    key={n}
                                    type="button"
                                    onClick={() => { setAllocCount(n); handleResetSec1(); }}
                                    className={`px-3 py-1 rounded-xl text-xs font-mono font-bold border cursor-pointer ${
                                        allocCount === n ? 'bg-slate-900 text-white border-slate-900' : 'bg-white text-slate-700 border-slate-200'
                                    }`}
                                >
                                    N = {n}
                                </button>
                            ))}
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={handleRunMalloc}
                                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 cursor-pointer"
                            >
                                Run malloc({allocCount} * sizeof(int))
                            </button>
                            <button
                                type="button"
                                onClick={handleRunCalloc}
                                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
                            >
                                Run calloc({allocCount}, sizeof(int))
                            </button>
                            <button
                                type="button"
                                onClick={handleWriteValues}
                                disabled={allocatedLen1 === 0}
                                className="px-3 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-40 cursor-pointer"
                            >
                                Write Values (10, 20...)
                            </button>
                            <button
                                type="button"
                                onClick={handleResetSec1}
                                className="p-2 rounded-xl text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer"
                                title="Reset Heap"
                            >
                                <RotateCcw size={14} />
                            </button>
                        </div>
                    </div>

                    {/* 12-Slot Heap Strip */}
                    <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <span className="text-xs font-mono font-bold text-slate-700">Heap Memory Lockers (12 × 4-byte int slots)</span>
                            {alloc1Mode === 'malloc' && (
                                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                                    Unwashed / Garbage Values!
                                </span>
                            )}
                            {alloc1Mode === 'calloc' && (
                                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-100 text-emerald-900 border border-emerald-300">
                                    Clean Zeros Guaranteed!
                                </span>
                            )}
                            {alloc1Mode === 'written' && (
                                <span className="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-blue-100 text-blue-900 border border-blue-300">
                                    Initialized with Custom Data
                                </span>
                            )}
                        </div>

                        <div className="grid grid-cols-3 sm:grid-cols-6 lg:grid-cols-12 gap-2">
                            {heap1.map((val, idx) => {
                                const isOwned = idx < allocatedLen1;
                                const isSweeping = sweepingIdx === idx;
                                return (
                                    <div
                                        key={idx}
                                        className={`p-2 rounded-xl border-2 text-center font-mono transition-all ${
                                            isSweeping
                                                ? 'bg-emerald-500 text-white border-emerald-600 scale-110 ring-4 ring-emerald-200'
                                                : isOwned && alloc1Mode === 'malloc'
                                                ? 'bg-amber-50 border-amber-400 text-amber-950'
                                                : isOwned && alloc1Mode === 'calloc'
                                                ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                                                : isOwned && alloc1Mode === 'written'
                                                ? 'bg-blue-50 border-blue-500 text-blue-950'
                                                : 'bg-white border-slate-200 text-slate-400'
                                        }`}
                                    >
                                        <div className="text-[9px] opacity-75">0x{(0x400 + idx * 4).toString(16).toUpperCase()}</div>
                                        <div className="text-xs font-extrabold my-0.5">{val}</div>
                                        <div className="text-[8px] uppercase">{isOwned ? `arr[${idx}]` : 'free'}</div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <ReferenceCodeCard
                        title={`Reference Code: ${alloc1Mode === 'calloc' ? 'calloc()' : alloc1Mode === 'written' ? 'Write Values' : 'malloc()'}`}
                        badge={alloc1Mode || 'malloc'}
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
                                <span>Next Visualization: realloc() Live Resizer</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 2: REALLOC() LIVE RESIZER
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(2) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 2 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">realloc() Live Resizer: In-Place Stretch vs. Relocate &amp; Copy</h3>
                        </div>
                        <JargonTip term="Contiguous" meaning="Array elements must sit side-by-side without gaps, which is why realloc() moves if blocked." />
                    </div>

                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-3">
                        <button
                            type="button"
                            onClick={() => { setNeighborBlocked(v => !v); resetSec2(); }}
                            className={`flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                                neighborBlocked
                                    ? 'bg-rose-600 text-white border-rose-700'
                                    : 'bg-white text-slate-800 border-slate-300 hover:bg-slate-100'
                            }`}
                        >
                            <Lock size={13} />
                            <span>Neighbor at 0x50C: {neighborBlocked ? 'OCCUPIED (other_var)' : 'FREE'}</span>
                        </button>

                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={handleReallocGrow}
                                disabled={reallocPhase === 'moving'}
                                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
                            >
                                <Maximize2 size={13} />
                                <span>realloc(arr, 5 * sizeof(int))</span>
                            </button>
                            <button
                                type="button"
                                onClick={handleReallocShrink}
                                disabled={reallocPhase === 'moving'}
                                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-white text-slate-800 border border-slate-200 hover:bg-slate-100 cursor-pointer"
                            >
                                <Minimize2 size={13} />
                                <span>Shrink to 2</span>
                            </button>
                            <button
                                type="button"
                                onClick={resetSec2}
                                className="p-2 rounded-xl text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer"
                                title="Reset"
                            >
                                <RotateCcw size={14} />
                            </button>
                        </div>
                    </div>

                    {/* 10-Slot Heap Street */}
                    <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                        <div className="text-xs font-mono font-bold text-slate-700">
                            arr points to: <span className="px-2 py-0.5 rounded bg-blue-600 text-white">0x{(0x500 + arrStartSlot * 4).toString(16).toUpperCase()}</span>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-5 lg:grid-cols-10 gap-2">
                            {Array.from({ length: 10 }).map((_, slotIdx) => {
                                const isOtherVar = neighborBlocked && slotIdx === 3;
                                const inArr = slotIdx >= arrStartSlot && slotIdx < arrStartSlot + arrLen2;
                                const arrRelIdx = slotIdx - arrStartSlot;
                                const isMovingTarget = reallocPhase === 'moving' && slotIdx >= 5 && slotIdx <= 9;
                                const isCopying = reallocPhase === 'moving' && copyHighlightIdx === slotIdx - 5;

                                let label = 'free';
                                let displayVal = '—';
                                if (isOtherVar) {
                                    label = 'other_var';
                                    displayVal = '999';
                                } else if (inArr) {
                                    label = `arr[${arrRelIdx}]`;
                                    displayVal = arrData2[arrRelIdx];
                                } else if (isMovingTarget) {
                                    const mIdx = slotIdx - 5;
                                    label = `new[${mIdx}]`;
                                    displayVal = mIdx <= copyHighlightIdx ? arrData2[mIdx] : '?';
                                }

                                return (
                                    <div
                                        key={slotIdx}
                                        className={`p-2.5 rounded-xl border-2 text-center font-mono transition-all ${
                                            isCopying
                                                ? 'bg-amber-400 text-slate-950 border-amber-500 scale-105'
                                                : isOtherVar
                                                ? 'bg-rose-100 border-rose-400 text-rose-900'
                                                : inArr
                                                ? 'bg-emerald-50 border-emerald-500 text-emerald-950'
                                                : isMovingTarget
                                                ? 'bg-blue-50 border-blue-400 text-blue-900'
                                                : 'bg-white border-slate-200 text-slate-400'
                                        }`}
                                    >
                                        <div className="text-[9px] opacity-75">0x{(0x500 + slotIdx * 4).toString(16).toUpperCase()}</div>
                                        <div className="text-xs font-extrabold my-0.5">{displayVal}</div>
                                        <div className="text-[8px] uppercase truncate">{label}</div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className="p-3 rounded-xl bg-blue-50/70 border border-blue-200 text-xs text-blue-900 flex items-start gap-2">
                        <Sparkles size={15} className="shrink-0 mt-0.5 text-blue-600" />
                        <span>{reallocNote}</span>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: realloc() Resizing"
                        badge={reallocPhase}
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
                                <span>Next Visualization: free(), Leaks &amp; Dangling Pointers</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 3: FREE(), MEMORY LEAKS & DANGLING POINTERS
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(3) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 3 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">free(), Memory Leaks &amp; Dangling Pointers: The Safety Rules</h3>
                        </div>
                        <div className="flex items-center gap-2 flex-wrap">
                            <JargonTip term="Memory Leak" meaning="Forgetting to free() Heap memory before losing its pointer, leaving RAM locked and unusable." />
                            <JargonTip term="Dangling Pointer" meaning="A pointer that still holds the address of memory that was already freed." />
                            <JargonTip term="NULL Check" meaning="Setting ptr = NULL after free() and checking if (ptr != NULL) before reading." />
                        </div>
                    </div>

                    {/* Controls */}
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={handleSec3CleanFree}
                                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
                            >
                                <ShieldCheck size={14} />
                                <span>free(ptr); ptr = NULL;</span>
                            </button>
                            <button
                                type="button"
                                onClick={handleSec3Malloc}
                                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-amber-500 text-slate-950 hover:bg-amber-400 cursor-pointer"
                            >
                                {sec3State === 'allocated' ? 'ptr = malloc(...) Again (Leak!)' : 'ptr = malloc(...)'}
                            </button>
                            <button
                                type="button"
                                onClick={handleSec3ForgetNull}
                                className="px-3 py-2 rounded-xl text-xs font-bold bg-white text-rose-700 border border-rose-200 hover:bg-rose-50 cursor-pointer"
                            >
                                free(ptr) (Forget NULL!)
                            </button>
                            <button
                                type="button"
                                onClick={handleSec3DerefDangling}
                                className="px-3 py-2 rounded-xl text-xs font-bold bg-rose-600 text-white hover:bg-rose-700 cursor-pointer"
                            >
                                *ptr = 99 (Use After Free!)
                            </button>
                            <button
                                type="button"
                                onClick={handleResetSec3}
                                className="p-2 rounded-xl text-slate-600 bg-white border border-slate-200 hover:bg-slate-100 cursor-pointer"
                                title="Reset"
                            >
                                <RotateCcw size={14} />
                            </button>
                        </div>

                        <div className={`px-3 py-1.5 rounded-xl border font-mono text-xs font-extrabold ${
                            leakedBlocks > 0 ? 'bg-rose-100 text-rose-900 border-rose-300' : 'bg-white text-slate-700 border-slate-200'
                        }`}>
                            Leaked Bytes: {leakedBlocks * 12} B
                        </div>
                    </div>

                    {/* Visual Pointer + Heap Blocks */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center p-4 rounded-2xl border border-slate-200 bg-slate-50/50">
                        <div className="lg:col-span-4 flex flex-col items-center">
                            <div className={`w-full max-w-[210px] p-4 rounded-2xl border-2 text-center ${
                                sec3State === 'clean'
                                    ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                                    : sec3State === 'freed_no_null' || sec3State === 'dangling_crash'
                                    ? 'bg-rose-50 border-rose-400 text-rose-950'
                                    : 'bg-blue-600 text-white border-blue-700'
                            }`}>
                                <div className="text-[10px] font-mono font-bold uppercase opacity-80">Pointer (ptr)</div>
                                <div className="text-base font-mono font-extrabold mt-1">{sec3PtrAddr}</div>
                            </div>
                        </div>

                        <div className="lg:col-span-1 flex items-center justify-center">
                            {sec3State === 'clean' ? (
                                <ShieldCheck size={24} className="text-emerald-600" />
                            ) : (
                                <ArrowRight size={24} className={sec3State === 'dangling_crash' ? 'text-rose-600' : 'text-blue-600'} />
                            )}
                        </div>

                        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
                            {/* Block 0x600 */}
                            <div className={`p-4 rounded-2xl border-2 space-y-1 ${
                                sec3State === 'leaked' || leakedBlocks > 0
                                    ? 'bg-rose-50 border-rose-400 text-rose-950'
                                    : sec3State === 'clean'
                                    ? 'bg-white border-slate-200 text-slate-500'
                                    : sec3State === 'freed_no_null' || sec3State === 'dangling_crash'
                                    ? 'bg-rose-100 border-rose-500 text-rose-950'
                                    : 'bg-emerald-50 border-emerald-500 text-emerald-950'
                            }`}>
                                <div className="text-[10px] font-mono font-bold">0x600 (12 bytes)</div>
                                <div className="text-xs font-extrabold">
                                    {leakedBlocks > 0 && sec3State === 'leaked'
                                        ? 'Orphaned Memory — Leaked!'
                                        : sec3State === 'clean'
                                        ? 'Available (Free)'
                                        : sec3State === 'freed_no_null'
                                        ? 'Freed! (Now owned by other_var)'
                                        : sec3State === 'dangling_crash'
                                        ? 'CORRUPTED BY *ptr = 99!'
                                        : 'Active Block [10, 20, 30]'}
                                </div>
                            </div>

                            {/* Block 0x610 */}
                            <div className={`p-4 rounded-2xl border-2 space-y-1 ${
                                sec3State === 'leaked'
                                    ? 'bg-blue-50 border-blue-500 text-blue-950'
                                    : 'bg-white border-slate-200 text-slate-400'
                            }`}>
                                <div className="text-[10px] font-mono font-bold">0x610 (12 bytes)</div>
                                <div className="text-xs font-extrabold">
                                    {sec3State === 'leaked' ? 'New Active Block' : 'Available (Free)'}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                        sec3State === 'leaked' || sec3State === 'freed_no_null' || sec3State === 'dangling_crash'
                            ? 'bg-rose-50 border-rose-200 text-rose-900 font-semibold'
                            : 'bg-emerald-50/70 border-emerald-200 text-emerald-950'
                    }`}>
                        {sec3State === 'leaked' || sec3State === 'freed_no_null' || sec3State === 'dangling_crash'
                            ? <AlertTriangle size={15} className="shrink-0 mt-0.5 text-rose-600" />
                            : <Sparkles size={15} className="shrink-0 mt-0.5 text-emerald-600" />
                        }
                        <span>{sec3Note}</span>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Safe Cleanup vs. Bugs"
                        badge={sec3State}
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
