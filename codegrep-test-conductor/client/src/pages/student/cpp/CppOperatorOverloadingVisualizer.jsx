import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    Copy,
    Plus,
    RotateCcw,
    Sparkles,
    Terminal,
    Zap,
} from 'lucide-react';

const TAB_CODES = {
    unary: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'class Score {',
        'public:',
        '    int pts;',
        '    Score(int p) : pts(p) {}',
        '    Score operator-() const { return Score(-pts); }   // Unary minus: -s1 -> s1.operator-()',
        '    Score& operator++() { ++pts; return *this; }      // Prefix ++s1 (0 params!)',
        '    Score operator++(int) {                           // Postfix s1++ (dummy \'int\' tag!)',
        '        Score old = *this; pts++; return old;',
        '    }',
        '};',
    ],
    binary: [
        'class Complex {',
        'public:',
        '    int real, imag;',
        '    Complex(int r = 0, int i = 0) : real(r), imag(i) {}',
        '',
        '    // c1 + c2 secretly translates to: c1.operator+(c2)',
        '    Complex operator+(const Complex& rhs) const {',
        '        return Complex(real + rhs.real, imag + rhs.imag);',
        '    }',
        '};',
        '',
        'int main() {',
        '    Complex c1(3, 4), c2(5, 2);',
        '    Complex c3 = c1 + c2;          // Result: 8 + 6i',
        '    return 0;',
        '}',
    ],
};

const QUICK_REF_ROWS = [
    {
        kind: 'Unary Minus (-s1)',
        sig: 'Score operator-() const',
        rewrite: 's1.operator-()',
        thisRole: 's1 (only operand)',
        rule: '0 parameters; usually const',
    },
    {
        kind: 'Prefix (++s1)',
        sig: 'Score& operator++()',
        rewrite: 's1.operator++()',
        thisRole: 's1 (mutated first)',
        rule: '0 parameters; returns *this',
    },
    {
        kind: 'Postfix (s1++)',
        sig: 'Score operator++(int)',
        rewrite: 's1.operator++(0)',
        thisRole: 's1 (old copy returned)',
        rule: 'Dummy int param distinguishes postfix',
    },
    {
        kind: 'Binary (c1 + c2)',
        sig: 'Complex operator+(const Complex&)',
        rewrite: 'c1.operator+(c2)',
        thisRole: 'c1 (left operand); rhs = c2',
        rule: 'Precedence & arity cannot change',
    },
];

