import React, { useState } from 'react';
import {
    Check,
    Copy,
    Scale,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    '// Let f(n) = 3n + 4 and g(n) = n',
    'int f(int n) { return 3 * n + 4; }',
    '',
    '// 1) Big O (Upper Bound): f(n) <= c * g(n) for all n >= n0',
    '//    Example: c = 4, n0 = 4 => 3n + 4 <= 4n',
    '',
    '// 2) Big Omega (Lower Bound): f(n) >= c * g(n) for all n >= n0',
    '//    Example: c = 2, n0 = 1 => 3n + 4 >= 2n',
    '',
    '// 3) Big Theta (Tight Bound): c1 * g(n) <= f(n) <= c2 * g(n)',
    '//    Example: c1 = 2, c2 = 4, n0 = 4 => 2n <= 3n + 4 <= 4n',
];

const QUICK_REF_ROWS = [
    {
        notation: 'Big O: O(g(n))',
        analogy: 'Upper Ceiling (<=)',
        meaning: 'f(n) never grows faster than c · g(n) after n0',
    },
    {
        notation: 'Big Omega: Ω(g(n))',
        analogy: 'Lower Floor (>=)',
        meaning: 'f(n) never grows slower than c · g(n) after n0',
    },
    {
        notation: 'Big Theta: Θ(g(n))',
        analogy: 'Tight Sandwich',
        meaning: 'f(n) is trapped between c1·g(n) and c2·g(n) after n0',
    },
];

const N_POINTS = [1, 2, 3, 4, 5, 6, 7, 8];

