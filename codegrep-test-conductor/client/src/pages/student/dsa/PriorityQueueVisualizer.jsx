import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    Activity,
    ArrowDown,
    ArrowUp,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    Cpu,
    Gauge,
    HelpCircle,
    Hospital,
    Layers,
    Pause,
    Play,
    Plus,
    RotateCcw,
    SkipBack,
    SkipForward,
    Sparkles,
    Terminal,
    Trophy,
    XCircle
} from 'lucide-react';

const INCOMING_ARRIVALS = [
    { id: 'a1', name: 'Routine Checkup', p: 1 },
    { id: 'a2', name: 'Sprained Ankle', p: 4 },
    { id: 'a3', name: 'Heart Attack ER', p: 10 },
    { id: 'a4', name: 'Mild Fever', p: 2 },
    { id: 'a5', name: 'Broken Arm', p: 7 }
];

const ER_PRESET = [
    { id: 'er1', name: 'Cardiac Arrest', p: 98 },
    { id: 'er2', name: 'Fractured Wrist', p: 65 },
    { id: 'er3', name: 'Chest Pain', p: 85 },
    { id: 'er4', name: 'Routine Refill', p: 15 },
    { id: 'er5', name: 'High Fever', p: 45 }
];

const CPU_PRESET = [
    { id: 'cpu1', name: 'Audio Driver IRQ', p: 92 },
    { id: 'cpu2', name: 'UI Render Frame', p: 78 },
    { id: 'cpu3', name: 'Compiler Build', p: 50 },
    { id: 'cpu4', name: 'Cloud Sync', p: 20 },
    { id: 'cpu5', name: 'Disk Indexing', p: 10 }
];

const STREAM_INPUT = [12, 5, 48, 3, 29, 61, 17, 54];

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python heapq' },
    { id: 'js', label: 'JavaScript' }
];

