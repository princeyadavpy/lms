import React, { useEffect, useState } from 'react';
import {
    BarChart3,
    Check,
    Copy,
    Layers,
    Pause,
    Play,
    RotateCcw,
    Terminal,
    TrendingUp,
} from 'lucide-react';

const NGE_PRESETS = [
    { id: 'n1', label: '[2, 1, 2, 4, 3]', arr: [2, 1, 2, 4, 3] },
    { id: 'n2', label: '[4, 5, 2, 10, 8]', arr: [4, 5, 2, 10, 8] },
    { id: 'n3', label: '[7, 6, 5, 4]', arr: [7, 6, 5, 4] },
];

const SPAN_PRESETS = [
    { id: 's1', label: '[100, 80, 60, 70, 60, 75, 85]', arr: [100, 80, 60, 70, 60, 75, 85] },
    { id: 's2', label: '[10, 4, 5, 90, 120, 80]', arr: [10, 4, 5, 90, 120, 80] },
];

const HIST_PRESETS = [
    { id: 'h1', label: '[2, 1, 5, 6, 2, 3]', arr: [2, 1, 5, 6, 2, 3] },
    { id: 'h2', label: '[4, 2, 0, 3, 2, 5]', arr: [4, 2, 0, 3, 2, 5] },
    { id: 'h3', label: '[2, 4]', arr: [2, 4] },
];

const QUICK_REF_ROWS = [
    { item: 'Monotonic Stack', detail: 'O(n) Time, O(n) Space — every element pushed & popped at most once' },
    { item: 'Next Greater (NGE)', detail: 'Pop smaller indices when a taller bar arrives; kicker is their NGE' },
    { item: 'Stock Span', detail: 'Pop <= prices; Span = i - prevHigherIdx (or i + 1 if stack empty)' },
    { item: 'Histogram Area', detail: 'Pop taller bar when shorter wall arrives: width = right - left - 1' },
];

function buildNgeTrace(arr) {
    const steps = [];
    const st = [];
    const ans = new Array(arr.length).fill(-1);
    for (let i = 0; i < arr.length; i += 1) {
        const kicked = [];
        while (st.length > 0 && arr[st[st.length - 1]] < arr[i]) {
            const idx = st.pop();
            ans[idx] = arr[i];
            kicked.push(idx);
        }
        st.push(i);
        steps.push({
            i,
            st: [...st],
            ans: [...ans],
            kicked,
            msg: `i=${i} (${arr[i]}): ${kicked.length ? `Kicked idx [${kicked.join(', ')}] -> NGE=${arr[i]}` : 'No shorter to kick'}`,
        });
    }
    return steps;
}

function buildSpanTrace(arr) {
    const steps = [];
    const st = [];
    const spans = [];
    for (let i = 0; i < arr.length; i += 1) {
        while (st.length > 0 && arr[st[st.length - 1]] <= arr[i]) {
            st.pop();
        }
        const prevHigh = st.length > 0 ? st[st.length - 1] : -1;
        const span = i - prevHigh;
        spans.push(span);
        st.push(i);
        steps.push({
            i,
            prevHigh,
            span,
            st: [...st],
            spans: [...spans],
            msg: `Day ${i} (${arr[i]}): ${prevHigh === -1 ? `All-time high! Span = ${i}+1 = ${span}` : `Prev higher at Day ${prevHigh} -> Span = ${i}-${prevHigh} = ${span}`}`,
        });
    }
    return steps;
}

function buildHistTrace(heights) {
    const steps = [];
    const st = [];
    let bestArea = 0;
    let bestRect = { left: 0, right: 0, height: 0, width: 0, area: 0 };
    const n = heights.length;
    for (let i = 0; i <= n; i += 1) {
        const curH = i === n ? 0 : heights[i];
        let cand = null;
        while (st.length > 0 && heights[st[st.length - 1]] > curH) {
            const h = heights[st.pop()];
            const left = st.length > 0 ? st[st.length - 1] : -1;
            const width = i - left - 1;
            const area = h * width;
            cand = { left: left + 1, right: i - 1, height: h, width, area };
            if (area > bestArea) {
                bestArea = area;
                bestRect = cand;
            }
        }
        if (i < n) st.push(i);
        steps.push({
            i,
            st: [...st],
            cand,
            bestArea,
            bestRect: { ...bestRect },
            msg: cand
                ? `i=${i} (h=${curH}): Popped h=${cand.height}, width=${cand.width} -> Area=${cand.area} (Best=${bestArea})`
                : `i=${i} (h=${curH}): Pushed index ${i} to increasing stack.`,
        });
    }
    return steps;
}

