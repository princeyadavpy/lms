import React, { useState } from 'react';
import {
    AlertTriangle,
    Award,
    Check,
    Copy,
    Layers,
    Play,
    RotateCcw,
    SkipForward,
    Terminal,
    Zap,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'class Student {',
    'public:',
    '    int roll;',
    '    int marks;',
    '    Student() : roll(0), marks(0) {}               // Needed for Student batch[3];',
    '    Student(int r, int m) : roll(r), marks(m) {}   // Brace-list initialization',
    '    void bonus(int pts) { marks += pts; }',
    '};',
    '',
    'int main() {',
    '    Student batch[3] = {',
    '        Student(101, 78),',
    '        Student(102, 92),',
    '        Student(103, 84)',
    '    };',
    '    for (int i = 0; i < 3; i++) {',
    '        batch[i].bonus(5);',
    '    }',
    '    return 0;',
    '}',
];

const INITIAL_BATCH = [
    { index: 0, address: '0x1000', offset: '+0 B', roll: 101, marks: 78, initLine: 15 },
    { index: 1, address: '0x1008', offset: '+8 B', roll: 102, marks: 92, initLine: 16 },
    { index: 2, address: '0x1010', offset: '+16 B', roll: 103, marks: 84, initLine: 17 },
];

const CppArrayOfObjectsVisualizer = () => {
    const [batch, setBatch] = useState(INITIAL_BATCH);
    const [selectedIdx, setSelectedIdx] = useState(0);
    const [loopIdx, setLoopIdx] = useState(-1); // -1 = not started, 0..2 = stepped, 3 = finished
    const [activeLine, setActiveLine] = useState(14);
    const [errorLine, setErrorLine] = useState(null);
    const [trapMissingCtor, setTrapMissingCtor] = useState(false);
    const [copied, setCopied] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Allocated contiguous array Student batch[3] (24 bytes total: 3 × 8B).',
        'Initialized batch[0] @ 0x1000, batch[1] @ 0x1008, batch[2] @ 0x1010.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const maxMarks = Math.max(...batch.map((s) => s.marks));

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(CODE_LINES.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const handleSelectSlot = (idx) => {
        setTrapMissingCtor(false);
        setErrorLine(null);
        setSelectedIdx(idx);
        const slot = batch[idx];
        setActiveLine(slot.initLine);
        appendTrace(
            `Inspected batch[${idx}] @ ${slot.address} (offset ${slot.offset}): roll=${slot.roll}, marks=${slot.marks}.`
        );
    };

    const handleSingleBonus = (idx) => {
        setTrapMissingCtor(false);
        setErrorLine(null);
        setSelectedIdx(idx);
        setActiveLine(10);
        const target = batch[idx];
        const nextMarks = target.marks + 5;
        setBatch((prev) =>
            prev.map((item, i) => (i === idx ? { ...item, marks: nextMarks } : item))
        );
        appendTrace(
            `batch[${idx}].bonus(5) -> passed this=${target.address}; marks updated ${target.marks} -> ${nextMarks}.`
        );
    };

    const handleStepLoop = () => {
        setTrapMissingCtor(false);
        setErrorLine(null);
        const nextI = loopIdx < 0 ? 0 : loopIdx + 1;
        if (nextI >= 3) {
            setLoopIdx(3);
            setActiveLine(22);
            appendTrace('for-loop finished (i == 3): all 3 Student objects updated.');
            return;
        }
        const target = batch[nextI];
        const nextMarks = target.marks + 5;
        setBatch((prev) =>
            prev.map((item, i) => (i === nextI ? { ...item, marks: nextMarks } : item))
        );
        setLoopIdx(nextI);
        setSelectedIdx(nextI);
        setActiveLine(20);
        appendTrace(
            `Loop i=${nextI}: batch[${nextI}].bonus(5) @ ${target.address} -> marks ${target.marks} -> ${nextMarks}.`
        );
    };

    const handleRunFullLoop = () => {
        setTrapMissingCtor(false);
        setErrorLine(null);
        setBatch((prev) => prev.map((item) => ({ ...item, marks: item.marks + 5 })));
        setLoopIdx(3);
        setSelectedIdx(2);
        setActiveLine(20);
        appendTrace('Executed full loop (i = 0, 1, 2): batch[0..2].bonus(5) added +5 marks to every slot.');
    };

    const handleToggleMissingCtorTrap = () => {
        if (trapMissingCtor) {
            setTrapMissingCtor(false);
            setErrorLine(null);
            setActiveLine(8);
            appendTrace('Restored default constructor Student() : roll(0), marks(0) {} — Student batch[3]; compiles.');
            return;
        }
        setTrapMissingCtor(true);
        setActiveLine(null);
        setErrorLine(8);
        appendTrace("COMPILER ERROR: no matching function for call to 'Student::Student()' when declaring Student batch[3];");
    };

    const handleReset = () => {
        setBatch(INITIAL_BATCH);
        setSelectedIdx(0);
        setLoopIdx(-1);
        setActiveLine(14);
        setErrorLine(null);
        setTrapMissingCtor(false);
        appendTrace('Reset batch[3] to initial brace-list values: (101, 78), (102, 92), (103, 84).');
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Header Strip Only */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 6.3
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Layers className="w-3.5 h-3.5" />
                        Array of Objects (Class arr[N])
                    </span>
                </div>
                <span className="font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                    Contiguous RAM: 3 × 8 B = 24 B
                </span>
            </div>

            {/* Main 2-Column Single Unified Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS Reference Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ array_of_objects.cpp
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

                    <div className="py-2 text-[11.5px] leading-relaxed font-mono overflow-x-auto flex-1">
                        {CODE_LINES.map((line, idx) => {
                            const lineNum = idx + 1;
                            const isError = errorLine === lineNum;
                            const isActive = !isError && activeLine === lineNum;
                            return (
                                <div
                                    key={lineNum}
                                    style={
                                        isError
                                            ? {
                                                  backgroundColor: 'rgba(244, 63, 94, 0.18)',
                                                  borderLeft: '3px solid #F43F5E',
                                              }
                                            : isActive
                                              ? {
                                                    backgroundColor: 'rgba(45, 212, 191, 0.16)',
                                                    borderLeft: '3px solid #2DD4BF',
                                                }
                                              : { borderLeft: '3px solid transparent' }
                                    }
                                    className="flex items-start px-3 py-0.5"
                                >
                                    <span className="w-6 shrink-0 select-none text-slate-500 text-right pr-2.5">
                                        {lineNum}
                                    </span>
                                    <span className="whitespace-pre text-slate-200">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 bg-[#111E22] border-t border-[#1E2E33] text-[11px] font-mono text-slate-300">
                        <span>sizeof(Student) = 8 B</span>
                        <span className="text-[#2DD4BF]">Total Array = 3 × 8 = 24 B</span>
                    </div>
                </div>

                {/* Right Column: Interactive Contiguous Object-Array Lab */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {/* Controls Bar */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <button
                                type="button"
                                onClick={handleStepLoop}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                            >
                                <SkipForward className="w-3.5 h-3.5" />
                                {loopIdx < 0
                                    ? 'Step Loop (i = 0)'
                                    : loopIdx < 2
                                      ? `Step Loop (i = ${loopIdx + 1})`
                                      : 'Finish Loop'}
                            </button>
                            <button
                                type="button"
                                onClick={handleRunFullLoop}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] dark:hover:bg-[#2DD4BF]/25 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 transition-colors"
                            >
                                <Play className="w-3.5 h-3.5" />
                                Run All (i = 0..2)
                            </button>
                            <button
                                type="button"
                                onClick={handleReset}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] dark:border-[#1E2E33] hover:bg-slate-100 dark:hover:bg-[#18282D] transition-colors"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Reset
                            </button>
                        </div>

                        <button
                            type="button"
                            onClick={handleToggleMissingCtorTrap}
                            className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                trapMissingCtor
                                    ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300 border border-rose-400/40'
                                    : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30'
                            }`}
                        >
                            <AlertTriangle className="w-3.5 h-3.5" />
                            {trapMissingCtor ? 'Restore Student()' : 'Trap: No Default Ctor'}
                        </button>
                    </div>

                    {/* Missing Default Constructor Alert */}
                    {trapMissingCtor && (
                        <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2.5 flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300">
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                            <div>
                                <div className="font-mono font-bold">
                                    error: no matching function for call to &apos;Student::Student()&apos;
                                </div>
                                <div className="text-[11px] mt-0.5">
                                    Writing <code className="font-mono font-semibold">Student batch[3];</code> without a brace list requires a default constructor <code className="font-mono font-semibold">Student()</code> to initialize all 3 slots automatically.
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Contiguous 3-Slot Array Memory Map */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                            <span className="font-mono text-xs font-bold">
                                Student batch[3] — Contiguous 24-Byte Block
                            </span>
                            <span className="font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                {loopIdx >= 0 && loopIdx <= 2
                                    ? `Loop Cursor: i = ${loopIdx} (this = ${batch[loopIdx].address})`
                                    : loopIdx === 3
                                      ? 'Loop Complete (i = 3)'
                                      : 'Click any slot to inspect'}
                            </span>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                            {batch.map((slot) => {
                                const isSelected = selectedIdx === slot.index;
                                const isLoopActive = loopIdx === slot.index;
                                const isTopScorer = slot.marks === maxMarks;

                                return (
                                    <div
                                        key={slot.index}
                                        onClick={() => handleSelectSlot(slot.index)}
                                        role="button"
                                        tabIndex={0}
                                        onKeyDown={(e) => {
                                            if (e.key === 'Enter' || e.key === ' ') {
                                                e.preventDefault();
                                                handleSelectSlot(slot.index);
                                            }
                                        }}
                                        className={`cursor-pointer rounded-xl border p-2.5 flex flex-col gap-2 transition-all ${
                                            isSelected || isLoopActive
                                                ? 'border-[#047857] bg-[#ECFDF5]/60 dark:border-[#2DD4BF] dark:bg-[#0B1416] ring-1 ring-[#047857]/30 dark:ring-[#2DD4BF]/30'
                                                : 'border-[#E2E8F0] bg-slate-50/70 hover:bg-slate-100/70 dark:border-[#1E2E33] dark:bg-[#0B1416] dark:hover:bg-[#152429]'
                                        }`}
                                    >
                                        <div className="flex items-center justify-between gap-1">
                                            <span className="font-mono text-xs font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                                batch[{slot.index}]
                                            </span>
                                            <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-amber-100/80 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300">
                                                {slot.address} ({slot.offset})
                                            </span>
                                        </div>

                                        <div className="space-y-1.5 font-mono text-xs">
                                            <div className="flex items-center justify-between px-2 py-1 rounded bg-[#FFFFFF] dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                                <span className="text-[#475569] dark:text-[#94A3B8]">roll (4B)</span>
                                                <span className="font-bold">{slot.roll}</span>
                                            </div>
                                            <div className="flex items-center justify-between px-2 py-1 rounded bg-[#FFFFFF] dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                                <span className="text-[#475569] dark:text-[#94A3B8]">marks (4B)</span>
                                                <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                                    {slot.marks}
                                                </span>
                                            </div>
                                        </div>

                                        <div className="flex items-center justify-between gap-1.5 pt-0.5">
                                            {isTopScorer ? (
                                                <span className="inline-flex items-center gap-1 text-[10px] font-semibold px-1.5 py-0.5 rounded bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300">
                                                    <Award className="w-3 h-3" />
                                                    Top Scorer
                                                </span>
                                            ) : (
                                                <span className="text-[10px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                                    8 Bytes
                                                </span>
                                            )}
                                            <button
                                                type="button"
                                                onClick={(e) => {
                                                    e.stopPropagation();
                                                    handleSingleBonus(slot.index);
                                                }}
                                                className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10.5px] font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                            >
                                                <Zap className="w-3 h-3" />
                                                .bonus(5)
                                            </button>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    </div>

                    {/* Compact Array-of-Objects Quick Reference */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] px-3 py-2 text-[11px] flex flex-wrap items-center justify-between gap-2 text-[#475569] dark:text-[#94A3B8]">
                        <span>
                            Stride formula: <code className="font-mono font-semibold text-[#0F172A] dark:text-[#F8FAFC]">&amp;batch[i] = base + i × sizeof(Student)</code>
                        </span>
                        <span>
                            Dot operator: <code className="font-mono font-semibold text-[#047857] dark:text-[#2DD4BF]">batch[i].bonus(5)</code>
                        </span>
                    </div>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="px-3 pb-3">
                <div className="rounded-xl border border-slate-200 dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-200 dark:border-[#1E2E33]">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                            <Terminal className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                            &gt;_ C++ Module 6.3 Object-Array Slot &amp; Loop Trace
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
};

export default CppArrayOfObjectsVisualizer;
