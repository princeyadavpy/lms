import React, { useEffect, useState } from 'react';
import {
    Check,
    Copy,
    Flame,
    Grid3X3,
    Pause,
    Play,
    RotateCcw,
    SlidersHorizontal,
    Terminal,
} from 'lucide-react';

const MAX_PRESETS = [
    { id: 'm1', label: '[1, 3, -1, -3, 5, 3, 6, 7]', arr: [1, 3, -1, -3, 5, 3, 6, 7] },
    { id: 'm2', label: '[4, 2, 12, 3, 8, 7]', arr: [4, 2, 12, 3, 8, 7] },
];

const NEG_PRESETS = [
    { id: 'n1', label: '[12, -1, -7, 8, -15, 30, 16, 28]', arr: [12, -1, -7, 8, -15, 30, 16, 28] },
    { id: 'n2', label: '[2, 5, -3, 4, 1]', arr: [2, 5, -3, 4, 1] },
];

// 0=Empty, 1=Fresh, 2=Rotten
const ORANGE_PRESETS = {
    spread: [
        [2, 1, 1],
        [1, 1, 0],
        [0, 1, 1],
    ],
    trapped: [
        [2, 1, 0],
        [0, 0, 0],
        [1, 1, 1],
    ],
};

const QUICK_REF_ROWS = [
    { topic: 'Monotonic Deque', detail: 'O(n) Time, O(k) Space — each element pushed & popped at most once' },
    { topic: 'Pop Back / Pop Front', detail: 'Kick weaker smaller values from back; drop expired indices from front' },
    { topic: 'First Negative Queue', detail: 'Store only negative indices; front of queue is window answer (else 0)' },
    { topic: 'BFS Queue (Oranges)', detail: 'Spread rot level-by-level (minute-by-minute) to 4 neighbors' },
];

function buildSlidingMaxTrace(arr, k) {
    const steps = [];
    const dq = [];
    const ans = [];
    for (let i = 0; i < arr.length; i += 1) {
        let expired = null;
        if (dq.length > 0 && dq[0] <= i - k) {
            expired = dq.shift();
        }
        const kicked = [];
        while (dq.length > 0 && arr[dq[dq.length - 1]] <= arr[i]) {
            kicked.push(dq.pop());
        }
        dq.push(i);
        if (i >= k - 1) {
            ans.push(arr[dq[0]]);
        }
        steps.push({
            i,
            winStart: Math.max(0, i - k + 1),
            dq: [...dq],
            ans: [...ans],
            expired,
            kicked,
            msg: `i=${i} (val=${arr[i]}): ${kicked.length ? `kicked ${kicked.length} weaker; ` : ''}${
                expired !== null ? `expired idx ${expired}; ` : ''
            }deque=[${dq.map((idx) => arr[idx]).join(', ')}]${i >= k - 1 ? ` -> max=${arr[dq[0]]}` : ''}`,
        });
    }
    return steps;
}

function buildFirstNegTrace(arr, k) {
    const steps = [];
    const q = [];
    const ans = [];
    for (let i = 0; i < arr.length; i += 1) {
        if (q.length > 0 && q[0] <= i - k) {
            q.shift();
        }
        if (arr[i] < 0) {
            q.push(i);
        }
        if (i >= k - 1) {
            ans.push(q.length > 0 ? arr[q[0]] : 0);
        }
        steps.push({
            i,
            winStart: Math.max(0, i - k + 1),
            q: [...q],
            ans: [...ans],
            msg: `i=${i} (${arr[i]}): ${arr[i] < 0 ? 'Negative -> added to Queue' : 'Positive -> skipped'}${
                i >= k - 1 ? ` | Win ans=${q.length > 0 ? arr[q[0]] : 0}` : ''
            }`,
        });
    }
    return steps;
}

function cloneGrid(g) {
    return g.map((row) => [...row]);
}

function getRottenCoords(grid) {
    const list = [];
    let fresh = 0;
    for (let r = 0; r < grid.length; r += 1) {
        for (let c = 0; c < grid[0].length; c += 1) {
            if (grid[r][c] === 2) list.push([r, c]);
            if (grid[r][c] === 1) fresh += 1;
        }
    }
    return { list, fresh };
}

