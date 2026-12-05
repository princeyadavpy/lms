import React, { useState } from 'react';
import {
    AlertTriangle,
    Bookmark,
    Check,
    Copy,
    Play,
    RotateCcw,
    Ruler,
    Terminal,
} from 'lucide-react';

const MODE_CODES = {
    get: [
        '#include <fstream>',
        'using namespace std;',
        '',
        'int main() {',
        '    ifstream f("data.txt");          // "HELLO_CPP!" (10 bytes)',
        '    f.seekg(6, ios::beg);            // Jump get-bookmark to index 6',
        '    long pos = f.tellg();            // pos == 6',
        '    char ch; f.get(ch);              // Reads \'C\', tellg() -> 7',
        '    f.seekg(0, ios::end);            // Jump to EOF (index 10)',
        '    long size = f.tellg();           // File size == 10 bytes!',
        '    f.clear();                       // Clear eofbit before seeking back!',
        '    return 0;',
        '}',
    ],
    put: [
        '#include <fstream>',
        'using namespace std;',
        '',
        'int main() {',
        '    fstream f("data.txt", ios::in | ios::out);',
        '    f.seekp(6, ios::beg);            // Jump put-bookmark to index 6',
        '    long pos = f.tellp();            // pos == 6',
        '    f.write("123", 3);               // Overwrites "CPP" -> "HELLO_123!"',
        '    f.close();',
        '    return 0;',
        '}',
    ],
};

const QUICK_REF_ROWS = [
    { fn: 'tellg() / tellp()', detail: 'Returns current byte offset of get (read) or put (write) bookmark' },
    { fn: 'seekg(off, dir)', detail: 'Moves get bookmark to offset relative to dir (ios::beg, ios::cur, ios::end)' },
    { fn: 'seekp(off, dir)', detail: 'Moves put bookmark for in-place random-access overwriting' },
    { fn: 'ios::beg / cur / end', detail: 'Start (0), Current position (tellg/tellp), or End of file (EOF = 10)' },
];

const INITIAL_TAPE = 'HELLO_CPP!'.split('');

