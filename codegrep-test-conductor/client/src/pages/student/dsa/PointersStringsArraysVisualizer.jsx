import React, { useState, useEffect, useRef } from 'react';
import {
    ArrowRight,
    AlertTriangle,
    Box,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Cpu,
    Grid,
    HelpCircle,
    Layers,
    Play,
    RotateCcw,
    ShieldAlert,
    ShieldCheck,
    Sparkles,
    Terminal,
    Type,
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
    { id: 1, title: 'Pointers & Memory Addresses', subtitle: 'House Numbers in RAM', icon: Cpu, badge: '1 of 3' },
    { id: 2, title: 'Strings in Memory', subtitle: 'Character Trains & Hidden \\0', icon: Type, badge: '2 of 3' },
    { id: 3, title: 'Arrays (1D, 2D & 3D)', subtitle: 'How Flat RAM Stores Grids & Cubes', icon: Grid, badge: '3 of 3' }
];

const GARBAGE_NEIGHBORS = ['?', 'X', '#'];

const QUIZ_QUESTIONS = [
    {
        id: 'q1',
        question: 'If an integer (4 bytes) sits at RAM address 0x100 and ptr points to it, what address does ptr++ jump to?',
        options: ['0x101', '0x102', '0x104', '0x200'],
        correctIndex: 2,
        explanation: 'Pointer arithmetic jumps by the size of the data type! Since an int takes 4 bytes, ptr++ moves from 0x100 to 0x104.'
    },
    {
        id: 'q2',
        question: 'Why does the C-string "CODE" (4 letters) take 5 bytes in RAM?',
        options: [
            'Because letters are stored twice',
            'Because C/C++ appends a hidden "\\0" Null Terminator stop sign at the end',
            'Because spaces are always added automatically',
            'Because strings use 2 bytes per letter'
        ],
        correctIndex: 1,
        explanation: 'Every C-style string ends with a 1-byte "\\0" (ASCII 0) stop sign so functions like strlen() know where the string ends.'
    },
    {
        id: 'q3',
        question: 'How does your computer actually store a 2D Grid (matrix[row][col]) inside physical RAM?',
        options: [
            'As a physical 2D square chip',
            'Flattened into a single 1D row-major line of contiguous RAM lockers',
            'In random scattered folders',
            'Only in the CPU cache'
        ],
        correctIndex: 1,
        explanation: 'Physical RAM is a 1D street of addresses. 2D and 3D arrays are flattened row-by-row (Row-Major Order) into contiguous 1D slots.'
    }
];

