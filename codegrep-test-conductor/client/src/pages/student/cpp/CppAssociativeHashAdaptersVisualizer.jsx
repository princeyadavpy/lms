import React, { useState } from 'react';
import {
    AlertTriangle,
    BookOpen,
    Check,
    Copy,
    Hash,
    Layers,
    Plus,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    ordered: [
        '#include <set>',
        '#include <map>',
        'std::set<int> s = {40, 10, 30, 10, 20}; // -> {10, 20, 30, 40}',
        'std::map<std::string, int> mp;',
        'mp["Riya"] = 95;           // Sorted Red-Black Tree O(log N)',
        '// TRAP: int x = mp["GhostKey"]; inserts {"GhostKey": 0}!',
        'if (mp.find("GhostKey") != mp.end()) { /* safe read! */ }',
    ],
    unordered: [
        '#include <unordered_map>',
        '#include <unordered_set>',
        'std::unordered_map<std::string, int> um;',
        'um["Alice"] = 92; // hash("Alice") % 5 -> Bucket O(1) avg!',
        'um["Bob"]   = 88;',
        '// Unsorted, NO ordering, but O(1) average insert/find!',
    ],
    adapters: [
        '#include <stack>',
        '#include <queue>',
        'std::stack<int> st;            // LIFO lid on deque (top/pop)',
        'std::queue<int> q;             // FIFO lid on deque (front/pop)',
        'std::priority_queue<int> pq;   // Max-Heap lid on vector (42 top!)',
        '// Adapters HIDE iterators & [] to enforce strict access!',
    ],
};

const QUICK_REF_ROWS = [
    { fam: 'set / map', ds: 'Red-Black Tree', order: 'Sorted', speed: 'O(log N)' },
    { fam: 'unordered_set / map', ds: 'Hash Table', order: 'Unsorted', speed: 'O(1) avg' },
    { fam: 'stack / queue', ds: 'Adapter (deque)', order: 'LIFO / FIFO', speed: 'O(1)' },
    { fam: 'priority_queue', ds: 'Max-Heap (vector)', order: 'Largest at top()', speed: 'O(log N)' },
];

function simpleHash5(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) % 5;
    return h;
}