const CppOperatorOverloadingVisualizer = () => {
    const [activeTab, setActiveTab] = useState('unary');
    const [copied, setCopied] = useState(false);
    const [activeLine, setActiveLine] = useState(8);
    const [errorLine, setErrorLine] = useState(null);

    // Tab 1 state: Unary Operators
    const [pts, setPts] = useState(10);
    const [unaryResult, setUnaryResult] = useState({
        call: 's1.operator-()',
        returned: '-10 (temp Score)',
        dummyInt: false,
    });

    // Tab 2 state: Binary Operators
    const [c1, setC1] = useState({ real: 3, imag: 4 });
    const [c2, setC2] = useState({ real: 5, imag: 2 });
    const [c3, setC3] = useState({ real: 8, imag: 6 });
    const [forbiddenTrap, setForbiddenTrap] = useState(false);

    // Console trace
    const [traceLogs, setTraceLogs] = useState([
        'Score s1(10); initialized.',
        'Compiler translates -s1 -> s1.operator-() -> returns Score(-10) without mutating s1.',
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
        setForbiddenTrap(false);
        if (tab === 'unary') {
            setActiveLine(8);
            appendTrace('Switched to Tab 1: Unary Operators (-obj, ++obj, obj++).');
        } else {
            setActiveLine(7);
            appendTrace('Switched to Tab 2: Binary Operators (c1 + c2 -> c1.operator+(c2)).');
        }
    };

    // Tab 1 Handlers
    const handleUnaryMinus = () => {
        setErrorLine(null);
        setActiveLine(8);
        setUnaryResult({
            call: 's1.operator-()',
            returned: `Score(${-pts}) — s1.pts stays ${pts}`,
            dummyInt: false,
        });
        appendTrace(`-s1 -> compiler called s1.operator-() -> returned Score(${-pts}); s1.pts unchanged (${pts}).`);
    };

    const handlePrefixInc = () => {
        setErrorLine(null);
        setActiveLine(9);
        const next = pts + 1;
        setPts(next);
        setUnaryResult({
            call: 's1.operator++()',
            returned: `${next} (incremented first!)`,
            dummyInt: false,
        });
        appendTrace(`++s1 -> compiler called s1.operator++() (0 params) -> pts became ${next}, returned ${next}.`);
    };

    const handlePostfixInc = () => {
        setErrorLine(null);
        setActiveLine(10);
        const old = pts;
        const next = pts + 1;
        setPts(next);
        setUnaryResult({
            call: 's1.operator++(0)  [dummy int!]',
            returned: `${old} (old copy; s1.pts is now ${next})`,
            dummyInt: true,
        });
        appendTrace(`s1++ -> compiler called s1.operator++(0) (dummy int!) -> returned old ${old}, s1.pts bumped to ${next}.`);
    };

    const handleResetUnary = () => {
        setPts(10);
        setActiveLine(8);
        setErrorLine(null);
        setUnaryResult({
            call: 's1.operator-()',
            returned: '-10 (temp Score)',
            dummyInt: false,
        });
        appendTrace('Reset Score s1(10).');
    };

    // Tab 2 Handlers
    const handleBinaryAdd = () => {
        setForbiddenTrap(false);
        setErrorLine(null);
        setActiveLine(7);
        const res = { real: c1.real + c2.real, imag: c1.imag + c2.imag };
        setC3(res);
        appendTrace(
            `c1 + c2 -> translated to c1.operator+(c2) -> (${c1.real}+${c2.real}) + (${c1.imag}+${c2.imag})i = ${res.real} + ${res.imag}i.`
        );
    };

    const handleForbiddenTrap = () => {
        setForbiddenTrap((prev) => {
            const next = !prev;
            if (next) {
                setActiveLine(null);
                setErrorLine(7);
                appendTrace("COMPILER ERROR: cannot overload '::', '.', '.*', '?:', or 'sizeof'!");
            } else {
                setErrorLine(null);
                setActiveLine(7);
                appendTrace('Cleared forbidden-operator trap and returned to Complex::operator+.');
            }
            return next;
        });
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 8.1
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('unary')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'unary'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Zap className="w-3.5 h-3.5" />
                            1. Unary Operators (-obj, ++obj, obj++)
                        </button>
                        <button
                            type="button"
                            onClick={() => handleSwitchTab('binary')}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'binary'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Plus className="w-3.5 h-3.5" />
                            2. Binary Operators (c1 + c2)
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
                                &gt;_ operator_overloading.cpp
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
                        <span>Syntax: ReturnType operator@(params)</span>
                        <span className="text-[#2DD4BF]">Secret Call: obj.operator@(arg)</span>
                    </div>
                </div>

                {/* Right Column: Interactive Playground */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'unary' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* Score s1 Card + Reset */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex items-center gap-2 font-mono text-xs">
                                    <span className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">Score s1:</span>
                                    <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                        <span className="text-[#475569] dark:text-[#94A3B8]">pts =</span>
                                        <button
                                            type="button"
                                            onClick={() => setPts((p) => p - 1)}
                                            className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                        >
                                            -
                                        </button>
                                        <span className="w-6 text-center font-bold">{pts}</span>
                                        <button
                                            type="button"
                                            onClick={() => setPts((p) => p + 1)}
                                            className="w-5 h-5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] font-bold"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <button
                                    type="button"
                                    onClick={handleResetUnary}
                                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] dark:border-[#1E2E33] hover:bg-slate-100 dark:hover:bg-[#18282D] transition-colors"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" />
                                    Reset
                                </button>
                            </div>

                            {/* 3 Unary Operator Buttons */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                <button
                                    type="button"
                                    onClick={handleUnaryMinus}
                                    className="px-3 py-2 rounded-xl text-xs font-semibold bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] dark:hover:bg-[#2DD4BF]/25 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 transition-colors"
                                >
                                    Run -s1
                                </button>
                                <button
                                    type="button"
                                    onClick={handlePrefixInc}
                                    className="px-3 py-2 rounded-xl text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                >
                                    Run ++s1 (Prefix)
                                </button>
                                <button
                                    type="button"
                                    onClick={handlePostfixInc}
                                    className="px-3 py-2 rounded-xl text-xs font-semibold bg-amber-100 text-amber-900 hover:bg-amber-200 dark:bg-amber-400/15 dark:text-amber-300 dark:hover:bg-amber-400/25 border border-amber-200 dark:border-amber-400/30 transition-colors"
                                >
                                    Run s1++ (Postfix)
                                </button>
                            </div>

                            {/* Secret Compiler Translation Box */}
                            <div
                                className={`rounded-xl border p-3 space-y-1.5 font-mono text-xs ${
                                    unaryResult.dummyInt
                                        ? 'border-amber-200 bg-amber-50/70 dark:border-amber-400/30 dark:bg-amber-400/15'
                                        : 'border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/30 dark:bg-[#0B1416]'
                                }`}
                            >
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-[11px] uppercase font-semibold text-[#475569] dark:text-[#94A3B8]">
                                        Secret Compiler Translation
                                    </span>
                                    <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                        {unaryResult.call}
                                    </span>
                                </div>
                                <div className="flex items-center justify-between px-2.5 py-1.5 rounded-lg bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">Returned:</span>
                                    <span className="font-bold">{unaryResult.returned}</span>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <button
                                    type="button"
                                    onClick={handleBinaryAdd}
                                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                >
                                    <Sparkles className="w-3.5 h-3.5" />
                                    Execute c1 + c2
                                </button>

                                <button
                                    type="button"
                                    onClick={handleForbiddenTrap}
                                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                        forbiddenTrap
                                            ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300 border border-rose-400/40'
                                            : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30'
                                    }`}
                                >
                                    <AlertTriangle className="w-3 h-3" />
                                    Try Forbidden Operators (::, ., sizeof, ?:)
                                </button>
                            </div>

                            {forbiddenTrap && (
                                <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300">
                                    <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                                    <span>
                                        <strong>Compiler Error: cannot overload &apos;::&apos;, &apos;.&apos;, &apos;.*&apos;, &apos;?:&apos;, or &apos;sizeof&apos;!</strong> C++ forbids overloading those 5 operators so core language semantics stay predictable.
                                    </span>
                                </div>
                            )}

                            {/* c1 (this) + c2 (rhs) -> c3 */}
                            <div className="grid grid-cols-1 sm:grid-cols-11 gap-2 items-center font-mono text-xs">
                                {/* c1 */}
                                <div className="sm:col-span-4 rounded-xl border border-amber-200 bg-amber-50/70 dark:border-amber-400/30 dark:bg-amber-400/15 p-2.5 space-y-1.5">
                                    <div className="flex items-center justify-between">
                                        <span className="font-bold text-amber-900 dark:text-amber-300">c1 (this)</span>
                                        <span className="text-[10px]">Left Caller</span>
                                    </div>
                                    <div className="flex items-center justify-between gap-1">
                                        <span>r:</span>
                                        <input
                                            type="number"
                                            value={c1.real}
                                            onChange={(e) => setC1((v) => ({ ...v, real: Number(e.target.value) || 0 }))}
                                            className="w-14 px-1.5 py-0.5 rounded bg-white dark:bg-[#0B1416] border border-amber-200 dark:border-amber-400/30 text-center font-bold"
                                        />
                                        <span>i:</span>
                                        <input
                                            type="number"
                                            value={c1.imag}
                                            onChange={(e) => setC1((v) => ({ ...v, imag: Number(e.target.value) || 0 }))}
                                            className="w-14 px-1.5 py-0.5 rounded bg-white dark:bg-[#0B1416] border border-amber-200 dark:border-amber-400/30 text-center font-bold"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-1 flex justify-center font-bold text-base text-[#047857] dark:text-[#2DD4BF]">
                                    +
                                </div>

                                {/* c2 */}
                                <div className="sm:col-span-4 rounded-xl border border-[#E2E8F0] bg-slate-50 dark:border-[#1E2E33] dark:bg-[#0B1416] p-2.5 space-y-1.5">
                                    <div className="flex items-center justify-between">
                                        <span className="font-bold">c2 (rhs)</span>
                                        <span className="text-[10px] text-[#475569] dark:text-[#94A3B8]">Right Arg</span>
                                    </div>
                                    <div className="flex items-center justify-between gap-1">
                                        <span>r:</span>
                                        <input
                                            type="number"
                                            value={c2.real}
                                            onChange={(e) => setC2((v) => ({ ...v, real: Number(e.target.value) || 0 }))}
                                            className="w-14 px-1.5 py-0.5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] text-center font-bold"
                                        />
                                        <span>i:</span>
                                        <input
                                            type="number"
                                            value={c2.imag}
                                            onChange={(e) => setC2((v) => ({ ...v, imag: Number(e.target.value) || 0 }))}
                                            className="w-14 px-1.5 py-0.5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] text-center font-bold"
                                        />
                                    </div>
                                </div>

                                <div className="sm:col-span-2 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/30 dark:bg-[#0B1416] p-2.5 text-center">
                                    <div className="text-[10px] text-[#047857] dark:text-[#2DD4BF] font-bold inline-flex items-center gap-0.5">
                                        <ArrowRight className="w-3 h-3" /> c3
                                    </div>
                                    <div className="font-bold text-xs mt-1">
                                        {c3.real} + {c3.imag}i
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Compact Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Operator</span>
                            <span className="col-span-3">Signature</span>
                            <span className="col-span-3">Translation</span>
                            <span className="col-span-3">Who Is this?</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.kind} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.kind}
                                    </span>
                                    <code className="col-span-3 font-mono text-[10.5px] text-[#047857] dark:text-[#2DD4BF] truncate">
                                        {row.sig}
                                    </code>
                                    <code className="col-span-3 font-mono text-[10.5px] text-[#0F172A] dark:text-slate-200 truncate">
                                        {row.rewrite}
                                    </code>
                                    <span className="col-span-3 text-[#475569] dark:text-[#94A3B8]">
                                        {row.thisRole}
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
                            &gt;_ C++ Module 8.1 Compiler Rewrite &amp; Operator Call Trace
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

export default CppOperatorOverloadingVisualizer;
