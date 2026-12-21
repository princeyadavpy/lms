import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Plus,
    RotateCcw,
    Search,
    SlidersHorizontal,
    Terminal,
    ToggleRight,
} from 'lucide-react';

const QUICK_WORDS = ['apple', 'banana', 'mango', 'pizza', 'cat'];
const RANDOM_POOL = ['alpha', 'beta', 'gamma', 'delta', 'omega', 'kiwi', 'plum', 'fig', 'pear', 'lime'];

const QUICK_REF_ROWS = [
    { item: 'Space', detail: 'Tiny Bit Array of 0s & 1s — never stores the actual words' },
    { item: 'Time', detail: 'O(k) Insert & Lookup (just k fast hash calculations)' },
    { item: 'Rule 1 (Any 0)', detail: 'DEFINITELY NOT Here (0% false negatives)' },
    { item: 'Rule 2 (All 1s)', detail: 'PROBABLY Here (False Positive possible; no deletes in basic filter)' },
];

function computeHashes(word, m = 12, k = 3) {
    const clean = word.trim().toLowerCase() || 'item';
    if (m === 12 && k === 3) {
        if (clean === 'cat') return [1, 4, 8];
        if (clean === 'dog') return [2, 4, 10];
        if (clean === 'bird') return [1, 2, 10];
    }
    let h1 = 0;
    let h2 = 7;
    for (let i = 0; i < clean.length; i += 1) {
        const ch = clean.charCodeAt(i);
        h1 = (h1 * 31 + ch) % m;
        h2 = (h2 * 17 + ch * (i + 3)) % m;
    }
    const out = [];
    for (let j = 0; j < k; j += 1) {
        out.push((h1 + j * (h2 || 1) + j * j) % m);
    }
    return out;
}

