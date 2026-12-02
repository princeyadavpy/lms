import React, { useState } from 'react';
import {
    AlertTriangle,
    Binary,
    Check,
    Copy,
    RotateCcw,
    Sliders,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    unformatted: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    char ch;',
        '    cin.get(ch);                        // Reads 1 raw char (even \' \' or \'\\n\'!)',
        '    cout.put(ch);                       // Writes 1 raw char',
        '',
        '    char title[15];',
        '    cin.getline(title, 15);             // Reads full line with spaces up to 14 chars',
        '    cout << "Read chars: " << cin.gcount() << endl; // Counts extracted bytes!',
        '    cout.write(title, 6);               // Prints exact 6 bytes (ignores \'\\0\' early stop!)',
        '    return 0;',
        '}',
    ],
    formatted: [
        '#include <iostream>',
        '#include <iomanip>',
        'using namespace std;',
        '',
        'int main() {',
        '    int num = 42;',
        '    // Style A: ios member functions',
        '    cout.width(6); cout.fill(\'*\');',
        '    cout.setf(ios::showpos | ios::left);',
        '    cout << num << endl;                // Output: +42***',
        '',
        '    // Style B: <iomanip> manipulators (cleaner!)',
        '    cout << setw(6) << setfill(\'0\') << right << noshowpos << num << endl; // 000042',
        '    return 0;',
        '}',
    ],
};

const RAW_BUFFER = [' ', ' ', 'H', 'i', ' ', 'C', '+', '+', '\n'];

const QUICK_REF_ROWS = [
    {
        dimension: 'Whitespaces (\' \', \'\\n\')',
        unformatted: 'Preserved & read as raw bytes',
        formatted: 'cin >> skips leading whitespace',
    },
    {
        dimension: 'Type Conversion ("42" -> int)',
        unformatted: 'No conversion (char/byte arrays)',
        formatted: 'Parses text into int, double, etc.',
    },
    {
        dimension: 'Core Input Functions',
        unformatted: 'cin.get(), cin.getline(), gcount()',
        formatted: 'cin >> var',
    },
    {
        dimension: 'Core Output Functions',
        unformatted: 'cout.put(ch), cout.write(buf, n)',
        formatted: 'cout << expr',
    },
    {
        dimension: 'Formatting Tools',
        unformatted: 'Fixed byte count only (write)',
        formatted: 'cout.width()/setf() & <iomanip>',
    },
];

