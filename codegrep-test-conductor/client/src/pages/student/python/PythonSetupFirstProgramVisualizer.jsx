import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    FileCode,
    Monitor,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    setup: [
        '# Step 1: Download Python 3 from python.org',
        '# Step 2: Check [x] "Add python.exe to PATH"!',
        '# Step 3: Verify in Terminal:',
        'python --version    # Python 3.13.x',
        '',
        '# Step 4: Run your saved script in VS Code:',
        'python first_program.py',
    ],
    repl: [
        '# Mode A: Interactive REPL (>>> Scratchpad)',
        '>>> 10 + 25',
        '35',
        '>>> "Hi " * 3',
        "'Hi Hi Hi '",
        '',
        '# Mode B: Saved Script (first_program.py)',
        'print("Saved recipe — run anytime!")',
    ],
    first: [
        '# My very first Python program! (Ignored by Python)',
        'name = "Anshul"',
        'print("Hello,", name, "!")',
        'print("2 + 3 =", 2 + 3)',
    ],
};

const QUICK_REF_ROWS = [
    { item: 'python.org Installer', detail: 'Official Python 3 installer for Windows / macOS' },
    { item: 'Add python.exe to PATH', detail: 'Lets Terminal find `python` from any folder' },
    { item: 'python --version', detail: 'Verifies Python 3 is installed & on PATH' },
    { item: 'REPL (>>>) vs .py File', detail: '>>> = quick scratchpad; .py = saved reusable script' },
    { item: 'VS Code + Python Ext', detail: 'Syntax colors, autocomplete & 1-click ▶ Run button' },
];

