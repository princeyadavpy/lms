import React, { useEffect, useMemo, useState } from 'react';
import {
    ArrowDownToLine,
    Check,
    Copy,
    Grid,
    Pause,
    Play,
    RotateCcw,
    Search,
    Terminal,
} from 'lucide-react';

const BOUNDS_ARR = [1, 2, 4, 4, 4, 7, 9];
const INSERT_ARR = [1, 3, 5, 6];
const MATRIX_2D = [
    [1, 3, 5, 7],
    [10, 11, 16, 20],
    [23, 30, 34, 60],
];

const QUICK_REF_ROWS = [
    { topic: 'Lower Bound', rule: 'First index where arr[i] >= target' },
    { topic: 'Upper Bound', rule: 'First index where arr[i] > target' },
    { topic: 'Insert Position', rule: 'Literally Lower Bound!' },
    { topic: '2D Matrix Search', rule: 'Pretend 1D → row = mid / cols, col = mid % cols | O(log(m × n))' },
];

function buildBoundTrace(arr, target, isUpper) {
    let lo = 0;
    let hi = arr.length - 1;
    let ans = arr.length;
    const steps = [
        {
            lo,
            hi,
            mid: -1,
            ans,
            done: false,
            line: 1,
            msg: `Find ${isUpper ? 'Upper Bound (> ' : 'Lower Bound (>= '}${target}). ans starts at ${arr.length}.`,
        },
    ];

    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        const cond = isUpper ? arr[mid] > target : arr[mid] >= target;
        if (cond) {
            ans = mid;
            hi = mid - 1;
            steps.push({
                lo,
                hi,
                mid,
                ans,
                done: false,
                line: 3,
                msg: `arr[${mid}]=${arr[mid]} ${isUpper ? '>' : '>='} ${target} -> save ans=${mid}, search LEFT (hi=${hi}).`,
            });
        } else {
            lo = mid + 1;
            steps.push({
                lo,
                hi,
                mid,
                ans,
                done: false,
                line: 4,
                msg: `arr[${mid}]=${arr[mid]} too small -> search RIGHT (lo=${lo}).`,
            });
        }
    }

    steps.push({
        lo,
        hi,
        mid: -1,
        ans,
        done: true,
        line: 5,
        msg: `${isUpper ? 'Upper' : 'Lower'} Bound = index ${ans}${ans < arr.length ? ` (value ${arr[ans]})` : ' (end of array)'}!`,
    });
    return steps;
}

function buildInsertTrace(arr, target) {
    let lo = 0;
    let hi = arr.length - 1;
    const steps = [
        {
            lo,
            hi,
            mid: -1,
            done: false,
            line: 1,
            msg: `Find where ${target} fits in [${arr.join(', ')}].`,
        },
    ];

    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        if (arr[mid] === target) {
            steps.push({
                lo: mid,
                hi: mid,
                mid,
                done: true,
                line: 3,
                msg: `Found ${target} already at index ${mid}!`,
            });
            return steps;
        }
        if (arr[mid] < target) {
            lo = mid + 1;
            steps.push({
                lo,
                hi,
                mid,
                done: false,
                line: 4,
                msg: `arr[${mid}]=${arr[mid]} < ${target} -> move lo = ${lo}.`,
            });
        } else {
            hi = mid - 1;
            steps.push({
                lo,
                hi,
                mid,
                done: false,
                line: 5,
                msg: `arr[${mid}]=${arr[mid]} > ${target} -> move hi = ${hi}.`,
            });
        }
    }

    steps.push({
        lo,
        hi,
        mid: -1,
        done: true,
        line: 6,
        msg: `Loop ended (lo > hi) -> Park ${target} at index ${lo}!`,
    });
    return steps;
}

