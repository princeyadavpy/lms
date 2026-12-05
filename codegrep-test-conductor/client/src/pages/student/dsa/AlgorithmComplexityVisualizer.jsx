import React, { useState, useEffect, useMemo } from 'react';
import {
    Play,
    Pause,
    RotateCcw,
    SkipForward,
    SkipBack,
    ArrowRight,
    Copy,
    Check,
    Terminal,
    Gauge,
    Cpu,
    CheckCircle2,
    XCircle,
    Layers,
    AlertTriangle
} from 'lucide-react';
import { useDsaVisualizerTopic } from './DsaVisualizerContext';

// ─── Multi-Language Reference Code (Module 1.2) ───────────────────────────────
const CODE_TABS = {
    c: {
        label: 'ANSI C',
        lines: [
            '/* Module 1.2: Algorithm Representation & Complexity */',
            'int findMax(int arr[], int n) {',
            '    int max = arr[0];              /* Step 1: O(1) */',
            '    for (int i = 1; i < n; i++) {  /* Step 2: runs n-1 times */',
            '        if (arr[i] > max)          /* Step 3: compare */',
            '            max = arr[i];          /* Step 4: update max */',
            '    }',
            '    return max;                    /* Time: O(N), Space: O(1) */',
            '}',
            '',
            '/* Big-O Building Blocks */',
            'int getFirst(int arr[]) { return arr[0]; }          /* O(1) */',
            'void halve(int n) { while (n > 1) n /= 2; }         /* O(log N) */',
            'void singlePass(int n) { for (int i=0; i<n; i++); } /* O(N) */',
            'void pairs(int n) {                                 /* O(N^2) */',
            '    for (int i=0; i<n; i++) for (int j=0; j<n; j++);',
            '}',
            'int* cloneArr(int n) { return malloc(n * sizeof(int)); } /* O(N) Space */'
        ]
    },
    python: {
        label: 'Python',
        lines: [
            '# Module 1.2: Algorithm Representation & Complexity',
            'def find_max(arr):',
            '    max_val = arr[0]               # Step 1: O(1)',
            '    for i in range(1, len(arr)):   # Step 2: runs n-1 times',
            '        if arr[i] > max_val:       # Step 3: compare',
            '            max_val = arr[i]       # Step 4: update max',
            '    # Loop complete',
            '    return max_val                 # Time: O(N), Space: O(1)',
            '',
            '# Big-O Building Blocks',
            'def get_first(arr): return arr[0]                   # O(1)',
            'def halve(n):',
            '    while n > 1: n //= 2                            # O(log N)',
            'def single_pass(n):',
            '    for i in range(n): pass                         # O(N)',
            'def pairs(n):',
            '    for i in range(n):',
            '        for j in range(n): pass                     # O(N^2)'
        ]
    },
    javascript: {
        label: 'JavaScript',
        lines: [
            '// Module 1.2: Algorithm Representation & Complexity',
            'function findMax(arr) {',
            '    let max = arr[0];              // Step 1: O(1)',
            '    for (let i = 1; i < arr.length; i++) { // Step 2: n-1 times',
            '        if (arr[i] > max)          // Step 3: compare',
            '            max = arr[i];          // Step 4: update max',
            '    }',
            '    return max;                    // Time: O(N), Space: O(1)',
            '}',
            '',
            '// Big-O Building Blocks',
            'const getFirst = (arr) => arr[0];                   // O(1)',
            'function halve(n) { while (n > 1) n = Math.floor(n / 2); } // O(log N)',
            'function singlePass(n) { for (let i = 0; i < n; i++) {} }  // O(N)',
            'function pairs(n) {                                 // O(N^2)',
            '    for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {}',
            '}',
            'const cloneArr = (n) => new Array(n).fill(0);       // O(N) Space'
        ]
    },
    pseudo: {
        label: 'Pseudocode',
        lines: [
            '// Module 1.2: Algorithm Representation & Complexity',
            'ALGORITHM FindMax(arr, n):',
            '    SET max <- arr[0]',
            '    FOR i <- 1 TO n - 1 DO',
            '        IF arr[i] > max THEN',
            '            SET max <- arr[i]',
            '        END IF',
            '    RETURN max',
            'END ALGORITHM',
            '',
            '// Big-O Patterns',
            'O(1)     : Direct index lookup -> arr[0]',
            'O(log N) : Halve problem size -> WHILE n > 1 DO n <- n / 2',
            'O(N)     : Single loop over N items -> FOR i <- 0 TO n - 1',
            'O(N^2)   : Nested loop pairs -> FOR i TO n: FOR j TO n',
            'O(N) RAM : Allocate extra array of size N',
            '',
            ''
        ]
    }
};

