import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Bot,
    Check,
    Copy,
    Cpu,
    Factory,
    Play,
    RotateCcw,
    Terminal,
} from 'lucide-react';

const IPO_PRESETS = [
    { id: 'calc', label: 'Calculator: Add 2 Numbers', inputDesc: 'a = 4, b = 7', processDesc: 'sum = a + b', outDesc: '11' },
    { id: 'juice', label: 'Juice Blender', inputDesc: 'fruit = "Mango"', processDesc: 'blend(fruit + ice)', outDesc: 'Mango Smoothie 🥭' },
    { id: 'greet', label: 'Greeting Bot', inputDesc: 'name = "Anshul"', processDesc: '"Hello, " + name', outDesc: 'Hello, Anshul!' },
];

const TRANSLATOR_STAGES = [
    { id: 'idea', label: '1. Human Idea', box: '"Print Hi on the screen"', note: 'Plain English thought in your head.' },
    { id: 'source', label: '2. Source Code', box: 'cout << "Hi";', note: 'Human-readable C++ instructions.' },
    { id: 'compiler', label: '3. Compiler / Translator', box: 'Translating C++ -> CPU instructions...', note: 'Checks grammar (syntax) and translates every line.' },
    { id: 'binary', label: '4. Binary 0101', box: '01001000 01101001', note: 'Pure 0s and 1s electrical pulses the CPU understands!' },
];

const QUICK_REF_ROWS = [
    { term: 'Program', detail: 'A step-by-step recipe of instructions for a computer' },
    { term: 'Input / Process / Output', detail: 'Data goes in (Input) -> CPU computes (Process) -> Result shown (Output)' },
    { term: 'Sequence', detail: 'Instructions run top-to-bottom; wrong order breaks the result' },
    { term: 'Source vs Machine Code', detail: 'Readable code (cout << "Hi";) vs. CPU binary (01001000 01101001)' },
    { term: 'Compiler / Interpreter', detail: 'Translator that converts source code into machine code' },
];

