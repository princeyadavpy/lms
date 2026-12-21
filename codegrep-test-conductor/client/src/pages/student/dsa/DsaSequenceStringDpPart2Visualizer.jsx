import React, { useEffect, useMemo, useState } from 'react';
import {
    Check,
    Copy,
    Layers,
    Pause,
    Play,
    RotateCcw,
    Scissors,
    Sparkles,
    Terminal,
} from 'lucide-react';

const SUBSTR_PRESETS = [
    { id: 'ababc', label: '"ABABC" vs "BABCA"', s1: 'ABABC', s2: 'BABCA' },
    { id: 'xyzab', label: '"XYZAB" vs "PQRAB"', s1: 'XYZAB', s2: 'PQRAB' },
];

const WB_PRESETS = [
    { id: 'leet', label: 'Valid: "leetcode"', s: 'leetcode', dict: ['leet', 'code'] },
    { id: 'cats', label: 'Trap: "catsandog"', s: 'catsandog', dict: ['cats', 'dog', 'sand', 'and', 'cat'] },
];

const DISTINCT_PRESETS = [
    {
        id: 'rabbit',
        label: '"rabbbit" → "rabbit"',
        s: 'rabbbit',
        t: 'rabbit',
        waysSample: ['ra[bb]it (drop 3rd b)', 'rab[b]it (drop 2nd b)', 'ra[b]bit (drop 1st b)'],
    },
    {
        id: 'bag',
        label: '"babgbag" → "bag"',
        s: 'babgbag',
        t: 'bag',
        waysSample: ['ba_g___', 'ba____g', 'b____ag', '__b__ag', '____bag'],
    },
];

const QUICK_REF_ROWS = [
    { topic: 'Longest Common Substring', rule: 'Match → 1 + diag | Mismatch → 0 (reset streak!)' },
    { topic: 'Word Break', rule: 'dp[i] = true if any dp[j] && dict.has(s[j..i])' },
    { topic: 'Distinct Subsequences', rule: 'Match → diag + up | Else → up' },
    { topic: 'Complexity', rule: 'Time: O(m × n) / O(n²)' },
];

function buildSubstringTrace(s1, s2) {
    const m = s1.length;
    const n = s2.length;
    const dp = Array.from({ length: m + 1 }, () => Array(n + 1).fill(0));
    let bestMax = 0;
    let bestEnd = 0;
    const steps = [
        {
            dp: dp.map((r) => [...r]),
            i: 0,
            j: 0,
            match: false,
            bestMax: 0,
            bestStr: '',
            done: false,
            line: 1,
            msg: `Compare "${s1}" vs "${s2}". Mismatch resets streak to 0!`,
        },
    ];

    for (let i = 1; i <= m; i += 1) {
        for (let j = 1; j <= n; j += 1) {
            const match = s1[i - 1] === s2[j - 1];
            if (match) {
                dp[i][j] = 1 + dp[i - 1][j - 1];
                if (dp[i][j] > bestMax) {
                    bestMax = dp[i][j];
                    bestEnd = i;
                }
            } else {
                dp[i][j] = 0;
            }
            steps.push({
                dp: dp.map((r) => [...r]),
                i,
                j,
                match,
                bestMax,
                bestStr: s1.slice(bestEnd - bestMax, bestEnd),
                done: false,
                line: match ? 3 : 4,
                msg: match
                    ? `MATCH! '${s1[i - 1]}' == '${s2[j - 1]}' -> streak = ${dp[i][j]} (Best = ${bestMax})`
                    : `STREAK BROKEN → 0 ('${s1[i - 1]}' != '${s2[j - 1]}')`,
            });
        }
    }

    steps[steps.length - 1] = {
        ...steps[steps.length - 1],
        done: true,
        line: 5,
        msg: `Longest Common Substring = ${bestMax} ("${s1.slice(bestEnd - bestMax, bestEnd)}")!`,
    };
    return steps;
}

