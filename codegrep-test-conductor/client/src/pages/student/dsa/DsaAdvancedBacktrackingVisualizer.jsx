import React, { useEffect, useMemo, useState } from 'react';
import {
    Check,
    Copy,
    Grid,
    Layers,
    Pause,
    Play,
    RotateCcw,
    Scissors,
    Terminal,
} from 'lucide-react';

const WS_GRID = [
    ['A', 'B', 'C', 'E'],
    ['S', 'F', 'C', 'S'],
    ['A', 'D', 'E', 'E'],
];

const WS_PRESETS = [
    { id: 'found', label: 'Found: "ABCCED"', word: 'ABCCED' },
    { id: 'dead', label: 'Dead End: "ABCB"', word: 'ABCB' },
];

const PAL_PRESETS = [
    { id: 'aab', label: '"aab" (2 splits)', s: 'aab' },
    { id: 'aba', label: '"aba" (2 splits)', s: 'aba' },
];

const QUICK_REF_ROWS = [
    { topic: 'Backtracking Recipe', rule: '1. CHOOSE → 2. EXPLORE → 3. UNDO (pop/unmark!)' },
    { topic: 'Combinations C(n, k)', rule: 'Pick k items without repeating, O(C(n,k) × k)' },
    { topic: 'Word Search', rule: "DFS 4 directions + mark visited '#' + restore on backtrack" },
    { topic: 'Palindrome Split', rule: 'Slice prefix if palindrome → recurse on rest!' },
];

function buildCombosTrace(n, k, prune) {
    const steps = [
        {
            path: [],
            found: [],
            action: 'init',
            line: 1,
            msg: `Find all combinations of ${k} numbers from 1..${n}.`,
        },
    ];
    const found = [];

    function dfs(start, path) {
        if (path.length === k) {
            found.push([...path]);
            steps.push({
                path: [...path],
                found: found.map((x) => [...x]),
                action: 'saved',
                line: 2,
                msg: `SAVED! [${path.join(', ')}] reached size k=${k}!`,
            });
            return;
        }
        const need = k - path.length;
        for (let i = start; i <= n; i += 1) {
            if (prune && n - i + 1 < need) {
                steps.push({
                    path: [...path],
                    found: found.map((x) => [...x]),
                    action: 'prune',
                    line: 3,
                    msg: `PRUNED at i=${i}! Only ${n - i + 1} left, need ${need}.`,
                });
                break;
            }
            path.push(i);
            steps.push({
                path: [...path],
                found: found.map((x) => [...x]),
                action: 'choose',
                line: 4,
                msg: `CHOOSE ${i} -> backpack = [${path.join(', ')}].`,
            });
            dfs(i + 1, path);
            const popped = path.pop();
            steps.push({
                path: [...path],
                found: found.map((x) => [...x]),
                action: 'undo',
                line: 5,
                msg: `UNDO (pop ${popped}) -> backpack = [${path.join(', ')}].`,
            });
        }
    }

    dfs(1, []);
    return steps;
}

