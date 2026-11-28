import React, { useState, useEffect } from 'react';
import InteractiveEditorWithArrow, { getStepTransitionInfo } from '../python/InteractiveEditorWithArrow';
import CppTopicInteractiveLab from './CppTopicInteractiveLab';
import {
    Play,
    RotateCcw,
    Terminal,
    GitBranch,
    Repeat,
    PlusCircle,
    Sliders
} from 'lucide-react';

const TOPIC_PRESETS = [
    {
        topicId: 1,
        matchPattern: /if|else|switch|conditional/i,
        label: '2.1 if / else if / else & switch',
        code: `#include <iostream>

int main() {
    int score = 84;

    if (score >= 90) {
        std::cout << "Grade: A+" << std::endl;
    } else if (score >= 75) {
        std::cout << "Grade: A" << std::endl;
    } else if (score >= 50) {
        std::cout << "Grade: B" << std::endl;
    } else {
        std::cout << "Grade: Needs Improvement" << std::endl;
    }
    return 0;
}`,
        steps: [
            { lineNum: 4, action: 'init', detail: 'Initialize int score = 84', explanation: 'Allocates integer variable score on the stack with value 84.', vars: { score: '84' }, output: [] },
            { lineNum: 6, action: 'branch-check', detail: 'Evaluate if (score >= 90)', explanation: '84 >= 90 is false. Skips first branch and moves to else if.', vars: { score: '84', 'score >= 90': 'false' }, output: [] },
            { lineNum: 8, action: 'branch-match', detail: 'Evaluate else if (score >= 75)', explanation: '84 >= 75 is true! Enters this block and ignores remaining else branches.', vars: { score: '84', 'score >= 75': 'true' }, output: [] },
            { lineNum: 9, action: 'print', detail: 'cout << "Grade: A"', explanation: 'Streams "Grade: A" to standard output.', vars: { score: '84' }, output: ['Grade: A'] },
            { lineNum: 15, action: 'return', detail: 'return 0', explanation: 'Program exits cleanly.', vars: { score: '84' }, output: ['Grade: A', '[Process completed with code 0]'] }
        ]
    },
    {
        topicId: 2,
        matchPattern: /\bfor\b.*loop|^for loop/i,
        label: '2.2 for Loop',
        code: `#include <iostream>

int main() {
    int sum = 0;

    for (int i = 1; i <= 4; i++) {
        if (i == 3) continue; // Skip 3
        sum += i;
        std::cout << "i=" << i << " sum=" << sum << std::endl;
    }

    return 0;
}`,
        steps: [
            { lineNum: 4, action: 'init', detail: 'int sum = 0', explanation: 'Initializes accumulator variable sum to 0.', vars: { sum: '0' }, output: [] },
            { lineNum: 6, action: 'loop-start', detail: 'for (int i = 1; i <= 4; i++)', explanation: 'for loop starts: initializes i = 1, checks condition i <= 4 (true), enters body.', vars: { i: '1', sum: '0' }, output: [] },
            { lineNum: 8, action: 'loop-iter-1', detail: 'i=1: sum += 1 → sum = 1', explanation: 'i is 1 (not 3), so sum += 1. Outputs i=1 sum=1.', vars: { i: '1', sum: '1' }, output: ['i=1 sum=1'] },
            { lineNum: 8, action: 'loop-iter-2', detail: 'i=2: sum += 2 → sum = 3', explanation: 'i++ → i=2, condition 2<=4 true. sum becomes 1+2=3.', vars: { i: '2', sum: '3' }, output: ['i=1 sum=1', 'i=2 sum=3'] },
            { lineNum: 7, action: 'continue', detail: 'i=3: continue skips body', explanation: 'i++ → i=3, condition 3<=4 true. i==3 triggers continue; sum unchanged.', vars: { i: '3', sum: '3' }, output: ['i=1 sum=1', 'i=2 sum=3'] },
            { lineNum: 8, action: 'loop-iter-4', detail: 'i=4: sum += 4 → sum = 7', explanation: 'i++ → i=4, condition 4<=4 true. sum becomes 3+4=7. i++ → i=5, 5<=4 false → exits.', vars: { i: '4', sum: '7' }, output: ['i=1 sum=1', 'i=2 sum=3', 'i=4 sum=7'] },
            { lineNum: 12, action: 'return', detail: 'return 0', explanation: 'for loop finished. Final sum = 7. Program exits cleanly.', vars: { sum: '7' }, output: ['i=1 sum=1', 'i=2 sum=3', 'i=4 sum=7', '[Process completed with code 0]'] }
        ]
    },
    {
        topicId: 3,
        matchPattern: /while|do-while|loop/i,
        label: '2.3 while & do-while Loops',
        code: `#include <iostream>

int main() {
    // while loop: entry-controlled
    int n = 1;
    while (n <= 3) {
        std::cout << "while: n=" << n << std::endl;
        n++;
    }

    // do-while loop: runs at least once
    int x = 10;
    do {
        std::cout << "do-while: x=" << x << std::endl;
        x--;
    } while (x > 10); // condition false, but body ran once

    return 0;
}`,
        steps: [
            { lineNum: 4, action: 'init', detail: 'int n = 1', explanation: 'Initializes n = 1 for the while loop.', vars: { n: '1' }, output: [] },
            { lineNum: 5, action: 'while-check', detail: 'while (n <= 3): 1 <= 3 → true', explanation: 'Entry-controlled: checks condition BEFORE entering body. 1 <= 3 is true.', vars: { n: '1' }, output: [] },
            { lineNum: 6, action: 'while-iter-1', detail: 'cout while: n=1; n++ → 2', explanation: 'Prints n=1, then increments n to 2. Condition 2<=3 still true.', vars: { n: '2' }, output: ['while: n=1'] },
            { lineNum: 6, action: 'while-iter-2', detail: 'cout while: n=2; n++ → 3', explanation: 'Prints n=2, then increments n to 3. Condition 3<=3 still true.', vars: { n: '3' }, output: ['while: n=1', 'while: n=2'] },
            { lineNum: 6, action: 'while-iter-3', detail: 'cout while: n=3; n++ → 4', explanation: 'Prints n=3, then increments n to 4. Condition 4<=3 is FALSE → exits while.', vars: { n: '4' }, output: ['while: n=1', 'while: n=2', 'while: n=3'] },
            { lineNum: 11, action: 'init', detail: 'int x = 10', explanation: 'Initializes x = 10 for the do-while loop.', vars: { n: '4', x: '10' }, output: ['while: n=1', 'while: n=2', 'while: n=3'] },
            { lineNum: 13, action: 'do-body', detail: 'do body executes FIRST', explanation: 'do-while is exit-controlled: body runs BEFORE checking condition. Prints x=10, x-- → 9.', vars: { n: '4', x: '9' }, output: ['while: n=1', 'while: n=2', 'while: n=3', 'do-while: x=10'] },
            { lineNum: 15, action: 'do-check', detail: 'while (x > 10): 9 > 10 → false', explanation: 'Condition checked AFTER body. 9 > 10 is false → loop exits. Body ran exactly once.', vars: { n: '4', x: '9' }, output: ['while: n=1', 'while: n=2', 'while: n=3', 'do-while: x=10'] },
            { lineNum: 17, action: 'return', detail: 'return 0', explanation: 'Both loops complete. Program exits cleanly.', vars: { n: '4', x: '9' }, output: ['while: n=1', 'while: n=2', 'while: n=3', 'do-while: x=10', '[Process completed with code 0]'] }
        ]
    },
    {
        topicId: 4,
        matchPattern: /increment|decrement|\+\+|--/i,
        label: '2.4 Increment & Decrement (++x, x++, --x, x--)',
        code: `#include <iostream>

int main() {
    int x = 5;
    int a = ++x; // Pre-increment: x becomes 6, then a = 6
    int b = x++; // Post-increment: b = 6, then x becomes 7
    int c = --x; // Pre-decrement: x becomes 6, then c = 6

    std::cout << "x=" << x << " a=" << a << " b=" << b << " c=" << c << std::endl;
    return 0;
}`,
        steps: [
            { lineNum: 4, action: 'init', detail: 'int x = 5', explanation: 'Initializes x = 5 on the stack.', vars: { x: '5' }, output: [] },
            { lineNum: 5, action: 'pre-inc', detail: 'int a = ++x', explanation: 'Pre-increment increments x FIRST (5 -> 6), then assigns 6 to a.', vars: { x: '6', a: '6' }, output: [] },
            { lineNum: 6, action: 'post-inc', detail: 'int b = x++', explanation: 'Post-increment assigns current x (6) to b FIRST, then increments x (6 -> 7).', vars: { x: '7', a: '6', b: '6' }, output: [] },
            { lineNum: 7, action: 'pre-dec', detail: 'int c = --x', explanation: 'Pre-decrement decrements x FIRST (7 -> 6), then assigns 6 to c.', vars: { x: '6', a: '6', b: '6', c: '6' }, output: [] },
            { lineNum: 9, action: 'print', detail: 'cout << x, a, b, c', explanation: 'Prints final values of x, a, b, and c.', vars: { x: '6', a: '6', b: '6', c: '6' }, output: ['x=6 a=6 b=6 c=6'] }
        ]
    },
    {
        topicId: 5,
        matchPattern: /basics|input|output|casting|ternary/i,
        label: '2.5 C++ Basics: I/O, Casting & Ternary',
        code: `#include <iostream>

int main() {
    int total = 17, count = 4;
    double avg = static_cast<double>(total) / count;
    std::string status = (avg >= 4.0) ? "Pass" : "Retry";

    std::cout << "Avg: " << avg << " | Status: " << status << std::endl;
    return 0;
}`,
        steps: [
            { lineNum: 4, action: 'init', detail: 'int total = 17, count = 4', explanation: 'Two integer variables allocated on stack.', vars: { total: '17', count: '4' }, output: [] },
            { lineNum: 5, action: 'cast', detail: 'static_cast<double>(total) / count', explanation: 'Explicitly converts 17 to 17.0 so floating-point division yields 4.25 instead of integer 4.', vars: { total: '17', count: '4', avg: '4.25' }, output: [] },
            { lineNum: 6, action: 'ternary', detail: '(avg >= 4.0) ? "Pass" : "Retry"', explanation: 'Ternary operator evaluates condition (4.25 >= 4.0 is true) and selects "Pass".', vars: { avg: '4.25', status: '"Pass"' }, output: [] },
            { lineNum: 8, action: 'print', detail: 'cout << Avg & Status', explanation: 'Streams formatted result to standard output.', vars: { avg: '4.25', status: '"Pass"' }, output: ['Avg: 4.25 | Status: Pass'] }
        ]
    },
    {
        topicId: 6,
        matchPattern: /pattern|mathematical loops/i,
        label: '3.6 Pattern Programming & Math Loops',
        code: `#include <iostream>

int main() {
    int rows = 3;
    for (int i = 1; i <= rows; ++i) {
        for (int j = 1; j <= i; ++j) {
            std::cout << "* ";
        }
        std::cout << "\\n";
    }
    return 0;
}`,
        steps: [
            { lineNum: 4, action: 'init', detail: 'int rows = 3', explanation: 'Outer loop controls row count (1 to 3).', vars: { rows: '3', i: '—', j: '—' }, output: [] },
            { lineNum: 5, action: 'loop', detail: 'Row i = 1 -> prints 1 star', explanation: 'Inner loop runs j = 1..1.', vars: { i: '1', j: '1' }, output: ['* '] },
            { lineNum: 5, action: 'loop', detail: 'Row i = 2 -> prints 2 stars', explanation: 'Inner loop runs j = 1..2.', vars: { i: '2', j: '2' }, output: ['* ', '* * '] },
            { lineNum: 5, action: 'loop', detail: 'Row i = 3 -> prints 3 stars', explanation: 'Inner loop runs j = 1..3.', vars: { i: '3', j: '3' }, output: ['* ', '* * ', '* * * '] },
            { lineNum: 11, action: 'return', detail: 'return 0', explanation: 'Triangle pattern complete.', vars: {}, output: ['* ', '* * ', '* * * ', '[Process completed with code 0]'] }
        ]
    }
];

