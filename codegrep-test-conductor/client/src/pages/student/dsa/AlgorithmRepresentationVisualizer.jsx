import React, { useEffect, useState } from 'react';
import {
    AlertTriangle,
    ArrowDown,
    Check,
    Copy,
    FileText,
    GitFork,
    Pause,
    Play,
    RotateCcw,
    SkipForward,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    flowchart: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    int num;',
        '    cin >> num;                        // Parallelogram: Input \'num\'',
        '    if (num % 2 == 0) {                // Diamond: Decision (Yes / No)',
        '        cout << "Even Number\\n";       // Parallelogram: True branch output',
        '    } else {',
        '        cout << "Odd Number\\n";        // Parallelogram: False branch output',
        '    }',
        '    return 0;                          // Oval: Stop',
        '}',
    ],
    pseudocode: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    int n = 4, sum = 0, i = 1;',
        '    while (i <= n) {                   // Loop until i > n',
        '        sum = sum + i;',
        '        i = i + 1;',
        '    }',
        '    cout << "Sum = " << sum << endl;',
        '    return 0;',
        '}',
    ],
};

const SHAPES = [
    { id: 'oval', label: 'Oval (Start / Stop)', rule: 'Marks entry (START) and exit (STOP) of the flowchart.' },
    { id: 'para', label: 'Parallelogram (Input / Output)', rule: 'Reads user input (READ) or prints output (PRINT).' },
    { id: 'rect', label: 'Rectangle (Process)', rule: 'Performs math, assignment, or variable updates.' },
    { id: 'diamond', label: 'Diamond (Decision)', rule: 'Tests a Yes / No condition with 2 outgoing arrows.' },
    { id: 'arrow', label: 'Flowline (Arrow)', rule: 'Shows exact direction of step-by-step execution.' },
];

const PSEUDOCODE_LINES = [
    { id: 0, text: 'BEGIN', cppLine: 4 },
    { id: 1, text: 'SET n = 4, sum = 0, i = 1', cppLine: 5 },
    { id: 2, text: 'WHILE i <= n DO', cppLine: 6 },
    { id: 3, text: '    sum = sum + i', cppLine: 7 },
    { id: 4, text: '    i = i + 1', cppLine: 8 },
    { id: 5, text: 'END WHILE', cppLine: 9 },
    { id: 6, text: 'PRINT "Sum = ", sum', cppLine: 10 },
    { id: 7, text: 'END', cppLine: 11 },
];

const QUICK_REF_ROWS = [
    {
        aspect: 'Format',
        flow: 'Standard geometric shapes & arrows',
        pseudo: 'Structured plain-English keywords',
    },
    {
        aspect: 'Best For',
        flow: 'Visualizing branches & small logic',
        pseudo: 'Designing complex algorithms & loops quickly',
    },
    {
        aspect: 'Syntax Rules',
        flow: '5 standard ISO shapes',
        pseudo: 'No strict C++/Python syntax — indentation & keywords only',
    },
    {
        aspect: 'Biggest Pitfall',
        flow: 'Crossing arrows / missing YES-NO labels',
        pseudo: 'Vague steps or missing END IF / END WHILE',
    },
];