export default function PythonSetupFirstProgramVisualizer() {
    const [activeTab, setActiveTab] = useState('setup'); // 'setup' | 'repl' | 'first'
    const [copied, setCopied] = useState(false);

    // Tab 1: Setup & PATH
    const [osName, setOsName] = useState('Windows');
    const [addToPath, setAddToPath] = useState(true);

    // Tab 2: REPL vs Script
    const [replMode, setReplMode] = useState('repl'); // 'repl' | 'script'
    const [replOutput, setReplOutput] = useState('Click any >>> command to test Interactive REPL!');

    // Tab 3: First Program Builder
    const [userName, setUserName] = useState('Anshul');
    const [step, setStep] = useState(0); // 0..4
    const [quotesTrap, setQuotesTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Setup Checklist ready! Toggle [x] Add python.exe to PATH to see why it matters!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const codeLines =
        activeTab === 'first'
            ? [
                  '# My very first Python program!',
                  `name = "${userName || 'Anshul'}"`,
                  'print("Hello,", name, "!")',
                  'print("2 + 3 =", 2 + 3)',
              ]
            : TAB_CODES[activeTab];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const advanceFirstStep = () => {
        setQuotesTrap(false);
        if (step >= 4) {
            setStep(0);
            appendTrace('Reset First Program stepper.');
            return;
        }
        const next = step + 1;
        setStep(next);
        if (next === 1) appendTrace('Line 1 (# comment): Ignored by Python — note for humans!');
        if (next === 2) appendTrace(`Line 2: Stored name = "${userName || 'Anshul'}" in RAM.`);
        if (next === 3) appendTrace(`Line 3: Output -> Hello, ${userName || 'Anshul'} !`);
        if (next === 4) appendTrace('Line 4: Output -> 2 + 3 = 5');
    };

    const activeLine =
        quotesTrap
            ? 3
            : activeTab === 'setup'
            ? 4
            : activeTab === 'first' && step > 0
            ? step
            : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Pill Bar (3 Pills) */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 1.4
                    </span>
                    {[
                        { id: 'setup', label: '1. 3-Step Installation & PATH Checklist', icon: <Monitor className="w-3.5 h-3.5" /> },
                        { id: 'repl', label: '2. Interactive REPL (>>>) vs. Script (.py)', icon: <Terminal className="w-3.5 h-3.5" /> },
                        { id: 'first', label: '3. Build & Run Your First Program', icon: <FileCode className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setQuotesTrap(false);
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
                {/* Left Column: macOS Code */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ first_program.py</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B1416] text-[#2DD4BF] border border-[#1E2E33]">
                                Python 3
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
                            const isError = (quotesTrap || (activeTab === 'setup' && !addToPath)) && lineNum === activeLine;
                            const isActive = !isError && lineNum === activeLine;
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
                    {activeTab === 'setup' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex items-center gap-1.5 text-xs font-mono">
                                    {['Windows', 'macOS', 'Linux'].map((os) => (
                                        <button
                                            key={os}
                                            type="button"
                                            onClick={() => {
                                                setOsName(os);
                                                appendTrace(`Selected ${os} setup steps.`);
                                            }}
                                            className={`px-2.5 py-1 rounded border ${
                                                osName === os
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] font-bold'
                                                    : 'border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {os}
                                        </button>
                                    ))}
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !addToPath;
                                        setAddToPath(next);
                                        appendTrace(
                                            next
                                                ? '[x] Add python.exe to PATH ON -> `python --version` prints Python 3.13.x!'
                                                : "[ ] Add python.exe to PATH OFF -> `'python' is not recognized` error!"
                                        );
                                    }}
                                    className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold ${
                                        addToPath
                                            ? 'bg-[#ECFDF5] text-[#047857] border border-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                            : 'bg-rose-100 text-rose-800 border border-rose-400 dark:bg-rose-400/15 dark:text-rose-300'
                                    }`}
                                >
                                    {addToPath ? '[x] Add python.exe to PATH' : '[ ] Add python.exe to PATH (OFF!)'}
                                </button>
                            </div>

                            <div className="space-y-1.5 text-xs font-mono mb-2.5">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] px-3 py-1.5">
                                    1. Download:{' '}
                                    <b>
                                        {osName === 'Windows'
                                            ? 'python.org Windows Installer'
                                            : osName === 'macOS'
                                            ? 'python.org macOS pkg / brew install python3'
                                            : 'sudo apt install python3'}
                                    </b>
                                </div>
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] px-3 py-1.5">
                                    2. IDE: <b>VS Code + Official Microsoft Python Extension</b>
                                </div>
                            </div>

                            <div
                                className={`rounded-lg border p-2.5 text-xs font-mono font-bold ${
                                    addToPath
                                        ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                        : 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300'
                                }`}
                            >
                                $ python --version →{' '}
                                {addToPath
                                    ? 'Python 3.13.1 (Ready!)'
                                    : "'python' is not recognized! (Check 'Add to PATH' during install!)"}
                            </div>
                        </div>
                    )}

                    {activeTab === 'repl' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="inline-flex rounded-lg p-0.5 bg-slate-100 dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] text-xs font-mono">
                                    <button
                                        type="button"
                                        onClick={() => setReplMode('repl')}
                                        className={`px-2.5 py-1 rounded ${
                                            replMode === 'repl'
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] font-bold'
                                                : 'text-slate-600 dark:text-slate-300'
                                        }`}
                                    >
                                        Interactive REPL (&gt;&gt;&gt;)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setReplMode('script')}
                                        className={`px-2.5 py-1 rounded ${
                                            replMode === 'script'
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] font-bold'
                                                : 'text-slate-600 dark:text-slate-300'
                                        }`}
                                    >
                                        Saved Script (.py)
                                    </button>
                                </div>
                            </div>

                            {replMode === 'repl' ? (
                                <>
                                    <div className="flex flex-wrap gap-1.5 mb-2.5 font-mono text-xs">
                                        {[
                                            { cmd: '>>> 10 + 25', out: '35' },
                                            { cmd: '>>> "Hi " * 3', out: "'Hi Hi Hi '" },
                                            { cmd: '>>> exit()', out: 'Closed REPL (forgets scratchpad!)' },
                                        ].map((c) => (
                                            <button
                                                key={c.cmd}
                                                type="button"
                                                onClick={() => {
                                                    setReplOutput(`${c.cmd}\n${c.out}`);
                                                    appendTrace(`REPL: ${c.cmd} -> ${c.out}`);
                                                }}
                                                className="px-2.5 py-1 rounded-lg bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] font-semibold"
                                            >
                                                {c.cmd}
                                            </button>
                                        ))}
                                    </div>
                                    <pre className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0D181B] p-2.5 text-xs font-mono">
                                        {replOutput}
                                    </pre>
                                </>
                            ) : (
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5 text-xs font-mono">
                                    <b>$ python first_program.py</b>
                                    <div className="mt-1">Runs all saved lines top-to-bottom — keeps your code forever!</div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'first' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <input
                                    type="text"
                                    value={userName}
                                    onChange={(e) => setUserName(e.target.value)}
                                    placeholder="Your name"
                                    className="px-2.5 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] text-xs font-mono w-28"
                                />
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={advanceFirstStep}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3 h-3" /> {step >= 4 ? 'Reset' : `Step (${step}/4)`}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setQuotesTrap(true);
                                            appendTrace(
                                                "TRAP: `print(Hello)` without quotes -> NameError: name 'Hello' is not defined!"
                                            );
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-100 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300"
                                    >
                                        <AlertTriangle className="w-3.5 h-3.5" /> Missing Quotes Trap
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setStep(0);
                                            setQuotesTrap(false);
                                        }}
                                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-xs border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3 h-3" />
                                    </button>
                                </div>
                            </div>

                            {quotesTrap ? (
                                <div className="rounded-lg border border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-400/15 dark:text-rose-300 p-2.5 text-xs font-mono">
                                    <b>NameError:</b> name &apos;Hello&apos; is not defined! Text strings MUST be wrapped in quotes:{' '}
                                    <code>print(&quot;Hello&quot;)</code>.
                                </div>
                            ) : (
                                <div className="rounded-lg border border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-2.5 text-xs font-mono">
                                    {step === 0 && 'Click "Step (0/4)" to run line-by-line!'}
                                    {step === 1 && '# Comment line: Ignored by Python — note for humans!'}
                                    {step === 2 && `Stored name = "${userName || 'Anshul'}"`}
                                    {step === 3 && `Output: Hello, ${userName || 'Anshul'} !`}
                                    {step === 4 && `Output: Hello, ${userName || 'Anshul'} !  |  2 + 3 = 5`}
                                </div>
                            )}
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Setup Step</th>
                                    <th className="px-3 py-1.5 font-semibold">Why It Matters</th>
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
