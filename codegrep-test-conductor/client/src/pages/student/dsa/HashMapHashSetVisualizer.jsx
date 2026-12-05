import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Database,
    KeyRound,
    Plus,
    Terminal,
    Trash2,
} from 'lucide-react';

const TAB_CODES = {
    hashset: [
        '#include <unordered_set>',
        'using namespace std;',
        '',
        'unordered_set<int> s;',
        's.insert(10); // added',
        's.insert(10); // ignored (already exists!)',
        'bool has10 = s.count(10); // O(1) avg',
        's.erase(10);  // O(1) avg',
    ],
    hashmap: [
        '#include <unordered_map>',
        'using namespace std;',
        '',
        'unordered_map<string, int> mp;',
        'mp["Alice"] = 95;',
        '// TRAP: int x = mp["missing"]; inserts {"missing": 0}!',
        '// SAFE: check first with count() or find():',
        'if (mp.count("Bob")) { /* safe read */ }',
    ],
};

const QUICK_REF_ROWS = [
    {
        container: 'unordered_set<T>',
        detail: 'Unique keys only (no values, no duplicates). O(1) avg insert/count/erase.',
    },
    {
        container: 'unordered_map<K, V>',
        detail: 'Unique Key -> Value pairs. O(1) avg lookup by key.',
    },
    {
        container: 'mp[key] Trap',
        detail: 'Reading mp["missing"] with [] inserts {missing: 0}! Use mp.count() or mp.find().',
    },
];