export default function CppFilePointerVisualizer() {
    const [mode, setMode] = useState('get'); // 'get' | 'put'
    const [tape, setTape] = useState(INITIAL_TAPE);
    const [getPos, setGetPos] = useState(0);
    const [putPos, setPutPos] = useState(6);
    const [anchor, setAnchor] = useState('ios::beg'); // 'ios::beg' | 'ios::cur' | 'ios::end'
    const [offset, setOffset] = useState(6);
    const [eofBit, setEofBit] = useState(false);
    const [trapMode, setTrapMode] = useState(null); // null | 'pastEnd' | 'eofLock'
    const [copied, setCopied] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Tape "HELLO_CPP!" (10 bytes, EOF at index 10) loaded. Click any byte box or Execute Seek!',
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

    const executeSeek = (customAnchor = anchor, customOff = offset) => {
        setTrapMode(null);
        if (mode === 'get' && eofBit) {
            setTrapMode('eofLock');
            appendTrace('TRAP: eofbit is SET! seekg() silently fails until you click f.clear()!');
            return;
        }
        const curPos = mode === 'get' ? getPos : putPos;
        const base = customAnchor === 'ios::beg' ? 0 : customAnchor === 'ios::cur' ? curPos : 10;
        const target = base + customOff;

        if (target > 10) {
            setTrapMode('pastEnd');
            if (mode === 'get') setGetPos(target);
            else setPutPos(target);
            appendTrace(`TRAP: ${customAnchor} + (${customOff}) = index ${target} (past EOF=10)! Cannot read!`);
            return;
        }
        const clamped = Math.max(0, target);
        if (mode === 'get') {
            setGetPos(clamped);
            appendTrace(`f.seekg(${customOff}, ${customAnchor}) -> tellg() is now ${clamped} ('${tape[clamped] || 'EOF'}').`);
        } else {
            setPutPos(clamped);
            appendTrace(`f.seekp(${customOff}, ${customAnchor}) -> tellp() is now ${clamped}.`);
        }
    };

    const handleReadChar = () => {
        setTrapMode(null);
        if (getPos >= 10) {
            setEofBit(true);
            appendTrace('Hit EOF (index 10) -> eofbit = true! Must call f.clear() before seeking back.');
            return;
        }
        const ch = tape[getPos];
        const next = getPos + 1;
        setGetPos(next);
        if (next === 10) setEofBit(true);
        appendTrace(`f.get(ch) read '${ch}' at index ${getPos} -> tellg() advanced to ${next}.`);
    };

    const handleWrite123 = () => {
        setTrapMode(null);
        if (putPos > 7) {
            appendTrace(`Move put bookmark to index <= 7 (currently ${putPos}) to overwrite 3 bytes.`);
            return;
        }
        const next = [...tape];
        next[putPos] = '1';
        next[putPos + 1] = '2';
        next[putPos + 2] = '3';
        setTape(next);
        const endPos = putPos + 3;
        setPutPos(endPos);
        appendTrace(`f.write("123", 3) at index ${endPos - 3} -> tape is "${next.join('')}", tellp() = ${endPos}!`);
    };

    const activeLine =
        trapMode === 'eofLock'
            ? 11
            : trapMode === 'pastEnd'
            ? 9
            : mode === 'get'
            ? eofBit
                ? 11
                : 6
            : 6;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 10.2
                    </span>
                    <button
                        type="button"
                        onClick={() => {
                            setMode('get');
                            setTrapMode(null);
                            appendTrace('Switched to Mode 1: Reading Bookmark (seekg & tellg).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            mode === 'get'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Bookmark className="w-3.5 h-3.5" />
                        1. Reading Bookmark: seekg &amp; tellg
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setMode('put');
                            setTrapMode(null);
                            appendTrace('Switched to Mode 2: Writing Bookmark (seekp & tellp).');
                        }}
                        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-1.5 text-xs transition-all ${
                            mode === 'put'
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                : 'bg-white/70 text-[#475569] hover:bg-white dark:bg-[#0D181B] dark:text-[#94A3B8]'
                        }`}
                    >
                        <Bookmark className="w-3.5 h-3.5" />
                        2. Writing Bookmark: seekp &amp; tellp
                    </button>
                </div>
            </div>

            {/* Main 2-Column Split Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS C++17 Code */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ file_pointers.cpp</span>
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

                {/* Right Column: Byte-Indexed Tape & Seek Controls */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                        {/* Bookmark Readouts */}
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5 text-xs font-mono">
                            <div className="flex flex-wrap items-center gap-2">
                                <span className="px-2 py-1 rounded bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] font-bold">
                                    get (tellg): {getPos}
                                </span>
                                <span className="px-2 py-1 rounded bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300 font-bold">
                                    put (tellp): {putPos}
                                </span>
                                {eofBit && (
                                    <span className="px-2 py-1 rounded bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300 font-bold">
                                        eofbit = TRUE
                                    </span>
                                )}
                            </div>
                            <button
                                type="button"
                                onClick={() => {
                                    setTape(INITIAL_TAPE);
                                    setGetPos(0);
                                    setPutPos(6);
                                    setEofBit(false);
                                    setTrapMode(null);
                                    appendTrace('Reset tape to "HELLO_CPP!" and cleared eofbit.');
                                }}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                            >
                                <RotateCcw className="w-3 h-3" /> Reset
                            </button>
                        </div>

                        {/* Byte-Indexed Tape (0..9 + EOF 10) */}
                        <div className="grid grid-cols-11 gap-1 mb-3">
                            {[...tape, 'EOF'].map((ch, idx) => {
                                const hasGet = getPos === idx;
                                const hasPut = putPos === idx;
                                return (
                                    <button
                                        key={idx}
                                        type="button"
                                        onClick={() => executeSeek('ios::beg', idx)}
                                        className={`rounded-lg border p-1 text-center font-mono transition-all ${
                                            hasGet && mode === 'get'
                                                ? 'border-[#047857] bg-[#ECFDF5] dark:bg-[#134E4A] dark:border-[#2DD4BF]'
                                                : hasPut && mode === 'put'
                                                ? 'border-amber-500 bg-amber-50 dark:bg-amber-400/15'
                                                : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0D181B]'
                                        }`}
                                    >
                                        <div className="text-[9px] text-[#475569] dark:text-[#94A3B8]">{idx}</div>
                                        <div className="text-xs font-bold">{ch}</div>
                                        <div className="text-[8px] font-bold h-3">
                                            {hasGet && mode === 'get' ? 'GET' : hasPut && mode === 'put' ? 'PUT' : ''}
                                        </div>
                                    </button>
                                );
                            })}
                        </div>

                        {/* 3-Anchor Jump Controls */}
                        <div className="flex flex-wrap items-center gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33] text-xs font-mono">
                            <div className="inline-flex rounded-lg p-0.5 bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                {['ios::beg', 'ios::cur', 'ios::end'].map((dir) => (
                                    <button
                                        key={dir}
                                        type="button"
                                        onClick={() => setAnchor(dir)}
                                        className={`px-2 py-1 rounded ${
                                            anchor === dir
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] font-bold'
                                                : 'text-slate-600 dark:text-slate-300'
                                        }`}
                                    >
                                        {dir}
                                    </button>
                                ))}
                            </div>
                            <label className="flex items-center gap-1.5">
                                off: <b>{offset >= 0 ? `+${offset}` : offset}</b>
                                <input
                                    type="range"
                                    min="-5"
                                    max="9"
                                    value={offset}
                                    onChange={(e) => setOffset(Number(e.target.value))}
                                    className="w-20 accent-[#134E4A] dark:accent-[#2DD4BF]"
                                />
                            </label>
                            <button
                                type="button"
                                onClick={() => executeSeek(anchor, offset)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg font-sans font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                            >
                                <Play className="w-3 h-3" /> Execute Seek
                            </button>
                        </div>

                        {/* Action & Trap Buttons */}
                        <div className="flex flex-wrap items-center gap-1.5">
                            {mode === 'get' ? (
                                <>
                                    <button
                                        type="button"
                                        onClick={handleReadChar}
                                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        f.get(ch) (+1)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEofBit(false);
                                            setTrapMode(null);
                                            setGetPos(10);
                                            appendTrace('Find Size: f.seekg(0, ios::end); int size = f.tellg(); -> 10 bytes!');
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-teal-50 text-[#134E4A] border border-teal-200 dark:bg-[#0D181B] dark:text-[#2DD4BF] dark:border-[#1E2E33]"
                                    >
                                        <Ruler className="w-3.5 h-3.5" /> Find File Size
                                    </button>
                                    {eofBit && (
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setEofBit(false);
                                                setTrapMode(null);
                                                appendTrace('Called f.clear() -> eofbit reset! You can seekg() again.');
                                            }}
                                            className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-emerald-600 text-white"
                                        >
                                            f.clear()
                                        </button>
                                    )}
                                </>
                            ) : (
                                <button
                                    type="button"
                                    onClick={handleWrite123}
                                    className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    f.write(&quot;123&quot;, 3) at put={putPos}
                                </button>
                            )}

                            <button
                                type="button"
                                onClick={() => executeSeek('ios::end', 2)}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300"
                            >
                                <AlertTriangle className="w-3.5 h-3.5" /> Trap: +2 Past EOF
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setMode('get');
                                    setGetPos(10);
                                    setEofBit(true);
                                    setTrapMode('eofLock');
                                    appendTrace('TRAP: Hit EOF and tried seekg(0, ios::beg) WITHOUT f.clear() -> ignored!');
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300"
                            >
                                <AlertTriangle className="w-3.5 h-3.5" /> Trap: Forgot .clear()
                            </button>
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Function / Flag</th>
                                    <th className="px-3 py-1.5 font-semibold">Purpose</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.fn}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.fn}</td>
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