export default function CppControlBasicsVisualizer({ activeLesson, lessonOrder, lessonTitle }) {
    const resolveExample = () => {
        const title = lessonTitle || activeLesson?.lesson?.title || '';
        const matched = TOPIC_PRESETS.find(p => p.matchPattern.test(title));
        if (matched) return matched;
        if (lessonOrder && TOPIC_PRESETS[lessonOrder - 1]) return TOPIC_PRESETS[lessonOrder - 1];
        return TOPIC_PRESETS[0];
    };

    const [selectedExample, setSelectedExample] = useState(resolveExample);
    const [code, setCode] = useState(selectedExample.code);
    const [stepIdx, setStepIdx] = useState(0);
    const [isRunning, setIsRunning] = useState(false);
    const [speed, setSpeed] = useState(1100);

    useEffect(() => {
        const nextEx = resolveExample();
        setSelectedExample(nextEx);
        setCode(nextEx.code);
        setStepIdx(0);
        setIsRunning(false);
    }, [activeLesson?.lesson?._id, lessonOrder, lessonTitle]);

    const simulationSteps = selectedExample.steps || [];
    const currentStep = simulationSteps[stepIdx] || simulationSteps[0] || { lineNum: 1, vars: {}, output: [] };
    const prevStep = stepIdx > 0 ? simulationSteps[stepIdx - 1] : null;
    const transitionInfo = getStepTransitionInfo(prevStep, currentStep);

    useEffect(() => {
        let timer;
        if (isRunning) {
            if (stepIdx < simulationSteps.length - 1) {
                timer = setTimeout(() => setStepIdx(prev => prev + 1), speed);
            } else {
                setIsRunning(false);
            }
        }
        return () => clearTimeout(timer);
    }, [isRunning, stepIdx, simulationSteps.length, speed]);

    return (
        <div className="space-y-4">
            {/* Header & Preset Switcher */}
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-xl bg-blue-50 border border-blue-200 flex items-center justify-center text-[#2563EB]">
                        <GitBranch className="w-4 h-4" />
                    </div>
                    <div>
                        <h3 className="text-sm font-extrabold text-[#172554]">C++ Control Flow, Loops &amp; Basics Lab</h3>
                        <p className="text-[11px] text-slate-500 font-medium">Step through execution &amp; interact live with branches, loops, ++/-- &amp; casting</p>
                    </div>
                </div>
                <span className="text-xs text-slate-500 font-medium">&bull; {selectedExample.label}</span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
                {/* Left Column: Code Editor & Terminal */}
                <div className="lg:col-span-6 space-y-4">
                    <InteractiveEditorWithArrow
                        code={code}
                        setCode={setCode}
                        currentLineNum={currentStep.lineNum}
                        transitionInfo={transitionInfo}
                        isRunning={isRunning}
                        runCode={() => {
                            if (isRunning) setIsRunning(false);
                            else {
                                if (stepIdx >= simulationSteps.length - 1) setStepIdx(0);
                                setIsRunning(true);
                            }
                        }}
                        stepForward={() => {
                            setIsRunning(false);
                            if (stepIdx < simulationSteps.length - 1) setStepIdx(prev => prev + 1);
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

                {/* Right Column: Unified Execution & Interactive Lab */}
                <div className="lg:col-span-6 space-y-4">
                    <CppTopicInteractiveLab
                        moduleNum={10}
                        topicId={selectedExample.topicId}
                        topicLabel={selectedExample.label}
                        currentStep={currentStep}
                        stepIdx={stepIdx}
                        totalSteps={simulationSteps.length}
                    />

                    <div className="bg-[#0F172A] rounded-xl border border-slate-800 p-3 font-mono text-xs shadow-inner">
                        <div className="flex items-center justify-between pb-2 mb-2 border-b border-slate-800 text-slate-400">
                            <span className="flex items-center gap-1.5 font-bold">
                                <Terminal className="w-3.5 h-3.5 text-emerald-400" />
                                Standard Output (stdout)
                            </span>
                            <span className="text-[10px] text-slate-500">g++ -std=c++20</span>
                        </div>
                        <div className="min-h-[44px] text-emerald-400 space-y-1">
                            {(currentStep.output || []).length === 0 ? (
                                <span className="text-slate-500 italic">No output yet. Click "Run" or "Step" to execute.</span>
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

