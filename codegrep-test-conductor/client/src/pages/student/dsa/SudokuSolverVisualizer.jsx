import React, { useMemo, useState } from 'react';
import {
    Check,
    Copy,
    Grid,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'bool solveSudoku(int g[4][4]) {',
    '    for (int r = 0; r < 4; r++) for (int c = 0; c < 4; c++) {',
    '        if (g[r][c] != 0) continue;',
    '        for (int d = 1; d <= 4; d++) {',
    '            if (isSafe(g, r, c, d)) {   // Row, Col & 2x2 Box!',
    '                g[r][c] = d;            // Choose',
    '                if (solveSudoku(g)) return true;',
    '                g[r][c] = 0;            // Backtrack!',
    '            }',
    '        }',
    '        return false; // Trigger backtrack',
    '    }',
    '    return true;',
    '}',
];

const INITIAL_BOARD = [
    [1, 0, 0, 4],
    [0, 4, 1, 0],
    [0, 1, 4, 0],
    [4, 0, 0, 1],
];

function isSafe4x4(g, r, c, d) {
    for (let i = 0; i < 4; i++) {
        if (g[r][i] === d || g[i][c] === d) return false;
    }
    const br = Math.floor(r / 2) * 2;
    const bc = Math.floor(c / 2) * 2;
    for (let i = 0; i < 2; i++) {
        for (let j = 0; j < 2; j++) {
            if (g[br + i][bc + j] === d) return false;
        }
    }
    return true;
}

function buildSudokuTrace() {
    const g = INITIAL_BOARD.map((r) => [...r]);
    const events = [];
    function solve() {
        for (let r = 0; r < 4; r++) {
            for (let c = 0; c < 4; c++) {
                if (g[r][c] === 0) {
                    for (let d = 1; d <= 4; d++) {
                        const safe = isSafe4x4(g, r, c, d);
                        events.push({
                            grid: g.map((row) => [...row]),
                            r,
                            c,
                            tryDigit: d,
                            safe,
                            kind: safe ? 'place' : 'conflict',
                        });
                        if (safe) {
                            g[r][c] = d;
                            if (solve()) return true;
                            g[r][c] = 0;
                            events.push({
                                grid: g.map((row) => [...row]),
                                r,
                                c,
                                tryDigit: d,
                                safe: false,
                                kind: 'undo',
                            });
                        }
                    }
                    return false;
                }
            }
        }
        events.push({
            grid: g.map((row) => [...row]),
            r: -1,
            c: -1,
            tryDigit: null,
            safe: true,
            kind: 'solved',
        });
        return true;
    }
    solve();
    return events;
}

const QUICK_REF_ROWS = [
    {
        check: 'Row Check',
        detail: 'Digit d must not appear in g[r][0..N-1]',
    },
    {
        check: 'Column Check',
        detail: 'Digit d must not appear in g[0..N-1][c]',
    },
    {
        check: 'Sub-Box Check',
        detail: 'Digit d must not appear in local 2×2 (or 3×3) box',
    },
];

export default function SudokuSolverVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [stepIdx, setStepIdx] = useState(0);

    const [traceLogs, setTraceLogs] = useState([
        '4×4 Sudoku Board loaded (2×2 sub-boxes). Click Step Solver ▶ to test Row/Col/Box checks!',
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

    const trace = useMemo(() => buildSudokuTrace(), []);
    const current = trace[stepIdx];

    const handleStep = () => {
        const next = stepIdx >= trace.length - 1 ? 0 : stepIdx + 1;
        setStepIdx(next);
        const ev = trace[next];
        if (ev.kind === 'solved') {
            appendTrace('SOLVED! Every Row, Column, and 2×2 Box has digits 1..4!');
        } else if (ev.kind === 'conflict') {
            appendTrace(`Cell (${ev.r},${ev.c}): Digit ${ev.tryDigit} CONFLICT (isSafe == false)!`);
        } else if (ev.kind === 'undo') {
            appendTrace(`Backtrack: Reset (${ev.r},${ev.c}) = 0.`);
        } else {
            appendTrace(`Cell (${ev.r},${ev.c}): Placed valid digit ${ev.tryDigit} (isSafe == true).`);
        }
    };

    const activeCppLine =
        current.kind === 'solved' ? 16 : current.kind === 'undo' ? 11 : current.safe ? 9 : 8;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 5.11
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Grid className="w-3.5 h-3.5" />
                        Sudoku Solver (Row, Column &amp; Box Backtracking)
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
                                &gt;_ sudoku_solver.cpp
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
                            const isError = current.kind === 'conflict' && lineNum === 8;
                            const isActive = !isError && activeCppLine === lineNum;
                            return (
                                <div
                                    key={lineNum}
                                    style={
                                        isError
                                            ? {
                                                  backgroundColor: 'rgba(244, 63, 94, 0.16)',
                                                  borderLeft: '3px solid #FB7185',
                                              }
                                            : isActive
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
                        <span>Step {stepIdx + 1} / {trace.length}</span>
                        <span className="text-[#2DD4BF]">
                            {current.kind === 'solved' ? 'SOLVED' : `Try ${current.tryDigit}`}
                        </span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={handleStep}
                                    className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <SkipForward className="w-3.5 h-3.5" />
                                    {current.kind === 'solved' ? 'Restart' : 'Step Solver ▶'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setStepIdx(0)}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Reset
                                </button>
                            </div>
                            <span className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                                {current.kind === 'solved'
                                    ? 'All 16 cells valid!'
                                    : `Testing digit ${current.tryDigit} at (${current.r},${current.c})`}
                            </span>
                        </div>

                        {/* 4x4 Sudoku Grid */}
                        <div className="grid grid-cols-4 gap-1.5 max-w-xs mx-auto">
                            {current.grid.map((row, r) =>
                                row.map((val, c) => {
                                    const isTarget = current.r === r && current.c === c;
                                    const isConflictPeer =
                                        current.kind === 'conflict' &&
                                        !isTarget &&
                                        val === current.tryDigit &&
                                        (r === current.r ||
                                            c === current.c ||
                                            (Math.floor(r / 2) === Math.floor(current.r / 2) &&
                                                Math.floor(c / 2) === Math.floor(current.c / 2)));
                                    return (
                                        <div
                                            key={`sd-${r}-${c}`}
                                            className={`h-11 rounded-lg border font-mono text-sm font-bold flex items-center justify-center ${
                                                isTarget
                                                    ? current.safe
                                                        ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/25 dark:text-[#2DD4BF]'
                                                        : 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300'
                                                    : isConflictPeer
                                                      ? 'border-rose-400 bg-rose-50 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300'
                                                      : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                            }`}
                                        >
                                            {isTarget ? current.tryDigit : val === 0 ? '·' : val}
                                        </div>
                                    );
                                })
                            )}
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Constraint</span>
                            <span className="col-span-8">isSafe(grid, r, c, d) Rule</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.check} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.check}
                                    </span>
                                    <span className="col-span-8 text-[#475569] dark:text-[#94A3B8]">{row.detail}</span>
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
                            &gt;_ DSA Module 5.11 Sudoku Backtracking Trace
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
