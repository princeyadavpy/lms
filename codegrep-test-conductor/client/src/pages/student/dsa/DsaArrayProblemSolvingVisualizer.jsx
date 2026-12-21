import React, { useEffect, useState } from 'react';
import {
    Check,
    Copy,
    Expand,
    Minus,
    Pause,
    Play,
    Plus,
    RotateCcw,
    RotateCw,
    Terminal,
    TrendingUp,
} from 'lucide-react';

const ROTATE_PRESETS = [
    { id: 'r1', label: '[1, 2, 3, 4, 5, 6]', arr: [1, 2, 3, 4, 5, 6] },
    { id: 'r2', label: '[10, 20, 30, 40, 50]', arr: [10, 20, 30, 40, 50] },
];

const KADANE_PRESETS = [
    { id: 'k1', label: '[-2, 1, -3, 4, -1, 2, 1, -5, 4]', arr: [-2, 1, -3, 4, -1, 2, 1, -5, 4] },
    { id: 'k2', label: '[5, -2, 3, 4]', arr: [5, -2, 3, 4] },
    { id: 'k3', label: '[-5, -2, -9]', arr: [-5, -2, -9] },
];

const QUICK_REF_ROWS = [
    { topic: 'Rotation (3-Flip)', detail: 'k %= n; reverse(all) -> reverse(0..k-1) -> reverse(k..n-1) | O(N), O(1)' },
    { topic: "Kadane's Algorithm", detail: 'curr = max(x, curr + x); best = max(best, curr) | O(N), O(1)' },
    { topic: 'Dynamic Array', detail: 'Doubles capacity (2x) when full; amortized O(1) push_back' },
];

function reverseSlice(arr, l, r) {
    const copy = [...arr];
    let left = l;
    let right = r;
    while (left < right) {
        const tmp = copy[left];
        copy[left] = copy[right];
        copy[right] = tmp;
        left += 1;
        right -= 1;
    }
    return copy;
}

function buildKadaneTrace(arr) {
    const steps = [];
    let curr = arr[0];
    let best = arr[0];
    let start = 0;
    let bestStart = 0;
    let bestEnd = 0;
    steps.push({
        idx: 0,
        curr,
        best,
        action: 'start',
        bestStart,
        bestEnd,
        msg: `Start at idx 0 (${arr[0]}): curr=${curr}, best=${best}`,
    });
    for (let i = 1; i < arr.length; i += 1) {
        const x = arr[i];
        const extend = curr + x;
        let action = 'extend';
        if (x > extend) {
            curr = x;
            start = i;
            action = 'reset';
        } else {
            curr = extend;
        }
        if (curr > best) {
            best = curr;
            bestStart = start;
            bestEnd = i;
        }
        steps.push({
            idx: i,
            curr,
            best,
            action,
            bestStart,
            bestEnd,
            msg:
                action === 'reset'
                    ? `idx ${i} (${x}): Dropped negative streak! Fresh start curr=${curr}, best=${best}`
                    : `idx ${i} (${x}): Extended streak curr=${curr}, best=${best}`,
        });
    }
    return steps;
}

