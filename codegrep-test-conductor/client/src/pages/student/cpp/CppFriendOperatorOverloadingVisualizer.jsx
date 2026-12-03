import React, { useState } from 'react';
import {
    AlertTriangle,
    ArrowRight,
    Check,
    Copy,
    Handshake,
    Printer,
    RotateCcw,
    Sparkles,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'class Meter {',
    'private:',
    '    int cm;',
    'public:',
    '    Meter(int val = 0) : cm(val) {}',
    '',
    '    // Friend Binary \'+\': handles BOTH (Meter + int) AND (int + Meter)!',
    '    friend Meter operator+(int bonus, const Meter& m) {',
    '        return Meter(bonus + m.cm);            // 2 explicit params, NO \'this\'!',
    '    }',
    '',
    '    // Friend \'<<\': left operand is ostream (cout), NOT Meter!',
    '    friend ostream& operator<<(ostream& out, const Meter& m) {',
    '        out << m.cm << " cm";',
    '        return out;                            // Returns cout for chaining!',
    '    }',
    '};',
    '',
    'int main() {',
    '    Meter m1(150);',
    '    Meter m2 = 50 + m1;                        // Rewrites to: operator+(50, m1) -> 200 cm',
    '    cout << m2 << endl;                        // Rewrites to: operator<<(cout, m2)',
    '    return 0;',
    '}',
];

const COMPARE_ROWS = [
    { feature: 'Binary Parameters', member: '1 param (this + rhs)', friend: '2 params (lhs + rhs)' },
    { feature: 'Left Operand', member: 'MUST be class object', friend: 'Can be int, cout, or object' },
    { feature: '50 + m1?', member: 'Fails (50.operator+ illegal)', friend: 'Works via operator+(50, m1)' },
    { feature: 'cout << m2?', member: 'Impossible (cout is std::ostream)', friend: 'Works via operator<<(cout, m2)' },
];

