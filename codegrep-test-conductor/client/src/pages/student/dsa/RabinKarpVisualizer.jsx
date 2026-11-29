import React, { useState, useEffect, useMemo } from 'react';
import {
    Play,
    Pause,
    RotateCcw,
    SkipForward,
    SkipBack,
    ArrowRight,
    Copy,
    Check,
    Info,
    Sparkles,
    Search,
    Zap,
    ShieldAlert,
    CheckCircle2,
    XCircle,
    Hash,
    Gauge
} from 'lucide-react';

// ─── Multi-Language Reference Code (Synchronized Line Highlighting) ───────────
const CODE_SNIPPETS = {
    cpp: {
        label: 'C++',
        lines: [
            'void rabinKarp(string txt, string pat, int q = 101) {',
            '    int N = txt.size(), M = pat.size(), d = 256;',
            '    int h = 1, pHash = 0, tHash = 0;',
            '    for (int i = 0; i < M - 1; i++)',
            '        h = (h * d) % q;                  // d^(M-1) mod q',
            '    for (int i = 0; i < M; i++) {',
            '        pHash = (d * pHash + pat[i]) % q; // Initial pattern hash',
            '        tHash = (d * tHash + txt[i]) % q; // Initial window hash',
            '    }',
            '    for (int i = 0; i <= N - M; i++) {',
            '        if (pHash == tHash) {             // Fingerprint match!',
            '            bool ok = true;',
            '            for (int j = 0; j < M; j++)',
            '                if (txt[i + j] != pat[j]) { ok = false; break; }',
            '            if (ok) cout << "Match at " << i << endl;',
            '        }',
            '        if (i < N - M) {',
            '            tHash = (d * (tHash - txt[i] * h) + txt[i + M]) % q;',
            '            if (tHash < 0) tHash += q;    // Negative modulo fix',
            '        }',
            '    }',
            '}'
        ]
    },
    python: {
        label: 'Python',
        lines: [
            'def rabin_karp(txt, pat, q=101):',
            '    N, M, d = len(txt), len(pat), 256',
            '    h, p_hash, t_hash = 1, 0, 0',
            '    for _ in range(M - 1):',
            '        h = (h * d) % q                   # d^(M-1) mod q',
            '    for i in range(M):',
            '        p_hash = (d * p_hash + ord(pat[i])) % q',
            '        t_hash = (d * t_hash + ord(txt[i])) % q',
            '    # Slide window across text',
            '    for i in range(N - M + 1):',
            '        if p_hash == t_hash:              # Fingerprint match!',
            '            ok = True',
            '            for j in range(M):',
            '                if txt[i + j] != pat[j]: ok = False; break',
            '            if ok: print("Match at", i)',
            '        # O(1) Rolling Hash slide',
            '        if i < N - M:',
            '            t_hash = (d * (t_hash - ord(txt[i]) * h) + ord(txt[i + M])) % q',
            '            if t_hash < 0: t_hash += q    # Negative modulo fix',
            '        # Done sliding',
            '    return',
            ''
        ]
    },
    javascript: {
        label: 'JavaScript',
        lines: [
            'function rabinKarp(txt, pat, q = 101) {',
            '    const N = txt.length, M = pat.length, d = 256;',
            '    let h = 1, pHash = 0, tHash = 0;',
            '    for (let i = 0; i < M - 1; i++)',
            '        h = (h * d) % q;                  // d^(M-1) mod q',
            '    for (let i = 0; i < M; i++) {',
            '        pHash = (d * pHash + pat.charCodeAt(i)) % q;',
            '        tHash = (d * tHash + txt.charCodeAt(i)) % q;',
            '    }',
            '    for (let i = 0; i <= N - M; i++) {',
            '        if (pHash === tHash) {            // Fingerprint match!',
            '            let ok = true;',
            '            for (let j = 0; j < M; j++)',
            '                if (txt[i + j] !== pat[j]) { ok = false; break; }',
            '            if (ok) console.log("Match at", i);',
            '        }',
            '        if (i < N - M) {',
            '            tHash = (d * (tHash - txt.charCodeAt(i) * h) + txt.charCodeAt(i + M)) % q;',
            '            if (tHash < 0) tHash += q;    // Negative modulo fix',
            '        }',
            '    }',
            '}'
        ]
    }
};

// ─── Referencing Code & Line-by-Line Lookup Table ─────────────────────────────
const CODE_LOOKUP_ROWS = [
    {
        line: 'L4–L5',
        snippet: 'for (int i = 0; i < M - 1; i++) h = (h * d) % q;',
        role: 'Precomputes highest place-value weight d^(M-1) mod q so the leftmost digit can be subtracted in O(1).',
        cost: 'O(M)'
    },
    {
        line: 'L6–L9',
        snippet: 'pHash = (d * pHash + pat[i]) % q; tHash = (d * tHash + txt[i]) % q;',
        role: 'Builds initial polynomial hash fingerprints for the pattern and the very first text window [0..M-1].',
        cost: 'O(M)'
    },
    {
        line: 'L11–L15',
        snippet: 'if (pHash == tHash) { /* verify characters */ }',
        role: 'Las Vegas exact character check: catches spurious hash collisions and confirms true matches.',
        cost: 'O(M) on hit'
    },
    {
        line: 'L18–L19',
        snippet: 'tHash = (d * (tHash - txt[i] * h) + txt[i + M]) % q; if (tHash < 0) tHash += q;',
        role: 'O(1) rolling hash slide: drops outgoing char, shifts left by × d, adds incoming char, and fixes negative mod.',
        cost: 'O(1)'
    }
];

// ─── Jargon Glossary Tooltips ─────────────────────────────────────────────────
const JARGON_DEFINITIONS = {
    'Polynomial Rolling Hash': 'Treats a substring like a multi-digit number in base d: s[0]·d^(M-1) + s[1]·d^(M-2) + ... + s[M-1], kept small using mod q.',
    'Base d & Prime Modulus q': 'Base d is the alphabet size (10 in Kid Mode, 256 for ASCII). Prime q (like 101 or 10^9+7) spreads hashes evenly to minimize collisions.',
    'O(1) Window Slide': 'Instead of re-hashing all M letters when moving right, we subtract the outgoing left digit, multiply by d, and add the incoming right digit in constant time.',
    'Spurious Hit (Hash Collision)': 'When a non-matching window happens to produce the exact same remainder mod q as the pattern. Character verification catches and rejects it.',
    'Negative Modulo Fix (tHash < 0)': 'In C++/JS, subtracting txt[i] * h can make the value negative, and % q preserves the minus sign. Adding q brings it cleanly back into [0, q-1].',
    'Average O(N + M) vs. Worst-Case O(N * M)': 'With a good prime q, collisions are rare so Rabin-Karp runs in O(N + M). If every window collides (e.g. q = 1 or adversarial input), it degrades to O(N * M).'
};

// ─── Section 2 Presets ────────────────────────────────────────────────────────
const DETECTIVE_PRESETS = [
    {
        id: 'multi',
        label: 'Standard Multi-Match (ABRACADABRA / ABRA)',
        text: 'ABRACADABRA',
        pattern: 'ABRA',
        q: 101,
        note: 'Finds two true matches at index 0 and 7 while skipping every non-matching window in O(1).'
    },
    {
        id: 'spurious',
        label: 'Spurious Hit Collision Demo (mod 13 Trap!)',
        text: 'XXNOPXXABC',
        pattern: 'ABC',
        q: 13,
        note: 'Because ASCII N(78) ≡ A(65) (mod 13), O(79) ≡ B(66) (mod 13), and P(80) ≡ C(67) (mod 13), "NOP" triggers a real Spurious Hit!'
    },
    {
        id: 'dna',
        label: 'DNA Genome Search (ACGTACGT / CGTA)',
        text: 'ACGTACGT',
        pattern: 'CGTA',
        q: 101,
        note: 'Scans a DNA strand using 256-base ASCII fingerprints to locate the gene motif at index 1.'
    }
];

