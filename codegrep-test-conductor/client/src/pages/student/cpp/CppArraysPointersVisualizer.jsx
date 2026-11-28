import React, { useState, useEffect } from 'react';
import InteractiveEditorWithArrow, { getStepTransitionInfo } from '../python/InteractiveEditorWithArrow';
import CppTopicInteractiveLab from './CppTopicInteractiveLab';
import { Code2, Terminal } from 'lucide-react';

const TOPIC_PRESETS = [
    {
        topicId: 1,
        matchPattern: /arrays in '?c\+\+'?|1d.*2d|std::array/i,
        label: "4.1 Arrays in 'C++' (1D, 2D & std::array)",
        code: `#include <iostream>
#include <array>

int main() {
    int scores[4] = {85, 92, 78, 95};
    std::array<int, 3> modern = {10, 20, 30};

    int sum = 0;
    for (int i = 0; i < 4; ++i) {
        sum += scores[i];
    }

    std::cout << "Sum: " << sum << std::endl;
    std::cout << "modern.at(1): " << modern.at(1) << std::endl;
    return 0;
}`,
        steps: [
            { lineNum: 5, action: 'alloc', detail: 'int scores[4] = {85, 92, 78, 95}', explanation: 'Allocates 4 contiguous ints (16 bytes) on the Stack.', vars: { 'scores[0..3]': '[85, 92, 78, 95]' }, output: [] },
            { lineNum: 6, action: 'alloc', detail: 'std::array<int, 3> modern', explanation: 'Zero-overhead STL fixed array that knows its .size() and supports .at() bounds checking.', vars: { 'modern': '[10, 20, 30]', 'modern.size()': '3' }, output: [] },
            { lineNum: 8, action: 'init', detail: 'int sum = 0', explanation: 'Initializes accumulator variable sum to 0.', vars: { sum: '0', i: '0' }, output: [] },
            { lineNum: 10, action: 'loop', detail: 'Loop i = 0..3 -> sum = 350', explanation: 'Reads contiguous elements scores[0]..scores[3] in O(1) each.', vars: { sum: '350', i: '4' }, output: [] },
            { lineNum: 13, action: 'print', detail: 'Print Sum: 350', explanation: 'Outputs computed array sum.', vars: { sum: '350' }, output: ['Sum: 350'] },
            { lineNum: 14, action: 'print', detail: 'Print modern.at(1)', explanation: 'Safely accesses index 1 (20) with bounds checking.', vars: { 'modern.at(1)': '20' }, output: ['Sum: 350', 'modern.at(1): 20'] },
            { lineNum: 15, action: 'return', detail: 'return 0', explanation: 'Stack arrays automatically freed on exit.', vars: {}, output: ['Sum: 350', 'modern.at(1): 20', '[Process completed with code 0]'] }
        ]
    },
    {
        topicId: 2,
        matchPattern: /strings in '?c\+\+'?|c-style|std::string/i,
        label: "4.2 Strings in 'C++' (C-Style vs std::string)",
        code: `#include <iostream>
#include <string>

int main() {
    char cStr[] = "C++"; // Null-terminated {'C','+','+','\\0'}
    std::string s = "HiGen";

    s += " Labs"; // Dynamic heap growth
    std::cout << "C-String: " << cStr << std::endl;
    std::cout << "std::string: " << s << " (len=" << s.length() << ")" << std::endl;
    return 0;
}`,
        steps: [
            { lineNum: 5, action: 'alloc', detail: 'char cStr[] = "C++"', explanation: 'Stores 4 bytes including trailing null terminator \\0.', vars: { cStr: '"C++" (4 bytes)' }, output: [] },
            { lineNum: 6, action: 'alloc', detail: 'std::string s = "HiGen"', explanation: 'Safe C++ string managing its own memory.', vars: { s: '"HiGen"', 's.length()': '5' }, output: [] },
            { lineNum: 8, action: 'concat', detail: 's += " Labs"', explanation: 'Dynamically appends " Labs" without buffer overflow risk.', vars: { s: '"HiGen Labs"', 's.length()': '10' }, output: [] },
            { lineNum: 9, action: 'print', detail: 'Print cStr', explanation: 'Reads until \\0 terminator.', vars: { s: '"HiGen Labs"' }, output: ['C-String: C++'] },
            { lineNum: 10, action: 'print', detail: 'Print s and s.length()', explanation: 'Outputs full string and length 10.', vars: { s: '"HiGen Labs"' }, output: ['C-String: C++', 'std::string: HiGen Labs (len=10)'] },
            { lineNum: 11, action: 'return', detail: 'return 0', explanation: 'std::string destructor frees internal buffer automatically.', vars: {}, output: ['C-String: C++', 'std::string: HiGen Labs (len=10)', '[Process completed with code 0]'] }
        ]
    },
    {
        topicId: 3,
        matchPattern: /pointers\s*&\s*pointer arithmetic|pointer arithmetic/i,
        label: '4.3 Pointers & Pointer Arithmetic',
        code: `#include <iostream>

int main() {
    int arr[3] = {10, 20, 30};
    int* ptr = arr; // Points to &arr[0]

    std::cout << "*ptr = " << *ptr << std::endl;
    ptr++;          // Advances by sizeof(int) = 4 bytes!
    std::cout << "After ptr++ -> *ptr = " << *ptr << std::endl;
    *ptr = 99;      // Modifies arr[1] directly!
    std::cout << "arr[1] = " << arr[1] << std::endl;
    return 0;
}`,
        steps: [
            { lineNum: 4, action: 'alloc', detail: 'int arr[3] = {10, 20, 30}', explanation: 'Allocates 3 ints at 0x1000, 0x1004, 0x1008.', vars: { arr: '[10, 20, 30]' }, output: [] },
            { lineNum: 5, action: 'assign', detail: 'int* ptr = arr', explanation: 'Array decays to &arr[0] (0x1000).', vars: { ptr: '0x1000', '*ptr': '10' }, output: [] },
            { lineNum: 7, action: 'print', detail: 'Print *ptr', explanation: 'Dereferencing ptr reads 10.', vars: { ptr: '0x1000', '*ptr': '10' }, output: ['*ptr = 10'] },
            { lineNum: 8, action: 'step', detail: 'ptr++', explanation: 'Pointer arithmetic adds 1 * sizeof(int) = 4 bytes -> 0x1004!', vars: { ptr: '0x1004', '*ptr': '20' }, output: ['*ptr = 10'] },
            { lineNum: 9, action: 'print', detail: 'Print *ptr after ptr++', explanation: 'Reads arr[1] which is 20.', vars: { ptr: '0x1004', '*ptr': '20' }, output: ['*ptr = 10', 'After ptr++ -> *ptr = 20'] },
            { lineNum: 10, action: 'mutate', detail: '*ptr = 99', explanation: 'Writes 99 into address 0x1004 (arr[1]).', vars: { ptr: '0x1004', 'arr[1]': '99' }, output: ['*ptr = 10', 'After ptr++ -> *ptr = 20'] },
            { lineNum: 11, action: 'print', detail: 'Print arr[1]', explanation: 'Confirms arr[1] is now 99.', vars: { 'arr[1]': '99' }, output: ['*ptr = 10', 'After ptr++ -> *ptr = 20', 'arr[1] = 99', '[Process completed with code 0]'] }
        ]
    },
    {
        topicId: 4,
        matchPattern: /smart pointers/i,
        label: '4.4 Modern C++ Smart Pointers (RAII)',
        code: `#include <iostream>
#include <memory>

int main() {
    auto u = std::make_unique<int>(42);
    auto u2 = std::move(u); // Exclusive ownership transferred!

    std::shared_ptr<int> s1 = std::make_shared<int>(99);
    std::shared_ptr<int> s2 = s1; // Ref count becomes 2

    std::cout << "*u2 = " << *u2 << std::endl;
    std::cout << "shared use_count = " << s1.use_count() << std::endl;
    return 0;
}`,
        steps: [
            { lineNum: 5, action: 'alloc', detail: 'make_unique<int>(42)', explanation: 'u exclusively owns heap int(42).', vars: { u: 'owns 42', u2: '—' }, output: [] },
            { lineNum: 6, action: 'move', detail: 'u2 = std::move(u)', explanation: 'Transfers ownership to u2; u becomes nullptr!', vars: { u: 'nullptr', u2: 'owns 42' }, output: [] },
            { lineNum: 8, action: 'alloc', detail: 'make_shared<int>(99)', explanation: 's1 created with control block ref_count = 1.', vars: { s1: '99', use_count: '1' }, output: [] },
            { lineNum: 9, action: 'copy', detail: 's2 = s1', explanation: 'Both s1 and s2 share ownership; ref_count increments to 2.', vars: { s1: '99', s2: '99', use_count: '2' }, output: [] },
            { lineNum: 11, action: 'print', detail: 'Print *u2', explanation: 'Outputs 42.', vars: { '*u2': '42', use_count: '2' }, output: ['*u2 = 42'] },
            { lineNum: 12, action: 'print', detail: 'Print s1.use_count()', explanation: 'Outputs ref count 2.', vars: { use_count: '2' }, output: ['*u2 = 42', 'shared use_count = 2'] },
            { lineNum: 13, action: 'return', detail: 'return 0 (RAII auto-delete)', explanation: 's2->count 1, s1->count 0 (freed!), u2 freed automatically!', vars: {}, output: ['*u2 = 42', 'shared use_count = 2', '[Process completed with code 0]'] }
        ]
    }
];

