import React, { useState } from 'react';
import {
    Copy,
    Check,
    Terminal,
    LayoutGrid,
    Box,
    ShieldCheck,
    ShieldAlert,
    Layers
} from 'lucide-react';

// ─── Synchronized Code per Tab ────────────────────────────────────────────────
const TAB_CODE = {
    1: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    int scores[5] = {85, 92, 78, 95, 88};',
        '    scores[2] = 99;                      // O(1) instant jump to index 2!',
        '    int n = sizeof(scores) / sizeof(scores[0]); // 20 / 4 = 5 elements',
        '    cout << scores[2] << " (Length: " << n << ")" << endl;',
        '    return 0;',
        '}'
    ],
    2: [
        'int matrix[3][3] = {',
        '    {10, 20, 30},   // Row 0',
        '    {40, 50, 60},   // Row 1',
        '    {70, 80, 90}    // Row 2',
        '};',
        'matrix[1][2] = 99;  // Row 1, Col 2 -> flat index (1*3 + 2) = 5'
    ],
    3: [
        '#include <array>',
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    array<int, 4> nums = {10, 20, 30, 40};',
        '    cout << "Size: " << nums.size() << endl; // Knows its own size!',
        '    nums.at(1) = 25;                         // Safe bounds-checked access',
        '    // nums.at(4) = 100;                     // Throws std::out_of_range!',
        '    return 0;',
        '}'
    ]
};

const REF_ROWS = [
    { kind: '1D C-Array', decl: 'int a[5];', len: 'sizeof(a) / sizeof(a[0])', safety: 'Unsafe (allows a[5])', use: 'Fixed low-level buffers' },
    { kind: '2D Matrix', decl: 'int m[3][3];', len: 'Rows × Cols (3 × 3 = 9)', safety: 'Unsafe (row-major flat)', use: 'Grids, tables, game boards' },
    { kind: 'std::array', decl: 'array<int, 4> a;', len: 'a.size()', safety: '.at(i) throws out_of_range', use: 'Modern safe fixed arrays' }
];