// ─── Quiz Questions ───────────────────────────────────────────────────────────
const QUIZ_QUESTIONS = [
    {
        id: 1,
        question: 'Why does Rabin-Karp still compare characters one-by-one when windowHash == patternHash?',
        options: [
            'Because modulo arithmetic can cause a Spurious Hit (hash collision) between two different substrings',
            'Because rolling hash cannot compute the hash of the first window',
            'Because C++ arrays are 1-indexed'
        ],
        correctIndex: 0,
        explanation: 'Different strings can share the same hash mod q (a spurious hit). Las Vegas verification guarantees 100% accuracy.'
    },
    {
        id: 2,
        question: 'In the rolling hash update (d * (tHash - txt[i] * h) + txt[i + M]) % q, what is h?',
        options: [
            'The length of the text N',
            'd^(M - 1) mod q, the place-value weight of the outgoing leftmost character',
            'The number of matches found so far'
        ],
        correctIndex: 1,
        explanation: 'h = d^(M - 1) mod q removes the exact contribution of txt[i] from the front of the M-character window in O(1).'
    },
    {
        id: 3,
        question: 'What is the average time complexity of Rabin-Karp when using a large prime modulus q?',
        options: [
            'O(N * M)',
            'O(N + M)',
            'O(log N)'
        ],
        correctIndex: 1,
        explanation: 'Computing the initial hashes takes O(M) and sliding across N - M windows takes O(1) each, giving O(N + M) average time.'
    }
];

// ─── Reusable Jargon Tooltip Badge ────────────────────────────────────────────
function JargonTip({ term }) {
    const [open, setOpen] = useState(false);
    const def = JARGON_DEFINITIONS[term];
    if (!def) return <span>{term}</span>;
    return (
        <span
            className="relative inline-flex items-center gap-1 group"
            onMouseEnter={() => setOpen(true)}
            onMouseLeave={() => setOpen(false)}
        >
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-xs font-medium bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE] hover:bg-[#DBEAFE] transition-colors"
            >
                <span>{term}</span>
                <Info className="w-3 h-3" />
            </button>
            {open && (
                <div className="absolute left-0 top-full mt-1.5 z-30 w-72 p-3 rounded-xl bg-white border border-[#E2E8F0] shadow-lg text-xs text-[#475569] leading-relaxed">
                    <div className="font-semibold text-[#0F172A] mb-1">{term}</div>
                    {def}
                </div>
            )}
        </span>
    );
}

