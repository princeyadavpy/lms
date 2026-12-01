import React, { useState, useEffect, useMemo } from 'react';
import {
    Play,
    Pause,
    RotateCcw,
    SkipForward,
    SkipBack,
    Copy,
    Check,
    Terminal,
    RefreshCw,
    Layers
} from 'lucide-react';

// ─── Synchronized Reference C++ Program ───────────────────────────────────────
const WHILE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int main() {',
    '    int startVal = 1;                // Try changing to 10 (already > 3)!',
    '',
    '    // 1. while Loop (Entry-Controlled: Checks BEFORE entering)',
    '    int w = startVal;',
    '    while (w <= 3) {',
    '        cout << "while: " << w << endl;',
    '        w++;',
    '    }',
    '',
    '    // 2. do-while Loop (Exit-Controlled: Enters ONCE, checks AFTER)',
    '    int d = startVal;',
    '    do {',
    '        cout << "do-while: " << d << endl;',
    '        d++;',
    "    } while (d <= 3);                // Semicolon ';' required here!",
    '',
    '    return 0;',
    '}'
];

const COMPARE_ROWS = [
    { feature: 'Control Type', wh: 'Entry-Controlled (checks BEFORE)', dw: 'Exit-Controlled (checks AFTER)' },
    { feature: 'Minimum Runs', wh: '0 times (if initially false)', dw: '1 time (always runs body once!)' },
    { feature: 'Semicolon ;', wh: 'No semicolon after while (...)', dw: 'Required after while (...);' },
    { feature: 'Best Used For', wh: 'Reading until EOF / sentinel', dw: 'Menu prompts & input validation' }
];

function buildSteps(startVal) {
    const steps = [];
    const wOut = [];
    const dOut = [];

    steps.push({
        line: 5,
        w: startVal,
        d: startVal,
        wStatus: 'Ready',
        dStatus: 'Ready',
        wOut: [],
        dOut: [],
        tone: 'normal',
        msg: `Initialized startVal = ${startVal}. Let's compare while vs. do-while!`
    });

    // 1. while loop
    let w = startVal;
    while (w <= 3) {
        steps.push({
            line: 9,
            w,
            d: startVal,
            wStatus: `Check ${w} <= 3 (TRUE)`,
            dStatus: 'Waiting',
            wOut: [...wOut],
            dOut: [...dOut],
            tone: 'normal',
            msg: `while entry check: ${w} <= 3 is TRUE -> enter body.`
        });
        wOut.push(w);
        steps.push({
            line: 10,
            w,
            d: startVal,
            wStatus: `Printed ${w}`,
            dStatus: 'Waiting',
            wOut: [...wOut],
            dOut: [...dOut],
            tone: 'normal',
            msg: `while body: printed "while: ${w}", then w++ becomes ${w + 1}.`
        });
        w += 1;
    }

    steps.push({
        line: 9,
        w,
        d: startVal,
        wStatus: startVal > 3 ? `BLOCKED AT DOOR (${w} <= 3 FALSE -> 0 runs!)` : `Exit (${w} <= 3 FALSE)`,
        dStatus: 'Waiting',
        wOut: [...wOut],
        dOut: [...dOut],
        tone: startVal > 3 ? 'blocked' : 'normal',
        msg:
            startVal > 3
                ? `while entry check: ${w} <= 3 is FALSE! Blocked at the door — 0 runs!`
                : `while entry check: ${w} <= 3 is FALSE -> while loop finished.`
    });

    // 2. do-while loop
    let d = startVal;
    do {
        dOut.push(d);
        steps.push({
            line: 17,
            w,
            d,
            wStatus: startVal > 3 ? '0 runs' : `Done (${wOut.length} runs)`,
            dStatus: startVal > 3 ? `RAN ONCE! (${d})` : `Body ran (${d})`,
            wOut: [...wOut],
            dOut: [...dOut],
            tone: startVal > 3 ? 'guaranteed' : 'normal',
            msg:
                startVal > 3
                    ? `do-while enters body FIRST without checking! Printed "do-while: ${d}".`
                    : `do-while body: printed "do-while: ${d}", then d++ becomes ${d + 1}.`
        });
        d += 1;
        const cont = d <= 3;
        steps.push({
            line: 19,
            w,
            d,
            wStatus: startVal > 3 ? '0 runs' : `Done (${wOut.length} runs)`,
            dStatus: cont ? `Exit check ${d} <= 3 (TRUE -> repeat)` : `Exit check ${d} <= 3 (FALSE -> stop)`,
            wOut: [...wOut],
            dOut: [...dOut],
            tone: 'normal',
            msg: `do-while exit check: ${d} <= 3 is ${cont ? 'TRUE (loop again)' : 'FALSE (exit!)'}.`
        });
    } while (d <= 3);

    return steps;
}

