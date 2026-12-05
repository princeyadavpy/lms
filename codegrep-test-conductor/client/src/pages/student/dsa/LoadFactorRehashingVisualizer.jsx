import React, { useState } from 'react';
import {
    Check,
    Copy,
    Gauge,
    Plus,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <vector>',
    'using namespace std;',
    '',
    'void rehash(vector<vector<int>>& table, int& M) {',
    '    int newM = 17; // Next Prime >= 2 * M',
    '    vector<vector<int>> next(newM);',
    '    for (auto& bucket : table)',
    '        for (int key : bucket)',
    '            next[key % newM].push_back(key); // Recompute hash!',
    '    table = move(next); M = newM;',
    '}',
];

const QUICK_REF_ROWS = [
    {
        metric: 'Load Factor (α)',
        detail: 'α = n / M (Stored Items ÷ Total Buckets)',
    },
    {
        metric: 'Threshold (0.75)',
        detail: 'When α > 0.75, collisions spike — trigger Rehash!',
    },
    {
        metric: 'Amortized O(1)',
        detail: 'Doubling M (7 -> 17) makes rehashing rare, keeping average insert O(1)',
    },
];

const EXTRA_KEYS = [45, 52, 60];

export default function LoadFactorRehashingVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [keys, setKeys] = useState([10, 17, 24, 31, 38]); // 5 items in M=7 -> α=0.71
    const [bucketCount, setBucketCount] = useState(7);
    const [extraIdx, setExtraIdx] = useState(0);
    const [justRehashed, setJustRehashed] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        '5 items in M=7 buckets -> α = 5/7 = 0.71 (Amber warning zone).',
        'Add 1 more item (6/7 = 0.86 > 0.75) to trigger Auto-Rehash (7 -> 17)!',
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

    const alpha = keys.length / bucketCount;
    const alphaColor =
        alpha > 0.75
            ? 'text-rose-600 dark:text-rose-400'
            : alpha >= 0.7
            ? 'text-amber-600 dark:text-amber-400'
            : 'text-emerald-600 dark:text-emerald-400';

    const buckets = Array.from({ length: bucketCount }, () => []);
    keys.forEach((k) => {
        buckets[k % bucketCount].push(k);
    });

    const handleAddItem = () => {
        const nextKey = extraIdx < EXTRA_KEYS.length ? EXTRA_KEYS[extraIdx] : 65 + extraIdx * 7;
        const nextKeys = [...keys, nextKey];
        const nextAlpha = nextKeys.length / bucketCount;

        if (nextAlpha > 0.75 && bucketCount === 7) {
            setKeys(nextKeys);
            setBucketCount(17);
            setExtraIdx(extraIdx + 1);
            setJustRehashed(true);
            appendTrace(
                `Added ${nextKey} -> α = 6/7 = 0.86 > 0.75! AUTO-REHASHED M=7 -> Prime M=17! New α = ${(
                    nextKeys.length / 17
                ).toFixed(2)}.`
            );
        } else {
            setKeys(nextKeys);
            setExtraIdx(extraIdx + 1);
            setJustRehashed(false);
            appendTrace(
                `Added ${nextKey} -> placed in Bucket ${nextKey % bucketCount} (α = ${(
                    nextKeys.length / bucketCount
                ).toFixed(2)}).`
            );
        }
    };

    const handleReset = () => {
        setKeys([10, 17, 24, 31, 38]);
        setBucketCount(7);
        setExtraIdx(0);
        setJustRehashed(false);
        appendTrace('Reset to 5 items in M=7 buckets (α = 0.71).');
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 8.9
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Gauge className="w-3.5 h-3.5" />
                        Load Factor (α = n / M) &amp; Rehashing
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
                                &gt;_ rehash.cpp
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
                        {CODE_LINES.map((line, i) => (
                            <div key={i} className="flex gap-3">
                                <span className="w-4 text-right select-none text-slate-600">{i + 1}</span>
                                <span className={line.includes('newM') ? 'text-[#2DD4BF]' : ''}>{line || ' '}</span>
                            </div>
                        ))}
                    </pre>

                    <div className="px-3 py-2 bg-[#111E22] border-t border-[#1E2E33] text-[11px] text-slate-300">
                        <span className="text-[#2DD4BF] font-semibold">Why Re-Insert?</span> Changing{' '}
                        <code className="font-mono">M</code> from 7 to 17 changes <code className="font-mono">key % M</code> for
                        every existing key!
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                            <div>
                                <div className="text-xs font-bold uppercase tracking-wider text-[#134E4A] dark:text-[#2DD4BF]">
                                    Live Load Factor Gauge
                                </div>
                                <div className="text-xs font-mono mt-0.5">
                                    α = {keys.length} / {bucketCount} ={' '}
                                    <span className={`font-bold ${alphaColor}`}>{alpha.toFixed(2)}</span>{' '}
                                    <span className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                        (Threshold: 0.75)
                                    </span>
                                </div>
                            </div>

                            <div className="flex items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={handleAddItem}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <Plus className="w-3.5 h-3.5" />
                                    Add Item {bucketCount === 7 && keys.length === 5 ? '(Triggers Rehash!)' : ''}
                                </button>
                                <button
                                    type="button"
                                    onClick={handleReset}
                                    className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] dark:border-[#1E2E33] hover:bg-slate-50 dark:hover:bg-[#0D181B]"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                    Reset
                                </button>
                            </div>
                        </div>

                        {/* Gauge Bar */}
                        <div className="w-full h-2.5 rounded-full bg-slate-200 dark:bg-[#0D181B] overflow-hidden mb-3">
                            <div
                                className={`h-full transition-all duration-300 ${
                                    alpha > 0.75
                                        ? 'bg-rose-500'
                                        : alpha >= 0.7
                                        ? 'bg-amber-400'
                                        : 'bg-emerald-500'
                                }`}
                                style={{ width: `${Math.min(100, alpha * 100)}%` }}
                            />
                        </div>

                        {justRehashed && (
                            <div className="mb-3 rounded-lg border border-emerald-300 dark:border-emerald-800 bg-emerald-50/70 dark:bg-emerald-950/30 p-2 text-xs text-emerald-800 dark:text-emerald-200">
                                <b>Rehash Complete!</b> Table expanded from <code className="font-mono">M=7</code> →{' '}
                                <code className="font-mono">M=17</code>. All 6 keys re-hashed via{' '}
                                <code className="font-mono">key % 17</code>, dropping α to <b>{alpha.toFixed(2)}</b>!
                            </div>
                        )}

                        {/* Buckets Grid */}
                        <div className="grid grid-cols-4 sm:grid-cols-6 gap-1.5">
                            {buckets.map((items, idx) => (
                                <div
                                    key={idx}
                                    className={`rounded-lg border p-1.5 text-center ${
                                        items.length > 1
                                            ? 'border-amber-400 bg-amber-50/70 dark:bg-amber-950/20'
                                            : items.length === 1
                                            ? 'border-teal-400 bg-teal-50/60 dark:bg-[#0D181B]'
                                            : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0D181B]/40'
                                    }`}
                                >
                                    <div className="text-[10px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                        B[{idx}]
                                    </div>
                                    <div className="text-[11px] font-mono font-bold mt-0.5 truncate">
                                        {items.length ? items.join(', ') : '—'}
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Metric</th>
                                    <th className="px-3 py-1.5 font-semibold">Rehashing Rule</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.metric}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.metric}</td>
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