const PQ_SNIPPETS = {
    cpp: [
        { tag: 'max-decl', text: 'priority_queue<int> maxPQ; // Max-Priority Queue (largest top)' },
        { tag: 'min-decl', text: 'priority_queue<int, vector<int>, greater<int>> minPQ; // Min-PQ' },
        { tag: 'push', text: 'pq.push({priority, name}); // Insert & Sift-Up in O(log N)' },
        { tag: 'top', text: 'auto best = pq.top(); // Peek highest/lowest priority in O(1)' },
        { tag: 'pop', text: 'pq.pop(); // Extract top & Sift-Down in O(log N)' },
        { tag: 'topk', text: 'if (minPQ.size() > K) minPQ.pop(); // Keep Top-K largest!' }
    ],
    python: [
        { tag: 'max-decl', text: '# Python heapq is Min-Heap by default; negate values (-p) for Max-PQ!' },
        { tag: 'min-decl', text: 'import heapq; min_pq = []  # Smallest item at min_pq[0]' },
        { tag: 'push', text: 'heapq.heappush(pq, (priority, name))  # O(log N)' },
        { tag: 'top', text: 'best = pq[0]  # Peek top priority in O(1)' },
        { tag: 'pop', text: 'heapq.heappop(pq)  # Extract top & Sift-Down in O(log N)' },
        { tag: 'topk', text: 'if len(min_pq) > K: heapq.heappop(min_pq)  # Keep Top-K!' }
    ],
    js: [
        { tag: 'max-decl', text: '// MaxPriorityQueue: comparator (a, b) => b.p - a.p' },
        { tag: 'min-decl', text: '// MinPriorityQueue: comparator (a, b) => a.p - b.p' },
        { tag: 'push', text: 'pq.push({ name, p }); // Append + siftUp in O(log N)' },
        { tag: 'top', text: 'const best = pq.peek(); // heap[0] in O(1)' },
        { tag: 'pop', text: 'pq.pop(); // Move last leaf to [0] + siftDown in O(log N)' },
        { tag: 'topk', text: 'if (minPQ.size() > K) minPQ.pop(); // Streaming Top-K!' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: 'priority_queue<int> maxPQ;',
        meaning: 'Max-Priority Queue declaration (largest priority sits at top).'
    },
    {
        code: 'priority_queue<int, vector<int>, greater<int>> minPQ;',
        meaning: 'Min-Priority Queue declaration (smallest priority sits at top).'
    },
    {
        code: 'pq.push({priority, name});',
        meaning: 'Insert item at end of heap & Sift-Up in O(log N).'
    },
    {
        code: 'pq.top();',
        meaning: 'Peek highest/lowest priority item at root [0] in O(1).'
    },
    {
        code: 'pq.pop();',
        meaning: 'Extract top item, replace root with last leaf, and Sift-Down in O(log N).'
    },
    {
        code: 'if (pq.size() > K) pq.pop();',
        meaning: 'Streaming Top-K Min-Heap trick: evict the weakest of the top K.'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'Why does a Priority Queue use a Binary Heap instead of a Sorted Array or Unsorted Array?',
        options: [
            'Binary Heap gives O(log N) for BOTH push() and pop() plus O(1) peek(), avoiding O(N) array scans or shifts',
            'Binary Heap gives O(1) for push(), pop(), and peek()',
            'Sorted Arrays cannot store duplicate priorities'
        ],
        correctIdx: 0,
        explanation: 'Unsorted arrays have O(N) pop(); Sorted arrays have O(N) push(). A Binary Heap balances both at O(log N)!'
    },
    {
        question: 'To find the Top 3 LARGEST numbers in a live stream using O(log K) per item, which heap should you use?',
        options: [
            'A Max-Heap of size 3',
            'A Min-Heap of size 3 — so the weakest of the top 3 sits at top() ready to be evicted!',
            'A normal FIFO Queue'
        ],
        correctIdx: 1,
        explanation: 'A Min-Heap of size K keeps the smallest of the K winners at root [0], so any new larger item kicks it out in O(log K).'
    },
    {
        question: 'In Python\'s heapq module, what kind of Priority Queue do you get by default?',
        options: [
            'Max-Heap (largest at index 0)',
            'Min-Heap (smallest at index 0 — negate priorities to simulate a Max-Heap)',
            'FIFO Queue'
        ],
        correctIdx: 1,
        explanation: 'Python heapq is strictly a Min-Heap by default; storing (-priority, item) flips it into a Max-Priority Queue.'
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
    const lines = PQ_SNIPPETS[codeLang] || PQ_SNIPPETS.cpp;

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

function getTreeCoords(count) {
    const coords = [];
    for (let i = 0; i < count; i++) {
        const level = Math.floor(Math.log2(i + 1));
        const levelStart = Math.pow(2, level) - 1;
        const pos = i - levelStart;
        const slots = Math.pow(2, level);
        coords.push({
            x: ((pos + 0.5) / slots) * 380 + 10,
            y: 30 + level * 58
        });
    }
    return coords;
}

function heapifyArray(items, isMax) {
    const arr = [...items];
    const siftDown = (n, i) => {
        let cur = i;
        while (cur < n) {
            const l = 2 * cur + 1;
            const r = 2 * cur + 2;
            let best = cur;
            if (l < n && (isMax ? arr[l].p > arr[best].p : arr[l].p < arr[best].p)) best = l;
            if (r < n && (isMax ? arr[r].p > arr[best].p : arr[r].p < arr[best].p)) best = r;
            if (best !== cur) {
                [arr[cur], arr[best]] = [arr[best], arr[cur]];
                cur = best;
            } else break;
        }
    };
    for (let i = Math.floor(arr.length / 2) - 1; i >= 0; i--) siftDown(arr.length, i);
    return arr;
}

function buildPushTrace(startHeap, item, isMax) {
    const arr = [...startHeap, item];
    let i = arr.length - 1;
    const steps = [
        {
            arr: [...arr],
            activeIdx: i,
            compareIdx: null,
            tag: 'push',
            bubble: `push("${item.name}", P=${item.p}): appended at leaf [${i}]. Now Sift-Up!`
        }
    ];
    while (i > 0) {
        const p = Math.floor((i - 1) / 2);
        const swapNeeded = isMax ? arr[p].p < arr[i].p : arr[p].p > arr[i].p;
        if (swapNeeded) {
            [arr[p], arr[i]] = [arr[i], arr[p]];
            steps.push({
                arr: [...arr],
                activeIdx: p,
                compareIdx: i,
                tag: 'push',
                bubble: `Sift-Up: ${arr[p].name} (P=${arr[p].p}) beats parent ${arr[i].name} (P=${arr[i].p}) -> swap to [${p}]!`
            });
            i = p;
        } else {
            steps.push({
                arr: [...arr],
                activeIdx: i,
                compareIdx: null,
                tag: 'top',
                bubble: `Heap invariant holds! ${arr[0].name} (P=${arr[0].p}) sits at top().`
            });
            break;
        }
    }
    return steps;
}

function buildPopTrace(startHeap, isMax) {
    if (startHeap.length === 0) return [];
    if (startHeap.length === 1) {
        return [{ arr: [], activeIdx: null, compareIdx: null, tag: 'pop', bubble: `pop() served ${startHeap[0].name} (P=${startHeap[0].p}). Queue is now empty.` }];
    }
    const popped = startHeap[0];
    const arr = [...startHeap];
    arr[0] = arr.pop();
    const steps = [
        {
            arr: [...arr],
            activeIdx: 0,
            compareIdx: null,
            tag: 'pop',
            bubble: `pop() served ${popped.name} (P=${popped.p})! Moved last leaf ${arr[0].name} (P=${arr[0].p}) to root [0].`
        }
    ];
    let i = 0;
    const n = arr.length;
    while (i < n) {
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        let best = i;
        if (l < n && (isMax ? arr[l].p > arr[best].p : arr[l].p < arr[best].p)) best = l;
        if (r < n && (isMax ? arr[r].p > arr[best].p : arr[r].p < arr[best].p)) best = r;
        if (best !== i) {
            [arr[i], arr[best]] = [arr[best], arr[i]];
            steps.push({
                arr: [...arr],
                activeIdx: best,
                compareIdx: i,
                tag: 'pop',
                bubble: `Sift-Down: ${arr[i].name} (P=${arr[i].p}) rises to [${i}] while ${arr[best].name} sinks to [${best}].`
            });
            i = best;
        } else {
            steps.push({
                arr: [...arr],
                activeIdx: 0,
                compareIdx: null,
                tag: 'top',
                bubble: `Sift-Down settled! Next top() is ${arr[0].name} (P=${arr[0].p}).`
            });
            break;
        }
    }
    return steps;
}

function buildTopKTrace(stream, k) {
    const pq = [];
    const steps = [
        {
            streamIdx: -1,
            pq: [],
            evicted: null,
            tag: 'min-decl',
            bubble: `Initialize an empty Min-Heap of max size K = ${k} to track the Top ${k} largest numbers.`
        }
    ];

    stream.forEach((val, idx) => {
        pq.push(val);
        pq.sort((a, b) => a - b); // Min-Heap order (root at index 0)
        let evicted = null;
        if (pq.length > k) {
            evicted = pq.shift();
        }
        steps.push({
            streamIdx: idx,
            pq: [...pq],
            evicted,
            tag: evicted !== null ? 'topk' : 'push',
            bubble: evicted !== null
                ? `Push ${val}: heap size exceeded ${k}, so pop weakest top() = ${evicted} in O(log K)!`
                : `Push ${val} into Min-Heap (size ${pq.length}/${k}). Weakest so far is top() = ${pq[0]}.`
        });
    });

    return steps;
}

export default function PriorityQueueVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1: FIFO vs PQ race
    const [sec1Mode, setSec1Mode] = useState('max'); // 'max' | 'min'
    const [arrivalIdx, setArrivalIdx] = useState(0);
    const [fifoQueue, setFifoQueue] = useState([]);
    const [pqList, setPqList] = useState([]);
    const [fifoServed, setFifoServed] = useState([]);
    const [pqServed, setPqServed] = useState([]);
    const [racePlaying, setRacePlaying] = useState(false);

    // Section 2: Interactive ER / CPU Lab
    const [sec2Mode, setSec2Mode] = useState('max');
    const [sec2Heap, setSec2Heap] = useState(() => heapifyArray(ER_PRESET, true));
    const [sec2Trace, setSec2Trace] = useState(() => [
        {
            arr: heapifyArray(ER_PRESET, true),
            activeIdx: 0,
            compareIdx: null,
            tag: 'top',
            bubble: 'Hospital ER Triage loaded! Highest priority patient sits at top() [0] in O(1).'
        }
    ]);
    const [sec2Idx, setSec2Idx] = useState(0);
    const [sec2Playing, setSec2Playing] = useState(false);
    const [sec2Speed, setSec2Speed] = useState(1);
    const [servedHistory, setServedHistory] = useState([]);
    const [customName, setCustomName] = useState('Trauma ER');
    const [customPrio, setCustomPrio] = useState(90);

    // Section 3: Benchmark + Top-K
    const [benchOp, setBenchOp] = useState('pop'); // 'push' | 'peek' | 'pop'
    const topKSteps = useMemo(() => buildTopKTrace(STREAM_INPUT, 3), []);
    const [topKIdx, setTopKIdx] = useState(0);

    // Quiz
    const [quizAnswers, setQuizAnswers] = useState({});

    // Auto-play Section 1 race
    useEffect(() => {
        if (!racePlaying) return undefined;
        if (arrivalIdx >= INCOMING_ARRIVALS.length && fifoQueue.length === 0) {
            const t = setTimeout(() => setRacePlaying(false), 0);
            return () => clearTimeout(t);
        }
        const timer = setTimeout(() => {
            if (arrivalIdx < INCOMING_ARRIVALS.length) {
                const item = INCOMING_ARRIVALS[arrivalIdx];
                setFifoQueue(q => [...q, item]);
                setPqList(p => {
                    const nxt = [...p, item];
                    nxt.sort((a, b) => (sec1Mode === 'max' ? b.p - a.p : a.p - b.p));
                    return nxt;
                });
                setArrivalIdx(i => i + 1);
            } else {
                setFifoQueue(q => {
                    if (q.length === 0) return q;
                    setFifoServed(s => [...s, q[0]]);
                    return q.slice(1);
                });
                setPqList(p => {
                    if (p.length === 0) return p;
                    setPqServed(s => [...s, p[0]]);
                    return p.slice(1);
                });
            }
        }, 900);
        return () => clearTimeout(timer);
    }, [racePlaying, arrivalIdx, fifoQueue.length, sec1Mode]);

    // Auto-play Section 2
    useEffect(() => {
        if (!sec2Playing) return undefined;
        if (sec2Idx >= sec2Trace.length - 1) {
            const t = setTimeout(() => setSec2Playing(false), 0);
            return () => clearTimeout(t);
        }
        const delay = sec2Speed === 4 ? 250 : sec2Speed === 2 ? 500 : 850;
        const timer = setTimeout(() => setSec2Idx(i => Math.min(i + 1, sec2Trace.length - 1)), delay);
        return () => clearTimeout(timer);
    }, [sec2Playing, sec2Idx, sec2Trace.length, sec2Speed]);

    const handleEnqueueNext = () => {
        if (arrivalIdx >= INCOMING_ARRIVALS.length) return;
        const item = INCOMING_ARRIVALS[arrivalIdx];
        setFifoQueue(q => [...q, item]);
        setPqList(p => {
            const nxt = [...p, item];
            nxt.sort((a, b) => (sec1Mode === 'max' ? b.p - a.p : a.p - b.p));
            return nxt;
        });
        setArrivalIdx(i => i + 1);
    };

    const handleServeNext = () => {
        if (fifoQueue.length > 0) {
            setFifoServed(s => [...s, fifoQueue[0]]);
            setFifoQueue(q => q.slice(1));
        }
        if (pqList.length > 0) {
            setPqServed(s => [...s, pqList[0]]);
            setPqList(p => p.slice(1));
        }
    };

    const handleResetRace = (nextMode = sec1Mode) => {
        setRacePlaying(false);
        setSec1Mode(nextMode);
        setArrivalIdx(0);
        setFifoQueue([]);
        setPqList([]);
        setFifoServed([]);
        setPqServed([]);
    };

    const handlePushSec2 = () => {
        if (sec2Heap.length >= 9) {
            onLog?.('Max 9 items in display heap. Serve/pop one first!');
            return;
        }
        const prio = Number(customPrio);
        if (!customName.trim() || Number.isNaN(prio)) return;
        const newItem = { id: `u-${Date.now()}`, name: customName.trim(), p: prio };
        const trace = buildPushTrace(sec2Heap, newItem, sec2Mode === 'max');
        setSec2Trace(trace);
        setSec2Idx(0);
        setSec2Playing(true);
        setSec2Heap(trace[trace.length - 1].arr);
        onLog?.(`PQ push(${newItem.name}, P=${newItem.p})`);
    };

    const handlePopSec2 = () => {
        if (sec2Heap.length === 0) return;
        const popped = sec2Heap[0];
        const trace = buildPopTrace(sec2Heap, sec2Mode === 'max');
        setSec2Trace(trace);
        setSec2Idx(0);
        setSec2Playing(true);
        setSec2Heap(trace[trace.length - 1].arr);
        setServedHistory(h => [...h, popped]);
        onLog?.(`PQ pop() served ${popped.name} (P=${popped.p})`);
    };

    const loadSec2Preset = (items, mode = sec2Mode) => {
        setSec2Playing(false);
        setSec2Mode(mode);
        const heaped = heapifyArray(items, mode === 'max');
        setSec2Heap(heaped);
        setServedHistory([]);
        setSec2Trace([
            {
                arr: heaped,
                activeIdx: 0,
                compareIdx: null,
                tag: 'top',
                bubble: `Loaded preset in ${mode === 'max' ? 'Max-Priority' : 'Min-Priority'} mode! Winner sits at top() [0].`
            }
        ]);
        setSec2Idx(0);
    };

    const sec2Current = sec2Trace[Math.min(sec2Idx, sec2Trace.length - 1)] || sec2Trace[0];
    const sec2Coords = useMemo(() => getTreeCoords(sec2Current.arr.length), [sec2Current.arr.length]);
    const topKCurrent = topKSteps[topKIdx] || topKSteps[0];

    const benchData = {
        push: [
            { name: 'Unsorted Array', steps: '1 step (append)', bigO: 'O(1)', pct: 5, tone: 'good' },
            { name: 'Sorted Array', steps: '1,000,000 shifts', bigO: 'O(N)', pct: 100, tone: 'bad' },
            { name: 'Binary Heap PQ', steps: '~20 siftUp steps', bigO: 'O(log N)', pct: 15, tone: 'good' }
        ],
        peek: [
            { name: 'Unsorted Array', steps: '1,000,000 scan', bigO: 'O(N)', pct: 100, tone: 'bad' },
            { name: 'Sorted Array', steps: '1 step (end)', bigO: 'O(1)', pct: 5, tone: 'good' },
            { name: 'Binary Heap PQ', steps: '1 step (heap[0])', bigO: 'O(1)', pct: 5, tone: 'good' }
        ],
        pop: [
            { name: 'Unsorted Array', steps: '1,000,000 scan', bigO: 'O(N)', pct: 100, tone: 'bad' },
            { name: 'Sorted Array', steps: '1 step (pop back)', bigO: 'O(1)', pct: 5, tone: 'good' },
            { name: 'Binary Heap PQ', steps: '~20 siftDown steps', bigO: 'O(log N)', pct: 15, tone: 'good' }
        ]
    }[benchOp];

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'FIFO Queue vs. Priority Queue',
            subtitle: 'Why Emergencies Skip the Line!',
            icon: Activity
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'Hospital ER & CPU PQ Lab',
            subtitle: 'push(), top() & pop() + Heap Engine',
            icon: Hospital
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'Array Showdown & Top-K Pattern',
            subtitle: 'O(log N) Benchmark & Min-Heap Top-K',
            icon: Trophy
        }
    ];

    return (
        <div className="bg-[#F8FAFC] rounded-3xl p-4 sm:p-6 border border-[#E2E8F0] space-y-6 text-[#0F172A]">
            {/* Light Header */}
            <div className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#99F6E4] text-[#0F766E] text-xs font-bold">
                        <Sparkles size={13} />
                        Module 7.4 • Priority Queues (ADT, Heap Engine &amp; Top-K)
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                        Serve the Most Important Task First — Not Just Who Arrived First!
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed">
                        A{' '}
                        <JargonTip
                            term="Priority Queue ADT"
                            meaning="An Abstract Data Type where every element has a priority, and pop() always removes the highest-priority (or lowest-priority) item."
                        />{' '}
                        breaks{' '}
                        <JargonTip
                            term="FIFO vs. Priority Order"
                            meaning="Normal queues serve First-In, First-Out; Priority Queues serve by urgency score regardless of arrival order."
                        />{' '}
                        using a{' '}
                        <JargonTip
                            term="Max-Heap vs. Min-Heap"
                            meaning="Max-PQ puts the highest score at top(); Min-PQ (via greater<int> in C++ or heapq in Python) puts the lowest score at top()."
                        />.
                    </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs space-y-1">
                    <div className="text-[#475569] font-bold">Binary Heap PQ Speed</div>
                    <div className="font-mono text-[#1D4ED8] font-bold">top() / peek(): O(1)</div>
                    <div className="font-mono text-[#047857] font-bold">push(): O(log N)</div>
                    <div className="font-mono text-[#134E4A] font-bold">pop(): O(log N)</div>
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
                            onClick={() => { setActiveSection(sec.id); setRacePlaying(false); setSec2Playing(false); }}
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

            {/* SECTION 1: FIFO VS PRIORITY QUEUE */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    1. Side-by-Side Line Race: Normal FIFO Queue vs. Priority Queue
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Notice how <code className="font-mono">std::queue</code> lets a Routine Checkup (P=1) block a Heart Attack ER (P=10)!
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => handleResetRace('max')}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                        sec1Mode === 'max' ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-white text-[#475569] border-[#E2E8F0]'
                                    }`}
                                >
                                    Max-Priority (VIP First)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleResetRace('min')}
                                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                        sec1Mode === 'min' ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-white text-[#475569] border-[#E2E8F0]'
                                    }`}
                                >
                                    Min-Priority (Rank #1 First)
                                </button>
                            </div>
                        </div>

                        {/* Race Controls */}
                        <div className="flex flex-wrap items-center gap-2 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <button
                                type="button"
                                onClick={handleEnqueueNext}
                                disabled={arrivalIdx >= INCOMING_ARRIVALS.length}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] disabled:opacity-40 text-white text-xs font-bold"
                            >
                                <Plus size={13} /> Enqueue Next Arrival ({arrivalIdx}/{INCOMING_ARRIVALS.length})
                            </button>
                            <button
                                type="button"
                                onClick={handleServeNext}
                                disabled={fifoQueue.length === 0 && pqList.length === 0}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#EFF6FF] border border-[#1D4ED8] disabled:opacity-40 text-[#1D4ED8] text-xs font-bold"
                            >
                                Serve Next (pop)
                            </button>
                            <button
                                type="button"
                                onClick={() => setRacePlaying(p => !p)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#CBD5E1] text-xs font-bold"
                            >
                                {racePlaying ? <Pause size={13} /> : <Play size={13} />}
                                {racePlaying ? 'Pause Race' : 'Auto-Play Race'}
                            </button>
                            <button
                                type="button"
                                onClick={() => handleResetRace(sec1Mode)}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-white border border-[#CBD5E1] text-xs font-bold"
                            >
                                <RotateCcw size={13} /> Reset
                            </button>
                        </div>

                        {/* Split Screen */}
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                            {/* Left: FIFO */}
                            <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                                <div className="text-xs font-extrabold text-[#0F172A] flex items-center justify-between">
                                    <span>Normal FIFO Queue (std::queue)</span>
                                    <span className="text-[11px] font-mono text-[#475569]">Arrival Order Only</span>
                                </div>
                                <div className="space-y-1.5 min-h-[160px]">
                                    {fifoQueue.length === 0 ? (
                                        <div className="text-xs text-[#475569] italic py-8 text-center">Waiting for arrivals...</div>
                                    ) : (
                                        fifoQueue.map((item, idx) => (
                                            <div
                                                key={`fifo-${item.id}`}
                                                className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center justify-between ${
                                                    idx === 0 && item.p === 1
                                                        ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                                                        : 'bg-white border-[#CBD5E1] text-[#0F172A]'
                                                }`}
                                            >
                                                <span>{idx === 0 ? 'FRONT -> ' : ''}{item.name}</span>
                                                <span className="font-mono">P={item.p}</span>
                                            </div>
                                        ))
                                    )}
                                </div>
                                <div className="text-[11px] text-[#475569]">
                                    Served: <strong>{fifoServed.map(x => `${x.name}(P=${x.p})`).join(' -> ') || 'none yet'}</strong>
                                </div>
                            </div>

                            {/* Right: Priority Queue */}
                            <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                                <div className="text-xs font-extrabold text-[#134E4A] flex items-center justify-between">
                                    <span>{sec1Mode === 'max' ? 'Max-Priority Queue' : 'Min-Priority Queue'}</span>
                                    <span className="text-[11px] font-mono text-[#047857]">Urgency Order</span>
                                </div>
                                <div className="space-y-1.5 min-h-[160px]">
                                    {pqList.length === 0 ? (
                                        <div className="text-xs text-[#475569] italic py-8 text-center">Waiting for arrivals...</div>
                                    ) : (
                                        pqList.map((item, idx) => (
                                            <div
                                                key={`pq-${item.id}`}
                                                className={`px-3 py-2 rounded-xl border text-xs font-bold flex items-center justify-between ${
                                                    idx === 0
                                                        ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]'
                                                        : 'bg-white border-[#CBD5E1] text-[#0F172A]'
                                                }`}
                                            >
                                                <span>{idx === 0 ? 'top() -> ' : ''}{item.name}</span>
                                                <span className="font-mono">P={item.p}</span>
                                            </div>
                                        ))
                                    )}
                                </div>
                                <div className="text-[11px] text-[#047857]">
                                    Served: <strong>{pqServed.map(x => `${x.name}(P=${x.p})`).join(' -> ') || 'none yet'}</strong>
                                </div>
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Max-PQ vs. Min-PQ Declaration"
                            badge={sec1Mode === 'max' ? 'Max-Priority' : 'Min-Priority'}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={sec1Mode === 'max' ? 'max-decl' : 'min-decl'}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button
                            type="button"
                            onClick={() => { setActiveSection(2); setRacePlaying(false); }}
                            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold"
                        >
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 2: HOSPITAL ER & CPU LAB */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    2. Interactive Hospital ER &amp; CPU Priority Queue Lab
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    See{' '}
                                    <JargonTip
                                        term="top() / peek() O(1)"
                                        meaning="Reads heap[0] directly in constant O(1) time without removing it."
                                    />{' '}
                                    and watch the Binary Heap under the hood during <code className="font-mono">push()</code> and <code className="font-mono">pop()</code>!
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => loadSec2Preset(ER_PRESET, 'max')}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#EFF6FF] border border-[#1D4ED8] text-[#1D4ED8] text-xs font-bold"
                                >
                                    <Hospital size={13} /> Hospital ER Triage
                                </button>
                                <button
                                    type="button"
                                    onClick={() => loadSec2Preset(CPU_PRESET, 'max')}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#ECFDF5] border border-[#047857] text-[#047857] text-xs font-bold"
                                >
                                    <Cpu size={13} /> OS CPU Scheduler
                                </button>
                            </div>
                        </div>

                        {/* Live Complexity Pills */}
                        <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono font-bold">
                            <span className="px-2.5 py-1 rounded-lg bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8]">peek(): O(1)</span>
                            <span className="px-2.5 py-1 rounded-lg bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857]">push(): O(log N)</span>
                            <span className="px-2.5 py-1 rounded-lg bg-[#FEF3C7] border border-[#FCD34D] text-[#B45309]">pop(): O(log N)</span>
                            <span className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] text-[#0F172A]">size(): {sec2Current.arr.length}</span>
                        </div>

                        {/* Custom Push / Pop Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-2 p-3.5 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <div className="flex flex-wrap items-center gap-2">
                                <input
                                    type="text"
                                    value={customName}
                                    onChange={(e) => setCustomName(e.target.value)}
                                    placeholder="Task name"
                                    className="w-28 px-2.5 py-1.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-bold"
                                />
                                <input
                                    type="number"
                                    value={customPrio}
                                    onChange={(e) => setCustomPrio(e.target.value)}
                                    className="w-16 px-2.5 py-1.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-bold"
                                />
                                <button
                                    type="button"
                                    onClick={handlePushSec2}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold"
                                >
                                    <ArrowUp size={13} /> push()
                                </button>
                                <button
                                    type="button"
                                    onClick={handlePopSec2}
                                    disabled={sec2Heap.length === 0}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#EFF6FF] border border-[#1D4ED8] disabled:opacity-40 text-[#1D4ED8] text-xs font-bold"
                                >
                                    <ArrowDown size={13} /> pop()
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
                                <div className="flex items-center bg-white rounded-xl p-0.5 border border-[#E2E8F0]">
                                    {[1, 2, 4].map(spd => (
                                        <button
                                            key={spd}
                                            type="button"
                                            onClick={() => setSec2Speed(spd)}
                                            className={`px-2 py-1 rounded-lg text-[10px] font-bold ${
                                                sec2Speed === spd ? 'bg-[#134E4A] text-white' : 'text-[#475569]'
                                            }`}
                                        >
                                            {spd}x
                                        </button>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Dual Front-Desk + Heap Engine */}
                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                            <div className="lg:col-span-5 p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-3">
                                <div className="text-xs font-extrabold text-[#0F172A]">User-Facing Priority Queue</div>
                                {sec2Current.arr[0] ? (
                                    <div className="p-3.5 rounded-xl bg-[#EFF6FF] border-2 border-[#1D4ED8] text-[#1D4ED8]">
                                        <div className="text-[10px] font-extrabold uppercase">top() / peek() — O(1)</div>
                                        <div className="text-sm font-extrabold">
                                            {sec2Current.arr[0].name} (P={sec2Current.arr[0].p})
                                        </div>
                                    </div>
                                ) : (
                                    <div className="p-3.5 rounded-xl bg-white border border-[#E2E8F0] text-xs text-[#475569]">Empty Queue</div>
                                )}
                                <div className="text-[11px] font-bold text-[#475569]">Served History Strip:</div>
                                <div className="flex flex-wrap gap-1.5">
                                    {servedHistory.length === 0 ? (
                                        <span className="text-xs text-[#475569] italic">None popped yet</span>
                                    ) : (
                                        servedHistory.map((item, idx) => (
                                            <span key={`srv-${idx}`} className="px-2 py-1 rounded-lg bg-[#ECFDF5] border border-[#047857] text-[#047857] text-[11px] font-bold">
                                                {item.name} ({item.p})
                                            </span>
                                        ))
                                    )}
                                </div>
                            </div>

                            <div className="lg:col-span-7 p-4 rounded-2xl bg-white border border-[#E2E8F0] space-y-3">
                                <div className="text-xs font-extrabold text-[#0F172A]">Under-the-Hood Binary Heap</div>
                                <svg viewBox="0 0 400 200" className="w-full max-w-[400px] mx-auto select-none">
                                    {sec2Current.arr.map((_, idx) => {
                                        if (idx === 0) return null;
                                        const p = Math.floor((idx - 1) / 2);
                                        return (
                                            <line
                                                key={`pq-e-${p}-${idx}`}
                                                x1={sec2Coords[p].x}
                                                y1={sec2Coords[p].y}
                                                x2={sec2Coords[idx].x}
                                                y2={sec2Coords[idx].y}
                                                stroke="#CBD5E1"
                                                strokeWidth={2}
                                            />
                                        );
                                    })}
                                    {sec2Current.arr.map((item, idx) => {
                                        const { x, y } = sec2Coords[idx];
                                        const isTop = idx === 0;
                                        const isAct = idx === sec2Current.activeIdx;
                                        const fill = isAct ? '#FEF3C7' : isTop ? '#EFF6FF' : '#FFFFFF';
                                        const stroke = isAct ? '#B45309' : isTop ? '#1D4ED8' : '#CBD5E1';
                                        const text = isAct ? '#B45309' : isTop ? '#1D4ED8' : '#0F172A';
                                        return (
                                            <g key={`pq-n-${idx}`}>
                                                <circle cx={x} cy={y} r={18} fill={fill} stroke={stroke} strokeWidth={2.5} />
                                                <text x={x} y={y + 4} textAnchor="middle" fontSize="11" fontWeight="800" fill={text}>
                                                    {item.p}
                                                </text>
                                            </g>
                                        );
                                    })}
                                </svg>
                                <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]">
                                    {sec2Current.bubble}
                                </div>
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Priority Queue Operations (Live Highlight)"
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

            {/* SECTION 3: DATA STRUCTURE SHOWDOWN & TOP-K PATTERN */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    {/* Part A: Big-O Benchmark */}
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    Part A — Big-O Showdown on N = 1,000,000 Items
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Why not just use a Sorted or Unsorted Array? Click an operation to compare!
                                </p>
                            </div>
                            <div className="flex flex-wrap items-center gap-1.5">
                                {[
                                    { id: 'push', label: 'Insert (push)' },
                                    { id: 'peek', label: 'Find Best (peek)' },
                                    { id: 'pop', label: 'Remove Best (pop)' }
                                ].map(op => (
                                    <button
                                        key={op.id}
                                        type="button"
                                        onClick={() => setBenchOp(op.id)}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${
                                            benchOp === op.id
                                                ? 'bg-[#134E4A] text-white border-[#134E4A]'
                                                : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'
                                        }`}
                                    >
                                        {op.label}
                                    </button>
                                ))}
                            </div>
                        </div>

                        <div className="space-y-3">
                            {benchData.map(row => (
                                <div key={row.name} className="p-3.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-1.5">
                                    <div className="flex items-center justify-between text-xs font-bold">
                                        <span>{row.name}</span>
                                        <span className={`font-mono ${row.tone === 'bad' ? 'text-[#BE123C]' : 'text-[#047857]'}`}>
                                            {row.steps} ({row.bigO})
                                        </span>
                                    </div>
                                    <div className="w-full h-3 rounded-full bg-white border border-[#E2E8F0] overflow-hidden">
                                        <div
                                            style={{ width: `${row.pct}%` }}
                                            className={`h-full rounded-full transition-all ${
                                                row.tone === 'bad' ? 'bg-[#BE123C]' : 'bg-[#047857]'
                                            }`}
                                        />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Part B: Top-K Min-Heap Pattern */}
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    Part B — Top 3 Largest Numbers in a Stream (Min-Heap of Size K = 3)
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Uses the{' '}
                                    <JargonTip
                                        term="Top-K Min-Heap Trick"
                                        meaning="Keep a Min-Heap of size K so the weakest of the top K sits at top() and gets evicted in O(log K) when a larger item arrives!"
                                    />{' '}
                                    and{' '}
                                    <JargonTip
                                        term="greater<int> Min-Comparator"
                                        meaning="C++ comparator that flips priority_queue from Max-Heap to Min-Heap."
                                    />.
                                </p>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => setTopKIdx(i => Math.max(0, i - 1))}
                                    disabled={topKIdx === 0}
                                    className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] disabled:opacity-40 text-xs font-bold"
                                >
                                    <SkipBack size={13} />
                                </button>
                                <span className="text-xs font-mono text-[#475569]">
                                    {topKIdx + 1}/{topKSteps.length}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => setTopKIdx(i => Math.min(topKSteps.length - 1, i + 1))}
                                    disabled={topKIdx >= topKSteps.length - 1}
                                    className="px-2.5 py-1.5 rounded-xl bg-[#134E4A] text-white disabled:opacity-40 text-xs font-bold"
                                >
                                    <SkipForward size={13} />
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setTopKIdx(0)}
                                    className="px-2.5 py-1.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold"
                                >
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                        </div>

                        <div className="p-4 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-4">
                            <div>
                                <div className="text-[11px] font-bold text-[#475569] mb-1.5">Incoming Stream:</div>
                                <div className="flex flex-wrap gap-2">
                                    {STREAM_INPUT.map((val, idx) => (
                                        <div
                                            key={`st-${idx}`}
                                            className={`w-11 h-11 rounded-xl border-2 flex items-center justify-center font-extrabold text-xs ${
                                                idx === topKCurrent.streamIdx
                                                    ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]'
                                                    : idx < topKCurrent.streamIdx
                                                        ? 'bg-white border-[#CBD5E1] text-[#475569] opacity-60'
                                                        : 'bg-white border-[#CBD5E1] text-[#0F172A]'
                                            }`}
                                        >
                                            {val}
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div>
                                <div className="text-[11px] font-bold text-[#047857] mb-1.5">
                                    Size-3 Min-Heap (Index [0] = Weakest of Top 3):
                                </div>
                                <div className="flex flex-wrap gap-2">
                                    {topKCurrent.pq.map((val, idx) => (
                                        <div
                                            key={`tk-${idx}`}
                                            className={`px-3.5 py-2 rounded-xl border-2 font-extrabold text-xs ${
                                                idx === 0
                                                    ? 'bg-[#FEF3C7] border-[#B45309] text-[#B45309]'
                                                    : 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                            }`}
                                        >
                                            {idx === 0 ? `top()=${val}` : val}
                                        </div>
                                    ))}
                                    {topKCurrent.evicted !== null && (
                                        <span className="px-3 py-2 rounded-xl bg-[#FFF1F2] border border-[#BE123C] text-[#BE123C] text-xs font-bold">
                                            Evicted: {topKCurrent.evicted}
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="p-3 rounded-xl bg-white border border-[#E2E8F0] text-xs font-semibold text-[#0F172A]">
                                {topKCurrent.bubble}
                            </div>
                        </div>

                        <ReferenceCodeCard
                            title="Streaming Top-K Min-Heap"
                            badge={`K = 3`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={topKCurrent.tag}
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
                                    <td className="p-2.5 font-mono text-[11px] text-[#134E4A] font-semibold whitespace-nowrap">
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
                    Check Your Understanding (Module 7.4 Priority Queues Mini-Quiz)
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