function buildWordBreakTrace(s, dict) {
    const n = s.length;
    const dp = Array(n + 1).fill(false);
    dp[0] = true;
    const cuts = [];
    const steps = [
        {
            dp: [...dp],
            i: 0,
            cuts: [],
            matchedWord: null,
            done: false,
            line: 2,
            msg: `dp[0] = TRUE. Dictionary: [${dict.join(', ')}].`,
        },
    ];

    for (let i = 1; i <= n; i += 1) {
        let matchedWord = null;
        for (let j = 0; j < i; j += 1) {
            const sub = s.slice(j, i);
            if (dp[j] && dict.includes(sub)) {
                dp[i] = true;
                matchedWord = sub;
                cuts.push(i);
                break;
            }
        }
        steps.push({
            dp: [...dp],
            i,
            cuts: [...cuts],
            matchedWord,
            done: false,
            line: matchedWord ? 4 : 3,
            msg: matchedWord
                ? `SCISSOR CUT at ${i}! "${matchedWord}" ✓ in dict -> dp[${i}] = TRUE!`
                : `dp[${i}] = FALSE (no valid dict word ending at index ${i}).`,
        });
    }

    steps[steps.length - 1] = {
        ...steps[steps.length - 1],
        done: true,
        line: 5,
        msg: dp[n]
            ? `TRUE! "${s}" can be cleanly sliced into dictionary words!`
            : `FALSE! "${s}" cannot be completely sliced by the dictionary.`,
    };
    return steps;
}

function buildDistinctTrace(s, t) {
    const m = s.length;
    const n = t.length;
    const dp = Array.from({ length: m + 1 }, (_, r) =>
        Array.from({ length: n + 1 }, (__, c) => (c === 0 && r >= 0 ? 1 : 0))
    );
    const steps = [
        {
            dp: dp.map((r) => [...r]),
            i: 0,
            j: 0,
            match: false,
            done: false,
            line: 1,
            msg: `Col 0 is all 1 (1 way to spell empty target "").`,
        },
    ];

    for (let i = 1; i <= m; i += 1) {
        for (let j = 1; j <= n; j += 1) {
            const match = s[i - 1] === t[j - 1];
            dp[i][j] = match ? dp[i - 1][j - 1] + dp[i - 1][j] : dp[i - 1][j];
            steps.push({
                dp: dp.map((r) => [...r]),
                i,
                j,
                match,
                done: false,
                line: match ? 3 : 4,
                msg: match
                    ? `MATCH '${s[i - 1]}': USE (${dp[i - 1][j - 1]}) + SKIP (${dp[i - 1][j]}) = ${dp[i][j]} ways!`
                    : `'${s[i - 1]}' != '${t[j - 1]}': SKIP -> ${dp[i][j]} ways.`,
            });
        }
    }

    steps[steps.length - 1] = {
        ...steps[steps.length - 1],
        done: true,
        line: 5,
        msg: `DONE! Total Distinct Ways ("${s}" → "${t}") = ${dp[m][n]}!`,
    };
    return steps;
}

