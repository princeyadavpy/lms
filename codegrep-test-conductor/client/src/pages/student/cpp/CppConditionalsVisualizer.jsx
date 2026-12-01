import React, { useState } from 'react';
import {
    Copy,
    Check,
    Terminal,
    GitBranch,
    ToggleRight,
    CheckCircle2,
    XCircle,
    AlertTriangle,
    Layers
} from 'lucide-react';

// ─── Tab 1 Code: if / else if / else Ladder ───────────────────────────────────
const TAB1_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int main() {',
    '    int marks = 82;',
    '    if (marks >= 90) {',
    '        cout << "Grade A" << endl;',
    '    } else if (marks >= 75) {',
    '        cout << "Grade B" << endl;',
    '    } else if (marks >= 50) {',
    '        cout << "Grade C" << endl;',
    '    } else {',
    '        cout << "Try Again" << endl;',
    '    }',
    '    return 0;',
    '}'
];

// ─── Tab 2 Code: switch, break & Fall-Through ─────────────────────────────────
const TAB2_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int main() {',
    '    int choice = 2;',
    '    switch (choice) {',
    '        case 1: cout << "1: Tea" << endl; break;',
    '        case 2: cout << "2: Coffee" << endl; break;',
    '        case 3: cout << "3: Juice" << endl; break;',
    '        default: cout << "Invalid Button" << endl;',
    '    }',
    '    return 0;',
    '}'
];

const COMPARE_ROWS = [
    { feature: 'Best Used For', ifElse: 'Ranges & complex conditions (marks >= 75)', sw: 'Exact int / char menu values (case 1, 2)' },
    { feature: 'How It Checks', ifElse: 'Top-to-bottom until first true', sw: 'Jumps directly to matching case label' },
    { feature: 'Stopping Rule', ifElse: 'Exits automatically at closing }', sw: 'Needs break; (otherwise falls through!)' },
    { feature: 'Fallback Branch', ifElse: 'else { ... }', sw: 'default: ...' }
];

