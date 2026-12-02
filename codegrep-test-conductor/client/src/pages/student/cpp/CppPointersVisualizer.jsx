import React, { useState } from 'react';
import {
    Copy,
    Check,
    Terminal,
    Navigation,
    ArrowRight,
    ShieldAlert,
    Layers,
    RotateCcw
} from 'lucide-react';

// ─── Synchronized Code per Tab ────────────────────────────────────────────────
const TAB_CODE = {
    1: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    int score = 42;              // House at 0x1004 storing 42',
        '    int* ptr = &score;           // Sticky note storing 0x1004',
        '    *ptr = 99;                   // Follow address -> edit score!',
        '    cout << "score: " << score << " | *ptr: " << *ptr << endl;',
        '    ptr = nullptr;               // Safe empty sticky note (0x0000)',
        '    return 0;',
        '}'
    ],
    2: [
        'int arr[4] = {10, 20, 30, 40};',
        'int* ptr = arr;                  // Points to arr[0] at 0x2000',
        'ptr++;                           // Jumps +4 bytes -> arr[1]',
        'cout << *(ptr + 2) << endl;      // Jumps +8 bytes -> arr[3]',
        '// Equivalent: arr[i] == *(arr + i)'
    ]
};

const REF_ROWS = [
    { op: '&x', name: 'Address-of', desc: 'Returns the RAM house address of variable x (e.g. 0x1004).' },
    { op: 'int* p', name: 'Pointer Decl', desc: 'Creates an 8-byte sticky-note box that stores an int address.' },
    { op: '*p', name: 'Dereference', desc: 'Follows the address inside p to read or edit the target value.' },
    { op: 'nullptr', name: 'Null Pointer', desc: 'Safe empty address (0x0000); check p != nullptr before *p!' },
    { op: 'p + k', name: 'Pointer Math', desc: 'Jumps forward by k × sizeof(*p) bytes (NOT k × 1 byte!).' }
];

const STRIDES = [
    { id: 'int', label: 'int* [4 B]', bytes: 4, typeName: 'int' },
    { id: 'double', label: 'double* [8 B]', bytes: 8, typeName: 'double' },
    { id: 'char', label: 'char* [1 B]', bytes: 1, typeName: 'char' }
];

