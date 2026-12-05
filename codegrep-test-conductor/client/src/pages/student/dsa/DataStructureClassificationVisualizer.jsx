import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Boxes,
    Check,
    Copy,
    Cpu,
    GitBranch,
    Layers,
    Plus,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    primitive: [
        '#include <iostream>',
        '#include <vector>',
        'using namespace std;',
        '',
        'int main() {',
        '    // 1. PRIMITIVE: Holds ONLY ONE raw value in RAM',
        '    int age = 21;              // 4 bytes',
        '    char grade = \'A\';          // 1 byte',
        '    bool passed = true;        // 1 byte',
        '',
        '    // 2. NON-PRIMITIVE: Built from primitives to hold MANY values',
        '    int scores[3] = {88, 92, 95};          // Homogeneous (same type)',
        '    vector<int> dynamicList = {10, 20};    // Dynamic non-primitive',
        '    return 0;',
        '}',
    ],
    linear: [
        '// LINEAR (1-by-1 Sequence): Array, Stack, Queue, Linked List',
        'int linearTrain[4] = {10, 20, 30, 40}; // Neighbor-to-neighbor (1 level)',
        '',
        '// NON-LINEAR (Branching Levels / Webs): Tree & Graph',
        'struct TreeNode {',
        '    int data;',
        '    TreeNode* left;                    // Branches to 2 children!',
        '    TreeNode* right;',
        '};',
    ],
};

const PRIMITIVE_ITEMS = [
    {
        id: 'int',
        name: 'int (4 B)',
        category: 'Primitive · Atomic (Cannot Split)',
        bytes: ['B0', 'B1', 'B2', 'B3'],
        value: 'age = 21',
        line: 7,
        isPrimitive: true,
    },
    {
        id: 'float',
        name: 'float (4 B)',
        category: 'Primitive · Atomic (Cannot Split)',
        bytes: ['B0', 'B1', 'B2', 'B3'],
        value: 'gpa = 3.9f',
        line: 7,
        isPrimitive: true,
    },
    {
        id: 'char',
        name: 'char (1 B)',
        category: 'Primitive · Atomic (Cannot Split)',
        bytes: ['\'A\''],
        value: "grade = 'A'",
        line: 8,
        isPrimitive: true,
    },
    {
        id: 'bool',
        name: 'bool (1 B)',
        category: 'Primitive · Atomic (Cannot Split)',
        bytes: ['0x01'],
        value: 'passed = true',
        line: 9,
        isPrimitive: true,
    },
    {
        id: 'array',
        name: 'Array (3 x 4 B = 12 B)',
        category: 'Non-Primitive · Composite (Has Elements)',
        bytes: ['88 (4B)', '92 (4B)', '95 (4B)'],
        value: 'scores[3] = {88, 92, 95}',
        line: 12,
        isPrimitive: false,
    },
    {
        id: 'struct',
        name: 'Struct / Object (Mixed)',
        category: 'Non-Primitive · Composite (Has Elements)',
        bytes: ['id: int (4B)', 'grade: char (1B)', 'ok: bool (1B)'],
        value: 'struct Student { int id; char grade; bool ok; }',
        line: 13,
        isPrimitive: false,
    },
];

