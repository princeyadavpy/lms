import React, { useState } from 'react';
import {
    Check,
    Copy,
    Layers,
    RotateCcw,
    Search,
    Sparkles,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    twosum: [
        '#include <unordered_map>',
        '#include <vector>',
        'using namespace std;',
        '',
        'pair<int,int> twoSum(vector<int>& nums, int target) {',
        '    unordered_map<int, int> seen; // value -> index',
        '    for (int i = 0; i < (int)nums.size(); i++) {',
        '        int need = target - nums[i];',
        '        if (seen.count(need)) return {seen[need], i};',
        '        seen[nums[i]] = i;',
        '    }',
        '    return {-1, -1};',
        '}',
    ],
    freq: [
        '#include <unordered_map>',
        '#include <string>',
        'using namespace std;',
        '',
        'char firstUnique(const string& s) {',
        '    unordered_map<char, int> freq;',
        '    for (char c : s) freq[c]++;      // O(N) count',
        '    for (char c : s) if (freq[c] == 1) return c;',
        '    return \'_\';',
        '}',
    ],
};

const QUICK_REF_ROWS = [
    {
        pattern: 'Two-Sum Complement',
        gain: 'O(N²) nested loops -> O(N) single pass with seen.count(target - x)',
    },
    {
        pattern: 'Frequency Counter',
        gain: 'freq[item]++ counts occurrences in O(1) avg per element',
    },
    {
        pattern: 'Duplicate / Anagram',
        gain: 'Detect duplicates in 1 pass or group anagrams by sorted/frequency key',
    },
];

const TWO_SUM_ARR = [2, 7, 11, 15];
const TARGET = 9;