export default function DsaSlidingWindowQueueVisualizer() {
    const [activeTab, setActiveTab] = useState('max'); // 'max' | 'neg' | 'orange'
    const [copied, setCopied] = useState(false);

    // Tab 1: Sliding Window Max
    const [maxPreset, setMaxPreset] = useState(MAX_PRESETS[0]);
    const [kMax, setKMax] = useState(3);
    const [maxStep, setMaxStep] = useState(0);
    const [isPlayingMax, setIsPlayingMax] = useState(false);

    // Tab 2: First Negative
    const [negPreset, setNegPreset] = useState(NEG_PRESETS[0]);
    const [kNeg, setKNeg] = useState(3);
    const [negStep, setNegStep] = useState(0);
    const [isPlayingNeg, setIsPlayingNeg] = useState(false);

    // Tab 3: Rotten Oranges BFS
    const [grid, setGrid] = useState(() => cloneGrid(ORANGE_PRESETS.spread));
    const [minutes, setMinutes] = useState(0);
    const [bfsQueue, setBfsQueue] = useState(() => getRottenCoords(ORANGE_PRESETS.spread).list);
    const [bfsStatus, setBfsStatus] = useState('ready'); // 'ready' | 'done' | 'impossible'
    const [isPlayingBfs, setIsPlayingBfs] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'VIP Bouncer Deque ready! Kick weaker items from back, drop expired from front.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const maxTrace = buildSlidingMaxTrace(maxPreset.arr, kMax);
    const curMax = maxTrace[Math.min(maxStep, maxTrace.length - 1)];

    const negTrace = buildFirstNegTrace(negPreset.arr, kNeg);
    const curNeg = negTrace[Math.min(negStep, negTrace.length - 1)];

    const { fresh: freshLeft } = getRottenCoords(grid);

    useEffect(() => {
        if (!isPlayingMax || activeTab !== 'max') return undefined;
        const timer = setTimeout(() => {
            if (maxStep >= maxTrace.length - 1) {
                setIsPlayingMax(false);
                return;
            }
            const next = maxStep + 1;
            setMaxStep(next);
            appendTrace(maxTrace[next].msg);
        }, 650);
        return () => clearTimeout(timer);
    }, [isPlayingMax, activeTab, maxStep, maxTrace]);

    useEffect(() => {
        if (!isPlayingNeg || activeTab !== 'neg') return undefined;
        const timer = setTimeout(() => {
            if (negStep >= negTrace.length - 1) {
                setIsPlayingNeg(false);
                return;
            }
            const next = negStep + 1;
            setNegStep(next);
            appendTrace(negTrace[next].msg);
        }, 650);
        return () => clearTimeout(timer);
    }, [isPlayingNeg, activeTab, negStep, negTrace]);

    const spreadOneMinute = () => {
        if (bfsStatus !== 'ready') return;
        const { fresh } = getRottenCoords(grid);
        if (fresh === 0) {
            setBfsStatus('done');
            setIsPlayingBfs(false);
            appendTrace(`All Rotten in ${minutes} Minute(s)!`);
            return;
        }
        const nextGrid = cloneGrid(grid);
        const nextQ = [];
        const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
        bfsQueue.forEach(([r, c]) => {
            dirs.forEach(([dr, dc]) => {
                const nr = r + dr;
                const nc = c + dc;
                if (nr >= 0 && nr < 3 && nc >= 0 && nc < 3 && nextGrid[nr][nc] === 1) {
                    nextGrid[nr][nc] = 2;
                    nextQ.push([nr, nc]);
                }
            });
        });
        if (nextQ.length === 0) {
            setBfsStatus('impossible');
            setIsPlayingBfs(false);
            appendTrace('Impossible! Fresh orange is trapped by empty cells!');
            return;
        }
        const { fresh: afterFresh } = getRottenCoords(nextGrid);
        const nextMin = minutes + 1;
        setGrid(nextGrid);
        setBfsQueue(nextQ);
        setMinutes(nextMin);
        if (afterFresh === 0) {
            setBfsStatus('done');
            setIsPlayingBfs(false);
            appendTrace(`Minute ${nextMin}: Infected ${nextQ.length} orange(s) -> All Rotten!`);
        } else {
            appendTrace(`Minute ${nextMin}: Infected ${nextQ.length} orange(s), ${afterFresh} fresh left.`);
        }
    };

    useEffect(() => {
        if (!isPlayingBfs || activeTab !== 'orange' || bfsStatus !== 'ready') return undefined;
        const timer = setTimeout(() => {
            spreadOneMinute();
        }, 700);
        return () => clearTimeout(timer);
    });

    const resetOranges = (key) => {
        const g = cloneGrid(ORANGE_PRESETS[key]);
        setIsPlayingBfs(false);
        setGrid(g);
        setMinutes(0);
        setBfsQueue(getRottenCoords(g).list);
        setBfsStatus('ready');
    };

    const codeLines = (() => {
        if (activeTab === 'max') {
            return [
                'deque<int> dq; // Stores indices in decreasing value order',
                'if (!dq.empty() && dq.front() <= i - k) dq.pop_front();',
                'while (!dq.empty() && nums[dq.back()] <= nums[i]) dq.pop_back();',
                'dq.push_back(i);',
                'if (i >= k - 1) ans.push_back(nums[dq.front()]);',
            ];
        }
        if (activeTab === 'neg') {
            return [
                'queue<int> q; // Stores ONLY negative indices',
                'if (!q.empty() && q.front() <= i - k) q.pop();',
                'if (arr[i] < 0) q.push(i);',
                'if (i >= k - 1) ans.push_back(q.empty() ? 0 : arr[q.front()]);',
            ];
        }
        return [
            '// Multi-Source BFS Queue (1 wave = 1 minute)',
            'int sz = q.size();',
            'while (sz--) { /* infect 4 fresh neighbors & push to q */ }',
            'if (!q.empty()) minutes++;',
        ];
    })();

    const activeLine = (() => {
        if (activeTab === 'max') return curMax.kicked.length > 0 ? 3 : 5;
        if (activeTab === 'neg') return negPreset.arr[curNeg.i] < 0 ? 3 : 4;
        return bfsStatus === 'ready' ? 3 : 4;
    })();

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
                        MODULE 5.16
                    </span>
                    {[
                        { id: 'max', label: '1. Sliding Window Max (VIP Deque)', icon: <SlidersHorizontal className="w-3.5 h-3.5" /> },
                        { id: 'neg', label: '2. First Negative in Window', icon: <Flame className="w-3.5 h-3.5" /> },
                        { id: 'orange', label: '3. Rotten Oranges (BFS Queue)', icon: <Grid3X3 className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingMax(false);
                                setIsPlayingNeg(false);
                                setIsPlayingBfs(false);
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
                {/* Left Panel: macOS C++ Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ sliding_window_deque.cpp</span>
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
                    {activeTab === 'max' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {MAX_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setMaxPreset(p);
                                                setMaxStep(0);
                                                setIsPlayingMax(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                maxPreset.id === p.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                    <label className="text-xs font-mono flex items-center gap-1">
                                        k={kMax}
                                        <input
                                            type="range"
                                            min="2"
                                            max="4"
                                            value={kMax}
                                            onChange={(e) => {
                                                setKMax(Number(e.target.value));
                                                setMaxStep(0);
                                                setIsPlayingMax(false);
                                            }}
                                            className="w-14"
                                        />
                                    </label>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = maxStep >= maxTrace.length - 1 ? 0 : maxStep + 1;
                                            setMaxStep(next);
                                            appendTrace(maxTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({maxStep + 1}/{maxTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingMax((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingMax ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingMax(false);
                                            setMaxStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-1.5 mb-2 font-mono text-xs">
                                {maxPreset.arr.map((val, idx) => {
                                    const inWin = idx >= curMax.winStart && idx <= curMax.i;
                                    const isWinner = curMax.dq[0] === idx;
                                    return (
                                        <div
                                            key={idx}
                                            className={`w-10 rounded-lg border-2 p-1.5 text-center font-bold ${
                                                isWinner
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : inWin
                                                    ? 'border-amber-400 bg-amber-50 dark:bg-amber-500/15'
                                                    : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B] opacity-55'
                                            }`}
                                        >
                                            {val}
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2">
                                    VIP Deque: <strong>[{curMax.dq.map((i) => maxPreset.arr[i]).join(', ')}]</strong>
                                </div>
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2">
                                    👑 Answers: <strong>[{curMax.ans.join(', ')}]</strong>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'neg' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {NEG_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setNegPreset(p);
                                                setNegStep(0);
                                                setIsPlayingNeg(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                negPreset.id === p.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                    <label className="text-xs font-mono flex items-center gap-1">
                                        k={kNeg}
                                        <input
                                            type="range"
                                            min="2"
                                            max="4"
                                            value={kNeg}
                                            onChange={(e) => {
                                                setKNeg(Number(e.target.value));
                                                setNegStep(0);
                                                setIsPlayingNeg(false);
                                            }}
                                            className="w-14"
                                        />
                                    </label>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = negStep >= negTrace.length - 1 ? 0 : negStep + 1;
                                            setNegStep(next);
                                            appendTrace(negTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({negStep + 1}/{negTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingNeg((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingNeg ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingNeg(false);
                                            setNegStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-1.5 mb-2 font-mono text-xs">
                                {negPreset.arr.map((val, idx) => {
                                    const inWin = idx >= curNeg.winStart && idx <= curNeg.i;
                                    const isNeg = val < 0;
                                    return (
                                        <div
                                            key={idx}
                                            className={`w-10 rounded-lg border-2 p-1.5 text-center font-bold ${
                                                inWin && isNeg
                                                    ? 'border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300'
                                                    : inWin
                                                    ? 'border-[#047857] bg-[#ECFDF5] dark:bg-[#134E4A]'
                                                    : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B] opacity-55'
                                            }`}
                                        >
                                            {val}
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                                <div className="rounded-lg border border-rose-300 bg-rose-50/70 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300 p-2">
                                    Neg Queue: <strong>[{curNeg.q.map((i) => negPreset.arr[i]).join(', ')}]</strong>
                                </div>
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2">
                                    Answers: <strong>[{curNeg.ans.join(', ')}]</strong>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'orange' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => resetOranges('spread')}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        Preset: Spread All
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => resetOranges('trapped')}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        Preset: Trapped
                                    </button>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={spreadOneMinute}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Spread 1 Min
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingBfs((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingBfs ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-start gap-4">
                                <div className="grid grid-cols-3 gap-1.5">
                                    {grid.map((row, r) =>
                                        row.map((cell, c) => (
                                            <button
                                                key={`${r}-${c}`}
                                                type="button"
                                                onClick={() => {
                                                    const nextGrid = cloneGrid(grid);
                                                    nextGrid[r][c] = (nextGrid[r][c] + 1) % 3;
                                                    setGrid(nextGrid);
                                                    setMinutes(0);
                                                    setBfsQueue(getRottenCoords(nextGrid).list);
                                                    setBfsStatus('ready');
                                                }}
                                                className="w-11 h-11 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] text-lg flex items-center justify-center"
                                            >
                                                {cell === 2 ? '🤢' : cell === 1 ? '🍊' : '⬜'}
                                            </button>
                                        ))
                                    )}
                                </div>
                                <div className="flex-1 text-xs font-mono space-y-1.5">
                                    <div>
                                        ⏱️ Minute: <strong>{minutes}</strong> | 🍊 Fresh Left: <strong>{freshLeft}</strong>
                                    </div>
                                    <div>
                                        BFS Queue: {bfsQueue.map(([r, c]) => `(${r},${c})`).join(' ') || 'empty'}
                                    </div>
                                    {bfsStatus === 'done' && (
                                        <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 font-bold">
                                            ✅ All Rotten in {minutes} Minute(s)!
                                        </div>
                                    )}
                                    {bfsStatus === 'impossible' && (
                                        <div className="rounded-lg border border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300 p-2 font-bold">
                                            ❌ Impossible! Fresh Orange Trapped!
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Pattern</th>
                                    <th className="px-3 py-1.5 font-semibold">Rule &amp; Complexity</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.topic}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.topic}</td>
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
