import React, { useEffect, useMemo, useState } from 'react';
import {
    Bot,
    Check,
    Copy,
    DollarSign,
    Grid,
    Pause,
    Play,
    RotateCcw,
    Terminal,
    Type,
} from 'lucide-react';

const GRID_SIZES = [
    { id: '3x3', label: '3 × 3', rows: 3, cols: 3 },
    { id: '3x4', label: '3 × 4', rows: 3, cols: 4 },
    { id: '4x4', label: '4 × 4', rows: 4, cols: 4 },
];

const MINPATH_PRESETS = [
    {
        id: 'city3',
        label: '3 × 3 City Tolls',
        grid: [
            [1, 3, 1],
            [1, 5, 1],
            [4, 2, 1],
        ],
    },
    {
        id: 'hwy4',
        label: '4 × 4 Highway Tolls',
        grid: [
            [1, 2, 3, 4],
            [4, 1, 2, 5],
            [3, 2, 1, 2],
            [6, 4, 2, 1],
        ],
    },
];

const LCS_PRESETS = [
    { id: 'abcde', label: '"ABCDE" vs "ACE"', s1: 'ABCDE', s2: 'ACE' },
    { id: 'aggtab', label: '"AGGTAB" vs "GXTXAYB"', s1: 'AGGTAB', s2: 'GXTXAYB' },
];

const QUICK_REF_ROWS = [
    { topic: 'Unique Paths', rule: 'dp[r][c] = dp[r-1][c] + dp[r][c-1]' },
    { topic: 'Min Path Sum', rule: 'dp[r][c] = grid[r][c] + min(up, left)' },
    { topic: 'LCS', rule: 'Match → 1 + diag | No Match → max(up, left)' },
    { topic: 'Complexity', rule: 'Time: O(m × n) | Space: O(m × n) → Often O(n)' },
];

function buildUniquePathsTrace(rows, cols, walls) {
    const dp = Array.from({ length: rows }, () => Array(cols).fill(null));
    const wallSet = new Set(walls);
    const steps = [
        {
            dp: dp.map((r) => [...r]),
            r: 0,
            c: 0,
            done: false,
            line: 1,
            msg: `Start at (0, 0) on a ${rows}×${cols} grid. Move only RIGHT → or DOWN ↓.`,
        },
    ];

    for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
            const key = `${r}-${c}`;
            if (wallSet.has(key)) {
                dp[r][c] = 0;
                steps.push({
                    dp: dp.map((row) => [...row]),
                    r,
                    c,
                    done: false,
                    line: 3,
                    msg: `Wall at (${r}, ${c}) -> 0 ways through obstacle!`,
                });
            } else if (r === 0 && c === 0) {
                dp[0][0] = 1;
                steps.push({
                    dp: dp.map((row) => [...row]),
                    r: 0,
                    c: 0,
                    done: false,
                    line: 2,
                    msg: 'Start cell (0, 0) = 1 way.',
                });
            } else {
                const up = r > 0 ? dp[r - 1][c] : 0;
                const left = c > 0 ? dp[r][c - 1] : 0;
                dp[r][c] = up + left;
                const isLast = r === rows - 1 && c === cols - 1;
                steps.push({
                    dp: dp.map((row) => [...row]),
                    r,
                    c,
                    done: isLast,
                    line: isLast ? 6 : 5,
                    msg: isLast
                        ? `FINISH! Total Unique Paths = ${up} + ${left} = ${dp[r][c]}!`
                        : `dp[${r}][${c}] = up (${up}) + left (${left}) = ${dp[r][c]}`,
                });
            }
        }
    }
    return steps;
}