export default function DsaSequenceStringDpPart2Visualizer() {
    const [activeTab, setActiveTab] = useState('substring');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 14.6 ready: Keep streaks alive (Substring), slice words (Word Break), and count ways (Distinct)!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: Longest Common Substring
    const [subPreset, setSubPreset] = useState(SUBSTR_PRESETS[0]);
    const [subStep, setSubStep] = useState(0);
    const [isPlayingSub, setIsPlayingSub] = useState(false);

    const subTrace = useMemo(() => buildSubstringTrace(subPreset.s1, subPreset.s2), [subPreset]);
    const curSub = subTrace[Math.min(subStep, subTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingSub) return undefined;
        const t = setTimeout(() => {
            if (subStep < subTrace.length - 1) {
                const next = subStep + 1;
                setSubStep(next);
                appendTrace(subTrace[next].msg);
            } else {
                setIsPlayingSub(false);
            }
        }, 420);
        return () => clearTimeout(t);
    }, [isPlayingSub, subStep, subTrace]);

    // Tab 2: Word Break
    const [wbPreset, setWbPreset] = useState(WB_PRESETS[0]);
    const [wbStep, setWbStep] = useState(0);
    const [isPlayingWb, setIsPlayingWb] = useState(false);

    const wbTrace = useMemo(() => buildWordBreakTrace(wbPreset.s, wbPreset.dict), [wbPreset]);
    const curWb = wbTrace[Math.min(wbStep, wbTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingWb) return undefined;
        const t = setTimeout(() => {
            if (wbStep < wbTrace.length - 1) {
                const next = wbStep + 1;
                setWbStep(next);
                appendTrace(wbTrace[next].msg);
            } else {
                setIsPlayingWb(false);
            }
        }, 700);
        return () => clearTimeout(t);
    }, [isPlayingWb, wbStep, wbTrace]);

    // Tab 3: Distinct Subsequences
    const [distPreset, setDistPreset] = useState(DISTINCT_PRESETS[0]);
    const [distStep, setDistStep] = useState(0);
    const [isPlayingDist, setIsPlayingDist] = useState(false);

    const distTrace = useMemo(() => buildDistinctTrace(distPreset.s, distPreset.t), [distPreset]);
    const curDist = distTrace[Math.min(distStep, distTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingDist) return undefined;
        const t = setTimeout(() => {
            if (distStep < distTrace.length - 1) {
                const next = distStep + 1;
                setDistStep(next);
                appendTrace(distTrace[next].msg);
            } else {
                setIsPlayingDist(false);
            }
        }, 380);
        return () => clearTimeout(t);
    }, [isPlayingDist, distStep, distTrace]);

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'substring') {
            return [
                'int bestMax = 0;',
                'for (int i = 1; i <= m; i++) for (int j = 1; j <= n; j++) {',
                '    if (s1[i-1] == s2[j-1]) { dp[i][j] = 1 + dp[i-1][j-1]; bestMax = max(bestMax, dp[i][j]); }',
                '    else dp[i][j] = 0; // Streak broken -> reset!',
                '} return bestMax;',
            ];
        }
        if (activeTab === 'wordbreak') {
            return [
                'vector<bool> dp(n + 1, false);',
                'dp[0] = true; // Empty string is valid',
                'for (int i = 1; i <= n; i++) for (int j = 0; j < i; j++)',
                '    if (dp[j] && dict.count(s.substr(j, i - j))) { dp[i] = true; break; }',
                'return dp[n];',
            ];
        }
        return [
            'for (int i = 0; i <= m; i++) dp[i][0] = 1;',
            'for (int i = 1; i <= m; i++) for (int j = 1; j <= n; j++)',
            '    if (s[i-1] == t[j-1]) dp[i][j] = dp[i-1][j-1] + dp[i-1][j]; // Use + Skip',
            '    else dp[i][j] = dp[i-1][j]; // Skip only',
            'return dp[m][n];',
        ];
    })();

    const activeLine =
        activeTab === 'substring' ? curSub.line : activeTab === 'wordbreak' ? curWb.line : curDist.line;
    const isErrorLine = activeTab === 'substring' && !curSub.match && curSub.i > 0;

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
                        MODULE 14.6
                    </span>
                    {[
                        { id: 'substring', label: '1. Common Substring (Streak)', icon: <Sparkles className="w-3.5 h-3.5" /> },
                        { id: 'wordbreak', label: '2. Word Break (Slice It!)', icon: <Scissors className="w-3.5 h-3.5" /> },
                        { id: 'distinct', label: '3. Distinct Subseq (Count Ways)', icon: <Layers className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingSub(false);
                                setIsPlayingWb(false);
                                setIsPlayingDist(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ sequence_string_dp_2.cpp</span>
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
                    {activeTab === 'substring' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {SUBSTR_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setSubPreset(p);
                                                setSubStep(0);
                                                setIsPlayingSub(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                subPreset.id === p.id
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
                                        onClick={() => setSubStep((s) => (s >= subTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({subStep + 1}/{subTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingSub((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingSub ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingSub(false);
                                            setSubStep(0);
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
                                            {subPreset.s2.split('').map((ch, idx) => (
                                                <th key={idx} className="p-1 border border-[#E2E8F0] dark:border-[#1E2E33] text-[#134E4A] dark:text-[#2DD4BF]">{ch}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {curSub.dp.map((row, r) => (
                                            <tr key={r}>
                                                <td className="p-1 font-bold bg-slate-50 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] text-[#134E4A] dark:text-[#2DD4BF]">
                                                    {r === 0 ? 'Ø' : subPreset.s1[r - 1]}
                                                </td>
                                                {row.map((val, c) => {
                                                    const isCur = curSub.i === r && curSub.j === c;
                                                    return (
                                                        <td
                                                            key={c}
                                                            className={`p-1 border border-[#E2E8F0] dark:border-[#1E2E33] font-bold ${
                                                                isCur && curSub.match
                                                                    ? 'bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                                    : isCur
                                                                    ? 'bg-rose-50 text-rose-700 dark:bg-rose-500/20 dark:text-rose-300'
                                                                    : val > 0
                                                                    ? 'text-[#047857] dark:text-[#2DD4BF]'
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
                                Best Streak: {curSub.bestMax} | {curSub.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'wordbreak' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {WB_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setWbPreset(p);
                                                setWbStep(0);
                                                setIsPlayingWb(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                wbPreset.id === p.id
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
                                        onClick={() => setWbStep((s) => (s >= wbTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({wbStep + 1}/{wbTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingWb((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingWb ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingWb(false);
                                            setWbStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-mono mb-2">
                                <span className="text-[#475569] dark:text-[#94A3B8]">Dict:</span>
                                {wbPreset.dict.map((w) => (
                                    <span
                                        key={w}
                                        className={`px-2 py-0.5 rounded border font-bold ${
                                            curWb.matchedWord === w
                                                ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                : 'bg-slate-50 border-[#E2E8F0] dark:bg-[#0D181B] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        &quot;{w}&quot;
                                    </span>
                                ))}
                            </div>

                            {/* Letter Boxes + dp[0..n] Strip */}
                            <div className="flex flex-wrap gap-1 justify-center my-3">
                                {wbPreset.s.split('').map((ch, idx) => (
                                    <div key={idx} className="flex items-center">
                                        <div className="w-8 h-9 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] flex flex-col items-center justify-center font-mono">
                                            <span className="text-xs font-bold">{ch}</span>
                                            <span className={`text-[9px] font-bold ${curWb.dp[idx + 1] ? 'text-[#047857] dark:text-[#2DD4BF]' : 'text-slate-400'}`}>
                                                {curWb.dp[idx + 1] ? 'T' : 'F'}
                                            </span>
                                        </div>
                                        {curWb.cuts.includes(idx + 1) && (
                                            <span className="mx-0.5 text-[#047857] dark:text-[#2DD4BF] font-bold text-xs">✂</span>
                                        )}
                                    </div>
                                ))}
                            </div>

                            <div
                                className={`mt-2 rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curWb.done && !curWb.dp[wbPreset.s.length]
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {curWb.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'distinct' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {DISTINCT_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setDistPreset(p);
                                                setDistStep(0);
                                                setIsPlayingDist(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                distPreset.id === p.id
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
                                        onClick={() => setDistStep((s) => (s >= distTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({distStep + 1}/{distTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingDist((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingDist ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingDist(false);
                                            setDistStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="overflow-x-auto my-1">
                                <table className="w-full text-center text-[10.5px] font-mono border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    <thead>
                                        <tr className="bg-slate-50 dark:bg-[#0D181B]">
                                            <th className="p-1 border border-[#E2E8F0] dark:border-[#1E2E33]"></th>
                                            <th className="p-1 border border-[#E2E8F0] dark:border-[#1E2E33]">Ø</th>
                                            {distPreset.t.split('').map((ch, idx) => (
                                                <th key={idx} className="p-1 border border-[#E2E8F0] dark:border-[#1E2E33] text-[#134E4A] dark:text-[#2DD4BF]">{ch}</th>
                                            ))}
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {curDist.dp.map((row, r) => (
                                            <tr key={r}>
                                                <td className="p-1 font-bold bg-slate-50 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] text-[#134E4A] dark:text-[#2DD4BF]">
                                                    {r === 0 ? 'Ø' : distPreset.s[r - 1]}
                                                </td>
                                                {row.map((val, c) => {
                                                    const isCur = curDist.i === r && curDist.j === c;
                                                    return (
                                                        <td
                                                            key={c}
                                                            className={`p-1 border border-[#E2E8F0] dark:border-[#1E2E33] font-bold ${
                                                                isCur && curDist.match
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

                            {curDist.done && (
                                <div className="mt-2 flex flex-wrap gap-1.5 items-center text-[11px] font-mono">
                                    <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">Sample Ways:</span>
                                    {distPreset.waysSample.map((w, i) => (
                                        <span key={i} className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                            {w}
                                        </span>
                                    ))}
                                </div>
                            )}

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curDist.msg}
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
