import React, { useEffect, useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    Copy,
    FileText,
    HardDrive,
    Lock,
    LockOpen,
    Pause,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const MODE_CODES = {
    write: [
        '#include <fstream>',
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    ofstream outFile("notes.txt");      // 1. Open & unlock file',
        '    if (!outFile.is_open()) return 1;   // 2. Safety guard',
        '    outFile << userText << endl;        // 3. RAM -> Stream -> Disk',
        '    outFile.close();                    // 4. Flush buffer & lock!',
        '    return 0;',
        '}',
    ],
    read: [
        '#include <fstream>',
        '#include <string>',
        'using namespace std;',
        '',
        'int main() {',
        '    ifstream inFile("notes.txt");       // 1. Open read-only',
        '    if (!inFile.is_open()) return 1;    // 2. Missing file check',
        '    string data;',
        '    getline(inFile, data); // vs: inFile >> data (stops at space!)',
        '    inFile.close();                     // 4. Hit EOF & close',
        '    return 0;',
        '}',
    ],
    append: [
        '#include <fstream>',
        'using namespace std;',
        '',
        'int main() {',
        '    // ios::out WIPES old text; ios::app APPENDS to bottom!',
        '    fstream file("notes.txt", ios::out | ios::app);',
        '    if (!file.is_open()) return 1;',
        '    file << extraLine << endl;          // Appends after cursor',
        '    file.close();                       // Flush & lock disk',
        '    return 0;',
        '}',
    ],
};

const QUICK_REF_ROWS = [
    { item: 'ofstream', role: 'Output File Stream — creates/writes to disk (wipes old content by default)' },
    { item: 'ifstream', role: 'Input File Stream — reads existing file from disk into RAM variables' },
    { item: 'fstream', role: 'Bidirectional stream — combine flags like ios::in | ios::out | ios::app' },
    { item: '.is_open()', role: 'Returns true (1) if file opened, false (0) if missing or permission denied' },
    { item: '.close()', role: 'Flushes uncommitted RAM buffer to disk & releases OS file lock' },
];

export default function CppFileOperationsVisualizer() {
    const [mode, setMode] = useState('write'); // 'write' | 'read' | 'append'
    const [readMethod, setReadMethod] = useState('getline'); // 'word' | 'getline'
    const [appendFlag, setAppendFlag] = useState('app'); // 'out' | 'app'
    const [userText, setUserText] = useState('Hello World');
    const [step, setStep] = useState(0); // 0..4
    const [autoPlay, setAutoPlay] = useState(false);
    const [trapMode, setTrapMode] = useState(null); // null | 'missing' | 'unflushed'
    const [copied, setCopied] = useState(false);

    // Persistent simulated disk state
    const [diskLines, setDiskLines] = useState(['Hello World']);
    const [ramReadVal, setRamReadVal] = useState('');

    const [traceLogs, setTraceLogs] = useState([
        'RAM Notebook & Hard-Disk Locker (notes.txt) ready. Click "Step ▶" to trace!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const codeLines = MODE_CODES[mode];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const advanceStep = () => {
        setTrapMode(null);
        if (step >= 4) {
            setStep(0);
            setRamReadVal('');
            appendTrace('Reset stream step to 0 (CLOSED).');
            return;
        }
        const next = step + 1;
        setStep(next);

        if (mode === 'write') {
            if (next === 1) appendTrace('Step 1: ofstream outFile("notes.txt") -> Door OPEN 🟢, file ready.');
            if (next === 2) appendTrace('Step 2: outFile.is_open() == true (1) -> Safety check passed!');
            if (next === 3) {
                setDiskLines([userText || 'Hello World']);
                appendTrace(`Step 3: Streamed "${userText || 'Hello World'}" through << into RAM buffer -> disk.`);
            }
            if (next === 4) appendTrace('Step 4: outFile.close() -> Buffer flushed & file LOCKED 🔒! Data safe on disk.');
        } else if (mode === 'read') {
            const firstLine = diskLines[0] || 'Hello World';
            if (next === 1) appendTrace('Step 1: ifstream inFile("notes.txt") -> Opened read-only 🟢.');
            if (next === 2) appendTrace('Step 2: inFile.is_open() == true -> File found on disk!');
            if (next === 3) {
                const extracted = readMethod === 'word' ? firstLine.split(/\s+/)[0] || '' : firstLine;
                setRamReadVal(extracted);
                appendTrace(
                    readMethod === 'word'
                        ? `Step 3 (inFile >> data): Stopped at space! RAM got ONLY "${extracted}".`
                        : `Step 3 (getline): Read entire line! RAM got "${extracted}".`
                );
            }
            if (next === 4) appendTrace('Step 4: Reached EOF -> inFile.close() locked file 🔒.');
        } else {
            if (next === 1) {
                appendTrace(
                    appendFlag === 'app'
                        ? 'Step 1: Opened notes.txt with ios::app -> Cursor at END of file!'
                        : 'Step 1: Opened notes.txt with ios::out -> WARNING: Wiped previous content!'
                );
            }
            if (next === 2) appendTrace('Step 2: file.is_open() == true.');
            if (next === 3) {
                const extra = userText || 'New Line';
                if (appendFlag === 'app') {
                    setDiskLines((prev) => [...prev, extra]);
                    appendTrace(`Step 3 (ios::app): Appended "${extra}" at bottom without losing old lines!`);
                } else {
                    setDiskLines([extra]);
                    appendTrace(`Step 3 (ios::out): Overwrote disk file with "${extra}"!`);
                }
            }
            if (next === 4) appendTrace('Step 4: file.close() -> Flushed & locked 🔒.');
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

    const isOpen = trapMode === 'missing' ? false : step >= 1 && step < 4;
    const activeLine =
        trapMode === 'missing'
            ? 7
            : trapMode === 'unflushed'
            ? 9
            : mode === 'write'
            ? [null, 6, 7, 8, 9][step]
            : mode === 'read'
            ? [null, 6, 7, 9, 10][step]
            : [null, 6, 7, 8, 9][step];

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Header Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 10.1
                    </span>
                    {[
                        { id: 'write', label: '1. ofstream (Write)' },
                        { id: 'read', label: '2. ifstream (Read)' },
                        { id: 'append', label: '3. fstream (ios::out vs ios::app)' },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setMode(tab.id);
                                setStep(0);
                                setAutoPlay(false);
                                setTrapMode(null);
                                appendTrace(`Switched to ${tab.label}.`);
                            }}
                            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs transition-all ${
                                mode === tab.id
                                    ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                            }`}
                        >
                            <FileText className="w-3.5 h-3.5" />
                            {tab.label}
                        </button>
                    ))}
                </div>
            </div>

            {/* Main 2-Column Split Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS C++17 Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ file_operations.cpp</span>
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

                {/* Right Column: RAM -> Stream -> Hard Disk Stage */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        {/* Controls Bar */}
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                            <div className="flex flex-wrap items-center gap-1.5">
                                <button
                                    type="button"
                                    onClick={advanceStep}
                                    className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <Play className="w-3.5 h-3.5" />
                                    {step >= 4 ? 'Reset & Replay' : `Step (${step}/4)`}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setAutoPlay((p) => !p)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    {autoPlay ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                    {autoPlay ? 'Pause' : 'Auto-Play'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setStep(0);
                                        setAutoPlay(false);
                                        setTrapMode(null);
                                        setRamReadVal('');
                                        appendTrace('Reset simulation.');
                                    }}
                                    className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                </button>
                            </div>

                            {/* Mode-Specific Toggles / Input */}
                            {mode === 'read' ? (
                                <div className="inline-flex rounded-lg p-0.5 bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] text-xs font-mono">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setReadMethod('word');
                                            appendTrace('Selected `inFile >> data` (stops at whitespace!).');
                                        }}
                                        className={`px-2 py-1 rounded ${
                                            readMethod === 'word'
                                                ? 'bg-amber-500 text-white'
                                                : 'text-slate-600 dark:text-slate-300'
                                        }`}
                                    >
                                        inFile &gt;&gt; word
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setReadMethod('getline');
                                            appendTrace('Selected `getline(inFile, line)` (reads entire line!).');
                                        }}
                                        className={`px-2 py-1 rounded ${
                                            readMethod === 'getline'
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'text-slate-600 dark:text-slate-300'
                                        }`}
                                    >
                                        getline()
                                    </button>
                                </div>
                            ) : (
                                <div className="flex items-center gap-1.5">
                                    <input
                                        type="text"
                                        value={userText}
                                        onChange={(e) => setUserText(e.target.value)}
                                        placeholder="Text to stream..."
                                        className="px-2.5 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] text-xs font-mono w-32"
                                    />
                                    {mode === 'append' && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                const next = appendFlag === 'app' ? 'out' : 'app';
                                                setAppendFlag(next);
                                                appendTrace(
                                                    next === 'app'
                                                        ? 'Switched flag to ios::app (appends safely).'
                                                        : 'Switched flag to ios::out (overwrites existing file!).'
                                                );
                                            }}
                                            className="px-2 py-1 rounded-lg text-xs font-mono font-bold bg-teal-50 text-[#134E4A] border border-teal-200 dark:bg-[#0D181B] dark:text-[#2DD4BF] dark:border-[#1E2E33]"
                                        >
                                            {appendFlag === 'app' ? 'ios::app' : 'ios::out'}
                                        </button>
                                    )}
                                </div>
                            )}
                        </div>

                        {/* RAM -> Stream Pipe -> Hard-Disk Locker */}
                        <div className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center mb-3">
                            {/* RAM Notebook */}
                            <div className="sm:col-span-4 rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] p-2.5">
                                <div className="text-[10px] font-mono uppercase font-bold text-[#475569] dark:text-[#94A3B8] mb-1">
                                    RAM Notebook (Volatile)
                                </div>
                                <div className="font-mono text-xs font-bold text-[#0F172A] dark:text-slate-100 truncate">
                                    {mode === 'read' ? `data = "${ramReadVal || '...'}"` : `userText = "${userText}"`}
                                </div>
                            </div>

                            {/* Stream Pipe */}
                            <div className="sm:col-span-3 flex flex-col items-center justify-center text-center py-1">
                                <div className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-mono font-bold bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]">
                                    <span>{mode === 'read' ? '>> / getline' : '<< stream'}</span>
                                    <ArrowRight className={`w-3 h-3 ${mode === 'read' ? 'rotate-180' : ''}`} />
                                </div>
                                <span
                                    className={`mt-1 inline-flex items-center gap-1 text-[10px] font-mono font-bold ${
                                        trapMode === 'missing'
                                            ? 'text-rose-600 dark:text-rose-400'
                                            : isOpen
                                            ? 'text-emerald-600 dark:text-emerald-400'
                                            : 'text-slate-500'
                                    }`}
                                >
                                    {isOpen ? <LockOpen className="w-3 h-3" /> : <Lock className="w-3 h-3" />}
                                    {trapMode === 'missing' ? 'MISSING (false)' : isOpen ? 'OPEN' : 'CLOSED'}
                                </span>
                            </div>

                            {/* Hard-Disk Locker */}
                            <div className="sm:col-span-5 rounded-xl border border-teal-300 dark:border-[#2DD4BF]/40 bg-[#ECFDF5]/50 dark:bg-[#0D181B] p-2.5">
                                <div className="flex items-center justify-between text-[10px] font-mono uppercase font-bold text-[#134E4A] dark:text-[#2DD4BF] mb-1">
                                    <span className="inline-flex items-center gap-1">
                                        <HardDrive className="w-3 h-3" /> notes.txt (Disk)
                                    </span>
                                    <span>Cursor: {step >= 3 ? 'EOF' : '0'}</span>
                                </div>
                                <div className="space-y-0.5 font-mono text-xs">
                                    {diskLines.map((ln, idx) => (
                                        <div key={idx} className="truncate">
                                            <span className="text-slate-400 mr-1">{idx + 1}:</span>
                                            {ln}
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* 1-Click Beginner Traps */}
                        <div className="flex flex-wrap items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => {
                                    setTrapMode('missing');
                                    setMode('read');
                                    appendTrace('TRAP 1: ifstream("missing.txt") -> .is_open() returns FALSE (0)! Always guard before reading!');
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 hover:bg-amber-200 dark:bg-amber-400/15 dark:text-amber-300"
                            >
                                <AlertTriangle className="w-3.5 h-3.5" /> Trap 1: Missing File
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setTrapMode('unflushed');
                                    setMode('write');
                                    appendTrace('TRAP 2: Forgot .close()! Data sits in RAM buffer & may not appear on disk yet!');
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-100 text-rose-800 hover:bg-rose-200 dark:bg-rose-400/15 dark:text-rose-300"
                            >
                                <AlertTriangle className="w-3.5 h-3.5" /> Trap 2: Unflushed Buffer (No .close())
                            </button>
                        </div>
                    </div>

                    {/* Compact Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Stream / Method</th>
                                    <th className="px-3 py-1.5 font-semibold">Purpose</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.item}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.item}</td>
                                        <td className="px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">{row.role}</td>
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
