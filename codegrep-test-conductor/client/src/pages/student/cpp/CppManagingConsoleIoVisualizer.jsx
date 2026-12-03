import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Keyboard,
    RotateCcw,
    SlidersHorizontal,
    Sparkles,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    unformatted: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    char ch = cin.get();              // Reads 1 single char (even a space \' \'!)',
        '    cout.put(ch);                     // Prints 1 single char',
        '',
        '    char line[20];',
        '    cin.getline(line, 20);            // Reads spaces safely up to 19 chars + \'\\0\'',
        '    cout.write(line, 5);              // Prints exact first 5 characters!',
        '    return 0;',
        '}',
    ],
    formatted: [
        '#include <iostream>',
        '#include <iomanip>',
        'using namespace std;',
        '',
        'int main() {',
        '    double price = 42.5678;',
        '    cout << left << setw(8) << setfill(\'.\') << "Item"',
        '         << right << setw(8) << fixed << setprecision(2) << price << endl;',
        '    cout << 99 << endl;               // setw(8) reset! setfill/fixed still stick!',
        '    return 0;',
        '}',
    ],
};

const STREAM_CHARS = ['C', '+', '+', ' ', 'I', 'O', '\\n'];

const QUICK_REF_ROWS = [
    {
        item: 'cin.get() / cout.put()',
        header: '<iostream>',
        rule: 'Reads or prints 1 raw character at a time, including spaces and newlines.',
    },
    {
        item: 'cin.getline(buf, n) / cout.write(buf, n)',
        header: '<iostream>',
        rule: 'Reads a full line (with spaces) up to n-1 chars; write() outputs exact n bytes.',
    },
    {
        item: 'setw(n)  (Non-Sticky!)',
        header: '<iomanip>',
        rule: 'Sets minimum field width ONLY for the very next output item, then resets to 0.',
    },
    {
        item: 'setfill(c)  (Sticky)',
        header: '<iomanip>',
        rule: 'Sets padding character for unused setw() slots; stays active until changed.',
    },
    {
        item: 'fixed + setprecision(n)  (Sticky)',
        header: '<iomanip>',
        rule: 'Locks decimal notation so setprecision(n) controls exact digits after the decimal.',
    },
];

