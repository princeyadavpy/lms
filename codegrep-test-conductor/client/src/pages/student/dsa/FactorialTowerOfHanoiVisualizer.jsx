import React, { useMemo, useState } from 'react';
import {
    Calculator,
    Check,
    Copy,
    Disc3,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    factorial: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int fact(int n) {',
        '    if (n <= 1) return 1;     // Base case',
        '    return n * fact(n - 1);   // O(N) time & space',
        '}',
    ],
    hanoi: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'void hanoi(int n, char src, char aux, char dst) {',
        '    if (n == 0) return;',
        '    hanoi(n - 1, src, dst, aux); // Move n-1 to Aux',
        '    cout << src << " -> " << dst << endl;',
        '    hanoi(n - 1, aux, src, dst); // Move n-1 to Dest',
        '} // Total moves = 2^n - 1',
    ],
};

function buildHanoiMoves(n, src = 0, aux = 1, dst = 2, out = []) {
    if (n === 0) return out;
    buildHanoiMoves(n - 1, src, dst, aux, out);
    out.push([src, dst]);
    buildHanoiMoves(n - 1, aux, src, dst, out);
    return out;
}

const PEG_NAMES = ['A (Source)', 'B (Aux)', 'C (Dest)'];

const QUICK_REF_ROWS = [
    {
        problem: 'Factorial (n!)',
        recurrence: 'T(n) = T(n - 1) + O(1)',
        complexity: 'O(N) time, O(N) stack',
    },
    {
        problem: 'Tower of Hanoi',
        recurrence: 'T(n) = 2T(n - 1) + 1',
        complexity: 'O(2ⁿ) moves (2ⁿ - 1)',
    },
];

export default function FactorialTowerOfHanoiVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('factorial');
    const [copied, setCopied] = useState(false);

    // Tab 1: Factorial
    const [factN, setFactN] = useState(5);

    // Tab 2: Tower of Hanoi
    const [diskCount, setDiskCount] = useState(3);
    const [pegs, setPegs] = useState([[3, 2, 1], [], []]);
    const [selectedPeg, setSelectedPeg] = useState(null);
    const [moveCount, setMoveCount] = useState(0);
    const [autoIdx, setAutoIdx] = useState(0);
    const [ruleError, setRuleError] = useState('');

    const [traceLogs, setTraceLogs] = useState([
        'Factorial n! loaded (n = 5 -> 120).',
        'Switch to Tower of Hanoi to play or step 2^n - 1 recursive moves!',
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

    const factFrames = useMemo(() => {
        const res = [];
        let acc = 1;
        for (let i = 1; i <= factN; i++) {
            acc *= i;
            res.push({ n: i, val: acc });
        }
        return res;
    }, [factN]);

    const optimalMoves = useMemo(() => buildHanoiMoves(diskCount), [diskCount]);

    const resetHanoi = (count = diskCount) => {
        const initial = Array.from({ length: count }, (_, idx) => count - idx);
        setPegs([initial, [], []]);
        setSelectedPeg(null);
        setMoveCount(0);
        setAutoIdx(0);
        setRuleError('');
        appendTrace(`Reset Tower of Hanoi with ${count} disks (Optimal = ${Math.pow(2, count) - 1} moves).`);
    };

    const applyMove = (fromPeg, toPeg) => {
        if (fromPeg === toPeg) {
            setSelectedPeg(null);
            return;
        }
        const srcArr = pegs[fromPeg];
        const dstArr = pegs[toPeg];
        if (!srcArr.length) {
            setSelectedPeg(null);
            return;
        }
        const disk = srcArr[srcArr.length - 1];
        const topDst = dstArr[dstArr.length - 1];
        if (topDst !== undefined && disk > topDst) {
            setRuleError(`Invalid! Cannot place Disk ${disk} on smaller Disk ${topDst}!`);
            appendTrace(`RULE VIOLATION: Cannot place larger Disk ${disk} onto smaller Disk ${topDst}!`);
            setSelectedPeg(null);
            return;
        }
        setRuleError('');
        const nextPegs = pegs.map((p, idx) =>
            idx === fromPeg ? p.slice(0, -1) : idx === toPeg ? [...p, disk] : p
        );
        setPegs(nextPegs);
        setMoveCount((m) => m + 1);
        setSelectedPeg(null);
        appendTrace(`Moved Disk ${disk}: ${PEG_NAMES[fromPeg]} -> ${PEG_NAMES[toPeg]}.`);
    };

    const handlePegClick = (pegIdx) => {
        if (selectedPeg === null) {
            if (pegs[pegIdx].length > 0) setSelectedPeg(pegIdx);
        } else {
            applyMove(selectedPeg, pegIdx);
        }
    };

    const handleStepHanoi = () => {
        if (autoIdx >= optimalMoves.length) {
            resetHanoi();
            return;
        }
        const [from, to] = optimalMoves[autoIdx];
        applyMove(from, to);
        setAutoIdx((i) => i + 1);
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 5.7
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => {
                                setActiveTab('factorial');
                                appendTrace('Switched to Tab 1: Factorial n! Call Stack.');
                            }}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'factorial'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Calculator className="w-3.5 h-3.5" />
                            1. Factorial n! Call Stack
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setActiveTab('hanoi');
                                appendTrace('Switched to Tab 2: Tower of Hanoi (3 Pegs & 2^n - 1 Moves).');
                            }}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'hanoi'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Disc3 className="w-3.5 h-3.5" />
                            2. Tower of Hanoi (3 Pegs &amp; 2ⁿ - 1 Moves)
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
                                &gt;_ factorial_hanoi.cpp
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
                            const isActive = activeTab === 'factorial' ? lineNum === 6 : lineNum === 7;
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
                        <span>
                            {activeTab === 'factorial'
                                ? `${factN}! = ${factFrames[factFrames.length - 1].val}`
                                : `Moves: ${moveCount} / ${Math.pow(2, diskCount) - 1}`}
                        </span>
                        <span className="text-[#2DD4BF]">
                            {activeTab === 'factorial' ? 'O(N)' : 'O(2^N)'}
                        </span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'factorial' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="text-xs font-semibold">Select n (1–6):</span>
                                {[1, 2, 3, 4, 5, 6].map((n) => (
                                    <button
                                        key={n}
                                        type="button"
                                        onClick={() => {
                                            setFactN(n);
                                            const ans = Array.from({ length: n }, (_, i) => i + 1).reduce((a, b) => a * b, 1);
                                            appendTrace(`fact(${n}) = ${ans}.`);
                                        }}
                                        className={`font-mono text-xs px-2.5 py-1 rounded-lg border ${
                                            factN === n
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {n}!
                                    </button>
                                ))}
                            </div>

                            <div className="space-y-1.5">
                                {[...factFrames].reverse().map((f) => (
                                    <div
                                        key={f.n}
                                        className={`rounded-lg border px-3 py-1.5 font-mono text-xs flex justify-between ${
                                            f.n === factN
                                                ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF] font-bold'
                                                : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                        }`}
                                    >
                                        <span>fact({f.n})</span>
                                        <span>
                                            {f.n === 1 ? 'Base Case -> 1' : `${f.n} × fact(${f.n - 1}) = ${f.val}`}
                                        </span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5">
                                    {[2, 3, 4].map((cnt) => (
                                        <button
                                            key={cnt}
                                            type="button"
                                            onClick={() => {
                                                setDiskCount(cnt);
                                                resetHanoi(cnt);
                                            }}
                                            className={`font-mono text-xs px-2.5 py-1 rounded-lg border ${
                                                diskCount === cnt
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {cnt} Disks
                                        </button>
                                    ))}
                                </div>

                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleStepHanoi}
                                        className="inline-flex items-center gap-1 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <SkipForward className="w-3.5 h-3.5" />
                                        {autoIdx >= optimalMoves.length ? 'Restart' : 'Step Next Move ▶'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => resetHanoi()}
                                        className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* 3 Pegs */}
                            <div className="grid grid-cols-3 gap-2">
                                {pegs.map((disks, pIdx) => (
                                    <button
                                        key={PEG_NAMES[pIdx]}
                                        type="button"
                                        onClick={() => handlePegClick(pIdx)}
                                        className={`rounded-xl border p-2.5 min-h-[120px] flex flex-col justify-end items-center gap-1 transition-all ${
                                            selectedPeg === pIdx
                                                ? 'border-amber-400 bg-amber-50/60 dark:border-amber-400/50 dark:bg-amber-400/10'
                                                : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                        }`}
                                    >
                                        {[...disks].reverse().map((d) => (
                                            <div
                                                key={`disk-${d}`}
                                                style={{ width: `${34 + d * 15}%` }}
                                                className="rounded-md bg-[#134E4A] dark:bg-[#2DD4BF] text-white dark:text-[#091315] font-mono text-[11px] font-bold py-0.5 text-center"
                                            >
                                                D{d}
                                            </div>
                                        ))}
                                        <div className="w-full h-1 bg-slate-300 dark:bg-[#1E2E33] rounded mt-1" />
                                        <div className="font-mono text-[10px] text-[#475569] dark:text-[#94A3B8]">
                                            {PEG_NAMES[pIdx]}
                                        </div>
                                    </button>
                                ))}
                            </div>

                            {ruleError && (
                                <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2 text-xs text-rose-700 dark:text-rose-300 font-semibold">
                                    {ruleError}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Problem</span>
                            <span className="col-span-4">Recurrence</span>
                            <span className="col-span-4">Complexity</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.problem} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.problem}
                                    </span>
                                    <span className="col-span-4 font-mono text-[#475569] dark:text-[#94A3B8]">
                                        {row.recurrence}
                                    </span>
                                    <span className="col-span-4 font-mono text-[#047857] dark:text-[#2DD4BF]">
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
                            &gt;_ DSA Module 5.7 Factorial &amp; Tower of Hanoi Trace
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
