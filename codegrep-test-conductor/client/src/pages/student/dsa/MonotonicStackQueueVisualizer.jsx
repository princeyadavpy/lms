import React, { useState } from 'react';
import {
    BarChart2,
    Check,
    Copy,
    Layers,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    stack: [
        '// Next Greater Element using Monotonic Decreasing Stack: O(N)',
        'stack<int> st; // stores indices',
        'for (int i = 0; i < n; i++) {',
        '    while (!st.empty() && arr[i] > arr[st.top()]) {',
        '        nge[st.top()] = arr[i];',
        '        st.pop(); // Each element pushed & popped at most once!',
        '    }',
        '    st.push(i);',
        '}',
    ],
    deque: [
        '// Sliding Window Maximum (k = 3) using Monotonic Deque: O(N)',
        'deque<int> dq; // stores indices in decreasing value order',
        'for (int i = 0; i < n; i++) {',
        '    if (!dq.empty() && dq.front() <= i - k) dq.pop_front();',
        '    while (!dq.empty() && nums[i] >= nums[dq.back()]) dq.pop_back();',
        '    dq.push_back(i);',
        '    if (i >= k - 1) ans.push_back(nums[dq.front()]);',
        '}',
    ],
};

const STACK_ARR = [2, 1, 5, 6, 2, 3];
const STACK_STEPS = [
    { i: 0, st: [2], nge: [-1, -1, -1, -1, -1, -1], msg: 'i=0(2): pushed 2 -> stack=[2].' },
    { i: 1, st: [2, 1], nge: [-1, -1, -1, -1, -1, -1], msg: 'i=1(1): 1 < 2 -> pushed 1 -> stack=[2, 1].' },
    { i: 2, st: [5], nge: [5, 5, -1, -1, -1, -1], msg: 'i=2(5): 5 popped 1 & 2 -> NGE[1]=5, NGE[0]=5! stack=[5].' },
    { i: 3, st: [6], nge: [5, 5, 6, -1, -1, -1], msg: 'i=3(6): 6 popped 5 -> NGE[2]=6! stack=[6].' },
    { i: 4, st: [6, 2], nge: [5, 5, 6, -1, -1, -1], msg: 'i=4(2): pushed 2 -> stack=[6, 2].' },
    { i: 5, st: [6, 3], nge: [5, 5, 6, -1, 3, -1], msg: 'i=5(3): 3 popped 2 -> NGE[4]=3! Done in O(N)!' },
];

const DEQUE_ARR = [1, 3, -1, -3, 5, 3, 6, 7];
const DEQUE_STEPS = [
    { i: 2, dq: [3, -1], maxOut: [3], msg: 'Window [1,3,-1]: deque=[3,-1], front=3.' },
    { i: 3, dq: [3, -1, -3], maxOut: [3, 3], msg: 'Window [3,-1,-3]: deque=[3,-1,-3], front=3.' },
    { i: 4, dq: [5], maxOut: [3, 3, 5], msg: 'Window [-1,-3,5]: 5 popped all smaller -> deque=[5], front=5!' },
    { i: 5, dq: [5, 3], maxOut: [3, 3, 5, 5], msg: 'Window [-3,5,3]: deque=[5,3], front=5.' },
    { i: 6, dq: [6], maxOut: [3, 3, 5, 5, 6], msg: 'Window [5,3,6]: 6 popped 3 & 5 -> deque=[6], front=6!' },
    { i: 7, dq: [7], maxOut: [3, 3, 5, 5, 6, 7], msg: 'Window [3,6,7]: 7 popped 6 -> deque=[7], front=7!' },
];

const QUICK_REF_ROWS = [
    { ds: 'Monotonic Stack', detail: 'Next Greater / Smaller Element in O(N) total (1 push + <=1 pop per item)' },
    { ds: 'Monotonic Deque', detail: 'Sliding Window Max/Min in O(N) — front() is ALWAYS the window extremum' },
];

