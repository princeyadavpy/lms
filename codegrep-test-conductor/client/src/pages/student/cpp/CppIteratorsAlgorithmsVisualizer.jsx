import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowLeftRight,
    Check,
    Copy,
    Cpu,
    Pointer,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    iterators: [
        '#include <vector>',
        'std::vector<int> v = {10, 20, 30, 40, 50};',
        'auto it = v.begin();   // Points at index 0 (10)',
        'it++;                  // Advances to index 1 (20)',
        '*it = 99;              // Modifies element in-place!',
        '// TRAP: *v.end();     // Past-the-end sentinel -> UB!',
        'for (auto rit = v.rbegin(); rit != v.rend(); ++rit) {}',
    ],
    algorithms: [
        '#include <algorithm>',
        '#include <numeric>',
        'std::vector<int> v = {42, 15, 8, 42, 23, 4};',
        'std::sort(v.begin(), v.end());              // O(N log N)',
        'auto it = std::find(v.begin(), v.end(), 23);',
        'bool ok = std::binary_search(v.begin(), v.end(), 23);',
        'int cnt = std::count(v.begin(), v.end(), 42); // 2',
        'int sum = std::accumulate(v.begin(), v.end(), 0); // 134',
    ],
};

const QUICK_REF_ROWS = [
    { item: 'begin() / end()', detail: 'Half-open range [begin, end). end() is past-the-end (never dereference!)' },
    { item: 'std::sort', detail: 'O(N log N) sorting using random-access iterators' },
    { item: 'std::find / count', detail: 'O(N) linear scan returning iterator or occurrence count' },
    { item: 'std::binary_search', detail: 'O(log N) boolean check — REQUIRES sorted range first!' },
    { item: 'std::accumulate', detail: '<numeric> — folds/sums [begin, end) starting from initial value' },
];

const INITIAL_IT_ARR = [10, 20, 30, 40, 50];
const INITIAL_ALG_ARR = [42, 15, 8, 42, 23, 4];