export default function CppConditionalsVisualizer() {
    const [activeTab, setActiveTab] = useState(1);

    // ─── Tab 1 State ──────────────────────────────────────────────────────────
    const [marks, setMarks] = useState(82);
    const [separateIfs, setSeparateIfs] = useState(false);

    // ─── Tab 2 State ──────────────────────────────────────────────────────────
    const [choice, setChoice] = useState(2);
    const [dropBreakCase2, setDropBreakCase2] = useState(false);

    // ─── Shared Copy & Log ────────────────────────────────────────────────────
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'Branch Trace ready: Drag the marks slider or press a Vending Machine button!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    // Tab 1 Gate Evaluation
    const gates = [
        { id: 'A', label: 'if (marks >= 90)', pass: marks >= 90, out: 'Grade A', lines: [6, 7] },
        { id: 'B', label: 'else if (marks >= 75)', pass: marks >= 75, out: 'Grade B', lines: [8, 9] },
        { id: 'C', label: 'else if (marks >= 50)', pass: marks >= 50, out: 'Grade C', lines: [10, 11] },
        { id: 'D', label: 'else', pass: true, out: 'Try Again', lines: [12, 13] }
    ];

    const winnerIdx = gates.findIndex((g) => g.pass);
    const ladderSkipped = 3 - winnerIdx;

    const separateIfOutputs = [];
    if (marks >= 90) separateIfOutputs.push('Grade A');
    if (marks >= 75) separateIfOutputs.push('Grade B');
    if (marks >= 50) separateIfOutputs.push('Grade C');
    if (separateIfOutputs.length === 0) separateIfOutputs.push('Try Again');

    // Tab 2 Switch Evaluation
    const isFallThrough = choice === 2 && dropBreakCase2;
    const switchOutput =
        choice === 1
            ? '1: Tea'
            : choice === 2
                ? dropBreakCase2
                    ? '2: Coffee  -->  3: Juice (FALL-THROUGH!)'
                    : '2: Coffee'
                : choice === 3
                    ? '3: Juice'
                    : 'Invalid Button';

    const displayedLines = (activeTab === 1 ? TAB1_LINES : TAB2_LINES).map((line, i) => {
        const lineNum = i + 1;
        if (activeTab === 1 && lineNum === 5) return `    int marks = ${marks};`;
        if (activeTab === 2 && lineNum === 5) return `    int choice = ${choice};`;
        if (activeTab === 2 && dropBreakCase2 && lineNum === 8) {
            return '        case 2: cout << "2: Coffee" << endl; // NO break;!';
        }
        return line;
    });

    const activeLines =
        activeTab === 1
            ? gates[winnerIdx].lines
            : choice === 1
                ? [7]
                : choice === 2
                    ? dropBreakCase2
                        ? [8, 9]
                        : [8]
                    : choice === 3
                        ? [9]
                        : [10];

    const footerBranch =
        activeTab === 1
            ? gates[winnerIdx].out
            : choice === 9
                ? 'default'
                : `case ${choice}${isFallThrough ? ' -> case 3' : ''}`;

    const footerSkipped =
        activeTab === 1 ? `${ladderSkipped} gate(s)` : isFallThrough ? '2 cases' : '3 cases';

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
                    MODULE 3.1
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-slate-200/80 shadow-xs dark:bg-[#0D181B] dark:border-[#1E2E33]">
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(1);
                            pushLog('Switched to 1. if / else if / else Ladder');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 1
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <GitBranch className="w-3.5 h-3.5" />
                        <span>1. if / else if / else Ladder</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(2);
                            pushLog('Switched to 2. switch, break & Fall-Through');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 2
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <ToggleRight className="w-3.5 h-3.5" />
                        <span>2. switch, break &amp; Fall-Through</span>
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
                                &gt;_ conditionals_lab.cpp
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
                            const isActive = activeLines.includes(lineNum);
                            const isFallLine = activeTab === 2 && isFallThrough && lineNum === 9;
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isFallLine
                                            ? 'bg-amber-500/20 border-l-2 border-amber-400 text-amber-200'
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
                            Branch Taken: <span className="text-[#2DD4BF] font-semibold">{footerBranch}</span>
                        </span>
                        <span className="text-slate-400">
                            Skipped: <span className="text-[#2DD4BF] font-semibold">{footerSkipped}</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Lab */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    {activeTab === 1 ? (
                        <>
                            {/* Marks Slider + Quick Presets */}
                            <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] space-y-2.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <label className="text-xs font-bold">
                                        marks = <span className="font-mono text-[#0F766E] dark:text-[#2DD4BF]">{marks}</span>
                                    </label>
                                    <div className="flex flex-wrap gap-1.5">
                                        {[
                                            { val: 95, tag: '95 (A)' },
                                            { val: 82, tag: '82 (B)' },
                                            { val: 60, tag: '60 (C)' },
                                            { val: 35, tag: '35 (Retry)' }
                                        ].map((btn) => (
                                            <button
                                                key={btn.val}
                                                type="button"
                                                onClick={() => {
                                                    setMarks(btn.val);
                                                    pushLog(`Set marks = ${btn.val}.`);
                                                }}
                                                className={`px-2.5 py-1 rounded-lg text-[11px] font-mono font-bold border ${
                                                    marks === btn.val
                                                        ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                        : 'bg-white dark:bg-[#111E22] border-[#CBD5E1] dark:border-[#263B42]'
                                                }`}
                                            >
                                                {btn.tag}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <input
                                    type="range"
                                    min={0}
                                    max={100}
                                    value={marks}
                                    onChange={(e) => setMarks(Number(e.target.value))}
                                    className="w-full accent-[#134E4A] dark:accent-[#2DD4BF]"
                                />
                            </div>

                            {/* Top-to-Bottom Gate Visualizer */}
                            <div className="space-y-2">
                                {gates.map((g, idx) => {
                                    const isWinner = idx === winnerIdx;
                                    const isFailed = idx < winnerIdx;
                                    return (
                                        <div
                                            key={g.id}
                                            className={`p-2.5 rounded-xl border flex flex-wrap items-center justify-between gap-2 text-xs transition-all ${
                                                isWinner
                                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF] dark:text-[#5EEAD4] font-bold'
                                                    : isFailed
                                                        ? 'bg-[#FFF1F2]/60 border-[#FECDD3] text-[#BE123C] dark:bg-rose-400/10 dark:border-rose-400/30 dark:text-rose-300'
                                                        : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] opacity-55'
                                            }`}
                                        >
                                            <span className="font-mono">{g.label}</span>
                                            <span className="inline-flex items-center gap-1 text-[11px]">
                                                {isWinner ? (
                                                    <>
                                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                                        TRUE ✓ — TAKEN (&quot;{g.out}&quot;)
                                                    </>
                                                ) : isFailed ? (
                                                    <>
                                                        <XCircle className="w-3.5 h-3.5" />
                                                        FALSE ✗ (Passed On)
                                                    </>
                                                ) : (
                                                    'SKIPPED (Ladder Exited Early)'
                                                )}
                                            </span>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Compare Separate if vs else if Toggle */}
                            <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] space-y-2">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold">
                                        Compare: Separate <code className="font-mono">if</code>s vs. <code className="font-mono">else if</code> Ladder
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSeparateIfs((s) => !s);
                                            pushLog(!separateIfs ? 'Showing Separate ifs: checks EVERY condition independently!' : 'Switched back to else if Ladder.');
                                        }}
                                        className={`px-3 py-1 rounded-lg text-[11px] font-semibold border ${
                                            separateIfs
                                                ? 'bg-[#FEF3C7] text-[#B45309] border-[#B45309] dark:bg-amber-400/20 dark:text-amber-300 dark:border-amber-400'
                                                : 'bg-white dark:bg-[#111E22] border-[#CBD5E1] dark:border-[#263B42]'
                                        }`}
                                    >
                                        {separateIfs ? 'Separate ifs [ON]' : 'Test Separate ifs'}
                                    </button>
                                </div>
                                <div className="font-mono text-xs">
                                    {separateIfs ? (
                                        <span className="text-[#B45309] dark:text-amber-300 font-bold">
                                            Separate ifs output: {separateIfOutputs.join(' + ')} (prints multiple!)
                                        </span>
                                    ) : (
                                        <span className="text-[#047857] dark:text-[#5EEAD4] font-bold">
                                            else if output: {gates[winnerIdx].out} (stops at first match!)
                                        </span>
                                    )}
                                </div>
                            </div>
                        </>
                    ) : (
                        <>
                            {/* Tab 2: Vending Machine Switchboard */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold">Vending Machine Switchboard (<code className="font-mono">switch (choice)</code>)</span>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setDropBreakCase2((b) => !b);
                                        pushLog(!dropBreakCase2 ? 'Removed break; on Case 2 — press Button 2 to see Fall-Through!' : 'Restored break; on Case 2.');
                                    }}
                                    className={`px-3 py-1 rounded-lg text-[11px] font-semibold border ${
                                        dropBreakCase2
                                            ? 'bg-rose-600 text-white border-rose-600'
                                            : 'bg-[#FEF3C7] text-[#B45309] border-[#FDE68A] dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30'
                                    }`}
                                >
                                    {dropBreakCase2 ? 'Restore break; on Case 2' : 'Remove break; on Case 2'}
                                </button>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                {[
                                    { val: 1, label: 'Button 1', item: 'Tea' },
                                    { val: 2, label: 'Button 2', item: 'Coffee' },
                                    { val: 3, label: 'Button 3', item: 'Juice' },
                                    { val: 9, label: 'Button 9', item: 'default' }
                                ].map((btn) => (
                                    <button
                                        key={btn.val}
                                        type="button"
                                        onClick={() => {
                                            setChoice(btn.val);
                                            pushLog(`Pressed choice = ${btn.val} -> ${btn.val === 2 && dropBreakCase2 ? 'FALL-THROUGH: Coffee + Juice!' : btn.item}`);
                                        }}
                                        className={`p-3 rounded-xl border text-center transition-all ${
                                            choice === btn.val
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        <div className="font-mono text-xs font-bold">{btn.label}</div>
                                        <div className="text-[11px] opacity-85 mt-0.5">{btn.item}</div>
                                    </button>
                                ))}
                            </div>

                            {isFallThrough && (
                                <div className="p-3 rounded-xl bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400/30 dark:text-amber-300 text-xs flex items-start gap-2">
                                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                                    <span>
                                        <strong>Fall-Through Trap!</strong> Without <code className="font-mono font-bold">break;</code>, C++ slides straight from <code className="font-mono">case 2</code> into <code className="font-mono">case 3</code>!
                                    </span>
                                </div>
                            )}

                            <div className="p-3 rounded-xl bg-[#0D181B] border border-[#1E2E33] font-mono text-xs text-[#2DD4BF]">
                                <span className="text-slate-400 mr-2">$ ./vending &rarr;</span>
                                {switchOutput}
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Compact if/else vs switch Quick-Reference Table */}
            <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2.5">
                    <Layers className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        if / else if vs. switch Quick-Reference
                    </h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                <th className="py-2 px-3 font-semibold">Feature</th>
                                <th className="py-2 px-3 font-semibold">if / else if / else</th>
                                <th className="py-2 px-3 font-semibold">switch</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                            {COMPARE_ROWS.map((r) => (
                                <tr key={r.feature} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                    <td className="py-1.5 px-3 font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">{r.feature}</td>
                                    <td className="py-1.5 px-3">{r.ifElse}</td>
                                    <td className="py-1.5 px-3 text-[#475569] dark:text-[#94A3B8]">{r.sw}</td>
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
                        &gt;_ C++ Module 3.1 Branch Execution Trace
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
