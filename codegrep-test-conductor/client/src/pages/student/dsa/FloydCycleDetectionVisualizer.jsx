import React, { useState } from 'react';
import {
    ArrowRight,
    Check,
    Copy,
    Orbit,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'Node* detectCycle(Node* head) {',
    '    Node *slow = head, *fast = head;',
    '    while (fast && fast->next) {',
    '        slow = slow->next;             // +1 step (Tortoise)',
    '        fast = fast->next->next;       // +2 steps (Hare)',
    '        if (slow == fast) {',
    '            slow = head;               // Reset slow to find start',
    '            while (slow != fast) { slow = slow->next; fast = fast->next; }',
    '            return slow;               // Exact cycle entry!',
    '        }',
    '    }',
    '    return nullptr;                    // No cycle',
    '}',
];

const NODES = [1, 2, 3, 4, 5]; // index 1 (val 2) is cycle entry when hasCycle=true

const QUICK_REF_ROWS = [
    {
        phase: 'Phase 1: Collision',
        rule: 'slow += 1, fast += 2 until slow == fast or fast == NULL',
        complexity: 'O(N) time, O(1) space',
    },
    {
        phase: 'Phase 2: Find Entry',
        rule: 'Reset slow = head; move slow += 1 and fast += 1',
        complexity: 'Meet at exact cycle start!',
    },
];

