import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRightLeft,
    Check,
    Copy,
    Pizza,
    RefreshCw,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    diff: [
        '# 1. print() became a real function in Python 3',
        'print("Hi!", sep="-", end="\\n")  # Py2: print "Hi!"',
        '# 2. True division vs floor division',
        'print(5 / 2)    # Py2: 2 (lost .5!) | Py3: 2.5',
        'print(5 // 2)   # Py3 explicit floor: 2',
        '# 3. range() is lazy (replaced Py2 xrange)',
        'for i in range(1000000): pass',
        '# 4. Safe input() (replaced Py2 raw_input)',
        'name = input("Enter name: ")',
    ],
    pizza: [
        '# Pizza Division & UTF-8 Unicode Demo',
        'slices, people = 7, 2',
        '# Py2: 7 / 2 == 3 (1 slice mysteriously vanished!)',
        '# Py3: 7 / 2 == 3.5 (exact fair share!)',
        'msg = "Namaste 🙏🐍"  # Native UTF-8 in Python 3!',
    ],
    migrate: [
        '# Legacy Python 2 Script -> Upgraded Python 3 (2to3)',
        'print("Age:")              # Was: print "Age:"',
        'name = input("Name: ")     # Was: raw_input("Name: ")',
        'avg = 5 // 2               # Was: 5 / 2 (integer div)',
        'for i in range(3): pass    # Was: xrange(3)',
    ],
};

const DIFF_CARDS = [
    {
        id: 'print',
        label: '1. print "Hi" vs print()',
        py2: 'print "Hi!"  (magic statement, no sep/end)',
        py3: 'print("Hi!")  (real function — Py2 syntax gives SyntaxError!)',
        line: 2,
    },
    {
        id: 'div',
        label: '2. 5 / 2 Division',
        py2: '5 / 2 -> 2  (silently chops off .5!)',
        py3: '5 / 2 -> 2.5  (true math; use 5 // 2 for 2)',
        line: 4,
    },
    {
        id: 'range',
        label: '3. range() Memory',
        py2: 'range(1M) -> builds 1M-int list in RAM! (needed xrange)',
        py3: 'range(1M) -> lazy O(1) memory generator!',
        line: 7,
    },
    {
        id: 'input',
        label: '4. raw_input() -> input()',
        py2: 'input() dangerously eval()s typed code!',
        py3: 'input() safely reads text string (replaced raw_input)',
        line: 9,
    },
];

const QUICK_REF_ROWS = [
    { feature: 'Print', py2: 'print "Hi" (statement)', py3: 'print("Hi") (function)' },
    { feature: 'Division (5 / 2)', py2: '2 (Integer)', py3: '2.5 (True float; // for floor)' },
    { feature: 'Strings', py2: 'ASCII bytes (u"..." needed)', py3: 'Native UTF-8 Unicode (🙏🐍)' },
    { feature: 'Range & Input', py2: 'xrange() / raw_input()', py3: 'range() / input()' },
    { feature: 'Support Status', py2: 'EOL Jan 1, 2020 (Retired)', py3: 'Active & Modern Standard' },
];

