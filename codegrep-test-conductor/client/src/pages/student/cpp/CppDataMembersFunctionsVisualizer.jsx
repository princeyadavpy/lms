import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    Code2,
    Copy,
    Cpu,
    Link2,
    Lock,
    RotateCcw,
    ShieldAlert,
    ShieldCheck,
    Terminal,
    Users,
} from 'lucide-react';

const TAB_CODES = {
    insideOutside: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'class Rectangle {',
        'private:',
        '    int width, height;',
        'public:',
        '    void setDimensions(int w, int h) {     // Defined INSIDE -> implicitly inline!',
        '        width = w; height = h;',
        '    }',
        '    int area() const;                      // Declared inside, defined outside!',
        '};',
        '',
        'int Rectangle::area() const {              // \'Rectangle::\' glues it to the class!',
        '    return width * height;',
        '}',
        '',
        'int main() {',
        '    Rectangle r;',
        '    r.setDimensions(5, 4);',
        '    cout << "Area: " << r.area() << endl;  // Prints 20',
        '    return 0;',
        '}',
    ],
    thisConstStatic: [
        'class Student {',
        'private:',
        '    int score;',
        'public:',
        '    static int totalStudents;              // ONE shared box for ALL objects!',
        '    void setScore(int score) {',
        '        this->score = score;               // \'this->score\' = member, \'score\' = param!',
        '        totalStudents++;',
        '    }',
        '    int getScore() const {                 // \'const\' = promises NOT to modify object!',
        '        // score = 100;                    // ERROR: read-only inside const method!',
        '        return score;',
        '    }',
        '};',
        'int Student::totalStudents = 0;            // Must be initialized outside class!',
    ],
};

const QUICK_REF_ROWS = [
    {
        concept: 'Inside-Class Definition',
        syntax: 'void setDimensions(int w, int h) { ... }',
        behavior: 'Body written inside class { }. Implicitly treated as inline by the compiler.',
    },
    {
        concept: 'Outside-Class (Class::fn)',
        syntax: 'int Rectangle::area() const { ... }',
        behavior: 'Scope resolution :: binds external definition to the class so it can access private members.',
    },
    {
        concept: 'this->member Pointer',
        syntax: 'this->score = score;',
        behavior: 'Hidden ClassName* const this parameter holds the caller object address to resolve shadowing.',
    },
    {
        concept: 'const Member Function',
        syntax: 'int getScore() const',
        behavior: 'Makes *this read-only; compiler rejects any member mutation inside the method.',
    },
    {
        concept: 'static Data / Function',
        syntax: 'static int totalStudents;',
        behavior: 'Single shared variable across all instances (defined outside class); no this pointer.',
    },
];

