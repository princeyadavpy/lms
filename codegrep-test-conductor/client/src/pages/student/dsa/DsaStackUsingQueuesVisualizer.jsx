import React, { useEffect, useState } from 'react';
import {
    ArrowLeftRight,
    Check,
    Copy,
    Layers,
    Pause,
    Play,
    RotateCcw,
    RotateCw,
    Terminal,
} from 'lucide-react';

const QUICK_REF_ROWS = [
    { method: '1-Queue Rotation', detail: 'Push O(n) (rotate size-1 items), Pop O(1), Top O(1)' },
    { method: '2-Queue Swap (Q1/Q2)', detail: 'Push O(n) (pour Q1 into Q2 & swap), Pop O(1), Top O(1)' },
    { method: 'Key Idea', detail: 'Force the newest pushed item to the FRONT so Pop() is instant' },
];

export default function DsaStackUsingQueuesVisualizer() {
    const [activeTab, setActiveTab] = useState('why'); // 'why' | 'oneq' | 'twoq'
    const [copied, setCopied] = useState(false);

    // Tab 1: LIFO vs FIFO
    const [cmpItems, setCmpItems] = useState([10, 20]);
    const [lastPopped, setLastPopped] = useState(null);

    // Tab 2: 1-Queue Rotate
    const [q1Only, setQ1Only] = useState([10, 20]);
    const [rotPending, setRotPending] = useState(0);
    const [rotTotal, setRotTotal] = useState(0);
    const [isAutoRot, setIsAutoRot] = useState(false);

    // Tab 3: 2-Queue Swap
    const [qMain, setQMain] = useState([20, 10]); // Front on left
    const [qHelper, setQHelper] = useState([]);
    const [twoPhase, setTwoPhase] = useState('idle'); // 'idle' | 'pouring' | 'swapped'

    const [traceLogs, setTraceLogs] = useState([
        'Ticket Line vs. Pancake Plate ready! Force the newest item to FRONT for LIFO.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    // Tab 2 Auto-Rotate Stepper
    useEffect(() => {
        if (!isAutoRot || activeTab !== 'oneq' || rotPending <= 0) return undefined;
        const timer = setTimeout(() => {
            setQ1Only((prev) => {
                if (prev.length <= 1) return prev;
                const [front, ...rest] = prev;
                return [...rest, front];
            });
            const nextRem = rotPending - 1;
            setRotPending(nextRem);
            if (nextRem === 0) {
                setIsAutoRot(false);
                appendTrace('Rotation complete! Newest item is now at FRONT (O(1) Pop/Top).');
            } else {
                appendTrace(`Rotated FRONT -> BACK (${rotTotal - nextRem} of ${rotTotal}).`);
            }
        }, 550);
        return () => clearTimeout(timer);
    }, [isAutoRot, activeTab, rotPending, rotTotal]);

    // Tab 3 Auto-Pour Stepper
    useEffect(() => {
        if (activeTab !== 'twoq' || twoPhase !== 'pouring') return undefined;
        const timer = setTimeout(() => {
            if (qMain.length > 0) {
                const [front, ...rest] = qMain;
                setQMain(rest);
                setQHelper((h) => [...h, front]);
                appendTrace(`Poured ${front} from Q1 -> Q2.`);
            } else {
                setQMain(qHelper);
                setQHelper([]);
                setTwoPhase('swapped');
                appendTrace('Swapped names Q1 <-> Q2! Newest item is at FRONT of Q1.');
            }
        }, 500);
        return () => clearTimeout(timer);
    }, [activeTab, twoPhase, qMain, qHelper]);

    const pushOneQueue = (val) => {
        if (rotPending > 0) return;
        const oldSize = q1Only.length;
        setQ1Only((prev) => [...prev, val]);
        setRotPending(oldSize);
        setRotTotal(oldSize);
        setIsAutoRot(true);
        appendTrace(`Pushed ${val} to BACK. Rotating ${oldSize} old item(s)...`);
    };

    const stepOneRotation = () => {
        if (rotPending <= 0) return;
        setQ1Only((prev) => {
            const [front, ...rest] = prev;
            return [...rest, front];
        });
        const nextRem = rotPending - 1;
        setRotPending(nextRem);
        appendTrace(
            nextRem === 0
                ? 'Rotation complete! Newest item is at FRONT.'
                : `Moved ${rotTotal - nextRem} of ${rotTotal} to BACK.`
        );
    };

    const pushTwoQueue = (val) => {
        if (twoPhase === 'pouring') return;
        setQHelper([val]);
        setTwoPhase('pouring');
        appendTrace(`Placed ${val} in empty Q2. Pouring Q1 -> Q2...`);
    };

    const codeLines = (() => {
        if (activeTab === 'why') {
            return [
                '// Queue = FIFO (First In, First Out)',
                '// Stack = LIFO (Last In, First Out)',
                'q.push(10); q.push(20); q.push(30);',
                'q.front(); // 10 (WRONG for Stack! Expects 30)',
            ];
        }
        if (activeTab === 'oneq') {
            return [
                'void push(int x) {',
                '    int sz = q.size();',
                '    q.push(x);              // Add to BACK',
                '    for (int i=0; i<sz; i++) { q.push(q.front()); q.pop(); }',
                '}',
                'int pop() { int v = q.front(); q.pop(); return v; }',
            ];
        }
        return [
            'void push(int x) {',
            '    q2.push(x);             // Put newbie in Q2',
            '    while (!q1.empty()) { q2.push(q1.front()); q1.pop(); }',
            '    swap(q1, q2);           // Swap names Q1 <-> Q2',
            '}',
            'int top() { return q1.front(); }',
        ];
    })();

    const activeLine = (() => {
        if (activeTab === 'why') return 4;
        if (activeTab === 'oneq') return rotPending > 0 ? 4 : 6;
        if (twoPhase === 'pouring') return 3;
        if (twoPhase === 'swapped') return 4;
        return 6;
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
                        MODULE 5.14
                    </span>
                    {[
                        { id: 'why', label: '1. Why Flip a Line? (LIFO vs FIFO)', icon: <Layers className="w-3.5 h-3.5" /> },
                        { id: 'oneq', label: '2. 1-Queue Rotate Trick (Push Costly)', icon: <RotateCw className="w-3.5 h-3.5" /> },
                        { id: 'twoq', label: '3. 2-Queue Swap Trick (Visual Race)', icon: <ArrowLeftRight className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsAutoRot(false);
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
                {/* Left Panel: macOS C++ Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ stack_using_queues.cpp</span>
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
                    {activeTab === 'why' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {[10, 20, 30].map((v) => (
                                        <button
                                            key={v}
                                            type="button"
                                            onClick={() => {
                                                setCmpItems((c) => [...c.slice(-4), v]);
                                                setLastPopped(null);
                                                appendTrace(`Pushed ${v}.`);
                                            }}
                                            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            + Push {v}
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (cmpItems.length === 0) return;
                                            setLastPopped({ q: cmpItems[0], s: cmpItems[cmpItems.length - 1] });
                                            setCmpItems((c) => c.slice(0, -1));
                                            appendTrace(`Normal Queue popped ${cmpItems[0]} (WRONG); Stack expects ${cmpItems[cmpItems.length - 1]}!`);
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        Pop
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => setActiveTab('oneq')}
                                    className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-emerald-50 text-emerald-800 border border-emerald-200 dark:bg-[#134E4A] dark:text-[#2DD4BF]"
                                >
                                    Fix It with Rotation! →
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
                                <div className="rounded-xl border border-rose-300 bg-rose-50/70 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300 p-2.5">
                                    <div className="font-bold">🎟️ Normal Queue (FIFO)</div>
                                    <div className="mt-1">Items: [{cmpItems.join(', ')}]</div>
                                    <div className="mt-1">
                                        {lastPopped ? `Popped ${lastPopped.q} ❌ (Oldest!)` : `Next out: ${cmpItems[0] ?? 'empty'}`}
                                    </div>
                                </div>
                                <div className="rounded-xl border-2 border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5">
                                    <div className="font-bold">🥞 Stack Goal (LIFO)</div>
                                    <div className="mt-1">Items: [{cmpItems.join(', ')}]</div>
                                    <div className="mt-1">
                                        {lastPopped ? `Expected ${lastPopped.s} ✅ (Newest!)` : `Next out: ${cmpItems[cmpItems.length - 1] ?? 'empty'}`}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'oneq' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {[5, 12, 99].map((v) => (
                                        <button
                                            key={v}
                                            type="button"
                                            onClick={() => pushOneQueue(v)}
                                            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            Push {v}
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (q1Only.length === 0) return;
                                            const top = q1Only[0];
                                            setQ1Only((q) => q.slice(1));
                                            appendTrace(`Popped FRONT (${top}) in O(1)!`);
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        Pop
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => appendTrace(`Peek/Top: FRONT is ${q1Only[0] ?? 'empty'} (O(1))`)}
                                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        Peek
                                    </button>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={stepOneRotation}
                                        disabled={rotPending === 0}
                                        className="px-2 py-1 rounded-lg text-xs font-mono border border-[#E2E8F0] dark:border-[#1E2E33] disabled:opacity-40"
                                    >
                                        Step ({rotTotal - rotPending}/{rotTotal})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsAutoRot((a) => !a)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isAutoRot ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsAutoRot(false);
                                            setQ1Only([10, 20]);
                                            setRotPending(0);
                                            setRotTotal(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                                <span className="text-[10px] uppercase font-bold text-[#047857] dark:text-[#2DD4BF]">FRONT →</span>
                                {q1Only.map((val, idx) => (
                                    <div
                                        key={`${idx}-${val}`}
                                        className={`px-3 py-2 rounded-xl border-2 font-bold ${
                                            idx === 0 && rotPending === 0
                                                ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B]'
                                        }`}
                                    >
                                        {val}
                                    </div>
                                ))}
                                <span className="text-[10px] uppercase opacity-60">← BACK</span>
                            </div>
                        </div>
                    )}

                    {activeTab === 'twoq' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {[30, 40].map((v) => (
                                        <button
                                            key={v}
                                            type="button"
                                            onClick={() => pushTwoQueue(v)}
                                            className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            Push {v}
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={() => {
                                            if (qMain.length === 0) return;
                                            const top = qMain[0];
                                            setQMain((q) => q.slice(1));
                                            appendTrace(`Popped ${top} from Q1 FRONT!`);
                                        }}
                                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        Pop
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => appendTrace(`Top of Q1: ${qMain[0] ?? 'empty'}`)}
                                        className="px-2.5 py-1 rounded-lg text-xs font-mono font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        Peek
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setQMain([20, 10]);
                                        setQHelper([]);
                                        setTwoPhase('idle');
                                    }}
                                    className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
                                <div className="rounded-xl border-2 border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5">
                                    <div className="font-bold">Q1 (Main)</div>
                                    <div className="mt-1">[{qMain.join(', ')}]</div>
                                </div>
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2.5">
                                    <div className="font-bold">Q2 (Helper)</div>
                                    <div className="mt-1">[{qHelper.join(', ')}]</div>
                                </div>
                            </div>
                            {twoPhase === 'swapped' && (
                                <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                    🔁 Swap Names! Q1 ↔ Q2 complete!
                                </div>
                            )}
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Approach</th>
                                    <th className="px-3 py-1.5 font-semibold">Complexity &amp; Idea</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.method}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.method}</td>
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