export default function HashMapHashSetVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('hashset');
    const [copied, setCopied] = useState(false);

    // Tab 1: HashSet
    const [setItems, setSetItems] = useState([10, 25, 42]);
    const [setInput, setSetInput] = useState('10');

    // Tab 2: HashMap
    const [mapEntries, setMapEntries] = useState([
        { key: 'Alice', val: 95 },
        { key: 'Bob', val: 88 },
    ]);
    const [mapKey, setMapKey] = useState('Charlie');
    const [mapVal, setMapVal] = useState('92');
    const [bracketTrapTriggered, setBracketTrapTriggered] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'unordered_set<int> loaded with {10, 25, 42}. Try inserting 10 again!',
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

    const handleSetInsert = () => {
        const num = parseInt(setInput, 10);
        if (Number.isNaN(num)) return;
        if (setItems.includes(num)) {
            appendTrace(`s.insert(${num}): IGNORED — ${num} already exists in unordered_set!`);
        } else {
            setSetItems((prev) => [...prev, num]);
            appendTrace(`s.insert(${num}): inserted into bucket ${Math.abs(num) % 7} (O(1) avg).`);
        }
    };

    const handleSetErase = (val) => {
        setSetItems((prev) => prev.filter((x) => x !== val));
        appendTrace(`s.erase(${val}): removed from unordered_set.`);
    };

    const handleMapInsert = () => {
        const k = mapKey.trim();
        const v = parseInt(mapVal, 10);
        if (!k || Number.isNaN(v)) return;
        setBracketTrapTriggered(false);
        setMapEntries((prev) => {
            const exists = prev.some((e) => e.key === k);
            if (exists) return prev.map((e) => (e.key === k ? { key: k, val: v } : e));
            return [...prev, { key: k, val: v }];
        });
        appendTrace(`mp["${k}"] = ${v} stored in O(1) avg.`);
    };

    const handleMapErase = (k) => {
        setMapEntries((prev) => prev.filter((e) => e.key !== k));
        appendTrace(`mp.erase("${k}") removed entry.`);
    };

    const handleBracketTrap = () => {
        setBracketTrapTriggered(true);
        setMapEntries((prev) => {
            if (prev.some((e) => e.key === 'missing')) return prev;
            return [...prev, { key: 'missing', val: 0, accidental: true }];
        });
        appendTrace(
            'TRAP: Reading `int x = mp["missing"];` accidentally INSERTED {"missing": 0} into the map! Use mp.count("missing") instead!'
        );
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill Bar (2 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 8.11
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('hashset');
                            appendTrace('Switched to HashSet (unordered_set<int>).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'hashset'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <KeyRound className="w-3.5 h-3.5" />
                        1. HashSet / unordered_set (Unique Keys Only)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('hashmap');
                            appendTrace('Switched to HashMap (unordered_map<string, int>).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            activeTab === 'hashmap'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Database className="w-3.5 h-3.5" />
                        2. HashMap / unordered_map (Key → Value Pairs)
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
                                &gt;_ {activeTab === 'hashset' ? 'unordered_set.cpp' : 'unordered_map.cpp'}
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
                                <span className={line.includes('TRAP') || line.includes('ignored') ? 'text-amber-300' : ''}>
                                    {line || ' '}
                                </span>
                            </div>
                        ))}
                    </pre>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'hashset' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                <div>
                                    <div className="text-xs font-bold uppercase tracking-wider text-[#134E4A] dark:text-[#2DD4BF]">
                                        unordered_set&lt;int&gt; Playground
                                    </div>
                                    <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                        Duplicates are automatically rejected — only unique keys exist!
                                    </div>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <input
                                        type="number"
                                        value={setInput}
                                        onChange={(e) => setSetInput(e.target.value)}
                                        className="w-20 px-2 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] text-xs font-mono"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleSetInsert}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Plus className="w-3.5 h-3.5" />
                                        s.insert()
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {setItems.map((item) => (
                                    <div
                                        key={item}
                                        className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-teal-400 bg-teal-50/70 dark:bg-[#0D181B] dark:border-[#2DD4BF] text-xs font-mono font-bold"
                                    >
                                        <span>{item}</span>
                                        <span className="text-[10px] font-normal text-[#475569] dark:text-[#94A3B8]">
                                            (B[{Math.abs(item) % 7}])
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => handleSetErase(item)}
                                            className="text-rose-500 hover:text-rose-600"
                                            title="erase"
                                        >
                                            <Trash2 className="w-3 h-3" />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                <div>
                                    <div className="text-xs font-bold uppercase tracking-wider text-[#134E4A] dark:text-[#2DD4BF]">
                                        unordered_map&lt;string, int&gt; Playground
                                    </div>
                                    <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                        Store <code className="font-mono">mp[key] = val</code> or test the{' '}
                                        <code className="font-mono">[]</code> read trap
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <input
                                        type="text"
                                        value={mapKey}
                                        onChange={(e) => setMapKey(e.target.value)}
                                        placeholder="Key"
                                        className="w-20 px-2 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] text-xs font-mono"
                                    />
                                    <input
                                        type="number"
                                        value={mapVal}
                                        onChange={(e) => setMapVal(e.target.value)}
                                        placeholder="Val"
                                        className="w-16 px-2 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] text-xs font-mono"
                                    />
                                    <button
                                        type="button"
                                        onClick={handleMapInsert}
                                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        mp[k] = v
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleBracketTrap}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-950/50 dark:text-amber-300"
                                    >
                                        <AlertTriangle className="w-3.5 h-3.5" />
                                        Read mp[&quot;missing&quot;] Trap
                                    </button>
                                </div>
                            </div>

                            {bracketTrapTriggered && (
                                <div className="mb-2.5 rounded-lg border border-rose-300 dark:border-rose-800 bg-rose-50/70 dark:bg-rose-950/30 p-2 text-xs text-rose-800 dark:text-rose-200">
                                    <b>Side-Effect Trap!</b> Evaluating <code className="font-mono">mp[&quot;missing&quot;]</code>{' '}
                                    silently inserted <code className="font-mono">{`{"missing": 0}`}</code>! Always check with{' '}
                                    <code className="font-mono font-bold">mp.count(k)</code> or{' '}
                                    <code className="font-mono font-bold">mp.find(k)</code> first.
                                </div>
                            )}

                            <div className="flex flex-wrap gap-2">
                                {mapEntries.map((entry) => (
                                    <div
                                        key={entry.key}
                                        className={`inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border text-xs font-mono ${
                                            entry.accidental
                                                ? 'border-rose-400 bg-rose-50 dark:bg-rose-950/30 text-rose-700 dark:text-rose-300'
                                                : 'border-teal-400 bg-teal-50/70 dark:bg-[#0D181B] dark:border-[#2DD4BF]'
                                        }`}
                                    >
                                        <span className="font-bold">&quot;{entry.key}&quot;</span>
                                        <span>→</span>
                                        <span className="font-bold">{entry.val}</span>
                                        <button
                                            type="button"
                                            onClick={() => handleMapErase(entry.key)}
                                            className="text-rose-500 hover:text-rose-600"
                                        >
                                            <Trash2 className="w-3 h-3" />
                                        </button>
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
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Container</th>
                                    <th className="px-3 py-1.5 font-semibold">Key Behavior</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.container}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.container}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.detail}</td>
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
