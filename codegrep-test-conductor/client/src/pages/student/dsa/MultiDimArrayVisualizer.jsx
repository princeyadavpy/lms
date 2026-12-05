import React, { useState } from 'react';
import {
    Box,
    Check,
    Copy,
    Layers,
    Terminal,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'int main() {',
    '    // 2 Layers x 3 Rows x 3 Cols = 18 contiguous ints in RAM',
    '    int cube[2][3][3] = {',
    '        { {101, 102, 103}, {104, 105, 106}, {107, 108, 109} },',
    '        { {201, 202, 203}, {204, 205, 206}, {207, 208, 209} }',
    '    };',
    '    // Flat Index = (L * 3 * 3) + (r * 3) + c',
    '    cout << cube[1][1][2] << endl; // 206 at slot 1*9 + 1*3 + 2 = 14',
    '    return 0;',
    '}',
];

const CUBE_3D = [
    [
        [101, 102, 103],
        [104, 105, 106],
        [107, 108, 109],
    ],
    [
        [201, 202, 203],
        [204, 205, 206],
        [207, 208, 209],
    ],
];

const QUICK_REF_ROWS = [
    {
        dim: '1D Array arr[N]',
        analogy: 'Single Locker Row',
        formula: 'Base + i × size',
    },
    {
        dim: '2D Array grid[R][C]',
        analogy: 'Single Grid Page',
        formula: 'Base + (r×C + c) × size',
    },
    {
        dim: '3D Array cube[L][R][C]',
        analogy: 'Stack of L Grid Pages',
        formula: 'Base + (L×R×C + r×C + c) × size',
    },
];

export default function MultiDimArrayVisualizer({ onLog }) {
    const [copied, setCopied] = useState(false);
    const [layer, setLayer] = useState(1);
    const [selected, setSelected] = useState({ l: 1, r: 1, c: 2 });

    const [traceLogs, setTraceLogs] = useState([
        '3D Array cube[2][3][3] (18 ints, 72 bytes) loaded at Base Address 3000.',
        'Switch between Layer 0 & Layer 1 and click any cell [L][r][c]!',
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

    const flatOffset = selected.l * 9 + selected.r * 3 + selected.c;
    const byteAddr = 3000 + flatOffset * 4;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Screen Header Pill */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 2.5
                    </span>
                    <span className="inline-flex items-center gap-1.5 bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 text-xs dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Box className="w-3.5 h-3.5" />
                        Multi-Dimensional Arrays (3D Cube = Stack of 2D Pages)
                    </span>
                </div>
            </div>

            {/* Main 2-Column Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0D181B] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#111E22] border-b border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ multidim_3d.cpp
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
                            const isActive = lineNum === 11;
                            return (
                                <div
                                    key={lineNum}
                                    style={
                                        isActive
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
                        <span>cube[2][3][3]</span>
                        <span className="text-[#2DD4BF]">Offset = {flatOffset} (Addr {byteAddr})</span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                        {/* Layer Switcher */}
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <div className="flex items-center gap-1.5">
                                {[0, 1].map((lIdx) => (
                                    <button
                                        key={`layer-${lIdx}`}
                                        type="button"
                                        onClick={() => {
                                            setLayer(lIdx);
                                            appendTrace(`Viewing Layer ${lIdx} (2D Page ${lIdx} of 3D Cube).`);
                                        }}
                                        className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                            layer === lIdx
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        <Layers className="w-3.5 h-3.5" />
                                        Layer {lIdx} (Page {lIdx})
                                    </button>
                                ))}
                            </div>
                            <span className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                                Selected: cube[{selected.l}][{selected.r}][{selected.c}]
                            </span>
                        </div>

                        {/* 3x3 Page Grid */}
                        <div className="grid grid-cols-3 gap-2">
                            {CUBE_3D[layer].map((row, r) =>
                                row.map((val, c) => {
                                    const isActive =
                                        selected.l === layer && selected.r === r && selected.c === c;
                                    return (
                                        <button
                                            key={`cube-${layer}-${r}-${c}`}
                                            type="button"
                                            onClick={() => {
                                                setSelected({ l: layer, r, c });
                                                const off = layer * 9 + r * 3 + c;
                                                appendTrace(
                                                    `cube[${layer}][${r}][${c}] = ${val} -> Flat Offset (${layer}×9 + ${r}×3 + ${c}) = ${off} -> Addr ${3000 + off * 4}.`
                                                );
                                            }}
                                            className={`rounded-xl border p-2.5 text-center transition-all ${
                                                isActive
                                                    ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                    : 'border-[#E2E8F0] bg-slate-50 text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#F8FAFC]'
                                            }`}
                                        >
                                            <div className="font-mono text-[10px] opacity-75">
                                                [{layer}][{r}][{c}]
                                            </div>
                                            <div className="font-mono text-base font-bold">{val}</div>
                                        </button>
                                    );
                                })
                            )}
                        </div>

                        {/* Flattened 18-Slot 1D RAM Strip */}
                        <div className="space-y-1">
                            <div className="text-[11px] font-semibold text-[#475569] dark:text-[#94A3B8]">
                                Flattened 1D RAM Strip (18 Contiguous Slots: 0..17)
                            </div>
                            <div className="grid grid-cols-6 sm:grid-cols-9 gap-1">
                                {CUBE_3D.flat(2).map((val, idx) => {
                                    const isMatch = idx === flatOffset;
                                    return (
                                        <div
                                            key={`flat3d-${idx}`}
                                            className={`rounded-md border p-1 text-center font-mono ${
                                                isMatch
                                                    ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF] font-bold'
                                                    : 'border-[#E2E8F0] bg-slate-50 text-[#475569] dark:border-[#1E2E33] dark:bg-[#0B1416] dark:text-[#94A3B8]'
                                            }`}
                                        >
                                            <div className="text-[9px] opacity-70">#{idx}</div>
                                            <div className="text-[11px]">{val}</div>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>

                        {/* Formula Banner */}
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] px-3 py-2 font-mono text-xs flex flex-wrap items-center justify-between gap-2">
                            <span>
                                Offset = ({selected.l}×3×3) + ({selected.r}×3) + {selected.c} ={' '}
                                <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">{flatOffset}</span>
                            </span>
                            <span>
                                Addr = 3000 + {flatOffset}×4 ={' '}
                                <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">{byteAddr}</span>
                            </span>
                        </div>
                    </div>

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Dimension</span>
                            <span className="col-span-3">Mental Model</span>
                            <span className="col-span-5">RAM Offset Formula</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.dim} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.dim}
                                    </span>
                                    <span className="col-span-3 text-[#475569] dark:text-[#94A3B8]">
                                        {row.analogy}
                                    </span>
                                    <span className="col-span-5 font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        {row.formula}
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
                            &gt;_ DSA Module 2.5 Multi-Dimensional RAM Trace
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
