import React, { useState } from 'react';
import {
    ArrowRight,
    Check,
    Copy,
    Gauge,
    LocateFixed,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    middle: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'Node* findMiddle(Node* head) {',
        '    Node *slow = head, *fast = head;',
        '    while (fast && fast->next) {',
        '        slow = slow->next;       // +1 step',
        '        fast = fast->next->next; // +2 steps',
        '    }',
        '    return slow; // Dead-center in 1 pass O(N)!',
        '}',
    ],
    nth: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'Node* nthFromEnd(Node* head, int k) {',
        '    Node *slow = head, *fast = head;',
        '    for (int i = 0; i < k; i++) fast = fast->next; // k-gap!',
        '    while (fast != nullptr) {',
        '        slow = slow->next; // Move together (+1)',
        '        fast = fast->next;',
        '    }',
        '    return slow; // k-th node from end!',
        '}',
    ],
};

const ODD_NODES = [10, 20, 30, 40, 50];
const EVEN_NODES = [10, 20, 30, 40, 50, 60];

const QUICK_REF_ROWS = [
    {
        pattern: 'Middle Node (slow +1, fast +2)',
        why: 'When fast reaches end, slow has traveled N/2',
        complexity: 'O(N) — 1 single pass',
    },
    {
        pattern: 'Nth From End (k-gap)',
        why: 'Maintain exact gap of k nodes until fast == NULL',
        complexity: 'O(N) — 1 single pass',
    },
];

