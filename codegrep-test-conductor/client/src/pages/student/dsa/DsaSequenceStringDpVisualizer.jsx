import React, { useEffect, useMemo, useState } from 'react';
import {
    Check,
    Copy,
    FlipHorizontal,
    Pause,
    Play,
    RotateCcw,
    SpellCheck,
    Terminal,
    TrendingUp,
} from 'lucide-react';

const LIS_PRESETS = [
    { id: 'classic', label: 'Classic [10,9,2,5,3,7,101,18]', nums: [10, 9, 2, 5, 3, 7, 101, 18] },
    { id: 'stair', label: 'Small Stair [3,1,8,2,5]', nums: [3, 1, 8, 2, 5] },
];

const EDIT_PRESETS = [
    {
        id: 'horse',
        label: '"HORSE" → "ROS"',
        w1: 'HORSE',
        w2: 'ROS',
        replay: ['HORSE', 'RORSE (rep H→R)', 'ROSE (del R)', 'ROS (del E)'],
    },
    {
        id: 'cat',
        label: '"CAT" → "CUT"',
        w1: 'CAT',
        w2: 'CUT',
        replay: ['CAT', 'CUT (rep A→U)'],
    },
];

const LPS_PRESETS = [
    { id: 'bbbab', label: '"BBBAB" (Mirror: "BABBB")', word: 'BBBAB' },
    { id: 'cbbd', label: '"CBBD" (Mirror: "DBBC")', word: 'CBBD' },
];

const QUICK_REF_ROWS = [
    { topic: 'LIS', rule: 'if nums[j] < nums[i] → dp[i] = max(dp[i], 1 + dp[j]), O(n²)' },
    { topic: 'Edit Distance', rule: 'Match → diag | Else 1 + min(ins: ←, del: ↑, rep: ↖), O(m×n)' },
    { topic: 'LPS (Palindrome)', rule: 'LCS(word, reverse(word)), O(n²)' },
];

function buildLisTrace(nums) {
    const n = nums.length;
    const dp = Array(n).fill(1);
    const parent = Array(n).fill(-1);
    const steps = [
        {
            dp: [...dp],
            i: 0,
            j: -1,
            grew: false,
            chain: [],
            done: false,
            line: 1,
            msg: 'Every bar starts with dp[i] = 1 (a climb of just itself).',
        },
    ];

    for (let i = 1; i < n; i += 1) {
        for (let j = 0; j < i; j += 1) {
            if (nums[j] < nums[i]) {
                const cand = 1 + dp[j];
                const grew = cand > dp[i];
                if (grew) {
                    dp[i] = cand;
                    parent[i] = j;
                }
                steps.push({
                    dp: [...dp],
                    i,
                    j,
                    grew,
                    chain: [],
                    done: false,
                    line: grew ? 4 : 3,
                    msg: grew
                        ? `NEW RECORD! ${nums[j]} < ${nums[i]} -> dp[${i}] = 1 + dp[${j}] = ${dp[i]}!`
                        : `${nums[j]} < ${nums[i]}: 1 + dp[${j}] (${cand}) <= dp[${i}] (${dp[i]}).`,
                });
            }
        }
    }

    let bestIdx = 0;
    for (let i = 1; i < n; i += 1) {
        if (dp[i] > dp[bestIdx]) bestIdx = i;
    }
    const chain = [];
    let cur = bestIdx;
    while (cur !== -1) {
        chain.unshift(cur);
        cur = parent[cur];
    }

    steps.push({
        dp: [...dp],
        i: bestIdx,
        j: -1,
        grew: true,
        chain,
        done: true,
        line: 5,
        msg: `TALLEST CLIMB = ${dp[bestIdx]}! [${chain.map((idx) => nums[idx]).join(' → ')}]`,
    });

    return steps;
}