function buildWordSearchTrace(word) {
    const rows = WS_GRID.length;
    const cols = WS_GRID[0].length;
    const steps = [
        {
            path: [],
            cur: null,
            dead: false,
            found: false,
            idx: 0,
            line: 1,
            msg: `Search "${word}" in 3×4 grid. Look for '${word[0]}' to start.`,
        },
    ];

    const visited = new Set();
    let solved = false;

    function dfs(r, c, idx, path) {
        if (solved || steps.length > 45) return;
        if (r < 0 || r >= rows || c < 0 || c >= cols) return;
        const key = `${r}-${c}`;
        if (visited.has(key) || WS_GRID[r][c] !== word[idx]) return;

        visited.add(key);
        const nextPath = [...path, [r, c]];
        steps.push({
            path: nextPath,
            cur: [r, c],
            dead: false,
            found: idx === word.length - 1,
            idx: idx + 1,
            line: idx === word.length - 1 ? 6 : 3,
            msg:
                idx === word.length - 1
                    ? `FOUND "${word}"! Path length = ${word.length}!`
                    : `CHOOSE (${r},${c})='${WS_GRID[r][c]}' -> mark '#', match ${idx + 1}/${word.length}.`,
        });

        if (idx === word.length - 1) {
            solved = true;
            return;
        }

        const dirs = [
            [0, 1],
            [1, 0],
            [0, -1],
            [-1, 0],
        ];
        for (const [dr, dc] of dirs) {
            dfs(r + dr, c + dc, idx + 1, nextPath);
            if (solved) return;
        }

        visited.delete(key);
        steps.push({
            path: [...path],
            cur: [r, c],
            dead: true,
            found: false,
            idx,
            line: 5,
            msg: `DEAD END at (${r},${c})='${WS_GRID[r][c]}' -> BACKTRACK (restore cell)!`,
        });
    }

    for (let r = 0; r < rows && !solved; r += 1) {
        for (let c = 0; c < cols && !solved; c += 1) {
            if (WS_GRID[r][c] === word[0]) dfs(r, c, 0, []);
        }
    }

    if (!solved) {
        steps.push({
            path: [],
            cur: null,
            dead: true,
            found: false,
            idx: 0,
            line: 6,
            msg: `FALSE! "${word}" cannot be formed without reusing a tile.`,
        });
    }

    return steps;
}

function buildPalPartTrace(s) {
    const isPal = (sub) => sub === sub.split('').reverse().join('');
    const results = [];
    const steps = [
        {
            cur: [],
            sub: '',
            valid: true,
            results: [],
            line: 1,
            msg: `Slice "${s}" into all-palindrome pieces!`,
        },
    ];

    function dfs(start, path) {
        if (start === s.length) {
            results.push([...path]);
            steps.push({
                cur: [...path],
                sub: '',
                valid: true,
                results: results.map((r) => [...r]),
                line: 2,
                msg: `SAVED PARTITION! [${path.map((w) => `"${w}"`).join(' | ')}]`,
            });
            return;
        }
        for (let end = start + 1; end <= s.length; end += 1) {
            const sub = s.slice(start, end);
            if (isPal(sub)) {
                path.push(sub);
                steps.push({
                    cur: [...path],
                    sub,
                    valid: true,
                    results: results.map((r) => [...r]),
                    line: 4,
                    msg: `VALID SLICE "${sub}" (mirror!) -> recurse on "${s.slice(end) || 'done'}".`,
                });
                dfs(end, path);
                path.pop();
            } else {
                steps.push({
                    cur: [...path],
                    sub,
                    valid: false,
                    results: results.map((r) => [...r]),
                    line: 3,
                    msg: `SKIPPED "${sub}" — NOT a mirror!`,
                });
            }
        }
    }

    dfs(0, []);
    return steps;
}