export default function PointersStringsArraysVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [showAllSections, setShowAllSections] = useState(false);
    const [codeLang, setCodeLang] = useState('cpp');

    // ── SECTION 1: POINTERS & MEMORY ADDRESSES ───────────────────────────
    const [ptrType, setPtrType] = useState('int'); // 'int' (4B) | 'char' (1B)
    const [lockers, setLockers] = useState([42, 18, 75, 91]);
    const [ptrMode, setPtrMode] = useState('address'); // 'address' | 'deref' | 'arithmetic' | 'null' | 'wild'
    const [ptrTargetIdx, setPtrTargetIdx] = useState(0); // 0..3, or null, or -1 (wild)
    const [pulseActive, setPulseActive] = useState(false);
    const [ptrNote, setPtrNote] = useState('ptr = &score stores the house number 0x100 inside ptr.');

    const stepSize = ptrType === 'int' ? 4 : 1;
    const getAddr = (idx) => `0x${(0x100 + idx * stepSize).toString(16).toUpperCase()}`;

    const handlePtrGetAddress = () => {
        setPtrMode('address');
        setPtrTargetIdx(0);
        setPtrNote(`ptr = &score: ptr now holds ${getAddr(0)} (the house address of score).`);
        onLog?.(`Pointer set to &score (${getAddr(0)}).`);
    };

    const handlePtrDeref = () => {
        if (ptrTargetIdx === null || ptrTargetIdx < 0) {
            setPtrNote('Cannot dereference a nullptr or wild pointer! Click "ptr = &score" first.');
            return;
        }
        setPtrMode('deref');
        setPulseActive(true);
        const newVal = lockers[ptrTargetIdx] === 99 ? 42 : 99;
        setTimeout(() => {
            setLockers(prev => prev.map((v, i) => (i === ptrTargetIdx ? newVal : v)));
            setPulseActive(false);
        }, 420);
        setPtrNote(`*ptr = ${newVal}: Followed the arrow to ${getAddr(ptrTargetIdx)} and changed the value inside!`);
        onLog?.(`Dereferenced *ptr at ${getAddr(ptrTargetIdx)} -> ${newVal}.`);
    };

    const handlePtrArithmetic = () => {
        setPtrMode('arithmetic');
        const nextIdx = ptrTargetIdx === null || ptrTargetIdx < 0 ? 0 : (ptrTargetIdx + 1) % 4;
        setPtrTargetIdx(nextIdx);
        setPtrNote(`ptr++: Jumped by ${stepSize} byte${stepSize > 1 ? 's' : ''} (${ptrType}*) to locker ${getAddr(nextIdx)}.`);
        onLog?.(`Pointer arithmetic ptr++ -> ${getAddr(nextIdx)}.`);
    };

    const handlePtrNull = () => {
        setPtrMode('null');
        setPtrTargetIdx(null);
        setPtrNote('ptr = nullptr: Safe empty pointer! It intentionally points to nothing (address 0x0).');
    };

    const handlePtrWild = () => {
        setPtrMode('wild');
        setPtrTargetIdx(-1);
        setPtrNote('Warning! Wild/Dangling pointer points to an unowned RAM house — reading it can crash your program!');
    };

    const getSection1Snippets = () => {
        const addr = ptrTargetIdx !== null && ptrTargetIdx >= 0 ? getAddr(ptrTargetIdx) : '0x000';
        const val = ptrTargetIdx !== null && ptrTargetIdx >= 0 ? lockers[ptrTargetIdx] : 0;
        if (ptrMode === 'deref') {
            return {
                cpp: `int score = 42;\nint* ptr = &score;   // ptr holds ${addr}\n*ptr = ${val};          // Follow arrow & change score to ${val}!\ncout << score;       // Prints ${val}`,
                python: `# Python uses object references automatically\nbox = [42]       # Mutable container\nref = box        # Both point to the same box\nref[0] = ${val}      # Changing via ref updates box[0] -> ${val}`,
                js: `// JS uses object references under the hood\nconst house = { score: 42 };\nconst ptr = house;   // Points to the same house\nptr.score = ${val};      // Changes house.score -> ${val}`
            };
        }
        if (ptrMode === 'arithmetic') {
            return {
                cpp: `${ptrType}* ptr = &arr[0]; // Starts at 0x100\nptr++;                // Jumps +${stepSize} byte${stepSize > 1 ? 's' : ''} to ${addr}\n// Each ${ptrType} occupies ${stepSize} byte${stepSize > 1 ? 's' : ''} in RAM!`,
                python: `# Python hides raw pointer math, using index offsets:\narr = [42, 18, 75, 91]\nidx = ${ptrTargetIdx ?? 0}  # Moves to element at slot ${ptrTargetIdx ?? 0} (${val})`,
                js: `// JS TypedArrays show byte offsets:\nconst view = new ${ptrType === 'int' ? 'Int32Array' : 'Uint8Array'}([42, 18, 75, 91]);\n// Element ${ptrTargetIdx ?? 0} sits at byte offset ${(ptrTargetIdx ?? 0) * stepSize}`
            };
        }
        if (ptrMode === 'null' || ptrMode === 'wild') {
            return {
                cpp: ptrMode === 'null'
                    ? `int* ptr = nullptr;  // Safe! Points to nothing\nif (ptr != nullptr) {\n    cout << *ptr;    // Always check before dereferencing!\n}`
                    : `int* wildPtr;        // DANGER: uninitialized garbage address!\n// *wildPtr = 10;    // Undefined behavior / crash!`,
                python: ptrMode === 'null'
                    ? `ptr = None           # Safe empty reference\nif ptr is not None:\n    print(ptr)`
                    : `# Python prevents uninitialized wild pointers\n# Trying to use an undefined variable raises NameError`,
                js: ptrMode === 'null'
                    ? `let ptr = null;      // Safe empty reference\nif (ptr !== null) {\n    console.log(ptr);\n}`
                    : `let wildPtr;         // undefined — accessing properties throws TypeError!`
            };
        }
        return {
            cpp: `int score = ${lockers[0]};      // Lives at RAM house 0x100\nint* ptr = &score;   // & means "get address of score"\ncout << ptr;         // Prints 0x100`,
            python: `score = ${lockers[0]}          # Value stored in memory\nprint(hex(id(score))) # Python's internal object address`,
            js: `let score = ${lockers[0]};      // Value stored in memory\n// JS engines manage RAM addresses automatically`
        };
    };

    // ── SECTION 2: STRINGS IN MEMORY ─────────────────────────────────────
    const [wordInput, setWordInput] = useState('CODE');
    const [hasNullTerm, setHasNullTerm] = useState(true);
    const [scanPos, setScanPos] = useState(-1);
    const [isScanningStr, setIsScanningStr] = useState(false);
    const [strExperimentNote, setStrExperimentNote] = useState(
        'Type a short word and run strlen() to watch how the hidden \\0 stop sign works!'
    );
    const [strSnippetMode, setStrSnippetMode] = useState('strlen'); // 'strlen' | 'missing' | 'mutable'
    const strTimersRef = useRef([]);

    const clearStrTimers = () => {
        strTimersRef.current.forEach(t => clearTimeout(t));
        strTimersRef.current = [];
    };
    useEffect(() => () => clearStrTimers(), []);

    const chars = wordInput.split('');

    const runStrlenScan = () => {
        clearStrTimers();
        setIsScanningStr(true);
        setScanPos(-1);
        setStrSnippetMode(hasNullTerm ? 'strlen' : 'missing');
        const totalSteps = hasNullTerm ? chars.length : chars.length + GARBAGE_NEIGHBORS.length;

        for (let i = 0; i <= totalSteps; i++) {
            const t = setTimeout(() => {
                setScanPos(i);
                if (i === totalSteps) {
                    setIsScanningStr(false);
                    if (hasNullTerm) {
                        setStrExperimentNote(
                            `strlen("${wordInput}") = ${chars.length} chars, while sizeof() = ${chars.length + 1} bytes (includes the \\0 stop sign!).`
                        );
                    } else {
                        setStrExperimentNote(
                            `Danger! Without \\0, strlen() kept reading ${GARBAGE_NEIGHBORS.length} garbage bytes from neighboring RAM!`
                        );
                    }
                }
            }, (i + 1) * 320);
            strTimersRef.current.push(t);
        }
        onLog?.(`String scan run on "${wordInput}" (nullTerminator=${hasNullTerm}).`);
    };

    const handleMutateFirstChar = () => {
        if (!wordInput.length) return;
        const nextChar = wordInput[0] === 'M' ? 'C' : 'M';
        setWordInput(nextChar + wordInput.slice(1));
        setScanPos(-1);
        setStrSnippetMode('mutable');
        setStrExperimentNote(
            `Modified str[0] = '${nextChar}' in-place! In C char[], you can edit a single locker; in Python/JS, strings are immutable so a new string is created.`
        );
    };

    const getSection2Snippets = () => {
        if (strSnippetMode === 'missing') {
            return {
                cpp: `char broken[4] = {'C','O','D','E'}; // Missing '\\0'!\n// strlen(broken) keeps reading past 0x203 into garbage RAM!`,
                python: `# Python tracks string length internally,\n# so missing '\\0' buffer overflows cannot happen!`,
                js: `// JavaScript strings track .length internally,\n// so they never rely on a '\\0' stop sign.`
            };
        }
        if (strSnippetMode === 'mutable') {
            return {
                cpp: `char str[] = "${wordInput}";\nstr[0] = '${wordInput[0] || 'M'}'; // Mutable! Edits locker 0x200 directly`,
                python: `s = "${wordInput}"\n# s[0] = 'M' -> Error! Python strings are immutable\ns = "${wordInput[0] || 'M'}" + s[1:]  # Creates a brand-new string`,
                js: `let s = "${wordInput}";\n// s[0] = 'M' does nothing (strings are immutable)\ns = "${wordInput[0] || 'M'}" + s.slice(1); // Creates a new string`
            };
        }
        return {
            cpp: `char str[] = "${wordInput}"; // Allocates ${chars.length + 1} bytes (includes '\\0')\ncout << strlen(str); // ${chars.length} (stops at '\\0')\ncout << sizeof(str); // ${chars.length + 1} (total RAM bytes)`,
            python: `s = "${wordInput}"\nprint(len(s))  # ${chars.length} characters\n# Python stores length directly instead of '\\0'`,
            js: `const s = "${wordInput}";\nconsole.log(s.length); // ${chars.length} characters`
        };
    };

    // ── SECTION 3: ARRAYS (1D, 2D & 3D) ──────────────────────────────────
    const [arrayDim, setArrayDim] = useState('2d'); // '1d' | '2d' | '3d'
    const [idx1D, setIdx1D] = useState(2);
    const [coord2D, setCoord2D] = useState({ r: 1, c: 2 });
    const [coord3D, setCoord3D] = useState({ l: 1, r: 0, c: 1 });

    const arr1D = [10, 20, 30, 40, 50, 60];
    const grid2D = [
        [11, 12, 13],
        [21, 22, 23],
        [31, 32, 33]
    ];
    const cube3D = [
        [
            [1, 2],
            [3, 4]
        ],
        [
            [5, 6],
            [7, 8]
        ]
    ];

    const flat2DIndex = coord2D.r * 3 + coord2D.c;
    const flat3DIndex = coord3D.l * 4 + coord3D.r * 2 + coord3D.c;

    const getSection3Snippets = () => {
        if (arrayDim === '1d') {
            return {
                cpp: `int arr[6] = {10, 20, 30, 40, 50, 60};\n// Formula: 0x300 + (${idx1D} * 4) = 0x${(0x300 + idx1D * 4).toString(16).toUpperCase()}\nint val = arr[${idx1D}]; // O(1) instant jump -> ${arr1D[idx1D]}`,
                python: `arr = [10, 20, 30, 40, 50, 60]\nval = arr[${idx1D}]  # O(1) instant index lookup -> ${arr1D[idx1D]}`,
                js: `const arr = [10, 20, 30, 40, 50, 60];\nconst val = arr[${idx1D}]; // O(1) instant index lookup -> ${arr1D[idx1D]}`
            };
        }
        if (arrayDim === '2d') {
            return {
                cpp: `int matrix[3][3] = {{11,12,13}, {21,22,23}, {31,32,33}};\n// Row-Major offset = (${coord2D.r} * 3 + ${coord2D.c}) = slot [${flat2DIndex}]\nint val = matrix[${coord2D.r}][${coord2D.c}]; // -> ${grid2D[coord2D.r][coord2D.c]}`,
                python: `matrix = [[11,12,13], [21,22,23], [31,32,33]]\nval = matrix[${coord2D.r}][${coord2D.c}]  # Row ${coord2D.r}, Col ${coord2D.c} -> ${grid2D[coord2D.r][coord2D.c]}`,
                js: `const matrix = [[11,12,13], [21,22,23], [31,32,33]];\nconst val = matrix[${coord2D.r}][${coord2D.c}]; // Row ${coord2D.r}, Col ${coord2D.c} -> ${grid2D[coord2D.r][coord2D.c]}`
            };
        }
        return {
            cpp: `int cube[2][2][2] = {{{1,2},{3,4}}, {{5,6},{7,8}}};\n// Flat offset = (${coord3D.l}*4 + ${coord3D.r}*2 + ${coord3D.c}) = slot [${flat3DIndex}]\nint val = cube[${coord3D.l}][${coord3D.r}][${coord3D.c}]; // -> ${cube3D[coord3D.l][coord3D.r][coord3D.c]}`,
            python: `cube = [[[1,2],[3,4]], [[5,6],[7,8]]]\nval = cube[${coord3D.l}][${coord3D.r}][${coord3D.c}]  # Layer ${coord3D.l}, Row ${coord3D.r}, Col ${coord3D.c} -> ${cube3D[coord3D.l][coord3D.r][coord3D.c]}`,
            js: `const cube = [[[1,2],[3,4]], [[5,6],[7,8]]];\nconst val = cube[${coord3D.l}][${coord3D.r}][${coord3D.c}]; // -> ${cube3D[coord3D.l][coord3D.r][coord3D.c]}`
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
                            Module 1.3 Interactive Visualizations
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
                SECTION 1: POINTERS & MEMORY ADDRESSES
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(1) && (
                <section className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 1 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Pointers & Memory Addresses: House Numbers in RAM</h3>
                        </div>
                        <JargonTip term="Dereference" meaning="Following a pointer's address arrow (*ptr) to read or change the value inside that RAM house." />
                    </div>

                    {/* Pointer Playground Controls */}
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex flex-wrap items-center gap-1.5">
                                <button type="button" onClick={handlePtrGetAddress} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-900 text-white hover:bg-slate-800 cursor-pointer">
                                    ptr = &amp;score (Get Address)
                                </button>
                                <button type="button" onClick={handlePtrDeref} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 cursor-pointer">
                                    *ptr = {ptrTargetIdx !== null && ptrTargetIdx >= 0 && lockers[ptrTargetIdx] === 99 ? 42 : 99} (Change Value)
                                </button>
                                <button type="button" onClick={handlePtrArithmetic} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-emerald-50 text-emerald-800 border border-emerald-200 hover:bg-emerald-100 cursor-pointer">
                                    ptr++ (Jump Next Locker)
                                </button>
                                <button type="button" onClick={handlePtrNull} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-white text-slate-700 border border-slate-200 hover:bg-slate-100 cursor-pointer">
                                    ptr = nullptr (Safe)
                                </button>
                                <button type="button" onClick={handlePtrWild} className="px-3 py-1.5 rounded-xl text-xs font-bold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 cursor-pointer">
                                    Wild Pointer!
                                </button>
                            </div>

                            <div className="inline-flex rounded-xl bg-white border border-slate-200 p-0.5">
                                {[
                                    { id: 'int', label: 'int* (4B step)' },
                                    { id: 'char', label: 'char* (1B step)' }
                                ].map(t => (
                                    <button
                                        key={t.id}
                                        type="button"
                                        onClick={() => setPtrType(t.id)}
                                        className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold cursor-pointer ${
                                            ptrType === t.id ? 'bg-slate-900 text-white' : 'text-slate-600 hover:bg-slate-100'
                                        }`}
                                    >
                                        {t.label}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Visual Pointer -> RAM Lockers */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center p-4 rounded-2xl border border-slate-200 bg-slate-50/50">
                        {/* Pointer Box */}
                        <div className="lg:col-span-4 flex flex-col items-center gap-2">
                            <div className={`w-full max-w-[220px] p-4 rounded-2xl border-2 text-center transition-all ${
                                ptrTargetIdx === -1
                                    ? 'bg-rose-50 border-rose-400'
                                    : ptrTargetIdx === null
                                    ? 'bg-slate-100 border-slate-300'
                                    : 'bg-blue-600 text-white border-blue-700 shadow-md'
                            }`}>
                                <div className={`text-[10px] font-mono font-bold uppercase ${ptrTargetIdx !== null && ptrTargetIdx >= 0 ? 'text-blue-200' : 'text-slate-500'}`}>
                                    Pointer Variable ({ptrType}* ptr)
                                </div>
                                <div className="text-lg font-mono font-extrabold mt-1">
                                    {ptrTargetIdx === null ? 'nullptr (0x0)' : ptrTargetIdx === -1 ? '0xDEAD (???)' : getAddr(ptrTargetIdx)}
                                </div>
                                <div className={`text-[10px] mt-1 ${ptrTargetIdx !== null && ptrTargetIdx >= 0 ? 'text-blue-100' : 'text-slate-500'}`}>
                                    {ptrTargetIdx === null ? 'Safe empty pointer' : ptrTargetIdx === -1 ? 'Unowned RAM house!' : 'Stores house number'}
                                </div>
                            </div>
                        </div>

                        {/* Animated Arrow */}
                        <div className="lg:col-span-1 flex items-center justify-center">
                            {ptrTargetIdx === null ? (
                                <ShieldCheck size={24} className="text-slate-400" />
                            ) : ptrTargetIdx === -1 ? (
                                <ShieldAlert size={24} className="text-rose-500 animate-pulse" />
                            ) : (
                                <div className={`flex items-center text-blue-600 transition-transform ${pulseActive ? 'scale-125 text-emerald-500' : ''}`}>
                                    <ArrowRight size={28} />
                                </div>
                            )}
                        </div>

                        {/* RAM Locker Row */}
                        <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                            {lockers.map((val, idx) => {
                                const isTargeted = ptrTargetIdx === idx;
                                return (
                                    <div
                                        key={idx}
                                        className={`rounded-2xl border-2 p-3 text-center transition-all ${
                                            isTargeted
                                                ? pulseActive
                                                    ? 'bg-emerald-500 text-white border-emerald-600 scale-105 ring-4 ring-emerald-200'
                                                    : 'bg-white border-blue-500 ring-4 ring-blue-100 shadow-sm'
                                                : 'bg-white border-slate-200 text-slate-700'
                                        }`}
                                    >
                                        <div className={`text-[10px] font-mono font-bold ${isTargeted && pulseActive ? 'text-emerald-100' : 'text-blue-600'}`}>
                                            {getAddr(idx)}
                                        </div>
                                        <div className="text-[9px] text-slate-400 mb-1">{idx === 0 ? 'score' : `slot ${idx}`}</div>
                                        <div className="text-lg font-mono font-extrabold">{val}</div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                        ptrMode === 'wild' ? 'bg-rose-50 border-rose-200 text-rose-900' : 'bg-blue-50/70 border-blue-200 text-blue-900'
                    }`}>
                        {ptrMode === 'wild' ? <AlertTriangle size={15} className="shrink-0 mt-0.5 text-rose-600" /> : <Sparkles size={15} className="shrink-0 mt-0.5 text-blue-600" />}
                        <span>{ptrNote}</span>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Pointers & Addresses"
                        badge={ptrMode}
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
                                <span>Next Visualization: Strings in Memory</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 2: STRINGS IN MEMORY (CHAR TRAINS & \0 STOP SIGN)
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(2) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 2 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Strings in Memory: Character Trains &amp; The Hidden \0 Stop Sign</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="ASCII" meaning="A standard table where every keyboard character has a number (e.g., 'A' = 65, 'C' = 67, '\\0' = 0)." />
                            <JargonTip term="Null Terminator" meaning="A special '\\0' (value 0) byte placed at the end of a C-string to tell functions where to stop." />
                        </div>
                    </div>

                    {/* Input & 3 Experiments */}
                    <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex flex-col lg:flex-row lg:items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                            <label className="text-xs font-bold text-slate-700">Word (max 8):</label>
                            <input
                                type="text"
                                maxLength={8}
                                value={wordInput}
                                onChange={e => { setWordInput(e.target.value.toUpperCase()); setScanPos(-1); }}
                                className="w-32 px-3 py-1.5 rounded-xl border border-slate-300 bg-white font-mono text-xs font-bold uppercase focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={runStrlenScan}
                                disabled={isScanningStr}
                                className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 disabled:opacity-50 cursor-pointer"
                            >
                                <Play size={13} />
                                <span>Run strlen() vs sizeof()</span>
                            </button>
                            <button
                                type="button"
                                onClick={() => { setHasNullTerm(v => !v); setScanPos(-1); setStrSnippetMode(!hasNullTerm ? 'strlen' : 'missing'); }}
                                className={`px-3 py-2 rounded-xl text-xs font-bold border cursor-pointer ${
                                    !hasNullTerm
                                        ? 'bg-rose-600 text-white border-rose-700'
                                        : 'bg-white text-rose-700 border-rose-200 hover:bg-rose-50'
                                }`}
                            >
                                {hasNullTerm ? 'Break \\0 Stop Sign' : 'Restore \\0 Stop Sign'}
                            </button>
                            <button
                                type="button"
                                onClick={handleMutateFirstChar}
                                className="px-3 py-2 rounded-xl text-xs font-bold bg-white text-slate-800 border border-slate-200 hover:bg-slate-100 cursor-pointer"
                            >
                                Edit str[0] In-Place
                            </button>
                        </div>
                    </div>

                    {/* 1-Byte RAM Lockers */}
                    <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                            <span>strlen() = <strong className="text-blue-700">{chars.length}</strong> chars</span>
                            <span>sizeof() = <strong className="text-emerald-700">{chars.length + (hasNullTerm ? 1 : 0)}</strong> bytes in RAM</span>
                        </div>

                        <div className="flex flex-wrap items-center gap-2">
                            {chars.map((ch, idx) => {
                                const isScanning = scanPos === idx;
                                const isScanned = scanPos > idx;
                                return (
                                    <div
                                        key={idx}
                                        className={`w-20 p-2.5 rounded-xl border text-center transition-all ${
                                            isScanning
                                                ? 'bg-blue-600 text-white border-blue-700 scale-105 ring-4 ring-blue-200'
                                                : isScanned
                                                ? 'bg-emerald-50 border-emerald-300 text-emerald-900'
                                                : 'bg-white border-slate-200 text-slate-800'
                                        }`}
                                    >
                                        <div className={`text-[9px] font-mono ${isScanning ? 'text-blue-200' : 'text-slate-400'}`}>
                                            0x{(0x200 + idx).toString(16).toUpperCase()}
                                        </div>
                                        <div className="text-base font-mono font-extrabold my-0.5">&apos;{ch}&apos;</div>
                                        <div className={`text-[10px] font-mono ${isScanning ? 'text-blue-100' : 'text-slate-500'}`}>
                                            [{idx}] ASCII {ch.charCodeAt(0)}
                                        </div>
                                    </div>
                                );
                            })}

                            {/* Null Terminator Locker */}
                            {hasNullTerm && (
                                <div className={`w-24 p-2.5 rounded-xl border-2 text-center transition-all ${
                                    scanPos === chars.length
                                        ? 'bg-rose-600 text-white border-rose-700 scale-105 ring-4 ring-rose-200'
                                        : 'bg-amber-50 border-rose-300 text-rose-900'
                                }`}>
                                    <div className="text-[9px] font-mono opacity-80">0x{(0x200 + chars.length).toString(16).toUpperCase()}</div>
                                    <div className="text-base font-mono font-extrabold my-0.5">&apos;\0&apos;</div>
                                    <div className="text-[9px] font-extrabold uppercase tracking-wider bg-rose-600 text-white rounded px-1 py-0.5">
                                        STOP SIGN (0)
                                    </div>
                                </div>
                            )}

                            {/* Neighboring Garbage RAM Lockers */}
                            {!hasNullTerm && GARBAGE_NEIGHBORS.map((g, gIdx) => {
                                const overallIdx = chars.length + gIdx;
                                const isReadingGarbage = scanPos >= overallIdx;
                                return (
                                    <div
                                        key={gIdx}
                                        className={`w-20 p-2.5 rounded-xl border border-dashed text-center transition-all ${
                                            isReadingGarbage
                                                ? 'bg-rose-600 text-white border-rose-700 scale-105'
                                                : 'bg-slate-100 border-slate-300 text-slate-400'
                                        }`}
                                    >
                                        <div className="text-[9px] font-mono">0x{(0x200 + overallIdx).toString(16).toUpperCase()}</div>
                                        <div className="text-base font-mono font-extrabold my-0.5">&apos;{g}&apos;</div>
                                        <div className="text-[9px] font-bold">GARBAGE</div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    <div className={`p-3 rounded-xl border text-xs flex items-start gap-2 ${
                        !hasNullTerm ? 'bg-rose-50 border-rose-200 text-rose-900' : 'bg-blue-50/70 border-blue-200 text-blue-900'
                    }`}>
                        <Sparkles size={15} className="shrink-0 mt-0.5" />
                        <span>{strExperimentNote}</span>
                    </div>

                    <ReferenceCodeCard
                        title="Reference Code: Strings in RAM"
                        badge={strSnippetMode === 'missing' ? 'Missing \\0!' : strSnippetMode === 'mutable' ? 'In-Place Edit' : 'strlen vs sizeof'}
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
                                <span>Next Visualization: Arrays (1D, 2D &amp; 3D)</span>
                                <ChevronRight size={14} />
                            </button>
                        </div>
                    )}
                </section>
            )}

            {/* ═════════════════════════════════════════════════════════════
                SECTION 3: ARRAYS (1D, 2D & 3D)
               ═════════════════════════════════════════════════════════════ */}
            {visibleSections.includes(3) && (
                <section className={`space-y-4 ${showAllSections ? 'pt-6 border-t border-slate-200' : ''}`}>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div>
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-blue-600">Section 3 of 3</span>
                            <h3 className="text-base font-extrabold text-slate-900">Arrays (1D, 2D &amp; 3D): How Flat RAM Stores Grids &amp; Cubes</h3>
                        </div>
                        <div className="flex items-center gap-2">
                            <JargonTip term="Contiguous" meaning="Stored side-by-side in memory with zero gaps, enabling instant O(1) math lookup." />
                            <JargonTip term="Row-Major" meaning="Storing a 2D grid in 1D RAM one complete row after another." />
                        </div>
                    </div>

                    {/* Dimension Mode Switcher */}
                    <div className="flex flex-wrap items-center gap-2 p-3 bg-slate-50 rounded-2xl border border-slate-200/80">
                        <span className="text-xs font-bold text-slate-700 mr-1">Array Shape:</span>
                        {[
                            { id: '1d', label: '1D Array (Street)' },
                            { id: '2d', label: '2D Matrix (3×3 Grid)' },
                            { id: '3d', label: '3D Array (2×2×2 Cube)' }
                        ].map(m => (
                            <button
                                key={m.id}
                                type="button"
                                onClick={() => setArrayDim(m.id)}
                                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                                    arrayDim === m.id
                                        ? 'bg-slate-900 text-white border-slate-900 shadow-xs'
                                        : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-100'
                                }`}
                            >
                                {m.label}
                            </button>
                        ))}
                    </div>

                    {/* 1D Mode */}
                    {arrayDim === '1d' && (
                        <div className="p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-4">
                            <div className="flex flex-wrap items-center justify-center gap-2">
                                {arr1D.map((val, i) => (
                                    <button
                                        key={i}
                                        type="button"
                                        onClick={() => setIdx1D(i)}
                                        className={`w-20 p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                                            idx1D === i
                                                ? 'bg-blue-600 text-white border-blue-700 scale-105 ring-4 ring-blue-200'
                                                : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-100'
                                        }`}
                                    >
                                        <div className={`text-[9px] font-mono ${idx1D === i ? 'text-blue-200' : 'text-slate-400'}`}>
                                            0x{(0x300 + i * 4).toString(16).toUpperCase()}
                                        </div>
                                        <div className="text-base font-mono font-extrabold">{val}</div>
                                        <div className={`text-[10px] font-mono ${idx1D === i ? 'text-blue-100' : 'text-slate-500'}`}>arr[{i}]</div>
                                    </button>
                                ))}
                            </div>
                            <div className="p-3 rounded-xl bg-emerald-50 border border-emerald-200 text-xs font-mono text-emerald-950 text-center">
                                Address Formula: Base (0x300) + Index ({idx1D}) × 4 bytes = <strong>0x{(0x300 + idx1D * 4).toString(16).toUpperCase()}</strong> → <strong>O(1) Instant!</strong>
                            </div>
                        </div>
                    )}

                    {/* 2D Split-Screen Mode */}
                    {arrayDim === '2d' && (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                            <div className="lg:col-span-5 p-4 rounded-2xl border border-slate-200 bg-slate-50/50 space-y-2">
                                <div className="text-xs font-extrabold text-slate-800">Logical 2D Grid (Click any cell)</div>
                                <div className="grid grid-cols-3 gap-2">
                                    {grid2D.map((row, r) =>
                                        row.map((val, c) => {
                                            const active = coord2D.r === r && coord2D.c === c;
                                            return (
                                                <button
                                                    key={`${r}-${c}`}
                                                    type="button"
                                                    onClick={() => setCoord2D({ r, c })}
                                                    className={`p-3 rounded-xl border font-mono text-center transition-all cursor-pointer ${
                                                        active
                                                            ? 'bg-blue-600 text-white border-blue-700 scale-105 ring-4 ring-blue-200'
                                                            : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-100'
                                                    }`}
                                                >
                                                    <div className={`text-[9px] ${active ? 'text-blue-200' : 'text-slate-400'}`}>[{r}][{c}]</div>
                                                    <div className="text-sm font-extrabold">{val}</div>
                                                </button>
                                            );
                                        })
                                    )}
                                </div>
                            </div>

                            <div className="lg:col-span-7 p-4 rounded-2xl border border-slate-200 bg-white space-y-3">
                                <div className="text-xs font-extrabold text-slate-800">Actual Flat 1D RAM Street (Row-Major Order)</div>
                                <div className="flex flex-wrap gap-1.5">
                                    {grid2D.flat().map((val, flatIdx) => {
                                        const active = flatIdx === flat2DIndex;
                                        return (
                                            <div
                                                key={flatIdx}
                                                className={`w-14 p-2 rounded-xl border text-center font-mono transition-all ${
                                                    active
                                                        ? 'bg-emerald-500 text-white border-emerald-600 scale-105 ring-4 ring-emerald-200'
                                                        : 'bg-slate-50 text-slate-700 border-slate-200'
                                                }`}
                                            >
                                                <div className={`text-[9px] ${active ? 'text-emerald-100' : 'text-slate-400'}`}>[{flatIdx}]</div>
                                                <div className="text-xs font-extrabold">{val}</div>
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="p-2.5 rounded-xl bg-blue-50 border border-blue-200 text-[11px] font-mono text-blue-900">
                                    Offset = Base (0x300) + ({coord2D.r} × 3 + {coord2D.c}) × 4 = <strong>0x{(0x300 + flat2DIndex * 4).toString(16).toUpperCase()}</strong>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* 3D Mode */}
                    {arrayDim === '3d' && (
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-center">
                            <div className="lg:col-span-6 grid grid-cols-2 gap-3">
                                {cube3D.map((layer, l) => (
                                    <div key={l} className="p-3 rounded-2xl border border-slate-200 bg-slate-50/70 space-y-2">
                                        <div className="text-[11px] font-extrabold text-slate-700">Layer {l}</div>
                                        <div className="grid grid-cols-2 gap-1.5">
                                            {layer.map((row, r) =>
                                                row.map((val, c) => {
                                                    const active = coord3D.l === l && coord3D.r === r && coord3D.c === c;
                                                    return (
                                                        <button
                                                            key={`${l}-${r}-${c}`}
                                                            type="button"
                                                            onClick={() => setCoord3D({ l, r, c })}
                                                            className={`p-2 rounded-xl border font-mono text-center cursor-pointer transition-all ${
                                                                active
                                                                    ? 'bg-purple-600 text-white border-purple-700 scale-105 ring-2 ring-purple-300'
                                                                    : 'bg-white text-slate-800 border-slate-200 hover:bg-slate-100'
                                                            }`}
                                                        >
                                                            <div className={`text-[9px] ${active ? 'text-purple-200' : 'text-slate-400'}`}>[{l}][{r}][{c}]</div>
                                                            <div className="text-xs font-extrabold">{val}</div>
                                                        </button>
                                                    );
                                                })
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="lg:col-span-6 p-4 rounded-2xl border border-slate-200 bg-white space-y-3">
                                <div className="text-xs font-extrabold text-slate-800">Flattened 1D RAM Street (Layer 0 then Layer 1)</div>
                                <div className="flex flex-wrap gap-1.5">
                                    {cube3D.flat(2).map((val, flatIdx) => {
                                        const active = flatIdx === flat3DIndex;
                                        return (
                                            <div
                                                key={flatIdx}
                                                className={`w-12 p-2 rounded-xl border text-center font-mono transition-all ${
                                                    active
                                                        ? 'bg-purple-600 text-white border-purple-700 scale-105 ring-4 ring-purple-200'
                                                        : 'bg-slate-50 text-slate-700 border-slate-200'
                                                }`}
                                            >
                                                <div className={`text-[9px] ${active ? 'text-purple-200' : 'text-slate-400'}`}>[{flatIdx}]</div>
                                                <div className="text-xs font-extrabold">{val}</div>
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="p-2.5 rounded-xl bg-purple-50 border border-purple-200 text-[11px] font-mono text-purple-900">
                                    Offset = 0x300 + ({coord3D.l}×4 + {coord3D.r}×2 + {coord3D.c})×4 = <strong>0x{(0x300 + flat3DIndex * 4).toString(16).toUpperCase()}</strong>
                                </div>
                            </div>
                        </div>
                    )}

                    <ReferenceCodeCard
                        title={`Reference Code: ${arrayDim.toUpperCase()} Array Memory`}
                        badge={arrayDim.toUpperCase()}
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
