import React, { useEffect, useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    HardDrive,
    Layers,
    Pause,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    locker: [
        'struct Student { int id; char name[12]; int marks; }; // 20 bytes',
        '',
        'fstream f("students.dat", ios::in | ios::out | ios::binary);',
        'int idx = 1; // Record 1 (Bytes 20..39)',
        'Student temp;',
        'f.seekg(idx * sizeof(Student), ios::beg);        // 1. Jump get -> 20',
        'f.read((char*)&temp, sizeof(Student));          // 2. Read (ptr -> 40!)',
        'temp.marks = 95;',
        'f.seekp(idx * sizeof(Student), ios::beg);        // 3. Rewind put -> 20',
        'f.write((char*)&temp, sizeof(Student));         // 4. Overwrite in-place!',
        'f.close();',
    ],
    compare: [
        '// Variable-length text (.txt) vs Fixed-size binary (.dat):',
        '// TEXT:   "101 Anshul 82\\n102 Riya 76\\n103 Kabir 89\\n"',
        '//         Editing "Riya" -> "RiyaSharma" shifts & SMASHES "Kabir"!',
        '',
        '// BINARY: Every Student struct is ALWAYS sizeof(Student) = 20 bytes:',
        '//         Record 0 -> Byte 0, Record 1 -> Byte 20, Record 2 -> Byte 40',
        '//         Direct O(1) jump: byteOffset = index * sizeof(Student);',
    ],
};

const INITIAL_RECORDS = [
    { idx: 0, id: 101, name: 'Anshul', marks: 82, range: 'Bytes 0..19' },
    { idx: 1, id: 102, name: 'Riya', marks: 76, range: 'Bytes 20..39' },
    { idx: 2, id: 103, name: 'Kabir', marks: 89, range: 'Bytes 40..59' },
];

const QUICK_REF_ROWS = [
    { item: 'fstream Flags', detail: 'ios::in | ios::out | ios::binary (keeps old records intact!)' },
    { item: 'sizeof(Record)', detail: 'Fixed byte width (20B) -> Record k starts at k * 20' },
    { item: 'seekg(k * 20) + read()', detail: 'Jumps to Locker k and loads bytes into RAM; advances pointer to (k+1)*20' },
    { item: 'seekp(k * 20) + write()', detail: 'Rewinds put pointer back to k * 20 and overwrites Locker k in-place' },
];