function buildMinPathTrace(grid) {
    const rows = grid.length;
    const cols = grid[0].length;
    const dp = Array.from({ length: rows }, () => Array(cols).fill(null));
    const steps = [
        {
            dp: dp.map((r) => [...r]),
            r: 0,
            c: 0,
            cheaper: null,
            pathCells: [],
            done: false,
            line: 1,
            msg: `Start at (0, 0) with toll $${grid[0][0]}. Pick cheaper parent (UP or LEFT)!`,
        },
    ];

    for (let r = 0; r < rows; r += 1) {
        for (let c = 0; c < cols; c += 1) {
            if (r === 0 && c === 0) {
                dp[0][0] = grid[0][0];
                steps.push({
                    dp: dp.map((row) => [...row]),
                    r: 0,
                    c: 0,
                    cheaper: null,
                    pathCells: [],
                    done: false,
                    line: 2,
                    msg: `dp[0][0] = $${grid[0][0]}.`,
                });
            } else {
                const up = r > 0 ? dp[r - 1][c] : Infinity;
                const left = c > 0 ? dp[r][c - 1] : Infinity;
                const cheaper = up <= left ? 'up' : 'left';
                dp[r][c] = grid[r][c] + Math.min(up, left);
                steps.push({
                    dp: dp.map((row) => [...row]),
                    r,
                    c,
                    cheaper,
                    pathCells: [],
                    done: false,
                    line: 4,
                    msg: `Cell (${r}, ${c}) toll $${grid[r][c]} + min(up:${up === Infinity ? '∞' : up}, left:${left === Infinity ? '∞' : left}) = $${dp[r][c]}.`,
                });
            }
        }
    }

    // Reconstruct cheapest path
    const pathCells = [];
    let cr = rows - 1;
    let cc = cols - 1;
    while (cr >= 0 && cc >= 0) {
        pathCells.push(`${cr}-${cc}`);
        if (cr === 0 && cc === 0) break;
        const up = cr > 0 ? dp[cr - 1][cc] : Infinity;
        const left = cc > 0 ? dp[cr][cc - 1] : Infinity;
        if (up <= left) cr -= 1;
        else cc -= 1;
    }

    steps[steps.length - 1] = {
        ...steps[steps.length - 1],
        pathCells,
        done: true,
        line: 5,
        msg: `CHEAPEST PATH FOUND! Minimum Total Toll = $${dp[rows - 1][cols - 1]}!`,
    };

    return steps;
}

function buildLcsTrace(s1, s2) {
    const m = s1.length;
    const n = s2.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    const steps = [
        {
            dp: dp.map((r) => [...r]),
            i: 0,
            j: 0,
            match: false,
            done: false,
            lcs: '',
            line: 1,
            msg: `Compare "${s1}" vs "${s2}". Row 0 and Col 0 start at 0.`,
        },
    ];

    for (let i = 1; i <= m; i += 1) {
        for (let j = 1; j <= n; j += 1) {
            const match = s1[i - 1] === s2[j - 1];
            if (match) {
                dp[i][j] = 1 + dp[i - 1][j - 1];
            } else {
                dp[i][j] = Math.max(dp[i - 1][j], dp[i][j - 1]);
            }
            steps.push({
                dp: dp.map((r) => [...r]),
                i,
                j,
                match,
                done: false,
                lcs: '',
                line: match ? 4 : 5,
                msg: match
                    ? `MATCH! '${s1[i - 1]}' == '${s2[j - 1]}' -> 1 + diag (${dp[i - 1][j - 1]}) = ${dp[i][j]}!`
                    : `'${s1[i - 1]}' != '${s2[j - 1]}' -> max(up:${dp[i - 1][j]}, left:${dp[i][j - 1]}) = ${dp[i][j]}.`,
            });
        }
    }

    // Reconstruct LCS string
    let ci = m;
    let cj = n;
    const chars = [];
    while (ci > 0 && cj > 0) {
        if (s1[ci - 1] === s2[cj - 1]) {
            chars.unshift(s1[ci - 1]);
            ci -= 1;
            cj -= 1;
        } else if (dp[ci - 1][cj] >= dp[ci][cj - 1]) {
            ci -= 1;
        } else {
            cj -= 1;
        }
    }

    steps[steps.length - 1] = {
        ...steps[steps.length - 1],
        done: true,
        lcs: chars.join(' '),
        line: 6,
        msg: `LCS Length = ${dp[m][n]} ("${chars.join(' ')}")!`,
    };

    return steps;
}

