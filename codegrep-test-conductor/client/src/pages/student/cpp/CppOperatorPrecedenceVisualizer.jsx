import React, { useState, useEffect } from 'react';
import {
    Play,
    Pause,
    RotateCcw,
    SkipForward,
    Copy,
    Check,
    Terminal,
    ListOrdered,
    Sparkles,
    Layers,
    ArrowRight,
    ArrowLeft
} from 'lucide-react';

// ─── Synchronized Reference C++ Program ───────────────────────────────────────
const PREC_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int main() {',
    "    int res1 = 10 + 20 * 3;          // '*' beats '+' -> 10 + 60 = 70",
    "    int res2 = (10 + 20) * 3;        // '()' overrides all -> 30 * 3 = 90",
    '    int res3 = 24 / 6 * 2;           // Tie! Left-to-Right -> (24 / 6) * 2 = 8',
    '    bool res4 = 5 + 3 > 6 && 2 < 4;  // Math -> Relational -> Logical (true)',
    '    int a, b;',
    "    a = b = 15;                      // Right-to-Left '=' -> b = 15, then a = 15",
    '',
    '    cout << res1 << ", " << res2 << ", " << res3 << ", " << res4 << endl;',
    '    return 0;',
    '}'
];

// ─── 5 Expression Presets with Step-by-Step Reductions ────────────────────────
const EXPRESSIONS = [
    {
        id: 'mult',
        label: '10 + 20 * 3',
        line: 5,
        assoc: 'Left → Right',
        steps: [
            { expr: '10 + [20 * 3]', winner: '* (Precedence 2)', note: 'Multiplication (*) outranks Addition (+), so 20 * 3 goes first!' },
            { expr: '[10 + 60]', winner: '+ (Precedence 3)', note: 'Now only + remains: 10 + 60.' },
            { expr: '70', winner: 'Final Result', note: 'res1 = 70 (NOT 90!).' }
        ]
    },
    {
        id: 'parens',
        label: '(10 + 20) * 3',
        line: 6,
        assoc: 'Left → Right',
        steps: [
            { expr: '[(10 + 20)] * 3', winner: '() (Precedence 1)', note: 'Parentheses () always have the highest priority—even above *!' },
            { expr: '[30 * 3]', winner: '* (Precedence 2)', note: 'Now multiply 30 * 3.' },
            { expr: '90', winner: 'Final Result', note: 'res2 = 90!' }
        ]
    },
    {
        id: 'tie',
        label: '24 / 6 * 2',
        line: 7,
        assoc: 'Left → Right (Tie-Breaker)',
        steps: [
            { expr: '[24 / 6] * 2', winner: '/ wins Left → Right', note: 'Tie! Both / and * share Precedence 2, so Left-to-Right runs 24 / 6 first (NOT 6 * 2!).' },
            { expr: '[4 * 2]', winner: '* (Precedence 2)', note: 'Now multiply 4 * 2.' },
            { expr: '8', winner: 'Final Result', note: 'res3 = 8 (doing 6 * 2 first would wrongly give 2!).' }
        ]
    },
    {
        id: 'logic',
        label: '5 + 3 > 6 && 2 < 4',
        line: 8,
        assoc: 'Left → Right',
        steps: [
            { expr: '[5 + 3] > 6 && 2 < 4', winner: '+ (Math First)', note: 'Arithmetic (+) runs before Relational (> or <).' },
            { expr: '[8 > 6] && [2 < 4]', winner: '> and < (Relational)', note: 'Relational comparisons run next: (8 > 6) is true, (2 < 4) is true.' },
            { expr: '[true && true]', winner: '&& (Logical AND)', note: 'Logical && runs last: true && true -> res4 = 1 (true)!' }
        ]
    },
    {
        id: 'assign',
        label: 'a = b = 15',
        line: 10,
        assoc: 'Right → Left',
        steps: [
            { expr: 'a = [b = 15]', winner: '= (Right → Left!)', note: 'Assignment (=) groups Right-to-Left! So b = 15 executes first.' },
            { expr: '[a = 15]', winner: '= (Right → Left!)', note: 'The value 15 is then passed left into a = 15.' },
            { expr: 'a = 15, b = 15', winner: 'Final State', note: 'Both b and a now hold 15!' }
        ]
    }
];

const ASSOC_ROWS = [
    { op: '( )', name: 'Parentheses', rank: '1 (Highest)', dir: 'Left → Right' },
    { op: '*  /  %', name: 'Multiplicative', rank: '2', dir: 'Left → Right' },
    { op: '+  -', name: 'Additive', rank: '3', dir: 'Left → Right' },
    { op: '<  >  <=  >=', name: 'Relational', rank: '4', dir: 'Left → Right' },
    { op: '&&  ||', name: 'Logical AND / OR', rank: '5', dir: 'Left → Right' },
    { op: '=  +=  -=', name: 'Assignment', rank: '6 (Lowest)', dir: 'Right → Left' }
];