export default function FloydCycleDetectionVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [hasCycle, setHasCycle] = useState(true);
    const [slowIdx, setSlowIdx] = useState(0);
    const [fastIdx, setFastIdx] = useState(0);
    const [collided, setCollided] = useState(false);
    const [findingStart, setFindingStart] = useState(false);
    const [entryFound, setEntryFound] = useState(false);
    const [noCycleDone, setNoCycleDone] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Cycle Track: [1] -> [2] -> [3] -> [4] -> [5] -> back to [2].',
        'slow = [1], fast = [1]. Click Step Race ▶ to move +1 vs +2!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
        if (onLog) onLog(msg);
    };

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(CODE_LINES.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const nextNode = (idx) => {
        if (idx === null) return null;
        if (idx < NODES.length - 1) return idx + 1;
        return hasCycle ? 1 : null; // tail (4) -> node 2 (idx 1)
    };

    const resetRace = (cycleMode = hasCycle) => {
        setSlowIdx(0);
        setFastIdx(0);
        setCollided(false);
        setFindingStart(false);
        setEntryFound(false);
        setNoCycleDone(false);
        appendTrace(
            cycleMode
                ? 'Reset Race (Cycle ON: [5] -> [2]). slow = [1], fast = [1].'
                : 'Reset Race (Cycle OFF: [5] -> NULL). slow = [1], fast = [1].'
        );
    };

    const handleStep = () => {
        if (entryFound || noCycleDone) {
            resetRace();
            return;
        }
        if (findingStart) {
            if (slowIdx === fastIdx) {
                setEntryFound(true);
                appendTrace(`Cycle Entry Found at Node [${NODES[slowIdx]}] (index ${slowIdx})!`);
                return;
            }
            const ns = nextNode(slowIdx);
            const nf = nextNode(fastIdx);
            setSlowIdx(ns);
            setFastIdx(nf);
            if (ns === nf) {
                setEntryFound(true);
                appendTrace(`slow & fast met at Node [${NODES[ns]}] — Exact Cycle Start!`);
            } else {
                appendTrace(`Phase 2 (+1 each): slow -> [${NODES[ns]}], fast -> [${NODES[nf]}].`);
            }
            return;
        }

        const f1 = nextNode(fastIdx);
        const f2 = nextNode(f1);
        if (f1 === null || f2 === null) {
            setFastIdx(null);
            setNoCycleDone(true);
            appendTrace('fast reached NULL -> No Cycle Detected!');
            return;
        }
        const s1 = nextNode(slowIdx);
        setSlowIdx(s1);
        setFastIdx(f2);
        if (s1 === f2) {
            setCollided(true);
            appendTrace(`COLLISION! slow == fast at Node [${NODES[s1]}] -> Cycle Detected!`);
        } else {
            appendTrace(`Race: slow -> [${NODES[s1]}] (+1), fast -> [${NODES[f2]}] (+2).`);
        }
    };

    const activeCppLine = entryFound ? 12 : collided ? 9 : noCycleDone ? 15 : 8;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 3.8
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Orbit className="w-3.5 h-3.5" />
                        Detecting Loops (Floyd&apos;s Cycle Detection)
                    </span>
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
                                &gt;_ floyd_cycle.cpp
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
                        {CODE_LINES.map((line, index) => {
                            const lineNum = index + 1;
                            const isActive = activeCppLine === lineNum;
                            return (
                                <div
                                    key={lineNum}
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
                        <span>{hasCycle ? 'Cycle: [5] -> [2]' : 'No Cycle (-> NULL)'}</span>
                        <span className="text-[#2DD4BF]">
                            {entryFound
                                ? 'Entry = [2]'
                                : collided
                                  ? 'Collision!'
                                  : noCycleDone
                                    ? 'No Cycle'
                                    : 'Racing'}
                        </span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setHasCycle(true);
                                        resetRace(true);
                                    }}
                                    className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                        hasCycle
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    Cycle ON ([5] → [2])
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setHasCycle(false);
                                        resetRace(false);
                                    }}
                                    className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                        !hasCycle
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    No Cycle (→ NULL)
                                </button>
                            </div>

                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={handleStep}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <SkipForward className="w-3.5 h-3.5" />
                                    {entryFound || noCycleDone ? 'Restart' : 'Step Race ▶'}
                                </button>
                                {collided && !findingStart && (
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSlowIdx(0);
                                            setFindingStart(true);
                                            appendTrace('Reset slow = HEAD [1]. Now stepping both +1 to find cycle entry!');
                                        }}
                                        className="text-xs font-medium px-2.5 py-1.5 rounded-lg border border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300"
                                    >
                                        Find Cycle Start
                                    </button>
                                )}
                                <button
                                    type="button"
                                    onClick={() => resetRace()}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>
                        </div>

                        {/* Track Nodes */}
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-3">
                            <div className="flex flex-wrap items-center justify-center gap-2">
                                {NODES.map((val, idx) => {
                                    const isSlow = slowIdx === idx;
                                    const isFast = fastIdx === idx;
                                    const isSame = isSlow && isFast;
                                    return (
                                        <React.Fragment key={val}>
                                            <div
                                                className={`rounded-xl border px-3 py-2 font-mono text-xs text-center min-w-[68px] transition-all ${
                                                    isSame && (collided || entryFound)
                                                        ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF] scale-[1.05]'
                                                        : isSlow || isFast
                                                          ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                          : 'border-[#E2E8F0] bg-white text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#111E22] dark:text-[#F8FAFC]'
                                                }`}
                                            >
                                                <div className="font-bold text-sm">[{val}]</div>
                                                <div className="text-[10px] font-bold h-4">
                                                    {isSame ? 'slow,fast' : isSlow ? 'slow' : isFast ? 'fast' : ''}
                                                </div>
                                            </div>
                                            {idx < NODES.length - 1 && (
                                                <ArrowRight className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                                            )}
                                        </React.Fragment>
                                    );
                                })}
                            </div>
                            <div className="mt-2 text-center font-mono text-[11px] text-[#047857] dark:text-[#2DD4BF]">
                                {hasCycle ? '↩ Node [5]->next loops back to Node [2]' : '→ Node [5]->next = NULL'}
                            </div>
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Phase</span>
                            <span className="col-span-6">Pointer Movement</span>
                            <span className="col-span-3">Result</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.phase} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.phase}
                                    </span>
                                    <span className="col-span-6 text-[#475569] dark:text-[#94A3B8]">{row.rule}</span>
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
                            &gt;_ DSA Module 3.8 Floyd&apos;s Tortoise &amp; Hare Trace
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
