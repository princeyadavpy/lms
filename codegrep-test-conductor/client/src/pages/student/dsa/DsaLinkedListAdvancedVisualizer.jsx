import React, { useEffect, useMemo, useState } from 'react';
import {
    Check,
    Copy,
    FlipHorizontal,
    GitMerge,
    Pause,
    Play,
    Plus,
    RefreshCw,
    RotateCcw,
    Terminal,
    Trash2,
} from 'lucide-react';

const INTERSECT_PRESETS = [
    {
        id: 'y8',
        label: 'Y-Merge at 8',
        nodes: [
            { id: 'A0', val: 4, x: 52, y: 36, next: 'A1' },
            { id: 'A1', val: 1, x: 112, y: 36, next: 'C0' },
            { id: 'B0', val: 5, x: 32, y: 114, next: 'B1' },
            { id: 'B1', val: 6, x: 82, y: 114, next: 'B2' },
            { id: 'B2', val: 1, x: 132, y: 114, next: 'C0' },
            { id: 'C0', val: 8, x: 190, y: 75, next: 'C1', shared: true },
            { id: 'C1', val: 4, x: 252, y: 75, next: 'C2', shared: true },
            { id: 'C2', val: 5, x: 314, y: 75, next: null, shared: true },
        ],
        headA: 'A0',
        headB: 'B0',
    },
    {
        id: 'none',
        label: 'No Intersection (Parallel)',
        nodes: [
            { id: 'A0', val: 2, x: 75, y: 42, next: 'A1' },
            { id: 'A1', val: 6, x: 155, y: 42, next: 'A2' },
            { id: 'A2', val: 4, x: 235, y: 42, next: null },
            { id: 'B0', val: 1, x: 95, y: 112, next: 'B1' },
            { id: 'B1', val: 5, x: 185, y: 112, next: null },
        ],
        headA: 'A0',
        headB: 'B0',
    },
];

const PAL_PRESETS = [
    { id: 'pal', label: 'Palindrome [1,2,3,2,1]', arr: [1, 2, 3, 2, 1] },
    { id: 'notpal', label: 'Not Palindrome [1,2,3,4]', arr: [1, 2, 3, 4] },
];

const QUICK_REF_ROWS = [
    { topic: 'Intersection', rule: 'pA switches to headB, pB switches to headA → O(n+m) Time, O(1) Space' },
    { topic: 'Palindrome', rule: 'Find middle (slow/fast) → Reverse 2nd half → Compare → O(n) Time, O(1) Space' },
    { topic: 'Circular Doubly', rule: 'tail.next = head & head.prev = tail → Infinite forward/backward loop!' },
];

function buildIntersectTrace(preset) {
    const byId = {};
    preset.nodes.forEach((n) => {
        byId[n.id] = n;
    });
    let pA = preset.headA;
    let pB = preset.headB;
    const steps = [
        {
            pA,
            pB,
            met: false,
            line: 1,
            msg: `Start pA at headA (${byId[pA].val}), pB at headB (${byId[pB].val}).`,
        },
    ];

    let guard = 0;
    while (pA !== pB && guard < 18) {
        guard += 1;
        const nextA = pA ? byId[pA].next : preset.headB;
        const nextB = pB ? byId[pB].next : preset.headA;
        const switchedA = pA === null;
        const switchedB = pB === null;
        pA = nextA;
        pB = nextB;
        const met = pA === pB;
        steps.push({
            pA,
            pB,
            met,
            line: met ? 5 : switchedA || switchedB ? 3 : 2,
            msg: met
                ? pA
                    ? `MET AT NODE ${byId[pA].val}! Both traveled the exact same distance!`
                    : 'Both hit NULL together -> NO intersection!'
                : switchedA
                ? `pA hit NULL -> switched to headB! pB at ${pB ? byId[pB].val : 'NULL'}.`
                : switchedB
                ? `pB hit NULL -> switched to headA! pA at ${pA ? byId[pA].val : 'NULL'}.`
                : `Step: pA -> ${pA ? byId[pA].val : 'NULL'}, pB -> ${pB ? byId[pB].val : 'NULL'}.`,
        });
    }
    return steps;
}