export default function CppWhileDoWhileVisualizer() {
    const [startVal, setStartVal] = useState(1);
    const [stepIdx, setStepIdx] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [copied, setCopied] = useState(false);

    const steps = useMemo(() => buildSteps(startVal), [startVal]);
    const cur = steps[Math.min(stepIdx, steps.length - 1)];

    useEffect(() => {
        if (!isPlaying || stepIdx >= steps.length - 1) return undefined;
        const timer = setTimeout(() => {
            setStepIdx((idx) => {
                const next = Math.min(idx + 1, steps.length - 1);
                if (next >= steps.length - 1) setIsPlaying(false);
                return next;
            });
        }, 900);
        return () => clearTimeout(timer);
    }, [isPlaying, stepIdx, steps.length]);

    const displayedLines = WHILE_LINES.map((line, i) => {
        if (i + 1 === 5) return `    int startVal = ${startVal};                // Try changing to 10 (already > 3)!`;
        return line;
    });

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(displayedLines.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    const recentLogs = steps
        .slice(Math.max(0, stepIdx - 4), stepIdx + 1)
        .reverse()
        .map((s) => s.msg);

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Header Strip Only */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 3.3
                </span>
                <div className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full text-xs bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold">
                    <RefreshCw className="w-3.5 h-3.5" />
                    <span>while vs. do-while Loops</span>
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
                                &gt;_ while_dowhile_lab.cpp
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
                        {displayedLines.map((line, idx) => {
                            const lineNum = idx + 1;
                            const isActive = cur.line === lineNum;
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isActive
                                            ? cur.tone === 'blocked'
                                                ? 'bg-rose-500/20 border-l-2 border-rose-400 text-rose-200'
                                                : cur.tone === 'guaranteed'
                                                    ? 'bg-amber-500/20 border-l-2 border-amber-400 text-amber-200'
                                                    : 'bg-[#2DD4BF]/15 border-l-2 border-[#2DD4BF] text-white'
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
                            Entry Check: <span className="text-[#2DD4BF] font-semibold">while</span>
                        </span>
                        <span className="text-slate-400">
                            Exit Check: <span className="text-[#2DD4BF] font-semibold">do-while ;</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive while vs do-while Lab */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    {/* StartVal Preset + Playback Controls */}
                    <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5">
                            <span className="text-xs font-bold mr-1">startVal:</span>
                            {[
                                { val: 1, label: '1 (Normal)' },
                                { val: 10, label: '10 (Already > 3!)' }
                            ].map((p) => (
                                <button
                                    key={p.val}
                                    type="button"
                                    onClick={() => {
                                        setIsPlaying(false);
                                        setStartVal(p.val);
                                        setStepIdx(0);
                                    }}
                                    className={`px-3 py-1 rounded-lg font-mono text-xs font-bold border ${
                                        startVal === p.val
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    {p.label}
                                </button>
                            ))}
                        </div>

                        <div className="flex items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => {
                                    setIsPlaying(false);
                                    setStepIdx((i) => Math.max(0, i - 1));
                                }}
                                disabled={stepIdx <= 0}
                                className="inline-flex items-center px-2.5 py-1.5 rounded-xl text-xs border border-[#CBD5E1] dark:border-[#263B42] disabled:opacity-40"
                            >
                                <SkipBack className="w-3.5 h-3.5" />
                            </button>
                            <button
                                type="button"
                                onClick={() => setIsPlaying((p) => !p)}
                                className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white dark:bg-[#2DD4BF] dark:hover:bg-[#5EEAD4] dark:text-[#091315]"
                            >
                                {isPlaying ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
                                {isPlaying ? 'Pause' : 'Auto-Play'}
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsPlaying(false);
                                    setStepIdx((i) => Math.min(steps.length - 1, i + 1));
                                }}
                                disabled={stepIdx >= steps.length - 1}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42] disabled:opacity-40"
                            >
                                Step
                                <SkipForward className="w-3.5 h-3.5" />
                            </button>
                            <button
                                type="button"
                                onClick={() => {
                                    setIsPlaying(false);
                                    setStepIdx(0);
                                }}
                                className="inline-flex items-center px-2.5 py-1.5 rounded-xl text-xs border border-[#CBD5E1] dark:border-[#263B42] text-[#475569] dark:text-[#94A3B8]"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                            </button>
                        </div>
                    </div>

                    {/* Side-by-Side Comparison Cards */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {/* while Card */}
                        <div
                            className={`p-3.5 rounded-xl border space-y-2 ${
                                cur.tone === 'blocked' || (startVal > 3 && cur.wOut.length === 0 && stepIdx >= 1)
                                    ? 'bg-[#FFF1F2] border-[#FECDD3] dark:bg-rose-400/15 dark:border-rose-400/30'
                                    : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                            }`}
                        >
                            <div className="flex items-center justify-between">
                                <span className="font-mono text-xs font-bold">while (w &lt;= 3)</span>
                                <span className="font-mono text-[11px] font-bold text-[#0F766E] dark:text-[#2DD4BF]">
                                    w = {cur.w}
                                </span>
                            </div>
                            <div className="text-xs font-semibold text-[#BE123C] dark:text-rose-300">
                                {cur.wStatus}
                            </div>
                            <div className="p-2 rounded-lg bg-[#0D181B] text-[#2DD4BF] font-mono text-[11px]">
                                Printed: {cur.wOut.length > 0 ? cur.wOut.join(', ') : '(none)'}
                            </div>
                        </div>

                        {/* do-while Card */}
                        <div
                            className={`p-3.5 rounded-xl border space-y-2 ${
                                cur.tone === 'guaranteed'
                                    ? 'bg-[#FEF3C7] border-[#FDE68A] dark:bg-amber-400/15 dark:border-amber-400/30'
                                    : 'bg-[#ECFDF5]/60 dark:bg-[#0D181B] border-[#A7F3D0] dark:border-[#2DD4BF]/40'
                            }`}
                        >
                            <div className="flex items-center justify-between">
                                <span className="font-mono text-xs font-bold">do &#123;...&#125; while (d &lt;= 3);</span>
                                <span className="font-mono text-[11px] font-bold text-[#0F766E] dark:text-[#2DD4BF]">
                                    d = {cur.d}
                                </span>
                            </div>
                            <div className="text-xs font-semibold text-[#047857] dark:text-[#5EEAD4]">
                                {cur.dStatus}
                            </div>
                            <div className="p-2 rounded-lg bg-[#0D181B] text-[#2DD4BF] font-mono text-[11px]">
                                Printed: {cur.dOut.length > 0 ? cur.dOut.join(', ') : '(waiting...)'}
                            </div>
                        </div>
                    </div>

                    {/* Compact Quick-Reference Table */}
                    <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                        <table className="w-full text-left border-collapse text-xs">
                            <thead>
                                <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                    <th className="py-2 px-3 font-semibold flex items-center gap-1">
                                        <Layers className="w-3.5 h-3.5 text-[#0F766E] dark:text-[#2DD4BF]" />
                                        Feature
                                    </th>
                                    <th className="py-2 px-3 font-semibold">while</th>
                                    <th className="py-2 px-3 font-semibold">do-while</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                                {COMPARE_ROWS.map((r) => (
                                    <tr key={r.feature} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                        <td className="py-1.5 px-3 font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">{r.feature}</td>
                                        <td className="py-1.5 px-3">{r.wh}</td>
                                        <td className="py-1.5 px-3 text-[#475569] dark:text-[#94A3B8]">{r.dw}</td>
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
                        &gt;_ C++ Module 3.3 Entry vs. Exit Loop Trace
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">Real-Time Output</span>
                </div>
                {recentLogs.map((entry, idx) => (
                    <div key={idx} className={idx === 0 ? 'font-semibold text-[#0F172A] dark:text-white' : 'opacity-75'}>
                        &gt; {entry}
                    </div>
                ))}
            </div>
        </div>
    );
}