export default function DsaArrayProblemSolvingVisualizer() {
    const [activeTab, setActiveTab] = useState('rotate'); // 'rotate' | 'kadane' | 'dynamic'
    const [copied, setCopied] = useState(false);

    // Tab 1: Array Rotation
    const [rotPreset, setRotPreset] = useState(ROTATE_PRESETS[0]);
    const [kRaw, setKRaw] = useState(2);
    const [rotStep, setRotStep] = useState(0); // 0..3
    const [isPlayingRot, setIsPlayingRot] = useState(false);

    // Tab 2: Kadane's
    const [kadPreset, setKadPreset] = useState(KADANE_PRESETS[0]);
    const [kadStep, setKadStep] = useState(0);
    const [isPlayingKad, setIsPlayingKad] = useState(false);

    // Tab 3: Dynamic Array
    const [dynItems, setDynItems] = useState([10, 20]);
    const [dynCap, setDynCap] = useState(2);
    const [justDoubled, setJustDoubled] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Array Patterns ready! Play with 3-Flip Rotation, Kadane’s Streak, and Dynamic Array 2x resize.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const n = rotPreset.arr.length;
    const k = kRaw % n;

    const rotArrays = (() => {
        const s0 = rotPreset.arr;
        const s1 = reverseSlice(s0, 0, n - 1);
        const s2 = k > 0 ? reverseSlice(s1, 0, k - 1) : s1;
        const s3 = k < n ? reverseSlice(s2, k, n - 1) : s2;
        return [s0, s1, s2, s3];
    })();

    const kadTrace = buildKadaneTrace(kadPreset.arr);
    const curKad = kadTrace[Math.min(kadStep, kadTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingRot || activeTab !== 'rotate') return undefined;
        const timer = setTimeout(() => {
            if (rotStep >= 3) {
                setIsPlayingRot(false);
                return;
            }
            const next = rotStep + 1;
            setRotStep(next);
            appendTrace(
                next === 1
                    ? 'Flip 1: Reversed entire array.'
                    : next === 2
                    ? `Flip 2: Reversed first k=${k} elements.`
                    : `Flip 3: Reversed remaining ${n - k} elements. Done!`
            );
        }, 700);
        return () => clearTimeout(timer);
    }, [isPlayingRot, activeTab, rotStep, k, n]);

    useEffect(() => {
        if (!isPlayingKad || activeTab !== 'kadane') return undefined;
        const timer = setTimeout(() => {
            if (kadStep >= kadTrace.length - 1) {
                setIsPlayingKad(false);
                return;
            }
            const next = kadStep + 1;
            setKadStep(next);
            appendTrace(kadTrace[next].msg);
        }, 650);
        return () => clearTimeout(timer);
    }, [isPlayingKad, activeTab, kadStep, kadTrace]);

    const codeLines = (() => {
        if (activeTab === 'rotate') {
            return [
                `k = ${kRaw} % ${n}; // Effective k = ${k}`,
                'reverse(arr.begin(), arr.end());       // Flip 1: All',
                'reverse(arr.begin(), arr.begin() + k); // Flip 2: First k',
                'reverse(arr.begin() + k, arr.end());   // Flip 3: Rest',
            ];
        }
        if (activeTab === 'kadane') {
            return [
                'int curr = arr[0], best = arr[0];',
                'for (int i = 1; i < n; i++) {',
                '    curr = max(arr[i], curr + arr[i]); // Keep or reset',
                '    best = max(best, curr);',
                '}',
            ];
        }
        return [
            `// size=${dynItems.length}, capacity=${dynCap}`,
            'if (size == capacity) {',
            '    capacity *= 2; // Allocate 2x & copy old items!',
            '}',
            'data[size++] = newVal; // Amortized O(1)',
        ];
    })();

    const activeLine = (() => {
        if (activeTab === 'rotate') return rotStep === 0 ? 1 : rotStep + 1;
        if (activeTab === 'kadane') return kadStep === 0 ? 1 : 3;
        return justDoubled ? 3 : 5;
    })();

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const pushDyn = () => {
        const nextVal = (dynItems.length + 1) * 10;
        if (dynItems.length === dynCap) {
            const nextCap = dynCap * 2;
            setDynCap(nextCap);
            setDynItems((d) => [...d, nextVal]);
            setJustDoubled(true);
            appendTrace(`Full (${dynItems.length}==${dynCap})! Doubled capacity -> ${nextCap}, copied items & pushed ${nextVal}.`);
        } else {
            setDynItems((d) => [...d, nextVal]);
            setJustDoubled(false);
            appendTrace(`Fast O(1) push_back(${nextVal}) into spare slot!`);
        }
    };

    const popDyn = () => {
        if (dynItems.length === 0) return;
        const removed = dynItems[dynItems.length - 1];
        setDynItems((d) => d.slice(0, -1));
        setJustDoubled(false);
        appendTrace(`Popped ${removed} (size=${dynItems.length - 1}, capacity=${dynCap}).`);
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 3.12
                    </span>
                    {[
                        { id: 'rotate', label: '1. Array Rotation (3-Flip Magic)', icon: <RotateCw className="w-3.5 h-3.5" /> },
                        { id: 'kadane', label: "2. Kadane's (Keep or Reset?)", icon: <TrendingUp className="w-3.5 h-3.5" /> },
                        { id: 'dynamic', label: '3. Dynamic Array (Auto-Double!)', icon: <Expand className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingRot(false);
                                setIsPlayingKad(false);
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ array_patterns.cpp</span>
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
                    {activeTab === 'rotate' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {ROTATE_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setRotPreset(p);
                                                setRotStep(0);
                                                setIsPlayingRot(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-xs font-mono font-semibold border ${
                                                rotPreset.id === p.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                    <label className="text-xs font-mono flex items-center gap-1 ml-1">
                                        k={kRaw} (k%n={k})
                                        <input
                                            type="range"
                                            min="1"
                                            max={n}
                                            value={kRaw}
                                            onChange={(e) => {
                                                setKRaw(Number(e.target.value));
                                                setRotStep(0);
                                                setIsPlayingRot(false);
                                            }}
                                            className="w-16"
                                        />
                                    </label>
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = rotStep >= 3 ? 0 : rotStep + 1;
                                            setRotStep(next);
                                            appendTrace(`Rotation Step ${next}/3`);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({rotStep}/3)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingRot((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingRot ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingRot(false);
                                            setRotStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-1.5 mb-2.5 font-mono text-xs">
                                {rotArrays[rotStep].map((val, idx) => {
                                    const inFlipRange =
                                        rotStep === 1 ||
                                        (rotStep === 2 && idx < k) ||
                                        (rotStep === 3 && idx >= k);
                                    return (
                                        <div
                                            key={idx}
                                            className={`w-12 rounded-xl border-2 p-2 text-center font-bold ${
                                                inFlipRange
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            <div className="text-[10px] opacity-70">{idx}</div>
                                            <div className="text-base">{val}</div>
                                        </div>
                                    );
                                })}
                            </div>
                            <div className="text-xs font-mono text-[#475569] dark:text-[#94A3B8]">
                                {rotStep === 0 && 'Step 0: Original array. Click Step ▶ to do the 3-Flip Pancake Trick!'}
                                {rotStep === 1 && 'Flip 1: Reversed entire array [0..n-1].'}
                                {rotStep === 2 && `Flip 2: Reversed first k=${k} boxes [0..${k - 1}].`}
                                {rotStep === 3 && `Flip 3: Reversed remaining boxes [${k}..${n - 1}]. Rotated cleanly!`}
                            </div>
                        </div>
                    )}

                    {activeTab === 'kadane' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {KADANE_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setKadPreset(p);
                                                setKadStep(0);
                                                setIsPlayingKad(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                kadPreset.id === p.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = kadStep >= kadTrace.length - 1 ? 0 : kadStep + 1;
                                            setKadStep(next);
                                            appendTrace(kadTrace[next].msg);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> Step ({kadStep + 1}/{kadTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingKad((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingKad ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingKad(false);
                                            setKadStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-1.5 mb-2.5 font-mono text-xs">
                                {kadPreset.arr.map((val, idx) => {
                                    const isCur = idx === curKad.idx;
                                    const isBestWin =
                                        kadStep === kadTrace.length - 1 &&
                                        idx >= curKad.bestStart &&
                                        idx <= curKad.bestEnd;
                                    return (
                                        <div
                                            key={idx}
                                            className={`w-10 rounded-lg border-2 p-1.5 text-center font-bold ${
                                                isCur && curKad.action === 'reset'
                                                    ? 'border-rose-400 bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300'
                                                    : isCur || isBestWin
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            {val}
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2">
                                    🎒 Current Bag (currSum): <strong>{curKad.curr}</strong>
                                </div>
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2">
                                    🏆 Best Trophy (maxSum): <strong>{curKad.best}</strong>
                                </div>
                            </div>
                        </div>
                    )}

                    {activeTab === 'dynamic' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    <button
                                        type="button"
                                        onClick={pushDyn}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Plus className="w-3.5 h-3.5" /> Push Element
                                    </button>
                                    <button
                                        type="button"
                                        onClick={popDyn}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <Minus className="w-3.5 h-3.5" /> Pop Element
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setDynItems([10, 20]);
                                        setDynCap(2);
                                        setJustDoubled(false);
                                        appendTrace('Reset dynamic array to size=2, capacity=2.');
                                    }}
                                    className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            <div className="flex flex-wrap gap-1.5 mb-2.5 font-mono text-xs">
                                {Array.from({ length: dynCap }).map((_, idx) => {
                                    const filled = idx < dynItems.length;
                                    return (
                                        <div
                                            key={idx}
                                            className={`w-12 rounded-lg border-2 p-2 text-center font-bold ${
                                                filled
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-dashed border-[#E2E8F0] dark:border-[#1E2E33] opacity-55'
                                            }`}
                                        >
                                            {filled ? dynItems[idx] : '—'}
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] p-2 text-xs font-mono">
                                Size: <strong>{dynItems.length}</strong> / Capacity: <strong>{dynCap}</strong>{' '}
                                {justDoubled
                                    ? '— ⚡ Doubled 2x & copied! Rare O(N) resize makes average push O(1) amortized.'
                                    : '— Most pushes land in O(1) spare slots!'}
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Pattern</th>
                                    <th className="px-3 py-1.5 font-semibold">Core Idea &amp; Complexity</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.topic}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.topic}</td>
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
