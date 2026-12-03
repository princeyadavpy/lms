import React, { useState } from 'react';
import {
    Activity,
    AlertTriangle,
    ArrowRight,
    Check,
    Copy,
    FileText,
    GitBranch,
    Monitor,
    RotateCcw,
    ShieldCheck,
    Sparkles,
    Terminal,
    Type,
} from 'lucide-react';

const TAB_CODES = {
    hierarchy: [
        '#include <iostream>',
        '#include <fstream>',
        '#include <sstream>',
        'using namespace std;',
        '',
        'int main() {',
        '    // 1. Console Stream (<iostream>)',
        '    cout << "Screen Pipe" << endl;',
        '',
        '    // 2. File Stream (<fstream>)',
        '    ofstream fout("notes.txt");',
        '    fout << "Disk File Pipe" << endl;',
        '',
        '    // 3. String Stream (<sstream>)',
        '    stringstream ss("100 250");',
        '    int a, b;',
        '    ss >> a >> b;                  // Parses text into ints in RAM!',
        '    cout << (a + b) << endl;       // Prints 350',
        '    return 0;',
        '}',
    ],
    stateFlags: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    int age = 0;',
        '    cin >> age;                    // User types "abc" instead of 21!',
        '    if (cin.fail()) {              // Stream locks up! Future reads skipped!',
        '        cin.clear();               // 1. Reset error flags back to good()',
        '        cin.ignore(1000, \'\\n\');    // 2. Flush bad "abc\\n" from buffer!',
        '    }',
        '    cin >> age;                    // Now reads 21 cleanly!',
        '    return 0;',
        '}',
    ],
};

const STREAM_NODES = [
    {
        id: 'console',
        title: 'Console Stream',
        header: '<iostream>',
        classes: 'cin (istream) / cout (ostream)',
        chain: 'ios_base -> ios -> istream / ostream',
        target: 'Keyboard <-> Screen',
        payload: 'cout << "Screen Pipe"',
        line: 8,
        icon: Monitor,
    },
    {
        id: 'file',
        title: 'File Stream',
        header: '<fstream>',
        classes: 'ifstream / ofstream / fstream',
        chain: 'ios_base -> ios -> ostream -> ofstream',
        target: 'Program <-> notes.txt (Disk)',
        payload: 'fout << "Disk File Pipe"',
        line: 12,
        icon: FileText,
    },
    {
        id: 'string',
        title: 'String Stream',
        header: '<sstream>',
        classes: 'istringstream / ostringstream / stringstream',
        chain: 'ios_base -> ios -> iostream -> stringstream',
        target: 'Program <-> RAM ("100 250")',
        payload: 'ss >> a >> b  // a=100, b=250 -> 350',
        line: 17,
        icon: Type,
    },
];

const QUICK_REF_ROWS = [
    {
        category: 'Console (istream / ostream)',
        header: '<iostream>',
        purpose: 'cin and cout connect your program to keyboard input and terminal output.',
    },
    {
        category: 'File (ifstream / ofstream / fstream)',
        header: '<fstream>',
        purpose: 'Reads and writes persistent files on disk using the same >> and << operators.',
    },
    {
        category: 'String (stringstream)',
        header: '<sstream>',
        purpose: 'Treats an in-memory std::string as a stream for fast parsing and formatting.',
    },
    {
        category: 'Health Methods (good, fail, eof, clear)',
        header: '<iostream>',
        purpose: 'Check stream state; clear() + ignore() recover a locked stream after bad input.',
    },
];