function buildPalTrace(arr) {
    const n = arr.length;
    const mid = Math.floor(n / 2);
    const steps = [
        {
            phase: 'mid',
            reversed: false,
            l: 0,
            r: n - 1,
            status: 'info',
            line: 1,
            msg: `Phase 1 (Slow/Fast): Found middle at index ${mid} (${arr[mid]}).`,
        },
        {
            phase: 'rev',
            reversed: true,
            l: 0,
            r: n - 1,
            status: 'info',
            line: 3,
            msg: `Phase 2: Reversed 2nd half arrows backwards in O(1) space!`,
        },
    ];

    let l = 0;
    let r = n - 1;
    while (l < r) {
        const match = arr[l] === arr[r];
        steps.push({
            phase: 'cmp',
            reversed: true,
            l,
            r,
            status: match ? 'ok' : 'err',
            line: 5,
            msg: match
                ? `MATCH! left[${l}] (${arr[l]}) == right[${r}] (${arr[r]}).`
                : `MISMATCH! left[${l}] (${arr[l]}) != right[${r}] (${arr[r]}) -> FALSE!`,
        });
        if (!match) return steps;
        l += 1;
        r -= 1;
    }

    steps.push({
        phase: 'done',
        reversed: true,
        l,
        r,
        status: 'ok',
        line: 6,
        msg: `PALINDROME = TRUE! Every pair matched nose-to-nose!`,
    });
    return steps;
}