function buildMatrixTrace(mat, target) {
    const rows = mat.length;
    const cols = mat[0].length;
    let lo = 0;
    let hi = rows * cols - 1;
    const steps = [
        {
            lo,
            hi,
            mid: -1,
            r: -1,
            c: -1,
            found: false,
            done: false,
            line: 1,
            msg: `Flatten ${rows}×${cols} grid into 1D [0..${hi}]. Search ${target}!`,
        },
    ];

    while (lo <= hi) {
        const mid = Math.floor((lo + hi) / 2);
        const r = Math.floor(mid / cols);
        const c = mid % cols;
        const val = mat[r][c];
        if (val === target) {
            steps.push({
                lo,
                hi,
                mid,
                r,
                c,
                found: true,
                done: true,
                line: 4,
                msg: `FOUND ${target} at mid=${mid} -> (${r}, ${c})!`,
            });
            return steps;
        }
        if (val < target) {
            lo = mid + 1;
            steps.push({
                lo,
                hi,
                mid,
                r,
                c,
                found: false,
                done: false,
                line: 5,
                msg: `mid=${mid} -> (${r},${c})=${val} < ${target} -> lo=${lo}.`,
            });
        } else {
            hi = mid - 1;
            steps.push({
                lo,
                hi,
                mid,
                r,
                c,
                found: false,
                done: false,
                line: 5,
                msg: `mid=${mid} -> (${r},${c})=${val} > ${target} -> hi=${hi}.`,
            });
        }
    }

    steps.push({
        lo,
        hi,
        mid: -1,
        r: -1,
        c: -1,
        found: false,
        done: true,
        line: 6,
        msg: `${target} NOT FOUND in 2D matrix.`,
    });
    return steps;
}