export default function CppArraysVisualizer() {
    const [activeTab, setActiveTab] = useState(1);

    // ─── Tab 1: 1D Array State ────────────────────────────────────────────────
    const [scores, setScores] = useState([85, 92, 78, 95, 88]);
    const [selectedIdx, setSelectedIdx] = useState(2);
    const [oob1D, setOob1D] = useState(false);

    // ─── Tab 2: 2D Matrix State ───────────────────────────────────────────────
    const [matrix] = useState([
        [10, 20, 30],
        [40, 50, 60],
        [70, 80, 90]
    ]);
    const [selCell, setSelCell] = useState({ r: 1, c: 2 });

    // ─── Tab 3: std::array State ──────────────────────────────────────────────
    const [stdArr, setStdArr] = useState([10, 20, 30, 40]);
    const [stdIdx, setStdIdx] = useState(1);
    const [useAtSafe, setUseAtSafe] = useState(true);
    const [stdAlert, setStdAlert] = useState(null);

    // ─── Shared Copy & Log ────────────────────────────────────────────────────
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'Arrays Lab ready: Click any memory box to inspect O(1) address offsets!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    const addrHex = (idx) => `0x${(0x1000 + idx * 4).toString(16).toUpperCase()}`;

    const displayedLines = TAB_CODE[activeTab];
    const activeLine =
        activeTab === 1
            ? oob1D
                ? 6
                : 6
            : activeTab === 2
                ? selCell.r + 2
                : stdAlert === 'caught'
                    ? 9
                    : 8;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(displayedLines.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Single-Row 3-Tab Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 4.1
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-slate-200/80 shadow-xs dark:bg-[#0D181B] dark:border-[#1E2E33]">
                    {[
                        { id: 1, title: '1. 1D Array & Contiguous RAM', Icon: Box },
                        { id: 2, title: '2. 2D Matrix (Row × Col)', Icon: LayoutGrid },
                        { id: 3, title: '3. Modern std::array', Icon: ShieldCheck }
                    ].map((t) => {
                        const active = activeTab === t.id;
                        const IconComp = t.Icon;
                        return (
                            <button
                                key={t.id}
                                type="button"
                                onClick={() => {
                                    setActiveTab(t.id);
                                    setOob1D(false);
                                    setStdAlert(null);
                                    pushLog(`Switched to ${t.title}`);
                                }}
                                className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                                    active
                                        ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                        : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                                }`}
                            >
                                <IconComp className="w-3.5 h-3.5" />
                                <span>{t.title}</span>
                            </button>
                        );
                    })}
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
                                &gt;_ arrays_lab.cpp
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
                            const isDanger = (activeTab === 1 && oob1D && lineNum === 6) || (activeTab === 3 && stdAlert === 'caught' && lineNum === 9);
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isDanger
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
                            Base Address: <span className="text-[#2DD4BF] font-semibold">0x1000</span>
                        </span>
                        <span className="text-slate-400">
                            Element Size: <span className="text-[#2DD4BF] font-semibold">4 bytes (int)</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Lab */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    {/* ═══ TAB 1: 1D ARRAY & CONTIGUOUS RAM ═══ */}
                    {activeTab === 1 && (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold">5-Box Contiguous RAM Strip (Click Any Index!)</span>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setOob1D((v) => !v);
                                        pushLog(!oob1D ? 'OOB TRAP: scores[5] reads 0x1014 (garbage memory past index 4)!' : 'Returned to safe indices 0..4.');
                                    }}
                                    className="px-3 py-1 rounded-lg font-mono text-[11px] font-semibold bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30"
                                >
                                    {oob1D ? 'Hide scores[5]' : 'Test scores[5] (Out-of-Bounds!)'}
                                </button>
                            </div>

                            <div className="grid grid-cols-5 gap-2">
                                {scores.map((val, idx) => {
                                    const active = !oob1D && selectedIdx === idx;
                                    return (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => {
                                                setOob1D(false);
                                                setSelectedIdx(idx);
                                                pushLog(`scores[${idx}] = ${val} @ ${addrHex(idx)} (0x1000 + ${idx}*4)`);
                                            }}
                                            className={`p-2.5 rounded-xl border text-center font-mono transition-all ${
                                                active
                                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] ring-2 ring-[#047857]/15 dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF] dark:text-[#5EEAD4]'
                                                    : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            <div className="text-[10px] opacity-75">[{idx}]</div>
                                            <div className="text-base font-bold my-0.5">{val}</div>
                                            <div className="text-[10px] text-[#0F766E] dark:text-[#2DD4BF]">{addrHex(idx)}</div>
                                        </button>
                                    );
                                })}
                            </div>

                            {oob1D ? (
                                <div className="p-3 rounded-xl bg-[#FFF1F2] dark:bg-rose-400/15 border border-[#FECDD3] dark:border-rose-400/30 text-xs text-[#BE123C] dark:text-rose-300 flex items-center gap-2 font-mono">
                                    <ShieldAlert className="w-4 h-4 shrink-0" />
                                    scores[5] @ 0x1014 = -858993460 (GARBAGE! Raw C++ arrays do NOT check bounds!)
                                </div>
                            ) : (
                                <div className="p-3 rounded-xl bg-[#ECFDF5] dark:bg-[#2DD4BF]/10 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 flex flex-wrap items-center justify-between gap-2 text-xs font-mono">
                                    <span className="text-[#047857] dark:text-[#5EEAD4] font-bold">
                                        Address = 0x1000 + {selectedIdx} × 4 = {addrHex(selectedIdx)}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setScores((prev) => prev.map((v, i) => (i === selectedIdx ? v + 5 : v)));
                                            pushLog(`Updated scores[${selectedIdx}] += 5.`);
                                        }}
                                        className="px-2.5 py-1 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] font-semibold"
                                    >
                                        scores[{selectedIdx}] += 5
                                    </button>
                                </div>
                            )}
                        </>
                    )}

                    {/* ═══ TAB 2: 2D MATRIX (ROW x COL) ═══ */}
                    {activeTab === 2 && (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold">3×3 Matrix Grid &harr; Flat Row-Major RAM</span>
                                <span className="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-bold bg-[#FEF3C7] text-[#B45309] dark:bg-amber-400/15 dark:text-amber-300">
                                    flatIdx = {selCell.r}×3 + {selCell.c} = {selCell.r * 3 + selCell.c}
                                </span>
                            </div>

                            <div className="grid grid-cols-3 gap-2 max-w-xs mx-auto font-mono">
                                {matrix.map((row, r) =>
                                    row.map((val, c) => {
                                        const active = selCell.r === r && selCell.c === c;
                                        return (
                                            <button
                                                key={`${r}-${c}`}
                                                type="button"
                                                onClick={() => {
                                                    setSelCell({ r, c });
                                                    pushLog(`matrix[${r}][${c}] = ${val} -> flat RAM index ${r * 3 + c}`);
                                                }}
                                                className={`p-2.5 rounded-xl border text-center transition-all ${
                                                    active
                                                        ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                        : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                                }`}
                                            >
                                                <div className="text-[10px] opacity-80">[{r}][{c}]</div>
                                                <div className="text-sm font-bold">{val}</div>
                                            </button>
                                        );
                                    })
                                )}
                            </div>

                            {/* Flat Row-Major RAM Strip */}
                            <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] space-y-1.5">
                                <div className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                    Actual 1D RAM Layout (Row 0, then Row 1, then Row 2):
                                </div>
                                <div className="grid grid-cols-9 gap-1 font-mono text-[11px]">
                                    {matrix.flat().map((val, flatIdx) => {
                                        const active = flatIdx === selCell.r * 3 + selCell.c;
                                        return (
                                            <div
                                                key={flatIdx}
                                                className={`py-1.5 rounded border text-center font-bold ${
                                                    active
                                                        ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#2DD4BF]/20 dark:border-[#2DD4BF] dark:text-[#5EEAD4]'
                                                        : 'bg-white dark:bg-[#111E22] border-[#E2E8F0] dark:border-[#1E2E33]'
                                                }`}
                                            >
                                                {val}
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </>
                    )}

                    {/* ═══ TAB 3: MODERN STD::ARRAY ═══ */}
                    {activeTab === 3 && (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold"><code className="font-mono">nums[i]</code> vs. <code className="font-mono">nums.at(i)</code> Safety</span>
                                <div className="flex gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => setUseAtSafe((s) => !s)}
                                        className={`px-3 py-1 rounded-lg font-mono text-[11px] font-semibold border ${
                                            useAtSafe
                                                ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF] dark:text-[#5EEAD4]'
                                                : 'bg-[#FEF3C7] border-[#B45309] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400 dark:text-amber-300'
                                        }`}
                                    >
                                        Mode: {useAtSafe ? '.at(i) Safe' : '[i] Raw'}
                                    </button>
                                </div>
                            </div>

                            <div className="grid grid-cols-5 gap-2 font-mono text-xs">
                                {[0, 1, 2, 3, 4].map((idx) => {
                                    const isOob = idx === 4;
                                    const active = stdIdx === idx;
                                    return (
                                        <button
                                            key={idx}
                                            type="button"
                                            onClick={() => {
                                                setStdIdx(idx);
                                                if (isOob) {
                                                    setStdAlert(useAtSafe ? 'caught' : 'ub');
                                                    pushLog(useAtSafe ? 'nums.at(4) threw std::out_of_range cleanly!' : 'nums[4] accessed out-of-bounds memory (Silent UB)!');
                                                } else {
                                                    setStdAlert(null);
                                                    pushLog(`Accessed index ${idx}: value = ${stdArr[idx]}`);
                                                }
                                            }}
                                            className={`p-2.5 rounded-xl border text-center ${
                                                isOob
                                                    ? 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C] dark:bg-rose-400/15 dark:border-rose-400/30 dark:text-rose-300'
                                                    : active
                                                        ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                        : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            <div className="text-[10px]">{useAtSafe ? `.at(${idx})` : `[${idx}]`}</div>
                                            <div className="font-bold mt-0.5">{isOob ? 'OOB!' : stdArr[idx]}</div>
                                        </button>
                                    );
                                })}
                            </div>

                            <div className="flex flex-wrap gap-2 font-mono text-[11px]">
                                <span className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    .size() = <strong>{stdArr.length}</strong>
                                </span>
                                <span className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    .front() = <strong>{stdArr[0]}</strong>
                                </span>
                                <span className="px-2.5 py-1 rounded-lg bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    .back() = <strong>{stdArr[stdArr.length - 1]}</strong>
                                </span>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setStdArr([7, 7, 7, 7]);
                                        setStdAlert(null);
                                        pushLog('nums.fill(7) -> all 4 elements set to 7!');
                                    }}
                                    className="px-2.5 py-1 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] font-semibold"
                                >
                                    .fill(7)
                                </button>
                            </div>

                            {stdAlert && (
                                <div className="p-2.5 rounded-xl bg-[#FFF1F2] dark:bg-rose-400/15 border border-[#FECDD3] dark:border-rose-400/30 text-xs text-[#BE123C] dark:text-rose-300 font-mono flex items-center gap-2">
                                    <ShieldAlert className="w-4 h-4 shrink-0" />
                                    {stdAlert === 'caught'
                                        ? 'Caught std::out_of_range! .at(4) protected your program from memory corruption.'
                                        : 'Silent Undefined Behavior! nums[4] read past the array without warning.'}
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            {/* Compact Quick-Reference Table */}
            <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2.5">
                    <Layers className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        1D C-Array vs. 2D Matrix vs. std::array Quick-Reference
                    </h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                <th className="py-2 px-3 font-semibold">Type</th>
                                <th className="py-2 px-3 font-semibold">Declaration</th>
                                <th className="py-2 px-3 font-semibold">Length</th>
                                <th className="py-2 px-3 font-semibold">Bounds Safety</th>
                                <th className="py-2 px-3 font-semibold">When to Use</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                            {REF_ROWS.map((r) => (
                                <tr key={r.kind} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                    <td className="py-1.5 px-3 font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">{r.kind}</td>
                                    <td className="py-1.5 px-3 font-mono whitespace-nowrap">{r.decl}</td>
                                    <td className="py-1.5 px-3 font-mono">{r.len}</td>
                                    <td className="py-1.5 px-3">{r.safety}</td>
                                    <td className="py-1.5 px-3 text-[#475569] dark:text-[#94A3B8]">{r.use}</td>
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
                        &gt;_ C++ Module 4.1 Array Index &amp; Memory Trace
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
