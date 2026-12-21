import React, { useEffect, useState } from 'react';
import {
    Activity,
    Check,
    Copy,
    Cpu,
    Layers,
    Pause,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const NODE_COORDS = [
    { idx: 0, x: 180, y: 22, parent: null },
    { idx: 1, x: 100, y: 70, parent: 0 },
    { idx: 2, x: 260, y: 70, parent: 0 },
    { idx: 3, x: 55, y: 118, parent: 1 },
    { idx: 4, x: 145, y: 118, parent: 1 },
    { idx: 5, x: 215, y: 118, parent: 2 },
    { idx: 6, x: 305, y: 118, parent: 2 },
];

const PATIENT_CHIPS = [
    { label: 'Cold', prio: 1 },
    { label: 'Sprain', prio: 3 },
    { label: 'Fever', prio: 5 },
    { label: 'Broken Arm', prio: 7 },
    { label: 'Emergency', prio: 10 },
];

const TASKS_PRESET = [
    { name: 'Backup', urgency: 3, deadline: 12 },
    { name: 'Auth Bug', urgency: 8, deadline: 4 },
    { name: 'UI Tweak', urgency: 2, deadline: 20 },
    { name: 'Server Crash', urgency: 10, deadline: 1 },
    { name: 'Email Sync', urgency: 5, deadline: 8 },
];

const QUICK_REF_ROWS = [
    { item: 'Normal Queue', detail: 'First-In, First-Out (FIFO) — arrival order only' },
    { item: 'Priority Queue', detail: 'Highest (or lowest) priority item always comes out first' },
    { item: 'Heap Backing', detail: 'Push O(log n), Pop O(log n), Peek Top O(1)' },
    { item: 'C++ STL', detail: 'priority_queue<int> (Max-Heap); greater<int> for Min-Heap' },
];

function heapInsertSteps(base, val, isMax) {
    const arr = [...base, val];
    const steps = [{ arr: [...arr], cur: arr.length - 1, msg: `Pushed ${val} at end (idx ${arr.length - 1}).` }];
    let i = arr.length - 1;
    while (i > 0) {
        const p = Math.floor((i - 1) / 2);
        const better = isMax ? arr[i] > arr[p] : arr[i] < arr[p];
        if (!better) break;
        const tmp = arr[p];
        arr[p] = arr[i];
        arr[i] = tmp;
        steps.push({ arr: [...arr], cur: p, msg: `Bubbled Up ${arr[p]} to idx ${p}.` });
        i = p;
    }
    return steps;
}

function heapPopSteps(base, isMax) {
    if (base.length === 0) return [{ arr: [], cur: -1, msg: 'PQ is empty!' }];
    if (base.length === 1) return [{ arr: [], cur: -1, msg: `Popped ${base[0]}. PQ is now empty.` }];
    const arr = [...base];
    const top = arr[0];
    arr[0] = arr.pop();
    const steps = [{ arr: [...arr], cur: 0, msg: `Popped ${top}; moved ${arr[0]} to root.` }];
    let i = 0;
    const n = arr.length;
    while (true) {
        const l = 2 * i + 1;
        const r = 2 * i + 2;
        let best = i;
        if (l < n && (isMax ? arr[l] > arr[best] : arr[l] < arr[best])) best = l;
        if (r < n && (isMax ? arr[r] > arr[best] : arr[r] < arr[best])) best = r;
        if (best === i) break;
        const tmp = arr[i];
        arr[i] = arr[best];
        arr[best] = tmp;
        steps.push({ arr: [...arr], cur: best, msg: `Sunk Down ${arr[best]} to idx ${best}.` });
        i = best;
    }
    return steps;
}

export default function DsaPriorityQueueVisualizer() {
    const [activeTab, setActiveTab] = useState('er'); // 'er' | 'engine' | 'scheduler'
    const [copied, setCopied] = useState(false);

    // Tab 1: ER Triage Race
    const [fifoLine, setFifoLine] = useState([
        { label: 'Cold', prio: 1 },
        { label: 'Fever', prio: 5 },
        { label: 'Emergency', prio: 10 },
    ]);
    const [pqLine, setPqLine] = useState([
        { label: 'Emergency', prio: 10 },
        { label: 'Fever', prio: 5 },
        { label: 'Cold', prio: 1 },
    ]);
    const [lastServed, setLastServed] = useState(null);

    // Tab 2: Live Heap-Backed PQ
    const [isMaxPq, setIsMaxPq] = useState(true);
    const [pqInput, setPqInput] = useState(42);
    const [pqSteps, setPqSteps] = useState([{ arr: [50, 30, 40, 10, 20], cur: 0, msg: 'Next Up: 50 (O(1) Peek).' }]);
    const [pqStepIdx, setPqStepIdx] = useState(0);
    const [isPlayingPq, setIsPlayingPq] = useState(false);

    // Tab 3: Task Scheduler
    const [schedMode, setSchedMode] = useState('urgency'); // 'urgency' | 'deadline'
    const [doneTasks, setDoneTasks] = useState([]);
    const [isPlayingSched, setIsPlayingSched] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'ER Triage ready! Compare FIFO Arrival Order vs. Priority Queue Urgency Order.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const curPqState = pqSteps[Math.min(pqStepIdx, pqSteps.length - 1)];

    const orderedTasks = [...TASKS_PRESET].sort((a, b) =>
        schedMode === 'urgency' ? b.urgency - a.urgency : a.deadline - b.deadline
    );
    const remainingTasks = orderedTasks.filter((t) => !doneTasks.some((d) => d.name === t.name));

    useEffect(() => {
        if (!isPlayingPq || activeTab !== 'engine') return undefined;
        const t = setTimeout(() => {
            if (pqStepIdx >= pqSteps.length - 1) {
                setIsPlayingPq(false);
                return;
            }
            const next = pqStepIdx + 1;
            setPqStepIdx(next);
            appendTrace(pqSteps[next].msg);
        }, 600);
        return () => clearTimeout(t);
    }, [isPlayingPq, activeTab, pqStepIdx, pqSteps]);

    useEffect(() => {
        if (!isPlayingSched || activeTab !== 'scheduler') return undefined;
        const t = setTimeout(() => {
            if (remainingTasks.length === 0) {
                setIsPlayingSched(false);
                return;
            }
            const nextTask = remainingTasks[0];
            setDoneTasks((prev) => [...prev, nextTask]);
            appendTrace(`Executed "${nextTask.name}" (Urgency ${nextTask.urgency}, Deadline ${nextTask.deadline}m).`);
        }, 650);
        return () => clearTimeout(t);
    }, [isPlayingSched, activeTab, remainingTasks]);

    const addPatient = (pat) => {
        setFifoLine((f) => [...f, pat]);
        setPqLine((p) => [...p, pat].sort((a, b) => b.prio - a.prio));
        setLastServed(null);
        appendTrace(`Patient arrived: ${pat.label} (Urgency ${pat.prio}).`);
    };

    const serveNext = () => {
        if (fifoLine.length === 0 && pqLine.length === 0) return;
        const fNext = fifoLine[0];
        const pNext = pqLine[0];
        setFifoLine((f) => f.slice(1));
        setPqLine((p) => p.slice(1));
        setLastServed({ fifo: fNext, pq: pNext });
        appendTrace(`Served -> FIFO: ${fNext?.label} (${fNext?.prio}) | PQ: ${pNext?.label} (${pNext?.prio})!`);
    };

    const pushToPq = () => {
        const val = Number(pqInput);
        if (!Number.isFinite(val)) return;
        const curArr = curPqState.arr;
        if (curArr.length >= 7) {
            appendTrace('Demo heap capped at 7 items — Pop Top to make room!');
            return;
        }
        const steps = heapInsertSteps(curArr, val, isMaxPq);
        setPqSteps(steps);
        setPqStepIdx(0);
        setIsPlayingPq(true);
        appendTrace(steps[0].msg);
    };

    const popFromPq = () => {
        const steps = heapPopSteps(curPqState.arr, isMaxPq);
        setPqSteps(steps);
        setPqStepIdx(0);
        setIsPlayingPq(true);
        appendTrace(steps[0].msg);
    };

    const codeLines = (() => {
        if (activeTab === 'er') {
            return [
                '// C++ STL Max-Priority Queue',
                'priority_queue<pair<int, string>> er;',
                'er.push({1, "Cold"}); er.push({10, "Emergency"});',
                'auto next = er.top(); // {10, "Emergency"}!',
            ];
        }
        if (activeTab === 'engine') {
            return isMaxPq
                ? [
                      'priority_queue<int> pq; // Max-Heap inside',
                      'pq.push(val);           // O(log n) Bubble Up',
                      'int top = pq.top();     // O(1) Peek',
                      'pq.pop();               // O(log n) Sink Down',
                  ]
                : [
                      'priority_queue<int, vector<int>, greater<int>> pq;',
                      'pq.push(val);           // O(log n) Min-Heap',
                      'int top = pq.top();     // O(1) Smallest Peek',
                      'pq.pop();               // O(log n) Sink Down',
                  ];
        }
        return [
            schedMode === 'urgency'
                ? '// Max-PQ: Highest urgency runs first!'
                : '// Min-PQ: Earliest deadline runs first!',
            'while (!tasks.empty()) {',
            '    auto t = tasks.top(); tasks.pop(); // O(log n)',
            '}',
        ];
    })();

    const activeLine = activeTab === 'er' ? 4 : activeTab === 'engine' ? 2 : 3;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 11.3
                    </span>
                    {[
                        { id: 'er', label: '1. ER Triage Line (FIFO vs PQ)', icon: <Activity className="w-3.5 h-3.5" /> },
                        { id: 'engine', label: '2. Live Heap-Backed PQ (Push/Pop)', icon: <Layers className="w-3.5 h-3.5" /> },
                        { id: 'scheduler', label: '3. Task Scheduler (Min vs Max)', icon: <Cpu className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingPq(false);
                                setIsPlayingSched(false);
                                appendTrace(`Switched to ${tab.label}.`);
                            }}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                                activeTab === tab.id
                                    ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                            }`}
                        >
                            {tab.icon}
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Panel */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ priority_queue_heap.cpp</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B1416] text-[#2DD4BF] border border-[#1E2E33]">
                                C++17
                            </span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-[#1E2E33] hover:bg-slate-700 text-slate-200"
                            >
                                {copied ? <Check className="w-3 h-3 text-[#2DD4BF]" /> : <Copy className="w-3 h-3" />}
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    <div className="py-2 text-[11.5px] leading-5 font-mono overflow-x-auto text-slate-200 flex-1">
                        {codeLines.map((line, i) => {
                            const lineNum = i + 1;
                            const isAct = lineNum === activeLine;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isAct
                                            ? { backgroundColor: 'rgba(45, 212, 191, 0.16)', borderLeft: '3px solid #2DD4BF' }
                                            : { borderLeft: '3px solid transparent' }
                                    }
                                    className="flex items-start px-3 py-0.5"
                                >
                                    <span className="w-5 shrink-0 select-none text-slate-500 text-right pr-2">{lineNum}</span>
                                    <span className="whitespace-pre text-slate-200">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Right Panel */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'er' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-1.5 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1">
                                    {PATIENT_CHIPS.map((p) => (
                                        <button
                                            key={p.label}
                                            type="button"
                                            onClick={() => addPatient(p)}
                                            className="px-2 py-1 rounded-lg text-[11px] font-mono font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        >
                                            + {p.label} ({p.prio})
                                        </button>
                                    ))}
                                </div>
                                <div className="flex gap-1.5">
                                    <button
                                        type="button"
                                        onClick={serveNext}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Serve Next
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setFifoLine([
                                                { label: 'Cold', prio: 1 },
                                                { label: 'Fever', prio: 5 },
                                                { label: 'Emergency', prio: 10 },
                                            ]);
                                            setPqLine([
                                                { label: 'Emergency', prio: 10 },
                                                { label: 'Fever', prio: 5 },
                                                { label: 'Cold', prio: 1 },
                                            ]);
                                            setLastServed(null);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                                <div className="rounded-lg border border-rose-300 bg-rose-50/70 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300 p-2.5">
                                    <div className="font-bold mb-1">☕ Normal Queue (FIFO)</div>
                                    <div>{fifoLine.map((p) => `${p.label}(${p.prio})`).join(' → ') || 'Empty'}</div>
                                    {lastServed?.fifo && (
                                        <div className="mt-1 font-bold">Served: {lastServed.fifo.label} ({lastServed.fifo.prio})</div>
                                    )}
                                </div>
                                <div className="rounded-lg border-2 border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5">
                                    <div className="font-bold mb-1">🚑 Priority Queue (Max-Heap)</div>
                                    <div>{pqLine.map((p) => `${p.label}(${p.prio})`).join(' → ') || 'Empty'}</div>
                                    {lastServed?.pq && (
                                        <div className="mt-1 font-bold">Served: {lastServed.pq.label} ({lastServed.pq.prio}) ✅</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'engine' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-1.5 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const nextMax = !isMaxPq;
                                            setIsMaxPq(nextMax);
                                            setPqSteps([
                                                {
                                                    arr: nextMax ? [50, 30, 40, 10, 20] : [10, 20, 40, 50, 30],
                                                    cur: 0,
                                                    msg: `Switched to ${nextMax ? 'Max-PQ' : 'Min-PQ'}`,
                                                },
                                            ]);
                                            setPqStepIdx(0);
                                        }}
                                        className="px-2 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isMaxPq ? 'Max-PQ' : 'Min-PQ'}
                                    </button>
                                    <input
                                        type="number"
                                        value={pqInput}
                                        onChange={(e) => setPqInput(e.target.value)}
                                        className="w-14 px-2 py-1 rounded-lg text-xs font-mono border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    />
                                    <button
                                        type="button"
                                        onClick={pushToPq}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Push
                                    </button>
                                    <button
                                        type="button"
                                        onClick={popFromPq}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        Pop Top
                                    </button>
                                </div>
                                <div className="flex items-center gap-1">
                                    <button
                                        type="button"
                                        onClick={() => setPqStepIdx((s) => (s >= pqSteps.length - 1 ? 0 : s + 1))}
                                        className="px-2 py-1 rounded-lg text-xs font-mono border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        Step ({pqStepIdx + 1}/{pqSteps.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingPq((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingPq ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                </div>
                            </div>

                            <div className="text-xs font-mono mb-1.5">
                                Next Up (O(1) Peek):{' '}
                                <strong className="text-[#047857] dark:text-[#2DD4BF]">{curPqState.arr[0] ?? 'Empty'}</strong>
                            </div>

                            <svg viewBox="0 0 360 144" className="w-full max-w-[360px] mx-auto">
                                {NODE_COORDS.map((nc) => {
                                    if (nc.idx >= curPqState.arr.length || nc.parent === null) return null;
                                    return (
                                        <line
                                            key={`e-${nc.idx}`}
                                            x1={NODE_COORDS[nc.parent].x}
                                            y1={NODE_COORDS[nc.parent].y}
                                            x2={nc.x}
                                            y2={nc.y}
                                            stroke="currentColor"
                                            strokeOpacity="0.25"
                                            strokeWidth="2"
                                        />
                                    );
                                })}
                                {NODE_COORDS.map((nc) => {
                                    if (nc.idx >= curPqState.arr.length) return null;
                                    const act = nc.idx === curPqState.cur;
                                    return (
                                        <g key={`n-${nc.idx}`}>
                                            <circle cx={nc.x} cy={nc.y} r="15" fill={act ? '#047857' : '#0D181B'} stroke={act ? '#2DD4BF' : '#334155'} strokeWidth="2.5" />
                                            <text x={nc.x} y={nc.y + 4} textAnchor="middle" fill="#F8FAFC" fontSize="11" fontFamily="monospace" fontWeight="bold">
                                                {curPqState.arr[nc.idx]}
                                            </text>
                                        </g>
                                    );
                                })}
                            </svg>

                            <div className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
                                Array: [{curPqState.arr.join(', ')}] — {curPqState.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'scheduler' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3 space-y-2">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex gap-1.5">
                                    {[
                                        { id: 'urgency', label: 'Highest Urgency (Max-PQ)' },
                                        { id: 'deadline', label: 'Earliest Deadline (Min-PQ)' },
                                    ].map((m) => (
                                        <button
                                            key={m.id}
                                            type="button"
                                            onClick={() => {
                                                setSchedMode(m.id);
                                                setDoneTasks([]);
                                                setIsPlayingSched(false);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                                                schedMode === m.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {m.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (remainingTasks.length > 0) {
                                                setDoneTasks((prev) => [...prev, remainingTasks[0]]);
                                            }
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Run Next Task
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingSched((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingSched ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingSched(false);
                                            setDoneTasks([]);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="text-xs font-mono">
                                Waiting Heap: [{remainingTasks.map((t) => `${t.name}(U:${t.urgency}/D:${t.deadline}m)`).join(', ') || 'All done!'}]
                            </div>
                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                Execution Timeline: {doneTasks.map((t) => t.name).join(' → ') || 'Click Run Next Task ▶'}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Concept</th>
                                    <th className="px-3 py-1.5 font-semibold">Details</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.item}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.item}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.detail}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Bottom Console */}
            <div className="mx-3 mb-3 rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-200 px-3 py-2">
                <div className="flex items-center gap-1.5 text-[11px] font-mono text-[#2DD4BF] mb-1">
                    <Terminal className="w-3.5 h-3.5" />
                    Real-Time Output
                </div>
                <div className="space-y-0.5 font-mono text-[11px] text-slate-300">
                    {traceLogs.map((log, i) => (
                        <div key={i} className="truncate">
                            <span className="text-slate-500 mr-1.5">&gt;</span>
                            {log}
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}
