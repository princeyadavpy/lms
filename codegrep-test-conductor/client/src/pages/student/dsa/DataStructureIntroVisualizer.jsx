import React, { useEffect, useState } from 'react';
import {
    AlertTriangle,
    Boxes,
    Check,
    Copy,
    ListOrdered,
    Play,
    Pause,
    RotateCcw,
    SkipForward,
    Terminal,
    Zap,
} from 'lucide-react';

const TAB_CODES = {
    structures: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'int main() {',
        '    // Organized Data Structure: Contiguous Array Slots',
        '    int shelf[6] = {10, 22, 35, 48, 60, 75};',
        '',
        '    int target = 60;',
        '    int index = 4;                         // Direct O(1) index jump!',
        '    cout << "Found " << shelf[index] << " at slot " << index << endl;',
        '    return 0;',
        '}',
    ],
    algorithms: [
        '#include <iostream>',
        'using namespace std;',
        '',
        '// Valid Algorithm: Find Maximum of 3 Numbers',
        'int findMax(int a, int b, int c) {     // 1. Input: 3 integers',
        '    int best = a;                      // 2. Definite, clear steps',
        '    if (b > best) best = b;',
        '    if (c > best) best = c;',
        '    return best;                       // 3. Finiteness + 4. Output!',
        '}',
    ],
};

const SHELF_VALUES = [10, 22, 35, 48, 60, 75];
const MESSY_ORDER = [3, 0, 5, 2, 4, 1];

const CHECKLIST_RULES = [
    { id: 'input', label: '1. Input', detail: '3 integers (a, b, c)' },
    { id: 'definite', label: '2. Definiteness', detail: 'Zero ambiguity' },
    { id: 'finite', label: '3. Finiteness', detail: 'Stops in <= 4 steps' },
    { id: 'effective', label: '4. Effectiveness', detail: 'Basic comparisons' },
    { id: 'output', label: '5. Output', detail: 'Returns best' },
];

const QUICK_REF_ROWS = [
    {
        dimension: 'Role',
        ds: 'Organizes & stores data in memory',
        algo: 'Step-by-step instructions to process data',
    },
    {
        dimension: 'Real-Life Analogy',
        ds: 'Bookshelf / Contact List',
        algo: 'Cooking Recipe / GPS Directions',
    },
    {
        dimension: 'Examples',
        ds: 'Array, Stack, Queue, Tree, Graph',
        algo: 'Binary Search, Quick Sort, Dijkstra',
    },
    {
        dimension: 'Core Equation',
        ds: 'Program = Data Structure',
        algo: '+ Algorithm',
    },
];

