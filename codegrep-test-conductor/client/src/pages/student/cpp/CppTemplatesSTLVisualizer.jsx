import React, { useState, useEffect } from 'react';
import InteractiveEditorWithArrow, { getStepTransitionInfo } from '../python/InteractiveEditorWithArrow';
import CppTopicInteractiveLab from './CppTopicInteractiveLab';
import { Code2, Terminal } from 'lucide-react';

const TOPIC_PRESETS = [
    {
        topicId: 1,
        matchPattern: /templates\s*&\s*generic/i,
        label: '12.1 Templates & Generic Programming',
        code: `#include <iostream>

template <typename T>
T maxOf(T a, T b) {
    return (a > b) ? a : b;
}

int main() {
    std::cout << "int max: " << maxOf(12, 45) << std::endl;
    std::cout << "double max: " << maxOf(3.14, 2.71) << std::endl;
    std::cout << "mixed max: " << maxOf<double>(12, 45.5) << std::endl;
    return 0;
}`,
        steps: [
            { lineNum: 9, action: 'instantiate', detail: 'maxOf<int>(12, 45)', explanation: 'Compiler deduces T = int and instantiates int maxOf(int, int) at compile time.', vars: { T: 'int', result: '45' }, output: ['int max: 45'] },
            { lineNum: 10, action: 'instantiate', detail: 'maxOf<double>(3.14, 2.71)', explanation: 'Compiler instantiates double maxOf(double, double) with zero runtime overhead.', vars: { T: 'double', result: '3.14' }, output: ['int max: 45', 'double max: 3.14'] },
            { lineNum: 11, action: 'instantiate', detail: 'maxOf<double>(12, 45.5)', explanation: 'Explicit <double> resolves mixed int/double argument types.', vars: { T: 'double', result: '45.5' }, output: ['int max: 45', 'double max: 3.14', 'mixed max: 45.5'] },
            { lineNum: 12, action: 'return', detail: 'return 0', explanation: 'All 3 template instantiations compiled directly to native code.', vars: {}, output: ['int max: 45', 'double max: 3.14', 'mixed max: 45.5', '[Process completed with code 0]'] }
        ]
    },
    {
        topicId: 2,
        matchPattern: /sequence containers/i,
        label: '12.2 STL Sequence Containers',
        code: `#include <iostream>
#include <vector>
#include <deque>

int main() {
    std::vector<int> v = {10, 20};
    v.reserve(8);
    v.emplace_back(30);

    std::deque<int> dq = {20, 30};
    dq.push_front(10); // O(1) front insert!

    std::cout << "vec size=" << v.size() << " cap=" << v.capacity() << std::endl;
    std::cout << "deque front=" << dq.front() << std::endl;
    return 0;
}`,
        steps: [
            { lineNum: 6, action: 'alloc', detail: 'vector v = {10, 20}', explanation: 'Contiguous heap buffer with size=2, capacity=2.', vars: { v: '[10, 20]', size: '2', cap: '2' }, output: [] },
            { lineNum: 7, action: 'reserve', detail: 'v.reserve(8)', explanation: 'Pre-allocates capacity=8 so upcoming pushes never reallocate.', vars: { v: '[10, 20]', size: '2', cap: '8' }, output: [] },
            { lineNum: 8, action: 'push', detail: 'v.emplace_back(30)', explanation: 'Constructs 30 in-place at index 2 in O(1).', vars: { v: '[10, 20, 30]', size: '3', cap: '8' }, output: [] },
            { lineNum: 11, action: 'push', detail: 'dq.push_front(10)', explanation: 'std::deque inserts at the front in O(1) using chunked blocks!', vars: { dq: '[10, 20, 30]' }, output: [] },
            { lineNum: 13, action: 'print', detail: 'Print vector size & cap', explanation: 'Outputs size=3 cap=8.', vars: { size: '3', cap: '8' }, output: ['vec size=3 cap=8'] },
            { lineNum: 14, action: 'print', detail: 'Print deque front', explanation: 'Outputs deque front=10.', vars: { 'dq.front()': '10' }, output: ['vec size=3 cap=8', 'deque front=10', '[Process completed with code 0]'] }
        ]
    },
    {
        topicId: 3,
        matchPattern: /associative|hash\s*&\s*adapter/i,
        label: '12.3 Associative, Hash & Adapters',
        code: `#include <iostream>
#include <unordered_map>
#include <queue>

int main() {
    std::unordered_map<std::string, int> freq;
    freq["cpp"] = 1;
    freq["cpp"]++;

    std::priority_queue<int> maxHeap;
    maxHeap.push(15);
    maxHeap.push(40);
    maxHeap.push(25);

    std::cout << "freq[cpp]=" << freq.at("cpp") << std::endl;
    std::cout << "top=" << maxHeap.top() << std::endl;
    return 0;
}`,
        steps: [
            { lineNum: 6, action: 'alloc', detail: 'unordered_map<string, int> freq', explanation: 'Creates hash table with O(1) average lookup.', vars: { freq: '{}' }, output: [] },
            { lineNum: 8, action: 'update', detail: 'freq["cpp"]++', explanation: 'Hashes "cpp" -> increments value to 2.', vars: { 'freq["cpp"]': '2' }, output: [] },
            { lineNum: 13, action: 'heap', detail: 'Push 15, 40, 25 into maxHeap', explanation: 'Binary heap maintains largest element (40) at .top() in O(log N).', vars: { 'maxHeap.top()': '40' }, output: [] },
            { lineNum: 15, action: 'print', detail: 'Print freq.at("cpp")', explanation: 'Safe lookup outputs 2 without risking silent insertion.', vars: { 'freq["cpp"]': '2' }, output: ['freq[cpp]=2'] },
            { lineNum: 16, action: 'print', detail: 'Print maxHeap.top()', explanation: 'Outputs 40 in O(1) time.', vars: { 'maxHeap.top()': '40' }, output: ['freq[cpp]=2', 'top=40', '[Process completed with code 0]'] }
        ]
    },
    {
        topicId: 4,
        matchPattern: /iterators\s*&\s*algorithms/i,
        label: '12.4 STL Iterators & Algorithms',
        code: `#include <iostream>
#include <vector>
#include <algorithm>

int main() {
    std::vector<int> v = {40, 10, 30, 20};
    std::sort(v.begin(), v.end()); // Half-open [begin, end)

    auto it = std::lower_bound(v.begin(), v.end(), 25);
    std::cout << "First >= 25: " << *it << std::endl;

    v.erase(std::remove(v.begin(), v.end(), 20), v.end());
    std::cout << "Size after erase-remove: " << v.size() << std::endl;
    return 0;
}`,
        steps: [
            { lineNum: 6, action: 'init', detail: 'v = {40, 10, 30, 20}', explanation: 'Initializes unsorted vector.', vars: { v: '[40, 10, 30, 20]' }, output: [] },
            { lineNum: 7, action: 'sort', detail: 'std::sort(v.begin(), v.end())', explanation: 'Introsort sorts [begin, end) in O(N log N) -> {10, 20, 30, 40}.', vars: { v: '[10, 20, 30, 40]' }, output: [] },
            { lineNum: 9, action: 'search', detail: 'std::lower_bound(..., 25)', explanation: 'Binary search finds first element >= 25 in O(log N) -> points to 30.', vars: { '*it': '30' }, output: [] },
            { lineNum: 10, action: 'print', detail: 'Print *it', explanation: 'Outputs 30.', vars: { '*it': '30' }, output: ['First >= 25: 30'] },
            { lineNum: 12, action: 'erase', detail: 'Erase-Remove 20', explanation: 'std::remove shifts elements; .erase() shrinks vector to {10, 30, 40}.', vars: { v: '[10, 30, 40]', size: '3' }, output: ['First >= 25: 30'] },
            { lineNum: 13, action: 'print', detail: 'Print v.size()', explanation: 'Outputs size 3.', vars: { size: '3' }, output: ['First >= 25: 30', 'Size after erase-remove: 3', '[Process completed with code 0]'] }
        ]
    },
    {
        topicId: 5,
        matchPattern: /modern c\+\+17|optional|structured bindings/i,
        label: '12.5 Modern C++17 / C++20 Features',
        code: `#include <iostream>
#include <optional>
#include <map>

std::optional<int> findScore(const std::map<std::string, int>& db, const std::string& k) {
    if (auto it = db.find(k); it != db.end()) return it->second;
    return std::nullopt;
}

int main() {
    std::map<std::string, int> db = {{"Aarav", 95}, {"Diya", 98}};
    for (const auto& [name, score] : db) {
        std::cout << name << ": " << score << std::endl;
    }
    std::cout << "Rohan: " << findScore(db, "Rohan").value_or(0) << std::endl;
    return 0;
}`,
        steps: [
            { lineNum: 11, action: 'init', detail: 'Initialize std::map db', explanation: 'Stores Aarav->95, Diya->98.', vars: { db: '{Aarav:95, Diya:98}' }, output: [] },
            { lineNum: 12, action: 'bind', detail: 'Structured Binding [name, score]', explanation: 'C++17 unpacks map pairs directly into name and score.', vars: { name: '"Aarav"', score: '95' }, output: ['Aarav: 95'] },
            { lineNum: 13, action: 'bind', detail: 'Next Structured Binding', explanation: 'Unpacks Diya: 98.', vars: { name: '"Diya"', score: '98' }, output: ['Aarav: 95', 'Diya: 98'] },
            { lineNum: 15, action: 'optional', detail: 'findScore(db, "Rohan").value_or(0)', explanation: 'Returns std::nullopt; .value_or(0) safely yields fallback 0!', vars: { result: 'std::nullopt -> 0' }, output: ['Aarav: 95', 'Diya: 98', 'Rohan: 0', '[Process completed with code 0]'] }
        ]
    }
];

export default function CppTemplatesSTLVisualizer({ activeLesson, lessonOrder, lessonTitle }) {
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
                        C++ Templates &amp; STL Workbench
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
                        moduleNum={12}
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

