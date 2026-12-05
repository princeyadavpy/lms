import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowLeftRight,
    Check,
    Copy,
    Layers,
    Plus,
    RotateCcw,
    Terminal,
    Zap,
} from 'lucide-react';

const CONTAINER_CODES = {
    vector: [
        '#include <vector>',
        'std::vector<int> v = {10, 20, 30}; // Contiguous RAM (cap=4)',
        'v.push_back(40);                   // O(1) fits in capacity',
        'v.push_back(50);                   // Reallocates! cap: 4 -> 8',
        'v.insert(v.begin(), 5);            // O(N) shifts ALL right!',
        'int x = v[2];                      // O(1) direct address jump!',
    ],
    deque: [
        '#include <deque>',
        'std::deque<int> dq = {10, 20, 30}; // Chunked blocks in RAM',
        'dq.push_front(5);                  // O(1) NO shifting!',
        'dq.push_back(40);                  // O(1) back gate open!',
        'dq.pop_front();                    // O(1)',
        'int x = dq[2];                     // O(1) random access!',
    ],
    list: [
        '#include <list>',
        'std::list<int> lst = {10, 20, 30}; // Scattered prev <-> next',
        'lst.push_front(5);                 // O(1) pointer rewire',
        'lst.insert(it, 25);                // O(1) middle insert!',
        '// lst[2];                         // ERROR: no operator[]!',
        'std::advance(it, 2);               // O(N) hop node-by-node',
    ],
};

const QUICK_REF_ROWS = [
    { c: 'std::vector', mem: 'Contiguous', front: 'O(N) shift', back: 'O(1) amort.', mid: 'O(N)', access: 'O(1) v[i]' },
    { c: 'std::deque', mem: 'Chunked Blocks', front: 'O(1)', back: 'O(1)', mid: 'O(N)', access: 'O(1) dq[i]' },
    { c: 'std::list', mem: 'Scattered Nodes', front: 'O(1)', back: 'O(1)', mid: 'O(1) w/ it', access: 'O(N) advance' },
];

const SCENARIOS = [
    {
        id: 'A',
        label: 'Fast v[i] + push_back',
        winner: 'std::vector',
        why: 'Contiguous RAM gives best CPU cache locality & O(1) v[i].',
    },
    {
        id: 'B',
        label: 'Fast push_front & push_back + dq[i]',
        winner: 'std::deque',
        why: 'Both ends are O(1) with zero element shifting + O(1) indexing.',
    },
    {
        id: 'C',
        label: 'Frequent middle insert/erase',
        winner: 'std::list',
        why: 'Pointer rewiring is O(1) once iterator is positioned.',
    },
];