export default function DataStructureIntroVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('structures');
    const [copied, setCopied] = useState(false);
    const [activeLine, setActiveLine] = useState(9);
    const [errorLine, setErrorLine] = useState(null);

    // Tab 1 state: Messy Pile vs Organized Structure
    const [targetVal, setTargetVal] = useState(60);
    const [storageMode, setStorageMode] = useState('indexed'); // 'pile' | 'indexed' | 'halving'
    const [checkedIndices, setCheckedIndices] = useState([4]);
    const [foundSlot, setFoundSlot] = useState(4);
    const [stepCount, setStepCount] = useState(1);

    // Tab 2 state: Algorithm Tracer + 2 Traps
    const [inputs, setInputs] = useState({ a: 14, b: 42, c: 27 });
    const [algoStep, setAlgoStep] = useState(0); // 0..4
    const [isPlaying, setIsPlaying] = useState(false);
    const [trapMode, setTrapMode] = useState(null); // null | 'infinite' | 'vague'

    // Console trace
    const [traceLogs, setTraceLogs] = useState([
        'Loaded shelf[6] = {10, 22, 35, 48, 60, 75}.',
        'Indexed Array Jump: shelf[4] found target 60 in 1 single step!',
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
        setErrorLine(null);
        setTrapMode(null);
        setIsPlaying(false);
        if (tab === 'structures') {
            setActiveLine(9);
            appendTrace('Switched to Tab 1: Data Structures (Organizing Data).');
        } else {
            setActiveLine(5);
            appendTrace('Switched to Tab 2: Algorithms (Step-by-Step Recipe).');
        }
    };

    // Tab 1 Race Runner
    const runRace = (mode, target = targetVal) => {
        setStorageMode(mode);
        setTargetVal(target);
        setErrorLine(null);
        const trueIdx = SHELF_VALUES.indexOf(target);

        if (mode === 'indexed') {
            setActiveLine(9);
            setCheckedIndices([trueIdx]);
            setFoundSlot(trueIdx);
            setStepCount(1);
            appendTrace(`Indexed Array Shelf: Jumped directly to shelf[${trueIdx}] == ${target} in 1 step (O(1))!`);
            return;
        }

        if (mode === 'pile') {
            setActiveLine(8);
            const visited = [];
            for (const idx of MESSY_ORDER) {
                visited.push(idx);
                if (idx === trueIdx) break;
            }
            setCheckedIndices(visited);
            setFoundSlot(trueIdx);
            setStepCount(visited.length);
            appendTrace(
                `Messy Unsorted Pile: Checked ${visited.length} random boxes [${visited.map((i) => `#${i}`).join(' -> ')}] to find ${target}.`
            );
            return;
        }

        // Sorted Array + Halving
        setActiveLine(10);
        let lo = 0;
        let hi = SHELF_VALUES.length - 1;
        const visited = [];
        while (lo <= hi) {
            const mid = Math.floor((lo + hi) / 2);
            visited.push(mid);
            if (SHELF_VALUES[mid] === target) break;
            if (SHELF_VALUES[mid] < target) lo = mid + 1;
            else hi = mid - 1;
        }
        setCheckedIndices(visited);
        setFoundSlot(trueIdx);
        setStepCount(visited.length);
        appendTrace(
            `Sorted Array + Halving: Found ${target} at slot ${trueIdx} in ${visited.length} step(s) [${visited.map((i) => `mid=${i}`).join(' -> ')}].`
        );
    };

    // Tab 2 Auto-Play
    useEffect(() => {
        if (!isPlaying || activeTab !== 'algorithms' || trapMode) return undefined;
        if (algoStep >= 4) {
            const stopTimer = setTimeout(() => setIsPlaying(false), 0);
            return () => clearTimeout(stopTimer);
        }
        const timer = setTimeout(() => {
            setAlgoStep((s) => Math.min(4, s + 1));
        }, 700);
        return () => clearTimeout(timer);
    }, [isPlaying, algoStep, activeTab, trapMode]);

    const currentBest = (() => {
        let best = inputs.a;
        if (algoStep >= 2 && inputs.b > best) best = inputs.b;
        if (algoStep >= 3 && inputs.c > best) best = inputs.c;
        return best;
    })();

    const algoLineMap = [5, 6, 7, 8, 9];
    const computedActiveLine = activeTab === 'algorithms' && !trapMode ? algoLineMap[algoStep] : activeLine;

    const handleStepAlgo = () => {
        setTrapMode(null);
        setErrorLine(null);
        const next = algoStep >= 4 ? 1 : algoStep + 1;
        setAlgoStep(next);
        if (next === 1) appendTrace(`Step 1: int best = a (${inputs.a}).`);
        else if (next === 2) appendTrace(`Step 2: Checked if (b > best): ${inputs.b} > ${inputs.a}?`);
        else if (next === 3) appendTrace(`Step 3: Checked if (c > best): ${inputs.c}?`);
        else appendTrace(`Step 4: Returned best = ${currentBest} (Finite + Definite Output!).`);
    };

    const handleTriggerTrap = (mode) => {
        setIsPlaying(false);
        if (trapMode === mode) {
            setTrapMode(null);
            setErrorLine(null);
            appendTrace('Cleared broken-algorithm trap.');
            return;
        }
        setTrapMode(mode);
        if (mode === 'infinite') {
            setErrorLine(9);
            appendTrace('BROKEN FINITENESS: while(true) {} never terminates — NOT a valid algorithm!');
        } else {
            setErrorLine(6);
            appendTrace('BROKEN DEFINITENESS: "Add \'some\' salt / Pick \'any\' number" is ambiguous — a computer cannot guess!');
        }
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 1.1
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('structures')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'structures'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Boxes className="w-3.5 h-3.5" />
                            1. Data Structures (Organizing Data)
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('algorithms')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'algorithms'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <ListOrdered className="w-3.5 h-3.5" />
                            2. Algorithms (Step-by-Step Recipe)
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
                                &gt;_ intro_dsa.cpp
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
                            const isActive = !isError && computedActiveLine === lineNum;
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
                        <span>Data Structure = How Data Is Stored</span>
                        <span className="text-[#2DD4BF]">Algorithm = Steps to Solve It</span>
                    </div>
                </div>

                {/* Right Column: Interactive Playground */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'structures' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* Target Picker */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">Target:</span>
                                    {SHELF_VALUES.map((val) => (
                                        <button
                                            key={val}
                                            type="button"
                                            onClick={() => runRace(storageMode, val)}
                                            className={`px-2 py-1 rounded-md font-bold transition-colors ${
                                                targetVal === val
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#0B1416] dark:text-slate-300'
                                            }`}
                                        >
                                            {val}
                                        </button>
                                    ))}
                                </div>
                                <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-[#ECFDF5] text-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF]">
                                    Steps: {stepCount}
                                </span>
                            </div>

                            {/* 3 Playable Storage Modes */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                <button
                                    type="button"
                                    onClick={() => runRace('pile')}
                                    className={`px-2.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                                        storageMode === 'pile'
                                            ? 'bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-400/20 dark:text-amber-300 dark:border-amber-400/40'
                                            : 'bg-slate-50 text-slate-700 border-[#E2E8F0] dark:bg-[#0B1416] dark:text-slate-300 dark:border-[#1E2E33]'
                                    }`}
                                >
                                    1. Messy Unsorted Pile
                                </button>
                                <button
                                    type="button"
                                    onClick={() => runRace('indexed')}
                                    className={`px-2.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                                        storageMode === 'indexed'
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-slate-50 text-slate-700 border-[#E2E8F0] dark:bg-[#0B1416] dark:text-slate-300 dark:border-[#1E2E33]'
                                    }`}
                                >
                                    2. Indexed Array (shelf[i])
                                </button>
                                <button
                                    type="button"
                                    onClick={() => runRace('halving')}
                                    className={`px-2.5 py-2 rounded-xl text-xs font-semibold border transition-colors ${
                                        storageMode === 'halving'
                                            ? 'bg-[#ECFDF5] text-[#047857] border-[#A7F3D0] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] dark:border-[#2DD4BF]/30'
                                            : 'bg-slate-50 text-slate-700 border-[#E2E8F0] dark:bg-[#0B1416] dark:text-slate-300 dark:border-[#1E2E33]'
                                    }`}
                                >
                                    3. Sorted + Halving
                                </button>
                            </div>

                            {/* Visual Slots */}
                            <div className="grid grid-cols-3 sm:grid-cols-6 gap-2 font-mono">
                                {SHELF_VALUES.map((val, idx) => {
                                    const isFound = idx === foundSlot;
                                    const wasChecked = checkedIndices.includes(idx);
                                    return (
                                        <div
                                            key={val}
                                            className={`rounded-xl border p-2.5 text-center transition-all ${
                                                isFound
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] ring-1 ring-[#047857]/30 dark:ring-[#2DD4BF]/30'
                                                    : wasChecked
                                                      ? 'border-amber-300 bg-amber-50/70 text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                      : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                            }`}
                                        >
                                            <div className="text-[10px] text-[#475569] dark:text-[#94A3B8]">
                                                slot [{idx}]
                                            </div>
                                            <div className="text-sm font-bold mt-0.5">{val}</div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* Inputs + Stepper */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
                                    {['a', 'b', 'c'].map((k) => (
                                        <label
                                            key={k}
                                            className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]"
                                        >
                                            <span className="text-[#475569] dark:text-[#94A3B8]">{k}=</span>
                                            <input
                                                type="number"
                                                value={inputs[k]}
                                                onChange={(e) =>
                                                    setInputs((prev) => ({
                                                        ...prev,
                                                        [k]: Number(e.target.value) || 0,
                                                    }))
                                                }
                                                className="w-12 bg-transparent text-center font-bold focus:outline-none"
                                            />
                                        </label>
                                    ))}
                                </div>

                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleStepAlgo}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                    >
                                        <SkipForward className="w-3.5 h-3.5" />
                                        Step ({algoStep}/4)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setTrapMode(null);
                                            setErrorLine(null);
                                            if (algoStep >= 4) setAlgoStep(0);
                                            setIsPlaying((p) => !p);
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#ECFDF5] text-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] border border-[#A7F3D0] dark:border-[#2DD4BF]/30"
                                    >
                                        {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                        {isPlaying ? 'Pause' : 'Auto-Play'}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setIsPlaying(false);
                                            setAlgoStep(0);
                                            setTrapMode(null);
                                            setErrorLine(null);
                                        }}
                                        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                            </div>

                            {/* 5 Algorithm Checklist Badges */}
                            <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 text-[11px]">
                                {CHECKLIST_RULES.map((rule) => {
                                    const isBroken =
                                        (trapMode === 'infinite' && rule.id === 'finite') ||
                                        (trapMode === 'vague' && rule.id === 'definite');
                                    return (
                                        <div
                                            key={rule.id}
                                            className={`rounded-lg border p-2 transition-colors ${
                                                isBroken
                                                    ? 'border-rose-300 bg-rose-50 text-rose-700 dark:border-rose-400/40 dark:bg-rose-400/15 dark:text-rose-300'
                                                    : 'border-[#A7F3D0] bg-[#ECFDF5]/50 text-[#047857] dark:border-[#2DD4BF]/30 dark:bg-[#0B1416] dark:text-[#2DD4BF]'
                                            }`}
                                        >
                                            <div className="font-bold">{rule.label}</div>
                                            <div className="text-[10px] opacity-85">{rule.detail}</div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* Live best variable + 2 Traps */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="font-mono text-xs px-3 py-1.5 rounded-lg bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    best = <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">{currentBest}</span>
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => handleTriggerTrap('infinite')}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 border border-rose-200 dark:border-rose-400/30"
                                    >
                                        <AlertTriangle className="w-3 h-3" />
                                        Break Finiteness (while(true))
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleTriggerTrap('vague')}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 border border-rose-200 dark:border-rose-400/30"
                                    >
                                        <AlertTriangle className="w-3 h-3" />
                                        Break Definiteness (Vague Step)
                                    </button>
                                </div>
                            </div>

                            {trapMode && (
                                <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300">
                                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                                    <span>
                                        {trapMode === 'infinite'
                                            ? 'Error: Never terminates — NOT a valid algorithm! Every algorithm must finish in finite steps.'
                                            : 'Error: Vague instruction ("Add some salt / Pick any number") — a computer cannot guess!'}
                                    </span>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Compact Data Structure vs Algorithm Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Aspect</span>
                            <span className="col-span-4">Data Structure</span>
                            <span className="col-span-5">Algorithm</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.dimension} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.dimension}
                                    </span>
                                    <span className="col-span-4 text-[#047857] dark:text-[#2DD4BF]">
                                        {row.ds}
                                    </span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">
                                        {row.algo}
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
                            &gt;_ DSA Module 1.1 Operations &amp; Step Counter Trace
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
