import React, { useMemo, useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Footprints,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'bool solveMaze(int m[4][4], int vis[4][4], int r, int c) {',
    '    if (r == 3 && c == 3) return true; // Cheese!',
    '    if (r < 0 || c < 0 || r >= 4 || c >= 4 || m[r][c] == 0 || vis[r][c])',
    '        return false;',
    '    vis[r][c] = 1; // Drop breadcrumb!',
    '    if (solveMaze(m, vis, r+1, c) || solveMaze(m, vis, r, c-1) ||',
    '        solveMaze(m, vis, r, c+1) || solveMaze(m, vis, r-1, c)) return true;',
    '    vis[r][c] = 0; // Backtrack!',
    '    return false;',
    '}',
];

const DEFAULT_MAZE = [
    [1, 0, 0, 0],
    [1, 1, 0, 1],
    [0, 1, 0, 0],
    [1, 1, 1, 1],
];

function computeMazeTrace(maze) {
    const vis = Array.from({ length: 4 }, () => Array(4).fill(0));
    const events = [];
    function dfs(r, c) {
        if (r < 0 || c < 0 || r >= 4 || c >= 4 || maze[r][c] === 0 || vis[r][c] === 1) return false;
        vis[r][c] = 1;
        events.push({ r, c, vis: vis.map((row) => [...row]), kind: r === 3 && c === 3 ? 'goal' : 'visit' });
        if (r === 3 && c === 3) return true;
        if (dfs(r + 1, c) || dfs(r, c - 1) || dfs(r, c + 1) || dfs(r - 1, c)) return true;
        vis[r][c] = 0;
        events.push({ r, c, vis: vis.map((row) => [...row]), kind: 'backtrack' });
        return false;
    }
    dfs(0, 0);
    return events;
}

const QUICK_REF_ROWS = [
    {
        rule: 'Move Order (D -> L -> R -> U)',
        detail: 'Deterministic 4-direction recursion',
    },
    {
        rule: 'visited[][] Breadcrumbs',
        detail: 'Set 1 on entry, reset 0 on backtrack (prevents infinite loops)',
    },
];

export default function RatInMazeVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [maze, setMaze] = useState(DEFAULT_MAZE);
    const [stepIdx, setStepIdx] = useState(0);
    const [noVisitedTrap, setNoVisitedTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        '4×4 Maze loaded: Start (0,0) -> Cheese (3,3). Click cells to toggle walls or Step Rat ▶!',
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

    const trace = useMemo(() => computeMazeTrace(maze), [maze]);
    const current = trace[Math.min(stepIdx, Math.max(0, trace.length - 1))] || {
        r: 0,
        c: 0,
        vis: Array.from({ length: 4 }, () => Array(4).fill(0)),
        kind: 'visit',
    };

    const handleStep = () => {
        setNoVisitedTrap(false);
        if (trace.length === 0) {
            appendTrace('No open path from (0,0)!');
            return;
        }
        const next = stepIdx >= trace.length - 1 ? 0 : stepIdx + 1;
        setStepIdx(next);
        const ev = trace[next];
        appendTrace(
            ev.kind === 'goal'
                ? `Rat reached Cheese at (3, 3) in ${next + 1} steps!`
                : ev.kind === 'backtrack'
                  ? `Dead end at (${ev.r},${ev.c}) -> Backtracked (visited=0).`
                  : `Visited (${ev.r},${ev.c}) (visited=1).`
        );
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 5.10
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Footprints className="w-3.5 h-3.5" />
                        Rat in a Maze (D → L → R → U &amp; visited[][])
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
                                &gt;_ rat_in_maze.cpp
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
                            const isError = noVisitedTrap && lineNum === 8;
                            const isActive =
                                !noVisitedTrap &&
                                lineNum === (current.kind === 'goal' ? 5 : current.kind === 'backtrack' ? 11 : 8);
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
                        <span>Pos: ({current.r}, {current.c})</span>
                        <span className="text-[#2DD4BF]">Step {stepIdx + 1} / {Math.max(1, trace.length)}</span>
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
                                    Step Rat ▶
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setMaze(DEFAULT_MAZE);
                                        setStepIdx(0);
                                        setNoVisitedTrap(false);
                                        appendTrace('Reset 4×4 maze.');
                                    }}
                                    className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Reset
                                </button>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    const next = !noVisitedTrap;
                                    setNoVisitedTrap(next);
                                    appendTrace(
                                        next
                                            ? 'TRAP: Without visited[][], Rat bounces (1,0) <-> (1,1) forever!'
                                            : 'Restored visited[][] breadcrumb tracking.'
                                    );
                                }}
                                className={`inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1.5 rounded-lg border ${
                                    noVisitedTrap
                                        ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                        : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                }`}
                            >
                                <AlertTriangle className="w-3.5 h-3.5" />
                                No visited[][] Trap
                            </button>
                        </div>

                        {/* 4x4 Grid */}
                        <div className="grid grid-cols-4 gap-1.5 max-w-xs mx-auto">
                            {maze.map((row, r) =>
                                row.map((cell, c) => {
                                    const isWall = cell === 0;
                                    const isRat = current.r === r && current.c === c;
                                    const isVisited = current.vis[r][c] === 1;
                                    const isGoal = r === 3 && c === 3;
                                    return (
                                        <button
                                            key={`m-${r}-${c}`}
                                            type="button"
                                            onClick={() => {
                                                if ((r === 0 && c === 0) || (r === 3 && c === 3)) return;
                                                const nextMaze = maze.map((mr, ri) =>
                                                    mr.map((mc, ci) => (ri === r && ci === c ? (mc === 1 ? 0 : 1) : mc))
                                                );
                                                setMaze(nextMaze);
                                                setStepIdx(0);
                                            }}
                                            className={`h-11 rounded-lg border font-mono text-xs font-bold transition-all ${
                                                isWall
                                                    ? 'bg-slate-800 text-slate-500 border-slate-700'
                                                    : isRat
                                                      ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/25 dark:text-[#2DD4BF]'
                                                      : isVisited
                                                        ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                        : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                            }`}
                                        >
                                            {isWall ? 'WALL' : isRat ? 'RAT' : isGoal ? 'END' : isVisited ? '•' : '1'}
                                        </button>
                                    );
                                })
                            )}
                        </div>

                        {noVisitedTrap && (
                            <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                <span className="font-bold">
                                    No visited[][] Array -&gt; Rat Loops Forever Between Two Open Cells!
                                </span>{' '}
                                Moving Right from (1,0) to (1,1), then Left back to (1,0) repeats infinitely until Stack Overflow!
                            </div>
                        )}
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Rule</span>
                            <span className="col-span-8">Behavior</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.rule} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.rule}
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
                            &gt;_ DSA Module 5.10 Rat in a Maze Trace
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