export default function CppSequenceContainersVisualizer() {
    const [activeTab, setActiveTab] = useState('sandbox'); // 'sandbox' | 'race'
    const [container, setContainer] = useState('vector'); // 'vector' | 'deque' | 'list'
    const [valInput, setValInput] = useState('40');
    const [copied, setCopied] = useState(false);

    // Vector state
    const [vecItems, setVecItems] = useState([10, 20, 30]);
    const [vecCap, setVecCap] = useState(4);
    const [vecHighlight, setVecHighlight] = useState(null);

    // Deque state
    const [dqItems, setDqItems] = useState([10, 20, 30]);

    // List state
    const [listItems, setListItems] = useState([
        { val: 10, addr: '0x310' },
        { val: 20, addr: '0x8A4' },
        { val: 30, addr: '0x520' },
    ]);
    const [listHopIdx, setListHopIdx] = useState(0);

    // Tab 2 state
    const [scenarioId, setScenarioId] = useState('A');
    const [trapMode, setTrapMode] = useState(null); // null | 'listIdx' | 'vecInval'

    const [traceLogs, setTraceLogs] = useState([
        'std::vector<int> v = {10, 20, 30} (size=3, capacity=4). Push twice to see capacity double!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const codeLines = CONTAINER_CODES[container];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const numVal = parseInt(valInput, 10) || 40;

    // Vector handlers
    const handleVecPushBack = () => {
        setTrapMode(null);
        const next = [...vecItems, numVal];
        let nextCap = vecCap;
        if (next.length > vecCap) {
            nextCap = vecCap * 2;
            setVecCap(nextCap);
            appendTrace(`v.push_back(${numVal}): size(${next.length}) > cap(${vecCap}) -> REALLOCATED cap=${nextCap}!`);
        } else {
            appendTrace(`v.push_back(${numVal}): O(1) placed at index ${next.length - 1} (cap=${vecCap}).`);
        }
        setVecItems(next);
        setVecHighlight(next.length - 1);
    };

    const handleVecInsertFront = () => {
        setTrapMode(null);
        const next = [numVal, ...vecItems];
        if (next.length > vecCap) setVecCap(vecCap * 2);
        setVecItems(next);
        setVecHighlight(0);
        appendTrace(`v.insert(v.begin(), ${numVal}): O(N) shifted all ${vecItems.length} elements right!`);
    };

    const handleReset = () => {
        setVecItems([10, 20, 30]);
        setVecCap(4);
        setVecHighlight(null);
        setDqItems([10, 20, 30]);
        setListItems([
            { val: 10, addr: '0x310' },
            { val: 20, addr: '0x8A4' },
            { val: 30, addr: '0x520' },
        ]);
        setListHopIdx(0);
        setTrapMode(null);
        appendTrace('Reset all 3 containers to {10, 20, 30}.');
    };

    const activeLine = trapMode === 'listIdx' ? 5 : trapMode === 'vecInval' ? 4 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Pill Bar (2 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 12.2
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('sandbox');
                            setTrapMode(null);
                            appendTrace('Switched to Interactive Container Sandbox.');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                            activeTab === 'sandbox'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Layers className="w-3.5 h-3.5" />
                        1. Interactive Container Sandbox (vector vs. deque vs. list)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('race');
                            setTrapMode(null);
                            appendTrace('Switched to Memory Layout & Speed Race.');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                            activeTab === 'race'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Zap className="w-3.5 h-3.5" />
                        2. Memory Layout &amp; Speed Race (O(1) vs O(N))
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ sequence_containers.cpp</span>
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
                    {activeTab === 'sandbox' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            {/* Container Switcher */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="inline-flex rounded-lg p-0.5 bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] text-xs font-mono">
                                    {['vector', 'deque', 'list'].map((c) => (
                                        <button
                                            key={c}
                                            type="button"
                                            onClick={() => {
                                                setContainer(c);
                                                setTrapMode(null);
                                                appendTrace(`Switched sandbox to std::${c}<int>.`);
                                            }}
                                            className={`px-2.5 py-1 rounded ${
                                                container === c
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] font-bold'
                                                    : 'text-slate-600 dark:text-slate-300'
                                            }`}
                                        >
                                            std::{c}
                                        </button>
                                    ))}
                                </div>

                                <div className="flex items-center gap-1.5">
                                    <input
                                        type="number"
                                        value={valInput}
                                        onChange={(e) => setValInput(e.target.value)}
                                        className="w-16 px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] text-xs font-mono"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleReset}
                                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>

                            {container === 'vector' && (
                                <>
                                    <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                                        <button
                                            type="button"
                                            onClick={handleVecPushBack}
                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            <Plus className="w-3 h-3" /> push_back({numVal})
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                if (vecItems.length) {
                                                    setVecItems((p) => p.slice(0, -1));
                                                    appendTrace('v.pop_back(): O(1).');
                                                }
                                            }}
                                            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        >
                                            pop_back()
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleVecInsertFront}
                                            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300"
                                        >
                                            insert(begin, {numVal}) O(N)
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const idx = Math.min(2, vecItems.length - 1);
                                                setVecHighlight(idx);
                                                appendTrace(`v[${idx}] = ${vecItems[idx]} (O(1) base + ${idx}*4)!`);
                                            }}
                                            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-teal-50 text-[#134E4A] dark:bg-[#0D181B] dark:text-[#2DD4BF] border border-teal-200 dark:border-[#1E2E33]"
                                        >
                                            v[2] O(1)
                                        </button>
                                    </div>
                                    <div className="text-[11px] font-mono mb-1.5">
                                        size: <b>{vecItems.length}</b> | capacity: <b>{vecCap}</b> (Contiguous RAM)
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {Array.from({ length: vecCap }).map((_, idx) => {
                                            const val = vecItems[idx];
                                            const filled = val !== undefined;
                                            return (
                                                <div
                                                    key={idx}
                                                    className={`w-14 rounded-lg border p-1.5 text-center font-mono ${
                                                        vecHighlight === idx
                                                            ? 'border-[#047857] bg-[#ECFDF5] dark:bg-[#134E4A] dark:border-[#2DD4BF]'
                                                            : filled
                                                            ? 'border-teal-300 bg-teal-50/40 dark:bg-[#0D181B]'
                                                            : 'border-dashed border-slate-300 dark:border-slate-700 opacity-50'
                                                    }`}
                                                >
                                                    <div className="text-[9px] text-slate-500">0x{(100 + idx * 4).toString(16)}</div>
                                                    <div className="text-xs font-bold">{filled ? val : '—'}</div>
                                                </div>
                                            );
                                        })}
                                    </div>
                                </>
                            )}

                            {container === 'deque' && (
                                <>
                                    <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setDqItems((p) => [numVal, ...p]);
                                                appendTrace(`dq.push_front(${numVal}): O(1) NO shifting!`);
                                            }}
                                            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            push_front({numVal}) O(1)
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setDqItems((p) => [...p, numVal]);
                                                appendTrace(`dq.push_back(${numVal}): O(1).`);
                                            }}
                                            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            push_back({numVal}) O(1)
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setDqItems((p) => p.slice(1));
                                                appendTrace('dq.pop_front(): O(1).');
                                            }}
                                            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        >
                                            pop_front()
                                        </button>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        <span className="text-[10px] font-mono text-emerald-600 dark:text-[#2DD4BF]">FRONT ⇄</span>
                                        {dqItems.map((val, idx) => (
                                            <div
                                                key={idx}
                                                className="w-12 rounded-lg border border-teal-400 bg-[#ECFDF5] dark:bg-[#134E4A] dark:border-[#2DD4BF] p-1.5 text-center font-mono text-xs font-bold"
                                            >
                                                {val}
                                            </div>
                                        ))}
                                        <span className="text-[10px] font-mono text-emerald-600 dark:text-[#2DD4BF]">⇄ BACK</span>
                                    </div>
                                </>
                            )}

                            {container === 'list' && (
                                <>
                                    <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const addr = `0x${(200 + listItems.length * 41).toString(16).toUpperCase()}`;
                                                setListItems((p) => [{ val: numVal, addr }, ...p]);
                                                appendTrace(`lst.push_front(${numVal}): O(1) pointer rewire!`);
                                            }}
                                            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            push_front({numVal}) O(1)
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const addr = `0x${(400 + listItems.length * 37).toString(16).toUpperCase()}`;
                                                setListItems((p) => [...p, { val: numVal, addr }]);
                                                appendTrace(`lst.push_back(${numVal}): O(1) pointer rewire!`);
                                            }}
                                            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            push_back({numVal}) O(1)
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const nextHop = (listHopIdx + 1) % listItems.length;
                                                setListHopIdx(nextHop);
                                                appendTrace(
                                                    `std::advance(it, ${nextHop}): hopped node-by-node in O(N) to ${listItems[nextHop].val}!`
                                                );
                                            }}
                                            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300"
                                        >
                                            std::advance(it) O(N)
                                        </button>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-1.5">
                                        {listItems.map((node, idx) => (
                                            <React.Fragment key={node.addr + idx}>
                                                <div
                                                    className={`rounded-lg border px-2.5 py-1.5 text-center font-mono ${
                                                        idx === listHopIdx
                                                            ? 'border-[#047857] bg-[#ECFDF5] dark:bg-[#134E4A] dark:border-[#2DD4BF]'
                                                            : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                                    }`}
                                                >
                                                    <div className="text-[9px] text-slate-500">{node.addr}</div>
                                                    <div className="text-xs font-bold">{node.val}</div>
                                                </div>
                                                {idx < listItems.length - 1 && (
                                                    <ArrowLeftRight className="w-3.5 h-3.5 text-slate-400" />
                                                )}
                                            </React.Fragment>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                                {SCENARIOS.map((s) => (
                                    <button
                                        key={s.id}
                                        type="button"
                                        onClick={() => {
                                            setScenarioId(s.id);
                                            setTrapMode(null);
                                            appendTrace(`Scenario ${s.id} -> Pick ${s.winner}: ${s.why}`);
                                        }}
                                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                                            scenarioId === s.id && !trapMode
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {s.label}
                                    </button>
                                ))}
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setContainer('list');
                                        setTrapMode('listIdx');
                                        appendTrace('TRAP 1: lst[2] fails to compile! std::list has NO operator[].');
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300"
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" /> Trap 1: lst[2] Error
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setContainer('vector');
                                        setTrapMode('vecInval');
                                        appendTrace('TRAP 2: vector::push_back() reallocates & INVALIDATES old iterators!');
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300"
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" /> Trap 2: Iterator Invalidation
                                </button>
                            </div>

                            {trapMode ? (
                                <div className="rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-400/15 p-2.5 text-xs text-rose-800 dark:text-rose-300 font-mono">
                                    {trapMode === 'listIdx'
                                        ? 'Compiler Error: no match for operator[] in lst[2]! Nodes are scattered in RAM — use std::advance(it, 2).'
                                        : 'Dangling Iterator! When vector doubles capacity (4 -> 8), it moves to a new RAM block, invalidating old iterators & pointers!'}
                                </div>
                            ) : (
                                (() => {
                                    const sc = SCENARIOS.find((s) => s.id === scenarioId) || SCENARIOS[0];
                                    return (
                                        <div className="rounded-lg border border-emerald-300 bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5 text-xs font-mono">
                                            <b>Recommended: {sc.winner}</b> — {sc.why}
                                        </div>
                                    );
                                })()
                            )}
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-[11px]">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-2.5 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Container</th>
                                    <th className="px-2.5 py-1.5 font-semibold">Memory</th>
                                    <th className="px-2.5 py-1.5 font-semibold">Front</th>
                                    <th className="px-2.5 py-1.5 font-semibold">Back</th>
                                    <th className="px-2.5 py-1.5 font-semibold">Middle</th>
                                    <th className="px-2.5 py-1.5 font-semibold">Access</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] font-mono">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.c}>
                                        <td className="px-2.5 py-1.5 font-bold whitespace-nowrap">{row.c}</td>
                                        <td className="px-2.5 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.mem}</td>
                                        <td className="px-2.5 py-1.5">{row.front}</td>
                                        <td className="px-2.5 py-1.5">{row.back}</td>
                                        <td className="px-2.5 py-1.5">{row.mid}</td>
                                        <td className="px-2.5 py-1.5">{row.access}</td>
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