// ─── Referencing Code & Step-Count Lookup Table ───────────────────────────────
const LOOKUP_ROWS = [
    {
        line: 'L12',
        code: 'return arr[0];',
        meaning: '1 primitive step regardless of input size N',
        complexity: 'O(1) Constant Time'
    },
    {
        line: 'L13',
        code: 'while (n > 1) n /= 2;',
        meaning: 'Halves remaining work on every iteration',
        complexity: 'O(log N) Logarithmic Time'
    },
    {
        line: 'L14',
        code: 'for (int i = 0; i < n; i++)',
        meaning: 'Single pass over all N items',
        complexity: 'O(N) Linear Time'
    },
    {
        line: 'L15–L16',
        code: 'for (int i=0; i<n; i++) for (int j=0; j<n; j++);',
        meaning: 'Nested loop checking all N × N pairs',
        complexity: 'O(N²) Quadratic Time'
    },
    {
        line: 'L18',
        code: 'int *copy = malloc(n * sizeof(int));',
        meaning: 'Allocates extra memory proportional to N',
        complexity: 'O(N) Auxiliary Space'
    }
];

const SEARCH_ARRAY = [12, 35, 7, 49, 23, 64, 18, 91];

// ─── Quiz Questions ───────────────────────────────────────────────────────────
const QUIZ_QUESTIONS = [
    {
        id: 1,
        question: 'If an algorithm takes 5N + 12 primitive operations, what is its Big-O time complexity?',
        options: ['O(5N)', 'O(N)', 'O(N²)'],
        correctIndex: 1,
        explanation: 'Big-O drops constant multipliers (5) and lower-order constants (+12), leaving O(N) linear growth.'
    },
    {
        id: 2,
        question: 'Which Flowchart shape represents a Yes/No condition like "arr[i] > max?"?',
        options: ['Oval', 'Rectangle', 'Diamond'],
        correctIndex: 2,
        explanation: 'Diamonds represent branching decisions (True/False or Yes/No) in standard flowcharts.'
    },
    {
        id: 3,
        question: 'In Linear Search, when does the Best Case Ω(1) happen?',
        options: [
            'When the target is at index 0 (the very first item)',
            'When the target is not in the array at all',
            'When the array is sorted in descending order'
        ],
        correctIndex: 0,
        explanation: 'If the target sits at arr[0], Linear Search finds it on the very first comparison — just 1 step!'
    }
];

// ─── Section 1: Step-by-Step Timeline for FindMax([14, 42, 9, 87, 31]) ────────
const FIND_MAX_ARRAY = [14, 42, 9, 87, 31];

function buildFindMaxSteps(arr) {
    const steps = [
        {
            recipeStep: 1,
            flowNode: 'start',
            codeLine: 2,
            i: null,
            maxVal: null,
            narration: 'START: Begin findMax() with 5 scores [14, 42, 9, 87, 31].'
        },
        {
            recipeStep: 1,
            flowNode: 'init',
            codeLine: 3,
            i: 0,
            maxVal: arr[0],
            narration: `Initialize max = arr[0] = ${arr[0]}. Assume the first score is the largest so far.`
        }
    ];

    let curMax = arr[0];
    for (let i = 1; i < arr.length; i++) {
        steps.push({
            recipeStep: 2,
            flowNode: 'loop',
            codeLine: 4,
            i,
            maxVal: curMax,
            narration: `Check loop condition: i = ${i} < ${arr.length} (YES). Inspect arr[${i}] = ${arr[i]}.`
        });
        const bigger = arr[i] > curMax;
        steps.push({
            recipeStep: 3,
            flowNode: 'compare',
            codeLine: 5,
            i,
            maxVal: curMax,
            narration: `Compare arr[${i}] (${arr[i]}) > max (${curMax})? ${bigger ? 'YES! New champion found.' : 'NO, keep current max.'}`
        });
        if (bigger) {
            curMax = arr[i];
            steps.push({
                recipeStep: 3,
                flowNode: 'update',
                codeLine: 6,
                i,
                maxVal: curMax,
                narration: `Update max = ${curMax}.`
            });
        }
    }

    steps.push({
        recipeStep: 4,
        flowNode: 'end',
        codeLine: 8,
        i: arr.length,
        maxVal: curMax,
        narration: `Loop finished (i = ${arr.length} < ${arr.length} is NO). Return max = ${curMax}!`
    });
    return steps;
}