const CppFormattedUnformattedIoVisualizer = () => {
    const [activeTab, setActiveTab] = useState('unformatted');
    const [copied, setCopied] = useState(false);
    const [activeLine, setActiveLine] = useState(6);
    const [warnLine, setWarnLine] = useState(null);

    // Tab 1 state: Raw Byte Stream Inspector
    const [cursor, setCursor] = useState(0);
    const [outputText, setOutputText] = useState('');
    const [gcount, setGcount] = useState(0);
    const [writeN, setWriteN] = useState(6);
    const [skippedSpaces, setSkippedSpaces] = useState(false);

    // Tab 2 state: Dual-Syntax Formatted Box
    const [width, setWidth] = useState(6);
    const [fillChar, setFillChar] = useState('*');
    const [align, setAlign] = useState('left'); // 'left' | 'right'
    const [showPos, setShowPos] = useState(true);
    const [base, setBase] = useState('dec'); // 'dec' | 'hex' | 'oct'

    // Console trace
    const [traceLogs, setTraceLogs] = useState([
        'Loaded raw stdin buffer: [␣][␣][H][i][␣][C][+][+][↵] (9 bytes).',
        'Ready: compare cin >> word (skips spaces) vs. cin.get() / cin.getline().',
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

    const handleSwitchTab = (tab) => {
        setActiveTab(tab);
        setWarnLine(null);
        if (tab === 'unformatted') {
            setActiveLine(6);
            appendTrace('Switched to Tab 1: Unformatted I/O (Raw Bytes & Spaces).');
        } else {
            setActiveLine(9);
            appendTrace('Switched to Tab 2: Formatted I/O (ios Flags & <iomanip>).');
        }
    };

    // Tab 1 Handlers
    const handleFormattedExtract = () => {
        setActiveLine(null);
        setWarnLine(6);
        setSkippedSpaces(true);
        setCursor(4); // jumps over leading ' ', ' ' and stops at middle ' '
        setOutputText('Hi');
        setGcount(0);
        appendTrace('cin >> word (Formatted) skipped leading [␣][␣], read "Hi", and stopped at middle [␣]!');
    };

    const handleUnformattedGet = () => {
        setWarnLine(null);
        setSkippedSpaces(false);
        setActiveLine(6);
        if (cursor >= RAW_BUFFER.length) {
            appendTrace('End of buffer reached. Click Reset to replay.');
            return;
        }
        const ch = RAW_BUFFER[cursor];
        const label = ch === ' ' ? '[␣]' : ch === '\n' ? '[↵]' : ch;
        setCursor((c) => c + 1);
        setOutputText((prev) => prev + (ch === '\n' ? '' : ch));
        setGcount(1);
        appendTrace(`cin.get(ch) read raw byte '${label}' at index ${cursor} -> cout.put('${label}').`);
    };

    const handleGetlineAndWrite = () => {
        setWarnLine(null);
        setSkippedSpaces(false);
        setActiveLine(11);
        const fullLine = '  Hi C++';
        const sliced = fullLine.slice(0, writeN);
        setCursor(RAW_BUFFER.length);
        setOutputText(sliced);
        setGcount(9);
        appendTrace(
            `cin.getline(title, 15) preserved spaces -> cin.gcount() = 9; cout.write(title, ${writeN}) printed "${sliced}".`
        );
    };

    const handleResetRaw = () => {
        setCursor(0);
        setOutputText('');
        setGcount(0);
        setSkippedSpaces(false);
        setWarnLine(null);
        setActiveLine(6);
        appendTrace('Reset raw buffer to [␣][␣][H][i][␣][C][+][+][↵].');
    };

    // Tab 2 Formatting Computations
    const rawNum = 42;
    const baseValue =
        base === 'hex'
            ? rawNum.toString(16)
            : base === 'oct'
              ? rawNum.toString(8)
              : `${showPos ? '+' : ''}${rawNum}`;

    const paddedCells = (() => {
        const chars = baseValue.split('');
        if (chars.length >= width) return chars;
        const pads = Array.from({ length: width - chars.length }, () => fillChar);
        return align === 'left' ? [...chars, ...pads] : [...pads, ...chars];
    })();

    const iosFlagsList = [
        base === 'hex' ? 'ios::hex' : base === 'oct' ? 'ios::oct' : 'ios::dec',
        align === 'left' ? 'ios::left' : 'ios::right',
        ...(base === 'dec' && showPos ? ['ios::showpos'] : []),
    ].join(' | ');

    const iomanipChain = [
        `setw(${width})`,
        `setfill('${fillChar}')`,
        align,
        base,
        base === 'dec' ? (showPos ? 'showpos' : 'noshowpos') : null,
        '42',
    ]
        .filter(Boolean)
        .join(' << ');

    const handleStyleUpdate = (label) => {
        setWarnLine(null);
        setActiveLine(label.includes('iomanip') ? 13 : 9);
        appendTrace(`Updated ${label} -> live output "${paddedCells.join('')}".`);
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 6.8
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('unformatted')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'unformatted'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Binary className="w-3.5 h-3.5" />
                            1. Unformatted I/O (Raw Bytes &amp; Spaces)
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('formatted')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'formatted'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Sliders className="w-3.5 h-3.5" />
                            2. Formatted I/O (ios Flags &amp; &lt;iomanip&gt;)
                        </button>
                    </div>
                </div>
            </div>

            {/* Main 2-Column Interactive Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS Reference Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ formatted_unformatted_io.cpp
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

                    <div className="py-2.5 text-[11.5px] leading-relaxed font-mono overflow-x-auto flex-1">
                        {codeLines.map((line, index) => {
                            const lineNum = index + 1;
                            const isWarn = warnLine === lineNum;
                            const isActive = !isWarn && activeLine === lineNum;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isWarn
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
                        <span>Unformatted: Raw Char/Bytes</span>
                        <span className="text-[#2DD4BF]">Formatted: Type-Parsed + Styled</span>
                    </div>
                </div>

                {/* Right Column: Interactive Playground */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'unformatted' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <span className="font-mono text-xs font-bold">
                                    Raw Byte Stream Inspector (&quot;  Hi C++\n&quot;)
                                </span>
                                <span className="font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                    cin.gcount() = {gcount}
                                </span>
                            </div>

                            {/* Byte Cells */}
                            <div className="flex flex-wrap items-center gap-1.5 p-2.5 rounded-xl bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                {RAW_BUFFER.map((ch, idx) => {
                                    const consumed = idx < cursor;
                                    const isNext = idx === cursor;
                                    const isWhitespace = ch === ' ' || ch === '\n';
                                    const display = ch === ' ' ? '␣' : ch === '\n' ? '↵' : ch;
                                    return (
                                        <div
                                            key={`${idx}-${display}`}
                                            className={`w-9 h-11 rounded-lg border flex flex-col items-center justify-center font-mono transition-all ${
                                                consumed
                                                    ? 'opacity-40 border-slate-200 bg-slate-100 dark:border-[#1E2E33] dark:bg-[#111E22]'
                                                    : isNext
                                                      ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] ring-1 ring-[#047857]/30 dark:ring-[#2DD4BF]/30'
                                                      : isWhitespace
                                                        ? 'border-amber-200 bg-amber-50/70 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                        : 'border-[#E2E8F0] bg-[#FFFFFF] dark:border-[#1E2E33] dark:bg-[#111E22]'
                                            }`}
                                        >
                                            <span className="text-xs font-bold">{display}</span>
                                            <span className="text-[9px] text-[#475569] dark:text-[#94A3B8]">[{idx}]</span>
                                        </div>
                                    );
                                })}
                            </div>

                            {skippedSpaces && (
                                <div className="rounded-lg border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 flex items-start gap-2 text-[11px] text-rose-700 dark:text-rose-300">
                                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                                    <span>
                                        <code className="font-mono font-bold">cin &gt;&gt; word</code> skipped the leading <code className="font-mono">[␣][␣]</code> and stopped at the space before <code className="font-mono">C++</code>!
                                    </span>
                                </div>
                            )}

                            {/* Action Buttons */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleFormattedExtract}
                                        className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30 transition-colors"
                                    >
                                        cin &gt;&gt; word (Skips Spaces)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleUnformattedGet}
                                        className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] dark:hover:bg-[#2DD4BF]/25 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 transition-colors"
                                    >
                                        cin.get(ch) + cout.put(ch)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleGetlineAndWrite}
                                        className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                    >
                                        getline(title, 15) + write({writeN})
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleResetRaw}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] dark:border-[#1E2E33] hover:bg-slate-100 dark:hover:bg-[#18282D] transition-colors"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Reset
                                </button>
                            </div>

                            {/* cout.write N Control & Output Preview */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div className="flex items-center justify-between px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] text-xs font-mono">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">cout.write(title, N):</span>
                                    <div className="flex items-center gap-1.5">
                                        <button
                                            type="button"
                                            onClick={() => setWriteN((n) => Math.max(1, n - 1))}
                                            className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                        >
                                            -
                                        </button>
                                        <span className="w-5 text-center font-bold">{writeN}</span>
                                        <button
                                            type="button"
                                            onClick={() => setWriteN((n) => Math.min(8, n + 1))}
                                            className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between px-3 py-2 rounded-lg border border-[#A7F3D0] dark:border-[#2DD4BF]/30 bg-[#ECFDF5]/60 dark:bg-[#0B1416] font-mono text-xs">
                                    <span className="text-[#047857] dark:text-[#2DD4BF]">Output:</span>
                                    <span className="font-bold">
                                        &quot;{outputText.replace(/ /g, '␣') || '(empty)'}&quot;
                                    </span>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* Dual-Syntax Format Controls */}
                            <div className="flex flex-wrap items-center gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33] text-xs font-mono">
                                <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">width:</span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setWidth((w) => Math.max(4, w - 1));
                                            handleStyleUpdate('width');
                                        }}
                                        className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                    >
                                        -
                                    </button>
                                    <span className="w-4 text-center font-bold">{width}</span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setWidth((w) => Math.min(10, w + 1));
                                            handleStyleUpdate('width');
                                        }}
                                        className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                    >
                                        +
                                    </button>
                                </div>

                                <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">fill:</span>
                                    {[' ', '*', '0', '-'].map((fc) => (
                                        <button
                                            key={fc}
                                            type="button"
                                            onClick={() => {
                                                setFillChar(fc);
                                                handleStyleUpdate(`fill('${fc}')`);
                                            }}
                                            className={`px-1.5 py-0.5 rounded text-[11px] font-bold ${
                                                fillChar === fc
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-white dark:bg-[#111E22] text-slate-600 dark:text-slate-300'
                                            }`}
                                        >
                                            {fc === ' ' ? 'spc' : fc}
                                        </button>
                                    ))}
                                </div>

                                <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    {['left', 'right'].map((dir) => (
                                        <button
                                            key={dir}
                                            type="button"
                                            onClick={() => {
                                                setAlign(dir);
                                                handleStyleUpdate(`ios::${dir}`);
                                            }}
                                            className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                                                align === dir
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'text-slate-600 dark:text-slate-300'
                                            }`}
                                        >
                                            {dir}
                                        </button>
                                    ))}
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setShowPos((s) => !s);
                                        handleStyleUpdate('ios::showpos');
                                    }}
                                    className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                        showPos && base === 'dec'
                                            ? 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] dark:border-[#2DD4BF]/30'
                                            : 'bg-slate-50 text-slate-600 border-[#E2E8F0] dark:bg-[#0B1416] dark:text-slate-300 dark:border-[#1E2E33]'
                                    }`}
                                >
                                    showpos
                                </button>

                                <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    {['dec', 'hex', 'oct'].map((b) => (
                                        <button
                                            key={b}
                                            type="button"
                                            onClick={() => {
                                                setBase(b);
                                                handleStyleUpdate(`ios::${b}`);
                                            }}
                                            className={`px-1.5 py-0.5 rounded text-[11px] font-semibold ${
                                                base === b
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'text-slate-600 dark:text-slate-300'
                                            }`}
                                        >
                                            {b}
                                        </button>
                                    ))}
                                </div>
                            </div>

                            {/* Live Character-Box Output */}
                            <div className="flex flex-wrap items-center gap-1.5 p-2.5 rounded-xl bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33] font-mono">
                                {paddedCells.map((ch, idx) => {
                                    const isPad =
                                        ch === fillChar &&
                                        (align === 'left'
                                            ? idx >= baseValue.length
                                            : idx < paddedCells.length - baseValue.length);
                                    return (
                                        <span
                                            key={`cell-${idx}`}
                                            className={`w-7 h-8 rounded-lg flex items-center justify-center text-xs font-bold border ${
                                                isPad
                                                    ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                    : 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF]/30 dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF]'
                                            }`}
                                        >
                                            {ch === ' ' ? '·' : ch}
                                        </span>
                                    );
                                })}
                            </div>

                            {/* Equivalent Dual-Syntax Side-by-Side */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-[11px]">
                                <div className="rounded-lg border border-amber-200 bg-amber-50/70 dark:border-amber-400/30 dark:bg-amber-400/15 p-2.5 space-y-1">
                                    <div className="font-bold text-amber-900 dark:text-amber-300">
                                        Style A: ios Member Calls
                                    </div>
                                    <div className="text-amber-800 dark:text-amber-200">
                                        cout.width({width}); cout.fill(&apos;{fillChar}&apos;);
                                    </div>
                                    <div className="text-amber-800 dark:text-amber-200">
                                        cout.setf({iosFlagsList});
                                    </div>
                                    <div className="text-amber-800 dark:text-amber-200">cout &lt;&lt; 42;</div>
                                </div>

                                <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/30 dark:bg-[#0B1416] p-2.5 space-y-1">
                                    <div className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                        Style B: &lt;iomanip&gt; Manipulators
                                    </div>
                                    <div className="text-[#0F172A] dark:text-slate-200 break-all">
                                        cout &lt;&lt; {iomanipChain};
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Compact Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Feature</span>
                            <span className="col-span-4">Unformatted I/O</span>
                            <span className="col-span-4">Formatted I/O</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.dimension} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.dimension}
                                    </span>
                                    <span className="col-span-4 font-mono text-[10.5px] text-[#047857] dark:text-[#2DD4BF]">
                                        {row.unformatted}
                                    </span>
                                    <span className="col-span-4 text-[#475569] dark:text-[#94A3B8]">
                                        {row.formatted}
                                    </span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="px-3 pb-3">
                <div className="rounded-xl border border-slate-200 dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-200 dark:border-[#1E2E33]">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                            <Terminal className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                            &gt;_ C++ Module 6.8 Raw Stream &amp; Format Flag Trace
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

export default CppFormattedUnformattedIoVisualizer;