// ─── Reusable Synchronized MacOS Reference Code Card ──────────────────────────
function ReferenceCodeCard({ activeLine, lang, onLangChange, title = 'Rabin-Karp Reference Code' }) {
    const [copied, setCopied] = useState(false);
    const snippet = CODE_SNIPPETS[lang] || CODE_SNIPPETS.cpp;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(snippet.lines.filter(Boolean).join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="bg-[#0F172A] rounded-2xl border border-[#1E293B] shadow-md overflow-hidden">
            <div className="px-4 py-2.5 bg-[#1E293B]/80 border-b border-[#334155] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                    <div className="flex items-center gap-1.5 mr-1">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400/90" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/90" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/90" />
                    </div>
                    <span className="text-xs font-semibold text-slate-200">{title}</span>
                </div>
                <div className="flex items-center gap-1.5">
                    {Object.entries(CODE_SNIPPETS).map(([key, item]) => (
                        <button
                            key={key}
                            type="button"
                            onClick={() => onLangChange(key)}
                            className={`px-2 py-0.5 rounded-md text-[11px] font-semibold transition-colors ${
                                lang === key
                                    ? 'bg-[#134E4A] text-white border border-[#2DD4BF]/40'
                                    : 'text-slate-300 hover:text-white hover:bg-slate-700/60'
                            }`}
                        >
                            {item.label}
                        </button>
                    ))}
                    <button
                        type="button"
                        onClick={handleCopy}
                        className="ml-1 inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-slate-800 text-slate-200 hover:bg-slate-700 border border-slate-700"
                    >
                        {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                        {copied ? 'Copied' : 'Copy'}
                    </button>
                </div>
            </div>
            <div className="p-3 font-mono text-[11.5px] leading-relaxed overflow-x-auto max-h-[360px]">
                {snippet.lines.map((line, idx) => {
                    if (line === '' && idx === snippet.lines.length - 1) return null;
                    const lineNum = idx + 1;
                    const isActive = activeLine === lineNum;
                    return (
                        <div
                            key={lineNum}
                            className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                isActive
                                    ? 'bg-teal-500/20 border-l-2 border-teal-400 text-white'
                                    : 'text-slate-300 border-l-2 border-transparent'
                            }`}
                        >
                            <span className="w-6 shrink-0 select-none text-slate-500 text-right mr-3">
                                {lineNum}
                            </span>
                            <span className="whitespace-pre">{line}</span>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

// ─── Helper: Compute Rabin-Karp Timeline Steps for Section 2 ──────────────────
function buildRabinKarpSteps(text, pattern, q) {
    const N = text.length;
    const M = pattern.length;
    const d = 256;
    if (M === 0 || N === 0 || M > N) return [];

    let h = 1;
    for (let i = 0; i < M - 1; i++) {
        h = (h * d) % q;
    }

    let pHash = 0;
    let tHash = 0;
    for (let i = 0; i < M; i++) {
        pHash = (d * pHash + pattern.charCodeAt(i)) % q;
        tHash = (d * tHash + text.charCodeAt(i)) % q;
    }

    const steps = [];
    let skips = 0;
    let spurious = 0;
    let matches = 0;

    steps.push({
        type: 'init',
        windowStart: 0,
        pHash,
        tHash,
        h,
        skips,
        spurious,
        matches,
        matchedIndices: [],
        verifyResult: null,
        mismatchAt: -1,
        activeLine: 7,
        message: `Computed initial Pattern Hash (${pHash}) and first Window "${text.slice(0, M)}" Hash (${tHash}) using base d=${d} mod q=${q}.`
    });

    const foundIndices = [];

    for (let i = 0; i <= N - M; i++) {
        const sub = text.slice(i, i + M);
        if (pHash === tHash) {
            let mismatchAt = -1;
            for (let j = 0; j < M; j++) {
                if (text[i + j] !== pattern[j]) {
                    mismatchAt = j;
                    break;
                }
            }
            if (mismatchAt === -1) {
                matches += 1;
                foundIndices.push(i);
                steps.push({
                    type: 'match',
                    windowStart: i,
                    pHash,
                    tHash,
                    h,
                    skips,
                    spurious,
                    matches,
                    matchedIndices: [...foundIndices],
                    verifyResult: 'true_match',
                    mismatchAt: -1,
                    activeLine: 15,
                    message: `TRUE MATCH at index ${i}! Both hashes equal ${pHash} AND all ${M} characters of "${sub}" match "${pattern}".`
                });
            } else {
                spurious += 1;
                steps.push({
                    type: 'spurious',
                    windowStart: i,
                    pHash,
                    tHash,
                    h,
                    skips,
                    spurious,
                    matches,
                    matchedIndices: [...foundIndices],
                    verifyResult: 'spurious_hit',
                    mismatchAt,
                    activeLine: 14,
                    message: `SPURIOUS HIT at index ${i}! "${sub}" and "${pattern}" both hashed to ${pHash} (mod ${q}), so we check characters ('${text[i + mismatchAt]}' != '${pattern[mismatchAt]}') and safely reject the imposter!`
                });
            }
        } else {
            skips += 1;
            steps.push({
                type: 'skip',
                windowStart: i,
                pHash,
                tHash,
                h,
                skips,
                spurious,
                matches,
                matchedIndices: [...foundIndices],
                verifyResult: 'hash_mismatch',
                mismatchAt: -1,
                activeLine: 11,
                message: `O(1) Hash Skip at index ${i}: Window "${sub}" has hash ${tHash} ≠ Pattern hash ${pHash}. Zero character checks needed!`
            });
        }

        if (i < N - M) {
            const outChar = text[i];
            const inChar = text[i + M];
            const prevHash = tHash;
            let raw = d * (tHash - outChar.charCodeAt(0) * h) + inChar.charCodeAt(0);
            let nextHash = raw % q;
            const wasNegative = nextHash < 0;
            if (nextHash < 0) nextHash += q;

            steps.push({
                type: 'roll',
                windowStart: i + 1,
                prevStart: i,
                outChar,
                inChar,
                prevHash,
                pHash,
                tHash: nextHash,
                h,
                wasNegative,
                skips,
                spurious,
                matches,
                matchedIndices: [...foundIndices],
                verifyResult: null,
                mismatchAt: -1,
                activeLine: wasNegative ? 19 : 18,
                message: `O(1) Rolling Slide to index ${i + 1}: dropped '${outChar}', shifted ×${d}, added '${inChar}' → new hash = ${nextHash}${wasNegative ? ' (negative mod fixed by +q)' : ''}.`
            });
            tHash = nextHash;
        }
    }

    return steps;
}

// ─── Helper: Compute Side-by-Side Race Steps for Section 3 ─────────────────────
function buildRaceSteps(text, pattern) {
    const N = text.length;
    const M = pattern.length;
    const q = 101;
    const d = 256;

    // Naive trace: every window i from 0..N-M runs j comparisons until mismatch or match
    const naiveEvents = [];
    let naiveComparisons = 0;
    for (let i = 0; i <= N - M; i++) {
        for (let j = 0; j < M; j++) {
            naiveComparisons += 1;
            const eq = text[i + j] === pattern[j];
            naiveEvents.push({
                windowStart: i,
                compareIdx: j,
                matchChar: eq,
                found: eq && j === M - 1,
                totalOps: naiveComparisons,
                desc: eq
                    ? `Naive[${i}+${j}]: '${text[i + j]}' == '${pattern[j]}'${j === M - 1 ? ' → MATCH!' : ''}`
                    : `Naive[${i}+${j}]: '${text[i + j]}' != '${pattern[j]}' → wasted ${j + 1} checks`
            });
            if (!eq) break;
        }
    }

    // Rabin-Karp trace
    const rkEvents = [];
    let h = 1;
    for (let i = 0; i < M - 1; i++) h = (h * d) % q;
    let pHash = 0;
    let tHash = 0;
    for (let i = 0; i < M; i++) {
        pHash = (d * pHash + pattern.charCodeAt(i)) % q;
        tHash = (d * tHash + text.charCodeAt(i)) % q;
    }
    let rkOps = 0;
    for (let i = 0; i <= N - M; i++) {
        rkOps += 1; // 1 hash comparison
        if (pHash === tHash) {
            let ok = true;
            for (let j = 0; j < M; j++) {
                rkOps += 1;
                if (text[i + j] !== pattern[j]) {
                    ok = false;
                    break;
                }
            }
            rkEvents.push({
                windowStart: i,
                pHash,
                tHash,
                matched: ok,
                totalOps: rkOps,
                activeLine: ok ? 15 : 14,
                desc: ok
                    ? `RK[${i}]: Hash ${tHash} == ${pHash} → verified ${M} chars → MATCH!`
                    : `RK[${i}]: Spurious hit (${tHash}), rejected`
            });
        } else {
            rkEvents.push({
                windowStart: i,
                pHash,
                tHash,
                matched: false,
                totalOps: rkOps,
                activeLine: 11,
                desc: `RK[${i}]: Hash ${tHash} != ${pHash} → skipped in 1 check!`
            });
        }
        if (i < N - M) {
            tHash = (d * (tHash - text.charCodeAt(i) * h) + text.charCodeAt(i + M)) % q;
            if (tHash < 0) tHash += q;
        }
    }

    const totalTicks = Math.max(naiveEvents.length, rkEvents.length);
    const timeline = [];
    for (let t = 0; t < totalTicks; t++) {
        const nEv = naiveEvents[Math.min(t, naiveEvents.length - 1)];
        const rEv = rkEvents[Math.min(t, rkEvents.length - 1)];
        timeline.push({
            tick: t + 1,
            naive: nEv,
            naiveDone: t >= naiveEvents.length - 1,
            rk: rEv,
            rkDone: t >= rkEvents.length - 1
        });
    }
    return { timeline, naiveTotal: naiveComparisons, rkTotal: rkOps };
}

export default function RabinKarpVisualizer({ onLog }) {
    const [activeSection, setActiveSection] = useState(1);
    const [codeLang, setCodeLang] = useState('cpp');

    // ─── Section 1: Magic Number Fingerprint & Rolling Window ─────────────────
    const sec1Text = 'ABCABDA';
    const sec1M = 3;
    const [kidMode, setKidMode] = useState(true);
    const [sec1Start, setSec1Start] = useState(0);
    const [sec1LastSlide, setSec1LastSlide] = useState(null); // { dir, prevStart, outChar, inChar, prevHash, afterDrop, afterShift, nextHash }

    const charVal = (ch) => (kidMode ? ch.charCodeAt(0) - 64 : ch.charCodeAt(0));
    const baseD = kidMode ? 10 : 256;
    const modQ = kidMode ? null : 101;
    const placeH = kidMode ? 100 : (256 * 256) % 101;

    const computeSec1Hash = (start) => {
        let val = 0;
        for (let i = 0; i < sec1M; i++) {
            const c = charVal(sec1Text[start + i]);
            val = kidMode ? val * 10 + c : (val * 256 + c) % 101;
        }
        return val;
    };

    const currentSec1Hash = computeSec1Hash(sec1Start);

    const handleSec1SlideRight = () => {
        if (sec1Start >= sec1Text.length - sec1M) return;
        const prevStart = sec1Start;
        const outChar = sec1Text[prevStart];
        const inChar = sec1Text[prevStart + sec1M];
        const prevHash = computeSec1Hash(prevStart);
        const outVal = charVal(outChar);
        const inVal = charVal(inChar);

        let afterDrop = prevHash - outVal * placeH;
        let afterShift = afterDrop * baseD;
        let nextHash = afterShift + inVal;
        if (!kidMode) {
            nextHash = nextHash % modQ;
            if (nextHash < 0) nextHash += modQ;
        }

        setSec1Start(prevStart + 1);
        setSec1LastSlide({
            prevStart,
            nextStart: prevStart + 1,
            outChar,
            inChar,
            outVal,
            inVal,
            prevHash,
            afterDrop,
            afterShift,
            nextHash
        });
        if (onLog) {
            onLog(`Rabin-Karp Rolling Slide: "${sec1Text.slice(prevStart, prevStart + sec1M)}" (${prevHash}) -> "${sec1Text.slice(prevStart + 1, prevStart + 1 + sec1M)}" (${nextHash}) in O(1).`);
        }
    };

    const handleSec1SlideLeft = () => {
        if (sec1Start <= 0) return;
        setSec1Start((s) => s - 1);
        setSec1LastSlide(null);
    };

    const handleToggleKidMode = () => {
        setKidMode((prev) => !prev);
        setSec1LastSlide(null);
    };

    // ─── Section 2: Full Rabin-Karp Detective + Spurious Hit Trap Catcher ─────
    const [detText, setDetText] = useState(DETECTIVE_PRESETS[1].text);
    const [detPattern, setDetPattern] = useState(DETECTIVE_PRESETS[1].pattern);
    const [detQ, setDetQ] = useState(DETECTIVE_PRESETS[1].q);
    const [detPresetNote, setDetPresetNote] = useState(DETECTIVE_PRESETS[1].note);
    const [detStepIdx, setDetStepIdx] = useState(0);
    const [detPlaying, setDetPlaying] = useState(false);
    const [detSpeed, setDetSpeed] = useState(1);

    const detSteps = useMemo(() => buildRabinKarpSteps(detText, detPattern, detQ), [detText, detPattern, detQ]);
    const detCurrent = detSteps[Math.min(detStepIdx, Math.max(0, detSteps.length - 1))] || null;

    useEffect(() => {
        if (!detPlaying || detStepIdx >= detSteps.length - 1) return undefined;
        const delay = Math.round(900 / detSpeed);
        const timer = setTimeout(() => {
            setDetStepIdx((idx) => {
                const next = Math.min(idx + 1, detSteps.length - 1);
                if (next >= detSteps.length - 1) setDetPlaying(false);
                return next;
            });
        }, delay);
        return () => clearTimeout(timer);
    }, [detPlaying, detStepIdx, detSteps.length, detSpeed]);

    const applyPreset = (preset) => {
        setDetPlaying(false);
        setDetText(preset.text);
        setDetPattern(preset.pattern);
        setDetQ(preset.q);
        setDetPresetNote(preset.note);
        setDetStepIdx(0);
        if (onLog) onLog(`Loaded Rabin-Karp preset: ${preset.label}`);
    };

    // ─── Section 3: Naive vs Rabin-Karp Speed Race ────────────────────────────
    const raceText = 'AAAAAAAAAB';
    const racePattern = 'AAAB';
    const raceData = useMemo(() => buildRaceSteps(raceText, racePattern), []);
    const [raceTick, setRaceTick] = useState(0);
    const [racePlaying, setRacePlaying] = useState(false);
    const [raceSpeed, setRaceSpeed] = useState(1);

    useEffect(() => {
        if (!racePlaying || raceTick >= raceData.timeline.length - 1) return undefined;
        const delay = Math.round(450 / raceSpeed);
        const timer = setTimeout(() => {
            setRaceTick((t) => {
                const next = Math.min(t + 1, raceData.timeline.length - 1);
                if (next >= raceData.timeline.length - 1) setRacePlaying(false);
                return next;
            });
        }, delay);
        return () => clearTimeout(timer);
    }, [racePlaying, raceTick, raceData.timeline.length, raceSpeed]);

    const raceCurrent = raceData.timeline[Math.min(raceTick, raceData.timeline.length - 1)];

    // ─── Mini Quiz State ──────────────────────────────────────────────────────
    const [quizAnswers, setQuizAnswers] = useState({});

    // Active line for Section 1 & Section 3
    const sec1ActiveLine = sec1LastSlide ? (kidMode ? 18 : 19) : 8;
    const sec2ActiveLine = detCurrent ? detCurrent.activeLine : 7;
    const sec3ActiveLine = raceCurrent?.rk?.activeLine || 11;

    const sections = [
        {
            id: 1,
            badge: '1 of 3',
            title: 'Magic Number Fingerprint & Rolling Window',
            subtitle: 'See how a 3-digit sliding window updates its fingerprint in O(1) without re-reading middle letters!'
        },
        {
            id: 2,
            badge: '2 of 3',
            title: 'Rabin-Karp Detective & Spurious Hit Catcher',
            subtitle: 'Watch hash fingerprints skip non-matches in 1 step & catch sneaky modulo collisions!'
        },
        {
            id: 3,
            badge: '3 of 3',
            title: 'Naive O(N × M) vs. Rabin-Karp O(N + M) Race',
            subtitle: 'Compare character-by-character brute force against rolling hash step counts live!'
        }
    ];

    return (
        <div className="space-y-6 bg-[#F8FAFC] p-4 sm:p-6 rounded-2xl border border-[#E2E8F0] text-[#0F172A]">
            {/* Header & Jargon Pills */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-sm">
                <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#ECFDF5] text-[#0F766E] text-xs font-semibold border border-[#CCFBF1] mb-2">
                            <Hash className="w-3.5 h-3.5" />
                            Module 9.2 · Pattern Search with Rabin-Karp
                        </div>
                        <h2 className="text-xl sm:text-2xl font-bold text-[#0F172A]">
                            Rolling Hash Substring Search (Rabin-Karp)
                        </h2>
                        <p className="text-sm text-[#475569] mt-1 max-w-3xl">
                            Turn text windows into number fingerprints so you can slide across the string in{' '}
                            <span className="font-semibold text-[#0F172A]">O(1) per step</span> and only verify characters when fingerprints match.
                        </p>
                    </div>
                </div>
                <div className="flex flex-wrap items-center gap-2 mt-4 pt-3 border-t border-[#E2E8F0]">
                    <span className="text-xs font-semibold text-[#475569] mr-1">Key Terms (click or hover):</span>
                    <JargonTip term="Polynomial Rolling Hash" />
                    <JargonTip term="Base d & Prime Modulus q" />
                    <JargonTip term="O(1) Window Slide" />
                    <JargonTip term="Spurious Hit (Hash Collision)" />
                    <JargonTip term="Negative Modulo Fix (tHash < 0)" />
                    <JargonTip term="Average O(N + M) vs. Worst-Case O(N * M)" />
                </div>
            </div>

            {/* Top-Level 3-Card Section Selector */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {sections.map((sec) => {
                    const isActive = activeSection === sec.id;
                    return (
                        <button
                            key={sec.id}
                            type="button"
                            onClick={() => setActiveSection(sec.id)}
                            className={`text-left p-4 rounded-2xl border transition-all bg-white ${
                                isActive
                                    ? 'border-[#134E4A] ring-2 ring-[#134E4A]/15 shadow-sm'
                                    : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
                            }`}
                        >
                            <div className="flex items-center justify-between gap-2 mb-1.5">
                                <span
                                    className={`px-2.5 py-0.5 rounded-full text-[11px] font-bold ${
                                        isActive
                                            ? 'bg-[#134E4A] text-white'
                                            : 'bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]'
                                    }`}
                                >
                                    {sec.badge}
                                </span>
                                {isActive && (
                                    <span className="text-[11px] font-semibold text-[#0F766E]">Active Lab</span>
                                )}
                            </div>
                            <div className="font-bold text-sm text-[#0F172A]">{sec.title}</div>
                            <p className="text-xs text-[#475569] mt-1 leading-relaxed">{sec.subtitle}</p>
                        </button>
                    );
                })}
            </div>

            {/* ══════════════════════════════════════════════════════════════════
                SECTION 1: MAGIC NUMBER FINGERPRINT & ROLLING WINDOW
               ══════════════════════════════════════════════════════════════════ */}
            {activeSection === 1 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    <div className="lg:col-span-7 space-y-4">
                        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-sm space-y-5">
                            <div className="flex flex-wrap items-center justify-between gap-3">
                                <div>
                                    <h3 className="text-base font-bold text-[#0F172A]">
                                        1. The &ldquo;Magic Number Fingerprint&rdquo; Game
                                    </h3>
                                    <p className="text-xs text-[#475569] mt-0.5">
                                        {kidMode
                                            ? 'Base-10 Kid Mode: A=1, B=2, C=3, D=4 → "ABC" becomes 123!'
                                            : 'Real Code Mode: Base d=256 (ASCII codes) wrapped with Prime Modulus q=101.'}
                                    </p>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleToggleKidMode}
                                    className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] bg-[#F8FAFC] hover:bg-[#EFF6FF] hover:border-[#1D4ED8] hover:text-[#1D4ED8] text-[#0F172A] transition-colors"
                                >
                                    {kidMode
                                        ? 'Switch to Base-256 Mod Prime q=101'
                                        : 'Switch to Base-10 Kid Mode'}
                                </button>
                            </div>

                            {/* 7-Letter Text Tiles with 3-Letter Sliding Window */}
                            <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0]">
                                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                    <span className="text-xs font-semibold text-[#475569]">
                                        Text Buffer (Window size M = 3, index [{sec1Start}..{sec1Start + sec1M - 1}])
                                    </span>
                                    <span className="px-3 py-1 rounded-full text-xs font-bold bg-[#EFF6FF] text-[#1D4ED8] border border-[#BFDBFE]">
                                        Window &ldquo;{sec1Text.slice(sec1Start, sec1Start + sec1M)}&rdquo; Hash = {currentSec1Hash}
                                    </span>
                                </div>

                                <div className="flex flex-wrap justify-center gap-2.5 py-2">
                                    {sec1Text.split('').map((ch, idx) => {
                                        const inWindow = idx >= sec1Start && idx < sec1Start + sec1M;
                                        const isExiting = sec1LastSlide && idx === sec1LastSlide.prevStart;
                                        const isEntering = sec1LastSlide && idx === sec1LastSlide.nextStart + sec1M - 1;
                                        const isShiftedMiddle =
                                            sec1LastSlide &&
                                            idx > sec1LastSlide.prevStart &&
                                            idx < sec1LastSlide.nextStart + sec1M - 1;

                                        let boxStyle = 'bg-white border-[#CBD5E1] text-[#0F172A]';
                                        let roleTag = null;
                                        if (isExiting) {
                                            boxStyle = 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]';
                                            roleTag = 'Dropped';
                                        } else if (isEntering) {
                                            boxStyle = 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8] ring-2 ring-[#1D4ED8]/20';
                                            roleTag = 'Added';
                                        } else if (isShiftedMiddle) {
                                            boxStyle = 'bg-[#FEF3C7] border-[#B45309] text-[#B45309]';
                                            roleTag = 'Shifted ×' + baseD;
                                        } else if (inWindow) {
                                            boxStyle = 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8] ring-2 ring-[#1D4ED8]/15';
                                        }

                                        return (
                                            <div key={idx} className="flex flex-col items-center">
                                                <div
                                                    className={`w-14 h-16 rounded-xl border-2 flex flex-col items-center justify-center font-bold transition-all ${boxStyle}`}
                                                >
                                                    <span className="text-lg">{ch}</span>
                                                    <span className="text-[11px] font-mono opacity-80">
                                                        val={charVal(ch)}
                                                    </span>
                                                </div>
                                                <span className="text-[11px] font-mono text-[#475569] mt-1">
                                                    [{idx}]
                                                </span>
                                                {roleTag && (
                                                    <span className="text-[10px] font-semibold mt-0.5 text-[#475569]">
                                                        {roleTag}
                                                    </span>
                                                )}
                                            </div>
                                        );
                                    })}
                                </div>

                                {/* Controls */}
                                <div className="flex flex-wrap items-center justify-center gap-2.5 mt-4 pt-3 border-t border-[#E2E8F0]">
                                    <button
                                        type="button"
                                        onClick={handleSec1SlideLeft}
                                        disabled={sec1Start <= 0}
                                        className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold border border-[#CBD5E1] bg-white text-[#0F172A] hover:bg-[#F8FAFC] disabled:opacity-40"
                                    >
                                        <SkipBack className="w-3.5 h-3.5" />
                                        Slide Left
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleSec1SlideRight}
                                        disabled={sec1Start >= sec1Text.length - sec1M}
                                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white disabled:opacity-40 shadow-sm"
                                    >
                                        Slide Window Right (O(1))
                                        <SkipForward className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSec1Start(0);
                                            setSec1LastSlide(null);
                                        }}
                                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border border-[#CBD5E1] bg-white text-[#475569] hover:text-[#0F172A]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                        Reset
                                    </button>
                                </div>
                            </div>

                            {/* 3-Step Rolling Hash Calculator Card */}
                            <div className="rounded-xl border border-[#E2E8F0] bg-white p-4">
                                <div className="text-xs font-bold text-[#0F172A] mb-3 flex items-center gap-2">
                                    <Sparkles className="w-4 h-4 text-[#134E4A]" />
                                    3-Step O(1) Rolling Hash Calculator
                                </div>
                                {sec1LastSlide ? (
                                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                        <div className="p-3 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] text-[#BE123C]">
                                            <div className="text-[11px] font-bold uppercase tracking-wide">
                                                Step 1 · Drop Leftmost
                                            </div>
                                            <div className="text-xs mt-1">
                                                Remove &lsquo;{sec1LastSlide.outChar}&rsquo; ({sec1LastSlide.outVal} × {placeH})
                                            </div>
                                            <div className="font-mono text-sm font-bold mt-1.5">
                                                {sec1LastSlide.prevHash} − {sec1LastSlide.outVal * placeH} = {sec1LastSlide.afterDrop}
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309]">
                                            <div className="text-[11px] font-bold uppercase tracking-wide">
                                                Step 2 · Shift Left (× {baseD})
                                            </div>
                                            <div className="text-xs mt-1">
                                                Make room for the new rightmost digit
                                            </div>
                                            <div className="font-mono text-sm font-bold mt-1.5">
                                                {sec1LastSlide.afterDrop} × {baseD} = {sec1LastSlide.afterShift}
                                            </div>
                                        </div>
                                        <div className="p-3 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-[#1D4ED8]">
                                            <div className="text-[11px] font-bold uppercase tracking-wide">
                                                Step 3 · Add Incoming
                                            </div>
                                            <div className="text-xs mt-1">
                                                Add &lsquo;{sec1LastSlide.inChar}&rsquo; ({sec1LastSlide.inVal}){!kidMode ? ` mod ${modQ}` : ''}
                                            </div>
                                            <div className="font-mono text-sm font-bold mt-1.5">
                                                {sec1LastSlide.afterShift} + {sec1LastSlide.inVal} {!kidMode ? `mod ${modQ} ` : ''}= {sec1LastSlide.nextHash}
                                            </div>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="p-3 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-xs text-[#475569]">
                                        Click <span className="font-semibold text-[#134E4A]">Slide Window Right (O(1))</span> above to watch the 3-step rolling hash update without re-reading the middle letters!
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-5 space-y-4">
                        <ReferenceCodeCard
                            activeLine={sec1ActiveLine}
                            lang={codeLang}
                            onLangChange={setCodeLang}
                            title="Rolling Hash Code Sync"
                        />
                        <div className="flex justify-end">
                            <button
                                type="button"
                                onClick={() => setActiveSection(2)}
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white shadow-sm"
                            >
                                Next Visualization
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ══════════════════════════════════════════════════════════════════
                SECTION 2: FULL RABIN-KARP DETECTIVE + SPURIOUS HIT CATCHER
               ══════════════════════════════════════════════════════════════════ */}
            {activeSection === 2 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    <div className="lg:col-span-7 space-y-4">
                        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-sm space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                    <h3 className="text-base font-bold text-[#0F172A]">
                                        2. Rabin-Karp Detective &amp; Spurious Hit Trap Catcher
                                    </h3>
                                    <p className="text-xs text-[#475569] mt-0.5">
                                        {detPresetNote}
                                    </p>
                                </div>
                            </div>

                            {/* Presets */}
                            <div className="flex flex-wrap gap-2">
                                {DETECTIVE_PRESETS.map((preset) => (
                                    <button
                                        key={preset.id}
                                        type="button"
                                        onClick={() => applyPreset(preset)}
                                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-colors ${
                                            detText === preset.text && detPattern === preset.pattern && detQ === preset.q
                                                ? 'bg-[#ECFDF5] text-[#0F766E] border-[#134E4A]'
                                                : 'bg-[#F8FAFC] text-[#475569] border-[#E2E8F0] hover:border-[#CBD5E1] hover:text-[#0F172A]'
                                        }`}
                                    >
                                        {preset.label}
                                    </button>
                                ))}
                            </div>

                            {/* Editable Text, Pattern & Prime q */}
                            <div className="grid grid-cols-1 sm:grid-cols-12 gap-3">
                                <div className="sm:col-span-6">
                                    <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                                        Text (N = {detText.length})
                                    </label>
                                    <input
                                        type="text"
                                        value={detText}
                                        maxLength={18}
                                        onChange={(e) => {
                                            setDetPlaying(false);
                                            setDetText(e.target.value.toUpperCase());
                                            setDetStepIdx(0);
                                        }}
                                        className="w-full px-3 py-1.5 rounded-xl border border-[#CBD5E1] text-sm font-mono text-[#0F172A] focus:outline-none focus:border-[#134E4A]"
                                    />
                                </div>
                                <div className="sm:col-span-4">
                                    <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                                        Pattern (M = {detPattern.length})
                                    </label>
                                    <input
                                        type="text"
                                        value={detPattern}
                                        maxLength={8}
                                        onChange={(e) => {
                                            setDetPlaying(false);
                                            setDetPattern(e.target.value.toUpperCase());
                                            setDetStepIdx(0);
                                        }}
                                        className="w-full px-3 py-1.5 rounded-xl border border-[#CBD5E1] text-sm font-mono text-[#0F172A] focus:outline-none focus:border-[#134E4A]"
                                    />
                                </div>
                                <div className="sm:col-span-2">
                                    <label className="block text-[11px] font-semibold text-[#475569] mb-1">
                                        Prime q
                                    </label>
                                    <select
                                        value={detQ}
                                        onChange={(e) => {
                                            setDetPlaying(false);
                                            setDetQ(Number(e.target.value));
                                            setDetStepIdx(0);
                                        }}
                                        className="w-full px-2 py-1.5 rounded-xl border border-[#CBD5E1] text-sm font-mono text-[#0F172A] bg-white focus:outline-none focus:border-[#134E4A]"
                                    >
                                        <option value={13}>13</option>
                                        <option value={101}>101</option>
                                    </select>
                                </div>
                            </div>

                            {/* Pinned Pattern Hash vs Live Window Hash */}
                            {detCurrent ? (
                                <div className="p-4 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] space-y-4">
                                    <div className="flex flex-wrap items-center justify-between gap-2">
                                        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] text-xs font-bold">
                                            <Search className="w-3.5 h-3.5" />
                                            Pattern &ldquo;{detPattern}&rdquo; Fingerprint = {detCurrent.pHash} (mod {detQ})
                                        </div>
                                        <div
                                            className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold ${
                                                detCurrent.verifyResult === 'true_match'
                                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                                    : detCurrent.verifyResult === 'spurious_hit'
                                                        ? 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]'
                                                        : 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]'
                                            }`}
                                        >
                                            Current Window Hash = {detCurrent.tHash}
                                        </div>
                                    </div>

                                    {/* Character Tiles */}
                                    <div className="flex flex-wrap justify-center gap-2 py-2">
                                        {detText.split('').map((ch, idx) => {
                                            const inWindow =
                                                idx >= detCurrent.windowStart &&
                                                idx < detCurrent.windowStart + detPattern.length;
                                            const isLockedMatch = detCurrent.matchedIndices.some(
                                                (start) => idx >= start && idx < start + detPattern.length
                                            );

                                            let tileClass = 'bg-white border-[#CBD5E1] text-[#0F172A]';
                                            if (inWindow) {
                                                if (detCurrent.verifyResult === 'true_match') {
                                                    tileClass = 'bg-[#ECFDF5] border-[#047857] text-[#047857] ring-2 ring-[#047857]/20';
                                                } else if (detCurrent.verifyResult === 'spurious_hit') {
                                                    tileClass = 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C] ring-2 ring-[#BE123C]/20';
                                                } else if (detCurrent.type === 'roll') {
                                                    tileClass = 'bg-[#FEF3C7] border-[#B45309] text-[#B45309]';
                                                } else {
                                                    tileClass = 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8] ring-2 ring-[#1D4ED8]/15';
                                                }
                                            } else if (isLockedMatch) {
                                                tileClass = 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]';
                                            }

                                            return (
                                                <div key={idx} className="flex flex-col items-center">
                                                    <div
                                                        className={`w-10 h-12 rounded-xl border-2 flex items-center justify-center font-mono text-base font-bold transition-all ${tileClass}`}
                                                    >
                                                        {ch}
                                                    </div>
                                                    <span className="text-[10px] font-mono text-[#475569] mt-1">
                                                        {idx}
                                                    </span>
                                                </div>
                                            );
                                        })}
                                    </div>

                                    {/* Speech Bubble Feedback */}
                                    <div
                                        className={`p-3 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                                            detCurrent.verifyResult === 'true_match'
                                                ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                                                : detCurrent.verifyResult === 'spurious_hit'
                                                    ? 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C]'
                                                    : detCurrent.type === 'roll'
                                                        ? 'bg-[#FEF3C7] border-[#FDE68A] text-[#B45309]'
                                                        : 'bg-white border-[#E2E8F0] text-[#0F172A]'
                                        }`}
                                    >
                                        {detCurrent.verifyResult === 'true_match' ? (
                                            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
                                        ) : detCurrent.verifyResult === 'spurious_hit' ? (
                                            <ShieldAlert className="w-4 h-4 shrink-0 mt-0.5" />
                                        ) : (
                                            <Zap className="w-4 h-4 shrink-0 mt-0.5 text-[#1D4ED8]" />
                                        )}
                                        <span className="font-medium">{detCurrent.message}</span>
                                    </div>

                                    {/* Stat Counters */}
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                        <div className="p-2.5 rounded-xl bg-white border border-[#E2E8F0] text-center">
                                            <div className="text-[11px] text-[#475569]">Window Index</div>
                                            <div className="text-base font-bold text-[#0F172A]">
                                                {detCurrent.windowStart} / {Math.max(0, detText.length - detPattern.length)}
                                            </div>
                                        </div>
                                        <div className="p-2.5 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-center">
                                            <div className="text-[11px] text-[#1D4ED8]">Hash Skips (O(1))</div>
                                            <div className="text-base font-bold text-[#1D4ED8]">{detCurrent.skips}</div>
                                        </div>
                                        <div className="p-2.5 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] text-center">
                                            <div className="text-[11px] text-[#BE123C]">Spurious Hits Caught</div>
                                            <div className="text-base font-bold text-[#BE123C]">{detCurrent.spurious}</div>
                                        </div>
                                        <div className="p-2.5 rounded-xl bg-[#ECFDF5] border border-[#A7F3D0] text-center">
                                            <div className="text-[11px] text-[#047857]">True Matches Found</div>
                                            <div className="text-base font-bold text-[#047857]">{detCurrent.matches}</div>
                                        </div>
                                    </div>

                                    {/* Playback Controls */}
                                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#E2E8F0]">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setDetPlaying(false);
                                                    setDetStepIdx((i) => Math.max(0, i - 1));
                                                }}
                                                disabled={detStepIdx <= 0}
                                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] bg-white text-[#0F172A] disabled:opacity-40"
                                            >
                                                <SkipBack className="w-3.5 h-3.5" />
                                                Back
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => setDetPlaying((p) => !p)}
                                                className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white"
                                            >
                                                {detPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                                {detPlaying ? 'Pause' : 'Auto-Play'}
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setDetPlaying(false);
                                                    setDetStepIdx((i) => Math.min(detSteps.length - 1, i + 1));
                                                }}
                                                disabled={detStepIdx >= detSteps.length - 1}
                                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] bg-white text-[#0F172A] disabled:opacity-40"
                                            >
                                                Step
                                                <SkipForward className="w-3.5 h-3.5" />
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setDetPlaying(false);
                                                    setDetStepIdx(0);
                                                }}
                                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] bg-white text-[#475569]"
                                            >
                                                <RotateCcw className="w-3.5 h-3.5" />
                                                Reset
                                            </button>
                                        </div>
                                        <div className="flex items-center gap-1">
                                            {[1, 2, 4].map((spd) => (
                                                <button
                                                    key={spd}
                                                    type="button"
                                                    onClick={() => setDetSpeed(spd)}
                                                    className={`px-2 py-1 rounded-lg text-[11px] font-bold border ${
                                                        detSpeed === spd
                                                            ? 'bg-[#EFF6FF] text-[#1D4ED8] border-[#1D4ED8]'
                                                            : 'bg-white text-[#475569] border-[#E2E8F0]'
                                                    }`}
                                                >
                                                    {spd}x
                                                </button>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            ) : (
                                <div className="p-4 rounded-xl bg-[#FFF1F2] border border-[#FECDD3] text-xs text-[#BE123C]">
                                    Enter a valid Pattern shorter than or equal to Text to start searching.
                                </div>
                            )}
                        </div>
                    </div>

                    <div className="lg:col-span-5 space-y-4">
                        <ReferenceCodeCard
                            activeLine={sec2ActiveLine}
                            lang={codeLang}
                            onLangChange={setCodeLang}
                            title="Rabin-Karp Execution Trace"
                        />
                        <div className="flex justify-end">
                            <button
                                type="button"
                                onClick={() => setActiveSection(3)}
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white shadow-sm"
                            >
                                Next Visualization
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ══════════════════════════════════════════════════════════════════
                SECTION 3: NAIVE O(N x M) VS RABIN-KARP O(N + M) SPEED RACE
               ══════════════════════════════════════════════════════════════════ */}
            {activeSection === 3 && (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                    <div className="lg:col-span-7 space-y-4">
                        <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-sm space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div>
                                    <h3 className="text-base font-bold text-[#0F172A]">
                                        3. Naive O(N × M) vs. Rabin-Karp O(N + M) Speed Race
                                    </h3>
                                    <p className="text-xs text-[#475569] mt-0.5">
                                        Worst-case repetitive input: Text = <code className="font-mono font-bold text-[#0F172A]">&ldquo;{raceText}&rdquo;</code>, Pattern = <code className="font-mono font-bold text-[#0F172A]">&ldquo;{racePattern}&rdquo;</code>
                                    </p>
                                </div>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] text-xs font-bold">
                                    <Gauge className="w-3.5 h-3.5" />
                                    {raceData.naiveTotal} vs. {raceData.rkTotal} ops
                                </span>
                            </div>

                            {/* Track 1: Naive */}
                            <div className="p-4 rounded-xl bg-[#FFF1F2]/60 border border-[#FECDD3] space-y-2.5">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold text-[#BE123C]">
                                        Top Track · Naive Brute-Force O(N × M)
                                    </span>
                                    <span className="text-xs font-mono font-bold text-[#BE123C]">
                                        Comparisons: {raceCurrent.naive.totalOps} / {raceData.naiveTotal}
                                    </span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {raceText.split('').map((ch, idx) => {
                                        const isWin =
                                            idx >= raceCurrent.naive.windowStart &&
                                            idx < raceCurrent.naive.windowStart + racePattern.length;
                                        const isCur = idx === raceCurrent.naive.windowStart + raceCurrent.naive.compareIdx;
                                        return (
                                            <div
                                                key={idx}
                                                className={`w-8 h-9 rounded-lg border flex items-center justify-center font-mono text-xs font-bold ${
                                                    isCur
                                                        ? raceCurrent.naive.found
                                                            ? 'bg-[#ECFDF5] border-[#047857] text-[#047857]'
                                                            : 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C] ring-2 ring-[#BE123C]/20'
                                                        : isWin
                                                            ? 'bg-white border-[#FDA4AF] text-[#0F172A]'
                                                            : 'bg-white border-[#E2E8F0] text-[#475569]'
                                                }`}
                                            >
                                                {ch}
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="w-full h-2.5 rounded-full bg-white border border-[#FECDD3] overflow-hidden">
                                    <div
                                        className="h-full bg-[#BE123C] transition-all"
                                        style={{ width: `${(raceCurrent.naive.totalOps / raceData.naiveTotal) * 100}%` }}
                                    />
                                </div>
                                <div className="text-xs text-[#BE123C] font-medium">{raceCurrent.naive.desc}</div>
                            </div>

                            {/* Track 2: Rabin-Karp */}
                            <div className="p-4 rounded-xl bg-[#ECFDF5]/60 border border-[#A7F3D0] space-y-2.5">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs font-bold text-[#047857]">
                                        Bottom Track · Rabin-Karp Rolling Hash O(N + M)
                                    </span>
                                    <span className="text-xs font-mono font-bold text-[#047857]">
                                        Operations: {raceCurrent.rk.totalOps} / {raceData.rkTotal}
                                    </span>
                                </div>
                                <div className="flex flex-wrap gap-1.5">
                                    {raceText.split('').map((ch, idx) => {
                                        const isWin =
                                            idx >= raceCurrent.rk.windowStart &&
                                            idx < raceCurrent.rk.windowStart + racePattern.length;
                                        return (
                                            <div
                                                key={idx}
                                                className={`w-8 h-9 rounded-lg border flex items-center justify-center font-mono text-xs font-bold ${
                                                    isWin
                                                        ? raceCurrent.rk.matched
                                                            ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] ring-2 ring-[#047857]/25'
                                                            : 'bg-[#EFF6FF] border-[#1D4ED8] text-[#1D4ED8]'
                                                        : 'bg-white border-[#E2E8F0] text-[#475569]'
                                                }`}
                                            >
                                                {ch}
                                            </div>
                                        );
                                    })}
                                </div>
                                <div className="w-full h-2.5 rounded-full bg-white border border-[#A7F3D0] overflow-hidden">
                                    <div
                                        className="h-full bg-[#047857] transition-all"
                                        style={{ width: `${(raceCurrent.rk.totalOps / raceData.rkTotal) * 100}%` }}
                                    />
                                </div>
                                <div className="text-xs text-[#047857] font-medium">{raceCurrent.rk.desc}</div>
                            </div>

                            {/* Race Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pt-1">
                                <div className="flex flex-wrap items-center gap-2">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setRacePlaying(false);
                                            setRaceTick((t) => Math.max(0, t - 1));
                                        }}
                                        disabled={raceTick <= 0}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] bg-white text-[#0F172A] disabled:opacity-40"
                                    >
                                        <SkipBack className="w-3.5 h-3.5" />
                                        Back
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setRacePlaying((p) => !p)}
                                        className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white"
                                    >
                                        {racePlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                        {racePlaying ? 'Pause Race' : 'Start Race'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setRacePlaying(false);
                                            setRaceTick((t) => Math.min(raceData.timeline.length - 1, t + 1));
                                        }}
                                        disabled={raceTick >= raceData.timeline.length - 1}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] bg-white text-[#0F172A] disabled:opacity-40"
                                    >
                                        Step
                                        <SkipForward className="w-3.5 h-3.5" />
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setRacePlaying(false);
                                            setRaceTick(0);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] bg-white text-[#475569]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                        Reset
                                    </button>
                                </div>
                                <div className="flex items-center gap-1">
                                    {[1, 2, 4].map((spd) => (
                                        <button
                                            key={spd}
                                            type="button"
                                            onClick={() => setRaceSpeed(spd)}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-bold border ${
                                                raceSpeed === spd
                                                    ? 'bg-[#EFF6FF] text-[#1D4ED8] border-[#1D4ED8]'
                                                    : 'bg-white text-[#475569] border-[#E2E8F0]'
                                            }`}
                                        >
                                            {spd}x
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Why Modulo Prime q Matters Callout */}
                            <div className="p-3.5 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] text-xs text-[#1D4ED8] leading-relaxed">
                                <span className="font-bold">Why Modulo Prime q Matters:</span> Using a large prime modulus (like{' '}
                                <code className="font-mono font-bold">q = 101</code> or <code className="font-mono font-bold">10^9 + 7</code>) distributes hash remainders uniformly across buckets, keeping spurious collisions near zero so Rabin-Karp maintains <code className="font-mono font-bold">O(N + M)</code> speed!
                            </div>
                        </div>
                    </div>

                    <div className="lg:col-span-5 space-y-4">
                        <ReferenceCodeCard
                            activeLine={sec3ActiveLine}
                            lang={codeLang}
                            onLangChange={setCodeLang}
                            title="Rabin-Karp Speed Comparison Sync"
                        />
                        <div className="flex justify-end">
                            <button
                                type="button"
                                onClick={() => setActiveSection(1)}
                                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white shadow-sm"
                            >
                                Back to Section 1
                                <ArrowRight className="w-4 h-4" />
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* ══════════════════════════════════════════════════════════════════
                REFERENCING CODE & LINE-BY-LINE LOOKUP TABLE
               ══════════════════════════════════════════════════════════════════ */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-sm">
                <h3 className="text-base font-bold text-[#0F172A] mb-1">
                    Referencing Code &amp; Line-by-Line Lookup Table
                </h3>
                <p className="text-xs text-[#475569] mb-4">
                    Map each visual step in Rabin-Karp directly to its exact line in the C++ reference implementation.
                </p>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] border-b border-[#E2E8F0] text-[#475569]">
                                <th className="py-2.5 px-3 font-semibold">Lines</th>
                                <th className="py-2.5 px-3 font-semibold">Code Statement</th>
                                <th className="py-2.5 px-3 font-semibold">Visual Action &amp; Purpose</th>
                                <th className="py-2.5 px-3 font-semibold">Cost</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] bg-white">
                            {CODE_LOOKUP_ROWS.map((row) => (
                                <tr key={row.line} className="hover:bg-[#F8FAFC]">
                                    <td className="py-2.5 px-3 font-mono font-bold text-[#134E4A] whitespace-nowrap">
                                        {row.line}
                                    </td>
                                    <td className="py-2.5 px-3 font-mono text-[#0F172A]">
                                        {row.snippet}
                                    </td>
                                    <td className="py-2.5 px-3 text-[#475569]">{row.role}</td>
                                    <td className="py-2.5 px-3 font-mono font-semibold text-[#1D4ED8] whitespace-nowrap">
                                        {row.cost}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* ══════════════════════════════════════════════════════════════════
                CHECK YOUR UNDERSTANDING MINI QUIZ
               ══════════════════════════════════════════════════════════════════ */}
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-5 shadow-sm space-y-4">
                <div>
                    <h3 className="text-base font-bold text-[#0F172A]">Check Your Understanding</h3>
                    <p className="text-xs text-[#475569]">
                        Test your intuition on rolling hashes, spurious hits, and Rabin-Karp complexity.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {QUIZ_QUESTIONS.map((q) => {
                        const selected = quizAnswers[q.id];
                        const isAnswered = selected !== undefined;
                        const isCorrect = selected === q.correctIndex;
                        return (
                            <div
                                key={q.id}
                                className="p-4 rounded-xl border border-[#E2E8F0] bg-[#F8FAFC] flex flex-col justify-between gap-3"
                            >
                                <div className="space-y-2.5">
                                    <div className="text-xs font-bold text-[#0F172A]">
                                        Q{q.id}. {q.question}
                                    </div>
                                    <div className="space-y-1.5">
                                        {q.options.map((opt, idx) => {
                                            const picked = selected === idx;
                                            let btnStyle = 'bg-white border-[#CBD5E1] text-[#0F172A] hover:border-[#134E4A]';
                                            if (isAnswered && idx === q.correctIndex) {
                                                btnStyle = 'bg-[#ECFDF5] border-[#047857] text-[#047857] font-semibold';
                                            } else if (picked && !isCorrect) {
                                                btnStyle = 'bg-[#FFF1F2] border-[#BE123C] text-[#BE123C]';
                                            }
                                            return (
                                                <button
                                                    key={idx}
                                                    type="button"
                                                    onClick={() =>
                                                        setQuizAnswers((prev) => ({ ...prev, [q.id]: idx }))
                                                    }
                                                    className={`w-full text-left px-3 py-2 rounded-lg border text-xs transition-colors ${btnStyle}`}
                                                >
                                                    {opt}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                                {isAnswered && (
                                    <div
                                        className={`p-2.5 rounded-lg text-[11px] flex items-start gap-1.5 border ${
                                            isCorrect
                                                ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                                                : 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C]'
                                        }`}
                                    >
                                        {isCorrect ? (
                                            <CheckCircle2 className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                                        ) : (
                                            <XCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                                        )}
                                        <span>{q.explanation}</span>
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