const LINEAR_STRUCTURES = [
    {
        id: 'array',
        name: 'Array',
        topology: 'Linear (Single Level)',
        growth: 'Static (Fixed Size at Compile Time — int arr[4])',
        typeKind: 'Homogeneous (Same Type)',
        nodes: ['10', '20', '30', '40'],
        isLinear: true,
        line: 2,
    },
    {
        id: 'linkedList',
        name: 'Linked List',
        topology: 'Linear (Single Level)',
        growth: 'Dynamic (Grows/Shrinks on Heap at Runtime)',
        typeKind: 'Homogeneous Nodes (data + next*)',
        nodes: ['10*', '20*', '30*', '40*'],
        isLinear: true,
        line: 2,
    },
    {
        id: 'stack',
        name: 'Stack',
        topology: 'Linear (Single Level · LIFO)',
        growth: 'Static (Array) or Dynamic (List)',
        typeKind: 'Homogeneous Elements',
        nodes: ['10', '20', '30', '40 (Top)'],
        isLinear: true,
        line: 2,
    },
    {
        id: 'queue',
        name: 'Queue',
        topology: 'Linear (Single Level · FIFO)',
        growth: 'Static (Circular Array) or Dynamic (List)',
        typeKind: 'Homogeneous Elements',
        nodes: ['10 (Front)', '20', '30', '40 (Rear)'],
        isLinear: true,
        line: 2,
    },
    {
        id: 'tree',
        name: 'Tree',
        topology: 'Non-Linear (Hierarchical Levels)',
        growth: 'Dynamic (Grows/Shrinks on Heap at Runtime)',
        typeKind: 'Composite Nodes (data, left*, right*)',
        nodes: ['Root(50)', 'L(25)', 'R(75)'],
        isLinear: false,
        line: 7,
    },
    {
        id: 'graph',
        name: 'Graph',
        topology: 'Non-Linear (Network Web)',
        growth: 'Dynamic (Vertices & Edges Added at Runtime)',
        typeKind: 'Composite Adjacency Lists / Matrix',
        nodes: ['A <-> B', 'B <-> C', 'A <-> C'],
        isLinear: false,
        line: 7,
    },
];

const QUICK_REF_ROWS = [
    {
        category: 'Primitive',
        meaning: 'Holds 1 atomic raw value',
        growth: 'Fixed size (1B–8B)',
        traversal: 'Direct read',
        examples: 'int, char, float, bool',
    },
    {
        category: 'Linear (Static)',
        meaning: '1-by-1 sequence, fixed slots',
        growth: 'Static (compile-time)',
        traversal: 'Single pass index',
        examples: 'int arr[4], static Stack',
    },
    {
        category: 'Linear (Dynamic)',
        meaning: '1-by-1 sequence via pointers',
        growth: 'Dynamic (Heap runtime)',
        traversal: 'Follow next* pointer',
        examples: 'Linked List, vector<int>',
    },
    {
        category: 'Non-Linear',
        meaning: 'Branching hierarchy or network',
        growth: 'Dynamic (Heap runtime)',
        traversal: 'Multi-path (BFS / DFS)',
        examples: 'Tree, BST, Graph, Trie',
    },
];

