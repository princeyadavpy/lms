import React, { useState, useEffect, useMemo } from 'react';
import { highlightCodeLine } from '../../../utils/highlightCodeLine';
import {
    ArrowLeftRight,
    Check,
    CheckCircle2,
    ChevronRight,
    Copy,
    HelpCircle,
    Pause,
    Play,
    RotateCcw,
    Scissors,
    Search,
    SkipBack,
    SkipForward,
    Sparkles,
    Terminal,
    Type,
    XCircle
} from 'lucide-react';

const PATTERN_TEXT = 'ABABDABACDABABCABAB';
const PATTERN_TARGET = 'ABABC';

const LANG_OPTIONS = [
    { id: 'cpp', label: 'C++' },
    { id: 'python', label: 'Python' },
    { id: 'js', label: 'JavaScript' }
];

const STRING_SNIPPETS = {
    cpp: [
        { tag: 'ascii', text: "if (ch >= 'A' && ch <= 'Z') ch = ch + 32; // ASCII +32" },
        { tag: 'reverse', text: 'int L = 0, R = s.size() - 1; while (L < R) swap(s[L++], s[R--]);' },
        { tag: 'palindrome', text: 'if (tolower(s[L]) != tolower(s[R])) return false; // Early exit' },
        { tag: 'anagram', text: "freq[a[i] - 'a']++; freq[b[i] - 'a']--; // O(N) freq[26]" },
        { tag: 'substr', text: 'string slice = s.substr(start, len); // Contiguous slice' }
    ],
    python: [
        { tag: 'ascii', text: "if 'A' <= ch <= 'Z': ch = chr(ord(ch) + 32)  # ASCII +32" },
        { tag: 'reverse', text: 'L, R = 0, len(s) - 1\nwhile L < R: s[L], s[R] = s[R], s[L]; L += 1; R -= 1' },
        { tag: 'palindrome', text: 'if s[L].lower() != s[R].lower(): return False  # Early exit' },
        { tag: 'anagram', text: "freq[ord(a[i]) - 97] += 1; freq[ord(b[i]) - 97] -= 1  # O(N)" },
        { tag: 'substr', text: 'slice_str = s[start : start + length]  # Contiguous slice' }
    ],
    js: [
        { tag: 'ascii', text: "if (ch >= 'A' && ch <= 'Z') ch = String.fromCharCode(ch.charCodeAt(0) + 32);" },
        { tag: 'reverse', text: 'let L = 0, R = s.length - 1; while (L < R) { [s[L], s[R]] = [s[R], s[L]]; L++; R--; }' },
        { tag: 'palindrome', text: 'if (s[L].toLowerCase() !== s[R].toLowerCase()) return false;' },
        { tag: 'anagram', text: "freq[a.charCodeAt(i) - 97]++; freq[b.charCodeAt(i) - 97]--; // O(N)" },
        { tag: 'substr', text: 'const slice = s.slice(start, start + len); // Contiguous slice' }
    ]
};

const CODE_LOOKUP_ROWS = [
    {
        code: "if (ch >= 'A' && ch <= 'Z') ch = ch + 32;",
        meaning: 'ASCII uppercase-to-lowercase conversion (32 apart!).'
    },
    {
        code: 'int L = 0, R = s.size() - 1; while (L < R) swap(s[L++], s[R--]);',
        meaning: 'Two-pointer O(1) space in-place string reversal.'
    },
    {
        code: 'if (tolower(s[L]) != tolower(s[R])) return false;',
        meaning: 'Early-exit palindrome check halting at first mismatch.'
    },
    {
        code: "freq[a[i] - 'a']++; freq[b[i] - 'a']--;",
        meaning: 'O(N) frequency-array anagram check (all zeros = anagram).'
    },
    {
        code: 's.substr(start, len)',
        meaning: 'Contiguous substring extraction.'
    }
];