function buildEditTrace(w1, w2) {
    const m = w1.length;
    const n = w2.length;
    const dp = Array.from({ length: m + 1 }, (_, r) =>
        Array.from({ length: n + 1 }, (__, c) => (r === 0 ? c : c === 0 ? r : 0))
    );
    const steps = [
        {
            dp: dp.map((r) => [...r]),
            i: 0,
            j: 0,
            op: 'init',
            done: false,
            line: 1,
            msg: `Base row/col filled (insert/delete cost to/from empty string).`,
        },
    ];

    for (let i = 1; i <= m; i += 1) {
        for (let j = 1; j <= n; j += 1) {
            if (w1[i - 1] === w2[j - 1]) {
                dp[i][j] = dp[i - 1][j - 1];
                steps.push({
                    dp: dp.map((r) => [...r]),
                    i,
                    j,
                    op: 'FREE',
                    done: false,
                    line: 3,
                    msg: `FREE! '${w1[i - 1]}' == '${w2[j - 1]}' -> copy diag (${dp[i][j]}), +0 edits!`,
                });
            } else {
                const del = dp[i - 1][j];
                const ins = dp[i][j - 1];
                const rep = dp[i - 1][j - 1];
                const minPrev = Math.min(del, ins, rep);
                dp[i][j] = 1 + minPrev;
                const op = minPrev === rep ? 'REP' : minPrev === del ? 'DEL' : 'INS';
                steps.push({
                    dp: dp.map((r) => [...r]),
                    i,
                    j,
                    op,
                    done: false,
                    line: 5,
                    msg: `'${w1[i - 1]}' != '${w2[j - 1]}' -> ${op} (+1) -> ${dp[i][j]} edits.`,
                });
            }
        }
    }

    steps[steps.length - 1] = {
        ...steps[steps.length - 1],
        done: true,
        line: 6,
        msg: `DONE! Minimum Edit Distance ("${w1}" → "${w2}") = ${dp[m][n]} edits!`,
    };
    return steps;
}

function buildLpsTrace(word) {
    const rev = word.split('').reverse().join('');
    const n = word.length;
    const dp = Array.from({ length: n + 1 }, () => Array(n + 1).fill(0));
    const steps = [
        {
            dp: dp.map((r) => [...r]),
            i: 0,
            j: 0,
            match: false,
            pal: '',
            done: false,
            line: 1,
            msg: `Reverse "${word}" -> "${rev}". Run LCS(word, reverse)!`,
        },
    ];

    for (let i = 1; i <= n; i += 1) {
        for (let j = 1; j <= n; j += 1) {
            const match = word[i - 1] === rev[j - 1];
            dp[i][j] = match ? 1 + dp[i - 1][j - 1] : Math.max(dp[i - 1][j], dp[i][j - 1]);
            steps.push({
                dp: dp.map((r) => [...r]),
                i,
                j,
                match,
                pal: '',
                done: false,
                line: match ? 3 : 4,
                msg: match
                    ? `MATCH! '${word[i - 1]}' == '${rev[j - 1]}' -> 1 + diag = ${dp[i][j]}`
                    : `'${word[i - 1]}' != '${rev[j - 1]}' -> max(↑, ←) = ${dp[i][j]}`,
            });
        }
    }

    let ci = n;
    let cj = n;
    const chars = [];
    while (ci > 0 && cj > 0) {
        if (word[ci - 1] === rev[cj - 1]) {
            chars.unshift(word[ci - 1]);
            ci -= 1;
            cj -= 1;
        } else if (dp[ci - 1][cj] >= dp[ci][cj - 1]) ci -= 1;
        else cj -= 1;
    }

    steps[steps.length - 1] = {
        ...steps[steps.length - 1],
        pal: chars.join(''),
        done: true,
        line: 5,
        msg: `LPS Length = ${dp[n][n]}! Mirror Palindrome: "${chars.join('')}"`,
    };
    return steps;
}