export default function DsaAdvancedBacktrackingVisualizer() {
    const [activeTab, setActiveTab] = useState('combos');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 6.13 ready: Choose, Explore, and Undo chalk marks across Combinations, Word Search & Palindromes!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: Combinations
    const [combN, setCombN] = useState(4);
    const [combK, setCombK] = useState(2);
    const [prune, setPrune] = useState(true);
    const [combStep, setCombStep] = useState(0);
    const [isPlayingComb, setIsPlayingComb] = useState(false);

    const combTrace = useMemo(() => buildCombosTrace(combN, combK, prune), [combN, combK, prune]);
    const curComb = combTrace[Math.min(combStep, combTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingComb) return undefined;
        const t = setTimeout(() => {
            if (combStep < combTrace.length - 1) {
                const next = combStep + 1;
                setCombStep(next);
                appendTrace(combTrace[next].msg);
            } else {
                setIsPlayingComb(false);
            }
        }, 650);
        return () => clearTimeout(t);
    }, [isPlayingComb, combStep, combTrace]);

    // Tab 2: Word Search
    const [wsPreset, setWsPreset] = useState(WS_PRESETS[0]);
    const [wsStep, setWsStep] = useState(0);
    const [isPlayingWs, setIsPlayingWs] = useState(false);

    const wsTrace = useMemo(() => buildWordSearchTrace(wsPreset.word), [wsPreset]);
    const curWs = wsTrace[Math.min(wsStep, wsTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingWs) return undefined;
        const t = setTimeout(() => {
            if (wsStep < wsTrace.length - 1) {
                const next = wsStep + 1;
                setWsStep(next);
                appendTrace(wsTrace[next].msg);
            } else {
                setIsPlayingWs(false);
            }
        }, 700);
        return () => clearTimeout(t);
    }, [isPlayingWs, wsStep, wsTrace]);

    // Tab 3: Palindrome Partitioning
    const [palPreset, setPalPreset] = useState(PAL_PRESETS[0]);
    const [palStep, setPalStep] = useState(0);
    const [isPlayingPal, setIsPlayingPal] = useState(false);

    const palTrace = useMemo(() => buildPalPartTrace(palPreset.s), [palPreset]);
    const curPal = palTrace[Math.min(palStep, palTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingPal) return undefined;
        const t = setTimeout(() => {
            if (palStep < palTrace.length - 1) {
                const next = palStep + 1;
                setPalStep(next);
                appendTrace(palTrace[next].msg);
            } else {
                setIsPlayingPal(false);
            }
        }, 800);
        return () => clearTimeout(t);
    }, [isPlayingPal, palStep, palTrace]);

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'combos') {
            return [
                'void combine(int start, vector<int>& path) {',
                '    if (path.size() == k) { ans.push_back(path); return; }',
                '    for (int i = start; i <= n; i++) {',
                '        path.push_back(i);      // 1. CHOOSE',
                '        combine(i + 1, path);   // 2. EXPLORE',
                '        path.pop_back();        // 3. UNDO!',
                '    }',
                '}',
            ];
        }
        if (activeTab === 'word') {
            return [
                'bool dfs(int r, int c, int idx) {',
                '    if (idx == word.size()) return true;',
                '    char saved = grid[r][c]; grid[r][c] = \'#\'; // CHOOSE',
                '    if (explore4Dirs(r, c, idx + 1)) return true;',
                '    grid[r][c] = saved; // UNDO (Dead end!)',
                '    return false;',
                '}',
            ];
        }
        return [
            'void partition(int start, vector<string>& path) {',
            '    if (start == s.size()) { ans.push_back(path); return; }',
            '    for (int end = start + 1; end <= s.size(); end++) {',
            '        string sub = s.substr(start, end - start);',
            '        if (isPalindrome(sub)) { path.push_back(sub); partition(end, path); path.pop_back(); }',
            '    }',
            '}',
        ];
    })();

    const activeLine =
        activeTab === 'combos' ? curComb.line : activeTab === 'word' ? curWs.line : curPal.line;
    const isErrorLine =
        (activeTab === 'word' && curWs.dead) ||
        (activeTab === 'pal' && !curPal.valid);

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
                        MODULE 6.13
                    </span>
                    {[
                        { id: 'combos', label: '1. Combinations (Choose k)', icon: <Layers className="w-3.5 h-3.5" /> },
                        { id: 'word', label: '2. Word Search (Grid Maze)', icon: <Grid className="w-3.5 h-3.5" /> },
                        { id: 'pal', label: '3. Palindrome Split (Slice!)', icon: <Scissors className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingComb(false);
                                setIsPlayingWs(false);
                                setIsPlayingPal(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ advanced_backtracking.cpp</span>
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
                    {activeTab === 'combos' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                                    {[3, 4].map((n) => (
                                        <button
                                            key={n}
                                            type="button"
                                            onClick={() => {
                                                setCombN(n);
                                                if (combK > n) setCombK(n);
                                                setCombStep(0);
                                                setIsPlayingComb(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg font-semibold border ${
                                                combN === n
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            n={n}
                                        </button>
                                    ))}
                                    {[2, 3].map((k) => (
                                        <button
                                            key={k}
                                            type="button"
                                            onClick={() => {
                                                setCombK(Math.min(k, combN));
                                                setCombStep(0);
                                                setIsPlayingComb(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg font-semibold border ${
                                                combK === k
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            k={k}
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setPrune((p) => !p);
                                            setCombStep(0);
                                        }}
                                        className="px-2 py-1 rounded-lg font-semibold border border-teal-500/40 bg-teal-50 text-[#134E4A] dark:bg-[#0D181B] dark:text-[#2DD4BF]"
                                    >
                                        {prune ? 'Pruning ON' : 'Pruning OFF'}
                                    </button>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setCombStep((s) => (s >= combTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({combStep + 1}/{combTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingComb((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingComb ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingComb(false);
                                            setCombStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-2 my-2 font-mono text-xs">
                                <div className="flex items-center gap-2">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">current[] Backpack:</span>
                                    <span className="px-2.5 py-1 rounded-lg border border-[#2DD4BF] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] font-bold">
                                        [{curComb.path.join(', ') || 'empty'}]
                                    </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">Found Combos ({curComb.found.length}):</span>
                                    {curComb.found.map((c, i) => (
                                        <span key={i} className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold">
                                            [{c.join(',')}]
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div
                                className={`mt-2 rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curComb.action === 'undo' || curComb.action === 'prune'
                                        ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {curComb.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'word' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {WS_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setWsPreset(p);
                                                setWsStep(0);
                                                setIsPlayingWs(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                wsPreset.id === p.id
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
                                        onClick={() => setWsStep((s) => (s >= wsTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({wsStep + 1}/{wsTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingWs((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingWs ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingWs(false);
                                            setWsStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* 3x4 Grid */}
                            <div className="grid grid-cols-4 gap-1.5 max-w-[210px] mx-auto my-2 font-mono">
                                {WS_GRID.map((row, r) =>
                                    row.map((ch, c) => {
                                        const onPath = curWs.path.some(([pr, pc]) => pr === r && pc === c);
                                        const isCur = curWs.cur && curWs.cur[0] === r && curWs.cur[1] === c;
                                        return (
                                            <div
                                                key={`${r}-${c}`}
                                                className={`h-10 rounded-lg border-2 flex items-center justify-center text-sm font-bold ${
                                                    isCur && curWs.dead
                                                        ? 'border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200'
                                                        : onPath
                                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                        : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                                }`}
                                            >
                                                {onPath ? `${ch}#` : ch}
                                            </div>
                                        );
                                    })
                                )}
                            </div>

                            <div
                                className={`mt-2 rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curWs.dead
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {curWs.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'pal' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {PAL_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setPalPreset(p);
                                                setPalStep(0);
                                                setIsPlayingPal(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                palPreset.id === p.id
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
                                        onClick={() => setPalStep((s) => (s >= palTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({palStep + 1}/{palTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingPal((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingPal ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingPal(false);
                                            setPalStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="space-y-2 my-2 font-mono text-xs">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">Current Slices:</span>
                                    {curPal.cur.length === 0 ? (
                                        <span className="text-slate-400">[none]</span>
                                    ) : (
                                        curPal.cur.map((piece, i) => (
                                            <span key={i} className="px-2 py-0.5 rounded bg-[#ECFDF5] text-[#047857] border border-[#047857]/40 dark:bg-[#134E4A] dark:text-[#2DD4BF] font-bold">
                                                &quot;{piece}&quot;
                                            </span>
                                        ))
                                    )}
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">Valid Partitions:</span>
                                    {curPal.results.map((res, i) => (
                                        <span key={i} className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold">
                                            [{res.join(' | ')}]
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div
                                className={`mt-2 rounded-lg border p-2 text-xs font-mono font-bold ${
                                    !curPal.valid
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {curPal.msg}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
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
