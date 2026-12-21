import React, { useEffect, useMemo, useState } from 'react';
import {
    ArrowLeftRight,
    Binary,
    Check,
    Copy,
    Pause,
    Play,
    RotateCcw,
    Table,
    Terminal,
} from 'lucide-react';

const INIT_ARR = [3, 2, -1, 6, 5, 4, -3, 3]; // 8 elements (1-indexed for BIT, 0-indexed for Sparse)

const QUICK_REF_ROWS = [
    { topic: 'Fenwick (BIT)', rule: '1-indexed, uses i & -i (lowest set bit!)' },
    { topic: 'BIT Update / Query', rule: 'O(log n) Time, O(n) Space (Tiny vs. 4n Segment Tree!)' },
    { topic: 'Sparse Table', rule: 'O(n log n) Build, O(1) Static RMQ (Overlap Allowed!)' },
    { topic: 'Best For', rule: 'BIT → Dynamic Prefix Sums | Sparse Table → Static Min/Max/GCD' },
];

function buildBitFromArr(arr) {
    const bit = Array(9).fill(0);
    for (let i = 1; i <= 8; i += 1) {
        let idx = i;
        while (idx <= 8) {
            bit[idx] += arr[i - 1];
            idx += idx & -idx;
        }
    }
    return bit;
}

function buildBitOpsTrace(bit, opMode, idx, delta, rangeL, rangeR) {
    const steps = [];
    if (opMode === 'update') {
        const b = [...bit];
        let cur = idx;
        steps.push({
            bit: [...b],
            visited: [],
            cur,
            sum: null,
            line: 1,
            msg: `Start update(${idx}, +${delta}): Jump RIGHT via i += i & -i.`,
        });
        const vis = [];
        while (cur <= 8) {
            b[cur] += delta;
            vis.push(cur);
            const jump = cur & -cur;
            steps.push({
                bit: [...b],
                visited: [...vis],
                cur,
                sum: null,
                line: 2,
                msg: `bit[${cur}] += ${delta} (= ${b[cur]}). Next: ${cur} + (${cur} & -${cur} = ${jump}) -> ${cur + jump <= 8 ? cur + jump : 'DONE!'}`,
            });
            cur += jump;
        }
        return steps;
    }

    if (opMode === 'prefix') {
        let cur = idx;
        let sum = 0;
        const vis = [];
        steps.push({
            bit: [...bit],
            visited: [],
            cur,
            sum: 0,
            line: 4,
            msg: `Start prefixSum(${idx}): Jump LEFT via i -= i & -i.`,
        });
        while (cur > 0) {
            sum += bit[cur];
            vis.push(cur);
            const jump = cur & -cur;
            steps.push({
                bit: [...bit],
                visited: [...vis],
                cur,
                sum,
                line: 5,
                msg: `Add bit[${cur}] (${bit[cur]}) -> sum = ${sum}. Next: ${cur} - ${jump} = ${cur - jump}.`,
            });
            cur -= jump;
        }
        return steps;
    }

    // Range Sum [rangeL..rangeR] = prefixSum(R) - prefixSum(L-1)
    const calcPref = (k) => {
        let c = k;
        let s = 0;
        const parts = [];
        while (c > 0) {
            s += bit[c];
            parts.push(`bit[${c}]`);
            c -= c & -c;
        }
        return { s, parts };
    };
    const rightRes = calcPref(rangeR);
    const leftRes = calcPref(rangeL - 1);
    return [
        {
            bit: [...bit],
            visited: [],
            cur: rangeR,
            sum: rightRes.s,
            line: 5,
            msg: `prefixSum(${rangeR}) = ${rightRes.parts.join(' + ')} = ${rightRes.s}.`,
        },
        {
            bit: [...bit],
            visited: [],
            cur: rangeL - 1,
            sum: rightRes.s - leftRes.s,
            line: 6,
            msg: `Range [${rangeL}..${rangeR}] = ${rightRes.s} - ${leftRes.s} = ${rightRes.s - leftRes.s}!`,
        },
    ];
}

function buildSparseTable(arr) {
    const n = arr.length;
    const st = Array.from({ length: 4 }, () => Array(n).fill(null));
    for (let i = 0; i < n; i += 1) st[0][i] = arr[i];
    for (let k = 1; k < 4; k += 1) {
        const len = 1 << k;
        const half = len >> 1;
        for (let i = 0; i + len <= n; i += 1) {
            st[k][i] = Math.min(st[k - 1][i], st[k - 1][i + half]);
        }
    }
    return st;
}