export default function HashingApplicationsVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('twosum');
    const [copied, setCopied] = useState(false);

    // Tab 1: Two-Sum
    const [step, setStep] = useState(0);
    const [seenMap, setSeenMap] = useState({});
    const [foundPair, setFoundPair] = useState(null);

    // Tab 2: Frequency Map
    const [textInput, setTextInput] = useState('SWISS');

    const [traceLogs, setTraceLogs] = useState([
        'Two-Sum O(N) loaded: arr=[2, 7, 11, 15], target=9.',
        'Click "Step Two-Sum" to check complement (target - arr[i])!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
        if (onLog) onLog(msg);
    };

    const codeLines = TAB_CODES[activeTab];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const handleTwoSumStep = () => {
        if (foundPair || step >= TWO_SUM_ARR.length) {
            setStep(0);
            setSeenMap({});
            setFoundPair(null);
            appendTrace('Reset Two-Sum scanner.');
            return;
        }
        const val = TWO_SUM_ARR[step];
        const need = TARGET - val;
        if (Object.prototype.hasOwnProperty.call(seenMap, need)) {
            const pair = [seenMap[need], step];
            setFoundPair(pair);
            appendTrace(
                `i=${step} (val=${val}): need=${TARGET}-${val}=${need} FOUND in seen[${need}]=${seenMap[need]} -> Pair [${pair[0]}, ${pair[1]}] in O(N)!`
            );
        } else {
            const nextSeen = { ...seenMap, [val]: step };
            setSeenMap(nextSeen);
            setStep(step + 1);
            appendTrace(`i=${step} (val=${val}): need=${need} not in seen -> stored seen[${val}]=${step}.`);
        }
    };

    const cleanChars = textInput.toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 12).split('');
    const freqMap = {};
    cleanChars.forEach((c) => {
        freqMap[c] = (freqMap[c] || 0) + 1;
    });
    const firstNonRepeat = cleanChars.find((c) => freqMap[c] === 1) || 'None';
    const duplicates = Object.keys(freqMap).filter((k) => freqMap[k] > 1);

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill Bar (2 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 8.10
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('twosum');
                            appendTrace('Switched to Two-Sum O(N) Complement Lookup.');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'twosum'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Search className="w-3.5 h-3.5" />
                        1. Frequency Counter &amp; Two-Sum in O(N)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('freq');
                            appendTrace('Switched to Frequency Map & Deduplication.');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'freq'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Layers className="w-3.5 h-3.5" />
                        2. Anagram Grouping &amp; Duplicate Detector
                    </button>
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
                                &gt;_ {activeTab === 'twosum' ? 'two_sum_hash.cpp' : 'freq_dedup.cpp'}
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B1416] text-[#2DD4BF] border border-[#1E2E33]">
                                C++17
                            </span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1 text-[11px] px-2 py-0.5 rounded bg-[#1E2E33] hover:bg-slate-700 text-slate-200 transition-colors"
                            >
                                {copied ? <Check className="w-3 h-3 text-[#2DD4BF]" /> : <Copy className="w-3 h-3" />}
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    <pre className="p-3 text-[11.5px] leading-5 font-mono overflow-x-auto text-slate-200 flex-1">
                        {codeLines.map((line, i) => (
                            <div key={i} className="flex gap-3">
                                <span className="w-4 text-right select-none text-slate-600">{i + 1}</span>
                                <span className={line.includes('seen') || line.includes('freq[') ? 'text-[#2DD4BF]' : ''}>
                                    {line || ' '}
                                </span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'twosum' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                <div>
                                    <div className="text-xs font-bold uppercase tracking-wider text-[#134E4A] dark:text-[#2DD4BF]">
                                        Two-Sum in 1 Pass (Target = {TARGET})
                                    </div>
                                    <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                        Check <code className="font-mono">seen.count(9 - nums[i])</code> in O(1) instead of O(N²)
                                    </div>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleTwoSumStep}
                                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        {foundPair ? 'Reset & Replay' : 'Step Two-Sum'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setStep(0);
                                            setSeenMap({});
                                            setFoundPair(null);
                                        }}
                                        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-4 gap-2 mb-3">
                                {TWO_SUM_ARR.map((val, idx) => {
                                    const isMatched = foundPair && foundPair.includes(idx);
                                    const isCurrent = !foundPair && idx === step;
                                    return (
                                        <div
                                            key={idx}
                                            className={`rounded-lg border p-2 text-center ${
                                                isMatched
                                                    ? 'border-emerald-500 bg-emerald-50 dark:bg-emerald-950/30'
                                                    : isCurrent
                                                    ? 'border-teal-500 bg-teal-50 dark:bg-[#0D181B]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0D181B]/40'
                                            }`}
                                        >
                                            <div className="text-[10px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                                i={idx}
                                            </div>
                                            <div className="text-sm font-mono font-bold">{val}</div>
                                            <div className="text-[10px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                                need {TARGET - val}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] p-2.5 text-xs font-mono">
                                <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">seen map: </span>
                                {Object.keys(seenMap).length === 0
                                    ? '{ empty }'
                                    : `{ ${Object.entries(seenMap)
                                          .map(([k, v]) => `${k}: idx ${v}`)
                                          .join(', ')} }`}
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                <div>
                                    <div className="text-xs font-bold uppercase tracking-wider text-[#134E4A] dark:text-[#2DD4BF]">
                                        Live Frequency Map &amp; Duplicate Detector
                                    </div>
                                    <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                        Type any word to build <code className="font-mono">freq[char]++</code> in O(N)
                                    </div>
                                </div>
                                <input
                                    type="text"
                                    value={textInput}
                                    onChange={(e) => {
                                        setTextInput(e.target.value);
                                        appendTrace(`Scanned "${e.target.value.toUpperCase()}" into freq map.`);
                                    }}
                                    placeholder="e.g. SWISS"
                                    className="px-2.5 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] text-xs font-mono w-32"
                                />
                            </div>

                            <div className="flex flex-wrap gap-1.5 mb-3">
                                {Object.entries(freqMap).map(([ch, cnt]) => (
                                    <div
                                        key={ch}
                                        className={`px-2.5 py-1.5 rounded-lg border text-xs font-mono ${
                                            cnt > 1
                                                ? 'border-amber-400 bg-amber-50 dark:bg-amber-950/30'
                                                : 'border-emerald-400 bg-emerald-50 dark:bg-emerald-950/20'
                                        }`}
                                    >
                                        <span className="font-bold">'{ch}'</span> → {cnt}
                                    </div>
                                ))}
                            </div>

                            <div className="grid grid-cols-2 gap-2 text-xs">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/60 dark:bg-[#0D181B] p-2">
                                    <span className="font-semibold flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                                        <Sparkles className="w-3.5 h-3.5" /> First Unique:
                                    </span>
                                    <span className="font-mono font-bold">{firstNonRepeat}</span>
                                </div>
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/60 dark:bg-[#0D181B] p-2">
                                    <span className="font-semibold text-amber-700 dark:text-amber-300">Duplicates:</span>{' '}
                                    <span className="font-mono font-bold">
                                        {duplicates.length ? duplicates.join(', ') : 'None'}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Pattern</th>
                                    <th className="px-3 py-1.5 font-semibold">Speedup</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.pattern}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.pattern}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.gain}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Bottom Real-Time Output Console */}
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
