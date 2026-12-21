import React, { useState } from 'react';
import {
    Check,
    Copy,
    Gauge,
    GitFork,
    RotateCcw,
    Scissors,
    Sparkles,
    Terminal,
} from 'lucide-react';

const BIN_CHIPS = [3, 7, 12, 18, 25, 1];

const RACE_OPS = {
    insert: { label: 'Insert', bin: 'O(log n)', binom: 'O(log n) / O(1)*', fib: 'O(1)' },
    findMin: { label: 'Find Min', bin: 'O(1)', binom: 'O(log n)', fib: 'O(1)' },
    merge: { label: 'Merge 2 Heaps', bin: 'O(n)', binom: 'O(log n)', fib: 'O(1)' },
    decKey: { label: 'Decrease Key', bin: 'O(log n)', binom: 'O(log n)', fib: 'O(1) Amort.' },
    extMin: { label: 'Extract Min', bin: 'O(log n)', binom: 'O(log n)', fib: 'O(log n) Amort.' },
};

const QUICK_REF_ROWS = [
    { heap: 'Binomial Heap', detail: 'Forest of B_k trees (size 2^k); mirrors binary bits of n; Merge O(log n)' },
    { heap: 'Fibonacci Heap', detail: 'Lazy circular root list; Insert & Merge O(1); Decrease-Key O(1) amort.' },
    { heap: 'Cascading Cut', detail: 'Mark parent on 1st cut; cut parent too if it loses a 2nd child' },
    { heap: 'Consolidate', detail: 'During Extract-Min, combine same-degree roots like Binomial carry' },
];

function mergeBinomialForest(treesIn, newTree) {
    const map = new Map();
    treesIn.forEach((t) => map.set(t.deg, t));
    let cur = newTree;
    let carries = 0;
    while (map.has(cur.deg)) {
        const other = map.get(cur.deg);
        map.delete(cur.deg);
        const minRoot = Math.min(cur.root, other.root);
        const maxRoot = Math.max(cur.root, other.root);
        cur = { deg: cur.deg + 1, root: minRoot, size: cur.size + other.size, childNote: `(${maxRoot})` };
        carries += 1;
    }
    map.set(cur.deg, cur);
    const sorted = Array.from(map.values()).sort((a, b) => b.deg - a.deg);
    return { trees: sorted, carries };
}