// ─── Left Code Window Card (Always Crisp macOS Terminal Frame) ────────────────
function Module1CodeWindow({ activeLine, lang, onLangChange, timeLabel, spaceLabel }) {
    const [copied, setCopied] = useState(false);
    const currentTab = CODE_TABS[lang] || CODE_TABS.c;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(currentTab.lines.filter(Boolean).join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="bg-[#0D181B] rounded-2xl border border-[#1E2E33] shadow-lg overflow-hidden flex flex-col">
            <div className="px-4 py-2.5 bg-[#111E22] border-b border-[#1E2E33] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 mr-1">
                        <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" />
                    </div>
                    <Terminal className="w-3.5 h-3.5 text-[#2DD4BF]" />
                    <span className="font-mono text-xs font-semibold text-slate-200">
                        &gt;_ module_01_complexity.c
                    </span>
                </div>
                <div className="flex flex-wrap items-center gap-1">
                    {Object.entries(CODE_TABS).map(([key, item]) => (
                        <button
                            key={key}
                            type="button"
                            onClick={() => onLangChange(key)}
                            className={`px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors ${
                                lang === key
                                    ? 'bg-[#2DD4BF] text-[#091315]'
                                    : 'text-slate-300 hover:text-white hover:bg-[#1E2E33]'
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                    <button
                        type="button"
                        onClick={handleCopy}
                        className="ml-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#142327] text-slate-200 hover:bg-[#1E2E33] border border-[#263B42]"
                    >
                        {copied ? <Check className="w-3 h-3 text-[#2DD4BF]" /> : <Copy className="w-3 h-3" />}
                        {copied ? 'Copied' : 'Copy'}
                    </button>
                </div>
            </div>

            <div className="p-3 font-mono text-[11.5px] leading-relaxed overflow-x-auto max-h-[380px]">
                {currentTab.lines.map((line, idx) => {
                    if (line === '' && idx >= currentTab.lines.length - 2) return null;
                    const lineNum = idx + 1;
                    const isActive = activeLine === lineNum;
                    return (
                        <div
                            key={lineNum}
                            className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                isActive
                                    ? 'bg-[#2DD4BF]/15 border-l-2 border-[#2DD4BF] text-white'
                                    : 'text-slate-300 border-l-2 border-transparent'
                            }`}
                        >
                            <span className="w-6 shrink-0 select-none text-slate-500 text-right mr-3">
                                {lineNum}
                            </span>
                            <span className="whitespace-pre">{line}</span>
                        </div>
                    );
                })}
            </div>

            <div className="px-4 py-2 bg-[#111E22] border-t border-[#1E2E33] flex items-center justify-between text-xs font-mono">
                <span className="text-slate-400">
                    Time: <span className="text-[#2DD4BF] font-bold">{timeLabel}</span>
                </span>
                <span className="text-slate-400">
                    Space: <span className="text-[#2DD4BF] font-bold">{spaceLabel}</span>
                </span>
            </div>
        </div>
    );
}