export default function Python2VsPython3Visualizer() {
    const [activeTab, setActiveTab] = useState('diff'); // 'diff' | 'pizza' | 'migrate'
    const [copied, setCopied] = useState(false);

    // Tab 1
    const [diffId, setDiffId] = useState('print');

    // Tab 2
    const [slices, setSlices] = useState(7);
    const [people, setPeople] = useState(2);
    const [unicodeMode, setUnicodeMode] = useState(false);

    // Tab 3
    const [migrated, setMigrated] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Dual Time-Capsule Engines ready (Python 2.7 vs Python 3.x). Click any difference!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const codeLines = TAB_CODES[activeTab];
    const activeDiff = DIFF_CARDS.find((d) => d.id === diffId) || DIFF_CARDS[0];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const activeLine = activeTab === 'diff' ? activeDiff.line : activeTab === 'pizza' ? (unicodeMode ? 5 : 4) : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Pill Bar (3 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 1.3
                    </span>
                    {[
                        { id: 'diff', label: '1. Side-by-Side Breaking Changes Lab', icon: <ArrowRightLeft className="w-3.5 h-3.5" /> },
                        { id: 'pizza', label: '2. Integer Division & Unicode Trap', icon: <Pizza className="w-3.5 h-3.5" /> },
                        { id: 'migrate', label: '3. Python 2 Sunset & Migration (2to3)', icon: <RefreshCw className="w-3.5 h-3.5" /> },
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
                {/* Left Column: macOS Code */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ py2_vs_py3.py</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B1416] text-[#2DD4BF] border border-[#1E2E33]">
                                Py2 vs Py3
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
                            const isActive = lineNum === activeLine;
                            return (
                                <div
                                    key={lineNum}
                                    style={
                                        isActive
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

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'diff' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap gap-1.5 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                {DIFF_CARDS.map((d) => (
                                    <button
                                        key={d.id}
                                        type="button"
                                        onClick={() => {
                                            setDiffId(d.id);
                                            appendTrace(`${d.label} -> Py2: ${d.py2} | Py3: ${d.py3}`);
                                        }}
                                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold ${
                                            diffId === d.id
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {d.label}
                                    </button>
                                ))}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                                <div className="rounded-lg border border-amber-300 bg-amber-50/70 text-amber-900 dark:bg-amber-400/15 dark:text-amber-300 p-2.5">
                                    <div className="text-[10px] uppercase font-bold mb-1">Python 2.7 Legacy Engine</div>
                                    <div className="font-bold">{activeDiff.py2}</div>
                                </div>
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5">
                                    <div className="text-[10px] uppercase font-bold mb-1">Python 3.x Modern Engine</div>
                                    <div className="font-bold">{activeDiff.py3}</div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'pizza' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33] text-xs font-mono">
                                <div className="flex flex-wrap items-center gap-3">
                                    <label className="flex items-center gap-1.5">
                                        Slices: <b>{slices}</b>
                                        <input
                                            type="range"
                                            min="1"
                                            max="12"
                                            value={slices}
                                            onChange={(e) => {
                                                setSlices(Number(e.target.value));
                                                setUnicodeMode(false);
                                            }}
                                            className="w-20 accent-[#134E4A] dark:accent-[#2DD4BF]"
                                        />
                                    </label>
                                    <label className="flex items-center gap-1.5">
                                        Friends: <b>{people}</b>
                                        <input
                                            type="range"
                                            min="1"
                                            max="5"
                                            value={people}
                                            onChange={(e) => {
                                                setPeople(Number(e.target.value));
                                                setUnicodeMode(false);
                                            }}
                                            className="w-20 accent-[#134E4A] dark:accent-[#2DD4BF]"
                                        />
                                    </label>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !unicodeMode;
                                        setUnicodeMode(next);
                                        appendTrace(
                                            next
                                                ? 'Emoji Test "Namaste 🙏🐍": Py2 throws UnicodeEncodeError without u"..." | Py3 works natively!'
                                                : 'Switched back to Pizza Division.'
                                        );
                                    }}
                                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300"
                                >
                                    {unicodeMode ? 'Show Pizza Division' : 'Test Emoji "Namaste 🙏🐍"'}
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                                <div className="rounded-lg border border-rose-300 bg-rose-50/70 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300 p-2.5">
                                    <div className="text-[10px] uppercase font-bold mb-1">Python 2.7 Output</div>
                                    {unicodeMode ? (
                                        <div className="font-bold">UnicodeEncodeError (ASCII default!)</div>
                                    ) : (
                                        <div className="font-bold">
                                            {slices} / {people} = {Math.floor(slices / people)} (Truncated!)
                                        </div>
                                    )}
                                </div>
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5">
                                    <div className="text-[10px] uppercase font-bold mb-1">Python 3.x Output</div>
                                    {unicodeMode ? (
                                        <div className="font-bold">&quot;Namaste 🙏🐍&quot; (Native UTF-8!)</div>
                                    ) : (
                                        <div className="font-bold">
                                            {slices} / {people} = {Number((slices / people).toFixed(2))} (Exact!)
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'migrate' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-mono font-bold bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300">
                                    <AlertTriangle className="w-3.5 h-3.5" /> Python 2 EOL: Jan 1, 2020 (Zero Security Updates)
                                </span>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !migrated;
                                        setMigrated(next);
                                        appendTrace(
                                            next
                                                ? '2to3 Upgraded: print(), input(), // floor division, and range()!'
                                                : 'Showing original legacy Python 2 script.'
                                        );
                                    }}
                                    className="px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    {migrated ? 'Show Legacy Py2' : 'Convert Py2 -> Py3 (2to3)'}
                                </button>
                            </div>

                            <div
                                className={`rounded-lg border p-2.5 text-xs font-mono space-y-1 ${
                                    migrated
                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                        : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B]'
                                }`}
                            >
                                {(migrated
                                    ? ['print("Age:")', 'name = input("Name: ")', 'avg = 5 // 2', 'for i in range(3): pass']
                                    : ['print "Age:"', 'name = raw_input("Name: ")', 'avg = 5 / 2', 'for i in xrange(3): pass']
                                ).map((ln, idx) => (
                                    <div key={idx} className="font-bold">
                                        {ln}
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
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Feature</th>
                                    <th className="px-3 py-1.5 font-semibold">Python 2 (Legacy)</th>
                                    <th className="px-3 py-1.5 font-semibold">Python 3 (Modern)</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] font-mono">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.feature}>
                                        <td className="px-3 py-1.5 font-semibold whitespace-nowrap">{row.feature}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.py2}</td>
                                        <td className="px-3 py-1.5 text-[#047857] dark:text-[#2DD4BF]">{row.py3}</td>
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