export default function DsaSequenceStringDpVisualizer() {
    const [activeTab, setActiveTab] = useState('lis');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 14.5 ready: Climb towers (LIS), transform words (Edit Distance), and mirror palindromes (LPS)!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: LIS
    const [lisPreset, setLisPreset] = useState(LIS_PRESETS[0]);
    const [lisStep, setLisStep] = useState(0);
    const [isPlayingLis, setIsPlayingLis] = useState(false);

    const lisTrace = useMemo(() => buildLisTrace(lisPreset.nums), [lisPreset]);
    const curLis = lisTrace[Math.min(lisStep, lisTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingLis) return undefined;
        const t = setTimeout(() => {
            if (lisStep < lisTrace.length - 1) {
                const next = lisStep + 1;
                setLisStep(next);
                appendTrace(lisTrace[next].msg);
            } else {
                setIsPlayingLis(false);
            }
        }, 550);
        return () => clearTimeout(t);
    }, [isPlayingLis, lisStep, lisTrace]);

    // Tab 2: Edit Distance
    const [editPreset, setEditPreset] = useState(EDIT_PRESETS[0]);
    const [editStep, setEditStep] = useState(0);
    const [isPlayingEdit, setIsPlayingEdit] = useState(false);

    const editTrace = useMemo(() => buildEditTrace(editPreset.w1, editPreset.w2), [editPreset]);
    const curEdit = editTrace[Math.min(editStep, editTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingEdit) return undefined;
        const t = setTimeout(() => {
            if (editStep < editTrace.length - 1) {
                const next = editStep + 1;
                setEditStep(next);
                appendTrace(editTrace[next].msg);
            } else {
                setIsPlayingEdit(false);
            }
        }, 450);
        return () => clearTimeout(t);
    }, [isPlayingEdit, editStep, editTrace]);

    // Tab 3: LPS
    const [lpsPreset, setLpsPreset] = useState(LPS_PRESETS[0]);
    const [lpsStep, setLpsStep] = useState(0);
    const [isPlayingLps, setIsPlayingLps] = useState(false);

    const lpsTrace = useMemo(() => buildLpsTrace(lpsPreset.word), [lpsPreset]);
    const curLps = lpsTrace[Math.min(lpsStep, lpsTrace.length - 1)];
    const revWord = lpsPreset.word.split('').reverse().join('');

    useEffect(() => {
        if (!isPlayingLps) return undefined;
        const t = setTimeout(() => {
            if (lpsStep < lpsTrace.length - 1) {
                const next = lpsStep + 1;
                setLpsStep(next);
                appendTrace(lpsTrace[next].msg);
            } else {
                setIsPlayingLps(false);
            }
        }, 400);
        return () => clearTimeout(t);
    }, [isPlayingLps, lpsStep, lpsTrace]);

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'lis') {
            return [
                'vector<int> dp(n, 1);',
                'for (int i = 1; i < n; i++)',
                '  for (int j = 0; j < i; j++)',
                '    if (nums[j] < nums[i]) dp[i] = max(dp[i], 1 + dp[j]);',
                'return *max_element(dp.begin(), dp.end());',
            ];
        }
        if (activeTab === 'edit') {
            return [
                '// dp[i][j] = min edits to turn w1[0..i) into w2[0..j)',
                'if (w1[i-1] == w2[j-1])',
                '    dp[i][j] = dp[i-1][j-1]; // FREE! +0',
                'else dp[i][j] = 1 + min({',
                '    dp[i-1][j], dp[i][j-1], dp[i-1][j-1]}); // DEL, INS, REP',
                'return dp[m][n];',
            ];
        }
        return [
            'string rev = string(s.rbegin(), s.rend());',
            '// Run LCS between s and rev:',
            'if (s[i-1] == rev[j-1]) dp[i][j] = 1 + dp[i-1][j-1];',
            'else dp[i][j] = max(dp[i-1][j], dp[i][j-1]);',
            'return dp[n][n]; // Longest Palindromic Subsequence!',
        ];
    })();

    const activeLine =
        activeTab === 'lis' ? curLis.line : activeTab === 'edit' ? curEdit.line : curLps.line;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const maxLisVal = Math.max(...lisPreset.nums);

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 14.5
                    </span>
                    {[
                        { id: 'lis', label: '1. LIS (Longest Climb)', icon: <TrendingUp className="w-3.5 h-3.5" /> },
                        { id: 'edit', label: '2. Edit Distance (Fix Word)', icon: <SpellCheck className="w-3.5 h-3.5" /> },
                        { id: 'lps', label: '3. Palindrome (Mirror Match)', icon: <FlipHorizontal className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingLis(false);
                                setIsPlayingEdit(false);
                                setIsPlayingLps(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ sequence_string_dp.cpp</span>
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
                    {activeTab === 'lis' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {LIS_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setLisPreset(p);
                                                setLisStep(0);
                                                setIsPlayingLis(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                lisPreset.id === p.id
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
                                        onClick={() => setLisStep((s) => (s >= lisTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({lisStep + 1}/{lisTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingLis((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingLis ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingLis(false);
                                            setLisStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Bar Chart */}
                            <div className="flex items-end justify-center gap-2 h-36 pt-6 pb-2">
                                {lisPreset.nums.map((val, idx) => {
                                    const hPct = Math.max(20, Math.round((Math.log(val + 2) / Math.log(maxLisVal + 2)) * 100));
                                    const isI = curLis.i === idx;
                                    const isJ = curLis.j === idx;
                                    const inChain = curLis.done && curLis.chain.includes(idx);
                                    return (
                                        <div key={idx} className="flex flex-col items-center gap-1 w-9">
                                            <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-500/20 dark:text-amber-300">
                                                dp:{curLis.dp[idx]}
                                            </span>
                                            <div
                                                style={{ height: `${hPct}%` }}
                                                className={`w-full rounded-t-md flex items-end justify-center pb-1 text-[10px] font-mono font-bold transition-all ${
                                                    inChain || (isI && curLis.grew)
                                                        ? 'bg-[#047857] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                        : isJ
                                                        ? 'bg-amber-400 text-slate-900'
                                                        : isI
                                                        ? 'bg-[#134E4A] text-white'
                                                        : 'bg-slate-300 text-slate-800 dark:bg-slate-700 dark:text-slate-100'
                                                }`}
                                            >
                                                {val}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curLis.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'edit' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {EDIT_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setEditPreset(p);
                                                setEditStep(0);
                                                setIsPlayingEdit(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                editPreset.id === p.id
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
                                        onClick={() => setEditStep((s) => (s >= editTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({editStep + 1}/{editTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingEdit((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingEdit ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingEdit(false);
                                            setEditStep(0);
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
                                            {editPreset.w2.split('').map((ch, idx) => (
                                                <th key={idx} className="p-1 border border-[#E2E8F0] dark:border-[#1E2E33] text-[#134E4A] dark:text-[#2DD4BF]">{ch}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {curEdit.dp.map((row, r) => (
                                            <tr key={r}>
                                                <td className="p-1 font-bold bg-slate-50 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] text-[#134E4A] dark:text-[#2DD4BF]">
                                                    {r === 0 ? 'Ø' : editPreset.w1[r - 1]}
                                                </td>
                                                {row.map((val, c) => {
                                                    const isCur = curEdit.i === r && curEdit.j === c;
                                                    return (
                                                        <td
                                                            key={c}
                                                            className={`p-1 border border-[#E2E8F0] dark:border-[#1E2E33] font-bold ${
                                                                isCur && curEdit.op === 'FREE'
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

                            {curEdit.done && (
                                <div className="mt-2 flex flex-wrap items-center gap-1.5 text-[11px] font-mono">
                                    <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">Replay:</span>
                                    {editPreset.replay.map((stepTxt, i) => (
                                        <span key={i} className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                            {stepTxt}
                                        </span>
                                    ))}
                                </div>
                            )}

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curEdit.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'lps' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {LPS_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setLpsPreset(p);
                                                setLpsStep(0);
                                                setIsPlayingLps(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                lpsPreset.id === p.id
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
                                        onClick={() => setLpsStep((s) => (s >= lpsTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({lpsStep + 1}/{lpsTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingLps((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingLps ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingLps(false);
                                            setLpsStep(0);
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
                                            {revWord.split('').map((ch, idx) => (
                                                <th key={idx} className="p-1 border border-[#E2E8F0] dark:border-[#1E2E33] text-amber-600 dark:text-amber-300">{ch}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {curLps.dp.map((row, r) => (
                                            <tr key={r}>
                                                <td className="p-1 font-bold bg-slate-50 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] text-[#134E4A] dark:text-[#2DD4BF]">
                                                    {r === 0 ? 'Ø' : lpsPreset.word[r - 1]}
                                                </td>
                                                {row.map((val, c) => {
                                                    const isCur = curLps.i === r && curLps.j === c;
                                                    return (
                                                        <td
                                                            key={c}
                                                            className={`p-1 border border-[#E2E8F0] dark:border-[#1E2E33] font-bold ${
                                                                isCur && curLps.match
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

                            {curLps.done && (
                                <div className="mt-2 rounded-lg border border-amber-300 bg-amber-50/70 dark:bg-amber-500/15 p-2 text-xs font-mono font-bold text-amber-800 dark:text-amber-200">
                                    Mirror Check: &quot;{curLps.pal}&quot; ↔ &quot;{curLps.pal.split('').reverse().join('')}&quot; (Identical!)
                                </div>
                            )}

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curLps.msg}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Pattern</th>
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