export default function CppOperatorPrecedenceVisualizer() {
    const [exprId, setExprId] = useState('mult');
    const [stepIdx, setStepIdx] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'Precedence Lab ready: Pick any expression above and step through its reduction!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    const activeExpr = EXPRESSIONS.find((e) => e.id === exprId) || EXPRESSIONS[0];
    const curStep = activeExpr.steps[Math.min(stepIdx, activeExpr.steps.length - 1)];

    useEffect(() => {
        if (!isPlaying || stepIdx >= activeExpr.steps.length - 1) return undefined;
        const timer = setTimeout(() => {
            setStepIdx((idx) => {
                const next = Math.min(idx + 1, activeExpr.steps.length - 1);
                pushLog(`${activeExpr.label}: ${activeExpr.steps[next].expr} (${activeExpr.steps[next].winner})`);
                if (next >= activeExpr.steps.length - 1) setIsPlaying(false);
                return next;
            });
        }, 1100);
        return () => clearTimeout(timer);
    }, [isPlaying, stepIdx, activeExpr]);

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(PREC_LINES.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Header Strip Only */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 2.6
                </span>
                <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold">
                    <ListOrdered className="w-3.5 h-3.5" />
                    <span>Precedence &amp; Associativity</span>
                </div>
            </div>

            {/* Single Unified Two-Column Studio */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
                {/* LEFT COLUMN (5 cols): macOS Reference Code Window */}
                <div className="lg:col-span-5 bg-[#0D181B] rounded-2xl border border-[#1E2E33] shadow-lg overflow-hidden flex flex-col">
                    <div className="px-4 py-2.5 bg-[#111E22] border-b border-[#1E2E33] flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                            <div className="flex items-center gap-1.5 mr-1">
                                <span className="w-2.5 h-2.5 rounded-full bg-[#EF4444]" />
                                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                                <span className="w-2.5 h-2.5 rounded-full bg-[#22C55E]" />
                            </div>
                            <Terminal className="w-3.5 h-3.5 text-[#2DD4BF]" />
                            <span className="font-mono text-xs font-semibold text-slate-200">
                                &gt;_ precedence_lab.cpp
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-[#2DD4BF]/15 text-[#5EEAD4] border border-[#2DD4BF]/30">
                                C++17
                            </span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md text-[11px] font-medium bg-[#142327] text-slate-200 hover:bg-[#1E2E33] border border-[#263B42]"
                            >
                                {copied ? <Check className="w-3 h-3 text-[#2DD4BF]" /> : <Copy className="w-3 h-3" />}
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    <div className="p-3.5 font-mono text-[11.5px] leading-relaxed overflow-x-auto">
                        {PREC_LINES.map((line, idx) => {
                            const lineNum = idx + 1;
                            const isActive = activeExpr.line === lineNum;
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isActive
                                            ? 'bg-[#2DD4BF]/15 border-l-2 border-[#2DD4BF] text-white'
                                            : 'text-slate-300 border-l-2 border-transparent'
                                    }`}
                                >
                                    <span className="w-6 shrink-0 select-none text-slate-500 text-right mr-3">
                                        {lineNum}
                                    </span>
                                    <span className="whitespace-pre">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="px-4 py-2 bg-[#111E22] border-t border-[#1E2E33] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                        <span className="text-slate-400">
                            Rule: <span className="text-[#2DD4BF] font-semibold">Highest Rank Wins</span>
                        </span>
                        <span className="text-slate-400">
                            Tie-Breaker: <span className="text-[#2DD4BF] font-semibold">Associativity</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Expression Reducer */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    {/* Expression Preset Selector */}
                    <div className="space-y-2">
                        <span className="text-xs font-bold block">Pick an Expression to Reduce Step-by-Step:</span>
                        <div className="flex flex-wrap gap-1.5">
                            {EXPRESSIONS.map((ex) => (
                                <button
                                    key={ex.id}
                                    type="button"
                                    onClick={() => {
                                        setIsPlaying(false);
                                        setExprId(ex.id);
                                        setStepIdx(0);
                                        pushLog(`Loaded "${ex.label}" (Associativity: ${ex.assoc})`);
                                    }}
                                    className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border transition-colors ${
                                        exprId === ex.id
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    {ex.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Playback Controls */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold bg-[#FEF3C7] text-[#B45309] dark:bg-amber-400/15 dark:text-amber-300">
                            {activeExpr.assoc.includes('Right → Left') ? <ArrowLeft className="w-3 h-3" /> : <ArrowRight className="w-3 h-3" />}
                            {activeExpr.assoc}
                        </span>
                        <div className="flex flex-wrap items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => setIsPlaying((p) => !p)}
                                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white dark:bg-[#2DD4BF] dark:hover:bg-[#5EEAD4] dark:text-[#091315]"
                            >
                                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                {isPlaying ? 'Pause' : 'Auto-Reduce'}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsPlaying(false);
                                    const next = (stepIdx + 1) % activeExpr.steps.length;
                                    setStepIdx(next);
                                    pushLog(`${activeExpr.label}: ${activeExpr.steps[next].expr}`);
                                }}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#0D181B]"
                            >
                                Next Step ▶
                                <SkipForward className="w-3.5 h-3.5" />
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsPlaying(false);
                                    setStepIdx(0);
                                }}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#0D181B] text-[#475569] dark:text-[#94A3B8]"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Reset
                            </button>
                        </div>
                    </div>

                    {/* Live Reduction Box */}
                    <div className="p-4 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] space-y-2.5">
                        <div className="flex items-center justify-between text-[11px] font-mono text-[#475569] dark:text-[#94A3B8]">
                            <span>Step {stepIdx + 1} of {activeExpr.steps.length}</span>
                            <span className="font-bold text-[#0F766E] dark:text-[#2DD4BF]">{curStep.winner}</span>
                        </div>
                        <div className="font-mono text-lg sm:text-xl font-bold text-center py-2 text-[#0F172A] dark:text-[#F8FAFC]">
                            {curStep.expr}
                        </div>
                        <div className="p-2.5 rounded-lg bg-[#ECFDF5] dark:bg-[#2DD4BF]/10 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 text-xs text-[#047857] dark:text-[#5EEAD4] flex items-start gap-2">
                            <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                            <span>{curStep.note}</span>
                        </div>
                    </div>

                    {/* Interactive Parentheses () Override Toggle */}
                    <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] flex flex-wrap items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[#475569] dark:text-[#94A3B8]">
                            Parentheses <code className="font-mono font-bold">( )</code> Override Toggle:
                        </span>
                        <button
                            type="button"
                            onClick={() => {
                                setIsPlaying(false);
                                const nextId = exprId === 'parens' ? 'mult' : 'parens';
                                setExprId(nextId);
                                setStepIdx(0);
                                pushLog(
                                    nextId === 'parens'
                                        ? 'Parentheses ON: (10 + 20) * 3 = 90 — () overrides *!'
                                        : 'Parentheses OFF: 10 + 20 * 3 = 70 — * beats +!'
                                );
                            }}
                            className={`px-3 py-1.5 rounded-lg font-mono text-xs font-bold border transition-colors ${
                                exprId === 'parens'
                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                    : 'bg-white dark:bg-[#111E22] border-[#CBD5E1] dark:border-[#263B42]'
                            }`}
                        >
                            {exprId === 'parens' ? '(10 + 20) * 3 = 90 [ON]' : '10 + 20 * 3 = 70 [Add ()]'}
                        </button>
                    </div>

                    {/* Compact Associativity Table */}
                    <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                        <table className="w-full text-left border-collapse text-xs">
                            <thead>
                                <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                    <th className="py-2 px-3 font-semibold flex items-center gap-1">
                                        <Layers className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" />
                                        Operators
                                    </th>
                                    <th className="py-2 px-3 font-semibold">Category</th>
                                    <th className="py-2 px-3 font-semibold">Rank</th>
                                    <th className="py-2 px-3 font-semibold">Associativity</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {ASSOC_ROWS.map((r) => (
                                    <tr key={r.name} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                        <td className="py-1.5 px-3 font-mono font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">
                                            {r.op}
                                        </td>
                                        <td className="py-1.5 px-3">{r.name}</td>
                                        <td className="py-1.5 px-3 font-mono">{r.rank}</td>
                                        <td className="py-1.5 px-3 font-semibold whitespace-nowrap">{r.dir}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="rounded-2xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-slate-300 p-4 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1E2E33] pb-1.5 mb-1.5">
                    <span className="font-bold text-[#0F172A] dark:text-[#2DD4BF]">
                        &gt;_ C++ Module 2.6 Step-by-Step Reduction Trace
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">Real-Time Trace</span>
                </div>
                {logs.map((entry, idx) => (
                    <div key={idx} className={idx === 0 ? 'font-semibold text-[#0F172A] dark:text-white' : 'opacity-75'}>
                        &gt; {entry}
                    </div>
                ))}
            </div>
        </div>
    );
}