export default function CppRandomAccessUpdateVisualizer() {
    const [activeTab, setActiveTab] = useState('locker'); // 'locker' | 'compare'
    const [copied, setCopied] = useState(false);

    // Tab 1 state
    const [records, setRecords] = useState(INITIAL_RECORDS);
    const [selectedIdx, setSelectedIdx] = useState(1);
    const [newMarks, setNewMarks] = useState('95');
    const [step, setStep] = useState(0); // 0..4
    const [autoPlay, setAutoPlay] = useState(false);
    const [ramTemp, setRamTemp] = useState(null);
    const [ptrByte, setPtrByte] = useState(0);
    const [trapMode, setTrapMode] = useState(null); // null | 'forgotSeekp' | 'ofstreamWipe'

    // Tab 2 state
    const [textSmash, setTextSmash] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'students.dat (3 fixed 20-byte lockers = 60 bytes) loaded. Click "Step Update ▶"!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const codeLines = TAB_CODES[activeTab];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const advanceStep = () => {
        setTrapMode(null);
        const parsedMarks = parseInt(newMarks, 10);
        const targetMarks = Number.isNaN(parsedMarks) ? 95 : parsedMarks;
        const targetOffset = selectedIdx * 20;

        if (step >= 4) {
            setStep(0);
            setRamTemp(null);
            setPtrByte(0);
            appendTrace('Reset update cycle.');
            return;
        }
        const next = step + 1;
        setStep(next);

        if (next === 1) {
            setPtrByte(targetOffset);
            appendTrace(
                `Step 1: seekg(${selectedIdx} * 20 = Byte ${targetOffset}) -> get pointer snapped to Locker ${selectedIdx}!`
            );
        } else if (next === 2) {
            const rec = records[selectedIdx];
            setRamTemp({ ...rec });
            setPtrByte(targetOffset + 20);
            appendTrace(
                `Step 2: read() copied {${rec.id}, "${rec.name}", ${rec.marks}} into RAM; ptr auto-advanced to Byte ${
                    targetOffset + 20
                }!`
            );
        } else if (next === 3) {
            setRamTemp((prev) => (prev ? { ...prev, marks: targetMarks } : null));
            setPtrByte(targetOffset);
            appendTrace(
                `Step 3: Modified RAM temp.marks = ${targetMarks} & seekp(Byte ${targetOffset}) rewound put pointer back!`
            );
        } else if (next === 4) {
            setRecords((prev) =>
                prev.map((r) => (r.idx === selectedIdx ? { ...r, marks: targetMarks } : r))
            );
            setPtrByte(targetOffset + 20);
            appendTrace(
                `Step 4: write() updated Locker ${selectedIdx} in-place to marks=${targetMarks}! Other lockers untouched.`
            );
        }
    };

    useEffect(() => {
        if (!autoPlay) return undefined;
        const timer = setInterval(() => {
            setStep((prev) => {
                if (prev >= 4) {
                    setAutoPlay(false);
                    return 4;
                }
                return prev + 1;
            });
        }, 900);
        return () => clearInterval(timer);
    }, [autoPlay]);

    const activeLine =
        trapMode === 'forgotSeekp'
            ? 10
            : trapMode === 'ofstreamWipe'
            ? 3
            : activeTab === 'locker'
            ? [null, 6, 7, 9, 10][step]
            : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Pill Bar (2 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 10.3
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('locker');
                            setTrapMode(null);
                            appendTrace('Switched to Fixed-Size Record Locker (seekg -> read -> seekp -> write).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                            activeTab === 'locker'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <HardDrive className="w-3.5 h-3.5" />
                        1. Fixed-Size Record Locker (seekg → read → seekp → write)
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab('compare');
                            setTrapMode(null);
                            appendTrace('Switched to Fixed-Size Binary vs. Variable Text comparison.');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                            activeTab === 'compare'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Layers className="w-3.5 h-3.5" />
                        2. Why Fixed-Size Binary Beats Variable Text
                    </button>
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
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ random_access_update.cpp</span>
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
                            const isError = trapMode && lineNum === activeLine;
                            const isActive = !trapMode && lineNum === activeLine;
                            return (
                                <div
                                    key={lineNum}
                                    style={
                                        isError
                                            ? { backgroundColor: 'rgba(244, 63, 94, 0.18)', borderLeft: '3px solid #F43F5E' }
                                            : isActive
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
                    {activeTab === 'locker' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            {/* Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
                                    <select
                                        value={selectedIdx}
                                        onChange={(e) => {
                                            setSelectedIdx(Number(e.target.value));
                                            setStep(0);
                                            setRamTemp(null);
                                        }}
                                        className="px-2 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                    >
                                        <option value={0}>Record 0 (101)</option>
                                        <option value={1}>Record 1 (102)</option>
                                        <option value={2}>Record 2 (103)</option>
                                    </select>
                                    <input
                                        type="number"
                                        value={newMarks}
                                        onChange={(e) => setNewMarks(e.target.value)}
                                        className="w-16 px-2 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                        title="New Marks"
                                    />
                                </div>

                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={advanceStep}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3.5 h-3.5" />
                                        {step >= 4 ? 'Reset & Replay' : `Step Update (${step}/4)`}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setAutoPlay((p) => !p)}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setRecords(INITIAL_RECORDS);
                                            setStep(0);
                                            setAutoPlay(false);
                                            setRamTemp(null);
                                            setPtrByte(0);
                                            setTrapMode(null);
                                            appendTrace('Reset students.dat to original 3 lockers.');
                                        }}
                                        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>

                            {/* 3 Fixed 20-Byte Lockers */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-2.5">
                                {records.map((rec) => {
                                    const isTarget = rec.idx === selectedIdx && step > 0;
                                    const isWiped = trapMode === 'ofstreamWipe';
                                    const isWrongOverwrite = trapMode === 'forgotSeekp' && rec.idx === 2;
                                    return (
                                        <div
                                            key={rec.idx}
                                            className={`rounded-xl border p-2.5 font-mono text-xs transition-all ${
                                                isWiped || isWrongOverwrite
                                                    ? 'border-rose-400 bg-rose-50/70 dark:bg-rose-400/15 dark:border-rose-700'
                                                    : isTarget && step === 4
                                                    ? 'border-[#047857] bg-[#ECFDF5] dark:bg-[#134E4A] dark:border-[#2DD4BF]'
                                                    : isTarget
                                                    ? 'border-amber-400 bg-amber-50/60 dark:bg-amber-400/15'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/50 dark:bg-[#0D181B]'
                                            }`}
                                        >
                                            <div className="flex items-center justify-between text-[10px] text-[#475569] dark:text-[#94A3B8] mb-1">
                                                <span>Locker {rec.idx}</span>
                                                <span>{rec.range}</span>
                                            </div>
                                            {isWiped ? (
                                                <div className="text-rose-600 dark:text-rose-300 font-bold">0 BYTES (WIPED!)</div>
                                            ) : (
                                                <>
                                                    <div className="font-bold">
                                                        id: {rec.id} | {rec.name}
                                                    </div>
                                                    <div className="text-[#134E4A] dark:text-[#2DD4BF] font-bold">
                                                        marks: {isWrongOverwrite ? `${newMarks} (CORRUPTED!)` : rec.marks}
                                                    </div>
                                                </>
                                            )}
                                        </div>
                                    );
                                })}
                            </div>

                            {/* RAM Workbench + Pointer Byte Readout */}
                            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] px-3 py-2 text-xs font-mono mb-2.5">
                                <span>
                                    RAM <code className="font-bold">Student temp</code>:{' '}
                                    {ramTemp ? `{ ${ramTemp.id}, "${ramTemp.name}", ${ramTemp.marks} }` : '(empty)'}
                                </span>
                                <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                    File Pointer: Byte {ptrByte}
                                </span>
                            </div>

                            {/* 1-Click Beginner Traps */}
                            <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setTrapMode('forgotSeekp');
                                        setPtrByte(40);
                                        appendTrace(
                                            'TRAP 1: Forgot seekp() after read()! Pointer stayed at Byte 40 -> write() overwrote Record 2 (Kabir)!'
                                        );
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300"
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" /> Trap 1: Forgot seekp() After read()
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setTrapMode('ofstreamWipe');
                                        appendTrace(
                                            'TRAP 2: Opened with ofstream without ios::in -> truncated students.dat to 0 bytes!'
                                        );
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300"
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" /> Trap 2: ofstream Wiped File
                                </button>
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                                <div className="text-xs font-bold uppercase tracking-wider text-[#134E4A] dark:text-[#2DD4BF]">
                                    Variable Text (.txt) vs. Fixed Binary (.dat)
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !textSmash;
                                        setTextSmash(next);
                                        appendTrace(
                                            next
                                                ? 'Updated "Riya" -> "RiyaSharma" in .txt: shifted bytes and SMASHED into "103 Kabir"!'
                                                : 'Reset comparison.'
                                        );
                                    }}
                                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    {textSmash ? 'Reset Comparison' : 'Simulate "Riya" -> "RiyaSharma"'}
                                </button>
                            </div>

                            <div className="space-y-2 text-xs font-mono">
                                <div
                                    className={`rounded-lg border p-2.5 ${
                                        textSmash
                                            ? 'border-rose-400 bg-rose-50/70 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300'
                                            : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/60 dark:bg-[#0D181B]'
                                    }`}
                                >
                                    <div className="font-bold mb-1">Variable Text (.txt):</div>
                                    {textSmash
                                        ? '101 Anshul 82 | 102 RiyaSharma 95abir 89  <-- OVERWROTE "103 K"!'
                                        : '101 Anshul 82 | 102 Riya 76 | 103 Kabir 89'}
                                </div>
                                <div className="rounded-lg border border-emerald-400 bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5">
                                    <div className="font-bold mb-1">Fixed 20-Byte Binary (.dat):</div>
                                    {textSmash
                                        ? '[0..19: Anshul] | [20..39: RiyaSharma 95] | [40..59: Kabir 89] <-- ZERO COLLISION!'
                                        : '[0..19: Anshul] | [20..39: Riya 76] | [40..59: Kabir 89]'}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Step / Tool</th>
                                    <th className="px-3 py-1.5 font-semibold">Random-Access Role</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.item}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.item}</td>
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