const QUIZ_QUESTIONS = [
    {
        question: 'In ASCII, what is the difference between lowercase \'a\' (97) and uppercase \'A\' (65)?',
        options: [
            '26',
            '32 (so adding 32 converts uppercase to lowercase!)',
            '48'
        ],
        correctIdx: 1,
        explanation: "'a' (97) - 'A' (65) = 32. Adding 32 flips any 'A'..'Z' into 'a'..'z'!"
    },
    {
        question: 'Why is Two-Pointer Reversal `swap(s[L++], s[R--])` preferred over building a new reversed string?',
        options: [
            'It uses O(1) extra auxiliary memory instead of O(N)',
            'It runs in O(log N) time',
            'It automatically sorts the characters'
        ],
        correctIdx: 0,
        explanation: 'Swapping in-place with just two integer indices L and R takes O(N) time and O(1) extra space!'
    },
    {
        question: 'What is the difference between a Substring and a Subsequence of "ABCDEF"?',
        options: [
            'A Substring MUST be contiguous (e.g. "BCD"), whereas a Subsequence can skip characters while keeping order (e.g. "ACE")',
            'They mean the exact same thing',
            'A Subsequence must be contiguous'
        ],
        correctIdx: 0,
        explanation: 'Substrings are unbroken slices; subsequences preserve left-to-right order without requiring adjacency.'
    }
];