export default function CppPointersVisualizer() {
    const [activeTab, setActiveTab] = useState(1);

    // ─── Tab 1: Pointers (&, * & nullptr) ─────────────────────────────────────
    const [score, setScore] = useState(42);
    const [isNull, setIsNull] = useState(false);
    const [nullCrash, setNullCrash] = useState(false);
    const [tab1Line, setTab1Line] = useState(6);

    // ─── Tab 2: Pointer Arithmetic ────────────────────────────────────────────
    const [ptrIdx, setPtrIdx] = useState(0);
    const [stride, setStride] = useState(STRIDES[0]);
    const [offsetK, setOffsetK] = useState(2);
    const [tab2Line, setTab2Line] = useState(2);

    // ─── Shared Copy & Log ────────────────────────────────────────────────────
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'Pointers Lab ready: Edit *ptr remotely or step ptr++ to watch byte-stride jumps!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    const arrVals = [10, 20, 30, 40];
    const addrFor = (idx) => `0x${(0x2000 + idx * stride.bytes).toString(16).toUpperCase()}`;

    const displayedLines = TAB_CODE[activeTab];
    const activeLine = activeTab === 1 ? (nullCrash ? 9 : tab1Line) : tab2Line;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(displayedLines.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 4.3
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-slate-200/80 shadow-xs dark:bg-[#0D181B] dark:border-[#1E2E33]">
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(1);
                            setNullCrash(false);
                            pushLog('Switched to 1. Pointers (&, * & nullptr)');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 1
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <Navigation className="w-3.5 h-3.5" />
                        <span>1. Pointers (&amp;, * &amp; nullptr)</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(2);
                            setNullCrash(false);
                            pushLog('Switched to 2. Pointer Arithmetic (ptr + i)');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 2
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <ArrowRight className="w-3.5 h-3.5" />
                        <span>2. Pointer Arithmetic (ptr + i)</span>
                    </button>
                </div>
            </div>

            {/* Two-Column Studio */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* LEFT COLUMN (5 cols): macOS Reference Code Window */}
                <div className="lg:col-span-5 bg-[#0D181B] rounded-2xl border border-[#1E2E33] shadow-lg overflow-hidden flex flex-col">
                    <div className="px-4 py-2.5 bg-[#111E22] border-b border-[#1E2E33] flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1.5 mr-1">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                                <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" />
                            </div>
                            <Terminal className="w-3.5 h-3.5 text-[#2DD4BF]" />
                            <span className="font-mono text-xs font-semibold text-slate-200">
                                &gt;_ pointers_lab.cpp
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-[#2DD4BF]/15 text-[#5EEAD4] border border-[#2DD4BF]/30">
                                C++17
                            </span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#142327] text-slate-200 hover:bg-[#1E2E33] border border-[#263B42]"
                            >
                                {copied ? <Check className="w-3 h-3 text-[#2DD4BF]" /> : <Copy className="w-3 h-3" />}
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    <div className="p-3.5 font-mono text-[11.5px] leading-relaxed overflow-x-auto">
                        {displayedLines.map((line, idx) => {
                            const lineNum = idx + 1;
                            const isActive = activeLine === lineNum;
                            const isErr = activeTab === 1 && nullCrash && lineNum === 9;
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isErr
                                            ? 'bg-rose-500/20 border-l-2 border-rose-400 text-rose-200'
                                            : isActive
                                                ? 'bg-[#2DD4BF]/15 border-l-2 border-[#2DD4BF] text-white'
                                                : 'text-slate-300 border-l-2 border-transparent'
                                    }`}
                                >
                                    <span className="w-6 shrink-0 select-none text-slate-500 text-right mr-3">
                                        {lineNum}
                                    </span>
                                    <span className="whitespace-pre">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="px-4 py-2 bg-[#111E22] border-t border-[#1E2E33] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                        <span className="text-slate-400">
                            Pointer Type: <span className="text-[#2DD4BF] font-semibold">{activeTab === 1 ? 'int*' : `${stride.typeName}*`} (8B)</span>
                        </span>
                        <span className="text-slate-400">
                            Target Size: <span className="text-[#2DD4BF] font-semibold">sizeof({activeTab === 1 ? 'int' : stride.typeName}) = {activeTab === 1 ? 4 : stride.bytes} B</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Lab */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    {activeTab === 1 ? (
                        <>
                            {/* 2-Box RAM Map */}
                            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] font-mono">
                                <div className="w-full sm:w-44 p-3 rounded-xl border-2 border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4] text-center">
                                    <div className="text-[10px] opacity-80">House @ 0x1004</div>
                                    <div className="text-xs font-bold">int score</div>
                                    <div className="text-2xl font-bold mt-1">{score}</div>
                                </div>

                                <div className="flex flex-col items-center text-xs font-bold">
                                    <ArrowRight className={`w-6 h-6 rotate-90 sm:rotate-180 ${isNull ? 'text-rose-500 opacity-30' : 'text-[#047857] dark:text-[#2DD4BF]'}`} />
                                    <span className="text-[10px] text-[#475569] dark:text-[#94A3B8]">
                                        {isNull ? 'NO TARGET' : '*ptr follows'}
                                    </span>
                                </div>

                                <div
                                    className={`w-full sm:w-44 p-3 rounded-xl border-2 text-center ${
                                        isNull
                                            ? 'border-rose-400 bg-[#FFF1F2] text-[#BE123C] dark:bg-rose-400/15 dark:text-rose-300'
                                            : 'border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#111E22]'
                                    }`}
                                >
                                    <div className="text-[10px] opacity-75">Sticky Note @ 0x1008</div>
                                    <div className="text-xs font-bold">int* ptr</div>
                                    <div className="text-lg font-bold mt-1">{isNull ? '0x0000 (nullptr)' : '0x1004'}</div>
                                </div>
                            </div>

                            {/* Playable Actions */}
                            <div className="flex flex-wrap gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsNull(false);
                                        setNullCrash(false);
                                        setScore(99);
                                        setTab1Line(7);
                                        pushLog('*ptr = 99 -> followed 0x1004 and updated score to 99!');
                                    }}
                                    className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    *ptr = 99;
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (isNull) {
                                            setNullCrash(true);
                                            pushLog('CRASH! Dereferencing nullptr (0x0000) causes Segmentation Fault!');
                                            return;
                                        }
                                        setNullCrash(false);
                                        setScore((s) => s + 10);
                                        setTab1Line(7);
                                        pushLog(`*ptr += 10 -> score is now ${score + 10}!`);
                                    }}
                                    className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42]"
                                >
                                    *ptr += 10;
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsNull(true);
                                        setNullCrash(false);
                                        setTab1Line(9);
                                        pushLog('ptr = nullptr -> cleared sticky note to 0x0000.');
                                    }}
                                    className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A] dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30"
                                >
                                    ptr = nullptr;
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setIsNull(true);
                                        setNullCrash(true);
                                        pushLog('SIGSEGV: Tried *ptr when ptr == nullptr! Always check if (ptr != nullptr)!');
                                    }}
                                    className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30"
                                >
                                    Try *ptr when nullptr!
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setScore(42);
                                        setIsNull(false);
                                        setNullCrash(false);
                                        setTab1Line(6);
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs border border-[#CBD5E1] dark:border-[#263B42]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                </button>
                            </div>

                            {nullCrash && (
                                <div className="p-2.5 rounded-xl bg-[#FFF1F2] dark:bg-rose-400/15 border border-[#FECDD3] dark:border-rose-400/30 text-xs text-[#BE123C] dark:text-rose-300 flex items-center gap-2 font-mono">
                                    <ShieldAlert className="w-4 h-4 shrink-0" />
                                    Segmentation Fault! Never dereference *ptr when ptr == nullptr!
                                </div>
                            )}
                        </>
                    ) : (
                        <>
                            {/* Tab 2: Pointer Arithmetic */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold">Type-Stride Selector:</span>
                                <div className="flex gap-1.5">
                                    {STRIDES.map((s) => (
                                        <button
                                            key={s.id}
                                            type="button"
                                            onClick={() => {
                                                setStride(s);
                                                pushLog(`Switched pointer stride to ${s.label} (${s.bytes} byte${s.bytes > 1 ? 's' : ''} per +1).`);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg font-mono text-[11px] font-bold border ${
                                                stride.id === s.id
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {s.label}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            <div className="grid grid-cols-4 gap-2 font-mono">
                                {arrVals.map((val, idx) => {
                                    const isPtr = ptrIdx === idx;
                                    const isTargetK = idx === Math.min(3, ptrIdx + offsetK);
                                    return (
                                        <div
                                            key={idx}
                                            className={`p-2.5 rounded-xl border text-center transition-all ${
                                                isPtr
                                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] ring-2 ring-[#047857]/20 dark:bg-[#2DD4BF]/20 dark:border-[#2DD4BF] dark:text-[#5EEAD4]'
                                                    : isTargetK
                                                        ? 'bg-[#FEF3C7] border-[#B45309] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400 dark:text-amber-300'
                                                        : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            <div className="text-[10px] opacity-75">arr[{idx}]</div>
                                            <div className="text-base font-bold">{val}</div>
                                            <div className="text-[10px]">{addrFor(idx)}</div>
                                            <div className="text-[10px] font-sans font-bold mt-0.5">
                                                {isPtr ? '▲ ptr' : isTargetK ? `*(ptr+${offsetK})` : ''}
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = Math.max(0, ptrIdx - 1);
                                            setPtrIdx(next);
                                            setTab2Line(3);
                                            pushLog(`ptr-- jumped -${stride.bytes}B to ${addrFor(next)} (arr[${next}] = ${arrVals[next]}).`);
                                        }}
                                        disabled={ptrIdx <= 0}
                                        className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] disabled:opacity-40"
                                    >
                                        ptr-- (-{stride.bytes}B)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = Math.min(3, ptrIdx + 1);
                                            setPtrIdx(next);
                                            setTab2Line(3);
                                            pushLog(`ptr++ jumped +${stride.bytes}B to ${addrFor(next)} (arr[${next}] = ${arrVals[next]}).`);
                                        }}
                                        disabled={ptrIdx >= 3}
                                        className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] disabled:opacity-40"
                                    >
                                        ptr++ (+{stride.bytes}B)
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const nextK = (offsetK % 3) + 1;
                                        setOffsetK(nextK);
                                        setTab2Line(4);
                                    }}
                                    className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A] dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30"
                                >
                                    *(ptr + {offsetK}) &rarr; +{offsetK * stride.bytes}B
                                </button>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Compact Quick-Reference Table */}
            <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2.5">
                    <Layers className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        Pointer Operators &amp; Arithmetic Quick-Reference
                    </h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                <th className="py-2 px-3 font-semibold">Syntax</th>
                                <th className="py-2 px-3 font-semibold">Name</th>
                                <th className="py-2 px-3 font-semibold">Plain-English Meaning</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                            {REF_ROWS.map((r) => (
                                <tr key={r.op} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                    <td className="py-1.5 px-3 font-mono font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">{r.op}</td>
                                    <td className="py-1.5 px-3 font-semibold whitespace-nowrap">{r.name}</td>
                                    <td className="py-1.5 px-3 text-[#475569] dark:text-[#94A3B8]">{r.desc}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="rounded-2xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-slate-300 p-4 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1E2E33] pb-1.5 mb-1.5">
                    <span className="font-bold text-[#0F172A] dark:text-[#2DD4BF]">
                        &gt;_ C++ Module 4.3 Address &amp; Dereference Trace
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">Real-Time Output</span>
                </div>
                {logs.map((entry, idx) => (
                    <div key={idx} className={idx === 0 ? 'font-semibold text-[#0F172A] dark:text-white' : 'opacity-75'}>
                        &gt; {entry}
                    </div>
                ))}
            </div>
        </div>
    );
}