export default function DsaIntroToProgrammingVisualizer() {
    const [activeTab, setActiveTab] = useState('ipo'); // 'ipo' | 'robot' | 'translator'
    const [copied, setCopied] = useState(false);

    // Tab 1: IPO Machine
    const [ipoPreset, setIpoPreset] = useState('calc');
    const [numA, setNumA] = useState(4);
    const [numB, setNumB] = useState(7);
    const [greetName, setGreetName] = useState('Anshul');
    const [fruitName, setFruitName] = useState('Mango');
    const [ipoStage, setIpoStage] = useState(3); // 1=Input, 2=Process, 3=Output

    // Tab 2: Robot Sandwich Recipe
    const [robotStep, setRobotStep] = useState(0); // 0..4
    const [swapOrderBug, setSwapOrderBug] = useState(false);

    // Tab 3: Translator Bridge
    const [transStage, setTransStage] = useState(3); // 0..3
    const [typoTrap, setTypoTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Every program on Earth — from WhatsApp to games — is Input -> Process -> Output!',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const parsedA = Number.isFinite(Number(numA)) ? Number(numA) : 0;
    const parsedB = Number.isFinite(Number(numB)) ? Number(numB) : 0;

    const currentIpo = (() => {
        if (ipoPreset === 'calc') {
            return {
                input: `a = ${parsedA}, b = ${parsedB}`,
                process: `${parsedA} + ${parsedB}`,
                output: String(parsedA + parsedB),
            };
        }
        if (ipoPreset === 'juice') {
            return {
                input: `fruit = "${fruitName || 'Mango'}"`,
                process: `blend("${fruitName || 'Mango'}")`,
                output: `${fruitName || 'Mango'} Smoothie 🥭`,
            };
        }
        return {
            input: `name = "${greetName || 'Anshul'}"`,
            process: `"Hello, " + "${greetName || 'Anshul'}"`,
            output: `Hello, ${greetName || 'Anshul'}!`,
        };
    })();

    const robotStepsList = swapOrderBug
        ? [
              '1. Get Bread Slice',
              '2. Put Top Slice ON (Too early!)',
              '3. Spread Jam (On the OUTSIDE! ❌)',
              '4. Eat Messy Jam Sandwich 🫠',
          ]
        : [
              '1. Get Bread Slice',
              '2. Spread Jam on Bread',
              '3. Put Top Slice ON',
              '4. Eat Perfect Sandwich ✅',
          ];

    const codeLines = (() => {
        if (activeTab === 'ipo') {
            if (ipoPreset === 'calc') {
                return [
                    '#include <iostream>',
                    'using namespace std;',
                    'int main() {',
                    `    int a = ${parsedA}, b = ${parsedB};   // 1. Input`,
                    '    int sum = a + b;        // 2. Process (CPU)',
                    '    cout << sum << endl;    // 3. Output',
                    '    return 0;',
                    '}',
                ];
            }
            return [
                '#include <iostream>',
                'using namespace std;',
                'int main() {',
                `    string item = "${ipoPreset === 'juice' ? fruitName || 'Mango' : greetName || 'Anshul'}"; // 1. Input`,
                `    string res = ${ipoPreset === 'juice' ? 'item + " Smoothie"' : '"Hello, " + item'}; // 2. Process`,
                '    cout << res << endl;    // 3. Output',
                '    return 0;',
                '}',
            ];
        }
        if (activeTab === 'robot') {
            return [
                '// Robot follows lines 1 -> 4 literally!',
                'getBread();',
                swapOrderBug ? 'putTopSlice();   // Swapped too early!' : 'spreadJam();',
                swapOrderBug ? 'spreadJam();     // Jam goes on OUTSIDE!' : 'putTopSlice();',
                'eatSandwich();',
            ];
        }
        return typoTrap
            ? [
                  '#include <iostream>',
                  'using namespace std;',
                  'int main() {',
                  '    cot << "Hi";  // Typo! Missing "u" in cout',
                  '    return 0;',
                  '}',
              ]
            : [
                  '#include <iostream>',
                  'using namespace std;',
                  'int main() {',
                  '    cout << "Hi"; // Compiled -> 01001000 01101001',
                  '    return 0;',
                  '}',
              ];
    })();

    const activeLine = (() => {
        if (activeTab === 'ipo') return ipoStage + 3; // 4, 5, 6
        if (activeTab === 'robot') return robotStep > 0 ? robotStep + 1 : 2;
        return 4;
    })();

    const isErrorLine =
        (activeTab === 'robot' && swapOrderBug && robotStep >= 3) ||
        (activeTab === 'translator' && typoTrap);

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Slim Single-Row Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 1.1
                    </span>
                    {[
                        { id: 'ipo', label: '1. Input → Process → Output (IPO) Machine', icon: <Factory className="w-3.5 h-3.5" /> },
                        { id: 'robot', label: '2. Robot Recipe: Step-by-Step Execution', icon: <Bot className="w-3.5 h-3.5" /> },
                        { id: 'translator', label: '3. Human English vs. Machine Binary & Code', icon: <Cpu className="w-3.5 h-3.5" /> },
                    ].map((tab) => (
                        <button
                            key={tab.id}
                            type="button"
                            onClick={() => {
                                setActiveTab(tab.id);
                                setTypoTrap(false);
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
                {/* Left Panel: macOS C++ Reference Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">&gt;_ intro_programming.cpp</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-[#0B1416] text-[#2DD4BF] border border-[#1E2E33]">
                                C++17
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
                            const isErr = isErrorLine && lineNum === activeLine;
                            const isAct = !isErr && lineNum === activeLine;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
                                    style={
                                        isErr
                                            ? { backgroundColor: 'rgba(244, 63, 94, 0.18)', borderLeft: '3px solid #F43F5E' }
                                            : isAct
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

                {/* Right Panel */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'ipo' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {IPO_PRESETS.map((p) => (
                                        <button
                                            key={p.id}
                                            type="button"
                                            onClick={() => {
                                                setIpoPreset(p.id);
                                                setIpoStage(3);
                                                appendTrace(`Loaded ${p.label}.`);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                                                ipoPreset === p.id
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {p.label}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = ipoStage >= 3 ? 1 : ipoStage + 1;
                                        setIpoStage(next);
                                        appendTrace(
                                            next === 1
                                                ? `1. Input: ${currentIpo.input}`
                                                : next === 2
                                                ? `2. Process (CPU): ${currentIpo.process}`
                                                : `3. Output: ${currentIpo.output}`
                                        );
                                    }}
                                    className="inline-flex items-center gap-1 px-3 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    <Play className="w-3 h-3" /> Run Machine ({ipoStage}/3)
                                </button>
                            </div>

                            <div className="flex flex-wrap items-center gap-2 mb-2.5 text-xs font-mono">
                                {ipoPreset === 'calc' && (
                                    <>
                                        <label>
                                            a:
                                            <input
                                                type="number"
                                                value={numA}
                                                onChange={(e) => setNumA(e.target.value)}
                                                className="ml-1 w-14 px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                            />
                                        </label>
                                        <label>
                                            b:
                                            <input
                                                type="number"
                                                value={numB}
                                                onChange={(e) => setNumB(e.target.value)}
                                                className="ml-1 w-14 px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                            />
                                        </label>
                                    </>
                                )}
                                {ipoPreset === 'juice' && (
                                    <label>
                                        fruit:
                                        <input
                                            type="text"
                                            value={fruitName}
                                            onChange={(e) => setFruitName(e.target.value)}
                                            className="ml-1 w-28 px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                        />
                                    </label>
                                )}
                                {ipoPreset === 'greet' && (
                                    <label>
                                        name:
                                        <input
                                            type="text"
                                            value={greetName}
                                            onChange={(e) => setGreetName(e.target.value)}
                                            className="ml-1 w-28 px-2 py-1 rounded border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B]"
                                        />
                                    </label>
                                )}
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs font-mono">
                                {[
                                    { step: 1, title: '1. Input Box', val: currentIpo.input },
                                    { step: 2, title: '2. CPU Process', val: currentIpo.process },
                                    { step: 3, title: '3. Output Screen', val: currentIpo.output },
                                ].map((box) => (
                                    <div
                                        key={box.step}
                                        className={`rounded-xl border-2 p-2.5 transition-all ${
                                            ipoStage >= box.step
                                                ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B] opacity-50'
                                        }`}
                                    >
                                        <div className="text-[10px] uppercase font-bold flex items-center justify-between">
                                            {box.title}
                                            {box.step < 3 && <ArrowRight className="w-3 h-3 opacity-60" />}
                                        </div>
                                        <div className="mt-1 font-bold text-sm truncate">{box.val}</div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {activeTab === 'robot' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = robotStep >= 4 ? 0 : robotStep + 1;
                                            setRobotStep(next);
                                            if (next > 0) appendTrace(`Robot executed: ${robotStepsList[next - 1]}`);
                                        }}
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Play className="w-3.5 h-3.5" />
                                        {robotStep >= 4 ? 'Reset' : `Step (${robotStep}/4)`}
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => setRobotStep(0)}
                                        className="p-1.5 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33]"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                    </button>
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !swapOrderBug;
                                        setSwapOrderBug(next);
                                        setRobotStep(4);
                                        appendTrace(
                                            next
                                                ? 'Swapped Steps 2 & 3! Robot spread jam on the OUTSIDE of the sandwich!'
                                                : 'Restored normal sandwich order!'
                                        );
                                    }}
                                    className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold border ${
                                        swapOrderBug
                                            ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-500/15 dark:text-rose-300'
                                            : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    {swapOrderBug ? 'Fix Order ✅' : 'Swap Order Bug 🐛'}
                                </button>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                                {robotStepsList.map((label, idx) => {
                                    const stepNum = idx + 1;
                                    const done = robotStep >= stepNum;
                                    const badStep = swapOrderBug && stepNum >= 3 && done;
                                    return (
                                        <div
                                            key={label}
                                            className={`rounded-lg border p-2.5 ${
                                                badStep
                                                    ? 'border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300'
                                                    : done
                                                    ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:bg-[#134E4A] dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0D181B] opacity-60'
                                            }`}
                                        >
                                            {label}
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    )}

                    {activeTab === 'translator' && (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] p-3">
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 mb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap gap-1.5">
                                    {TRANSLATOR_STAGES.map((st, idx) => (
                                        <button
                                            key={st.id}
                                            type="button"
                                            onClick={() => {
                                                setTypoTrap(false);
                                                setTransStage(idx);
                                                appendTrace(`${st.label}: ${st.box}`);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                                                !typoTrap && transStage === idx
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            {st.label}
                                        </button>
                                    ))}
                                </div>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setTypoTrap(true);
                                        appendTrace("Compiler Error: 'cot' was not declared! Computers can't guess typos.");
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 dark:bg-rose-500/15 dark:text-rose-300 dark:border-rose-500/30"
                                >
                                    <AlertTriangle className="w-3 h-3" /> Trap: cot &lt;&lt; &quot;Hi&quot;
                                </button>
                            </div>

                            {typoTrap ? (
                                <div className="rounded-xl border border-rose-400 bg-rose-50 text-rose-800 dark:bg-rose-500/15 dark:text-rose-300 p-3 text-xs font-mono">
                                    ❌ <strong>Compiler Error: &apos;cot&apos; was not declared in this scope</strong> — A computer can&apos;t guess typos; one missing letter stops the translator!
                                </div>
                            ) : (
                                <div className="rounded-xl border-2 border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#134E4A] dark:text-[#2DD4BF] p-3 text-xs font-mono">
                                    <div className="text-[11px] uppercase font-bold">{TRANSLATOR_STAGES[transStage].label}</div>
                                    <div className="text-base font-bold my-1">{TRANSLATOR_STAGES[transStage].box}</div>
                                    <div>{TRANSLATOR_STAGES[transStage].note}</div>
                                </div>
                            )}
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-white dark:bg-[#111E22] overflow-hidden">
                        <table className="w-full text-left text-xs">
                            <thead className="bg-slate-50 dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <tr>
                                    <th className="px-3 py-1.5 font-semibold text-[#134E4A] dark:text-[#2DD4BF]">Concept</th>
                                    <th className="px-3 py-1.5 font-semibold">Plain-English Meaning</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {QUICK_REF_ROWS.map((row) => (
                                    <tr key={row.term}>
                                        <td className="px-3 py-1.5 font-mono font-semibold whitespace-nowrap">{row.term}</td>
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