export default function CppAssociativeHashAdaptersVisualizer() {
    const [activeTab, setActiveTab] = useState('ordered'); // 'ordered' | 'unordered' | 'adapters'
    const [copied, setCopied] = useState(false);

    // Tab 1: Ordered set / map
    const [ordMode, setOrdMode] = useState('set'); // 'set' | 'map'
    const [setItems, setSetItems] = useState([10, 20, 30, 40]);
    const [setInput, setSetInput] = useState('10');
    const [mapEntries, setMapEntries] = useState([
        { k: 'Anshul', v: 88 },
        { k: 'Kabir', v: 91 },
        { k: 'Riya', v: 95 },
    ]);
    const [mapKey, setMapKey] = useState('Riya');
    const [mapVal, setMapVal] = useState('99');

    // Tab 2: Unordered hash
    const [hashEntries, setHashEntries] = useState([
        { k: 'Alice', v: 92 },
        { k: 'Bob', v: 88 },
        { k: 'Zara', v: 94 },
    ]);
    const [hashKey, setHashKey] = useState('Dev');
    const [hashVal, setHashVal] = useState('90');

    // Tab 3: Adapters
    const [adapter, setAdapter] = useState('stack'); // 'stack' | 'queue' | 'pq'
    const [adapterItems, setAdapterItems] = useState([15, 42, 8, 27]);

    const [trapMode, setTrapMode] = useState(null); // null | 'ghostKey' | 'adapterIter'
    const [traceLogs, setTraceLogs] = useState([
        'STL Organizer Boxes ready. Explore Ordered set/map, Hash O(1), or Adapter Lids!',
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

    const handleSetInsert = () => {
        setTrapMode(null);
        const num = parseInt(setInput, 10);
        if (Number.isNaN(num)) return;
        if (setItems.includes(num)) {
            appendTrace(`s.insert(${num}): DUPLICATE IGNORED! std::set keeps unique sorted keys.`);
            return;
        }
        const next = [...setItems, num].sort((a, b) => a - b);
        setSetItems(next);
        appendTrace(`s.insert(${num}): auto-sorted in Red-Black Tree -> {${next.join(', ')}}.`);
    };

    const handleMapInsert = () => {
        setTrapMode(null);
        const k = mapKey.trim();
        const v = parseInt(mapVal, 10);
        if (!k || Number.isNaN(v)) return;
        setMapEntries((prev) => {
            const exists = prev.some((e) => e.k === k);
            const updated = exists ? prev.map((e) => (e.k === k ? { k, v } : e)) : [...prev, { k, v }];
            return updated.sort((a, b) => a.k.localeCompare(b.k));
        });
        appendTrace(`mp["${k}"] = ${v}: stored in alphabetical Red-Black Tree order (O(log N)).`);
    };

    const handleHashInsert = () => {
        const k = hashKey.trim();
        const v = parseInt(hashVal, 10);
        if (!k || Number.isNaN(v)) return;
        const b = simpleHash5(k);
        setHashEntries((prev) => {
            const exists = prev.some((e) => e.k === k);
            return exists ? prev.map((e) => (e.k === k ? { k, v } : e)) : [...prev, { k, v }];
        });
        appendTrace(`um["${k}"] = ${v}: hash("${k}") % 5 = Bucket ${b} in O(1) average!`);
    };

    const handleAdapterPop = () => {
        setTrapMode(null);
        if (!adapterItems.length) return;
        if (adapter === 'stack') {
            const popped = adapterItems[adapterItems.length - 1];
            setAdapterItems((p) => p.slice(0, -1));
            appendTrace(`stack.pop(): LIFO removed ${popped} (last in)!`);
        } else if (adapter === 'queue') {
            const popped = adapterItems[0];
            setAdapterItems((p) => p.slice(1));
            appendTrace(`queue.pop(): FIFO removed ${popped} (first in)!`);
        } else {
            const maxVal = Math.max(...adapterItems);
            const idx = adapterItems.indexOf(maxVal);
            setAdapterItems((p) => p.filter((_, i) => i !== idx));
            appendTrace(`priority_queue.pop(): Max-Heap removed ${maxVal} (largest VIP)!`);
        }
    };

    const buckets = Array.from({ length: 5 }, () => []);
    hashEntries.forEach((e) => buckets[simpleHash5(e.k)].push(e));

    const activeLine = trapMode === 'ghostKey' ? 6 : trapMode === 'adapterIter' ? 6 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Pill Bar (3 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 12.3
                    </span>
                    {[
                        { id: 'ordered', label: '1. Ordered Associative (set / map)', iconEl: <BookOpen className="w-3.5 h-3.5" /> },
                        { id: 'unordered', label: '2. Unordered Hash (unordered_map)', iconEl: <Hash className="w-3.5 h-3.5" /> },
                        { id: 'adapters', label: '3. Container Adapters (stack / queue / pq)', iconEl: <Layers className="w-3.5 h-3.5" /> },
                    ].map(({ id, label, iconEl }) => (
                        <button
                            key={id}
                            type="button"
                            onClick={() => {
                                setActiveTab(id);
                                setTrapMode(null);
                                appendTrace(`Switched to ${label}.`);
                            }}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                                activeTab === id
                                    ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                            }`}
                        >
                            {iconEl}
                            {label}
                        </button>
                    ))}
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ associative_hash_adapters.cpp</span>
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
                    {activeTab === 'ordered' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="inline-flex rounded-lg p-0.5 bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] text-xs font-mono">
                                    <button
                                        type="button"
                                        onClick={() => setOrdMode('set')}
                                        className={`px-2.5 py-1 rounded ${
                                            ordMode === 'set'
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] font-bold'
                                                : 'text-slate-600 dark:text-slate-300'
                                        }`}
                                    >
                                        std::set&lt;int&gt;
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setOrdMode('map')}
                                        className={`px-2.5 py-1 rounded ${
                                            ordMode === 'map'
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] font-bold'
                                                : 'text-slate-600 dark:text-slate-300'
                                        }`}
                                    >
                                        std::map&lt;string, int&gt;
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setOrdMode('map');
                                        setTrapMode('ghostKey');
                                        setMapEntries((prev) =>
                                            prev.some((e) => e.k === 'GhostKey')
                                                ? prev
                                                : [...prev, { k: 'GhostKey', v: 0 }].sort((a, b) => a.k.localeCompare(b.k))
                                        );
                                        appendTrace('TRAP: mp["GhostKey"] silently inserted {"GhostKey": 0}! Use mp.find()!');
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300"
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" /> Trap: mp[&quot;GhostKey&quot;]
                                </button>
                            </div>

                            {ordMode === 'set' ? (
                                <>
                                    <div className="flex items-center gap-1.5 mb-2.5">
                                        <input
                                            type="number"
                                            value={setInput}
                                            onChange={(e) => setSetInput(e.target.value)}
                                            className="w-20 px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] text-xs font-mono"
                                        />
                                        <button
                                            type="button"
                                            onClick={handleSetInsert}
                                            className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            <Plus className="w-3 h-3" /> s.insert()
                                        </button>
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {setItems.map((val) => (
                                            <span
                                                key={val}
                                                className="px-3 py-1 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] text-xs font-mono font-bold"
                                            >
                                                {val}
                                            </span>
                                        ))}
                                    </div>
                                </>
                            ) : (
                                <>
                                    <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
                                        <input
                                            type="text"
                                            value={mapKey}
                                            onChange={(e) => setMapKey(e.target.value)}
                                            className="w-24 px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] text-xs font-mono"
                                        />
                                        <input
                                            type="number"
                                            value={mapVal}
                                            onChange={(e) => setMapVal(e.target.value)}
                                            className="w-16 px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] text-xs font-mono"
                                        />
                                        <button
                                            type="button"
                                            onClick={handleMapInsert}
                                            className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            mp[k] = v
                                        </button>
                                    </div>
                                    <div className="flex flex-wrap gap-1.5">
                                        {mapEntries.map((e) => (
                                            <span
                                                key={e.k}
                                                className={`px-2.5 py-1 rounded-lg border text-xs font-mono font-bold ${
                                                    e.k === 'GhostKey'
                                                        ? 'border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300'
                                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                }`}
                                            >
                                                &quot;{e.k}&quot;: {e.v}
                                            </span>
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>
                    )}

                    {activeTab === 'unordered' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                                <div className="flex items-center gap-1.5">
                                    <input
                                        type="text"
                                        value={hashKey}
                                        onChange={(e) => setHashKey(e.target.value)}
                                        className="w-24 px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] text-xs font-mono"
                                    />
                                    <input
                                        type="number"
                                        value={hashVal}
                                        onChange={(e) => setHashVal(e.target.value)}
                                        className="w-16 px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] text-xs font-mono"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleHashInsert}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        um[k] = v (O(1))
                                    </button>
                                </div>
                                <span className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                    hash(&quot;{hashKey}&quot;) % 5 = <b>{simpleHash5(hashKey)}</b>
                                </span>
                            </div>

                            <div className="grid grid-cols-5 gap-1.5">
                                {buckets.map((items, bIdx) => (
                                    <div
                                        key={bIdx}
                                        className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/60 dark:bg-[#0D181B] p-2 text-center font-mono text-xs"
                                    >
                                        <div className="text-[10px] text-[#475569] dark:text-[#94A3B8]">B[{bIdx}]</div>
                                        <div className="mt-1 space-y-1">
                                            {items.length ? (
                                                items.map((e) => (
                                                    <div
                                                        key={e.k}
                                                        className="rounded bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] px-1 py-0.5 text-[10px] font-bold truncate"
                                                    >
                                                        {e.k}:{e.v}
                                                    </div>
                                                ))
                                            ) : (
                                                <span className="text-slate-400">—</span>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'adapters' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="inline-flex rounded-lg p-0.5 bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] text-xs font-mono">
                                    {[
                                        { id: 'stack', label: 'stack (LIFO)' },
                                        { id: 'queue', label: 'queue (FIFO)' },
                                        { id: 'pq', label: 'priority_queue' },
                                    ].map((a) => (
                                        <button
                                            key={a.id}
                                            type="button"
                                            onClick={() => {
                                                setAdapter(a.id);
                                                setAdapterItems([15, 42, 8, 27]);
                                                setTrapMode(null);
                                            }}
                                            className={`px-2 py-1 rounded ${
                                                adapter === a.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] font-bold'
                                                    : 'text-slate-600 dark:text-slate-300'
                                            }`}
                                        >
                                            {a.label}
                                        </button>
                                    ))}
                                </div>

                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleAdapterPop}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        pop()
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTrapMode('adapterIter');
                                            appendTrace('TRAP: stack/queue have NO begin()/end() or operator[]!');
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300"
                                    >
                                        <AlertTriangle className="w-3.5 h-3.5" /> Trap: st[0]
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setAdapterItems([15, 42, 8, 27])}
                                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2 font-mono text-xs">
                                {adapterItems.map((v, i) => {
                                    const isNext =
                                        (adapter === 'stack' && i === adapterItems.length - 1) ||
                                        (adapter === 'queue' && i === 0) ||
                                        (adapter === 'pq' && v === Math.max(...adapterItems));
                                    return (
                                        <div
                                            key={`${v}-${i}`}
                                            className={`px-3 py-1.5 rounded-lg border font-bold ${
                                                isNext
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            {v} {isNext ? '(NEXT)' : ''}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Container</th>
                                    <th className="px-3 py-1.5 font-semibold">Underlying DS</th>
                                    <th className="px-3 py-1.5 font-semibold">Order</th>
                                    <th className="px-3 py-1.5 font-semibold">Lookup/Op</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] font-mono">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.fam}>
                                        <td className="px-3 py-1.5 font-bold whitespace-nowrap">{row.fam}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.ds}</td>
                                        <td className="px-3 py-1.5">{row.order}</td>
                                        <td className="px-3 py-1.5 text-[#047857] dark:text-[#2DD4BF]">{row.speed}</td>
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