const CppDataMembersFunctionsVisualizer = () => {
    const [activeTab, setActiveTab] = useState('insideOutside');
    const [copied, setCopied] = useState(false);

    // Code highlight state
    const [activeLine, setActiveLine] = useState(14);
    const [errorLine, setErrorLine] = useState(null);

    // Tab 1 state: Rectangle Inside vs. Outside (::)
    const [width, setWidth] = useState(5);
    const [height, setHeight] = useState(4);
    const [rectMem, setRectMem] = useState({ width: 5, height: 4 });
    const [trapActive, setTrapActive] = useState(false);

    // Tab 2 state: this Pointer, const & static Members
    const [s1Score, setS1Score] = useState(0);
    const [s2Score, setS2Score] = useState(0);
    const [s1Initialized, setS1Initialized] = useState(false);
    const [s2Initialized, setS2Initialized] = useState(false);
    const [totalStudents, setTotalStudents] = useState(0);
    const [activeThis, setActiveThis] = useState(null); // { name, address, score }
    const [constErrorMsg, setConstErrorMsg] = useState(null);

    // Console trace
    const [traceLogs, setTraceLogs] = useState([
        'class Rectangle declared: setDimensions() is inline inside class; area() uses Rectangle:: outside.',
        'Rectangle r; r.setDimensions(5, 4); -> r.width = 5, r.height = 4, r.area() = 20.',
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
        setConstErrorMsg(null);
        if (tab === 'insideOutside') {
            setActiveLine(14);
            appendTrace('Switched to Tab 1: Inside-Class (inline) vs. Outside-Class (Rectangle::) definitions.');
        } else {
            setActiveLine(7);
            appendTrace('Switched to Tab 2: Hidden this pointer, const read-only guard, and shared static counter.');
        }
    };

    // Tab 1 Handlers
    const handleRunSetDimensions = () => {
        setTrapActive(false);
        setErrorLine(null);
        setActiveLine(8);
        setRectMem({ width, height });
        appendTrace(`r.setDimensions(${width}, ${height}) [implicitly inline] -> r.width=${width}, r.height=${height}.`);
    };

    const handleRunQualifiedArea = () => {
        setTrapActive(false);
        setErrorLine(null);
        setActiveLine(14);
        const area = rectMem.width * rectMem.height;
        appendTrace(`Rectangle::area() const -> "::" resolved class scope! Returned ${rectMem.width} * ${rectMem.height} = ${area}.`);
    };

    const handleTriggerMissingScopeTrap = () => {
        setTrapActive(true);
        setActiveLine(null);
        setErrorLine(14);
        appendTrace("COMPILER ERROR: 'int area()' without 'Rectangle::' is a global function — 'width' and 'height' were not declared in this scope!");
    };

    // Tab 2 Handlers
    const handleSetStudentScore = (target, newScore) => {
        setConstErrorMsg(null);
        setErrorLine(null);
        setActiveLine(7);
        if (target === 's1') {
            setS1Score(newScore);
            if (!s1Initialized) {
                setS1Initialized(true);
                setTotalStudents((prev) => prev + 1);
            }
            setActiveThis({ name: 's1', address: '0x1000', score: newScore });
            appendTrace(
                `s1.setScore(${newScore}) -> compiler passed hidden this=0x1000; this->score=${newScore}; Student::totalStudents=${
                    !s1Initialized ? totalStudents + 1 : totalStudents
                }.`
            );
        } else {
            setS2Score(newScore);
            if (!s2Initialized) {
                setS2Initialized(true);
                setTotalStudents((prev) => prev + 1);
            }
            setActiveThis({ name: 's2', address: '0x1008', score: newScore });
            appendTrace(
                `s2.setScore(${newScore}) -> compiler passed hidden this=0x1008; this->score=${newScore}; Student::totalStudents=${
                    !s2Initialized ? totalStudents + 1 : totalStudents
                }.`
            );
        }
    };

    const handleReadConstScore = (target) => {
        setConstErrorMsg(null);
        setErrorLine(null);
        setActiveLine(12);
        const val = target === 's1' ? s1Score : s2Score;
        const addr = target === 's1' ? '0x1000' : '0x1008';
        setActiveThis({ name: target, address: addr, score: val });
        appendTrace(`${target}.getScore() const -> read-only *this @ ${addr} allowed; returned score=${val}.`);
    };

    const handleMutateInsideConst = () => {
        setActiveLine(null);
        setErrorLine(11);
        setConstErrorMsg("error: assignment of member 'Student::score' in read-only object (inside const method)");
        appendTrace("COMPILER ERROR in getScore() const: cannot assign 'score = 100' because 'this' is const Student*.");
    };

    const handleResetStudents = () => {
        setS1Score(0);
        setS2Score(0);
        setS1Initialized(false);
        setS2Initialized(false);
        setTotalStudents(0);
        setActiveThis(null);
        setConstErrorMsg(null);
        setErrorLine(null);
        setActiveLine(15);
        appendTrace('Reset Student::totalStudents = 0 and cleared s1 (0x1000) & s2 (0x1008).');
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 6.2
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('insideOutside')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'insideOutside'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Code2 className="w-3.5 h-3.5" />
                            1. Inside vs. Outside (::) Definitions
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('thisConstStatic')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'thisConstStatic'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Cpu className="w-3.5 h-3.5" />
                            2. this Pointer, const &amp; static Members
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
                                &gt;_ member_functions.cpp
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
                        <span>Scope Resolution: ClassName::fn</span>
                        <span className="text-[#2DD4BF]">Hidden Arg: ClassName* const this</span>
                    </div>
                </div>

                {/* Right Column: Interactive Playground */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'insideOutside' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* Dimension Controls + Object Memory Preview */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-2">
                                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] text-xs font-mono">
                                        <span className="text-[#475569] dark:text-[#94A3B8]">w =</span>
                                        <button
                                            type="button"
                                            onClick={() => setWidth((w) => Math.max(1, w - 1))}
                                            className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                        >
                                            -
                                        </button>
                                        <span className="w-5 text-center font-bold">{width}</span>
                                        <button
                                            type="button"
                                            onClick={() => setWidth((w) => Math.min(20, w + 1))}
                                            className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                        >
                                            +
                                        </button>
                                    </div>

                                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] text-xs font-mono">
                                        <span className="text-[#475569] dark:text-[#94A3B8]">h =</span>
                                        <button
                                            type="button"
                                            onClick={() => setHeight((h) => Math.max(1, h - 1))}
                                            className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                        >
                                            -
                                        </button>
                                        <span className="w-5 text-center font-bold">{height}</span>
                                        <button
                                            type="button"
                                            onClick={() => setHeight((h) => Math.min(20, h + 1))}
                                            className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <div className="flex items-center gap-2 px-2.5 py-1 rounded-lg bg-[#ECFDF5] text-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] border border-[#A7F3D0] dark:border-[#2DD4BF]/30 font-mono text-xs">
                                    <span>r.width={rectMem.width}</span>
                                    <span>·</span>
                                    <span>r.height={rectMem.height}</span>
                                    <span>·</span>
                                    <span className="font-bold">Area={rectMem.width * rectMem.height}</span>
                                </div>
                            </div>

                            {/* 2 Clickable Method Definition Style Cards */}
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                                {/* Card A: Inside Definition */}
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0B1416] p-3 flex flex-col justify-between gap-2.5">
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-xs font-bold">Card A — Inside Definition</span>
                                            <span className="font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full bg-[#ECFDF5] text-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] border border-[#A7F3D0] dark:border-[#2DD4BF]/30">
                                                Implicitly inline
                                            </span>
                                        </div>
                                        <div className="font-mono text-[11px] p-2 rounded-lg bg-[#FFFFFF] dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] text-slate-700 dark:text-slate-300">
                                            <div>class Rectangle {'{'}</div>
                                            <div className="pl-3 text-[#047857] dark:text-[#2DD4BF]">
                                                void setDimensions(int w, int h) {'{ ... }'}
                                            </div>
                                            <div>{'}'};</div>
                                        </div>
                                        <p className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                            Short 1-2 line methods defined inside the class body are automatically expanded inline at call sites.
                                        </p>
                                    </div>
                                    <button
                                        type="button"
                                        onClick={handleRunSetDimensions}
                                        className="w-full px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                    >
                                        Call r.setDimensions({width}, {height})
                                    </button>
                                </div>

                                {/* Card B: Outside Definition (::) + Trap */}
                                <div
                                    className={`rounded-xl border p-3 flex flex-col justify-between gap-2.5 transition-colors ${
                                        trapActive
                                            ? 'border-rose-300 bg-rose-50/70 dark:border-rose-400/40 dark:bg-rose-400/10'
                                            : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/70 dark:bg-[#0B1416]'
                                    }`}
                                >
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-xs font-bold">Card B — Outside Definition</span>
                                            <span
                                                className={`inline-flex items-center gap-1 font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full ${
                                                    trapActive
                                                        ? 'bg-rose-100 text-rose-700 dark:bg-rose-400/20 dark:text-rose-300'
                                                        : 'bg-[#ECFDF5] text-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF]'
                                                }`}
                                            >
                                                <Link2 className="w-3 h-3" />
                                                {trapActive ? 'Missing ::' : 'Rectangle::'}
                                            </span>
                                        </div>

                                        <div className="font-mono text-[11px] p-2 rounded-lg bg-[#FFFFFF] dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                            {trapActive ? (
                                                <div className="text-rose-600 dark:text-rose-300">
                                                    int area() const {'{ return width * height; }'}
                                                </div>
                                            ) : (
                                                <div className="text-[#047857] dark:text-[#2DD4BF]">
                                                    int <span className="underline font-bold">Rectangle::</span>area() const {'{ return width * height; }'}
                                                </div>
                                            )}
                                        </div>

                                        {trapActive ? (
                                            <div className="flex items-start gap-1.5 text-[11px] text-rose-700 dark:text-rose-300 font-medium">
                                                <AlertTriangle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
                                                <span>
                                                    Without <code className="font-mono">Rectangle::</code>, <code className="font-mono">area()</code> is a stray global function and cannot access private <code className="font-mono">width</code> or <code className="font-mono">height</code>!
                                                </span>
                                            </div>
                                        ) : (
                                            <p className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                                The scope resolution operator <code className="font-mono font-semibold">Rectangle::</code> glues the external body back to <code className="font-mono">class Rectangle</code>.
                                            </p>
                                        )}
                                    </div>

                                    <div className="flex flex-col gap-1.5">
                                        <button
                                            type="button"
                                            onClick={handleRunQualifiedArea}
                                            className="w-full px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                        >
                                            Run int Rectangle::area() const
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleTriggerMissingScopeTrap}
                                            className="w-full px-3 py-1.5 rounded-lg text-[11px] font-semibold bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 transition-colors"
                                        >
                                            Trap: Omit Rectangle:: (int area())
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* Single Shared static Box */}
                            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border border-amber-200 bg-amber-50/70 dark:border-amber-400/30 dark:bg-amber-400/15">
                                <div className="flex items-center gap-2">
                                    <Users className="w-4 h-4 text-amber-700 dark:text-amber-300" />
                                    <div>
                                        <div className="font-mono text-xs font-bold text-amber-900 dark:text-amber-300">
                                            static int Student::totalStudents = {totalStudents}
                                        </div>
                                        <div className="text-[11px] text-amber-800/80 dark:text-amber-200/80">
                                            ONE shared memory box for all Student objects (not duplicated inside s1 or s2)
                                        </div>
                                    </div>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleResetStudents}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-white/80 dark:bg-[#0B1416] border border-amber-200 dark:border-amber-400/30 text-amber-900 dark:text-amber-300 hover:bg-white transition-colors"
                                >
                                    <RotateCcw className="w-3 h-3" />
                                    Reset
                                </button>
                            </div>

                            {/* Hidden this Pointer Routing Banner */}
                            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] text-xs font-mono">
                                <div className="flex items-center gap-2">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">Hidden arg:</span>
                                    <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                        Student* const this = {activeThis ? `${activeThis.address} (${activeThis.name})` : 'idle'}
                                    </span>
                                </div>
                                {activeThis && (
                                    <span className="inline-flex items-center gap-1 text-[11px] text-[#047857] dark:text-[#2DD4BF]">
                                        this-&gt;score <ArrowRight className="w-3 h-3" /> {activeThis.score}
                                    </span>
                                )}
                            </div>

                            {/* 2 Student Objects (s1 & s2) */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {[
                                    { id: 's1', address: '0x1000', score: s1Score, sampleInput: 85 },
                                    { id: 's2', address: '0x1008', score: s2Score, sampleInput: 95 },
                                ].map((stu) => {
                                    const isSelected = activeThis?.name === stu.id;
                                    return (
                                        <div
                                            key={stu.id}
                                            className={`rounded-xl border p-2.5 flex flex-col gap-2 transition-colors ${
                                                isSelected
                                                    ? 'border-[#047857] bg-[#ECFDF5]/50 dark:border-[#2DD4BF] dark:bg-[#0B1416]'
                                                    : 'border-[#E2E8F0] bg-slate-50/70 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                            }`}
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="font-mono text-xs font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                                    Student {stu.id}
                                                </span>
                                                <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] text-slate-600 dark:text-slate-300">
                                                    this = {stu.address}
                                                </span>
                                            </div>

                                            <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-[#FFFFFF] dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-mono text-xs">
                                                <span className="text-[#475569] dark:text-[#94A3B8]">score</span>
                                                <span className="font-bold">{stu.score}</span>
                                            </div>

                                            <div className="grid grid-cols-2 gap-1.5">
                                                <button
                                                    type="button"
                                                    onClick={() => handleSetStudentScore(stu.id, stu.sampleInput)}
                                                    className="px-2 py-1.5 rounded-lg text-[11px] font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                                >
                                                    {stu.id}.setScore({stu.sampleInput})
                                                </button>
                                                <button
                                                    type="button"
                                                    onClick={() => handleReadConstScore(stu.id)}
                                                    className="px-2 py-1.5 rounded-lg text-[11px] font-semibold bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] dark:hover:bg-[#2DD4BF]/25 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 transition-colors"
                                                >
                                                    Read getScore()
                                                </button>
                                            </div>
                                        </div>
                                    );
                                })}
                            </div>

                            {/* const Method Guard */}
                            <div
                                className={`rounded-xl border p-2.5 flex flex-wrap items-center justify-between gap-2 ${
                                    constErrorMsg
                                        ? 'border-rose-300 bg-rose-50/70 dark:border-rose-400/40 dark:bg-rose-400/15'
                                        : 'border-[#E2E8F0] bg-slate-50/70 dark:border-[#1E2E33] dark:bg-[#0B1416]'
                                }`}
                            >
                                <div className="flex items-center gap-2 text-xs">
                                    {constErrorMsg ? (
                                        <ShieldAlert className="w-4 h-4 shrink-0 text-rose-600 dark:text-rose-300" />
                                    ) : (
                                        <ShieldCheck className="w-4 h-4 shrink-0 text-[#047857] dark:text-[#2DD4BF]" />
                                    )}
                                    <span
                                        className={
                                            constErrorMsg
                                                ? 'font-mono text-[11px] text-rose-700 dark:text-rose-300 font-semibold'
                                                : 'text-[11px] text-[#475569] dark:text-[#94A3B8]'
                                        }
                                    >
                                        {constErrorMsg ||
                                            'const Member Guard: getScore() const makes *this read-only so const Student objects stay safe.'}
                                    </span>
                                </div>
                                <button
                                    type="button"
                                    onClick={handleMutateInsideConst}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-400/20 dark:text-rose-300 dark:hover:bg-rose-400/30 transition-colors"
                                >
                                    <Lock className="w-3 h-3" />
                                    Try score = 100 inside getScore() const
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Compact Member Functions & Qualifiers Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Feature</span>
                            <span className="col-span-4">C++ Syntax</span>
                            <span className="col-span-4">Key Behavior</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.concept} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.concept}
                                    </span>
                                    <code className="col-span-4 font-mono text-[10.5px] text-[#047857] dark:text-[#2DD4BF] truncate">
                                        {row.syntax}
                                    </code>
                                    <span className="col-span-4 text-[#475569] dark:text-[#94A3B8]">
                                        {row.behavior}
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
                            &gt;_ C++ Module 6.2 Member Binding &amp; this-Pointer Trace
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

export default CppDataMembersFunctionsVisualizer;