export default function DsaBloomFilterVisualizer() {
    const [activeTab, setActiveTab] = useState('switchboard'); // 'switchboard' | 'trap' | 'lab'
    const [copied, setCopied] = useState(false);

    // Tab 1: Magic Switchboard (12-bit)
    const [bits, setBits] = useState(() => new Array(12).fill(0));
    const [addedWords, setAddedWords] = useState([]);
    const [wordInput, setWordInput] = useState('apple');
    const [lastCheck, setLastCheck] = useState(null); // { word, hashes, present }

    // Tab 2: False Positive Trap
    const [trapLoaded, setTrapLoaded] = useState(false);
    const [birdChecked, setBirdChecked] = useState(false);

    // Tab 3: Size Lab
    const [labM, setLabM] = useState(16);
    const [labK, setLabK] = useState(3);
    const [labBits, setLabBits] = useState(() => new Array(16).fill(0));
    const [labCount, setLabCount] = useState(0);

    const [traceLogs, setTraceLogs] = useState([
        'Bloom Filter ready! Add words to flip switches ON, then check membership in O(k).',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const addWordToSwitchboard = (rawWord) => {
        const w = rawWord.trim().toLowerCase();
        if (!w) return;
        const hs = computeHashes(w, 12, 3);
        setBits((prev) => {
            const next = [...prev];
            hs.forEach((idx) => {
                next[idx] = 1;
            });
            return next;
        });
        setAddedWords((prev) => (prev.includes(w) ? prev : [...prev, w]));
        setLastCheck({ word: w, hashes: hs, action: 'add', present: true });
        appendTrace(`Added "${w}" -> flipped switches [${hs.join(', ')}] ON (1).`);
    };

    const checkWordInSwitchboard = (rawWord) => {
        const w = rawWord.trim().toLowerCase();
        if (!w) return;
        const hs = computeHashes(w, 12, 3);
        const present = hs.every((idx) => bits[idx] === 1);
        setLastCheck({ word: w, hashes: hs, action: 'check', present });
        appendTrace(
            present
                ? `Check "${w}" [${hs.join(', ')}]: All 1s -> PROBABLY PRESENT!`
                : `Check "${w}" [${hs.join(', ')}]: Found a 0 -> DEFINITELY NOT HERE!`
        );
    };

    const trapBits = (() => {
        const arr = new Array(12).fill(0);
        if (trapLoaded) {
            [1, 4, 8, 2, 10].forEach((i) => {
                arr[i] = 1;
            });
        }
        return arr;
    })();

    const labOnCount = labBits.filter((b) => b === 1).length;
    const estFpRate = ((1 - Math.exp((-labK * labCount) / labM)) ** labK) * 100;

    const codeLines = (() => {
        if (activeTab === 'switchboard') {
            return [
                'vector<int> bits(12, 0);',
                'void add(string w) { for (int h : hashes(w)) bits[h] = 1; }',
                'bool maybeHas(string w) {',
                '    for (int h : hashes(w)) if (bits[h] == 0) return false;',
                '    return true; // All 1s -> Probably present!',
                '}',
            ];
        }
        if (activeTab === 'trap') {
            return [
                'add("cat");  // flips [1, 4, 8] -> 1',
                'add("dog");  // flips [2, 4, 10] -> 1',
                '// Now check "bird" -> hashes [1, 2, 10]:',
                'maybeHas("bird"); // returns true (FALSE POSITIVE!)',
            ];
        }
        return [
            `int m = ${labM}, k = ${labK}, n = ${labCount};`,
            '// False positive probability:',
            `double fp = pow(1 - exp(-k * n / (double)m), k); // ~${estFpRate.toFixed(1)}%`,
        ];
    })();

    const activeLine = (() => {
        if (activeTab === 'switchboard') {
            if (!lastCheck) return 1;
            if (lastCheck.action === 'add') return 2;
            return lastCheck.present ? 5 : 4;
        }
        if (activeTab === 'trap') return birdChecked ? 4 : 2;
        return 3;
    })();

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
                        MODULE 9.12
                    </span>
                    {[
                        { id: 'switchboard', label: '1. Magic Switchboard (Add & Check)', icon: <ToggleRight className="w-3.5 h-3.5" /> },
                        { id: 'trap', label: '2. False Positive Trap (Why "Maybe"?)', icon: <AlertTriangle className="w-3.5 h-3.5" /> },
                        { id: 'lab', label: '3. Playable Size Lab (Tune m & k)', icon: <SlidersHorizontal className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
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
                {/* Left Panel */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ bloom_filter.cpp</span>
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

                {/* Right Panel */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'switchboard' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center gap-1.5 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <input
                                    type="text"
                                    value={wordInput}
                                    onChange={(e) => setWordInput(e.target.value)}
                                    placeholder="Type a word..."
                                    className="w-28 px-2.5 py-1 rounded-lg text-xs font-mono border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                />
                                <button
                                    type="button"
                                    onClick={() => addWordToSwitchboard(wordInput)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <Plus className="w-3.5 h-3.5" /> Add Word
                                </button>
                                <button
                                    type="button"
                                    onClick={() => checkWordInSwitchboard(wordInput)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <Search className="w-3.5 h-3.5" /> Check Word
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setBits(new Array(12).fill(0));
                                        setAddedWords([]);
                                        setLastCheck(null);
                                    }}
                                    className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <div className="flex flex-wrap gap-1.5 mb-2.5">
                                {QUICK_WORDS.map((w) => (
                                    <button
                                        key={w}
                                        type="button"
                                        onClick={() => setWordInput(w)}
                                        className="px-2 py-0.5 rounded-full text-[11px] font-mono border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    >
                                        {w}
                                    </button>
                                ))}
                            </div>

                            {/* 12-bit Switch Array */}
                            <div className="grid grid-cols-6 sm:grid-cols-12 gap-1 mb-2.5 font-mono text-xs text-center">
                                {bits.map((b, idx) => {
                                    const isHighlighted = lastCheck?.hashes.includes(idx);
                                    return (
                                        <div
                                            key={idx}
                                            className={`rounded-lg border-2 py-1.5 font-bold ${
                                                b === 1
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B]'
                                            } ${isHighlighted ? 'ring-2 ring-amber-400' : ''}`}
                                        >
                                            <div className="text-[9px] opacity-65">{idx}</div>
                                            <div>{b}</div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="text-xs font-mono mb-1.5 text-[#475569] dark:text-[#94A3B8]">
                                Added Words: [{addedWords.join(', ') || 'none'}]
                            </div>

                            {lastCheck && lastCheck.action === 'check' && (
                                <div
                                    className={`rounded-lg border p-2 text-xs font-mono font-bold ${
                                        lastCheck.present
                                            ? 'border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300'
                                            : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                    }`}
                                >
                                    {lastCheck.present
                                        ? `⚠️ PROBABLY PRESENT — All switches [${lastCheck.hashes.join(', ')}] are 1! (Check Exact DB)`
                                        : `✅ DEFINITELY NOT PRESENT (100% Sure!) — Switch 0 found in [${lastCheck.hashes.join(', ')}]!`}
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'trap' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3 space-y-2.5">
                            <div className="flex flex-wrap gap-2 pb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setTrapLoaded(true);
                                        setBirdChecked(false);
                                        appendTrace('Loaded trap: added "cat" [1,4,8] and "dog" [2,4,10].');
                                    }}
                                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    1. Load Trap Example (cat + dog)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setBirdChecked(true);
                                        appendTrace('Checked "bird" [1,2,10] -> FALSE POSITIVE! Collided with cat & dog.');
                                    }}
                                    disabled={!trapLoaded}
                                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-300 disabled:opacity-40 dark:bg-amber-500/15 dark:text-amber-300"
                                >
                                    2. Check &quot;bird&quot;
                                </button>
                            </div>

                            <div className="grid grid-cols-6 sm:grid-cols-12 gap-1 font-mono text-xs text-center">
                                {trapBits.map((b, idx) => {
                                    const birdHit = birdChecked && [1, 2, 10].includes(idx);
                                    return (
                                        <div
                                            key={idx}
                                            className={`rounded-lg border-2 py-1.5 font-bold ${
                                                birdHit
                                                    ? 'border-amber-400 bg-amber-100 text-amber-900 dark:bg-amber-500/25 dark:text-amber-200'
                                                    : b === 1
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            <div className="text-[9px] opacity-65">{idx}</div>
                                            <div>{b}</div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="rounded-lg border border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300 p-2.5 text-xs font-mono">
                                {birdChecked
                                    ? '⚠️ False Positive! "bird" checked [1, 2, 10] — bit 1 was turned ON by "cat", and bits 2 & 10 by "dog"! Chrome & DBs love it because 99% of safe/missing items fail immediately at a 0.'
                                    : trapLoaded
                                    ? 'Added "cat" [1, 4, 8] and "dog" [2, 4, 10]. Now click Check "bird"!'
                                    : 'Click "1. Load Trap Example" to see how two words can accidentally turn ON a third word’s switches.'}
                            </div>
                        </div>
                    )}

                    {activeTab === 'lab' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3 space-y-2.5">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33] text-xs font-mono">
                                <label className="flex items-center gap-1.5">
                                    m={labM}
                                    <input
                                        type="range"
                                        min="8"
                                        max="32"
                                        value={labM}
                                        onChange={(e) => {
                                            const nextM = Number(e.target.value);
                                            setLabM(nextM);
                                            setLabBits(new Array(nextM).fill(0));
                                            setLabCount(0);
                                        }}
                                        className="w-20"
                                    />
                                </label>
                                <label className="flex items-center gap-1.5">
                                    k={labK}
                                    <input
                                        type="range"
                                        min="1"
                                        max="4"
                                        value={labK}
                                        onChange={(e) => {
                                            setLabK(Number(e.target.value));
                                            setLabBits(new Array(labM).fill(0));
                                            setLabCount(0);
                                        }}
                                        className="w-16"
                                    />
                                </label>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const word = RANDOM_POOL[labCount % RANDOM_POOL.length];
                                            const hs = computeHashes(word, labM, labK);
                                            setLabBits((prev) => {
                                                const next = [...prev];
                                                hs.forEach((idx) => {
                                                    next[idx] = 1;
                                                });
                                                return next;
                                            });
                                            setLabCount((c) => c + 1);
                                            appendTrace(`Added "${word}" (n=${labCount + 1}) -> bits ON`);
                                        }}
                                        className="px-2.5 py-1 rounded-lg font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        + Add Random Item
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setLabBits(new Array(labM).fill(0));
                                            setLabCount(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2">
                                    Bits ON: <strong>{labOnCount} / {labM}</strong>
                                </div>
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2">
                                    Items (n): <strong>{labCount}</strong>
                                </div>
                                <div
                                    className={`rounded-lg border p-2 font-bold ${
                                        estFpRate < 15
                                            ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                            : estFpRate < 45
                                            ? 'border-amber-400 bg-amber-50 text-amber-800 dark:bg-amber-500/15 dark:text-amber-300'
                                            : 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                    }`}
                                >
                                    Est FP: ~{estFpRate.toFixed(1)}%
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Property</th>
                                    <th className="px-3 py-1.5 font-semibold">Bloom Filter Rule</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.item}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.item}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.detail}</td>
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