export default function CppIteratorsAlgorithmsVisualizer() {
    const [activeTab, setActiveTab] = useState('iterators'); // 'iterators' | 'algorithms'
    const [copied, setCopied] = useState(false);

    // Tab 1: Iterators
    const [itArr, setItArr] = useState(INITIAL_IT_ARR);
    const [itIdx, setItIdx] = useState(0); // 0..5 (5 is v.end())
    const [reverseMode, setReverseMode] = useState(false);

    // Tab 2: Algorithms
    const [algArr, setAlgArr] = useState(INITIAL_ALG_ARR);
    const [algHighlight, setAlgHighlight] = useState(null);
    const [trapMode, setTrapMode] = useState(null); // null | 'derefEnd' | 'unsortedBS'

    const [traceLogs, setTraceLogs] = useState([
        'Universal Pointer Finger `it` at v.begin() (index 0: 10). Step it++ or test *v.end() Trap!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const codeLines = TAB_CODES[activeTab];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const runAlgo = (name) => {
        setTrapMode(null);
        if (name === 'sort') {
            const sorted = [...algArr].sort((a, b) => a - b);
            setAlgArr(sorted);
            setAlgHighlight(null);
            appendTrace(`std::sort(v.begin(), v.end()) -> [${sorted.join(', ')}] in O(N log N)!`);
        } else if (name === 'reverse') {
            const rev = [...algArr].reverse();
            setAlgArr(rev);
            setAlgHighlight(null);
            appendTrace(`std::reverse(v.begin(), v.end()) -> [${rev.join(', ')}] in O(N).`);
        } else if (name === 'find') {
            const idx = algArr.indexOf(23);
            setAlgHighlight(idx);
            appendTrace(`std::find(..., 23): walked linearly -> found 23 at index ${idx}!`);
        } else if (name === 'binary_search') {
            const isSorted = algArr.every((v, i, a) => i === 0 || a[i - 1] <= v);
            if (!isSorted) {
                setTrapMode('unsortedBS');
                setAlgHighlight(null);
                appendTrace(
                    'TRAP: std::binary_search() on UNSORTED vector returned FALSE even though 23 exists! Sort first!'
                );
                return;
            }
            const idx = algArr.indexOf(23);
            setAlgHighlight(idx);
            appendTrace(`std::binary_search(..., 23): halved sorted array in O(log N) -> TRUE (1)!`);
        } else if (name === 'count') {
            const cnt = algArr.filter((x) => x === 42).length;
            setAlgHighlight(null);
            appendTrace(`std::count(v.begin(), v.end(), 42) -> ${cnt} occurrences!`);
        } else if (name === 'accumulate') {
            const sum = algArr.reduce((acc, x) => acc + x, 0);
            setAlgHighlight(null);
            appendTrace(`std::accumulate(v.begin(), v.end(), 0) -> ${sum}!`);
        }
    };

    const activeLine = trapMode === 'derefEnd' ? 6 : trapMode === 'unsortedBS' ? 6 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Pill Bar (2 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 12.4
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('iterators');
                            setTrapMode(null);
                            appendTrace('Switched to Iterator Pointers (begin / end / rbegin / rend).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                            activeTab === 'iterators'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Pointer className="w-3.5 h-3.5" />
                        1. Iterator Pointers (begin / end / rbegin / rend)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('algorithms');
                            setTrapMode(null);
                            appendTrace('Switched to STL <algorithm> Machine.');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                            activeTab === 'algorithms'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Cpu className="w-3.5 h-3.5" />
                        2. STL &lt;algorithm&gt; Machine (sort, find, binary_search, count)
                    </button>
                </div>
            </div>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS Code */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ iterators_algorithms.cpp</span>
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
                            const isError = trapMode && lineNum === activeLine;
                            return (
                                <div
                                    key={lineNum}
                                    style={
                                        isError
                                            ? { backgroundColor: 'rgba(244, 63, 94, 0.18)', borderLeft: '3px solid #F43F5E' }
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

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'iterators' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTrapMode(null);
                                            const next = reverseMode ? Math.max(-1, itIdx - 1) : Math.min(5, itIdx + 1);
                                            setItIdx(next);
                                            appendTrace(
                                                next === 5 || next === -1
                                                    ? `Reached ${reverseMode ? 'v.rend()' : 'v.end()'} sentinel (STOP)!`
                                                    : `${reverseMode ? 'rit++' : 'it++'} -> pointing at ${itArr[next]} (idx ${next}).`
                                            );
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        {reverseMode ? 'rit++ (Backward)' : 'it++'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTrapMode(null);
                                            setItIdx((p) => Math.max(0, p - 1));
                                            appendTrace('it-- stepped backward.');
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        it--
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (itIdx < 0 || itIdx >= 5) {
                                                setTrapMode('derefEnd');
                                                appendTrace('TRAP: Cannot assign *v.end() = 99! Undefined Behavior!');
                                                return;
                                            }
                                            setItArr((prev) => prev.map((v, i) => (i === itIdx ? 99 : v)));
                                            appendTrace(`*it = 99 -> updated index ${itIdx} through iterator!`);
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-teal-50 text-[#134E4A] dark:bg-[#0D181B] dark:text-[#2DD4BF] border border-teal-200 dark:border-[#1E2E33]"
                                    >
                                        *it = 99
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = !reverseMode;
                                            setReverseMode(next);
                                            setItIdx(next ? 4 : 0);
                                            setTrapMode(null);
                                            appendTrace(
                                                next ? 'Switched to rbegin() -> rend() (reverse).' : 'Switched to begin() -> end().'
                                            );
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <ArrowLeftRight className="w-3 h-3" /> {reverseMode ? 'rbegin()' : 'begin()'}
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setItArr(INITIAL_IT_ARR);
                                        setItIdx(0);
                                        setReverseMode(false);
                                        setTrapMode(null);
                                        appendTrace('Reset iterator to v.begin().');
                                    }}
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                </button>
                            </div>

                            {/* Array Strip + Ghost end() */}
                            <div className="grid grid-cols-6 gap-1.5 mb-2.5 font-mono">
                                {itArr.map((val, idx) => (
                                    <div
                                        key={idx}
                                        className={`rounded-lg border p-2 text-center ${
                                            itIdx === idx
                                                ? 'border-[#047857] bg-[#ECFDF5] dark:bg-[#134E4A] dark:border-[#2DD4BF]'
                                                : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0D181B]'
                                        }`}
                                    >
                                        <div className="text-[9px] text-[#475569] dark:text-[#94A3B8]">
                                            {idx === 0 ? 'begin()' : `i=${idx}`}
                                        </div>
                                        <div className="text-sm font-bold">{val}</div>
                                        <div className="text-[9px] font-bold text-[#047857] dark:text-[#2DD4BF] h-3">
                                            {itIdx === idx ? (reverseMode ? '▲ rit' : '▲ it') : ''}
                                        </div>
                                    </div>
                                ))}
                                <div
                                    className={`rounded-lg border border-dashed p-2 text-center ${
                                        itIdx === 5
                                            ? 'border-rose-500 bg-rose-50 dark:bg-rose-400/15'
                                            : 'border-slate-300 dark:border-slate-700 opacity-70'
                                    }`}
                                >
                                    <div className="text-[9px] text-rose-600 dark:text-rose-300 font-bold">end()</div>
                                    <div className="text-[11px] font-bold mt-0.5">GHOST</div>
                                    <div className="text-[9px] font-bold text-rose-600 h-3">{itIdx === 5 ? '▲ it' : ''}</div>
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={() => {
                                    setItIdx(5);
                                    setTrapMode('derefEnd');
                                    appendTrace('TRAP: Dereferencing *v.end() reads garbage memory (Undefined Behavior)!');
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300"
                            >
                                <AlertTriangle className="w-3.5 h-3.5" /> Trap: Dereference *v.end()
                            </button>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                                {[
                                    { id: 'sort', label: 'std::sort' },
                                    { id: 'reverse', label: 'std::reverse' },
                                    { id: 'find', label: 'std::find(23)' },
                                    { id: 'binary_search', label: 'binary_search(23)' },
                                    { id: 'count', label: 'count(42)' },
                                    { id: 'accumulate', label: 'accumulate()' },
                                ].map((a) => (
                                    <button
                                        key={a.id}
                                        type="button"
                                        onClick={() => runAlgo(a.id)}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        {a.label}
                                    </button>
                                ))}
                                <button
                                    type="button"
                                    onClick={() => {
                                        setAlgArr(INITIAL_ALG_ARR);
                                        setAlgHighlight(null);
                                        setTrapMode(null);
                                        appendTrace('Reset conveyor to unsorted [42, 15, 8, 42, 23, 4].');
                                    }}
                                    className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                </button>
                            </div>

                            {trapMode === 'unsortedBS' && (
                                <div className="mb-2.5 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-400/15 p-2 text-xs text-rose-800 dark:text-rose-300 font-mono">
                                    <b>Unsorted Binary Search Trap!</b> Calling <code>std::binary_search(..., 23)</code> on an
                                    unsorted vector returns <b>FALSE</b> even though 23 is present! Click <b>std::sort</b> first!
                                </div>
                            )}

                            <div className="grid grid-cols-6 gap-1.5 font-mono">
                                {algArr.map((val, idx) => (
                                    <div
                                        key={idx}
                                        className={`rounded-lg border p-2 text-center ${
                                            algHighlight === idx
                                                ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0D181B]'
                                        }`}
                                    >
                                        <div className="text-[9px] text-[#475569] dark:text-[#94A3B8]">i={idx}</div>
                                        <div className="text-sm font-bold">{val}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">STL Tool</th>
                                    <th className="px-3 py-1.5 font-semibold">Purpose</th>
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