export default function DsaBinomialFibonacciHeapVisualizer() {
    const [activeTab, setActiveTab] = useState('binomial'); // 'binomial' | 'fibonacci' | 'race'
    const [copied, setCopied] = useState(false);

    // Tab 1: Binomial Heap
    const [binTrees, setBinTrees] = useState([
        { deg: 2, root: 4, size: 4, childNote: '(8,11,15)' },
        { deg: 0, root: 9, size: 1, childNote: '' },
    ]);
    const [lastCarry, setLastCarry] = useState(0);

    // Tab 2: Fibonacci Heap
    const [fibRoots, setFibRoots] = useState([
        { id: 'f1', val: 7, deg: 1, child: 24, marked: false },
        { id: 'f2', val: 3, deg: 1, child: 18, marked: false },
        { id: 'f3', val: 15, deg: 0, child: null, marked: false },
    ]);
    const [fibNote, setFibNote] = useState('Lazy circular root list ready! MIN crown sits on 3.');

    // Tab 3: Race
    const [raceOp, setRaceOp] = useState('merge');

    const [traceLogs, setTraceLogs] = useState([
        'Advanced Heaps ready! Binomial = Binary Carry; Fibonacci = Lazy O(1) Desk!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const totalNodes = binTrees.reduce((acc, t) => acc + t.size, 0);
    const binBits = [3, 2, 1, 0].map((d) => (binTrees.some((t) => t.deg === d) ? 1 : 0));

    const insertBinomial = (val) => {
        if (totalNodes >= 15) {
            appendTrace('Resetting demo forest (max 15 nodes for clean view).');
            setBinTrees([{ deg: 0, root: val, size: 1, childNote: '' }]);
            setLastCarry(0);
            return;
        }
        const res = mergeBinomialForest(binTrees, { deg: 0, root: val, size: 1, childNote: '' });
        setBinTrees(res.trees);
        setLastCarry(res.carries);
        appendTrace(
            res.carries > 0
                ? `Inserted ${val}: ${res.carries} Carry collision(s)! Snapped same-degree trees together.`
                : `Inserted ${val} as B0 (no collision).`
        );
    };

    const mergeTwoBinomials = () => {
        const extra = { deg: 1, root: 5, size: 2, childNote: '(14)' };
        const res = mergeBinomialForest(binTrees, extra);
        setBinTrees(res.trees);
        setLastCarry(res.carries);
        appendTrace(`Merged B1(5) -> ${res.carries} carry snap(s)!`);
    };

    const fibMinVal = fibRoots.length > 0 ? Math.min(...fibRoots.map((r) => r.val)) : null;

    const fibLazyInsert = () => {
        const nextVal = Math.floor(((fibRoots.length * 7 + 2) % 19) + 1);
        setFibRoots((prev) => [...prev, { id: `f-${Date.now()}`, val: nextVal, deg: 0, child: null, marked: false }]);
        setFibNote(`Lazy Insert ${nextVal} -> O(1)! Dropped onto root list; MIN crown auto-checked.`);
        appendTrace(`Fib Lazy Insert(${nextVal}): O(1) splice into root list!`);
    };

    const fibDecreaseKey = () => {
        const parentIdx = fibRoots.findIndex((r) => r.child !== null);
        if (parentIdx === -1) {
            setFibNote('No child left to snip! Click Extract Min or Reset.');
            return;
        }
        const parent = fibRoots[parentIdx];
        const snippedVal = Math.max(1, parent.val - 2);
        const updated = fibRoots.map((r, idx) =>
            idx === parentIdx ? { ...r, deg: 0, child: null, marked: true } : r
        );
        updated.push({ id: `snip-${Date.now()}`, val: snippedVal, deg: 0, child: null, marked: false });
        setFibRoots(updated);
        setFibNote(`Snipped child -> ${snippedVal} moved to root list! Parent ${parent.val} got Yellow Warning Mark.`);
        appendTrace(`Decrease-Key: Snipped child (${snippedVal}) to root list & marked ${parent.val}!`);
    };

    const fibExtractMin = () => {
        if (fibRoots.length === 0) return;
        const minNode = fibRoots.reduce((best, r) => (r.val < best.val ? r : best), fibRoots[0]);
        const rest = fibRoots.filter((r) => r.id !== minNode.id);
        if (minNode.child !== null) {
            rest.push({ id: `ch-${Date.now()}`, val: minNode.child, deg: 0, child: null, marked: false });
        }
        // Consolidate pairs of deg 0 into deg 1
        const deg0 = rest.filter((r) => r.deg === 0);
        const others = rest.filter((r) => r.deg > 0);
        while (deg0.length >= 2) {
            const a = deg0.shift();
            const b = deg0.shift();
            const sm = a.val <= b.val ? a : b;
            const lg = a.val <= b.val ? b : a;
            others.push({ id: sm.id, val: sm.val, deg: 1, child: lg.val, marked: false });
        }
        const consolidated = [...others, ...deg0];
        setFibRoots(consolidated);
        setFibNote(`Extracted MIN (${minNode.val}) & Consolidated same-degree roots!`);
        appendTrace(`Extract-Min(${minNode.val}): Cleaned desk & consolidated roots.`);
    };

    const codeLines = (() => {
        if (activeTab === 'binomial') {
            return [
                '// Binomial Heap: Add trees like Binary +1',
                'while (hasTreeOfDegree(k)) {',
                '    t = linkSameDegree(t, forest[k]); // Smaller root wins',
                '    k++; // Carry to next bit!',
                '}',
            ];
        }
        if (activeTab === 'fibonacci') {
            return [
                '// Fibonacci Heap: Lazy O(1) Root List',
                'void insert(Node* x) { addToRootList(x); updateMin(x); } // O(1)',
                'void decreaseKey(Node* x, int k) { cut(x); cascadingCut(x->p); }',
                'int extractMin() { popMin(); consolidateDegrees(); }',
            ];
        }
        return [
            `// Operation Race: ${RACE_OPS[raceOp].label}`,
            `// Binary Heap:    ${RACE_OPS[raceOp].bin}`,
            `// Binomial Heap:  ${RACE_OPS[raceOp].binom}`,
            `// Fibonacci Heap: ${RACE_OPS[raceOp].fib}`,
        ];
    })();

    const activeLine = activeTab === 'binomial' ? (lastCarry > 0 ? 3 : 2) : activeTab === 'fibonacci' ? 2 : 4;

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
                        MODULE 11.5
                    </span>
                    {[
                        { id: 'binomial', label: '1. Binomial Trees (Binary Carry!)', icon: <GitFork className="w-3.5 h-3.5" /> },
                        { id: 'fibonacci', label: '2. Fibonacci Heap (Lazy Genius)', icon: <Sparkles className="w-3.5 h-3.5" /> },
                        { id: 'race', label: '3. Binary vs Binomial vs Fib', icon: <Gauge className="w-3.5 h-3.5" /> },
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ binomial_fibonacci_heap.cpp</span>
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
                    {activeTab === 'binomial' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-1.5 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1">
                                    {BIN_CHIPS.map((v) => (
                                        <button
                                            key={v}
                                            type="button"
                                            onClick={() => insertBinomial(v)}
                                            className="px-2 py-1 rounded-lg text-xs font-mono font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            +{v}
                                        </button>
                                    ))}
                                    <button
                                        type="button"
                                        onClick={mergeTwoBinomials}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        Merge B1(5)
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setBinTrees([
                                            { deg: 2, root: 4, size: 4, childNote: '(8,11,15)' },
                                            { deg: 0, root: 9, size: 1, childNote: '' },
                                        ]);
                                        setLastCarry(0);
                                    }}
                                    className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 mb-2.5 text-xs font-mono">
                                <span>n = {totalNodes} → Binary Bits:</span>
                                {['B3', 'B2', 'B1', 'B0'].map((lbl, idx) => (
                                    <span
                                        key={lbl}
                                        className={`px-2 py-0.5 rounded border font-bold ${
                                            binBits[idx]
                                                ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                : 'border-[#E2E8F0] dark:border-[#1E2E33] opacity-45'
                                        }`}
                                    >
                                        {lbl}:{binBits[idx]}
                                    </span>
                                ))}
                            </div>

                            <div className="flex flex-wrap gap-2 mb-2 font-mono text-xs">
                                {binTrees.map((t) => (
                                    <div
                                        key={t.deg}
                                        className="rounded-xl border-2 border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5"
                                    >
                                        <div className="text-[10px] font-bold">
                                            B{t.deg} (2^{t.deg} = {t.size})
                                        </div>
                                        <div className="font-bold text-sm">Root: {t.root}</div>
                                        {t.childNote && <div className="text-[10px] opacity-80">Kids {t.childNote}</div>}
                                    </div>
                                ))}
                            </div>

                            {lastCarry > 0 && (
                                <div className="rounded-lg border border-amber-400 bg-amber-50 text-amber-900 dark:bg-amber-500/15 dark:text-amber-300 p-2 text-xs font-mono font-bold">
                                    ⚡ Collision! {lastCarry} Carry Snap(s) merged equal-degree trees!
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'fibonacci' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-1.5 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    <button
                                        type="button"
                                        onClick={fibLazyInsert}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        + Lazy Insert (O(1))
                                    </button>
                                    <button
                                        type="button"
                                        onClick={fibDecreaseKey}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-50 text-amber-800 border border-amber-200 dark:bg-amber-500/15 dark:text-amber-300"
                                    >
                                        <Scissors className="w-3 h-3" /> Decrease Key (Snip!)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={fibExtractMin}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        Extract Min
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setFibRoots([
                                            { id: 'f1', val: 7, deg: 1, child: 24, marked: false },
                                            { id: 'f2', val: 3, deg: 1, child: 18, marked: false },
                                            { id: 'f3', val: 15, deg: 0, child: null, marked: false },
                                        ]);
                                        setFibNote('Reset circular root list!');
                                    }}
                                    className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <div className="flex flex-wrap gap-2 mb-2.5 font-mono text-xs">
                                {fibRoots.map((r) => (
                                    <div
                                        key={r.id}
                                        className={`rounded-xl border-2 p-2 text-center ${
                                            r.val === fibMinVal
                                                ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B]'
                                        }`}
                                    >
                                        <div className="text-[10px] font-bold">
                                            {r.val === fibMinVal ? '👑 MIN' : `deg ${r.deg}`} {r.marked ? '⚠️' : ''}
                                        </div>
                                        <div className="text-base font-bold">{r.val}</div>
                                        {r.child !== null && <div className="text-[10px] opacity-75">↳ {r.child}</div>}
                                    </div>
                                ))}
                            </div>

                            <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {fibNote}
                            </div>
                        </div>
                    )}

                    {activeTab === 'race' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3 space-y-2.5">
                            <div className="flex flex-wrap gap-1.5 pb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                {Object.entries(RACE_OPS).map(([id, cfg]) => (
                                    <button
                                        key={id}
                                        type="button"
                                        onClick={() => setRaceOp(id)}
                                        className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                                            raceOp === id
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {cfg.label}
                                    </button>
                                ))}
                            </div>

                            <div className="grid grid-cols-3 gap-2 text-xs font-mono text-center">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2.5">
                                    <div className="opacity-70">Binary Heap</div>
                                    <div className="font-bold text-sm mt-1">{RACE_OPS[raceOp].bin}</div>
                                </div>
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2.5">
                                    <div className="opacity-70">Binomial Heap</div>
                                    <div className="font-bold text-sm mt-1">{RACE_OPS[raceOp].binom}</div>
                                </div>
                                <div className="rounded-lg border-2 border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5">
                                    <div>Fibonacci Heap</div>
                                    <div className="font-bold text-sm mt-1">{RACE_OPS[raceOp].fib}</div>
                                </div>
                            </div>

                            <div className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
                                💡 Binary Heap = everyday C++ <code>priority_queue</code> | Binomial = frequent merges | Fibonacci = Dijkstra/Prim theoretical speed boost!
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Structure</th>
                                    <th className="px-3 py-1.5 font-semibold">Key Idea &amp; Complexity</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.heap}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.heap}</td>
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