const CppManagingConsoleIoVisualizer = () => {
    const [activeTab, setActiveTab] = useState('unformatted');
    const [copied, setCopied] = useState(false);
    const [activeLine, setActiveLine] = useState(5);
    const [amberLine, setAmberLine] = useState(null);

    // Tab 1 state: Unformatted Stream Conveyor
    const [cursor, setCursor] = useState(0);
    const [capturedStr, setCapturedStr] = useState('');
    const [writeCount, setWriteCount] = useState(5);
    const [trapLeftover, setTrapLeftover] = useState(false);

    // Tab 2 state: Formatted <iomanip> Studio
    const [width, setWidth] = useState(8);
    const [fillChar, setFillChar] = useState('.');
    const [alignMode, setAlignMode] = useState('right'); // 'left' | 'right'
    const [isFixed, setIsFixed] = useState(true);
    const [precision, setPrecision] = useState(2);
    const [showSetwGotcha, setShowSetwGotcha] = useState(false);

    // Console trace
    const [traceLogs, setTraceLogs] = useState([
        'stdin buffer loaded with 7 tokens: ["C", "+", "+", " ", "I", "O", "\\n"].',
        'Ready: test cin >> str (stops at space) vs. cin.get() / cin.getline().',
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
        setAmberLine(null);
        if (tab === 'unformatted') {
            setActiveLine(5);
            appendTrace('Switched to Tab 1: Unformatted I/O (cin.get, cout.put, cin.getline, cout.write).');
        } else {
            setActiveLine(7);
            appendTrace('Switched to Tab 2: Formatted I/O (<iomanip> Studio).');
        }
    };

    // Tab 1 Handlers
    const handleCinExtractionTrap = () => {
        setAmberLine(5);
        setActiveLine(null);
        setCursor(3); // stops right before ' '
        setCapturedStr('C++');
        setTrapLeftover(true);
        appendTrace('cin >> str stopped at whitespace \' \'! Read "C++", leaving " IO\\n" stuck in stdin.');
    };

    const handleCinGetChar = () => {
        setAmberLine(null);
        setTrapLeftover(false);
        setActiveLine(5);
        if (cursor >= STREAM_CHARS.length) {
            appendTrace('stdin buffer is empty (EOF). Click Reset Buffer to replay.');
            return;
        }
        const ch = STREAM_CHARS[cursor];
        const nextCursor = cursor + 1;
        setCursor(nextCursor);
        const printed = ch === '\\n' ? '' : ch;
        setCapturedStr((prev) => prev + printed);
        appendTrace(`cin.get(ch) consumed '${ch}' (index ${cursor}) -> cout.put('${ch}').`);
    };

    const handleCinGetline = () => {
        setAmberLine(null);
        setTrapLeftover(false);
        setActiveLine(9);
        const rawLine = 'C++ IO';
        const sliced = rawLine.slice(0, writeCount);
        setCursor(STREAM_CHARS.length);
        setCapturedStr(sliced);
        appendTrace(
            `cin.getline(line, 20) consumed full line "C++ IO" including space; cout.write(line, ${writeCount}) printed "${sliced}".`
        );
    };

    const handleResetBuffer = () => {
        setCursor(0);
        setCapturedStr('');
        setTrapLeftover(false);
        setAmberLine(null);
        setActiveLine(5);
        appendTrace('Reset stdin keyboard buffer to ["C", "+", "+", " ", "I", "O", "\\n"].');
    };

    // Tab 2 Formatting Helpers
    const samplePrice = 42.5678;
    const formattedPriceStr = isFixed
        ? samplePrice.toFixed(precision)
        : samplePrice.toPrecision(precision);

    const padToCells = (text, targetWidth, fill, align) => {
        const chars = text.split('');
        if (chars.length >= targetWidth) return chars;
        const padCount = targetWidth - chars.length;
        const pads = Array.from({ length: padCount }, () => fill);
        return align === 'left' ? [...chars, ...pads] : [...pads, ...chars];
    };

    const labelCells = padToCells('Item', width, fillChar, 'left');
    const priceCells = padToCells(formattedPriceStr, width, fillChar, alignMode);

    const handleToggleGotcha = () => {
        const next = !showSetwGotcha;
        setShowSetwGotcha(next);
        if (next) {
            setActiveLine(null);
            setAmberLine(9);
            appendTrace(
                `Gotcha active: setw(${width}) reset after printing price, so "99" prints in 2 cells (not ${width}), while setfill('${fillChar}') & ${isFixed ? 'fixed' : 'defaultfloat'} stick!`
            );
        } else {
            setAmberLine(null);
            setActiveLine(8);
            appendTrace('Hid second cout << 99; preview.');
        }
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 6.6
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
                            <Keyboard className="w-3.5 h-3.5" />
                            1. Unformatted I/O (get, put, getline)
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
                            <SlidersHorizontal className="w-3.5 h-3.5" />
                            2. Formatted I/O (&lt;iomanip&gt; Studio)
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
                                &gt;_ console_io.cpp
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
                            const isAmber = amberLine === lineNum;
                            const isActive = !isAmber && activeLine === lineNum;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isAmber
                                            ? {
                                                  backgroundColor: 'rgba(251, 191, 36, 0.16)',
                                                  borderLeft: '3px solid #FBBF24',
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
                        <span>Headers: &lt;iostream&gt;, &lt;iomanip&gt;</span>
                        <span className="text-[#2DD4BF]">Stream Classes: istream &amp; ostream</span>
                    </div>
                </div>

                {/* Right Column: Interactive Playground */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'unformatted' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* Keyboard Stream Conveyor */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <span className="font-mono text-xs font-bold">
                                    Keyboard Input Buffer (stdin)
                                </span>
                                <span className="font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                    Cursor: {cursor}/{STREAM_CHARS.length}
                                </span>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5 p-2.5 rounded-xl bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                {STREAM_CHARS.map((ch, idx) => {
                                    const consumed = idx < cursor;
                                    const isNext = idx === cursor;
                                    const isSpaceOrNl = ch === ' ' || ch === '\\n';
                                    return (
                                        <div
                                            key={`${idx}-${ch}`}
                                            className={`w-10 h-11 rounded-lg border flex flex-col items-center justify-center font-mono transition-all ${
                                                consumed
                                                    ? 'opacity-40 border-slate-200 bg-slate-100 dark:border-[#1E2E33] dark:bg-[#111E22]'
                                                    : isNext
                                                      ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] ring-1 ring-[#047857]/30 dark:ring-[#2DD4BF]/30'
                                                      : isSpaceOrNl
                                                        ? 'border-amber-200 bg-amber-50/70 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                        : 'border-[#E2E8F0] bg-[#FFFFFF] dark:border-[#1E2E33] dark:bg-[#111E22]'
                                            }`}
                                        >
                                            <span className="text-xs font-bold">
                                                {ch === ' ' ? "' '" : ch}
                                            </span>
                                            <span className="text-[9px] text-[#475569] dark:text-[#94A3B8]">
                                                [{idx}]
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>

                            {trapLeftover && (
                                <div className="rounded-lg border border-amber-200 bg-amber-50/80 dark:border-amber-400/30 dark:bg-amber-400/15 px-3 py-2 flex items-start gap-2 text-[11px] text-amber-900 dark:text-amber-300">
                                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                                    <span>
                                        <code className="font-mono font-bold">cin &gt;&gt; str</code> stopped at the space! <code className="font-mono">&quot; IO\n&quot;</code> is still stuck in the keyboard buffer.
                                    </span>
                                </div>
                            )}

                            {/* Action Buttons + cout.write(line, N) */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleCinExtractionTrap}
                                        className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-amber-100 text-amber-900 hover:bg-amber-200 dark:bg-amber-400/15 dark:text-amber-300 dark:hover:bg-amber-400/25 border border-amber-200 dark:border-amber-400/30 transition-colors"
                                    >
                                        cin &gt;&gt; str (Trap)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleCinGetChar}
                                        className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] dark:hover:bg-[#2DD4BF]/25 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 transition-colors"
                                    >
                                        cin.get() + cout.put()
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleCinGetline}
                                        className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                    >
                                        getline(line, 20) + write({writeCount})
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleResetBuffer}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] dark:border-[#1E2E33] hover:bg-slate-100 dark:hover:bg-[#18282D] transition-colors"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Reset
                                </button>
                            </div>

                            {/* cout.write N Control & Output Preview */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                <div className="flex items-center justify-between px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] text-xs font-mono">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">cout.write(line, N):</span>
                                    <div className="flex items-center gap-1.5">
                                        <button
                                            type="button"
                                            onClick={() => setWriteCount((n) => Math.max(1, n - 1))}
                                            className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                        >
                                            -
                                        </button>
                                        <span className="w-5 text-center font-bold">{writeCount}</span>
                                        <button
                                            type="button"
                                            onClick={() => setWriteCount((n) => Math.min(6, n + 1))}
                                            className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div className="flex items-center justify-between px-3 py-2 rounded-lg border border-[#A7F3D0] dark:border-[#2DD4BF]/30 bg-[#ECFDF5]/60 dark:bg-[#0B1416] font-mono text-xs">
                                    <span className="text-[#047857] dark:text-[#2DD4BF]">cout Output:</span>
                                    <span className="font-bold">
                                        &quot;{capturedStr || '(empty)'}&quot;
                                    </span>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* Manipulator Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                                    {/* setw */}
                                    <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        <span className="text-[#475569] dark:text-[#94A3B8]">setw:</span>
                                        <button
                                            type="button"
                                            onClick={() => setWidth((w) => Math.max(4, w - 1))}
                                            className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                        >
                                            -
                                        </button>
                                        <span className="w-5 text-center font-bold">{width}</span>
                                        <button
                                            type="button"
                                            onClick={() => setWidth((w) => Math.min(12, w + 1))}
                                            className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                        >
                                            +
                                        </button>
                                    </div>

                                    {/* setfill */}
                                    <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        <span className="text-[#475569] dark:text-[#94A3B8]">fill:</span>
                                        {[' ', '.', '*', '0'].map((fc) => (
                                            <button
                                                key={fc}
                                                type="button"
                                                onClick={() => setFillChar(fc)}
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

                                    {/* left / right */}
                                    <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        {['left', 'right'].map((dir) => (
                                            <button
                                                key={dir}
                                                type="button"
                                                onClick={() => setAlignMode(dir)}
                                                className={`px-2 py-0.5 rounded text-[11px] font-semibold ${
                                                    alignMode === dir
                                                        ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                        : 'text-slate-600 dark:text-slate-300'
                                                }`}
                                            >
                                                {dir}
                                            </button>
                                        ))}
                                    </div>

                                    {/* fixed + setprecision */}
                                    <button
                                        type="button"
                                        onClick={() => setIsFixed((f) => !f)}
                                        className={`px-2 py-1 rounded-lg text-[11px] font-semibold border ${
                                            isFixed
                                                ? 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] dark:border-[#2DD4BF]/30'
                                                : 'bg-slate-50 text-slate-600 border-[#E2E8F0] dark:bg-[#0B1416] dark:text-slate-300 dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {isFixed ? 'fixed: ON' : 'fixed: OFF'}
                                    </button>

                                    <div className="flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        <span className="text-[#475569] dark:text-[#94A3B8]">prec:</span>
                                        <button
                                            type="button"
                                            onClick={() => setPrecision((p) => Math.max(1, p - 1))}
                                            className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                        >
                                            -
                                        </button>
                                        <span className="w-4 text-center font-bold">{precision}</span>
                                        <button
                                            type="button"
                                            onClick={() => setPrecision((p) => Math.min(5, p + 1))}
                                            className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Live Character-Cell Grid */}
                            <div className="space-y-2">
                                <div className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                    Line 1: <code className="text-[#0F172A] dark:text-[#F8FAFC]">left &lt;&lt; setw({width}) &lt;&lt; &quot;Item&quot;</code> + <code className="text-[#0F172A] dark:text-[#F8FAFC]">{alignMode} &lt;&lt; setw({width}) &lt;&lt; {formattedPriceStr}</code>
                                </div>
                                <div className="flex flex-wrap items-center gap-1 p-2.5 rounded-xl bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33] font-mono">
                                    {labelCells.map((ch, i) => {
                                        const isPad = i >= 4;
                                        return (
                                            <span
                                                key={`lbl-${i}`}
                                                className={`w-6 h-7 rounded flex items-center justify-center text-xs font-bold border ${
                                                    isPad
                                                        ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                        : 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF]/30 dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF]'
                                                }`}
                                            >
                                                {ch === ' ' ? '·' : ch}
                                            </span>
                                        );
                                    })}
                                    <span className="mx-1 text-slate-400">|</span>
                                    {priceCells.map((ch, i) => {
                                        const isPad = ch === fillChar && (alignMode === 'right' ? i < priceCells.length - formattedPriceStr.length : i >= formattedPriceStr.length);
                                        return (
                                            <span
                                                key={`prc-${i}`}
                                                className={`w-6 h-7 rounded flex items-center justify-center text-xs font-bold border ${
                                                    isPad
                                                        ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                        : 'border-[#E2E8F0] bg-white text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#111E22] dark:text-[#F8FAFC]'
                                                }`}
                                            >
                                                {ch === ' ' ? '·' : ch}
                                            </span>
                                        );
                                    })}
                                </div>
                            </div>

                            {/* 1-Click setw() Reset Gotcha */}
                            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0B1416] p-2.5">
                                <button
                                    type="button"
                                    onClick={handleToggleGotcha}
                                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                        showSetwGotcha
                                            ? 'bg-amber-500 text-white dark:bg-amber-400/25 dark:text-amber-300 border border-amber-400/40'
                                            : 'bg-amber-100 text-amber-900 hover:bg-amber-200 dark:bg-amber-400/15 dark:text-amber-300 dark:hover:bg-amber-400/25 border border-amber-200 dark:border-amber-400/30'
                                    }`}
                                >
                                    <Sparkles className="w-3.5 h-3.5" />
                                    {showSetwGotcha
                                        ? 'Hide Gotcha Preview'
                                        : 'Notice: setw() Resets After ONE Output, While setfill/fixed Stick!'}
                                </button>

                                {showSetwGotcha && (
                                    <div className="flex items-center gap-1.5 font-mono text-xs">
                                        <span className="text-[#475569] dark:text-[#94A3B8]">cout &lt;&lt; 99; →</span>
                                        <span className="w-6 h-7 rounded flex items-center justify-center font-bold border border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-400/30 dark:bg-rose-400/15 dark:text-rose-300">
                                            9
                                        </span>
                                        <span className="w-6 h-7 rounded flex items-center justify-center font-bold border border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-400/30 dark:bg-rose-400/15 dark:text-rose-300">
                                            9
                                        </span>
                                        <span className="text-[11px] text-rose-600 dark:text-rose-300">
                                            (No {width}-cell pad!)
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>
                    )}

                    {/* Compact Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-5">Function / Manipulator</span>
                            <span className="col-span-2">Header</span>
                            <span className="col-span-5">Behavior</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.item} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <code className="col-span-5 font-mono font-semibold text-[#047857] dark:text-[#2DD4BF]">
                                        {row.item}
                                    </code>
                                    <code className="col-span-2 font-mono text-[10.5px] text-[#475569] dark:text-[#94A3B8]">
                                        {row.header}
                                    </code>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">
                                        {row.rule}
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
                            &gt;_ C++ Module 6.6 Input Buffer &amp; Formatted Cell Trace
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

export default CppManagingConsoleIoVisualizer;
