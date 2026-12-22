import React, { useEffect, useMemo, useState } from 'react';
import {
    ArrowRightLeft,
    Check,
    Copy,
    Layers,
    Maximize2,
    Pause,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const BASE_WORD = 'ABCDE';
const SUB_PRESETS = [
    { label: '"BCD"', indices: [1, 2, 3] },
    { label: '"ACE"', indices: [0, 2, 4] },
    { label: '"AE"', indices: [0, 4] },
    { label: '"EC"', indices: [4, 2] },
];

const TWO_PTR_PRESETS = [
    { id: 'valid', label: 'Valid: "ace" in "abcde"', s: 'ace', t: 'abcde' },
    { id: 'trap', label: 'Trap: "aec" in "abcde"', s: 'aec', t: 'abcde' },
];

const UNIQUE_PRESETS = [
    { id: 'abc', label: '"abcabcbb" (3)', word: 'abcabcbb' },
    { id: 'bbb', label: '"bbbbb" (1)', word: 'bbbbb' },
    { id: 'pww', label: '"pwwkew" (3)', word: 'pwwkew' },
];

const QUICK_REF_ROWS = [
    { topic: 'Substring vs Subseq', rule: 'Substring: Must be touching (contiguous) | Subsequence: Can skip, keep order!' },
    { topic: 'Is Subsequence', rule: 'Two pointers i, j → O(n) Time, O(1) Space' },
    { topic: 'Longest Unique', rule: 'Sliding Window + lastSeen[] map → O(n) Time, O(min(n, charset)) Space' },
];

function buildTwoPtrTrace(s, t) {
    let i = 0;
    let j = 0;
    const matchedJ = [];
    const steps = [
        {
            i: 0,
            j: 0,
            matchedJ: [],
            status: 'walking',
            line: 1,
            msg: `Start i=0 on "${s}", j=0 on "${t}".`,
        },
    ];

    while (i < s.length && j < t.length) {
        if (s[i] === t[j]) {
            matchedJ.push(j);
            steps.push({
                i,
                j,
                matchedJ: [...matchedJ],
                status: 'match',
                line: 3,
                msg: `MATCH! s[${i}] ('${s[i]}') == t[${j}] ('${t[j]}') -> move both i & j!`,
            });
            i += 1;
            j += 1;
        } else {
            steps.push({
                i,
                j,
                matchedJ: [...matchedJ],
                status: 'skip',
                line: 4,
                msg: `s[${i}] ('${s[i]}') != t[${j}] ('${t[j]}') -> skip t[${j}], move j++`,
            });
            j += 1;
        }
    }

    const ok = i === s.length;
    steps.push({
        i,
        j,
        matchedJ: [...matchedJ],
        status: ok ? 'ok' : 'fail',
        line: 5,
        msg: ok
            ? `TRUE! Matched all ${s.length} chars of "${s}" in order!`
            : `FALSE! t ran out at j=${j} while still waiting for '${s[i]}'!`,
    });

    return steps;
}

function buildUniqueTrace(word) {
    const lastSeen = {};
    let left = 0;
    let bestLen = 0;
    let bestSlice = '';
    const steps = [
        {
            left: 0,
            right: -1,
            lastSeen: {},
            bestLen: 0,
            bestSlice: '',
            dup: false,
            line: 1,
            msg: `Start window [0..-1] on "${word}".`,
        },
    ];

    for (let right = 0; right < word.length; right += 1) {
        const ch = word[right];
        let dup = false;
        if (ch in lastSeen && lastSeen[ch] >= left) {
            dup = true;
            const prevIdx = lastSeen[ch];
            left = prevIdx + 1;
            steps.push({
                left,
                right,
                lastSeen: { ...lastSeen, [ch]: right },
                bestLen,
                bestSlice,
                dup: true,
                line: 3,
                msg: `DUPLICATE '${ch}' (was at ${prevIdx})! Snap left -> ${left}.`,
            });
        }
        lastSeen[ch] = right;
        const winLen = right - left + 1;
        if (winLen > bestLen) {
            bestLen = winLen;
            bestSlice = word.slice(left, right + 1);
        }
        if (!dup) {
            steps.push({
                left,
                right,
                lastSeen: { ...lastSeen },
                bestLen,
                bestSlice,
                dup: false,
                line: 5,
                msg: `Expand right=${right} ('${ch}'): window "${word.slice(left, right + 1)}" (len ${winLen}), Best = "${bestSlice}" (${bestLen}).`,
            });
        }
    }
    return steps;
}

export default function DsaStringSubseqUniqueVisualizer() {
    const [activeTab, setActiveTab] = useState('subseq');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 3.13 ready: Test substrings vs subsequences, chase with two pointers, and stretch unique windows!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: Substring vs Subsequence
    const [pickedIndices, setPickedIndices] = useState([0, 2, 4]); // "ACE"

    const toggleTile = (idx) => {
        setPickedIndices((prev) =>
            prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx]
        );
    };

    const pickedWord = pickedIndices.map((i) => BASE_WORD[i]).join('');
    const subseqVerdict = useMemo(() => {
        if (pickedIndices.length === 0) return { tone: 'info', text: 'Click letters above to build a selection!' };
        const inOrder = pickedIndices.every((v, i) => i === 0 || v > pickedIndices[i - 1]);
        if (!inOrder) return { tone: 'err', text: `NEITHER (Wrong Order!): "${pickedWord}" goes backwards!` };
        const touching = pickedIndices.every((v, i) => i === 0 || v === pickedIndices[i - 1] + 1);
        if (touching) return { tone: 'ok', text: `SUBSTRING & SUBSEQUENCE! "${pickedWord}" is contiguous & in order!` };
        return { tone: 'warn', text: `SUBSEQUENCE ONLY (Gap!): "${pickedWord}" skips letters, keeps order!` };
    }, [pickedIndices, pickedWord]);

    // Tab 2: Is Subsequence (Two Pointers)
    const [tpS, setTpS] = useState('ace');
    const [tpT, setTpT] = useState('abcde');
    const [tpStep, setTpStep] = useState(0);
    const [isPlayingTp, setIsPlayingTp] = useState(false);

    const tpTrace = useMemo(() => buildTwoPtrTrace(tpS, tpT), [tpS, tpT]);
    const curTp = tpTrace[Math.min(tpStep, tpTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingTp) return undefined;
        const t = setTimeout(() => {
            if (tpStep < tpTrace.length - 1) {
                const next = tpStep + 1;
                setTpStep(next);
                appendTrace(tpTrace[next].msg);
            } else {
                setIsPlayingTp(false);
            }
        }, 800);
        return () => clearTimeout(t);
    }, [isPlayingTp, tpStep, tpTrace]);

    // Tab 3: Longest Unique Substring
    const [uniqWord, setUniqWord] = useState('abcabcbb');
    const [uniqStep, setUniqStep] = useState(0);
    const [isPlayingUniq, setIsPlayingUniq] = useState(false);

    const uniqTrace = useMemo(() => buildUniqueTrace(uniqWord), [uniqWord]);
    const curUniq = uniqTrace[Math.min(uniqStep, uniqTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingUniq) return undefined;
        const t = setTimeout(() => {
            if (uniqStep < uniqTrace.length - 1) {
                const next = uniqStep + 1;
                setUniqStep(next);
                appendTrace(uniqTrace[next].msg);
            } else {
                setIsPlayingUniq(false);
            }
        }, 750);
        return () => clearTimeout(t);
    }, [isPlayingUniq, uniqStep, uniqTrace]);

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'subseq') {
            return [
                '// Substring: contiguous slice s.substr(start, len)',
                '// Subsequence: keep relative order, skipping allowed!',
                'int totalSubstrings = n * (n + 1) / 2;',
                'long long totalSubsequences = (1LL << n); // 2^n',
            ];
        }
        if (activeTab === 'twoptr') {
            return [
                'bool isSubsequence(string s, string t) {',
                '    int i = 0, j = 0;',
                '    while (i < s.size() && j < t.size()) {',
                '        if (s[i] == t[j]) i++; // Match!',
                '        j++; }',
                '    return i == s.size();',
                '}',
            ];
        }
        return [
            'int left = 0, best = 0; unordered_map<char,int> seen;',
            'for (int right = 0; right < s.size(); right++) {',
            '    if (seen.count(s[right]) && seen[s[right]] >= left)',
            '        left = seen[s[right]] + 1; // Jump past twin!',
            '    seen[s[right]] = right;',
            '    best = max(best, right - left + 1);',
            '}',
        ];
    })();

    const activeLine =
        activeTab === 'subseq'
            ? subseqVerdict.tone === 'ok'
                ? 1
                : 2
            : activeTab === 'twoptr'
            ? curTp.line
            : curUniq.line;

    const isErrorLine =
        (activeTab === 'subseq' && subseqVerdict.tone === 'err') ||
        (activeTab === 'twoptr' && curTp.status === 'fail') ||
        (activeTab === 'unique' && curUniq.dup);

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
                        MODULE 3.13
                    </span>
                    {[
                        { id: 'subseq', label: '1. Substring vs. Subsequence', icon: <Layers className="w-3.5 h-3.5" /> },
                        { id: 'twoptr', label: '2. Is Subsequence (Two Pointers)', icon: <ArrowRightLeft className="w-3.5 h-3.5" /> },
                        { id: 'unique', label: '3. Longest Unique Substring', icon: <Maximize2 className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingTp(false);
                                setIsPlayingUniq(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ string_subseq_unique.cpp</span>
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
                    {activeTab === 'subseq' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {SUB_PRESETS.map((p) => (
                                        <button
                                            key={p.label}
                                            type="button"
                                            onClick={() => setPickedIndices(p.indices)}
                                            className="px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-100 dark:bg-[#0D181B]"
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setPickedIndices([])}
                                    className="px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    Clear Selection
                                </button>
                            </div>

                            {/* Clickable Letter Tiles */}
                            <div className="flex justify-center gap-2.5 my-3">
                                {BASE_WORD.split('').map((ch, idx) => {
                                    const orderPos = pickedIndices.indexOf(idx);
                                    const isSel = orderPos !== -1;
                                    return (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => toggleTile(idx)}
                                            className={`w-12 h-14 rounded-xl border-2 font-mono flex flex-col items-center justify-center transition-all cursor-pointer ${
                                                isSel
                                                    ? 'border-[#2DD4BF] bg-[#047857] text-white dark:bg-[#2DD4BF] dark:text-[#091315] scale-105'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            <span className="text-base font-bold">{ch}</span>
                                            <span className="text-[9.5px] opacity-80">
                                                {isSel ? `#${orderPos + 1}` : `idx ${idx}`}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono mb-2">
                                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    Subsequence Count: 2^5 = 32
                                </span>
                                <span className="px-2 py-0.5 rounded bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    Substring Count: 5×6/2 = 15
                                </span>
                            </div>

                            <div
                                className={`rounded-lg border p-2 text-xs font-mono font-bold ${
                                    subseqVerdict.tone === 'err'
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : subseqVerdict.tone === 'warn'
                                        ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {subseqVerdict.text}
                            </div>
                        </div>
                    )}

                    {activeTab === 'twoptr' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {TWO_PTR_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setTpS(p.s);
                                                setTpT(p.t);
                                                setTpStep(0);
                                                setIsPlayingTp(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                tpS === p.s && tpT === p.t
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                    <input
                                        type="text"
                                        value={tpS}
                                        onChange={(e) => {
                                            setTpS(e.target.value.slice(0, 6));
                                            setTpStep(0);
                                            setIsPlayingTp(false);
                                        }}
                                        className="w-14 px-1.5 py-1 rounded-lg text-[11px] font-mono border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                        aria-label="Target s"
                                    />
                                    <input
                                        type="text"
                                        value={tpT}
                                        onChange={(e) => {
                                            setTpT(e.target.value.slice(0, 10));
                                            setTpStep(0);
                                            setIsPlayingTp(false);
                                        }}
                                        className="w-20 px-1.5 py-1 rounded-lg text-[11px] font-mono border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                        aria-label="Source t"
                                    />
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setTpStep((s) => (s >= tpTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({tpStep + 1}/{tpTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingTp((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingTp ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingTp(false);
                                            setTpStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Two-Row Pointer Chase */}
                            <div className="space-y-2 my-3 font-mono">
                                <div className="flex items-center justify-center gap-1.5">
                                    <span className="w-8 text-xs font-bold text-[#475569] dark:text-[#94A3B8]">s:</span>
                                    {tpS.split('').map((ch, idx) => (
                                        <div
                                            key={idx}
                                            className={`w-9 h-10 rounded-lg border-2 flex flex-col items-center justify-center ${
                                                idx < curTp.i
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : idx === curTp.i
                                                    ? 'border-[#2DD4BF] bg-amber-50 text-amber-900 dark:bg-amber-500/20 dark:text-amber-200'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            <span className="text-xs font-bold">{ch}</span>
                                            <span className="text-[8.5px]">{idx === curTp.i ? 'i' : idx}</span>
                                        </div>
                                    ))}
                                </div>
                                <div className="flex items-center justify-center gap-1.5">
                                    <span className="w-8 text-xs font-bold text-[#475569] dark:text-[#94A3B8]">t:</span>
                                    {tpT.split('').map((ch, idx) => (
                                        <div
                                            key={idx}
                                            className={`w-9 h-10 rounded-lg border-2 flex flex-col items-center justify-center ${
                                                curTp.matchedJ.includes(idx)
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : idx === curTp.j
                                                    ? 'border-[#2DD4BF] bg-teal-50 text-teal-900 dark:bg-[#134E4A] dark:text-white'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            <span className="text-xs font-bold">{ch}</span>
                                            <span className="text-[8.5px]">{idx === curTp.j ? 'j' : idx}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            <div
                                className={`rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curTp.status === 'fail'
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {curTp.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'unique' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {UNIQUE_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setUniqWord(p.word);
                                                setUniqStep(0);
                                                setIsPlayingUniq(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                uniqWord === p.word
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                    <input
                                        type="text"
                                        value={uniqWord}
                                        onChange={(e) => {
                                            const v = e.target.value.replace(/\s+/g, '').slice(0, 10) || 'a';
                                            setUniqWord(v);
                                            setUniqStep(0);
                                            setIsPlayingUniq(false);
                                        }}
                                        className="w-20 px-1.5 py-1 rounded-lg text-[11px] font-mono border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                        aria-label="Custom word"
                                    />
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setUniqStep((s) => (s >= uniqTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({uniqStep + 1}/{uniqTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingUniq((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingUniq ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingUniq(false);
                                            setUniqStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* Stretchy Window Character Tiles */}
                            <div className="flex flex-wrap justify-center gap-1.5 my-3 font-mono">
                                {uniqWord.split('').map((ch, idx) => {
                                    const inWin = idx >= curUniq.left && idx <= curUniq.right;
                                    const isR = idx === curUniq.right;
                                    return (
                                        <div
                                            key={idx}
                                            className={`w-9 h-12 rounded-lg border-2 flex flex-col items-center justify-center transition-all ${
                                                isR && curUniq.dup
                                                    ? 'border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200'
                                                    : inWin
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] opacity-55'
                                            }`}
                                        >
                                            <span className="text-sm font-bold">{ch}</span>
                                            <span className="text-[8.5px]">
                                                {idx === curUniq.left && idx === curUniq.right
                                                    ? 'L/R'
                                                    : idx === curUniq.left
                                                    ? 'L'
                                                    : idx === curUniq.right
                                                    ? 'R'
                                                    : idx}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* lastSeen Map Strip */}
                            <div className="flex flex-wrap items-center gap-1.5 mb-2 text-[11px] font-mono">
                                <span className="text-[#475569] dark:text-[#94A3B8]">lastSeen[]:</span>
                                {Object.entries(curUniq.lastSeen).map(([k, v]) => (
                                    <span key={k} className="px-1.5 py-0.5 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]">
                                        {k}→{v}
                                    </span>
                                ))}
                            </div>

                            <div
                                className={`rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curUniq.dup
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {curUniq.msg}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Concept</th>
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
