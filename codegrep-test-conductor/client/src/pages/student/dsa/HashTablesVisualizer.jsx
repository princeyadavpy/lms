import React, { useState } from 'react';
import {
    Check,
    Copy,
    Database,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <unordered_map>',
    'using namespace std;',
    '',
    'int main() {',
    '    unordered_map<string, int> scores;',
    '    scores["Anshul"] = 95;   // insert(key, val) O(1)',
    '    scores["Riya"] = 88;',
    '    int x = scores["Anshul"]; // get(key) -> 95 O(1)',
    '    scores.erase("Riya");     // erase(key) O(1)',
    '    return 0;',
    '}',
];

function strBucket(key) {
    let sum = 0;
    for (let i = 0; i < key.length; i++) sum += key.charCodeAt(i);
    return sum % 7;
}

const INITIAL_BUCKETS = (() => {
    const b = Array.from({ length: 7 }, () => null);
    b[strBucket('Anshul')] = { key: 'Anshul', val: 95 };
    b[strBucket('Riya')] = { key: 'Riya', val: 88 };
    b[strBucket('Kabir')] = { key: 'Kabir', val: 91 };
    return b;
})();

const QUICK_REF_ROWS = [
    {
        op: 'insert(key, val)',
        pipeline: 'Key -> hash(key) % 7 -> Store at Bucket',
        complexity: 'O(1) average',
    },
    {
        op: 'get(key) / erase(key)',
        pipeline: 'Key -> hash(key) % 7 -> Read / Clear Bucket',
        complexity: 'O(1) average',
    },
];

export default function HashTablesVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [buckets, setBuckets] = useState(INITIAL_BUCKETS);
    const [keyInput, setKeyInput] = useState('Anshul');
    const [valInput, setValInput] = useState(95);
    const [activeSlot, setActiveSlot] = useState(strBucket('Anshul'));
    const [lastOp, setLastOp] = useState('get');

    const [traceLogs, setTraceLogs] = useState([
        '7-Bucket Hash Table loaded with Anshul->95, Riya->88, Kabir->91.',
        'Pipeline: Key -> hash(Key) % 7 -> Bucket Index -> Value!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
        if (onLog) onLog(msg);
    };

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(CODE_LINES.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const handleInsert = () => {
        const k = keyInput.trim() || 'Alex';
        const slot = strBucket(k);
        const next = [...buckets];
        next[slot] = { key: k, val: Number(valInput) || 90 };
        setBuckets(next);
        setActiveSlot(slot);
        setLastOp('insert');
        appendTrace(`insert("${k}", ${valInput}) -> hash % 7 = ${slot} -> Stored!`);
    };

    const handleGet = () => {
        const k = keyInput.trim() || 'Anshul';
        const slot = strBucket(k);
        setActiveSlot(slot);
        setLastOp('get');
        const hit = buckets[slot];
        appendTrace(
            hit && hit.key === k
                ? `get("${k}") -> Slot ${slot} -> Returned ${hit.val} (O(1))!`
                : `get("${k}") -> Slot ${slot} -> Not Found!`
        );
    };

    const handleErase = () => {
        const k = keyInput.trim() || 'Riya';
        const slot = strBucket(k);
        const next = [...buckets];
        if (next[slot]?.key === k) next[slot] = null;
        setBuckets(next);
        setActiveSlot(slot);
        setLastOp('erase');
        appendTrace(`erase("${k}") -> Cleared Slot ${slot} (O(1)).`);
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 8.3
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Database className="w-3.5 h-3.5" />
                        Hash Tables (Key → Hash → Bucket → Value)
                    </span>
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
                                &gt;_ hash_table.cpp
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B1416] text-[#2DD4BF] border border-[#1E2E33]">
                                C++17
                            </span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-[#18282D] hover:bg-[#1E3238] text-slate-200 border border-[#1E2E33] transition-colors"
                            >
                                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    <div className="py-2.5 text-[11.5px] leading-relaxed font-mono overflow-x-auto flex-1">
                        {CODE_LINES.map((line, index) => {
                            const lineNum = index + 1;
                            const isActive =
                                (lastOp === 'insert' && lineNum === 6) ||
                                (lastOp === 'get' && lineNum === 8) ||
                                (lastOp === 'erase' && lineNum === 9);
                            return (
                                <div
                                    key={lineNum}
                                    style={
                                        isActive
                                            ? {
                                                  backgroundColor: 'rgba(45, 212, 191, 0.14)',
                                                  borderLeft: '3px solid #2DD4BF',
                                              }
                                            : { borderLeft: '3px solid transparent' }
                                    }
                                    className="flex items-start px-3 py-0.5"
                                >
                                    <span className="w-6 shrink-0 select-none text-right pr-3 text-slate-500">
                                        {lineNum}
                                    </span>
                                    <span className="whitespace-pre text-slate-200">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        <div className="flex flex-wrap items-center gap-2">
                            <input
                                type="text"
                                value={keyInput}
                                onChange={(e) => setKeyInput(e.target.value)}
                                placeholder="Student"
                                className="w-24 px-2.5 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] font-mono text-xs"
                            />
                            <input
                                type="number"
                                value={valInput}
                                onChange={(e) => setValInput(Number(e.target.value))}
                                className="w-16 px-2 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] font-mono text-xs"
                            />
                            <button
                                type="button"
                                onClick={handleInsert}
                                className="text-xs font-medium px-3 py-1.5 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                            >
                                insert()
                            </button>
                            <button
                                type="button"
                                onClick={handleGet}
                                className="text-xs font-medium px-3 py-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#0D181B]"
                            >
                                get()
                            </button>
                            <button
                                type="button"
                                onClick={handleErase}
                                className="text-xs font-medium px-3 py-1.5 rounded-lg border border-rose-300 dark:border-rose-400/30 bg-rose-50 dark:bg-rose-400/15 text-rose-700 dark:text-rose-300"
                            >
                                erase()
                            </button>
                        </div>

                        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                            {buckets.map((entry, idx) => (
                                <div
                                    key={`kv-${idx}`}
                                    className={`rounded-xl border p-2 font-mono text-xs ${
                                        activeSlot === idx
                                            ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                            : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                    }`}
                                >
                                    <div className="text-[10px] opacity-70">Bucket {idx}</div>
                                    <div className="font-bold truncate">
                                        {entry ? `${entry.key}: ${entry.val}` : '—'}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Operation</span>
                            <span className="col-span-5">Pipeline</span>
                            <span className="col-span-3">Complexity</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.op} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-mono font-semibold text-[#047857] dark:text-[#2DD4BF]">
                                        {row.op}
                                    </span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">{row.pipeline}</span>
                                    <span className="col-span-3 font-mono">{row.complexity}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="px-3 pb-3">
                <div className="rounded-xl border border-slate-200 dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-200 dark:border-[#1E2E33]">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                            <Terminal className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                            &gt;_ DSA Module 8.3 Hash Table Trace
                        </div>
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-white dark:bg-[#111E22] border border-slate-200 dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                            Real-Time Output
                        </span>
                    </div>
                    <div className="p-2.5 space-y-1 font-mono text-[11px] text-[#475569] dark:text-slate-300 max-h-28 overflow-y-auto">
                        {traceLogs.map((entry, idx) => (
                            <div key={`${idx}-${entry.slice(0, 16)}`} className="flex items-start gap-2">
                                <span className="text-[#047857] dark:text-[#2DD4BF] select-none">$</span>
                                <span>{entry}</span>
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