export default function AlgorithmRepresentationVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('flowchart');
    const [copied, setCopied] = useState(false);

    // Tab 1 state: Flowchart
    const [num, setNum] = useState(8);
    const [flowStep, setFlowStep] = useState(0); // 0: start, 1: read, 2: diamond, 3: branch, 4: stop
    const [flowPlaying, setFlowPlaying] = useState(false);
    const [selectedShape, setSelectedShape] = useState(null);
    const [flowTrap, setFlowTrap] = useState(false);

    // Tab 2 state: Pseudocode
    const [pseudoLineIdx, setPseudoLineIdx] = useState(1);
    const [sumVal, setSumVal] = useState(0);
    const [iVal, setIVal] = useState(1);
    const [pseudoTrap, setPseudoTrap] = useState(false);

    // Console trace
    const [traceLogs, setTraceLogs] = useState([
        'Flowchart loaded with num = 8 (Even). Click Step Flowchart ▶ or Auto-Play!',
        'Oval -> Parallelogram -> Diamond -> Branch -> Oval.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
        if (onLog) onLog(msg);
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
        setFlowPlaying(false);
        setFlowTrap(false);
        setPseudoTrap(false);
        if (tab === 'flowchart') {
            appendTrace('Switched to Tab 1: Flowcharts (Visual Shapes & Paths).');
        } else {
            appendTrace('Switched to Tab 2: Pseudocode (Plain-English Logic).');
        }
    };

    const isEven = num % 2 === 0;

    // Tab 1 Auto-Play
    useEffect(() => {
        if (!flowPlaying || activeTab !== 'flowchart' || flowTrap) return undefined;
        if (flowStep >= 4) {
            const stopTimer = setTimeout(() => setFlowPlaying(false), 0);
            return () => clearTimeout(stopTimer);
        }
        const timer = setTimeout(() => {
            setFlowStep((s) => Math.min(4, s + 1));
        }, 700);
        return () => clearTimeout(timer);
    }, [flowPlaying, flowStep, activeTab, flowTrap]);

    const handleStepFlow = () => {
        setFlowTrap(false);
        const next = flowStep >= 4 ? 0 : flowStep + 1;
        setFlowStep(next);
        if (next === 0) appendTrace('Oval [START]: Entered main().');
        else if (next === 1) appendTrace(`Parallelogram [READ num]: Read num = ${num}.`);
        else if (next === 2) appendTrace(`Diamond [num % 2 == 0?]: ${num} % 2 == ${Math.abs(num % 2)} -> ${isEven ? 'YES' : 'NO'}.`);
        else if (next === 3) appendTrace(`Parallelogram [PRINT]: Output "${isEven ? 'Even Number' : 'Odd Number'}".`);
        else appendTrace('Oval [STOP]: Reached return 0; cleanly.');
    };

    const handleStepPseudo = () => {
        setPseudoTrap(false);
        if (pseudoLineIdx === 0) {
            setPseudoLineIdx(1);
            setSumVal(0);
            setIVal(1);
            appendTrace('Line 2: SET n = 4, sum = 0, i = 1.');
        } else if (pseudoLineIdx === 1 || pseudoLineIdx === 5) {
            setPseudoLineIdx(2);
            appendTrace(`Line 3: WHILE i (${iVal}) <= 4? -> ${iVal <= 4 ? 'TRUE (enter loop)' : 'FALSE (exit to PRINT)'}.`);
        } else if (pseudoLineIdx === 2) {
            if (iVal <= 4) {
                setPseudoLineIdx(3);
                const nextSum = sumVal + iVal;
                setSumVal(nextSum);
                appendTrace(`Line 4: sum = ${sumVal} + ${iVal} = ${nextSum}.`);
            } else {
                setPseudoLineIdx(6);
                appendTrace(`Line 7: PRINT "Sum = ", ${sumVal}.`);
            }
        } else if (pseudoLineIdx === 3) {
            setPseudoLineIdx(4);
            const nextI = iVal + 1;
            setIVal(nextI);
            appendTrace(`Line 5: i = ${iVal} + 1 = ${nextI}.`);
        } else if (pseudoLineIdx === 4) {
            setPseudoLineIdx(5);
            appendTrace('Line 6: END WHILE -> Loop back to WHILE condition.');
        } else if (pseudoLineIdx === 6) {
            setPseudoLineIdx(7);
            appendTrace('Line 8: END -> Algorithm finished.');
        } else {
            setPseudoLineIdx(1);
            setSumVal(0);
            setIVal(1);
            appendTrace('Restarted: SET n = 4, sum = 0, i = 1.');
        }
    };

    const activeCppLine =
        activeTab === 'flowchart'
            ? flowTrap
                ? null
                : [4, 6, 7, isEven ? 8 : 10, 12][flowStep]
            : pseudoTrap
              ? null
              : PSEUDOCODE_LINES[pseudoLineIdx]?.cppLine || 5;

    const errorLine = activeTab === 'flowchart' && flowTrap ? 7 : activeTab === 'pseudocode' && pseudoTrap ? 9 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 1.4
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('flowchart')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'flowchart'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <GitFork className="w-3.5 h-3.5" />
                            1. Flowcharts (Visual Shapes &amp; Paths)
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('pseudocode')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'pseudocode'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <FileText className="w-3.5 h-3.5" />
                            2. Pseudocode (Plain-English Logic)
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
                                &gt;_ pseudocode_flowchart.cpp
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
                            const isActive = !isError && activeCppLine === lineNum;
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
                        <span>Flowchart = Visual Diagram</span>
                        <span className="text-[#2DD4BF]">Pseudocode = Language-Free Steps</span>
                    </div>
                </div>

                {/* Right Column: Interactive Playground */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'flowchart' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* 5-Shape Legend Strip */}
                            <div className="flex flex-wrap items-center gap-1.5 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                {SHAPES.map((sh) => (
                                    <button
                                        key={sh.id}
                                        type="button"
                                        onClick={() => {
                                            setSelectedShape(sh.id);
                                            appendTrace(`${sh.label}: ${sh.rule}`);
                                        }}
                                        className={`px-2 py-1 rounded-lg text-[10.5px] font-semibold border transition-colors ${
                                            selectedShape === sh.id
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-slate-50 text-slate-700 border-[#E2E8F0] dark:bg-[#0B1416] dark:text-slate-300 dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {sh.label}
                                    </button>
                                ))}
                            </div>

                            {/* Input + Step Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">num =</span>
                                    {[8, 7].map((v) => (
                                        <button
                                            key={v}
                                            type="button"
                                            onClick={() => {
                                                setNum(v);
                                                setFlowStep(0);
                                            }}
                                            className={`px-2 py-1 rounded-md font-bold ${
                                                num === v
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 text-slate-700 dark:bg-[#0B1416] dark:text-slate-300'
                                            }`}
                                        >
                                            {v}
                                        </button>
                                    ))}
                                    <input
                                        type="number"
                                        value={num}
                                        onChange={(e) => {
                                            setNum(Number(e.target.value) || 0);
                                            setFlowStep(0);
                                        }}
                                        className="w-14 px-2 py-1 rounded-md bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33] text-center font-bold"
                                    />
                                </div>

                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleStepFlow}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <SkipForward className="w-3.5 h-3.5" />
                                        Step ({flowStep}/4)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setFlowTrap(false);
                                            if (flowStep >= 4) setFlowStep(0);
                                            setFlowPlaying((p) => !p);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#ECFDF5] text-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] border border-[#A7F3D0] dark:border-[#2DD4BF]/30"
                                    >
                                        {flowPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                        {flowPlaying ? 'Pause' : 'Auto-Play'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setFlowTrap((t) => !t);
                                            setFlowPlaying(false);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 border border-rose-200 dark:border-rose-400/30"
                                    >
                                        <AlertTriangle className="w-3 h-3" />
                                        Break Flowchart Rules
                                    </button>
                                </div>
                            </div>

                            {flowTrap && (
                                <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
                                    <strong>Flowchart Error:</strong> A Diamond decision MUST have TWO branches (YES &amp; NO), and every path must reach STOP!
                                </div>
                            )}

                            {/* Flowchart Visual Nodes */}
                            <div className="flex flex-col items-center gap-1.5 p-3 rounded-xl bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33] font-mono text-xs">
                                <div
                                    className={`px-5 py-1.5 rounded-full border font-bold ${
                                        flowStep === 0 || selectedShape === 'oval'
                                            ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                            : 'border-[#E2E8F0] bg-white dark:border-[#1E2E33] dark:bg-[#111E22]'
                                    }`}
                                >
                                    Oval: START
                                </div>
                                <ArrowDown className="w-3.5 h-3.5 text-slate-400" />
                                <div
                                    className={`px-4 py-1.5 -skew-x-12 border font-bold ${
                                        flowStep === 1 || selectedShape === 'para'
                                            ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                            : 'border-[#E2E8F0] bg-white dark:border-[#1E2E33] dark:bg-[#111E22]'
                                    }`}
                                >
                                    <span className="inline-block skew-x-12">Parallelogram: READ num ({num})</span>
                                </div>
                                <ArrowDown className="w-3.5 h-3.5 text-slate-400" />
                                <div
                                    className={`px-4 py-1.5 rounded-lg border font-bold ${
                                        flowStep === 2 || selectedShape === 'diamond'
                                            ? 'border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-400/40 dark:bg-amber-400/20 dark:text-amber-300'
                                            : 'border-[#E2E8F0] bg-white dark:border-[#1E2E33] dark:bg-[#111E22]'
                                    }`}
                                >
                                    Diamond: {num} % 2 == 0 ?
                                </div>
                                <div className="grid grid-cols-2 gap-3 w-full pt-1">
                                    <div
                                        className={`px-2 py-1.5 rounded-lg border text-center font-bold ${
                                            flowStep === 3 && isEven
                                                ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                : 'border-[#E2E8F0] bg-white dark:border-[#1E2E33] dark:bg-[#111E22] opacity-70'
                                        }`}
                                    >
                                        YES → PRINT &quot;Even&quot;
                                    </div>
                                    <div
                                        className={`px-2 py-1.5 rounded-lg border text-center font-bold ${
                                            flowStep === 3 && !isEven
                                                ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                : 'border-[#E2E8F0] bg-white dark:border-[#1E2E33] dark:bg-[#111E22] opacity-70'
                                        }`}
                                    >
                                        NO → PRINT &quot;Odd&quot;
                                    </div>
                                </div>
                                <ArrowDown className="w-3.5 h-3.5 text-slate-400" />
                                <div
                                    className={`px-5 py-1.5 rounded-full border font-bold ${
                                        flowStep === 4 || selectedShape === 'oval'
                                            ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                            : 'border-[#E2E8F0] bg-white dark:border-[#1E2E33] dark:bg-[#111E22]'
                                    }`}
                                >
                                    Oval: STOP
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* Controls + Live Variables */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleStepPseudo}
                                        className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <SkipForward className="w-3.5 h-3.5" />
                                        Step Next Line ▶
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setPseudoLineIdx(1);
                                            setSumVal(0);
                                            setIVal(1);
                                            setPseudoTrap(false);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                        Reset
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => setPseudoTrap((t) => !t)}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 border border-rose-200 dark:border-rose-400/30"
                                >
                                    <AlertTriangle className="w-3 h-3" />
                                    Why Indentation &amp; END WHILE?
                                </button>
                            </div>

                            {/* Live Variable Boxes */}
                            <div className="grid grid-cols-3 gap-2 font-mono text-xs text-center">
                                <div className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2">
                                    <div className="text-[10px] text-[#475569] dark:text-[#94A3B8]">n</div>
                                    <div className="font-bold">4</div>
                                </div>
                                <div className="rounded-lg border border-[#A7F3D0] dark:border-[#2DD4BF]/30 bg-[#ECFDF5]/60 dark:bg-[#0B1416] p-2">
                                    <div className="text-[10px] text-[#047857] dark:text-[#2DD4BF]">sum</div>
                                    <div className="font-bold text-[#047857] dark:text-[#2DD4BF]">{sumVal}</div>
                                </div>
                                <div className="rounded-lg border border-amber-200 dark:border-amber-400/30 bg-amber-50/70 dark:bg-amber-400/15 p-2">
                                    <div className="text-[10px] text-amber-900 dark:text-amber-300">i</div>
                                    <div className="font-bold text-amber-900 dark:text-amber-300">{iVal}</div>
                                </div>
                            </div>

                            {pseudoTrap && (
                                <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
                                    <strong>Ambiguity Trap:</strong> Without <code className="font-mono font-bold">END WHILE</code> and indentation, you can&apos;t tell whether <code className="font-mono">PRINT sum</code> runs 4 times inside the loop or once at the end!
                                </div>
                            )}

                            {/* Pseudocode Lines */}
                            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2.5 font-mono text-xs space-y-1">
                                {PSEUDOCODE_LINES.map((pl) => (
                                    <div
                                        key={pl.id}
                                        className={`px-2.5 py-1 rounded-md transition-colors ${
                                            pseudoLineIdx === pl.id
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] font-bold'
                                                : 'text-[#0F172A] dark:text-slate-300'
                                        }`}
                                    >
                                        <span className="opacity-50 mr-2">{pl.id + 1}.</span>
                                        <span className="whitespace-pre">{pl.text}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Compact Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Aspect</span>
                            <span className="col-span-4">Flowcharts</span>
                            <span className="col-span-5">Pseudocode</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.aspect} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.aspect}
                                    </span>
                                    <span className="col-span-4 text-[#047857] dark:text-[#2DD4BF]">
                                        {row.flow}
                                    </span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">
                                        {row.pseudo}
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
                            &gt;_ DSA Module 1.4 Flowchart Path &amp; Pseudocode Execution Trace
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
}