function JargonTip({ term, meaning }) {
    const [open, setOpen] = useState(false);
    return (
        <span className="relative inline-flex items-center">
            <button
                type="button"
                onClick={() => setOpen(v => !v)}
                onMouseEnter={() => setOpen(true)}
                onMouseLeave={() => setOpen(false)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-[#ECFDF5] text-[#0F766E] border border-[#99F6E4] font-semibold text-[11px] hover:bg-[#CCFBF1] transition-colors cursor-pointer"
            >
                <span>{term}</span>
                <HelpCircle size={11} className="shrink-0" />
            </button>
            {open && (
                <span className="absolute bottom-full left-1/2 -translate-x-1/2 mb-1.5 z-30 w-60 p-2.5 rounded-xl bg-white border border-slate-200 text-[#0F172A] text-[11px] leading-snug shadow-lg pointer-events-none">
                    <strong className="text-[#134E4A] block mb-0.5">{term}:</strong>
                    {meaning}
                </span>
            )}
        </span>
    );
}

function ReferenceCodeCard({ title, badge, codeLang, onChangeLang, activeTag }) {
    const [copied, setCopied] = useState(false);
    const lines = STRING_SNIPPETS[codeLang] || STRING_SNIPPETS.cpp;

    const handleCopy = () => {
        if (!navigator?.clipboard) return;
        navigator.clipboard.writeText(lines.map(l => l.text).join('\n')).then(() => {
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        }).catch(() => {});
    };

    return (
        <div className="bg-[#0F172A] rounded-2xl border border-slate-800 shadow-sm overflow-hidden">
            <div className="px-4 py-2.5 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 mr-1">
                        <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                        <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                    </div>
                    <Terminal size={14} className="text-teal-400" />
                    <span className="text-xs font-bold text-slate-100">{title}</span>
                    {badge && (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-teal-500/20 text-teal-200 border border-teal-500/30 font-semibold">
                            {badge}
                        </span>
                    )}
                </div>
                <div className="flex items-center gap-1.5">
                    <div className="flex items-center bg-slate-800 rounded-lg p-0.5 border border-slate-700">
                        {LANG_OPTIONS.map(lang => (
                            <button
                                key={lang.id}
                                type="button"
                                onClick={() => onChangeLang(lang.id)}
                                className={`px-2 py-0.5 rounded-md text-[10px] font-bold transition-colors ${
                                    codeLang === lang.id
                                        ? 'bg-[#134E4A] text-white'
                                        : 'text-slate-400 hover:text-slate-200'
                                }`}
                            >
                                {lang.label}
                            </button>
                        ))}
                    </div>
                    <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[10px] font-semibold border border-slate-700 transition-colors"
                    >
                        {copied ? <Check size={11} className="text-emerald-400" /> : <Copy size={11} />}
                        {copied ? 'Copied' : 'Copy Code'}
                    </button>
                </div>
            </div>
            <div className="p-3 font-mono text-[11px] leading-relaxed overflow-x-auto">
                {lines.map((line, idx) => {
                    const isActive = activeTag && line.tag === activeTag;
                    return (
                        <div
                            key={`${line.tag}-${idx}`}
                            className={`flex items-center gap-3 px-2 py-0.5 rounded transition-colors ${
                                isActive
                                    ? 'bg-teal-500/20 border-l-2 border-teal-400 text-teal-100 font-semibold'
                                    : 'text-slate-300 border-l-2 border-transparent'
                            }`}
                        >
                            <span className="text-slate-500 select-none w-4 text-right shrink-0">{idx + 1}</span>
                            <pre className="whitespace-pre">{highlightCodeLine(line.text, codeLang)}</pre>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

function buildTwoPointerTrace(word, mode) {
    const chars = word.split('');
    let L = 0;
    let R = chars.length - 1;
    const steps = [
        {
            chars: [...chars],
            L,
            R,
            status: 'init',
            tag: mode === 'reverse' ? 'reverse' : 'palindrome',
            bubble: `Start with L = 0 ('${chars[0] || ''}') and R = ${R} ('${chars[R] || ''}').`
        }
    ];

    while (L < R) {
        if (mode === 'reverse') {
            [chars[L], chars[R]] = [chars[R], chars[L]];
            steps.push({
                chars: [...chars],
                L,
                R,
                status: 'swap',
                tag: 'reverse',
                bubble: `Swapped s[${L}] and s[${R}] in-place! Now move L -> ${L + 1}, R -> ${R - 1}.`
            });
            L += 1;
            R -= 1;
        } else {
            const match = chars[L].toLowerCase() === chars[R].toLowerCase();
            if (!match) {
                steps.push({
                    chars: [...chars],
                    L,
                    R,
                    status: 'mismatch',
                    tag: 'palindrome',
                    bubble: `MISMATCH at L=${L} ('${chars[L]}') != R=${R} ('${chars[R]}') — Not a Palindrome! Stop early in O(N).`
                });
                return steps;
            }
            steps.push({
                chars: [...chars],
                L,
                R,
                status: 'match',
                tag: 'palindrome',
                bubble: `Match! s[${L}] ('${chars[L]}') == s[${R}] ('${chars[R]}'). Advance inward!`
            });
            L += 1;
            R -= 1;
        }
    }

    steps.push({
        chars: [...chars],
        L,
        R,
        status: 'done',
        tag: mode === 'reverse' ? 'reverse' : 'palindrome',
        bubble:
            mode === 'reverse'
                ? `In-Place Reverse Complete: "${chars.join('')}" using O(1) extra space!`
                : `Confirmed! "${word}" is a 100% valid Palindrome!`
    });

    return steps;
}

export default function StringManipulationsVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // Section 1: Character Boxes & ASCII Decoder
    const [sec1Word, setSec1Word] = useState('HiGen26');
    const [subStart, setSubStart] = useState(2);
    const [subLen, setSubLen] = useState(3);
    const [sec1Tag, setSec1Tag] = useState('ascii');

    // Section 2: Two-Pointer Reverse & Palindrome
    const [tpMode, setTpMode] = useState('reverse'); // 'reverse' | 'palindrome'
    const [tpWord, setTpWord] = useState('RACECAR');
    const tpSteps = useMemo(() => buildTwoPointerTrace(tpWord || 'A', tpMode), [tpWord, tpMode]);
    const [tpIdx, setTpIdx] = useState(0);
    const [tpPlaying, setTpPlaying] = useState(false);
    const [tpSpeed, setTpSpeed] = useState(1);

    // Section 3: Anagram Scoreboard + Sliding Window Pattern
    const [anagramStep, setAnagramStep] = useState(12); // 0..12
    const [patWindowStart, setPatWindowStart] = useState(0);

    // Quiz
    const [quizAnswers, setQuizAnswers] = useState({});

    useEffect(() => {
        if (!tpPlaying) return undefined;
        if (tpIdx >= tpSteps.length - 1) {
            const t = setTimeout(() => setTpPlaying(false), 0);
            return () => clearTimeout(t);
        }
        const delay = tpSpeed === 4 ? 250 : tpSpeed === 2 ? 500 : 850;
        const timer = setTimeout(() => setTpIdx(i => Math.min(i + 1, tpSteps.length - 1)), delay);
        return () => clearTimeout(timer);
    }, [tpPlaying, tpIdx, tpSteps.length, tpSpeed]);

    const handleToggleCase = () => {
        setSec1Word(w => {
            const hasUpper = /[A-Z]/.test(w);
            return hasUpper ? w.toLowerCase() : w.toUpperCase();
        });
        setSec1Tag('ascii');
        onLog?.('Toggled ASCII case (±32)');
    };

    const tpCurrent = tpSteps[Math.min(tpIdx, tpSteps.length - 1)] || tpSteps[0];

    // Section 3A: Anagram "LISTEN" (+1) vs "SILENT" (-1)
    const anagramFreq = useMemo(() => {
        const f = {};
        const a = 'LISTEN';
        const b = 'SILENT';
        for (let i = 0; i < Math.min(anagramStep, a.length); i++) {
            f[a[i]] = (f[a[i]] || 0) + 1;
        }
        for (let i = 0; i < Math.max(0, anagramStep - a.length); i++) {
            f[b[i]] = (f[b[i]] || 0) - 1;
        }
        return f;
    }, [anagramStep]);

    const isAllZeroAnagram = anagramStep === 12 && Object.values(anagramFreq).every(v => v === 0);
    const windowSlice = PATTERN_TEXT.slice(patWindowStart, patWindowStart + PATTERN_TARGET.length);
    const isPatternMatch = windowSlice === PATTERN_TARGET;

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'Character Boxes & ASCII Decoder',
            subtitle: 's[0..n-1] + \\0, ±32 & substr()',
            icon: Type
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'Two-Pointer Reverse & Palindrome',
            subtitle: 'L & R Inward March in O(1) RAM',
            icon: ArrowLeftRight
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'Anagram freq[26] & Pattern Search',
            subtitle: '+1/-1 Scoreboard & Window Match',
            icon: Search
        }
    ];

    return (
        <div className="bg-[#F8FAFC] rounded-3xl p-4 sm:p-6 border border-[#E2E8F0] space-y-6 text-[#0F172A]">
            {/* Light Header */}
            <div className="bg-white rounded-2xl p-5 border border-[#E2E8F0] shadow-xs flex flex-wrap items-start justify-between gap-4">
                <div className="space-y-2 max-w-2xl">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] border border-[#99F6E4] text-[#0F766E] text-xs font-bold">
                        <Sparkles size={13} />
                        Module 9.1 • Simple String Manipulations
                    </div>
                    <h2 className="text-xl font-extrabold tracking-tight text-[#0F172A]">
                        Strings Are Just Numbered Character Boxes With Secret ASCII Codes!
                    </h2>
                    <p className="text-xs text-[#475569] leading-relaxed">
                        Every string is a{' '}
                        <JargonTip
                            term="0-Indexed Char Array"
                            meaning="Characters live in contiguous slots s[0..n-1] ending with a Null Terminator '\\0' in C/C++."
                        />{' '}
                        encoded via the{' '}
                        <JargonTip
                            term="ASCII Table ('A'=65, 'a'=97)"
                            meaning="Characters are stored as integers: 'A'=65, 'a'=97 (32 apart), '0'=48."
                        />{' '}
                        and manipulated in{' '}
                        <JargonTip
                            term="Two-Pointer O(1) Space"
                            meaning="Walking L=0 and R=n-1 inward reverses or checks palindromes without allocating extra arrays."
                        />.
                    </p>
                </div>
                <div className="bg-[#F8FAFC] border border-[#E2E8F0] rounded-xl px-4 py-3 text-xs space-y-1">
                    <div className="text-[#475569] font-bold">String Cheat Sheet</div>
                    <div className="font-mono text-[#047857] font-bold">Reverse / Palindrome: O(N), O(1)</div>
                    <div className="font-mono text-[#1D4ED8] font-bold">Anagram freq[26]: O(N)</div>
                    <div className="font-mono text-[#B45309] font-bold">Naive Search: O(N × M)</div>
                </div>
            </div>

            {/* 3 Section Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {sections.map(sec => {
                    const Icon = sec.icon;
                    const active = activeSection === sec.id;
                    return (
                        <button
                            key={sec.id}
                            type="button"
                            onClick={() => { setActiveSection(sec.id); setTpPlaying(false); }}
                            className={`text-left p-4 rounded-2xl border transition-all cursor-pointer bg-white ${
                                active
                                    ? 'border-[#134E4A] ring-2 ring-[#CCFBF1] shadow-sm'
                                    : 'border-[#E2E8F0] hover:border-[#99F6E4]'
                            }`}
                        >
                            <div className="flex items-center justify-between mb-2">
                                <span className={`text-[11px] font-extrabold px-2.5 py-0.5 rounded-full ${
                                    active ? 'bg-[#134E4A] text-white' : 'bg-[#ECFDF5] text-[#0F766E]'
                                }`}>
                                    {sec.badge}
                                </span>
                                <Icon size={17} className={active ? 'text-[#134E4A]' : 'text-[#475569]'} />
                            </div>
                            <div className="font-extrabold text-sm text-[#0F172A]">{sec.title}</div>
                            <div className="text-xs text-[#475569] mt-0.5">{sec.subtitle}</div>
                        </button>
                    );
                })}
            </div>

            {/* SECTION 1: CHARACTER BOXES & ASCII DECODER */}
            {activeSection === 1 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    1. Character Boxes &amp; ASCII Decoder (Plus <code className="font-mono">substr(start, len)</code>)
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    Inspect{' '}
                                    <JargonTip
                                        term="Null Terminator '\0'"
                                        meaning="C-strings append a hidden 0 byte ('\\0') at s[n] to mark the end of the string."
                                    />{' '}
                                    and{' '}
                                    <JargonTip
                                        term="Substring vs. Subsequence"
                                        meaning="Substring = contiguous slice; Subsequence = keeps order but can skip letters."
                                    />.
                                </p>
                            </div>
                            <button type="button" onClick={handleToggleCase} className="px-3.5 py-1.5 rounded-xl bg-[#FEF3C7] border border-[#B45309] text-[#B45309] text-xs font-bold">
                                Toggle UPPERCASE &lt;-&gt; lowercase (± 32)
                            </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-3 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs font-bold">
                            <label>
                                Word:
                                <input
                                    type="text"
                                    maxLength={12}
                                    value={sec1Word}
                                    onChange={(e) => setSec1Word(e.target.value)}
                                    className="ml-2 w-32 px-2.5 py-1 rounded-lg border border-[#CBD5E1] bg-white font-mono"
                                />
                            </label>
                            <label>
                                start={subStart}
                                <input type="range" min={0} max={Math.max(0, sec1Word.length - 1)} value={subStart} onChange={(e) => { setSubStart(Number(e.target.value)); setSec1Tag('substr'); }} className="ml-2 align-middle accent-[#134E4A]" />
                            </label>
                            <label>
                                len={subLen}
                                <input type="range" min={1} max={Math.max(1, sec1Word.length - subStart)} value={subLen} onChange={(e) => { setSubLen(Number(e.target.value)); setSec1Tag('substr'); }} className="ml-2 align-middle accent-[#134E4A]" />
                            </label>
                        </div>

                        {/* Character Train */}
                        <div className="flex flex-wrap items-center gap-2">
                            {sec1Word.split('').map((ch, idx) => {
                                const inSlice = idx >= subStart && idx < subStart + subLen;
                                return (
                                    <div key={`ch-${idx}`} className={`w-14 p-2 rounded-xl border-2 text-center font-mono ${inSlice ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]' : 'bg-white border-[#CBD5E1] text-[#0F172A]'}`}>
                                        <div className="text-[9px] text-[#475569]">s[{idx}]</div>
                                        <div className="text-base font-extrabold">&apos;{ch}&apos;</div>
                                        <div className="text-[10px] font-bold text-[#B45309]">{ch.charCodeAt(0)}</div>
                                    </div>
                                );
                            })}
                            <div className="w-14 p-2 rounded-xl border border-dashed border-[#CBD5E1] bg-[#F8FAFC] text-center font-mono text-[#475569]">
                                <div className="text-[9px]">s[{sec1Word.length}]</div>
                                <div className="text-sm font-extrabold">\0</div>
                                <div className="text-[10px]">0</div>
                            </div>
                        </div>

                        <div className="p-3 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] text-xs font-extrabold">
                            s.substr({subStart}, {subLen}) = &quot;{sec1Word.slice(subStart, subStart + subLen)}&quot; (Contiguous Substring!)
                        </div>

                        <ReferenceCodeCard
                            title="ASCII Case Flip & Substring Slicer"
                            badge={`"${sec1Word}"`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={sec1Tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => setActiveSection(2)} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 2: TWO-POINTER REVERSE & PALINDROME */}
            {activeSection === 2 && (
                <div className="space-y-5">
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-5">
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    2. Two-Pointer String Reverser &amp; Palindrome Detective
                                </h3>
                                <p className="text-xs text-[#475569]">Blue = Left Pointer L • Amber = Right Pointer R</p>
                            </div>
                            <div className="flex flex-wrap items-center gap-2">
                                <button type="button" onClick={() => { setTpPlaying(false); setTpMode('reverse'); setTpIdx(0); }} className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${tpMode === 'reverse' ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'}`}>
                                    Mode A: Reverse
                                </button>
                                <button type="button" onClick={() => { setTpPlaying(false); setTpMode('palindrome'); setTpIdx(0); }} className={`px-3 py-1.5 rounded-xl text-xs font-bold border ${tpMode === 'palindrome' ? 'bg-[#134E4A] text-white border-[#134E4A]' : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0]'}`}>
                                    Mode B: Palindrome
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 p-3 rounded-2xl bg-[#F8FAFC] border border-[#E2E8F0]">
                            <div className="flex flex-wrap items-center gap-2">
                                <input type="text" maxLength={10} value={tpWord} onChange={(e) => { setTpPlaying(false); setTpWord(e.target.value.toUpperCase()); setTpIdx(0); }} className="w-28 px-2.5 py-1.5 rounded-xl border border-[#CBD5E1] bg-white text-xs font-mono font-extrabold" />
                                {['RACECAR', 'ROBOT', 'LEVEL'].map(w => (
                                    <button key={w} type="button" onClick={() => { setTpPlaying(false); setTpWord(w); setTpIdx(0); }} className="px-2.5 py-1 rounded-lg bg-white border border-[#CBD5E1] text-[11px] font-bold">
                                        {w}
                                    </button>
                                ))}
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button type="button" onClick={() => { setTpPlaying(false); setTpIdx(i => Math.max(0, i - 1)); }} disabled={tpIdx === 0} className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipBack size={13} />
                                </button>
                                <button type="button" onClick={() => setTpPlaying(p => !p)} className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-[#134E4A] text-white text-xs font-bold">
                                    {tpPlaying ? <Pause size={13} /> : <Play size={13} />}
                                </button>
                                <button type="button" onClick={() => { setTpPlaying(false); setTpIdx(i => Math.min(tpSteps.length - 1, i + 1)); }} disabled={tpIdx >= tpSteps.length - 1} className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] disabled:opacity-40 text-xs">
                                    <SkipForward size={13} />
                                </button>
                                <div className="flex items-center bg-white rounded-xl p-0.5 border border-[#E2E8F0]">
                                    {[1, 2, 4].map(spd => (
                                        <button key={spd} type="button" onClick={() => setTpSpeed(spd)} className={`px-2 py-1 rounded-lg text-[10px] font-bold ${tpSpeed === spd ? 'bg-[#134E4A] text-white' : 'text-[#475569]'}`}>
                                            {spd}x
                                        </button>
                                    ))}
                                </div>
                                <button type="button" onClick={() => { setTpPlaying(false); setTpIdx(0); }} className="px-2 py-1.5 rounded-xl bg-white border border-[#E2E8F0] text-xs">
                                    <RotateCcw size={13} />
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-wrap justify-center gap-2 py-3">
                            {tpCurrent.chars.map((ch, i) => {
                                const isL = i === tpCurrent.L;
                                const isR = i === tpCurrent.R;
                                const cls =
                                    tpCurrent.status === 'mismatch' && (isL || isR)
                                        ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                                        : isL
                                            ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]'
                                            : isR
                                                ? 'bg-[#FEF3C7] border-[#B45309] text-[#B45309]'
                                                : tpCurrent.status === 'done'
                                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                                    : 'bg-white border-[#CBD5E1] text-[#0F172A]';
                                return (
                                    <div key={`tp-${i}`} className="flex flex-col items-center gap-1">
                                        <span className="text-[10px] font-extrabold">
                                            {isL && isR ? 'L,R' : isL ? 'L' : isR ? 'R' : ''}
                                        </span>
                                        <div className={`w-12 h-12 rounded-xl border-2 flex items-center justify-center font-mono text-base font-extrabold ${cls}`}>
                                            {ch}
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        <div className={`p-3 rounded-xl border text-xs font-bold ${
                            tpCurrent.status === 'mismatch'
                                ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                                : tpCurrent.status === 'done' || tpCurrent.status === 'match'
                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#0F172A]'
                        }`}>
                            {tpCurrent.bubble}
                        </div>

                        <ReferenceCodeCard
                            title="Two-Pointer Execution"
                            badge={`Step ${tpIdx + 1}/${tpSteps.length}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag={tpCurrent.tag}
                        />
                    </div>

                    <div className="flex justify-end">
                        <button type="button" onClick={() => { setActiveSection(3); setTpPlaying(false); }} className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#134E4A] hover:bg-[#115E59] text-white text-xs font-extrabold">
                            Next Visualization -&gt; <ChevronRight size={15} />
                        </button>
                    </div>
                </div>
            )}

            {/* SECTION 3: ANAGRAM SCOREBOARD & PATTERN MATCHER */}
            {activeSection === 3 && (
                <div className="space-y-5">
                    {/* Part A: Anagram Scoreboard */}
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    Part A — Anagram Scoreboard (<code className="font-mono">freq[26]</code>: &quot;LISTEN&quot; +1 vs &quot;SILENT&quot; -1)
                                </h3>
                                <p className="text-xs text-[#475569]">
                                    <JargonTip
                                        term="Anagram freq[26]"
                                        meaning="Counts letter frequencies in O(N) time instead of O(N log N) sorting."
                                    />
                                </p>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button type="button" onClick={() => setAnagramStep(s => Math.max(0, s - 1))} disabled={anagramStep === 0} className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] disabled:opacity-40 text-xs font-bold">
                                    Prev
                                </button>
                                <span className="text-xs font-mono">{anagramStep}/12</span>
                                <button type="button" onClick={() => setAnagramStep(s => Math.min(12, s + 1))} disabled={anagramStep === 12} className="px-2.5 py-1 rounded-lg bg-[#134E4A] text-white disabled:opacity-40 text-xs font-bold">
                                    Next
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-2">
                            {['E', 'I', 'L', 'N', 'S', 'T'].map(ch => {
                                const val = anagramFreq[ch] || 0;
                                return (
                                    <div key={ch} className={`px-3 py-2 rounded-xl border font-mono text-xs font-extrabold ${
                                        isAllZeroAnagram ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]' : val > 0 ? 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]' : 'bg-white border-[#CBD5E1]'
                                    }`}>
                                        {ch}: {val > 0 ? `+${val}` : val}
                                    </div>
                                );
                            })}
                        </div>

                        <div className={`p-3 rounded-xl border text-xs font-extrabold ${isAllZeroAnagram ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]' : 'bg-[#EFF6FF] border-[#BFDBFE] text-[#1D4ED8]'}`}>
                            {isAllZeroAnagram ? 'ALL ZEROS = 100% ANAGRAM MATCH in O(N)!' : 'Step forward to watch +1 and -1 cancel out to 0!'}
                        </div>
                    </div>

                    {/* Part B: Naive Pattern Matcher */}
                    <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-4">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 className="text-base font-extrabold text-[#0F172A]">
                                    Part B — Sliding Window Pattern Matcher (Find &quot;{PATTERN_TARGET}&quot;)
                                </h3>
                                <p className="text-xs text-[#475569]">Slide the window across the text to locate the hidden substring!</p>
                            </div>
                            <div className="flex items-center gap-1.5">
                                <button type="button" onClick={() => setPatWindowStart(s => Math.max(0, s - 1))} disabled={patWindowStart === 0} className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] border border-[#E2E8F0] disabled:opacity-40 text-xs font-bold">
                                    Slide Left
                                </button>
                                <button type="button" onClick={() => setPatWindowStart(s => Math.min(PATTERN_TEXT.length - PATTERN_TARGET.length, s + 1))} disabled={patWindowStart >= PATTERN_TEXT.length - PATTERN_TARGET.length} className="px-2.5 py-1 rounded-lg bg-[#134E4A] text-white disabled:opacity-40 text-xs font-bold">
                                    Slide Right
                                </button>
                                <button type="button" onClick={() => setPatWindowStart(10)} className="px-2.5 py-1 rounded-lg bg-[#ECFDF5] border border-[#047857] text-[#047857] text-xs font-bold">
                                    Jump to Match (idx 10)
                                </button>
                            </div>
                        </div>

                        <div className="flex flex-wrap gap-1 font-mono text-xs">
                            {PATTERN_TEXT.split('').map((ch, idx) => {
                                const inWin = idx >= patWindowStart && idx < patWindowStart + PATTERN_TARGET.length;
                                const matchesChar = inWin && ch === PATTERN_TARGET[idx - patWindowStart];
                                return (
                                    <div
                                        key={`pt-${idx}`}
                                        className={`w-7 h-8 rounded border flex items-center justify-center font-extrabold ${
                                            isPatternMatch && inWin
                                                ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                                : inWin
                                                    ? matchesChar
                                                        ? 'bg-[#FEF3C7] border-[#B45309] text-[#B45309]'
                                                        : 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                                                    : 'bg-white border-[#CBD5E1] text-[#0F172A]'
                                        }`}
                                    >
                                        {ch}
                                    </div>
                                );
                            })}
                        </div>

                        <ReferenceCodeCard
                            title="Anagram freq[26] Counter"
                            badge={isPatternMatch ? 'Match at idx 10!' : `Window @ ${patWindowStart}`}
                            codeLang={codeLang}
                            onChangeLang={setCodeLang}
                            activeTag="anagram"
                        />
                    </div>
                </div>
            )}

            {/* Crisp Light Referencing Code Table */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-3">
                <h3 className="text-sm font-extrabold text-[#0F172A]">
                    Referencing Code &amp; Line-by-Line Lookup Table
                </h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-xs text-left border-collapse">
                        <thead>
                            <tr className="bg-[#F8FAFC] text-[#475569] border-b border-[#E2E8F0]">
                                <th className="p-2.5 font-extrabold">Code Line</th>
                                <th className="p-2.5 font-extrabold">What It Does Visually</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0]">
                            {CODE_LOOKUP_ROWS.map((row, idx) => (
                                <tr key={`lookup-${idx}`} className="bg-white hover:bg-[#F8FAFC]">
                                    <td className="p-2.5 font-mono text-[11px] text-[#134E4A] font-semibold">
                                        {row.code}
                                    </td>
                                    <td className="p-2.5 text-[#475569]">{row.meaning}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Light Mini-Quiz */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 space-y-4">
                <h3 className="text-sm font-extrabold text-[#0F172A]">
                    Check Your Understanding (Module 9.1 Strings Mini-Quiz)
                </h3>
                <div className="space-y-4">
                    {QUIZ_QUESTIONS.map((q, qIdx) => {
                        const chosen = quizAnswers[qIdx];
                        const answered = chosen !== undefined;
                        return (
                            <div key={`quiz-${qIdx}`} className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-2.5">
                                <div className="text-xs font-extrabold text-[#0F172A]">
                                    {qIdx + 1}. {q.question}
                                </div>
                                <div className="grid grid-cols-1 gap-1.5">
                                    {q.options.map((opt, oIdx) => {
                                        const isSelected = chosen === oIdx;
                                        const isCorrect = oIdx === q.correctIdx;
                                        let btnStyle = 'bg-white border-[#E2E8F0] text-[#0F172A] hover:border-[#134E4A]';
                                        if (answered) {
                                            if (isCorrect) btnStyle = 'bg-[#ECFDF5] border-[#047857] text-[#047857] font-bold';
                                            else if (isSelected) btnStyle = 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]';
                                        }
                                        return (
                                            <button
                                                key={`opt-${oIdx}`}
                                                type="button"
                                                onClick={() => setQuizAnswers(prev => ({ ...prev, [qIdx]: oIdx }))}
                                                className={`text-left px-3 py-2 rounded-lg border text-xs flex items-center justify-between transition-colors ${btnStyle}`}
                                            >
                                                <span>{opt}</span>
                                                {answered && isCorrect && <CheckCircle2 size={14} className="text-[#047857] shrink-0" />}
                                                {answered && isSelected && !isCorrect && <XCircle size={14} className="text-[#BE123C] shrink-0" />}
                                            </button>
                                        );
                                    })}
                                </div>
                                {answered && (
                                    <div className="text-[11px] text-[#475569] bg-white px-3 py-2 rounded-lg border border-[#E2E8F0]">
                                        {q.explanation}
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