export default function DsaLinkedListAdvancedVisualizer() {
    const [activeTab, setActiveTab] = useState('intersect');
    const [copied, setCopied] = useState(false);
    const [traceLogs, setTraceLogs] = useState([
        'MODULE 4.11 ready: Swap tracks at Y-junctions, fold palindromes, and loop circular doubly lists!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-3), msg]);
    };

    // Tab 1: Y-Intersection
    const [intPreset, setIntPreset] = useState(INTERSECT_PRESETS[0]);
    const [intStep, setIntStep] = useState(0);
    const [isPlayingInt, setIsPlayingInt] = useState(false);

    const intTrace = useMemo(() => buildIntersectTrace(intPreset), [intPreset]);
    const curInt = intTrace[Math.min(intStep, intTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingInt) return undefined;
        const t = setTimeout(() => {
            if (intStep < intTrace.length - 1) {
                const next = intStep + 1;
                setIntStep(next);
                appendTrace(intTrace[next].msg);
            } else {
                setIsPlayingInt(false);
            }
        }, 850);
        return () => clearTimeout(t);
    }, [isPlayingInt, intStep, intTrace]);

    // Tab 2: Palindrome
    const [palPreset, setPalPreset] = useState(PAL_PRESETS[0]);
    const [palStep, setPalStep] = useState(0);
    const [isPlayingPal, setIsPlayingPal] = useState(false);

    const palTrace = useMemo(() => buildPalTrace(palPreset.arr), [palPreset]);
    const curPal = palTrace[Math.min(palStep, palTrace.length - 1)];

    useEffect(() => {
        if (!isPlayingPal) return undefined;
        const t = setTimeout(() => {
            if (palStep < palTrace.length - 1) {
                const next = palStep + 1;
                setPalStep(next);
                appendTrace(palTrace[next].msg);
            } else {
                setIsPlayingPal(false);
            }
        }, 900);
        return () => clearTimeout(t);
    }, [isPlayingPal, palStep, palTrace]);

    // Tab 3: Circular Doubly Linked List
    const [cdll, setCdll] = useState([10, 20, 30, 40]);
    const [currIdx, setCurrIdx] = useState(0);

    const moveNext = () => {
        const next = (currIdx + 1) % cdll.length;
        setCurrIdx(next);
        appendTrace(`Move Next → curr = ${cdll[next]} (wrapped around seamlessly!).`);
    };

    const movePrev = () => {
        const prev = (currIdx - 1 + cdll.length) % cdll.length;
        setCurrIdx(prev);
        appendTrace(`← Move Prev: curr = ${cdll[prev]} (walked backwards seamlessly!).`);
    };

    const insertTail = () => {
        if (cdll.length >= 6) {
            appendTrace('Max 6 nodes in Circular Ring demo!');
            return;
        }
        const nextVal = (cdll[cdll.length - 1] || 0) + 10;
        setCdll((prev) => [...prev, nextVal]);
        appendTrace(`Inserted ${nextVal} at tail -> tail.next = head (${cdll[0]}), head.prev = ${nextVal}!`);
    };

    const deleteCurrent = () => {
        if (cdll.length <= 2) {
            appendTrace('Keep at least 2 nodes to show circular links!');
            return;
        }
        const removed = cdll[currIdx];
        const nextList = cdll.filter((_, i) => i !== currIdx);
        setCdll(nextList);
        setCurrIdx(currIdx % nextList.length);
        appendTrace(`Deleted ${removed} -> stitched prev.next = next & next.prev = prev!`);
    };

    // C++17 Reference Code Window
    const codeLines = (() => {
        if (activeTab === 'intersect') {
            return [
                'ListNode *pA = headA, *pB = headB;',
                'while (pA != pB) {',
                '    pA = pA ? pA->next : headB; // Swap tracks at NULL!',
                '    pB = pB ? pB->next : headA;',
                '}',
                'return pA; // Intersection node or NULL!',
            ];
        }
        if (activeTab === 'pal') {
            return [
                '// 1. Find middle with slow / fast pointers',
                'while (fast && fast->next) { slow = slow->next; fast = fast->next->next; }',
                '// 2. Reverse 2nd half in-place',
                'ListNode* rev = reverseList(slow);',
                '// 3. Compare left & right halves:',
                'while (rev) { if (head->val != rev->val) return false; ... } return true;',
            ];
        }
        return [
            '// Circular Doubly Linked List:',
            'tail->next = head; head->prev = tail;',
            'curr = curr->next; // Infinite forward loop!',
            'curr = curr->prev; // Infinite backward loop!',
        ];
    })();

    const activeLine =
        activeTab === 'intersect' ? curInt.line : activeTab === 'pal' ? curPal.line : 2;
    const isErrorLine = activeTab === 'pal' && curPal.status === 'err';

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
                        MODULE 4.11
                    </span>
                    {[
                        { id: 'intersect', label: '1. Y-Intersection (Switch Tracks)', icon: <GitMerge className="w-3.5 h-3.5" /> },
                        { id: 'pal', label: '2. Palindrome (Fold & Match)', icon: <FlipHorizontal className="w-3.5 h-3.5" /> },
                        { id: 'cdll', label: '3. Circular Doubly (Loop & Back)', icon: <RefreshCw className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setIsPlayingInt(false);
                                setIsPlayingPal(false);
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
                {/* Left Panel: macOS Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ linked_list_advanced.cpp</span>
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
                            const isErr = isErrorLine && lineNum === activeLine;
                            const isAct = !isErr && lineNum === activeLine;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isErr
                                            ? { backgroundColor: 'rgba(244, 63, 94, 0.18)', borderLeft: '3px solid #F43F5E' }
                                            : isAct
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

                {/* Right Panel: Play & Learn Stage */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'intersect' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {INTERSECT_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setIntPreset(p);
                                                setIntStep(0);
                                                setIsPlayingInt(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                                intPreset.id === p.id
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
                                        onClick={() => setIntStep((s) => (s >= intTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({intStep + 1}/{intTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingInt((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingInt ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingInt(false);
                                            setIntStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <svg viewBox="0 0 350 148" className="w-full max-w-[350px] mx-auto select-none">
                                {intPreset.nodes.map((nd) => {
                                    if (!nd.next) return null;
                                    const nxt = intPreset.nodes.find((x) => x.id === nd.next);
                                    if (!nxt) return null;
                                    return <line key={`e-${nd.id}`} x1={nd.x} y1={nd.y} x2={nxt.x} y2={nxt.y} stroke="#94A3B8" strokeWidth="2" />;
                                })}
                                {intPreset.nodes.map((nd) => {
                                    const hasA = curInt.pA === nd.id;
                                    const hasB = curInt.pB === nd.id;
                                    return (
                                        <g key={nd.id}>
                                            <circle
                                                cx={nd.x}
                                                cy={nd.y}
                                                r="14"
                                                fill={hasA && hasB ? '#047857' : nd.shared ? '#134E4A' : '#0D181B'}
                                                stroke={hasA ? '#10B981' : hasB ? '#F59E0B' : '#94A3B8'}
                                                strokeWidth={hasA || hasB ? '3' : '2'}
                                            />
                                            <text x={nd.x} y={nd.y + 4} textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontFamily="monospace" fontWeight="bold">
                                                {nd.val}
                                            </text>
                                            {hasA && (
                                                <text x={nd.x} y={nd.y - 17} textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="bold" fill="#10B981">
                                                    pA
                                                </text>
                                            )}
                                            {hasB && (
                                                <text x={nd.x} y={nd.y + 24} textAnchor="middle" fontSize="8.5" fontFamily="monospace" fontWeight="bold" fill="#F59E0B">
                                                    pB
                                                </text>
                                            )}
                                        </g>
                                    );
                                })}
                            </svg>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                {curInt.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'pal' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {PAL_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setPalPreset(p);
                                                setPalStep(0);
                                                setIsPlayingPal(false);
                                            }}
                                            className={`px-2 py-1 rounded-lg text-[11px] font-mono font-semibold border ${
                                                palPreset.id === p.id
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
                                        onClick={() => setPalStep((s) => (s >= palTrace.length - 1 ? 0 : s + 1))}
                                        className="px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Step ({palStep + 1}/{palTrace.length})
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setIsPlayingPal((p) => !p)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {isPlayingPal ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlayingPal(false);
                                            setPalStep(0);
                                        }}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            <div className="flex flex-wrap items-center justify-center gap-1.5 my-4 font-mono">
                                {palPreset.arr.map((val, idx) => {
                                    const mid = Math.floor(palPreset.arr.length / 2);
                                    const isCmp = curPal.phase === 'cmp' && (idx === curPal.l || idx === curPal.r);
                                    const arrow =
                                        idx === palPreset.arr.length - 1
                                            ? ''
                                            : curPal.reversed && idx >= mid
                                            ? '←'
                                            : '→';
                                    return (
                                        <div key={idx} className="flex items-center gap-1.5">
                                            <div
                                                className={`w-11 h-11 rounded-xl border-2 flex flex-col items-center justify-center font-bold ${
                                                    isCmp && curPal.status === 'err'
                                                        ? 'border-rose-500 bg-rose-50 text-rose-800 dark:bg-rose-500/20 dark:text-rose-200'
                                                        : isCmp
                                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                        : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]'
                                                }`}
                                            >
                                                <span className="text-sm">{val}</span>
                                                <span className="text-[8.5px] opacity-70">
                                                    {idx === curPal.l ? 'L' : idx === curPal.r ? 'R' : idx}
                                                </span>
                                            </div>
                                            {arrow && (
                                                <span className={`font-bold ${curPal.reversed && idx >= mid ? 'text-amber-500' : 'text-slate-400'}`}>
                                                    {arrow}
                                                </span>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            <div
                                className={`rounded-lg border p-2 text-xs font-mono font-bold ${
                                    curPal.status === 'err'
                                        ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                        : 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                }`}
                            >
                                {curPal.msg}
                            </div>
                        </div>
                    )}

                    {activeTab === 'cdll' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 mb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    <button
                                        type="button"
                                        onClick={movePrev}
                                        className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-amber-50 text-amber-800 border border-amber-300 dark:bg-amber-500/20 dark:text-amber-300"
                                    >
                                        ← Move Prev
                                    </button>
                                    <button
                                        type="button"
                                        onClick={moveNext}
                                        className="px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        Move Next →
                                    </button>
                                    <button
                                        type="button"
                                        onClick={insertTail}
                                        className="inline-flex items-center gap-0.5 px-2 py-1 rounded-lg text-[11px] font-semibold border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-100 dark:bg-[#0D181B]"
                                    >
                                        <Plus className="w-3 h-3" /> Tail
                                    </button>
                                    <button
                                        type="button"
                                        onClick={deleteCurrent}
                                        className="inline-flex items-center gap-0.5 px-2 py-1 rounded-lg text-[11px] font-semibold border border-rose-300 text-rose-700 bg-rose-50 dark:bg-rose-500/15 dark:text-rose-300"
                                    >
                                        <Trash2 className="w-3 h-3" /> Del
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setCdll([10, 20, 30, 40]);
                                        setCurrIdx(0);
                                    }}
                                    className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            {/* Circular Ring SVG */}
                            <svg viewBox="0 0 320 154" className="w-full max-w-[320px] mx-auto select-none">
                                <circle cx="160" cy="77" r="54" fill="none" stroke="#2DD4BF" strokeOpacity="0.45" strokeWidth="2.5" />
                                <circle cx="160" cy="77" r="44" fill="none" stroke="#F59E0B" strokeOpacity="0.45" strokeWidth="1.5" strokeDasharray="4 3" />
                                {cdll.map((val, i) => {
                                    const angle = (i / cdll.length) * Math.PI * 2 - Math.PI / 2;
                                    const x = 160 + Math.cos(angle) * 49;
                                    const y = 77 + Math.sin(angle) * 49;
                                    const isCur = i === currIdx;
                                    return (
                                        <g key={`${val}-${i}`} onClick={() => setCurrIdx(i)} className="cursor-pointer">
                                            <circle cx={x} cy={y} r="14" fill={isCur ? '#047857' : '#0D181B'} stroke={isCur ? '#2DD4BF' : '#94A3B8'} strokeWidth="2.5" />
                                            <text x={x} y={y + 4} textAnchor="middle" fill="#FFFFFF" fontSize="10" fontFamily="monospace" fontWeight="bold">
                                                {val}
                                            </text>
                                        </g>
                                    );
                                })}
                                <text x="160" y="75" textAnchor="middle" fontSize="9.5" fontFamily="monospace" fontWeight="bold" fill="currentColor">
                                    curr: {cdll[currIdx]}
                                </text>
                                <text x="160" y="88" textAnchor="middle" fontSize="8" fontFamily="monospace" fill="currentColor" opacity="0.7">
                                    H:{cdll[0]} T:{cdll[cdll.length - 1]}
                                </text>
                            </svg>

                            <div className="mt-2 rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2 text-xs font-mono font-bold">
                                prev ({cdll[(currIdx - 1 + cdll.length) % cdll.length]}) ← curr ({cdll[currIdx]}) → next ({cdll[(currIdx + 1) % cdll.length]})
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Cheat Sheet */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Problem</th>
                                    <th className="px-3 py-1.5 font-semibold">Trick &amp; Complexity</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.topic}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.topic}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.rule}</td>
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
