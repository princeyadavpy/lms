import React, { useEffect, useMemo, useState } from 'react';
import {
    Activity,
    Check,
    Copy,
    Dices,
    Pause,
    Play,
    Plus,
    RotateCcw,
    Shrink,
    SlidersHorizontal,
    Terminal,
} from 'lucide-react';

const COORD_PRESETS = [
    { id: 'billion', label: 'Billion-Scale', nums: [1000000000, 5, 999999, 5, -42] },
    { id: 'sparse', label: 'Sparse IDs', nums: [500, 12, 9999, 12, 42] },
];

const SWEEP_PRESETS = [
    {
        id: 'office',
        label: 'Office Meetings',
        intervals: [
            [1, 4],
            [2, 5],
            [3, 6],
            [7, 9],
        ],
    },
    {
        id: 'rush',
        label: 'Peak Rush',
        intervals: [
            [0, 5],
            [1, 3],
            [2, 6],
            [4, 8],
        ],
    },
];

const MO_ARR = [1, 1, 2, 1, 3, 4, 2, 1, 3];
const MO_QUERIES = [
    { id: 'Q0', l: 0, r: 4 },
    { id: 'Q1', l: 6, r: 8 },
    { id: 'Q2', l: 1, r: 7 },
    { id: 'Q3', l: 0, r: 2 },
];

const QUICK_REF_ROWS = [
    { topic: 'Reservoir Sampling', rule: 'Keep item i with prob k/i → fair random sample from unknown stream!' },
    { topic: 'Coord Compression', rule: 'Sort + Dedupe + Map huge values to 0..n-1' },
    { topic: 'Sweep Line', rule: 'Turn intervals into (+1 start, -1 end) events → scan left to right!' },
    { topic: "Mo's Algorithm", rule: 'Sort queries by block(L/√n) then R → O((N+Q)√N)' },
];

function buildSweepTrace(intervals) {
    const events = [];
    intervals.forEach(([s, e]) => {
        events.push({ x: s, delta: 1 });
        events.push({ x: e, delta: -1 });
    });
    events.sort((a, b) => (a.x !== b.x ? a.x - b.x : a.delta - b.delta));

    let active = 0;
    let peak = 0;
    const steps = [
        {
            x: 0,
            active: 0,
            peak: 0,
            delta: 0,
            line: 1,
            msg: `Created ${events.length} (+1 start, -1 end) events. Sweep laser from left to right!`,
        },
    ];
    events.forEach((ev) => {
        active += ev.delta;
        if (active > peak) peak = active;
        steps.push({
            x: ev.x,
            active,
            peak,
            delta: ev.delta,
            line: ev.delta > 0 ? 3 : 4,
            msg: `Laser at t=${ev.x} (${ev.delta > 0 ? '+1 IN' : '-1 OUT'}): Active = ${active}, Peak = ${peak}.`,
        });
    });
    return steps;
}

function buildMoTrace(useMoSort) {
    const qs = useMoSort
        ? [...MO_QUERIES].sort((a, b) => {
              const ba = Math.floor(a.l / 3);
              const bb = Math.floor(b.l / 3);
              return ba !== bb ? ba - bb : a.r - b.r;
          })
        : [...MO_QUERIES];

    let curL = 0;
    let curR = -1;
    const freq = {};
    let distinct = 0;
    let moves = 0;

    const add = (idx) => {
        const v = MO_ARR[idx];
        freq[v] = (freq[v] || 0) + 1;
        if (freq[v] === 1) distinct += 1;
    };
    const rem = (idx) => {
        const v = MO_ARR[idx];
        freq[v] -= 1;
        if (freq[v] === 0) distinct -= 1;
    };

    const steps = [
        {
            curL: 0,
            curR: -1,
            distinct: 0,
            moves: 0,
            freq: {},
            qLabel: 'Start',
            line: 1,
            msg: `${useMoSort ? "Mo's Block-Sorted" : 'Naive Unsorted'} order: [${qs.map((q) => q.id).join(', ')}].`,
        },
    ];

    qs.forEach((q) => {
        while (curR < q.r) {
            curR += 1;
            add(curR);
            moves += 1;
        }
        while (curL > q.l) {
            curL -= 1;
            add(curL);
            moves += 1;
        }
        while (curR > q.r) {
            rem(curR);
            curR -= 1;
            moves += 1;
        }
        while (curL < q.l) {
            rem(curL);
            curL += 1;
            moves += 1;
        }
        steps.push({
            curL,
            curR,
            distinct,
            moves,
            freq: { ...freq },
            qLabel: `${q.id}[${q.l}..${q.r}]`,
            line: 4,
            msg: `${q.id} [${q.l}..${q.r}] -> Distinct = ${distinct} (Total Pointer Moves = ${moves}).`,
        });
    });

    return steps;
}