export default function DsaBoundsInsertMatrixSearchVisualizer() {
    const [activeTab, setActiveTab] = useState('bounds');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 7.8 ready: Spot twin bounds, find insert seats, and flatten 2D matrices into 1D!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: Lower vs Upper Bound
    const [isUpper, setIsUpper] = useState(false);
    const [boundTarget, setBoundTarget] = useState(4);
    const [bStep, setBStep] = useState(0);
    const [isPlayingB, setIsPlayingB] = useState(false);

    const bTrace = useMemo(() => buildBoundTrace(BOUNDS_ARR, boundTarget, isUpper), [boundTarget, isUpper]);
    const curB = bTrace[Math.min(bStep, bTrace.length - 1)];

    // Bonus twin count
    const lbIdx = BOUNDS_ARR.findIndex((x) => x >= boundTarget);
    const ubIdx = BOUNDS_ARR.findIndex((x) => x > boundTarget);
    const lbFinal = lbIdx === -1 ? BOUNDS_ARR.length : lbIdx;
    const ubFinal = ubIdx === -1 ? BOUNDS_ARR.length : ubIdx;

    useEffect(() => {
        if (!isPlayingB) return undefined;
        const t = setTimeout(() => {
            if (bStep < bTrace.length - 1) {
                const next = bStep + 1;
                setBStep(next);
                appendTrace(bTrace[next].msg);
            } else {
                setIsPlayingB(false);
            }
        }, 800);
        return () => clearTimeout(t);
    }, [isPlayingB, bStep, bTrace]);

    // Tab 2: Insert Position
    const [insTarget, setInsTarget] = useState(2);
    const [insStep, setInsStep] = useState(0);
    const [isPlayingIns, setIsPlayingIns] = useState(false);

    const insTrace = useMemo(() => buildInsertTrace(INSERT_ARR, insTarget), [insTarget]);
    const curIns = insTrace[Math.min(insStep, insTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingIns) return undefined;
        const t = setTimeout(() => {
            if (insStep < insTrace.length - 1) {
                const next = insStep + 1;
                setInsStep(next);
                appendTrace(insTrace[next].msg);
            } else {
                setIsPlayingIns(false);
            }
        }, 800);
        return () => clearTimeout(t);
    }, [isPlayingIns, insStep, insTrace]);

    // Tab 3: 2D Matrix Search
    const [matTarget, setMatTarget] = useState(11);
    const [show1DOverlay, setShow1DOverlay] = useState(true);
    const [matStep, setMatStep] = useState(0);
    const [isPlayingMat, setIsPlayingMat] = useState(false);

    const matTrace = useMemo(() => buildMatrixTrace(MATRIX_2D, matTarget), [matTarget]);
    const curMat = matTrace[Math.min(matStep, matTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingMat) return undefined;
        const t = setTimeout(() => {
            if (matStep < matTrace.length - 1) {
                const next = matStep + 1;
                setMatStep(next);
                appendTrace(matTrace[next].msg);
            } else {
                setIsPlayingMat(false);
            }
        }, 850);
        return () => clearTimeout(t);
    }, [isPlayingMat, matStep, matTrace]);

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'bounds') {
            return [
                'int lo = 0, hi = n - 1, ans = n;',
                'while (lo <= hi) {',
                `    int mid = lo + (hi - lo) / 2;`,
                `    if (arr[mid] ${isUpper ? '>' : '>='} target) { ans = mid; hi = mid - 1; }`,
                '    else lo = mid + 1;',
                '} return ans;',
            ];
        }
        if (activeTab === 'insert') {
            return [
                'int lo = 0, hi = nums.size() - 1;',
                'while (lo <= hi) {',
                '    int mid = lo + (hi - lo) / 2;',
                '    if (nums[mid] == target) return mid;',
                '    if (nums[mid] < target) lo = mid + 1; else hi = mid - 1;',
                '} return lo; // Exact insert seat!',
            ];
        }
        return [
            'int lo = 0, hi = rows * cols - 1;',
            'while (lo <= hi) {',
            '    int mid = lo + (hi - lo) / 2;',
            '    int r = mid / cols, c = mid % cols;',
            '    if (mat[r][c] == target) return true;',
            '    if (mat[r][c] < target) lo = mid + 1; else hi = mid - 1;',
            '} return false;',
        ];
    })();

    const activeLine =
        activeTab === 'bounds' ? curB.line : activeTab === 'insert' ? curIns.line : curMat.line;
    const isErrorLine = activeTab === 'matrix' && curMat.done && !curMat.found;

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
                        MODULE 7.8
                    </span>
                    {[
                        { id: 'bounds', label: '1. Lower vs. Upper Bound', icon: <Search className="w-3.5 h-3.5" /> },
                        { id: 'insert', label: '2. Insert Position (Fit In!)', icon: <ArrowDownToLine className="w-3.5 h-3.5" /> },
                        { id: 'matrix', label: '3. 2D Matrix Search (Flatten)', icon: <Grid className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingB(false);
                                setIsPlayingIns(false);
                                setIsPlayingMat(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ bounds_matrix_search.cpp</span>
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
                            const isErr = isErrorLine && lineNum === activeLine;
                            const isAct = !isErr && lineNum === activeLine;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isErr
                                            ? { backgroundColor: 'rgba(244, 63, 94, 0.18)', borderLeft: '3px solid #F43F5E' }
                                            : isAct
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
                    {activeTab === 'bounds' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsUpper((u) => !u);
                                            setBStep(0);
                                            setIsPlayingB(false);
                                        }}
                                        className="px-2 py-1 rounded-lg text-[11px] font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        {isUpper ? 'Upper Bound (>)' : 'Lower Bound (>=)'}
                                    </button>
                                    {[2, 4, 6, 9, 10].map((t) => (
                                        <button
                                            key={t}
                                            type="button"
                                            onClick={() => {
                                                setBoundTarget(t);
                                                setBStep(0);
                                                setIsPlayingB(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                boundTarget === t
                                                    ? 'border-[#2DD4BF] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            t={t}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setBStep((s) => (s >= bTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({bStep + 1}/{bTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingB((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingB ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingB(false);
                                            setBStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-7 gap-1.5 my-3 font-mono text-center">
                                {BOUNDS_ARR.map((val, idx) => {
                                    const isAns = curB.ans === idx;
                                    const isMid = curB.mid === idx;
                                    const inRange = idx >= curB.lo && idx <= curB.hi;
                                    return (
                                        <div
                                            key={idx}
                                            className={`p-2 rounded-lg border-2 ${
                                                isAns
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : isMid
                                                    ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                                                    : inRange || curB.done
                                                    ? 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] opacity-35'
                                            }`}
                                        >
                                            <div className="text-[9px] opacity-70">[{idx}]</div>
                                            <div className="text-sm font-bold">{val}</div>
                                            <div className="text-[8.5px] font-bold">
                                                {isMid ? 'mid' : isAns ? 'ans' : ''}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="text-[11px] font-mono mb-2 text-[#475569] dark:text-[#94A3B8]">
                                Twin Count ({boundTarget}s): Upper ({ubFinal}) - Lower ({lbFinal}) = <strong>{ubFinal - lbFinal}</strong>
                            </div>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curB.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'insert' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {[0, 2, 5, 7].map((t) => (
                                        <button
                                            key={t}
                                            type="button"
                                            onClick={() => {
                                                setInsTarget(t);
                                                setInsStep(0);
                                                setIsPlayingIns(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                insTarget === t
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            t={t}
                                        </button>
                                    ))}
                                    <input
                                        type="number"
                                        value={insTarget}
                                        onChange={(e) => {
                                            setInsTarget(Number(e.target.value));
                                            setInsStep(0);
                                            setIsPlayingIns(false);
                                        }}
                                        className="w-12 px-1.5 py-1 rounded-lg text-[11px] font-mono border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    />
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setInsStep((s) => (s >= insTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({insStep + 1}/{insTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingIns((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingIns ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingIns(false);
                                            setInsStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex justify-center gap-2 my-4 font-mono">
                                {INSERT_ARR.map((val, idx) => (
                                    <div
                                        key={idx}
                                        className={`w-12 h-12 rounded-xl border-2 flex flex-col items-center justify-center ${
                                            curIns.mid === idx
                                                ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                                                : curIns.done && curIns.lo === idx
                                                ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                        }`}
                                    >
                                        <span className="text-sm font-bold">{val}</span>
                                        <span className="text-[8.5px] opacity-75">idx {idx}</span>
                                    </div>
                                ))}
                                <div
                                    className={`w-12 h-12 rounded-xl border-2 border-dashed flex flex-col items-center justify-center ${
                                        curIns.done && curIns.lo === INSERT_ARR.length
                                            ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                            : 'border-slate-300 dark:border-slate-700 opacity-50'
                                    }`}
                                >
                                    <span className="text-[10px] font-bold">END</span>
                                    <span className="text-[8.5px]">idx {INSERT_ARR.length}</span>
                                </div>
                            </div>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curIns.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'matrix' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {[3, 11, 23, 13].map((t) => (
                                        <button
                                            key={t}
                                            type="button"
                                            onClick={() => {
                                                setMatTarget(t);
                                                setMatStep(0);
                                                setIsPlayingMat(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                matTarget === t
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            t={t}
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => setShow1DOverlay((s) => !s)}
                                        className="px-2 py-1 rounded-lg text-[11px] font-semibold border border-teal-500/40 bg-teal-50 text-[#134E4A] dark:bg-[#0D181B] dark:text-[#2DD4BF]"
                                    >
                                        {show1DOverlay ? 'Hide 1D Index' : 'Show 1D Index'}
                                    </button>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setMatStep((s) => (s >= matTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({matStep + 1}/{matTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingMat((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingMat ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingMat(false);
                                            setMatStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-4 gap-1.5 max-w-[230px] mx-auto my-2 font-mono">
                                {MATRIX_2D.map((row, r) =>
                                    row.map((val, c) => {
                                        const flat = r * 4 + c;
                                        const isCur = curMat.r === r && curMat.c === c;
                                        const inWin = flat >= curMat.lo && flat <= curMat.hi;
                                        return (
                                            <div
                                                key={`${r}-${c}`}
                                                className={`p-1.5 rounded-lg border-2 text-center ${
                                                    isCur && curMat.found
                                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                        : isCur
                                                        ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                                                        : inWin
                                                        ? 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                                        : 'border-[#E2E8F0] dark:border-[#1E2E33] opacity-35'
                                                }`}
                                            >
                                                {show1DOverlay && <div className="text-[8.5px] opacity-65">#{flat}</div>}
                                                <div className="text-xs font-bold">{val}</div>
                                            </div>
                                        );
                                    })
                                )}
                            </div>

                            {curMat.mid >= 0 && (
                                <div className="text-[11px] font-mono text-center mb-1.5 text-[#134E4A] dark:text-[#2DD4BF] font-bold">
                                    mid = {curMat.mid} → {curMat.mid}/4 = row {curMat.r}, {curMat.mid}%4 = col {curMat.c}
                                </div>
                            )}

                            <div
                                className={`rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curMat.done && !curMat.found
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {curMat.msg}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Binary Search Variant</th>
                                    <th className="px-3 py-1.5 font-semibold">Condition &amp; Formula</th>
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