export default function DsaMonotonicStackVisualizer() {
    const [activeTab, setActiveTab] = useState('nge'); // 'nge' | 'span' | 'hist'
    const [copied, setCopied] = useState(false);

    // Tab 1: NGE
    const [ngePreset, setNgePreset] = useState(NGE_PRESETS[0]);
    const [ngeStep, setNgeStep] = useState(0);
    const [isPlayingNge, setIsPlayingNge] = useState(false);

    // Tab 2: Stock Span
    const [spanPreset, setSpanPreset] = useState(SPAN_PRESETS[0]);
    const [spanStep, setSpanStep] = useState(0);
    const [isPlayingSpan, setIsPlayingSpan] = useState(false);

    // Tab 3: Histogram
    const [histPreset, setHistPreset] = useState(HIST_PRESETS[0]);
    const [histStep, setHistStep] = useState(0);
    const [isPlayingHist, setIsPlayingHist] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Monotonic Stack ready! Taller item kicks smaller items in O(n) total time.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const ngeTrace = buildNgeTrace(ngePreset.arr);
    const curNge = ngeTrace[Math.min(ngeStep, ngeTrace.length - 1)];

    const spanTrace = buildSpanTrace(spanPreset.arr);
    const curSpan = spanTrace[Math.min(spanStep, spanTrace.length - 1)];

    const histTrace = buildHistTrace(histPreset.arr);
    const curHist = histTrace[Math.min(histStep, histTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingNge || activeTab !== 'nge') return undefined;
        const timer = setTimeout(() => {
            if (ngeStep >= ngeTrace.length - 1) {
                setIsPlayingNge(false);
                return;
            }
            const next = ngeStep + 1;
            setNgeStep(next);
            appendTrace(ngeTrace[next].msg);
        }, 650);
        return () => clearTimeout(timer);
    }, [isPlayingNge, activeTab, ngeStep, ngeTrace]);

    useEffect(() => {
        if (!isPlayingSpan || activeTab !== 'span') return undefined;
        const timer = setTimeout(() => {
            if (spanStep >= spanTrace.length - 1) {
                setIsPlayingSpan(false);
                return;
            }
            const next = spanStep + 1;
            setSpanStep(next);
            appendTrace(spanTrace[next].msg);
        }, 650);
        return () => clearTimeout(timer);
    }, [isPlayingSpan, activeTab, spanStep, spanTrace]);

    useEffect(() => {
        if (!isPlayingHist || activeTab !== 'hist') return undefined;
        const timer = setTimeout(() => {
            if (histStep >= histTrace.length - 1) {
                setIsPlayingHist(false);
                return;
            }
            const next = histStep + 1;
            setHistStep(next);
            appendTrace(histTrace[next].msg);
        }, 650);
        return () => clearTimeout(timer);
    }, [isPlayingHist, activeTab, histStep, histTrace]);

    const codeLines = (() => {
        if (activeTab === 'nge') {
            return [
                'stack<int> st; // Decreasing waiting room',
                'for (int i = 0; i < n; i++) {',
                '    while (!st.empty() && arr[st.top()] < arr[i]) {',
                '        ans[st.top()] = arr[i]; st.pop();',
                '    }',
                '    st.push(i);',
                '}',
            ];
        }
        if (activeTab === 'span') {
            return [
                'stack<int> st; // Past peak days',
                'for (int i = 0; i < n; i++) {',
                '    while (!st.empty() && price[st.top()] <= price[i]) st.pop();',
                '    span[i] = st.empty() ? (i + 1) : (i - st.top());',
                '    st.push(i);',
                '}',
            ];
        }
        return [
            'stack<int> st; // Increasing bar indices',
            'for (int i = 0; i <= n; i++) {',
            '    int curH = (i == n) ? 0 : heights[i];',
            '    while (!st.empty() && heights[st.top()] > curH) {',
            '        int h = heights[st.top()]; st.pop();',
            '        int w = st.empty() ? i : i - st.top() - 1;',
            '        best = max(best, h * w);',
            '    }',
            '    st.push(i);',
            '}',
        ];
    })();

    const activeLine = (() => {
        if (activeTab === 'nge') return curNge.kicked.length > 0 ? 4 : 6;
        if (activeTab === 'span') return 4;
        return curHist.cand ? 7 : 9;
    })();

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const ngeMaxVal = Math.max(...ngePreset.arr, 1);
    const spanMaxVal = Math.max(...spanPreset.arr, 1);
    const histMaxVal = Math.max(...histPreset.arr, 1);

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 5.15
                    </span>
                    {[
                        { id: 'nge', label: '1. Monotonic Stack (Next Greater)', icon: <Layers className="w-3.5 h-3.5" /> },
                        { id: 'span', label: '2. Stock Span (Winning Streak)', icon: <TrendingUp className="w-3.5 h-3.5" /> },
                        { id: 'hist', label: '3. Largest Rectangle (Area Stretch)', icon: <BarChart3 className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingNge(false);
                                setIsPlayingSpan(false);
                                setIsPlayingHist(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ monotonic_stack.cpp</span>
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
                    {activeTab === 'nge' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {NGE_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setNgePreset(p);
                                                setNgeStep(0);
                                                setIsPlayingNge(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                ngePreset.id === p.id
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
                                        onClick={() => {
                                            const next = ngeStep >= ngeTrace.length - 1 ? 0 : ngeStep + 1;
                                            setNgeStep(next);
                                            appendTrace(ngeTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({ngeStep + 1}/{ngeTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingNge((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingNge ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingNge(false);
                                            setNgeStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-end gap-2 h-24 px-2 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                {ngePreset.arr.map((val, idx) => {
                                    const pct = Math.max(20, Math.round((val / ngeMaxVal) * 100));
                                    const isCur = idx === curNge.i;
                                    const isKicked = curNge.kicked.includes(idx);
                                    return (
                                        <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full">
                                            <div
                                                style={{ height: `${pct}%` }}
                                                className={`w-full rounded-t-md flex items-end justify-center pb-1 text-[11px] font-mono font-bold ${
                                                    isKicked
                                                        ? 'bg-rose-500 text-white'
                                                        : isCur
                                                        ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                        : 'bg-slate-200 dark:bg-[#1E2E33]'
                                                }`}
                                            >
                                                {val}
                                            </div>
                                            <span className="text-[10px] font-mono mt-0.5">
                                                NGE:{curNge.ans[idx]}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2 text-xs font-mono">
                                Waiting Room Stack (values):{' '}
                                <strong>[{curNge.st.map((i) => ngePreset.arr[i]).join(', ')}]</strong>
                            </div>
                        </div>
                    )}

                    {activeTab === 'span' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {SPAN_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setSpanPreset(p);
                                                setSpanStep(0);
                                                setIsPlayingSpan(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                spanPreset.id === p.id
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
                                        onClick={() => {
                                            const next = spanStep >= spanTrace.length - 1 ? 0 : spanStep + 1;
                                            setSpanStep(next);
                                            appendTrace(spanTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({spanStep + 1}/{spanTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingSpan((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingSpan ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingSpan(false);
                                            setSpanStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-end gap-1.5 h-24 px-1 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                {spanPreset.arr.map((val, idx) => {
                                    const pct = Math.max(18, Math.round((val / spanMaxVal) * 100));
                                    const inStreak = idx > curSpan.prevHigh && idx <= curSpan.i;
                                    return (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => {
                                                setIsPlayingSpan(false);
                                                setSpanStep(idx);
                                                appendTrace(spanTrace[idx].msg);
                                            }}
                                            className="flex-1 flex flex-col items-center justify-end h-full"
                                        >
                                            <div
                                                style={{ height: `${pct}%` }}
                                                className={`w-full rounded-t-md flex items-end justify-center pb-0.5 text-[10px] font-mono font-bold ${
                                                    inStreak
                                                        ? 'bg-[#047857] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                        : 'bg-slate-200 dark:bg-[#1E2E33]'
                                                }`}
                                            >
                                                {val}
                                            </div>
                                            <span className="text-[10px] font-mono mt-0.5">
                                                D{idx}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono">
                                Day {curSpan.i}: Span ={' '}
                                <strong>
                                    {curSpan.prevHigh === -1
                                        ? `${curSpan.i} + 1 = ${curSpan.span}`
                                        : `${curSpan.i} - ${curSpan.prevHigh} = ${curSpan.span}`}
                                </strong>{' '}
                                | Peak Stack: [{curSpan.st.map((i) => `D${i}`).join(', ')}]
                            </div>
                        </div>
                    )}

                    {activeTab === 'hist' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {HIST_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setHistPreset(p);
                                                setHistStep(0);
                                                setIsPlayingHist(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                histPreset.id === p.id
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
                                        onClick={() => {
                                            const next = histStep >= histTrace.length - 1 ? 0 : histStep + 1;
                                            setHistStep(next);
                                            appendTrace(histTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({histStep + 1}/{histTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingHist((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingHist ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingHist(false);
                                            setHistStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex items-end gap-2 h-24 px-2 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                {histPreset.arr.map((h, idx) => {
                                    const pct = h === 0 ? 6 : Math.max(15, Math.round((h / histMaxVal) * 100));
                                    const rect = curHist.cand || curHist.bestRect;
                                    const inBest = rect.area > 0 && idx >= rect.left && idx <= rect.right;
                                    return (
                                        <div key={idx} className="flex-1 flex flex-col items-center justify-end h-full">
                                            <div
                                                style={{ height: `${pct}%` }}
                                                className={`w-full rounded-t-md flex items-end justify-center pb-0.5 text-[11px] font-mono font-bold ${
                                                    inBest
                                                        ? 'bg-[#047857] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                        : 'bg-slate-200 dark:bg-[#1E2E33]'
                                                }`}
                                            >
                                                {h}
                                            </div>
                                            <span className="text-[10px] font-mono mt-0.5">{idx}</span>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2">
                                    {curHist.cand
                                        ? `Candidate: ${curHist.cand.height} × ${curHist.cand.width} = ${curHist.cand.area}`
                                        : `Stack: [${curHist.st.join(', ')}]`}
                                </div>
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 font-bold">
                                    🏆 Best Area: {curHist.bestArea} ({curHist.bestRect.height}×{curHist.bestRect.width})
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