export default function DsaAdvancedTechniquesVisualizer() {
    const [activeTab, setActiveTab] = useState('reservoir');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        "MODULE 16.11 ready: Fair stream sampling, shrinking huge numbers, sweep lasers, and Mo's blocks!",
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: Reservoir Sampling
    const [kSize, setKSize] = useState(3);
    const [streamIdx, setStreamIdx] = useState(3);
    const [bucket, setBucket] = useState([1, 2, 3]);
    const [resStatus, setResStatus] = useState('Bucket initialized with first 3 stream items.');
    const [trialCounts, setTrialCounts] = useState(null);

    const nextStreamItem = () => {
        const i = streamIdx + 1;
        const r = Math.floor(Math.random() * i) + 1; // 1..i
        setStreamIdx(i);
        if (r <= kSize) {
            const nextB = [...bucket];
            const kicked = nextB[r - 1];
            nextB[r - 1] = i;
            setBucket(nextB);
            const msg = `Item #${i}: rolled r=${r} <= k=${kSize} -> REPLACE! Kicked #${kicked}, kept #${i}!`;
            setResStatus(msg);
            appendTrace(msg);
        } else {
            const msg = `Item #${i}: rolled r=${r} > k=${kSize} -> SKIPPED! Bucket stays [${bucket.join(', ')}].`;
            setResStatus(msg);
            appendTrace(msg);
        }
    };

    const run100Trials = () => {
        const counts = [0, 0, 0, 0, 0, 0];
        for (let t = 0; t < 100; t += 1) {
            const b = [];
            for (let i = 1; i <= 6; i += 1) {
                if (i <= kSize) b.push(i);
                else {
                    const r = Math.floor(Math.random() * i) + 1;
                    if (r <= kSize) b[r - 1] = i;
                }
            }
            b.forEach((x) => {
                counts[x - 1] += 1;
            });
        }
        setTrialCounts(counts);
        appendTrace(`Ran 100 trials (N=6, k=${kSize}): counts = [${counts.join(', ')}] (~50% each!).`);
    };

    const resetReservoir = (k = kSize) => {
        setKSize(k);
        setStreamIdx(k);
        setBucket(Array.from({ length: k }, (_, i) => i + 1));
        setTrialCounts(null);
        setResStatus(`Bucket initialized with first ${k} stream items.`);
    };

    // Tab 2: Coordinate Compression
    const [coordNums, setCoordNums] = useState(COORD_PRESETS[0].nums);
    const [coordInput, setCoordInput] = useState('');
    const [coordStep, setCoordStep] = useState(0); // 0: Raw, 1: Sorted Unique, 2: Compressed Ranks
    const [isPlayingCoord, setIsPlayingCoord] = useState(false);

    const sortedUnique = useMemo(
        () => [...new Set(coordNums)].sort((a, b) => a - b),
        [coordNums]
    );
    const compressedRanks = useMemo(
        () => coordNums.map((v) => sortedUnique.indexOf(v)),
        [coordNums, sortedUnique]
    );

    useEffect(() => {
        if (!isPlayingCoord) return undefined;
        const t = setTimeout(() => {
            if (coordStep < 2) setCoordStep((s) => s + 1);
            else setIsPlayingCoord(false);
        }, 900);
        return () => clearTimeout(t);
    }, [isPlayingCoord, coordStep]);

    // Tab 3: Sweep Line
    const [sweepPreset, setSweepPreset] = useState(SWEEP_PRESETS[0]);
    const [sweepStep, setSweepStep] = useState(0);
    const [isPlayingSweep, setIsPlayingSweep] = useState(false);

    const sweepTrace = useMemo(() => buildSweepTrace(sweepPreset.intervals), [sweepPreset]);
    const curSweep = sweepTrace[Math.min(sweepStep, sweepTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingSweep) return undefined;
        const t = setTimeout(() => {
            if (sweepStep < sweepTrace.length - 1) {
                const next = sweepStep + 1;
                setSweepStep(next);
                appendTrace(sweepTrace[next].msg);
            } else {
                setIsPlayingSweep(false);
            }
        }, 800);
        return () => clearTimeout(t);
    }, [isPlayingSweep, sweepStep, sweepTrace]);

    // Tab 4: Mo's Algorithm
    const [useMoSort, setUseMoSort] = useState(true);
    const [moStep, setMoStep] = useState(0);
    const [isPlayingMo, setIsPlayingMo] = useState(false);

    const moTrace = useMemo(() => buildMoTrace(useMoSort), [useMoSort]);
    const curMo = moTrace[Math.min(moStep, moTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingMo) return undefined;
        const t = setTimeout(() => {
            if (moStep < moTrace.length - 1) {
                const next = moStep + 1;
                setMoStep(next);
                appendTrace(moTrace[next].msg);
            } else {
                setIsPlayingMo(false);
            }
        }, 950);
        return () => clearTimeout(t);
    }, [isPlayingMo, moStep, moTrace]);

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'reservoir') {
            return [
                'vector<int> res(k); // Fill first k items',
                'for (int i = k; i < stream.size(); i++) {',
                '    int r = rand() % (i + 1); // 0..i',
                '    if (r < k) res[r] = stream[i]; // Fair k/i odds!',
                '}',
            ];
        }
        if (activeTab === 'coord') {
            return [
                'vector<int> vals = arr;',
                'sort(vals.begin(), vals.end());',
                'vals.erase(unique(vals.begin(), vals.end()), vals.end());',
                'for (int &x : arr)',
                '    x = lower_bound(vals.begin(), vals.end(), x) - vals.begin();',
            ];
        }
        if (activeTab === 'sweep') {
            return [
                'vector<pair<int,int>> ev; // {time, +1/-1}',
                'sort(ev.begin(), ev.end());',
                'for (auto &[t, d] : ev) {',
                '    active += d; peak = max(peak, active);',
                '}',
            ];
        }
        return [
            'sort(queries.begin(), queries.end(), byBlockAndR);',
            'while (curR < q.r) add(++curR);',
            'while (curL > q.l) add(--curL);',
            'while (curR > q.r) rem(curR--);',
            'while (curL < q.l) rem(curL++);',
        ];
    })();

    const activeLine =
        activeTab === 'reservoir'
            ? 4
            : activeTab === 'coord'
            ? coordStep === 0
                ? 1
                : coordStep === 1
                ? 3
                : 5
            : activeTab === 'sweep'
            ? curSweep.line
            : curMo.line;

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
                        MODULE 16.11
                    </span>
                    {[
                        { id: 'reservoir', label: '1. Reservoir Sampling', icon: <Dices className="w-3.5 h-3.5" /> },
                        { id: 'coord', label: '2. Coord Compression', icon: <Shrink className="w-3.5 h-3.5" /> },
                        { id: 'sweep', label: '3. Sweep Line', icon: <Activity className="w-3.5 h-3.5" /> },
                        { id: 'mo', label: "4. Mo's Algorithm", icon: <SlidersHorizontal className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingCoord(false);
                                setIsPlayingSweep(false);
                                setIsPlayingMo(false);
                                appendTrace(`Switched to ${tab.label}.`);
                            }}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs transition-all ${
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
                {/* Left Panel: macOS Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ advanced_techniques.cpp</span>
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

                {/* Right Panel: Play & Learn Stage */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'reservoir' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {[2, 3].map((k) => (
                                        <button
                                            key={k}
                                            type="button"
                                            onClick={() => resetReservoir(k)}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                kSize === k
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            k = {k}
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={nextStreamItem}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        + Next Stream Item (#{streamIdx + 1})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={run100Trials}
                                        className="px-2 py-1 rounded-lg text-[11px] font-semibold border border-teal-500/40 bg-teal-50 text-[#134E4A] dark:bg-[#0D181B] dark:text-[#2DD4BF]"
                                    >
                                        Run 100 Trials
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => resetReservoir(kSize)}
                                    className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 my-2 font-mono text-xs">
                                <div className="flex items-center gap-2">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">Reservoir Bucket:</span>
                                    {bucket.map((item, i) => (
                                        <span key={i} className="px-3 py-1.5 rounded-lg border-2 border-[#2DD4BF] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] font-bold">
                                            #{item}
                                        </span>
                                    ))}
                                </div>
                                <span className="px-2 py-0.5 rounded bg-amber-50 text-amber-800 border border-amber-300 dark:bg-amber-500/20 dark:text-amber-300 font-bold">
                                    Fair Odds: {kSize}/{streamIdx} = {Math.round((kSize / streamIdx) * 100)}%
                                </span>
                            </div>

                            {trialCounts && (
                                <div className="flex flex-wrap gap-2 my-2 text-[11px] font-mono">
                                    {trialCounts.map((cnt, idx) => (
                                        <span key={idx} className="px-2 py-0.5 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]">
                                            #{idx + 1}: <strong>{cnt}</strong>/100
                                        </span>
                                    ))}
                                </div>
                            )}

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {resStatus}
                            </div>
                        </div>
                    )}

                    {activeTab === 'coord' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {COORD_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setCoordNums(p.nums);
                                                setCoordStep(0);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                JSON.stringify(coordNums) === JSON.stringify(p.nums)
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                    <input
                                        type="number"
                                        placeholder="Val"
                                        value={coordInput}
                                        onChange={(e) => setCoordInput(e.target.value)}
                                        className="w-16 px-1.5 py-1 rounded-lg text-[11px] font-mono border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    />
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const v = parseInt(coordInput, 10);
                                            if (!Number.isNaN(v) && coordNums.length < 7) {
                                                setCoordNums((prev) => [...prev, v]);
                                                setCoordInput('');
                                            }
                                        }}
                                        className="inline-flex items-center gap-0.5 px-2 py-1 rounded-lg text-[11px] font-semibold border border-teal-500/40 bg-teal-50 text-[#134E4A] dark:bg-[#0D181B] dark:text-[#2DD4BF]"
                                    >
                                        <Plus className="w-3 h-3" /> Add
                                    </button>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setCoordStep((s) => (s >= 2 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({coordStep + 1}/3)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingCoord((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingCoord ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-2 my-2 text-xs font-mono">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="w-24 text-[#475569] dark:text-[#94A3B8]">1. Raw:</span>
                                    {coordNums.map((v, i) => (
                                        <span key={i} className="px-2 py-0.5 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] font-bold">
                                            {v}
                                        </span>
                                    ))}
                                </div>
                                {coordStep >= 1 && (
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <span className="w-24 text-[#475569] dark:text-[#94A3B8]">2. Sorted Uniq:</span>
                                        {sortedUnique.map((v, i) => (
                                            <span key={i} className="px-2 py-0.5 rounded border border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300 font-bold">
                                                {v}→r{i}
                                            </span>
                                        ))}
                                    </div>
                                )}
                                {coordStep >= 2 && (
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <span className="w-24 text-[#047857] dark:text-[#2DD4BF] font-bold">3. Ranks:</span>
                                        {compressedRanks.map((r, i) => (
                                            <span key={i} className="px-2.5 py-0.5 rounded border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] font-bold">
                                                {r}
                                            </span>
                                        ))}
                                    </div>
                                )}
                            </div>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                Memory Saved: 99.99%! Values shrunk into tiny [0..{sortedUnique.length - 1}] ranks!
                            </div>
                        </div>
                    )}

                    {activeTab === 'sweep' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {SWEEP_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setSweepPreset(p);
                                                setSweepStep(0);
                                                setIsPlayingSweep(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                sweepPreset.id === p.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setSweepStep((s) => (s >= sweepTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({sweepStep + 1}/{sweepTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingSweep((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingSweep ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingSweep(false);
                                            setSweepStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Meeting Bars + Vertical Sweep Laser */}
                            <div className="relative space-y-1.5 py-2">
                                {sweepPreset.intervals.map(([s, e], i) => {
                                    const active = curSweep.x >= s && curSweep.x < e;
                                    return (
                                        <div key={i} className="relative h-5 rounded bg-slate-100 dark:bg-[#0D181B]">
                                            <div
                                                className="absolute top-0 bottom-0 w-0.5 bg-rose-500 z-10"
                                                style={{ left: `${(curSweep.x / 10) * 100}%` }}
                                            />
                                            <div
                                                style={{ left: `${(s / 10) * 100}%`, width: `${((e - s) / 10) * 100}%` }}
                                                className={`absolute top-0.5 bottom-0.5 rounded px-1.5 flex items-center justify-center text-[10px] font-mono font-bold ${
                                                    active
                                                        ? 'bg-[#047857] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                        : 'bg-slate-300 text-slate-700 dark:bg-slate-700 dark:text-slate-200'
                                                }`}
                                            >
                                                [{s}, {e}]
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curSweep.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'mo' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setUseMoSort((m) => !m);
                                        setMoStep(0);
                                        setIsPlayingMo(false);
                                    }}
                                    className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    {useMoSort ? "Order: Mo's Block-Sorted" : 'Order: Naive Unsorted'}
                                </button>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setMoStep((s) => (s >= moTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({moStep + 1}/{moTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingMo((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingMo ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingMo(false);
                                            setMoStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Array with √N=3 Block Colors & Active Window */}
                            <div className="grid grid-cols-9 gap-1 my-2 font-mono text-center">
                                {MO_ARR.map((val, idx) => {
                                    const inWin = idx >= curMo.curL && idx <= curMo.curR;
                                    return (
                                        <div
                                            key={idx}
                                            className={`p-1.5 rounded-lg border-2 ${
                                                inWin
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] opacity-65'
                                            }`}
                                        >
                                            <div className="text-[9px]">B{Math.floor(idx / 3)}</div>
                                            <div className="text-xs font-bold">{val}</div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curMo.msg}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Technique</th>
                                    <th className="px-3 py-1.5 font-semibold">Core Trick &amp; Complexity</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.topic}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.topic}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.rule}</td>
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