export default function DataStructureClassificationVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('primitive');
    const [copied, setCopied] = useState(false);
    const [activeLine, setActiveLine] = useState(7);
    const [errorLine, setErrorLine] = useState(null);

    // Tab 1 state
    const [selectedPrimId, setSelectedPrimId] = useState('int');
    const [primTrap, setPrimTrap] = useState(false);

    // Tab 2 state
    const [selectedStructId, setSelectedStructId] = useState('array');
    const [pulseIdx, setPulseIdx] = useState(0);
    const [growthTest, setGrowthTest] = useState(null); // null | 'tested'

    const [traceLogs, setTraceLogs] = useState([
        'Primitive int age = 21 occupies 4 contiguous bytes (atomic single value).',
        'Click any Primitive/Non-Primitive card or run the {10, 20, 30} trap.',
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
        setPrimTrap(false);
        setGrowthTest(null);
        if (tab === 'primitive') {
            setActiveLine(7);
            appendTrace('Switched to Tab 1: Primitive vs. Non-Primitive.');
        } else {
            setActiveLine(2);
            appendTrace('Switched to Tab 2: Linear vs. Non-Linear (Static & Dynamic).');
        }
    };

    const activePrim = PRIMITIVE_ITEMS.find((p) => p.id === selectedPrimId) || PRIMITIVE_ITEMS[0];
    const activeStruct = LINEAR_STRUCTURES.find((s) => s.id === selectedStructId) || LINEAR_STRUCTURES[0];

    const handleSelectPrim = (item) => {
        setPrimTrap(false);
        setErrorLine(null);
        setSelectedPrimId(item.id);
        setActiveLine(item.line);
        appendTrace(`${item.name}: ${item.category} -> ${item.value}.`);
    };

    const handleTriggerPrimTrap = () => {
        const next = !primTrap;
        setPrimTrap(next);
        if (next) {
            setActiveLine(null);
            setErrorLine(7);
            appendTrace("COMPILER ERROR: scalar object 'x' requires one element in initializer (cannot put {10, 20, 30} in 1 int!).");
        } else {
            setErrorLine(null);
            setActiveLine(activePrim.line);
            appendTrace('Cleared scalar-initializer trap.');
        }
    };

    const handleSelectStruct = (item) => {
        setGrowthTest(null);
        setErrorLine(null);
        setSelectedStructId(item.id);
        setActiveLine(item.line);
        setPulseIdx((p) => (p + 1) % item.nodes.length);
        appendTrace(
            `${item.name} -> Topology: ${item.topology} | Growth: ${item.growth}.`
        );
    };

    const handleRunGrowthTest = () => {
        setGrowthTest('tested');
        setErrorLine(2);
        appendTrace(
            'Growth Test: Static int arr[4] -> OVERFLOW (fixed 4 slots) | Dynamic Linked List -> Allocated 5th Heap node smoothly!'
        );
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 1.2
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('primitive')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'primitive'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Cpu className="w-3.5 h-3.5" />
                            1. Primitive vs. Non-Primitive
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('linear')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'linear'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <GitBranch className="w-3.5 h-3.5" />
                            2. Linear vs. Non-Linear (Static &amp; Dynamic)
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
                                &gt;_ ds_classification.cpp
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
                        <span>Primitive = 1 Single Value</span>
                        <span className="text-[#2DD4BF]">Non-Primitive = Group of Values</span>
                    </div>
                </div>

                {/* Right Column: Interactive Playground */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'primitive' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* Type Picker Grid */}
                            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 font-mono text-xs">
                                {PRIMITIVE_ITEMS.map((item) => {
                                    const selected = selectedPrimId === item.id;
                                    return (
                                        <button
                                            key={item.id}
                                            type="button"
                                            onClick={() => handleSelectPrim(item)}
                                            className={`px-2.5 py-2 rounded-xl border text-left transition-all ${
                                                selected
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] font-bold'
                                                    : 'border-[#E2E8F0] bg-slate-50 text-[#0F172A] hover:bg-slate-100 dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-slate-200'
                                            }`}
                                        >
                                            <div>{item.name}</div>
                                            <div className="text-[10px] font-sans opacity-80">
                                                {item.isPrimitive ? 'Primitive' : 'Non-Primitive'}
                                            </div>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* RAM Byte Boxes */}
                            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-3 space-y-2">
                                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                                    <span className="font-mono font-bold text-[#047857] dark:text-[#2DD4BF]">
                                        {activePrim.value}
                                    </span>
                                    <span className="font-mono text-[10.5px] px-2 py-0.5 rounded-full bg-amber-100 text-amber-900 dark:bg-amber-400/15 dark:text-amber-300">
                                        {activePrim.category}
                                    </span>
                                </div>
                                <div className="flex flex-wrap items-center gap-1.5 font-mono text-xs">
                                    {activePrim.bytes.map((b, i) => (
                                        <span
                                            key={`${activePrim.id}-${i}`}
                                            className="px-2.5 py-1.5 rounded-lg border border-[#A7F3D0] bg-white dark:border-[#2DD4BF]/30 dark:bg-[#111E22] font-bold"
                                        >
                                            {b}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            {/* Beginner Trap Button */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <button
                                    type="button"
                                    onClick={handleTriggerPrimTrap}
                                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                                        primTrap
                                            ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300'
                                            : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 border border-rose-200 dark:border-rose-400/30'
                                    }`}
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    Try Storing {'{10, 20, 30}'} Inside a Single int x
                                </button>
                            </div>

                            {primTrap && (
                                <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 text-xs text-rose-700 dark:text-rose-300">
                                    <strong>Compiler Error: scalar object &apos;x&apos; requires one element in initializer</strong> — A primitive <code className="font-mono">int</code> holds only 1 atomic value; use a Non-Primitive array or <code className="font-mono">vector</code> for multiple values!
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* 6 Structure Pills */}
                            <div className="flex flex-wrap items-center gap-1.5 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                {LINEAR_STRUCTURES.map((st) => (
                                    <button
                                        key={st.id}
                                        type="button"
                                        onClick={() => handleSelectStruct(st)}
                                        className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                                            selectedStructId === st.id
                                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200 dark:bg-[#0B1416] dark:text-slate-300'
                                        }`}
                                    >
                                        {st.name}
                                    </button>
                                ))}
                            </div>

                            {/* 3 Instant Classification Badges */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-[11px]">
                                <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/30 dark:bg-[#0B1416] p-2">
                                    <div className="font-bold text-[#047857] dark:text-[#2DD4BF]">Topology</div>
                                    <div>{activeStruct.topology}</div>
                                </div>
                                <div className="rounded-lg border border-amber-200 bg-amber-50/70 dark:border-amber-400/30 dark:bg-amber-400/15 p-2">
                                    <div className="font-bold text-amber-900 dark:text-amber-300">Memory Growth</div>
                                    <div>{activeStruct.growth}</div>
                                </div>
                                <div className="rounded-lg border border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416] p-2">
                                    <div className="font-bold">Type Homogeneity</div>
                                    <div className="text-[#475569] dark:text-[#94A3B8]">{activeStruct.typeKind}</div>
                                </div>
                            </div>

                            {/* Traversal Pulse Visual */}
                            <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-3 flex flex-wrap items-center justify-center gap-2 font-mono text-xs">
                                {activeStruct.nodes.map((n, idx) => (
                                    <React.Fragment key={n}>
                                        <span
                                            className={`px-3 py-1.5 rounded-lg border font-bold transition-all ${
                                                pulseIdx === idx
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] bg-white dark:border-[#1E2E33] dark:bg-[#111E22]'
                                            }`}
                                        >
                                            {n}
                                        </span>
                                        {idx < activeStruct.nodes.length - 1 && (
                                            <ArrowRight className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                                        )}
                                    </React.Fragment>
                                ))}
                            </div>

                            {/* 1-Click Growth Test */}
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <button
                                    type="button"
                                    onClick={handleRunGrowthTest}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                >
                                    <Plus className="w-3.5 h-3.5" />
                                    Add 5th Item to Static Array[4] vs. Dynamic Linked List
                                </button>
                            </div>

                            {growthTest && (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                                    <div className="rounded-lg border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 text-rose-700 dark:text-rose-300 font-semibold">
                                        Static Array[4]: Overflow! Fixed 4 slots at compile time.
                                    </div>
                                    <div className="rounded-lg border border-[#A7F3D0] bg-[#ECFDF5]/70 dark:border-[#2DD4BF]/30 dark:bg-[#2DD4BF]/15 px-3 py-2 text-[#047857] dark:text-[#2DD4BF] font-semibold">
                                        Dynamic Linked List: Allocates 5th Heap node smoothly!
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Compact Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Category</span>
                            <span className="col-span-3">Meaning</span>
                            <span className="col-span-3">Growth</span>
                            <span className="col-span-3">Examples</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.category} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.category}
                                    </span>
                                    <span className="col-span-3 text-[#475569] dark:text-[#94A3B8]">
                                        {row.meaning}
                                    </span>
                                    <span className="col-span-3 text-[#047857] dark:text-[#2DD4BF]">
                                        {row.growth}
                                    </span>
                                    <code className="col-span-3 font-mono text-[10.5px] text-[#475569] dark:text-slate-300 truncate">
                                        {row.examples}
                                    </code>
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
                            &gt;_ DSA Module 1.2 Memory Shape &amp; Traversal Inspector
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