export default function MonotonicStackQueueVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('stack');
    const [copied, setCopied] = useState(false);
    const [stepIdx, setStepIdx] = useState(0);

    const [traceLogs, setTraceLogs] = useState([
        'Monotonic Decreasing Stack loaded: [2, 1, 5, 6, 2, 3]. Click "Step"!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
        if (onLog) onLog(msg);
    };

    const codeLines = TAB_CODES[activeTab];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const steps = activeTab === 'stack' ? STACK_STEPS : DEQUE_STEPS;
    const cur = steps[stepIdx] || steps[0];

    const handleStep = () => {
        const next = stepIdx + 1 >= steps.length ? 0 : stepIdx + 1;
        setStepIdx(next);
        appendTrace(steps[next].msg);
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill Bar (2 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 10.8
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('stack');
                            setStepIdx(0);
                            appendTrace('Switched to Monotonic Stack (Next Greater Element).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'stack'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <BarChart2 className="w-3.5 h-3.5" />
                        1. Monotonic Stack (Next Greater Element in O(N))
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('deque');
                            setStepIdx(0);
                            appendTrace('Switched to Monotonic Deque (Sliding Window Maximum).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'deque'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Layers className="w-3.5 h-3.5" />
                        2. Monotonic Deque (Sliding Window Maximum)
                    </button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ {activeTab === 'stack' ? 'monotonic_stack.cpp' : 'monotonic_deque.cpp'}
                            </span>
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

                    <pre className="p-3 text-[11.5px] leading-5 font-mono overflow-x-auto text-slate-200 flex-1">
                        {codeLines.map((line, i) => (
                            <div key={i} className="flex gap-3">
                                <span className="w-4 text-right select-none text-slate-600">{i + 1}</span>
                                <span className={line.includes('while') ? 'text-[#2DD4BF]' : ''}>{line || ' '}</span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <div className="text-xs font-mono">
                                {activeTab === 'stack' ? (
                                    <>
                                        Stack: <b className="text-[#134E4A] dark:text-[#2DD4BF]">[{cur.st.join(', ')}]</b>
                                    </>
                                ) : (
                                    <>
                                        Deque (front=max): <b className="text-[#134E4A] dark:text-[#2DD4BF]">[{cur.dq.join(', ')}]</b>
                                    </>
                                )}
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={handleStep}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <Play className="w-3.5 h-3.5" /> Step
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setStepIdx(0)}
                                    className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                </button>
                            </div>
                        </div>

                        {activeTab === 'stack' ? (
                            <div className="grid grid-cols-6 gap-1.5">
                                {STACK_ARR.map((val, idx) => (
                                    <div
                                        key={idx}
                                        className={`rounded-lg border p-2 text-center font-mono ${
                                            idx === cur.i
                                                ? 'border-[#047857] bg-[#ECFDF5] dark:bg-[#134E4A] dark:border-[#2DD4BF]'
                                                : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0D181B]'
                                        }`}
                                    >
                                        <div className="text-sm font-bold">{val}</div>
                                        <div className="text-[10px] text-[#475569] dark:text-[#94A3B8]">
                                            NGE: <b>{cur.nge[idx]}</b>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <>
                                <div className="grid grid-cols-8 gap-1 mb-2">
                                    {DEQUE_ARR.map((val, idx) => {
                                        const inWin = idx >= cur.i - 2 && idx <= cur.i;
                                        return (
                                            <div
                                                key={idx}
                                                className={`rounded-lg border p-1.5 text-center font-mono ${
                                                    inWin
                                                        ? 'border-[#047857] bg-[#ECFDF5] dark:bg-[#134E4A] dark:border-[#2DD4BF]'
                                                        : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0D181B]'
                                                }`}
                                            >
                                                <div className="text-xs font-bold">{val}</div>
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
                                    Window Max Output: <b className="text-[#134E4A] dark:text-[#2DD4BF]">[{cur.maxOut.join(', ')}]</b>
                                </div>
                            </>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Structure</th>
                                    <th className="px-3 py-1.5 font-semibold">Amortized O(N)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.ds}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.ds}</td>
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