export default function CppArraysPointersVisualizer({ activeLesson, lessonOrder, lessonTitle }) {
    const getInitialPreset = () => {
        if (lessonTitle) {
            const found = TOPIC_PRESETS.find(p => p.matchPattern.test(lessonTitle));
            if (found) return found;
        }
        if (lessonOrder && lessonOrder >= 1 && lessonOrder <= TOPIC_PRESETS.length) {
            return TOPIC_PRESETS[lessonOrder - 1];
        }
        return TOPIC_PRESETS[0];
    };

    const [selectedExample, setSelectedExample] = useState(getInitialPreset());
    const [code, setCode] = useState(getInitialPreset().code);
    const [stepIdx, setStepIdx] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [speed, setSpeed] = useState('normal');

    const getDelay = (s) => (s === 'slow' || s === 0.5 ? 1800 : s === 'fast' || s === 2 ? 600 : 1200);

    useEffect(() => {
        let matched = null;
        if (lessonTitle) {
            matched = TOPIC_PRESETS.find(p => p.matchPattern.test(lessonTitle));
        }
        if (!matched && lessonOrder && lessonOrder >= 1 && lessonOrder <= TOPIC_PRESETS.length) {
            matched = TOPIC_PRESETS[lessonOrder - 1];
        }
        if (matched && matched.topicId !== selectedExample.topicId) {
            setSelectedExample(matched);
            setCode(matched.code);
            setStepIdx(0);
            setIsRunning(false);
        }
    }, [lessonOrder, lessonTitle]);

    const simulationSteps = selectedExample.steps || TOPIC_PRESETS[0].steps;
    const currentStep = simulationSteps[stepIdx] || simulationSteps[0];
    const transitionInfo = getStepTransitionInfo(simulationSteps, stepIdx);

    useEffect(() => {
        let timer;
        if (isRunning) {
            timer = setTimeout(() => {
                setStepIdx(prev => {
                    if (prev < simulationSteps.length - 1) return prev + 1;
                    setIsRunning(false);
                    return prev;
                });
            }, getDelay(speed));
        }
        return () => clearTimeout(timer);
    }, [isRunning, stepIdx, speed, simulationSteps.length]);

    const handleSelectExample = (ex) => {
        setSelectedExample(ex);
        setCode(ex.code);
        setStepIdx(0);
        setIsRunning(false);
    };

    return (
        <div className="space-y-4 font-sans">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-3 border-b border-slate-200">
                <div className="flex items-center gap-2">
                    <h2 className="text-base sm:text-lg font-bold text-slate-900 tracking-tight">
                        C++ Arrays, Strings &amp; Pointers Lab
                    </h2>
                    <span className="text-xs text-slate-500 font-medium">
                        &bull; {selectedExample.label}
                    </span>
                </div>
            </div>

            <div className="flex flex-wrap gap-1.5 pb-1">
                {TOPIC_PRESETS.map((ex) => (
                    <button
                        key={ex.topicId}
                        onClick={() => handleSelectExample(ex)}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                            selectedExample.topicId === ex.topicId
                                ? 'bg-blue-600 text-white border-blue-600 shadow-xs'
                                : 'bg-white text-slate-600 border-slate-200 hover:bg-slate-50'
                        }`}
                    >
                        {ex.label}
                    </button>
                ))}
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                <div className="lg:col-span-6 space-y-4">
                    <div className="flex items-center justify-between px-1">
                        <span className="text-xs font-bold text-slate-700 flex items-center gap-1.5 uppercase tracking-wider">
                            <Code2 className="w-3.5 h-3.5 text-blue-600" />
                            Live C++ Code Execution
                        </span>
                        <span className="text-[11px] font-mono text-slate-500 bg-slate-100 px-2 py-0.5 rounded border border-slate-200">
                            {selectedExample.label}
                        </span>
                    </div>

                    <InteractiveEditorWithArrow
                        code={code}
                        setCode={setCode}
                        currentLineNum={currentStep.lineNum}
                        transitionInfo={transitionInfo}
                        isRunning={isRunning}
                        runCode={() => {
                            if (isRunning) {
                                setIsRunning(false);
                            } else {
                                if (stepIdx >= simulationSteps.length - 1) setStepIdx(0);
                                setIsRunning(true);
                            }
                        }}
                        stepForward={() => {
                            setIsRunning(false);
                            if (stepIdx < simulationSteps.length - 1) setStepIdx(p => p + 1);
                        }}
                        resetExecution={() => {
                            setStepIdx(0);
                            setIsRunning(false);
                        }}
                        speed={speed}
                        setSpeed={setSpeed}
                        statusText={isRunning ? `Executing line ${currentStep.lineNum}...` : (stepIdx >= simulationSteps.length - 1 ? '✓ Execution Complete' : `Line ${currentStep.lineNum} (${currentStep.action || 'ready'})`)}
                        stepCounterText={`Step ${stepIdx + 1} / ${simulationSteps.length}`}
                        badgeText="C++ Engine"
                        fileName="main.cpp"
                        maxCodeHeight="260px"
                        hideOutputConsole
                    />
                </div>

                <div className="lg:col-span-6 space-y-4">
                    <CppTopicInteractiveLab
                        moduleNum={4}
                        topicId={selectedExample.topicId}
                        topicLabel={selectedExample.label}
                        currentStep={currentStep}
                        stepIdx={stepIdx}
                        totalSteps={simulationSteps.length}
                    />

                    <div className="bg-[#0f172a] rounded-xl border border-slate-800 p-3 font-mono text-xs shadow-inner">
                        <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-slate-400">
                            <span className="flex items-center gap-1.5 font-bold">
                                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                                Standard Output (stdout)
                            </span>
                            <span className="text-[10px] text-slate-500">g++ -std=c++20</span>
                        </div>
                        <div className="min-h-[44px] text-emerald-400 space-y-1">
                            {(currentStep.output || []).length === 0 ? (
                                <span className="text-slate-600 italic">No output yet. Click "Run" or "Step" to execute.</span>
                            ) : (
                                currentStep.output.map((out, idx) => (
                                    <div key={idx} className="leading-snug">{out}</div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