export default function AsymptoticNotationsVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [mode, setMode] = useState('bigO'); // 'bigO' | 'omega' | 'theta'
    const [cUpper, setCUpper] = useState(4);
    const [cLower, setCLower] = useState(2);

    const [traceLogs, setTraceLogs] = useState([
        'Boundary Sandbox loaded: f(n) = 3n + 4 vs g(n) = n.',
        'Big O with c = 4 locks in at n0 = 4 (3(4)+4 = 16 <= 4(4) = 16).',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
        if (onLog) onLog(msg);
    };

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(CODE_LINES.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    // Validity & n0 calculation for f(n) = 3n + 4 vs c * n
    const upperValid = cUpper > 3;
    const upperN0 = upperValid ? Math.ceil(4 / (cUpper - 3)) : null;

    const lowerValid = cLower <= 3;
    const lowerN0 = lowerValid ? 1 : null;

    const thetaValid = upperValid && lowerValid && cLower <= cUpper;
    const thetaN0 = thetaValid ? Math.max(upperN0, lowerN0) : null;

    const isValid =
        mode === 'bigO' ? upperValid : mode === 'omega' ? lowerValid : thetaValid;
    const activeN0 =
        mode === 'bigO' ? upperN0 : mode === 'omega' ? lowerN0 : thetaN0;

    // SVG chart scaling
    const width = 460;
    const height = 190;
    const padL = 34;
    const padR = 16;
    const padT = 16;
    const padB = 26;
    const maxY = Math.max(
        30,
        ...N_POINTS.map((n) => Math.max(3 * n + 4, cUpper * n, cLower * n))
    );

    const mapX = (n) => padL + ((n - 1) / (N_POINTS.length - 1)) * (width - padL - padR);
    const mapY = (y) => height - padB - (y / maxY) * (height - padT - padB);

    const buildPath = (fn) =>
        N_POINTS.map((n, idx) => `${idx === 0 ? 'M' : 'L'} ${mapX(n).toFixed(1)} ${mapY(fn(n)).toFixed(1)}`).join(' ');

    const activeCppLine = mode === 'bigO' ? 8 : mode === 'omega' ? 11 : 14;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Screen Header Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 1.7
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Scale className="w-3.5 h-3.5" />
                        Big O (O), Big Omega (Ω) &amp; Big Theta (Θ)
                    </span>
                </div>
            </div>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS Reference Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ asymptotic_notations.cpp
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
                        {CODE_LINES.map((line, index) => {
                            const lineNum = index + 1;
                            const isError = !isValid && activeCppLine === lineNum;
                            const isActive = isValid && activeCppLine === lineNum;
                            return (
                                <div
                                    key={lineNum}
                                    style={
                                        isError
                                            ? {
                                                  backgroundColor: 'rgba(244, 63, 94, 0.16)',
                                                  borderLeft: '3px solid #FB7185',
                                              }
                                            : isActive
                                              ? {
                                                    backgroundColor: 'rgba(45, 212, 191, 0.14)',
                                                    borderLeft: '3px solid #2DD4BF',
                                                }
                                              : { borderLeft: '3px solid transparent' }
                                    }
                                    className="flex items-start px-3 py-0.5"
                                >
                                    <span className="w-6 shrink-0 select-none text-right pr-3 text-slate-500">
                                        {lineNum}
                                    </span>
                                    <span className="whitespace-pre text-slate-200">{line || ' '}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="px-3 py-2 bg-[#111E22] border-t border-[#1E2E33] flex items-center justify-between text-[11px] font-mono text-slate-400">
                        <span>f(n) = 3n + 4 | g(n) = n</span>
                        <span className={isValid ? 'text-[#2DD4BF]' : 'text-rose-400'}>
                            {isValid ? `n0 = ${activeN0}` : 'Bound Broken'}
                        </span>
                    </div>
                </div>

                {/* Right Column: Boundary Sandbox */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        {/* 3 Notation Switcher Pills */}
                        <div className="flex flex-wrap items-center gap-1.5">
                            {[
                                { id: 'bigO', label: 'Big O — Upper Bound (f(n) ≤ c·g(n))' },
                                { id: 'omega', label: 'Big Omega (Ω) — Lower Bound (f(n) ≥ c·g(n))' },
                                { id: 'theta', label: 'Big Theta (Θ) — Tight Sandwich' },
                            ].map((pill) => (
                                <button
                                    key={pill.id}
                                    type="button"
                                    onClick={() => {
                                        setMode(pill.id);
                                        appendTrace(`Switched notation mode to ${pill.label}.`);
                                    }}
                                    className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition-colors ${
                                        mode === pill.id
                                            ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] hover:bg-slate-50 dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    {pill.label}
                                </button>
                            ))}
                        </div>

                        {/* Constant Sliders + Validity Badge */}
                        <div className="flex flex-wrap items-center justify-between gap-3">
                            <div className="flex flex-wrap items-center gap-4">
                                {(mode === 'bigO' || mode === 'theta') && (
                                    <label className="flex items-center gap-2 text-xs font-semibold">
                                        <span>{mode === 'theta' ? 'Ceiling c₂:' : 'Constant c:'}</span>
                                        <input
                                            type="range"
                                            min={1}
                                            max={7}
                                            value={cUpper}
                                            onChange={(e) => {
                                                const val = Number(e.target.value);
                                                setCUpper(val);
                                                appendTrace(
                                                    val > 3
                                                        ? `Upper constant c = ${val} valid! ${val}n stays above 3n+4 for n >= ${Math.ceil(4 / (val - 3))}.`
                                                        : `Ceiling broken! ${val}n cannot stay above 3n+4 forever.`
                                                );
                                            }}
                                            className="w-24 accent-[#134E4A] dark:accent-[#2DD4BF] cursor-pointer"
                                        />
                                        <span className="font-mono text-[#047857] dark:text-[#2DD4BF]">{cUpper}</span>
                                    </label>
                                )}

                                {(mode === 'omega' || mode === 'theta') && (
                                    <label className="flex items-center gap-2 text-xs font-semibold">
                                        <span>{mode === 'theta' ? 'Floor c₁:' : 'Constant c:'}</span>
                                        <input
                                            type="range"
                                            min={1}
                                            max={5}
                                            value={cLower}
                                            onChange={(e) => {
                                                const val = Number(e.target.value);
                                                setCLower(val);
                                                appendTrace(
                                                    val <= 3
                                                        ? `Lower constant c = ${val} valid! ${val}n stays below 3n+4 for all n >= 1.`
                                                        : `Floor broken! ${val}n overtakes 3n+4 for large n.`
                                                );
                                            }}
                                            className="w-24 accent-[#134E4A] dark:accent-[#2DD4BF] cursor-pointer"
                                        />
                                        <span className="font-mono text-amber-600 dark:text-amber-300">{cLower}</span>
                                    </label>
                                )}
                            </div>

                            <span
                                className={`text-xs font-bold px-3 py-1 rounded-full border ${
                                    isValid
                                        ? 'bg-[#ECFDF5] text-[#047857] border-emerald-300 dark:bg-emerald-400/15 dark:text-emerald-300 dark:border-emerald-400/30'
                                        : 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                }`}
                            >
                                {isValid
                                    ? mode === 'bigO'
                                        ? `Valid Upper Ceiling (n₀ = ${activeN0})`
                                        : mode === 'omega'
                                          ? `Valid Lower Floor (n₀ = ${activeN0})`
                                          : `Tight Sandwich Locked (n₀ = ${activeN0})`
                                    : mode === 'bigO'
                                      ? 'Too Low! Ceiling Broken'
                                      : mode === 'omega'
                                        ? 'Too High! Floor Broken'
                                        : 'Sandwich Broken! Adjust c₁ / c₂'}
                            </span>
                        </div>

                        {/* Interactive SVG Curve Chart */}
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2.5">
                            <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-44 overflow-visible">
                                {/* Horizontal grid lines */}
                                {[0.25, 0.5, 0.75, 1].map((frac) => {
                                    const yVal = Math.round(maxY * frac);
                                    const yPos = mapY(yVal);
                                    return (
                                        <g key={frac}>
                                            <line
                                                x1={padL}
                                                y1={yPos}
                                                x2={width - padR}
                                                y2={yPos}
                                                stroke="currentColor"
                                                className="text-slate-200 dark:text-[#1E2E33]"
                                                strokeDasharray="3 3"
                                            />
                                            <text
                                                x={padL - 6}
                                                y={yPos + 3}
                                                textAnchor="end"
                                                className="fill-slate-400 text-[9px] font-mono"
                                            >
                                                {yVal}
                                            </text>
                                        </g>
                                    );
                                })}

                                {/* X axis labels */}
                                {N_POINTS.map((n) => (
                                    <text
                                        key={`x-${n}`}
                                        x={mapX(n)}
                                        y={height - 6}
                                        textAnchor="middle"
                                        className="fill-slate-400 text-[10px] font-mono"
                                    >
                                        n={n}
                                    </text>
                                ))}

                                {/* Crossover marker n0 */}
                                {isValid && activeN0 <= 8 && (
                                    <g>
                                        <line
                                            x1={mapX(activeN0)}
                                            y1={padT}
                                            x2={mapX(activeN0)}
                                            y2={height - padB}
                                            stroke="#2DD4BF"
                                            strokeWidth="1.5"
                                            strokeDasharray="4 3"
                                        />
                                        <text
                                            x={mapX(activeN0)}
                                            y={padT - 2}
                                            textAnchor="middle"
                                            className="fill-emerald-600 dark:fill-[#2DD4BF] text-[10px] font-mono font-bold"
                                        >
                                            n₀={activeN0}
                                        </text>
                                    </g>
                                )}

                                {/* Upper bound line */}
                                {(mode === 'bigO' || mode === 'theta') && (
                                    <path
                                        d={buildPath((n) => cUpper * n)}
                                        fill="none"
                                        stroke={upperValid ? '#10B981' : '#F43F5E'}
                                        strokeWidth="2.5"
                                        strokeDasharray="5 3"
                                    />
                                )}

                                {/* Lower bound line */}
                                {(mode === 'omega' || mode === 'theta') && (
                                    <path
                                        d={buildPath((n) => cLower * n)}
                                        fill="none"
                                        stroke={lowerValid ? '#F59E0B' : '#F43F5E'}
                                        strokeWidth="2.5"
                                        strokeDasharray="5 3"
                                    />
                                )}

                                {/* f(n) = 3n + 4 main curve */}
                                <path
                                    d={buildPath((n) => 3 * n + 4)}
                                    fill="none"
                                    stroke="#0EA5E9"
                                    strokeWidth="3"
                                />

                                {N_POINTS.map((n) => (
                                    <circle
                                        key={`pt-${n}`}
                                        cx={mapX(n)}
                                        cy={mapY(3 * n + 4)}
                                        r="3.2"
                                        fill="#0EA5E9"
                                    />
                                ))}
                            </svg>

                            <div className="flex flex-wrap items-center justify-center gap-4 text-[11px] font-mono pt-1">
                                <span className="text-sky-600 dark:text-sky-400">● f(n) = 3n + 4</span>
                                {(mode === 'bigO' || mode === 'theta') && (
                                    <span className={upperValid ? 'text-emerald-600 dark:text-emerald-400' : 'text-rose-500'}>
                                        --- {cUpper}·n (Upper)
                                    </span>
                                )}
                                {(mode === 'omega' || mode === 'theta') && (
                                    <span className={lowerValid ? 'text-amber-600 dark:text-amber-300' : 'text-rose-500'}>
                                        --- {cLower}·n (Lower)
                                    </span>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-3">Notation</span>
                            <span className="col-span-3">Analogy</span>
                            <span className="col-span-6">Formal Meaning</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.notation} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-3 font-mono font-semibold text-[#047857] dark:text-[#2DD4BF]">
                                        {row.notation}
                                    </span>
                                    <span className="col-span-3 font-medium text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.analogy}
                                    </span>
                                    <span className="col-span-6 text-[#475569] dark:text-[#94A3B8]">{row.meaning}</span>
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
                            &gt;_ DSA Module 1.7 Asymptotic Notations Trace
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