const CppStreamClassesVisualizer = () => {
    const [activeTab, setActiveTab] = useState('hierarchy');
    const [copied, setCopied] = useState(false);
    const [activeLine, setActiveLine] = useState(8);
    const [errorLine, setErrorLine] = useState(null);

    // Tab 1 state: Stream Hierarchy
    const [selectedStream, setSelectedStream] = useState('console');

    // Tab 2 state: Stream State Flags
    const [age, setAge] = useState(0);
    const [inputBuffer, setInputBuffer] = useState('21\\n');
    const [flags, setFlags] = useState({
        good: true,
        eof: false,
        fail: false,
        bad: false,
    });

    // Console trace
    const [traceLogs, setTraceLogs] = useState([
        'Stream Hierarchy: ios_base -> ios -> istream/ostream/iostream.',
        'Selected Console Stream (<iostream>): cout << "Screen Pipe" flows to terminal.',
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
        setErrorLine(null);
        if (tab === 'hierarchy') {
            const node = STREAM_NODES.find((n) => n.id === selectedStream) || STREAM_NODES[0];
            setActiveLine(node.line);
            appendTrace('Switched to Tab 1: Stream Class Hierarchy (Console, File, String).');
        } else {
            setActiveLine(flags.fail ? null : 6);
            setErrorLine(flags.fail ? 7 : null);
            appendTrace('Switched to Tab 2: Stream State Flags (good, fail, eof & clear).');
        }
    };

    const handleSelectStream = (node) => {
        setSelectedStream(node.id);
        setErrorLine(null);
        setActiveLine(node.line);
        appendTrace(`${node.title} (${node.header}): ${node.chain} -> ${node.payload}.`);
    };

    // Tab 2 Handlers
    const handleFeedValid = () => {
        setErrorLine(null);
        setActiveLine(11);
        setAge(21);
        setInputBuffer('(empty)');
        setFlags({ good: true, eof: true, fail: false, bad: false });
        appendTrace('cin >> age read "21\\n" -> age = 21, good() = true, eof() = true, fail() = false.');
    };

    const handleFeedBad = () => {
        setActiveLine(null);
        setErrorLine(7);
        setInputBuffer('"abc\\n" (stuck!)');
        setFlags({ good: false, eof: false, fail: true, bad: false });
        appendTrace('User typed "abc\\n" into int age! failbit set -> fail() = true, good() = false. Stream is LOCKED!');
    };

    const handleTryReadAgain = () => {
        if (flags.fail) {
            setActiveLine(null);
            setErrorLine(7);
            appendTrace('SKIPPED cin >> age: failbit is true, so cin refuses all reads until cin.clear() is called!');
            return;
        }
        setErrorLine(null);
        setActiveLine(11);
        setAge(21);
        setInputBuffer('(empty)');
        setFlags({ good: true, eof: true, fail: false, bad: false });
        appendTrace('cin >> age succeeded! Stream is healthy (good() = true), read age = 21.');
    };

    const handleHealStream = () => {
        setErrorLine(null);
        setActiveLine(9);
        setInputBuffer('(flushed)');
        setFlags({ good: true, eof: false, fail: false, bad: false });
        appendTrace('cin.clear() reset failbit -> good() = true; cin.ignore(1000, "\\n") flushed "abc\\n"!');
    };

    const handleResetFlags = () => {
        setErrorLine(null);
        setActiveLine(6);
        setAge(0);
        setInputBuffer('21\\n');
        setFlags({ good: true, eof: false, fail: false, bad: false });
        appendTrace('Reset stream state: age = 0, good() = true, fail() = false.');
    };

    const activeNode = STREAM_NODES.find((n) => n.id === selectedStream) || STREAM_NODES[0];

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 6.7
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('hierarchy')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'hierarchy'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <GitBranch className="w-3.5 h-3.5" />
                            1. Stream Class Hierarchy (Console, File, String)
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('stateFlags')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'stateFlags'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Activity className="w-3.5 h-3.5" />
                            2. Stream State Flags (good, fail, eof &amp; clear)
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
                                &gt;_ stream_classes.cpp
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
                            const isError = errorLine === lineNum;
                            const isActive = !isError && activeLine === lineNum;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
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
                        <span>Base Class: std::ios</span>
                        <span className="text-[#2DD4BF]">Headers: &lt;iostream&gt;, &lt;fstream&gt;, &lt;sstream&gt;</span>
                    </div>
                </div>

                {/* Right Column: Interactive Playground */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'hierarchy' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* 3-Level Stream Family Tree */}
                            <div className="rounded-xl border border-amber-200 bg-amber-50/70 dark:border-amber-400/30 dark:bg-amber-400/15 p-2.5 flex flex-col gap-1.5 text-center font-mono">
                                <div className="flex items-center justify-center gap-2 text-[11px] text-amber-900 dark:text-amber-300">
                                    <span className="px-2 py-0.5 rounded bg-white/80 dark:bg-[#0B1416] border border-amber-200 dark:border-amber-400/30 font-bold">
                                        ios_base
                                    </span>
                                    <ArrowRight className="w-3 h-3" />
                                    <span className="px-2 py-0.5 rounded bg-white/80 dark:bg-[#0B1416] border border-amber-200 dark:border-amber-400/30 font-bold">
                                        ios
                                    </span>
                                    <ArrowRight className="w-3 h-3" />
                                    <span className="px-2 py-0.5 rounded bg-white/80 dark:bg-[#0B1416] border border-amber-200 dark:border-amber-400/30 font-bold">
                                        istream / ostream / iostream
                                    </span>
                                </div>
                                <div className="text-[11px] text-amber-800/90 dark:text-amber-200/90">
                                    Active Inheritance Chain: <span className="font-bold">{activeNode.chain}</span>
                                </div>
                            </div>

                            {/* 3 Interactive Destination Pipes */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                {STREAM_NODES.map((node) => {
                                    const Icon = node.icon;
                                    const isSelected = selectedStream === node.id;
                                    return (
                                        <button
                                            key={node.id}
                                            type="button"
                                            onClick={() => handleSelectStream(node)}
                                            className={`text-left rounded-xl border p-2.5 flex flex-col gap-1.5 transition-all ${
                                                isSelected
                                                    ? 'border-[#047857] bg-[#ECFDF5]/70 dark:border-[#2DD4BF] dark:bg-[#0B1416] ring-1 ring-[#047857]/30 dark:ring-[#2DD4BF]/30'
                                                    : 'border-[#E2E8F0] bg-slate-50/70 hover:bg-slate-100/70 dark:border-[#1E2E33] dark:bg-[#0B1416] dark:hover:bg-[#152429]'
                                            }`}
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                                    <Icon className="w-3.5 h-3.5" />
                                                    {node.title}
                                                </span>
                                                <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                                    {node.header}
                                                </span>
                                            </div>
                                            <div className="font-mono text-[10.5px] text-[#0F172A] dark:text-[#F8FAFC]">
                                                {node.classes}
                                            </div>
                                            <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                                {node.target}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* Active Pipe Flow Box */}
                            <div className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/30 dark:bg-[#0B1416] px-3 py-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                                <span className="text-[#047857] dark:text-[#2DD4BF] font-semibold">
                                    Active Pipe ({activeNode.title}):
                                </span>
                                <code className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                    {activeNode.payload}
                                </code>
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* 4-Flag Stream Health Dashboard */}
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono text-xs">
                                {[
                                    { key: 'good', label: 'good()', val: flags.good, tone: 'good' },
                                    { key: 'eof', label: 'eof()', val: flags.eof, tone: 'amber' },
                                    { key: 'fail', label: 'fail()', val: flags.fail, tone: 'rose' },
                                    { key: 'bad', label: 'bad()', val: flags.bad, tone: 'rose' },
                                ].map((f) => {
                                    const activeClass =
                                        f.tone === 'good'
                                            ? 'border-[#A7F3D0] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF]/30 dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF]'
                                            : f.tone === 'amber'
                                              ? 'border-amber-200 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                              : 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300';
                                    return (
                                        <div
                                            key={f.key}
                                            className={`rounded-lg border px-2.5 py-2 flex items-center justify-between ${
                                                f.val
                                                    ? activeClass
                                                    : 'border-[#E2E8F0] bg-slate-50 text-[#475569] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#94A3B8]'
                                            }`}
                                        >
                                            <span className="font-bold">{f.label}</span>
                                            <span>{f.val ? 'true' : 'false'}</span>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Live Variable + Input Buffer Status */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                                <div className="flex items-center justify-between px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416]">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">int age =</span>
                                    <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">{age}</span>
                                </div>
                                <div className="flex items-center justify-between px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416]">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">stdin buffer:</span>
                                    <span
                                        className={`font-bold ${
                                            flags.fail ? 'text-rose-600 dark:text-rose-300' : ''
                                        }`}
                                    >
                                        {inputBuffer}
                                    </span>
                                </div>
                            </div>

                            {flags.fail && (
                                <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300">
                                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                                    <span>
                                        <strong>Stream Locked!</strong> Because <code className="font-mono">failbit</code> is set, every future <code className="font-mono">cin &gt;&gt; age</code> is skipped until you call <code className="font-mono font-bold">cin.clear()</code> + <code className="font-mono font-bold">cin.ignore()</code>.
                                    </span>
                                </div>
                            )}

                            {/* Action Buttons */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleFeedValid}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                    >
                                        <ShieldCheck className="w-3.5 h-3.5" />
                                        Feed Valid: &quot;21\n&quot;
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleFeedBad}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30 transition-colors"
                                    >
                                        <AlertTriangle className="w-3.5 h-3.5" />
                                        Feed Bad: &quot;abc\n&quot;
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleTryReadAgain}
                                        className="px-2.5 py-1.5 rounded-lg text-[11px] font-semibold border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 hover:bg-slate-100 dark:bg-[#0B1416] dark:hover:bg-[#18282D] transition-colors"
                                    >
                                        Try cin &gt;&gt; age again
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleHealStream}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] dark:hover:bg-[#2DD4BF]/25 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 transition-colors"
                                    >
                                        <Sparkles className="w-3.5 h-3.5" />
                                        Heal: clear() + ignore()
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleResetFlags}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] dark:border-[#1E2E33] hover:bg-slate-100 dark:hover:bg-[#18282D] transition-colors"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Reset
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Compact Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-5">Stream / Health Method</span>
                            <span className="col-span-2">Header</span>
                            <span className="col-span-5">Purpose</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.category} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-5 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.category}
                                    </span>
                                    <code className="col-span-2 font-mono text-[10.5px] text-[#047857] dark:text-[#2DD4BF]">
                                        {row.header}
                                    </code>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">
                                        {row.purpose}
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
                            &gt;_ C++ Module 6.7 Stream Pipeline &amp; State Flag Trace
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

export default CppStreamClassesVisualizer;