const CppFriendOperatorOverloadingVisualizer = () => {
    const [bonus, setBonus] = useState(50);
    const [m1Cm, setM1Cm] = useState(150);
    const [m2Cm, setM2Cm] = useState(200);
    const [streamOut, setStreamOut] = useState('200 cm');
    const [activeLine, setActiveLine] = useState(24);
    const [errorLine, setErrorLine] = useState(null);
    const [memberTrap, setMemberTrap] = useState(false);
    const [copied, setCopied] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'Meter m1(150); -> 50 + m1 rewrote to operator+(50, m1) -> Meter m2(200).',
        'cout << m2 rewrote to operator<<(cout, m2) -> printed "200 cm".',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(CODE_LINES.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const handleRunFriendPlus = () => {
        setMemberTrap(false);
        setErrorLine(null);
        setActiveLine(11);
        const total = bonus + m1Cm;
        setM2Cm(total);
        appendTrace(
            `${bonus} + m1 -> compiler called friend operator+(${bonus}, m1) (2 params, no 'this') -> Meter m2(${total}).`
        );
    };

    const handleRunFriendStream = () => {
        setMemberTrap(false);
        setErrorLine(null);
        setActiveLine(16);
        const formatted = `${m2Cm} cm`;
        setStreamOut(formatted);
        appendTrace(
            `cout << m2 -> compiler called friend operator<<(cout, m2) -> wrote "${formatted}" and returned ostream& out.`
        );
    };

    const handleToggleMemberTrap = () => {
        setMemberTrap((prev) => {
            const next = !prev;
            if (next) {
                setActiveLine(null);
                setErrorLine(11);
                appendTrace(
                    `MEMBER TRAP: ${bonus}.operator+(m1) is impossible because int (${bonus}) is a primitive with NO member functions!`
                );
            } else {
                setErrorLine(null);
                setActiveLine(11);
                appendTrace('Restored friend operator+(int, const Meter&) — symmetric int + Meter compiles cleanly!');
            }
            return next;
        });
    };

    const handleReset = () => {
        setBonus(50);
        setM1Cm(150);
        setM2Cm(200);
        setStreamOut('200 cm');
        setActiveLine(24);
        setErrorLine(null);
        setMemberTrap(false);
        appendTrace('Reset: bonus = 50, m1 = 150 cm, m2 = 200 cm.');
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Strip Only */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 8.2
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Handshake className="w-3.5 h-3.5" />
                        Overloading using Friend Function (5 + obj &amp; cout &lt;&lt; obj)
                    </span>
                </div>
            </div>

            {/* Main 2-Column Single Unified Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS Reference Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ friend_operator.cpp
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

                    <div className="py-2 text-[11.5px] leading-relaxed font-mono overflow-x-auto flex-1">
                        {CODE_LINES.map((line, idx) => {
                            const lineNum = idx + 1;
                            const isError = errorLine === lineNum;
                            const isActive = !isError && activeLine === lineNum;
                            return (
                                <div
                                    key={lineNum}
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
                        <span>Member Binary: 1 Param (this + rhs)</span>
                        <span className="text-[#2DD4BF]">Friend Binary: 2 Params (lhs + rhs)</span>
                    </div>
                </div>

                {/* Right Column: Symmetric Friend Operator & Stream Playground */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {/* Inputs + Action Buttons */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                        <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                            <div className="flex flex-wrap items-center gap-2 font-mono text-xs">
                                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">int bonus =</span>
                                    <input
                                        type="number"
                                        value={bonus}
                                        onChange={(e) => setBonus(Number(e.target.value) || 0)}
                                        className="w-14 px-1.5 py-0.5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] text-center font-bold"
                                    />
                                </div>
                                <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-slate-50 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    <span className="text-[#475569] dark:text-[#94A3B8]">m1.cm =</span>
                                    <input
                                        type="number"
                                        value={m1Cm}
                                        onChange={(e) => setM1Cm(Number(e.target.value) || 0)}
                                        className="w-16 px-1.5 py-0.5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] text-center font-bold"
                                    />
                                </div>
                            </div>

                            <button
                                type="button"
                                onClick={handleReset}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] dark:border-[#1E2E33] hover:bg-slate-100 dark:hover:bg-[#18282D] transition-colors"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Reset
                            </button>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex flex-wrap items-center gap-2">
                            <button
                                type="button"
                                onClick={handleRunFriendPlus}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                            >
                                <Sparkles className="w-3.5 h-3.5" />
                                Run {bonus} + m1 (Friend +)
                            </button>
                            <button
                                type="button"
                                onClick={handleRunFriendStream}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] dark:hover:bg-[#2DD4BF]/25 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 transition-colors"
                            >
                                <Printer className="w-3.5 h-3.5" />
                                Run cout &lt;&lt; m2 (Friend &lt;&lt;)
                            </button>
                            <button
                                type="button"
                                onClick={handleToggleMemberTrap}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                    memberTrap
                                        ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300 border border-rose-400/40'
                                        : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30'
                                }`}
                            >
                                <AlertTriangle className="w-3 h-3" />
                                Trap: Member-Only {bonus} + m1
                            </button>
                        </div>

                        {memberTrap && (
                            <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300">
                                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                                <span>
                                    <strong>error: no match for &apos;operator+&apos;</strong> — A member operator tries <code className="font-mono">{bonus}.operator+(m1)</code>, which is impossible because <code className="font-mono">int</code> is not a class! Only a <code className="font-mono font-bold">friend</code> function takes <code className="font-mono">({bonus}, m1)</code>.
                                </span>
                            </div>
                        )}

                        {/* 2-Parameter Rewrite Cards */}
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 font-mono text-xs">
                            <div className="rounded-xl border border-amber-200 bg-amber-50/70 dark:border-amber-400/30 dark:bg-amber-400/15 p-3 space-y-1.5">
                                <div className="font-bold text-amber-900 dark:text-amber-300">
                                    1. Symmetric Friend &apos;+&apos;
                                </div>
                                <div className="text-[11px] flex items-center gap-1 text-amber-800 dark:text-amber-200">
                                    <span>{bonus} + m1</span>
                                    <ArrowRight className="w-3 h-3" />
                                    <span className="font-bold">operator+({bonus}, m1)</span>
                                </div>
                                <div className="px-2.5 py-1 rounded bg-white dark:bg-[#0B1416] border border-amber-200 dark:border-amber-400/30 font-bold">
                                    Meter m2({m2Cm} cm)
                                </div>
                            </div>

                            <div className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/30 dark:bg-[#0B1416] p-3 space-y-1.5">
                                <div className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                    2. Stream Friend &apos;&lt;&lt;&apos;
                                </div>
                                <div className="text-[11px] flex items-center gap-1 text-[#047857] dark:text-[#2DD4BF]">
                                    <span>cout &lt;&lt; m2</span>
                                    <ArrowRight className="w-3 h-3" />
                                    <span className="font-bold">operator&lt;&lt;(cout, m2)</span>
                                </div>
                                <div className="px-2.5 py-1 rounded bg-white dark:bg-[#111E22] border border-[#A7F3D0] dark:border-[#2DD4BF]/30 font-bold">
                                    &quot;{streamOut}&quot;
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Compact Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Comparison</span>
                            <span className="col-span-4">Member Operator</span>
                            <span className="col-span-4">Friend Operator</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {COMPARE_ROWS.map((row) => (
                                <div key={row.feature} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.feature}
                                    </span>
                                    <span className="col-span-4 font-mono text-[10.5px] text-[#475569] dark:text-[#94A3B8]">
                                        {row.member}
                                    </span>
                                    <span className="col-span-4 font-mono text-[10.5px] text-[#047857] dark:text-[#2DD4BF]">
                                        {row.friend}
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
                            &gt;_ C++ Module 8.2 Symmetric Operand &amp; Stream Operator Trace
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

export default CppFriendOperatorOverloadingVisualizer;