export default function DsaTwoDimGridDpVisualizer() {
    const [activeTab, setActiveTab] = useState('paths');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 14.3 ready: Look UP, LEFT, or DIAGONAL to fill 2D DP tables!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: Unique Paths
    const [gridSize, setGridSize] = useState(GRID_SIZES[0]);
    const [walls, setWalls] = useState([]);
    const [wallMode, setWallMode] = useState(false);
    const [pathStep, setPathStep] = useState(0);
    const [isPlayingPath, setIsPlayingPath] = useState(false);

    const pathTrace = useMemo(
        () => buildUniquePathsTrace(gridSize.rows, gridSize.cols, walls),
        [gridSize, walls]
    );
    const curPath = pathTrace[Math.min(pathStep, pathTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingPath) return undefined;
        const t = setTimeout(() => {
            if (pathStep < pathTrace.length - 1) {
                const next = pathStep + 1;
                setPathStep(next);
                appendTrace(pathTrace[next].msg);
            } else {
                setIsPlayingPath(false);
            }
        }, 650);
        return () => clearTimeout(t);
    }, [isPlayingPath, pathStep, pathTrace]);

    const toggleWallCell = (r, c) => {
        if (!wallMode) return;
        if ((r === 0 && c === 0) || (r === gridSize.rows - 1 && c === gridSize.cols - 1)) {
            appendTrace('Cannot block Start or Finish cell!');
            return;
        }
        const key = `${r}-${c}`;
        setWalls((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
        setPathStep(0);
        setIsPlayingPath(false);
    };

    // Tab 2: Min Path Sum
    const [mpPreset, setMpPreset] = useState(MINPATH_PRESETS[0]);
    const [mpStep, setMpStep] = useState(0);
    const [isPlayingMp, setIsPlayingMp] = useState(false);

    const mpTrace = useMemo(() => buildMinPathTrace(mpPreset.grid), [mpPreset]);
    const curMp = mpTrace[Math.min(mpStep, mpTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingMp) return undefined;
        const t = setTimeout(() => {
            if (mpStep < mpTrace.length - 1) {
                const next = mpStep + 1;
                setMpStep(next);
                appendTrace(mpTrace[next].msg);
            } else {
                setIsPlayingMp(false);
            }
        }, 700);
        return () => clearTimeout(t);
    }, [isPlayingMp, mpStep, mpTrace]);

    // Tab 3: LCS
    const [lcsPreset, setLcsPreset] = useState(LCS_PRESETS[0]);
    const [lcsStep, setLcsStep] = useState(0);
    const [isPlayingLcs, setIsPlayingLcs] = useState(false);

    const lcsTrace = useMemo(() => buildLcsTrace(lcsPreset.s1, lcsPreset.s2), [lcsPreset]);
    const curLcs = lcsTrace[Math.min(lcsStep, lcsTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingLcs) return undefined;
        const t = setTimeout(() => {
            if (lcsStep < lcsTrace.length - 1) {
                const next = lcsStep + 1;
                setLcsStep(next);
                appendTrace(lcsTrace[next].msg);
            } else {
                setIsPlayingLcs(false);
            }
        }, 500);
        return () => clearTimeout(t);
    }, [isPlayingLcs, lcsStep, lcsTrace]);

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'paths') {
            return [
                'vector<vector<int>> dp(m, vector<int>(n, 0));',
                'dp[0][0] = 1;',
                'if (wall[r][c]) dp[r][c] = 0;',
                'else dp[r][c] =',
                '    (r > 0 ? dp[r-1][c] : 0) + (c > 0 ? dp[r][c-1] : 0);',
                'return dp[m - 1][n - 1];',
            ];
        }
        if (activeTab === 'minpath') {
            return [
                'vector<vector<int>> dp(m, vector<int>(n, 0));',
                'dp[0][0] = grid[0][0];',
                'for (int r = 0; r < m; r++) for (int c = 0; c < n; c++)',
                '    dp[r][c] = grid[r][c] + min(up, left);',
                'return dp[m - 1][n - 1];',
            ];
        }
        return [
            'vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));',
            'for (int i = 1; i <= m; i++)',
            '  for (int j = 1; j <= n; j++)',
            '    if (s1[i-1] == s2[j-1]) dp[i][j] = 1 + dp[i-1][j-1];',
            '    else dp[i][j] = max(dp[i-1][j], dp[i][j-1]);',
            'return dp[m][n];',
        ];
    })();

    const activeLine =
        activeTab === 'paths' ? curPath.line : activeTab === 'minpath' ? curMp.line : curLcs.line;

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
                        MODULE 14.3
                    </span>
                    {[
                        { id: 'paths', label: '1. Unique Paths (Grid Ways)', icon: <Grid className="w-3.5 h-3.5" /> },
                        { id: 'minpath', label: '2. Min Path Sum (Cheapest)', icon: <DollarSign className="w-3.5 h-3.5" /> },
                        { id: 'lcs', label: '3. LCS (Match 2 Words)', icon: <Type className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingPath(false);
                                setIsPlayingMp(false);
                                setIsPlayingLcs(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ two_dim_grid_dp.cpp</span>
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
                    {activeTab === 'paths' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {GRID_SIZES.map((sz) => (
                                        <button
                                            key={sz.id}
                                            type="button"
                                            onClick={() => {
                                                setGridSize(sz);
                                                setWalls([]);
                                                setPathStep(0);
                                                setIsPlayingPath(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                gridSize.id === sz.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {sz.label}
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => setWallMode((w) => !w)}
                                        className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                            wallMode
                                                ? 'bg-amber-50 border-amber-400 text-amber-800 dark:bg-amber-500/20 dark:text-amber-200'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {wallMode ? 'Wall Mode ON (Click Cell)' : 'Toggle Obstacle'}
                                    </button>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setPathStep((s) => (s >= pathTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({pathStep + 1}/{pathTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingPath((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingPath ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingPath(false);
                                            setPathStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid gap-1.5 max-w-[270px] mx-auto my-2" style={{ gridTemplateColumns: `repeat(${gridSize.cols}, minmax(0, 1fr))` }}>
                                {curPath.dp.map((row, r) =>
                                    row.map((val, c) => {
                                        const isWall = walls.includes(`${r}-${c}`);
                                        const isCur = curPath.r === r && curPath.c === c;
                                        const isParent =
                                            (r === curPath.r - 1 && c === curPath.c) ||
                                            (r === curPath.r && c === curPath.c - 1);
                                        return (
                                            <button
                                                key={`${r}-${c}`}
                                                type="button"
                                                onClick={() => toggleWallCell(r, c)}
                                                className={`h-12 rounded-lg border-2 font-mono text-sm font-bold flex flex-col items-center justify-center transition-all ${
                                                    isWall
                                                        ? 'border-rose-400 bg-rose-100 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                                                        : isCur
                                                        ? 'border-[#2DD4BF] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                        : isParent
                                                        ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300'
                                                        : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                                } ${wallMode ? 'cursor-pointer' : 'cursor-default'}`}
                                            >
                                                {isCur && <Bot className="w-3 h-3 mb-0.5" />}
                                                <span>{isWall ? 'WALL' : val === null ? '?' : val}</span>
                                            </button>
                                        );
                                    })
                                )}
                            </div>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curPath.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'minpath' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {MINPATH_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setMpPreset(p);
                                                setMpStep(0);
                                                setIsPlayingMp(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                mpPreset.id === p.id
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
                                        onClick={() => setMpStep((s) => (s >= mpTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({mpStep + 1}/{mpTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingMp((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingMp ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingMp(false);
                                            setMpStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid gap-1.5 max-w-[270px] mx-auto my-2" style={{ gridTemplateColumns: `repeat(${mpPreset.grid[0].length}, minmax(0, 1fr))` }}>
                                {curMp.dp.map((row, r) =>
                                    row.map((val, c) => {
                                        const isOnPath = curMp.pathCells.includes(`${r}-${c}`);
                                        const isCur = curMp.r === r && curMp.c === c;
                                        return (
                                            <div
                                                key={`${r}-${c}`}
                                                className={`h-12 rounded-lg border-2 font-mono p-1 flex flex-col justify-between transition-all ${
                                                    isOnPath || isCur
                                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                        : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                                }`}
                                            >
                                                <span className="text-[9px] opacity-75">toll ${mpPreset.grid[r][c]}</span>
                                                <span className="text-center text-sm font-bold">{val === null ? '?' : `$${val}`}</span>
                                            </div>
                                        );
                                    })
                                )}
                            </div>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curMp.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'lcs' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {LCS_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setLcsPreset(p);
                                                setLcsStep(0);
                                                setIsPlayingLcs(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                lcsPreset.id === p.id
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
                                        onClick={() => setLcsStep((s) => (s >= lcsTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({lcsStep + 1}/{lcsTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingLcs((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingLcs ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingLcs(false);
                                            setLcsStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="overflow-x-auto my-1">
                                <table className="w-full text-center text-[11px] font-mono border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    <thead>
                                        <tr className="bg-slate-50 dark:bg-[#0D181B]">
                                            <th className="p-1 border border-[#E2E8F0] dark:border-[#1E2E33]"></th>
                                            <th className="p-1 border border-[#E2E8F0] dark:border-[#1E2E33]">Ø</th>
                                            {lcsPreset.s2.split('').map((ch, idx) => (
                                                <th key={idx} className="p-1 border border-[#E2E8F0] dark:border-[#1E2E33] text-[#134E4A] dark:text-[#2DD4BF]">
                                                    {ch}
                                                </th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {curLcs.dp.map((row, r) => (
                                            <tr key={r}>
                                                <td className="p-1 font-bold bg-slate-50 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] text-[#134E4A] dark:text-[#2DD4BF]">
                                                    {r === 0 ? 'Ø' : lcsPreset.s1[r - 1]}
                                                </td>
                                                {row.map((val, c) => {
                                                    const isCur = curLcs.i === r && curLcs.j === c;
                                                    return (
                                                        <td
                                                            key={c}
                                                            className={`p-1 border border-[#E2E8F0] dark:border-[#1E2E33] font-bold ${
                                                                isCur && curLcs.match
                                                                    ? 'bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                                    : isCur
                                                                    ? 'bg-amber-50 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300'
                                                                    : ''
                                                            }`}
                                                        >
                                                            {val}
                                                        </td>
                                                    );
                                                })}
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curLcs.msg}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Grid DP Pattern</th>
                                    <th className="px-3 py-1.5 font-semibold">Recurrence &amp; Complexity</th>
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