export default function DsaFenwickSparseTableVisualizer() {
    const [activeTab, setActiveTab] = useState('bit');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 15.4 ready: Explore i & -i jumps (BIT) and O(1) overlapping chunks (Sparse Table)!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: BIT Structure & i & -i
    const [selBitIdx, setSelBitIdx] = useState(6);
    const bitInit = useMemo(() => buildBitFromArr(INIT_ARR), []);
    const lsb = selBitIdx & -selBitIdx;
    const covStart = selBitIdx - lsb + 1;

    // Tab 2: Update & Prefix Sum
    const [opMode, setOpMode] = useState('prefix'); // 'update' | 'prefix' | 'range'
    const [opIdx, setOpIdx] = useState(7);
    const [opDelta, setOpDelta] = useState(4);
    const [rangeL, setRangeL] = useState(3);
    const [rangeR, setRangeR] = useState(7);
    const [opStep, setOpStep] = useState(0);
    const [isPlayingOp, setIsPlayingOp] = useState(false);

    const opTrace = useMemo(
        () => buildBitOpsTrace(bitInit, opMode, opIdx, opDelta, rangeL, rangeR),
        [bitInit, opMode, opIdx, opDelta, rangeL, rangeR]
    );
    const curOp = opTrace[Math.min(opStep, opTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingOp) return undefined;
        const t = setTimeout(() => {
            if (opStep < opTrace.length - 1) {
                const next = opStep + 1;
                setOpStep(next);
                appendTrace(opTrace[next].msg);
            } else {
                setIsPlayingOp(false);
            }
        }, 850);
        return () => clearTimeout(t);
    }, [isPlayingOp, opStep, opTrace]);

    // Tab 3: Sparse Table
    const sparseTable = useMemo(() => buildSparseTable(INIT_ARR), []);
    const [spL, setSpL] = useState(1);
    const [spR, setSpR] = useState(6);

    const spLen = spR - spL + 1;
    const spK = Math.floor(Math.log2(spLen));
    const spPow = 1 << spK;
    const spRightStart = spR - spPow + 1;
    const spLeftVal = sparseTable[spK][spL];
    const spRightVal = sparseTable[spK][spRightStart];
    const spMin = Math.min(spLeftVal, spRightVal);

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'bit') {
            return [
                '// Magic trick: (i & -i) isolates the LOWEST set 1-bit!',
                'int lsb(int i) { return i & -i; }',
                '// bit[i] stores sum of [i - (i & -i) + 1 .. i]',
                '// Odd i -> 1 box | 2,6 -> 2 boxes | 4 -> 4 | 8 -> 8',
            ];
        }
        if (activeTab === 'ops') {
            return [
                'void update(int i, int delta) {',
                '    for (; i <= n; i += i & -i) bit[i] += delta; // Jump RIGHT',
                '}',
                'int prefixSum(int i) { int sum = 0;',
                '    for (; i > 0; i -= i & -i) sum += bit[i]; // Jump LEFT',
                '    return sum; } // Range [L..R] = prefixSum(R) - prefixSum(L-1)',
            ];
        }
        return [
            '// Build: st[k][i] = min(st[k-1][i], st[k-1][i + (1<<(k-1))])',
            'int queryRMQ(int L, int R) { // O(1)!',
            '    int k = log2(R - L + 1);',
            '    return min(st[k][L], st[k][R - (1 << k) + 1]);',
            '}',
        ];
    })();

    const activeLine = activeTab === 'bit' ? 3 : activeTab === 'ops' ? curOp.line : 4;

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
                        MODULE 15.4
                    </span>
                    {[
                        { id: 'bit', label: '1. Fenwick Tree (BIT Jumps)', icon: <Binary className="w-3.5 h-3.5" /> },
                        { id: 'ops', label: '2. Update & Prefix Sum', icon: <ArrowLeftRight className="w-3.5 h-3.5" /> },
                        { id: 'sparse', label: '3. Sparse Table (O(1) RMQ)', icon: <Table className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingOp(false);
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
                {/* Left Panel: macOS Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ fenwick_sparse_table.cpp</span>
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
                    {activeTab === 'bit' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="text-xs font-mono text-[#475569] dark:text-[#94A3B8] mb-2">
                                Click any 1-indexed bucket (1..8) to see its <strong className="text-[#134E4A] dark:text-[#2DD4BF]">i &amp; -i</strong> span:
                            </div>

                            {/* 1-Indexed Array & Coverage */}
                            <div className="grid grid-cols-8 gap-1.5 my-2">
                                {INIT_ARR.map((val, i) => {
                                    const idx = i + 1;
                                    const covered = idx >= covStart && idx <= selBitIdx;
                                    const isSel = idx === selBitIdx;
                                    return (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => {
                                                setSelBitIdx(idx);
                                                const j = idx & -idx;
                                                appendTrace(`bit[${idx}] covers ${j} box(es): [${idx - j + 1}..${idx}].`);
                                            }}
                                            className={`rounded-lg border-2 p-1.5 text-center font-mono transition-all cursor-pointer ${
                                                isSel
                                                    ? 'border-[#2DD4BF] bg-[#047857] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : covered
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            <div className="text-[9.5px] opacity-75">i={idx}</div>
                                            <div className="text-xs font-bold">{val}</div>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Binary Breakdown */}
                            <div className="grid grid-cols-3 gap-2 my-2 text-xs font-mono text-center">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2">
                                    <div className="text-[10px] text-[#475569] dark:text-[#94A3B8]">Binary (i={selBitIdx})</div>
                                    <div className="font-bold">{selBitIdx.toString(2).padStart(4, '0')}</div>
                                </div>
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2">
                                    <div className="text-[10px] text-[#475569] dark:text-[#94A3B8]">Two&apos;s Comp (-i)</div>
                                    <div className="font-bold">{((~selBitIdx + 1) & 0xf).toString(2).padStart(4, '0')}</div>
                                </div>
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2">
                                    <div className="text-[10px]">Jump Size (i &amp; -i)</div>
                                    <div className="font-bold">{lsb} box{lsb > 1 ? 'es' : ''}</div>
                                </div>
                            </div>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                bit[{selBitIdx}] = {bitInit[selBitIdx]} (covers indices [{covStart}..{selBitIdx}])
                            </div>
                        </div>
                    )}

                    {activeTab === 'ops' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                                    {[
                                        { id: 'prefix', label: 'Prefix Sum' },
                                        { id: 'update', label: 'Add +delta' },
                                        { id: 'range', label: 'Range [L..R]' },
                                    ].map((m) => (
                                        <button
                                            key={m.id}
                                            type="button"
                                            onClick={() => {
                                                setOpMode(m.id);
                                                setOpStep(0);
                                                setIsPlayingOp(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg font-semibold border ${
                                                opMode === m.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {m.label}
                                        </button>
                                    ))}
                                    {opMode !== 'range' ? (
                                        <>
                                            <span>i:</span>
                                            <select
                                                value={opIdx}
                                                onChange={(e) => {
                                                    setOpIdx(Number(e.target.value));
                                                    setOpStep(0);
                                                }}
                                                className="px-1.5 py-0.5 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                            >
                                                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                                                    <option key={i} value={i}>{i}</option>
                                                ))}
                                            </select>
                                            {opMode === 'update' && (
                                                <>
                                                    <span>+</span>
                                                    <input
                                                        type="number"
                                                        value={opDelta}
                                                        onChange={(e) => {
                                                            setOpDelta(Number(e.target.value));
                                                            setOpStep(0);
                                                        }}
                                                        className="w-10 px-1 py-0.5 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                                    />
                                                </>
                                            )}
                                        </>
                                    ) : (
                                        <>
                                            <span>L:</span>
                                            <select
                                                value={rangeL}
                                                onChange={(e) => {
                                                    const v = Number(e.target.value);
                                                    setRangeL(v);
                                                    if (v > rangeR) setRangeR(v);
                                                    setOpStep(0);
                                                }}
                                                className="px-1 py-0.5 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                            >
                                                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                                                    <option key={i} value={i}>{i}</option>
                                                ))}
                                            </select>
                                            <span>R:</span>
                                            <select
                                                value={rangeR}
                                                onChange={(e) => {
                                                    const v = Number(e.target.value);
                                                    setRangeR(v);
                                                    if (v < rangeL) setRangeL(v);
                                                    setOpStep(0);
                                                }}
                                                className="px-1 py-0.5 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                            >
                                                {[1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
                                                    <option key={i} value={i}>{i}</option>
                                                ))}
                                            </select>
                                        </>
                                    )}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setOpStep((s) => (s >= opTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({opStep + 1}/{opTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingOp((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingOp ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingOp(false);
                                            setOpStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-8 gap-1.5 my-3">
                                {curOp.bit.slice(1).map((val, i) => {
                                    const idx = i + 1;
                                    const vis = curOp.visited.includes(idx);
                                    const isCur = curOp.cur === idx;
                                    return (
                                        <div
                                            key={idx}
                                            className={`rounded-lg border-2 p-1.5 text-center font-mono transition-all ${
                                                isCur
                                                    ? opMode === 'update'
                                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                        : 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                                                    : vis
                                                    ? 'border-[#2DD4BF] bg-teal-50/60 dark:bg-[#0D181B]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            <div className="text-[9.5px] opacity-75">bit[{idx}]</div>
                                            <div className="text-xs font-bold">{val}</div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curOp.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'sparse' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33] text-xs font-mono">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <span>L:</span>
                                    <select
                                        value={spL}
                                        onChange={(e) => {
                                            const v = Number(e.target.value);
                                            setSpL(v);
                                            if (v > spR) setSpR(v);
                                        }}
                                        className="px-1.5 py-0.5 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    >
                                        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                                            <option key={i} value={i}>{i}</option>
                                        ))}
                                    </select>
                                    <span>R:</span>
                                    <select
                                        value={spR}
                                        onChange={(e) => {
                                            const v = Number(e.target.value);
                                            setSpR(v);
                                            if (v < spL) setSpL(v);
                                        }}
                                        className="px-1.5 py-0.5 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    >
                                        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                                            <option key={i} value={i}>{i}</option>
                                        ))}
                                    </select>
                                    {[
                                        [1, 6],
                                        [2, 7],
                                        [0, 5],
                                    ].map(([l, r]) => (
                                        <button
                                            key={`${l}-${r}`}
                                            type="button"
                                            onClick={() => {
                                                setSpL(l);
                                                setSpR(r);
                                            }}
                                            className="px-2 py-0.5 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-100 dark:bg-[#0D181B]"
                                        >
                                            [{l}..{r}]
                                        </button>
                                    ))}
                                </div>
                                <span className="px-2 py-0.5 rounded bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] font-bold">
                                    O(1) MIN = {spMin}
                                </span>
                            </div>

                            {/* 2D Sparse Table st[k][i] */}
                            <div className="overflow-x-auto my-1">
                                <table className="w-full text-center text-[10.5px] font-mono border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    <thead>
                                        <tr className="bg-slate-50 dark:bg-[#0D181B]">
                                            <th className="p-1 border border-[#E2E8F0] dark:border-[#1E2E33]">k (len)</th>
                                            {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                                                <th key={i} className="p-1 border border-[#E2E8F0] dark:border-[#1E2E33]">i={i}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {sparseTable.map((row, k) => (
                                            <tr key={k}>
                                                <td className="p-1 font-bold bg-slate-50 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                                    k={k} ({1 << k})
                                                </td>
                                                {row.map((val, i) => {
                                                    const isLeftChunk = k === spK && i === spL;
                                                    const isRightChunk = k === spK && i === spRightStart;
                                                    return (
                                                        <td
                                                            key={i}
                                                            className={`p-1 border border-[#E2E8F0] dark:border-[#1E2E33] font-bold ${
                                                                isLeftChunk
                                                                    ? 'bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                                    : isRightChunk
                                                                    ? 'bg-amber-50 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                                                                    : val === null
                                                                    ? 'opacity-25'
                                                                    : ''
                                                            }`}
                                                        >
                                                            {val === null ? '-' : val}
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                min([{spL}..{spR}]) = min(st[{spK}][{spL}]={spLeftVal}, st[{spK}][{spRightStart}]={spRightVal}) = {spMin} (2 overlapping chunks of len {spPow})!
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Structure</th>
                                    <th className="px-3 py-1.5 font-semibold">Trick &amp; Complexity</th>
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