export default function LinkedListFastSlowVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('middle');
    const [copied, setCopied] = useState(false);

    // Tab 1: Middle Node
    const [isEven, setIsEven] = useState(false);
    const [midSlow, setMidSlow] = useState(0);
    const [midFast, setMidFast] = useState(0);
    const [midDone, setMidDone] = useState(false);

    // Tab 2: Nth From End
    const [kVal, setKVal] = useState(2);
    const [nthSlow, setNthSlow] = useState(0);
    const [nthFast, setNthFast] = useState(0);
    const [gapBuilt, setGapBuilt] = useState(0);
    const [nthDone, setNthDone] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Fast & Slow Pointers: Odd list [10, 20, 30, 40, 50].',
        'Click Step (+1 / +2) ▶ to find the Middle Node in 1 pass!',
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

    const midNodes = isEven ? EVEN_NODES : ODD_NODES;

    const resetMiddle = (evenFlag = isEven) => {
        setMidSlow(0);
        setMidFast(0);
        setMidDone(false);
        appendTrace(`Reset Middle Finder (${evenFlag ? '6 nodes' : '5 nodes'}). slow = 0, fast = 0.`);
    };

    const stepMiddle = () => {
        if (midDone) {
            resetMiddle();
            return;
        }
        if (midFast === null || midFast >= midNodes.length - 1) {
            setMidDone(true);
            appendTrace(`DONE! fast hit end -> slow stands on Middle Node [${midNodes[midSlow]}] (idx ${midSlow}).`);
            return;
        }
        const nextSlow = midSlow + 1;
        const nextFast = midFast + 2 >= midNodes.length ? null : midFast + 2;
        setMidSlow(nextSlow);
        setMidFast(nextFast);
        if (nextFast === null || nextFast >= midNodes.length - 1) {
            setMidDone(true);
            appendTrace(
                `Middle Found! slow -> [${midNodes[nextSlow]}] (idx ${nextSlow}), fast -> ${nextFast === null ? 'NULL' : `[${midNodes[nextFast]}]`}.`
            );
        } else {
            appendTrace(`Step: slow -> idx ${nextSlow} (${midNodes[nextSlow]}), fast -> idx ${nextFast} (${midNodes[nextFast]}).`);
        }
    };

    const resetNth = (nextK = kVal) => {
        setNthSlow(0);
        setNthFast(0);
        setGapBuilt(0);
        setNthDone(false);
        appendTrace(`Reset Nth-From-End (k = ${nextK}). Building k-step gap first...`);
    };

    const stepNth = () => {
        if (nthDone) {
            resetNth();
            return;
        }
        if (gapBuilt < kVal) {
            const nextF = nthFast + 1;
            const nextGap = gapBuilt + 1;
            setNthFast(nextF);
            setGapBuilt(nextGap);
            appendTrace(`Gap step ${nextGap}/${kVal}: fast -> idx ${nextF} (${EVEN_NODES[nextF]}).`);
            return;
        }
        if (nthFast >= EVEN_NODES.length) {
            setNthDone(true);
            appendTrace(`DONE! fast == NULL -> slow is at [${EVEN_NODES[nthSlow]}] (${kVal} from end)!`);
            return;
        }
        const nextS = nthSlow + 1;
        const nextF = nthFast + 1;
        setNthSlow(nextS);
        setNthFast(nextF);
        if (nextF >= EVEN_NODES.length) {
            setNthDone(true);
            appendTrace(`fast reached NULL! slow stands at [${EVEN_NODES[nextS]}] (${kVal}-th from end)!`);
        } else {
            appendTrace(`Slide together: slow -> [${EVEN_NODES[nextS]}], fast -> [${EVEN_NODES[nextF]}].`);
        }
    };

    const activeCppLine =
        activeTab === 'middle' ? (midDone ? 10 : 7) : nthDone ? 11 : gapBuilt < kVal ? 6 : 8;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 3.10
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => {
                                setActiveTab('middle');
                                appendTrace('Switched to Tab 1: Find Middle Node in 1 Pass.');
                            }}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'middle'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Gauge className="w-3.5 h-3.5" />
                            1. Find Middle Node in 1 Pass
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setActiveTab('nth');
                                appendTrace('Switched to Tab 2: Nth Node From End (K-Gap Pointers).');
                            }}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'nth'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <LocateFixed className="w-3.5 h-3.5" />
                            2. Nth Node From End (K-Gap Pointers)
                        </button>
                    </div>
                </div>
            </div>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ fast_slow_ll.cpp
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B1416] text-[#2DD4BF] border border-[#1E2E33]">
                                C++17
                            </span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-[#18282D] hover:bg-[#1E3238] text-slate-200 border border-[#1E2E33] transition-colors"
                            >
                                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    <div className="py-2.5 text-[11.5px] leading-relaxed font-mono overflow-x-auto flex-1">
                        {codeLines.map((line, index) => {
                            const lineNum = index + 1;
                            const isActive = activeCppLine === lineNum;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isActive
                                            ? {
                                                  backgroundColor: 'rgba(45, 212, 191, 0.14)',
                                                  borderLeft: '3px solid #2DD4BF',
                                              }
                                            : { borderLeft: '3px solid transparent' }
                                    }
                                    className="flex items-start px-3 py-0.5"
                                >
                                    <span className="w-6 shrink-0 select-none text-right pr-3 text-slate-500">
                                        {lineNum}
                                    </span>
                                    <span className="whitespace-pre text-slate-200">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="px-3 py-2 bg-[#111E22] border-t border-[#1E2E33] flex items-center justify-between text-[11px] font-mono text-slate-400">
                        <span>{activeTab === 'middle' ? '1-Pass Middle' : `k = ${kVal} Gap`}</span>
                        <span className="text-[#2DD4BF]">O(N) Time | O(1) Space</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'middle' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsEven(false);
                                            resetMiddle(false);
                                        }}
                                        className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                            !isEven
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        Odd (5 Nodes)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsEven(true);
                                            resetMiddle(true);
                                        }}
                                        className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                            isEven
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        Even (6 Nodes)
                                    </button>
                                </div>

                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={stepMiddle}
                                        className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <SkipForward className="w-3.5 h-3.5" />
                                        {midDone ? 'Restart' : 'Step (+1 / +2) ▶'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => resetMiddle()}
                                        className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 py-2">
                                {midNodes.map((val, idx) => {
                                    const isSlow = midSlow === idx;
                                    const isFast = midFast === idx;
                                    return (
                                        <React.Fragment key={`mid-${val}`}>
                                            <div
                                                className={`rounded-xl border px-3 py-2 font-mono text-xs text-center min-w-[66px] ${
                                                    midDone && isSlow
                                                        ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                        : isSlow || isFast
                                                          ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                          : 'border-[#E2E8F0] bg-slate-50 text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#F8FAFC]'
                                                }`}
                                            >
                                                <div className="font-bold text-sm">{val}</div>
                                                <div className="text-[10px] font-bold h-4">
                                                    {isSlow && isFast
                                                        ? 'slow,fast'
                                                        : isSlow
                                                          ? midDone
                                                              ? 'MIDDLE'
                                                              : 'slow'
                                                          : isFast
                                                            ? 'fast'
                                                            : ''}
                                                </div>
                                            </div>
                                            <ArrowRight className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                                        </React.Fragment>
                                    );
                                })}
                                <span className="font-mono text-xs px-2 py-1 rounded bg-slate-100 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    NULL {midFast === null ? '(fast)' : ''}
                                </span>
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5">
                                    {[1, 2, 3].map((k) => (
                                        <button
                                            key={k}
                                            type="button"
                                            onClick={() => {
                                                setKVal(k);
                                                resetNth(k);
                                            }}
                                            className={`font-mono text-xs px-2.5 py-1 rounded-lg border ${
                                                kVal === k
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            k = {k}
                                        </button>
                                    ))}
                                </div>

                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={stepNth}
                                        className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <SkipForward className="w-3.5 h-3.5" />
                                        {nthDone
                                            ? 'Restart'
                                            : gapBuilt < kVal
                                              ? `Advance fast (${gapBuilt}/${kVal})`
                                              : 'Slide Both (+1) ▶'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => resetNth()}
                                        className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 py-2">
                                {EVEN_NODES.map((val, idx) => {
                                    const isSlow = nthSlow === idx;
                                    const isFast = nthFast === idx;
                                    return (
                                        <React.Fragment key={`nth-${val}`}>
                                            <div
                                                className={`rounded-xl border px-3 py-2 font-mono text-xs text-center min-w-[66px] ${
                                                    nthDone && isSlow
                                                        ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                        : isSlow || isFast
                                                          ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                          : 'border-[#E2E8F0] bg-slate-50 text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#F8FAFC]'
                                                }`}
                                            >
                                                <div className="font-bold text-sm">{val}</div>
                                                <div className="text-[10px] font-bold h-4">
                                                    {isSlow && isFast
                                                        ? 'slow,fast'
                                                        : isSlow
                                                          ? nthDone
                                                              ? `${kVal}-th END`
                                                              : 'slow'
                                                          : isFast
                                                            ? 'fast'
                                                            : ''}
                                                </div>
                                            </div>
                                            <ArrowRight className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                                        </React.Fragment>
                                    );
                                })}
                                <span className="font-mono text-xs px-2 py-1 rounded bg-slate-100 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    NULL {nthFast >= EVEN_NODES.length ? '(fast)' : ''}
                                </span>
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Pattern</span>
                            <span className="col-span-5">Why It Works</span>
                            <span className="col-span-3">Complexity</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.pattern} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.pattern}
                                    </span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">{row.why}</span>
                                    <span className="col-span-3 font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        {row.complexity}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="px-3 pb-3">
                <div className="rounded-xl border border-slate-200 dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-200 dark:border-[#1E2E33]">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                            <Terminal className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                            &gt;_ DSA Module 3.10 Fast &amp; Slow Pointer Trace
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#111E22] border border-slate-200 dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                            Real-Time Output
                        </span>
                    </div>
                    <div className="p-2.5 space-y-1 font-mono text-[11px] text-[#475569] dark:text-slate-300 max-h-28 overflow-y-auto">
                        {traceLogs.map((entry, idx) => (
                            <div key={`${idx}-${entry.slice(0, 16)}`} className="flex items-start gap-2">
                                <span className="text-[#047857] dark:text-[#2DD4BF] select-none">$</span>
                                <span>{entry}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