export default function AlgorithmComplexityVisualizer({ onLog }) {
    const dsaCtx = useDsaVisualizerTopic();
    const defaultSection = useMemo(() => {
        const title = dsaCtx?.lessonTitle || '';
        if (/big\s*o|omega|theta|asymptotic/i.test(title)) return 2;
        if (/time\s*complexity|space\s*complexity|best.*worst/i.test(title)) return 3;
        return 1;
    }, [dsaCtx?.lessonTitle]);
    const [sectionSelection, setSectionSelection] = useState({
        title: dsaCtx?.lessonTitle || '',
        id: defaultSection,
    });
    const activeSection = sectionSelection.title === (dsaCtx?.lessonTitle || '') ? sectionSelection.id : defaultSection;
    const setActiveSection = (id) => setSectionSelection({ title: dsaCtx?.lessonTitle || '', id });
    const [codeLang, setCodeLang] = useState('c');
    const [consoleLogs, setConsoleLogs] = useState([
        'Module 1.2 ready: Step through Section 1 to see Recipe, Flowchart & Code sync live!'
    ]);

    const pushConsole = (msg) => {
        setConsoleLogs((prev) => [msg, ...prev].slice(0, 6));
        if (onLog) onLog(msg);
    };

    // ─── Section 1: Recipe -> Flowchart -> Code ──────────────────────────────
    const findMaxSteps = useMemo(() => buildFindMaxSteps(FIND_MAX_ARRAY), []);
    const [sec1Idx, setSec1Idx] = useState(0);
    const [sec1Playing, setSec1Playing] = useState(false);
    const sec1Cur = findMaxSteps[sec1Idx];

    useEffect(() => {
        if (!sec1Playing || sec1Idx >= findMaxSteps.length - 1) return undefined;
        const timer = setTimeout(() => {
            setSec1Idx((i) => {
                const next = Math.min(i + 1, findMaxSteps.length - 1);
                if (next >= findMaxSteps.length - 1) setSec1Playing(false);
                return next;
            });
        }, 950);
        return () => clearTimeout(timer);
    }, [sec1Playing, sec1Idx, findMaxSteps.length]);

    // ─── Section 2: Operation Counter & Big-O Speedometer ─────────────────────
    const [inputN, setInputN] = useState(8);
    const [dropConstants, setDropConstants] = useState(false);
    const [sec2FocusLine, setSec2FocusLine] = useState(12);

    const logSteps = Math.max(0, Math.floor(Math.log2(inputN)));
    const halvingChain = useMemo(() => {
        const chain = [inputN];
        let v = inputN;
        while (v > 1) {
            v = Math.floor(v / 2);
            chain.push(v);
        }
        return chain;
    }, [inputN]);

    const handleNChange = (val) => {
        setInputN(val);
        pushConsole(`Input Size N set to ${val}: O(1)=1 op, O(log N)=${Math.floor(Math.log2(val))} ops, O(N)=${val} ops, O(N²)=${val * val} ops.`);
    };

    // ─── Section 3: Best / Average / Worst Case + Space RAM Meter ─────────────
    const searchArr = SEARCH_ARRAY;
    const [targetCase, setTargetCase] = useState('best'); // 'best' | 'avg' | 'worst'
    const [spaceMode, setSpaceMode] = useState('o1'); // 'o1' | 'on'

    const searchTrace = useMemo(() => {
        const target = targetCase === 'best' ? 12 : targetCase === 'avg' ? 23 : 99;
        let checks = 0;
        let foundIdx = -1;
        for (let i = 0; i < SEARCH_ARRAY.length; i++) {
            checks += 1;
            if (SEARCH_ARRAY[i] === target) {
                foundIdx = i;
                break;
            }
        }
        return { target, checks, foundIdx };
    }, [targetCase]);

    // ─── Mini Quiz ────────────────────────────────────────────────────────────
    const [quizAnswers, setQuizAnswers] = useState({});

    // Dynamic Code Window Sync
    const activeCodeLine =
        activeSection === 1
            ? sec1Cur.codeLine
            : activeSection === 2
                ? sec2FocusLine
                : spaceMode === 'on'
                    ? 18
                    : 14;

    const timeBadge =
        activeSection === 1
            ? 'O(N)'
            : activeSection === 2
                ? sec2FocusLine === 12
                    ? 'O(1)'
                    : sec2FocusLine === 13
                        ? 'O(log N)'
                        : sec2FocusLine === 14
                            ? 'O(N)'
                            : 'O(N²)'
                : targetCase === 'best'
                    ? 'Ω(1)'
                    : targetCase === 'avg'
                        ? 'Θ(N)'
                        : 'O(N)';

    const spaceBadge = activeSection === 3 && spaceMode === 'on' ? 'O(N)' : 'O(1)';

    const sectionPills = [
        { id: 1, title: '1. Representation Translator', Icon: Layers },
        { id: 2, title: '2. Big-O Speedometer', Icon: Gauge },
        { id: 3, title: '3. Case & Space Meter', Icon: Cpu }
    ];

    const recipeItems = [
        { step: 1, text: '1. Assume first score (14) is max.' },
        { step: 2, text: '2. Check the next score in the bag.' },
        { step: 3, text: '3. If bigger than max, replace max.' },
        { step: 4, text: '4. When bag ends, return max!' }
    ];

    const flowNodeStyle = (nodeId) =>
        sec1Cur.flowNode === nodeId
            ? 'fill-[#134E4A] stroke-[#0F766E] text-white dark:fill-[#2DD4BF] dark:stroke-[#5EEAD4]'
            : 'fill-white stroke-[#CBD5E1] dark:fill-[#0D181B] dark:stroke-[#263B42]';

    const flowTextStyle = (nodeId) =>
        sec1Cur.flowNode === nodeId
            ? 'fill-white dark:fill-[#091315] font-bold'
            : 'fill-[#0F172A] dark:fill-[#E2E8F0] font-semibold';

    return (
        <div className="space-y-6 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-6 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Horizontal Segmented Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    {dsaCtx?.moduleNumber && dsaCtx?.lessonOrder ? `MODULE ${dsaCtx.moduleNumber}.${dsaCtx.lessonOrder}` : 'COMPLEXITY'}
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-slate-200/80 shadow-xs dark:bg-[#0D181B] dark:border-[#1E2E33]">
                    {sectionPills.map((sec) => {
                        const isActive = activeSection === sec.id;
                        const IconComp = sec.Icon;
                        return (
                            <button
                                key={sec.id}
                                type="button"
                                onClick={() => {
                                    setActiveSection(sec.id);
                                    pushConsole(`Switched to ${sec.title}`);
                                }}
                                className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                                    isActive
                                        ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                        : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                                }`}
                            >
                                <IconComp className="w-3.5 h-3.5" />
                                <span>{sec.title}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Main Two-Column Studio: Left Code Window + Right Interactive Lab */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* LEFT COLUMN (5 cols): Synchronized Code Window */}
                <div className="lg:col-span-5 space-y-4">
                    <Module1CodeWindow
                        activeLine={activeCodeLine}
                        lang={codeLang}
                        onLangChange={(l) => {
                            setCodeLang(l);
                            pushConsole(`Switched code view to ${CODE_TABS[l].label}.`);
                        }}
                        timeLabel={timeBadge}
                        spaceLabel={spaceBadge}
                    />
                </div>

                {/* RIGHT COLUMN (7 cols): Active Visualization */}
                <div className="lg:col-span-7 space-y-4">
                    {/* ═══ SECTION 1: RECIPE -> FLOWCHART -> CODE ═══ */}
                    {activeSection === 1 && (
                        <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                    <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        1. Find Largest Score in Bag [14, 42, 9, 87, 31]
                                    </h3>
                                    <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                                        Step through to watch Plain English, Flowchart, and Code light up together!
                                    </p>
                                </div>
                                <span className="px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4] dark:border-[#2DD4BF]/30">
                                    maxSoFar = {sec1Cur.maxVal ?? '—'}
                                </span>
                            </div>

                            {/* Array Tiles */}
                            <div className="flex flex-wrap justify-center gap-2.5 p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                {FIND_MAX_ARRAY.map((val, idx) => {
                                    const isCurrent = sec1Cur.i === idx;
                                    return (
                                        <div key={idx} className="flex flex-col items-center">
                                            <div
                                                className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center font-mono text-sm font-bold transition-all ${
                                                    isCurrent
                                                        ? 'bg-[#134E4A] border-[#0F766E] text-white dark:bg-[#2DD4BF] dark:border-[#5EEAD4] dark:text-[#091315] scale-105'
                                                        : 'bg-white dark:bg-[#142327] border-[#CBD5E1] dark:border-[#263B42] text-[#0F172A] dark:text-[#F8FAFC]'
                                                }`}
                                            >
                                                {val}
                                            </div>
                                            <span className="text-[10px] font-mono text-[#475569] dark:text-[#94A3B8] mt-1">
                                                arr[{idx}]
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Side-by-Side Recipe Card & Interactive SVG Flowchart */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {/* Plain English Recipe */}
                                <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] space-y-2">
                                    <div className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        Plain English Recipe
                                    </div>
                                    {recipeItems.map((item) => {
                                        const active = sec1Cur.recipeStep === item.step;
                                        return (
                                            <div
                                                key={item.step}
                                                className={`px-3 py-2 rounded-lg text-xs border transition-colors ${
                                                    active
                                                        ? 'bg-[#ECFDF5] border-[#0F766E] text-[#047857] font-semibold dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF] dark:text-[#5EEAD4]'
                                                        : 'bg-white dark:bg-[#111E22] border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]'
                                                }`}
                                            >
                                                {item.text}
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Interactive SVG Flowchart */}
                                <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] flex flex-col items-center">
                                    <div className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] self-start mb-1">
                                        Visual Flowchart
                                    </div>
                                    <svg viewBox="0 0 240 245" className="w-full max-w-[230px] h-auto">
                                        {/* START Oval */}
                                        <rect x="70" y="6" width="100" height="26" rx="13" strokeWidth="1.8" className={flowNodeStyle('start')} />
                                        <text x="120" y="23" textAnchor="middle" fontSize="10" className={flowTextStyle('start')}>START</text>
                                        <line x1="120" y1="32" x2="120" y2="46" stroke="#64748B" strokeWidth="1.5" />

                                        {/* max = arr[0] */}
                                        <rect x="55" y="46" width="130" height="28" rx="4" strokeWidth="1.8" className={flowNodeStyle('init')} />
                                        <text x="120" y="64" textAnchor="middle" fontSize="10" className={flowTextStyle('init')}>max = arr[0]</text>
                                        <line x1="120" y1="74" x2="120" y2="88" stroke="#64748B" strokeWidth="1.5" />

                                        {/* i < N? Diamond */}
                                        <polygon points="120,88 170,110 120,132 70,110" strokeWidth="1.8" className={flowNodeStyle('loop')} />
                                        <text x="120" y="114" textAnchor="middle" fontSize="10" className={flowTextStyle('loop')}>i &lt; N?</text>

                                        {/* YES -> arr[i] > max? */}
                                        <line x1="120" y1="132" x2="120" y2="148" stroke="#64748B" strokeWidth="1.5" />
                                        <text x="128" y="143" fontSize="8" fill="#10B981" fontWeight="bold">YES</text>

                                        <polygon points="120,148 178,172 120,196 62,172" strokeWidth="1.8" className={flowNodeStyle('compare')} />
                                        <text x="120" y="175" textAnchor="middle" fontSize="9.5" className={flowTextStyle('compare')}>arr[i] &gt; max?</text>

                                        {/* YES -> update max */}
                                        <line x1="120" y1="196" x2="120" y2="210" stroke="#64748B" strokeWidth="1.5" />
                                        <rect x="55" y="210" width="130" height="26" rx="4" strokeWidth="1.8" className={flowNodeStyle('update')} />
                                        <text x="120" y="227" textAnchor="middle" fontSize="10" className={flowTextStyle('update')}>max = arr[i]</text>

                                        {/* NO -> END */}
                                        <line x1="170" y1="110" x2="208" y2="110" stroke="#64748B" strokeWidth="1.5" />
                                        <text x="180" y="105" fontSize="8" fill="#F87171" fontWeight="bold">NO</text>
                                        <rect x="184" y="118" width="52" height="26" rx="13" strokeWidth="1.8" className={flowNodeStyle('end')} />
                                        <text x="210" y="135" textAnchor="middle" fontSize="9.5" className={flowTextStyle('end')}>END</text>
                                    </svg>
                                </div>
                            </div>

                            {/* Narration & Controls */}
                            <div className="p-3 rounded-xl bg-[#ECFDF5] dark:bg-[#2DD4BF]/10 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 text-xs font-medium text-[#047857] dark:text-[#5EEAD4]">
                                {sec1Cur.narration}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSec1Playing(false);
                                            const next = Math.max(0, sec1Idx - 1);
                                            setSec1Idx(next);
                                            pushConsole(findMaxSteps[next].narration);
                                        }}
                                        disabled={sec1Idx <= 0}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#142327] disabled:opacity-40"
                                    >
                                        <SkipBack className="w-3.5 h-3.5" />
                                        Back
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setSec1Playing((p) => !p)}
                                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white dark:bg-[#2DD4BF] dark:hover:bg-[#5EEAD4] dark:text-[#091315]"
                                    >
                                        {sec1Playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                        {sec1Playing ? 'Pause' : 'Auto-Play'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSec1Playing(false);
                                            const next = Math.min(findMaxSteps.length - 1, sec1Idx + 1);
                                            setSec1Idx(next);
                                            pushConsole(findMaxSteps[next].narration);
                                        }}
                                        disabled={sec1Idx >= findMaxSteps.length - 1}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#142327] disabled:opacity-40"
                                    >
                                        Step
                                        <SkipForward className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSec1Playing(false);
                                            setSec1Idx(0);
                                            pushConsole('Reset Section 1 FindMax translator.');
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#142327] text-[#475569] dark:text-[#94A3B8]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                        Reset
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setActiveSection(2)}
                                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#5EEAD4] dark:text-[#091315]"
                                >
                                    Next Visualization
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* ═══ SECTION 2: OPERATION COUNTER & BIG-O SPEEDOMETER ═══ */}
                    {activeSection === 2 && (
                        <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                    <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        2. Operation Counter &amp; Big-O Speedometer
                                    </h3>
                                    <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                                        Drag N to watch 4 code machines execute side-by-side. Click any machine to sync its code line!
                                    </p>
                                </div>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#ECFDF5] text-[#0F766E] border border-[#CCFBF1] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4] dark:border-[#2DD4BF]/30">
                                    <Gauge className="w-3.5 h-3.5" />
                                    N = {inputN}
                                </span>
                            </div>

                            {/* Slider & Presets */}
                            <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] space-y-2.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <label className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        Input Size N: <span className="font-mono text-[#0F766E] dark:text-[#2DD4BF]">{inputN}</span>
                                    </label>
                                    <div className="flex items-center gap-1.5">
                                        {[4, 10, 25].map((preset) => (
                                            <button
                                                key={preset}
                                                type="button"
                                                onClick={() => handleNChange(preset)}
                                                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold border ${
                                                    inputN === preset
                                                        ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                        : 'bg-white dark:bg-[#111E22] text-[#475569] dark:text-[#94A3B8] border-[#CBD5E1] dark:border-[#263B42]'
                                                }`}
                                            >
                                                N = {preset}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <input
                                    type="range"
                                    min={1}
                                    max={30}
                                    value={inputN}
                                    onChange={(e) => handleNChange(Number(e.target.value))}
                                    className="w-full accent-[#134E4A] dark:accent-[#2DD4BF]"
                                />
                            </div>

                            {/* 4 Code Machines */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                {/* O(1) */}
                                <button
                                    type="button"
                                    onClick={() => setSec2FocusLine(12)}
                                    className="text-left p-3.5 rounded-xl border bg-[#ECFDF5]/60 border-[#A7F3D0] dark:bg-[#0D181B] dark:border-[#2DD4BF]/40 space-y-1.5"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold text-[#047857] dark:text-[#5EEAD4]">O(1) Constant</span>
                                        <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]">
                                            1 op
                                        </span>
                                    </div>
                                    <p className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                        Grab <code className="font-mono">arr[0]</code>. Always 1 step — even if N = 1,000,000!
                                    </p>
                                </button>

                                {/* O(log N) */}
                                <button
                                    type="button"
                                    onClick={() => setSec2FocusLine(13)}
                                    className="text-left p-3.5 rounded-xl border bg-[#F8FAFC] border-[#E2E8F0] dark:bg-[#0D181B] dark:border-[#1E2E33] space-y-1.5"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">O(log N) Logarithmic</span>
                                        <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#ECFDF5] text-[#0F766E] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4]">
                                            {logSteps} ops
                                        </span>
                                    </div>
                                    <div className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8] truncate">
                                        Halving: {halvingChain.join(' → ')}
                                    </div>
                                </button>

                                {/* O(N) */}
                                <button
                                    type="button"
                                    onClick={() => setSec2FocusLine(14)}
                                    className="text-left p-3.5 rounded-xl border bg-[#F8FAFC] border-[#E2E8F0] dark:bg-[#0D181B] dark:border-[#1E2E33] space-y-1.5"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">O(N) Linear</span>
                                        <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#FEF3C7] text-[#B45309] dark:bg-amber-400/15 dark:text-amber-300">
                                            {inputN} ops
                                        </span>
                                    </div>
                                    <div className="w-full h-2 rounded-full bg-[#E2E8F0] dark:bg-[#1E2E33] overflow-hidden">
                                        <div
                                            className="h-full bg-[#134E4A] dark:bg-[#2DD4BF]"
                                            style={{ width: `${(inputN / 30) * 100}%` }}
                                        />
                                    </div>
                                    <p className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                        Single loop: doubles when N doubles.
                                    </p>
                                </button>

                                {/* O(N^2) */}
                                <button
                                    type="button"
                                    onClick={() => setSec2FocusLine(15)}
                                    className="text-left p-3.5 rounded-xl border bg-[#FFF1F2]/70 border-[#FECDD3] dark:bg-[#0D181B] dark:border-rose-400/40 space-y-1.5"
                                >
                                    <div className="flex items-center justify-between">
                                        <span className="text-xs font-bold text-[#BE123C] dark:text-rose-300">O(N²) Quadratic</span>
                                        <span className="px-2 py-0.5 rounded-full text-[11px] font-mono font-bold bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30">
                                            {inputN * inputN} ops
                                        </span>
                                    </div>
                                    {inputN >= 15 && (
                                        <div className="inline-flex items-center gap-1 text-[10px] font-bold text-[#B45309] dark:text-amber-300">
                                            <AlertTriangle className="w-3 h-3" />
                                            SLOWDOWN WARNING: N² Explodes!
                                        </div>
                                    )}
                                    <div className="flex flex-wrap gap-0.5 max-h-10 overflow-hidden">
                                        {Array.from({ length: Math.min(inputN * inputN, 48) }).map((_, idx) => (
                                            <span key={idx} className="w-1.5 h-1.5 rounded-[2px] bg-[#BE123C] dark:bg-rose-400" />
                                        ))}
                                    </div>
                                </button>
                            </div>

                            {/* Drop Constants Rule Toggle */}
                            <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] flex flex-wrap items-center justify-between gap-2">
                                <div className="text-xs">
                                    <span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        Drop Constants Rule:
                                    </span>{' '}
                                    <span className="text-[#475569] dark:text-[#94A3B8]">
                                        {dropConstants
                                            ? `3N + 5 = ${3 * inputN + 5} ops, still straight-line O(N) compared to N² = ${inputN * inputN}!`
                                            : `Toggle to compare 3N + 5 (${3 * inputN + 5}) vs N (${inputN}) vs N² (${inputN * inputN}).`}
                                    </span>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setDropConstants((d) => !d);
                                        pushConsole('Toggled Drop Constants Rule (3N + 5 -> O(N)).');
                                    }}
                                    className="px-3 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    {dropConstants ? 'Hide 3N + 5' : 'Show 3N + 5 → O(N)'}
                                </button>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    type="button"
                                    onClick={() => setActiveSection(3)}
                                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#5EEAD4] dark:text-[#091315]"
                                >
                                    Next Visualization
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    )}

                    {/* ═══ SECTION 3: BEST / AVERAGE / WORST + SPACE RAM METER ═══ */}
                    {activeSection === 3 && (
                        <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-5">
                            {/* Part A: Linear Search Target Game */}
                            <div className="space-y-3">
                                <div>
                                    <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        3A. Best (Ω), Average (Θ), Worst (O) Case Game
                                    </h3>
                                    <p className="text-xs text-[#475569] dark:text-[#94A3B8]">
                                        Click a target scenario on <code className="font-mono">[12, 35, 7, 49, 23, 64, 18, 91]</code>:
                                    </p>
                                </div>

                                <div className="flex flex-wrap gap-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTargetCase('best');
                                            pushConsole('Best Case Ω(1): Target 12 found at index 0 in 1 step!');
                                        }}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                                            targetCase === 'best'
                                                ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#2DD4BF] dark:border-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]'
                                        }`}
                                    >
                                        Best Case Ω(1) · Target = 12
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTargetCase('avg');
                                            pushConsole('Average Case Θ(N): Target 23 found at index 4 in 5 steps.');
                                        }}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                                            targetCase === 'avg'
                                                ? 'bg-[#FEF3C7] border-[#B45309] text-[#B45309] dark:bg-amber-400/20 dark:border-amber-400 dark:text-amber-300'
                                                : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]'
                                        }`}
                                    >
                                        Average Case Θ(N) · Target = 23
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTargetCase('worst');
                                            pushConsole('Worst Case O(N): Target 99 not found after scanning all 8 elements.');
                                        }}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${
                                            targetCase === 'worst'
                                                ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C] dark:bg-rose-400/20 dark:border-rose-400 dark:text-rose-300'
                                                : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]'
                                        }`}
                                    >
                                        Worst Case O(N) · Target = 99
                                    </button>
                                </div>

                                <div className="flex flex-wrap justify-center gap-2 p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    {searchArr.map((val, idx) => {
                                        const isMatch = idx === searchTrace.foundIdx;
                                        const wasScanned = idx < searchTrace.checks;
                                        let style = 'bg-white dark:bg-[#142327] border-[#CBD5E1] dark:border-[#263B42] text-[#475569] dark:text-[#94A3B8]';
                                        if (isMatch) {
                                            style = 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#2DD4BF]/20 dark:border-[#2DD4BF] dark:text-[#5EEAD4] font-bold';
                                        } else if (wasScanned) {
                                            style = 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C] dark:bg-rose-400/15 dark:border-rose-400/40 dark:text-rose-300';
                                        }
                                        return (
                                            <div key={idx} className="flex flex-col items-center">
                                                <div className={`w-10 h-10 rounded-lg border-2 flex items-center justify-center font-mono text-xs font-bold ${style}`}>
                                                    {val}
                                                </div>
                                                <span className="text-[10px] font-mono text-[#475569] dark:text-[#94A3B8] mt-1">[{idx}]</span>
                                            </div>
                                        );
                                    })}
                                </div>

                                <div className="text-xs font-medium text-[#0F172A] dark:text-[#E2E8F0]">
                                    Result: Checked <span className="font-mono font-bold">{searchTrace.checks}</span> of {searchArr.length} elements{' '}
                                    {searchTrace.foundIdx >= 0
                                        ? `(Found ${searchTrace.target} at index ${searchTrace.foundIdx}!)`
                                        : `(${searchTrace.target} not in array!)`}
                                </div>
                            </div>

                            {/* Part B: Space Complexity RAM Meter */}
                            <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E2E33] space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <div className="flex items-center gap-2">
                                        <Cpu className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                                        <span className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                            3B. Space Complexity RAM Meter
                                        </span>
                                    </div>
                                    <div className="flex gap-1.5">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSpaceMode('o1');
                                                pushConsole('Space Mode O(1): Allocated 1 sum variable (4 Bytes).');
                                            }}
                                            className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                                                spaceMode === 'o1'
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            O(1) In-Place Sum
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setSpaceMode('on');
                                                pushConsole('Space Mode O(N): Allocated cloned array of 8 ints (32 Bytes).');
                                            }}
                                            className={`px-3 py-1 rounded-lg text-xs font-semibold border ${
                                                spaceMode === 'on'
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            O(N) Clone Array
                                        </button>
                                    </div>
                                </div>

                                <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] flex flex-wrap items-center gap-2">
                                    {spaceMode === 'o1' ? (
                                        <div className="px-3 py-2 rounded-lg bg-[#ECFDF5] border border-[#047857] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF] dark:text-[#5EEAD4] font-mono text-xs font-bold">
                                            int sum = 0; (4 Bytes · O(1) Auxiliary Space)
                                        </div>
                                    ) : (
                                        Array.from({ length: 8 }).map((_, idx) => (
                                            <div
                                                key={idx}
                                                className="px-2.5 py-1.5 rounded-lg bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400/30 dark:text-amber-300 font-mono text-[11px] font-bold"
                                            >
                                                copy[{idx}] (4B)
                                            </div>
                                        ))
                                    )}
                                </div>
                            </div>

                            <div className="flex justify-end">
                                <button
                                    type="button"
                                    onClick={() => setActiveSection(1)}
                                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#5EEAD4] dark:text-[#091315]"
                                >
                                    Back to Section 1
                                    <ArrowRight className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Referencing Code & Step-Count Lookup Table */}
            <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm">
                <div className="flex items-center gap-2 mb-3">
                    <Layers className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        Referencing Code &amp; Step-Count Lookup Table
                    </h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                <th className="py-2.5 px-3 font-semibold">Line</th>
                                <th className="py-2.5 px-3 font-semibold">Code Construct</th>
                                <th className="py-2.5 px-3 font-semibold">Step-Count Meaning</th>
                                <th className="py-2.5 px-3 font-semibold">Complexity</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                            {LOOKUP_ROWS.map((row) => (
                                <tr key={row.line} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                    <td className="py-2.5 px-3 font-mono font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">
                                        {row.line}
                                    </td>
                                    <td className="py-2.5 px-3 font-mono text-[#0F172A] dark:text-[#F8FAFC]">{row.code}</td>
                                    <td className="py-2.5 px-3 text-[#475569] dark:text-[#94A3B8]">{row.meaning}</td>
                                    <td className="py-2.5 px-3 font-mono font-bold text-[#047857] dark:text-[#5EEAD4] whitespace-nowrap">
                                        {row.complexity}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Check Your Understanding Mini-Quiz */}
            <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                <h3 className="text-base font-bold text-[#0F172A] dark:text-[#F8FAFC]">Check Your Understanding</h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {QUIZ_QUESTIONS.map((q) => {
                        const selected = quizAnswers[q.id];
                        const isAnswered = selected !== undefined;
                        const isCorrect = selected === q.correctIndex;
                        return (
                            <div
                                key={q.id}
                                className="p-4 rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#F8FAFC] dark:bg-[#0D181B] flex flex-col justify-between gap-3"
                            >
                                <div className="space-y-2">
                                    <div className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        Q{q.id}. {q.question}
                                    </div>
                                    <div className="space-y-1.5">
                                        {q.options.map((opt, idx) => {
                                            const picked = selected === idx;
                                            let cls = 'bg-white dark:bg-[#111E22] border-[#CBD5E1] dark:border-[#263B42] text-[#0F172A] dark:text-[#E2E8F0]';
                                            if (isAnswered && idx === q.correctIndex) {
                                                cls = 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#2DD4BF]/20 dark:border-[#2DD4BF] dark:text-[#5EEAD4] font-semibold';
                                            } else if (picked && !isCorrect) {
                                                cls = 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C] dark:bg-rose-400/15 dark:border-rose-400 dark:text-rose-300';
                                            }
                                            return (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    onClick={() => setQuizAnswers((p) => ({ ...p, [q.id]: idx }))}
                                                    className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition-colors ${cls}`}
                                                >
                                                    {opt}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                                {isAnswered && (
                                    <div
                                        className={`p-2.5 rounded-lg text-[11px] flex items-start gap-1.5 border ${
                                            isCorrect
                                                ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF]/30 dark:text-[#5EEAD4]'
                                                : 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C] dark:bg-rose-400/15 dark:border-rose-400/30 dark:text-rose-300'
                                        }`}
                                    >
                                        {isCorrect ? (
                                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                                        ) : (
                                            <XCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                                        )}
                                        <span>{q.explanation}</span>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>

            {/* Bottom Console Card: Module 1 Interaction Log */}
            <div className="rounded-2xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-slate-300 p-4 font-mono text-xs space-y-1.5">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1E2E33] pb-2 mb-2">
                    <span className="font-bold text-[#0F172A] dark:text-[#2DD4BF]">
                        &gt;_ Module 1 Interaction Log
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">Real-Time Execution</span>
                </div>
                {consoleLogs.map((entry, idx) => (
                    <div key={idx} className={idx === 0 ? 'font-semibold text-[#0F172A] dark:text-white' : 'opacity-75'}>
                        &gt; {entry}
                    </div>
                ))}
            </div>
        </div>
    );
}
