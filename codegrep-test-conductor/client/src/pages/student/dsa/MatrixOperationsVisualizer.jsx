import React, { useState } from 'react';
import {
    AlertTriangle,
    Calculator,
    Check,
    Copy,
    Grid,
    Terminal,
} from 'lucide-react';

const TAB_CODES = {
    addsub: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'void matrixAdd(int A[3][3], int B[3][3], int C[3][3], int sign) {',
        '    for (int r = 0; r < 3; r++) {',
        '        for (int c = 0; c < 3; c++) {',
        '            C[r][c] = A[r][c] + sign * B[r][c]; // O(R * C)',
        '        }',
        '    }',
        '}',
    ],
    transmult: [
        '#include <iostream>',
        'using namespace std;',
        '',
        '// Transpose: swap [r][c] -> [c][r]',
        'void transpose(int A[3][3], int T[3][3]) {',
        '    for (int r = 0; r < 3; r++)',
        '        for (int c = 0; c < 3; c++) T[c][r] = A[r][c];',
        '}',
        '',
        '// Multiplication: C[r][c] = sum(A[r][k] * B[k][c])',
        'void multiply(int A[3][3], int B[3][3], int C[3][3]) {',
        '    for (int r = 0; r < 3; r++)',
        '        for (int c = 0; c < 3; c++) {',
        '            C[r][c] = 0;',
        '            for (int k = 0; k < 3; k++) C[r][c] += A[r][k] * B[k][c];',
        '        }',
        '}',
    ],
};

const MAT_A = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9],
];

const MAT_B = [
    [9, 8, 7],
    [6, 5, 4],
    [3, 2, 1],
];

const QUICK_REF_ROWS = [
    {
        op: 'Addition / Subtraction',
        rule: 'Same dimensions (R×C)',
        complexity: 'O(R × C)',
    },
    {
        op: 'Transpose (Aᵀ)',
        rule: 'Flip across main diagonal: [r][c] -> [c][r]',
        complexity: 'O(R × C)',
    },
    {
        op: 'Multiplication (A × B)',
        rule: 'Cols(A) MUST equal Rows(B)',
        complexity: 'O(R₁ × C₁ × C₂) ≈ O(N³)',
    },
];

export default function MatrixOperationsVisualizer({ onLog }) {
    const [activeTab, setActiveTab] = useState('addsub');
    const [copied, setCopied] = useState(false);

    // Tab 1: Add / Sub
    const [opSign, setOpSign] = useState(1); // 1 = add, -1 = sub
    const [selectedCell, setSelectedCell] = useState({ r: 1, c: 2 });
    const [dimTrap, setDimTrap] = useState(false);

    // Tab 2: Transpose / Multiply
    const [subMode, setSubMode] = useState('transpose'); // 'transpose' | 'multiply'
    const [multCell, setMultCell] = useState({ r: 0, c: 1 });
    const [innerTrap, setInnerTrap] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        '3×3 Matrices A and B loaded. Click any cell in Matrix C to inspect A[r][c] + B[r][c]!',
        'C[1][2] = A[1][2] (6) + B[1][2] (4) = 10.',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
        if (onLog) onLog(msg);
    };

    const codeLines = TAB_CODES[activeTab];

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(codeLines.join('\n'));
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const matCAddSub = MAT_A.map((row, r) => row.map((v, c) => v + opSign * MAT_B[r][c]));
    const matTranspose = MAT_A[0].map((_, c) => MAT_A.map((row) => row[c]));
    const matMultiply = MAT_A.map((rowA) =>
        MAT_B[0].map((_, c) => [0, 1, 2].reduce((acc, k) => acc + rowA[k] * MAT_B[k][c], 0))
    );

    const activeCppLine =
        activeTab === 'addsub'
            ? dimTrap
                ? null
                : 7
            : innerTrap
              ? null
              : subMode === 'transpose'
                ? 7
                : 15;
    const errorLine = activeTab === 'addsub' && dimTrap ? 7 : activeTab === 'transmult' && innerTrap ? 15 : null;

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 2.4
                    </span>
                    <div className="flex flex-wrap items-center gap-1.5">
                        <button
                            type="button"
                            onClick={() => {
                                setActiveTab('addsub');
                                setDimTrap(false);
                                setInnerTrap(false);
                                appendTrace('Switched to Tab 1: Matrix Addition & Subtraction.');
                            }}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'addsub'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Calculator className="w-3.5 h-3.5" />
                            1. Matrix Addition &amp; Subtraction
                        </button>
                        <button
                            type="button"
                            onClick={() => {
                                setActiveTab('transmult');
                                setDimTrap(false);
                                setInnerTrap(false);
                                appendTrace('Switched to Tab 2: Transpose & Matrix Multiplication.');
                            }}
                            className={`inline-flex items-center gap-1.5 text-xs transition-all ${
                                activeTab === 'transmult'
                                    ? 'bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm'
                                    : 'text-[#475569] hover:text-[#0F172A] hover:bg-white/70 rounded-full px-3 py-1.5 dark:text-[#94A3B8] dark:hover:text-[#F8FAFC] dark:hover:bg-[#0D181B]'
                            }`}
                        >
                            <Grid className="w-3.5 h-3.5" />
                            2. Transpose &amp; Matrix Multiplication
                        </button>
                    </div>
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
                                &gt;_ matrix_ops.cpp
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
                            const isActive = !isError && activeCppLine === lineNum;
                            return (
                                <div
                                    key={`${activeTab}-${lineNum}`}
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
                        <span>3×3 Matrices</span>
                        <span className="text-[#2DD4BF]">
                            {activeTab === 'addsub' ? 'O(R × C)' : subMode === 'transpose' ? 'O(R × C)' : 'O(N³)'}
                        </span>
                    </div>
                </div>

                {/* Right Column */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'addsub' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setOpSign(1);
                                            setDimTrap(false);
                                            appendTrace('Mode: Matrix Addition (A + B).');
                                        }}
                                        className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                            opSign === 1
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        A + B
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setOpSign(-1);
                                            setDimTrap(false);
                                            appendTrace('Mode: Matrix Subtraction (A - B).');
                                        }}
                                        className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                            opSign === -1
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        A - B
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !dimTrap;
                                        setDimTrap(next);
                                        appendTrace(
                                            next
                                                ? 'TRAP: 2×3 + 3×2 Dimension Mismatch! Addition requires identical Rows & Columns.'
                                                : 'Cleared Dimension Mismatch trap.'
                                        );
                                    }}
                                    className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                        dimTrap
                                            ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    Dimension Mismatch (2×3 + 3×2) Trap
                                </button>
                            </div>

                            {/* 3 Matrices */}
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                {[
                                    { title: 'Matrix A', data: MAT_A, clickable: false },
                                    { title: 'Matrix B', data: MAT_B, clickable: false },
                                    { title: `Matrix C (${opSign === 1 ? 'A+B' : 'A-B'})`, data: matCAddSub, clickable: true },
                                ].map((mat) => (
                                    <div
                                        key={mat.title}
                                        className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2.5"
                                    >
                                        <div className="text-[11px] font-semibold text-center mb-1.5 text-[#475569] dark:text-[#94A3B8]">
                                            {mat.title}
                                        </div>
                                        <div className="grid grid-cols-3 gap-1">
                                            {mat.data.map((row, r) =>
                                                row.map((val, c) => {
                                                    const isActive =
                                                        !dimTrap && selectedCell.r === r && selectedCell.c === c;
                                                    return (
                                                        <button
                                                            key={`${mat.title}-${r}-${c}`}
                                                            type="button"
                                                            onClick={() => {
                                                                setDimTrap(false);
                                                                setSelectedCell({ r, c });
                                                                const res = MAT_A[r][c] + opSign * MAT_B[r][c];
                                                                appendTrace(
                                                                    `C[${r}][${c}] = A[${r}][${c}] (${MAT_A[r][c]}) ${opSign === 1 ? '+' : '-'} B[${r}][${c}] (${MAT_B[r][c]}) = ${res}.`
                                                                );
                                                            }}
                                                            className={`rounded-md border py-1 font-mono text-xs font-bold transition-all ${
                                                                isActive
                                                                    ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                                    : 'border-[#E2E8F0] bg-white text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#111E22] dark:text-[#F8FAFC]'
                                                            }`}
                                                        >
                                                            {val}
                                                        </button>
                                                    );
                                                })
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {dimTrap ? (
                                <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                    <span className="font-bold">Dimension Mismatch Trap (2×3 + 3×2 Invalid):</span>{' '}
                                    Addition &amp; subtraction require <span className="font-mono">Rows(A) == Rows(B)</span>{' '}
                                    and <span className="font-mono">Cols(A) == Cols(B)</span>!
                                </div>
                            ) : (
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] px-3 py-2 font-mono text-xs flex items-center justify-between">
                                    <span>
                                        C[{selectedCell.r}][{selectedCell.c}] = A[{selectedCell.r}][{selectedCell.c}] (
                                        {MAT_A[selectedCell.r][selectedCell.c]}) {opSign === 1 ? '+' : '-'} B[
                                        {selectedCell.r}][{selectedCell.c}] ({MAT_B[selectedCell.r][selectedCell.c]})
                                    </span>
                                    <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                        = {matCAddSub[selectedCell.r][selectedCell.c]}
                                    </span>
                                </div>
                            )}
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3.5 space-y-3">
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSubMode('transpose');
                                            setInnerTrap(false);
                                            appendTrace('Switched to Transpose: A[r][c] -> Aᵀ[c][r].');
                                        }}
                                        className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                            subMode === 'transpose'
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        Transpose (Aᵀ)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSubMode('multiply');
                                            setInnerTrap(false);
                                            appendTrace('Switched to Matrix Multiplication: Row r of A · Col c of B.');
                                        }}
                                        className={`text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                            subMode === 'multiply'
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        Multiply (A × B)
                                    </button>
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        const next = !innerTrap;
                                        setInnerTrap(next);
                                        appendTrace(
                                            next
                                                ? 'TRAP: Inner-Dimension Mismatch! Cols(A) must equal Rows(B) to multiply.'
                                                : 'Cleared Inner-Dimension trap.'
                                        );
                                    }}
                                    className={`inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border ${
                                        innerTrap
                                            ? 'bg-rose-50 text-rose-700 border-rose-300 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30'
                                            : 'bg-white text-[#475569] border-[#E2E8F0] dark:bg-[#0D181B] dark:text-[#94A3B8] dark:border-[#1E2E33]'
                                    }`}
                                >
                                    <AlertTriangle className="w-3.5 h-3.5" />
                                    Inner-Dimension Trap
                                </button>
                            </div>

                            {subMode === 'transpose' ? (
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                    {[
                                        { title: 'Original A[r][c]', data: MAT_A, transposed: false },
                                        { title: 'Transpose Aᵀ[c][r]', data: matTranspose, transposed: true },
                                    ].map((mat) => (
                                        <div
                                            key={mat.title}
                                            className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2.5"
                                        >
                                            <div className="text-[11px] font-semibold text-center mb-1.5 text-[#475569] dark:text-[#94A3B8]">
                                                {mat.title}
                                            </div>
                                            <div className="grid grid-cols-3 gap-1">
                                                {mat.data.map((row, r) =>
                                                    row.map((val, c) => {
                                                        const isMatch = mat.transposed
                                                            ? selectedCell.c === r && selectedCell.r === c
                                                            : selectedCell.r === r && selectedCell.c === c;
                                                        return (
                                                            <button
                                                                key={`${mat.title}-${r}-${c}`}
                                                                type="button"
                                                                onClick={() => {
                                                                    setInnerTrap(false);
                                                                    const next = mat.transposed ? { r: c, c: r } : { r, c };
                                                                    setSelectedCell(next);
                                                                    appendTrace(
                                                                        `Transpose: A[${next.r}][${next.c}] (${MAT_A[next.r][next.c]}) -> Aᵀ[${next.c}][${next.r}].`
                                                                    );
                                                                }}
                                                                className={`rounded-md border py-1.5 font-mono text-xs font-bold ${
                                                                    isMatch
                                                                        ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                                        : 'border-[#E2E8F0] bg-white text-[#0F172A] dark:border-[#1E2E33] dark:bg-[#111E22] dark:text-[#F8FAFC]'
                                                                }`}
                                                            >
                                                                {val}
                                                            </button>
                                                        );
                                                    })
                                                )}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2.5">
                                        <div className="text-[11px] font-semibold text-center mb-1.5 text-[#475569] dark:text-[#94A3B8]">
                                            A (Row {multCell.r})
                                        </div>
                                        <div className="grid grid-cols-3 gap-1">
                                            {MAT_A.map((row, r) =>
                                                row.map((val, c) => (
                                                    <div
                                                        key={`ma-${r}-${c}`}
                                                        className={`rounded-md border py-1 text-center font-mono text-xs font-bold ${
                                                            r === multCell.r
                                                                ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                                : 'border-[#E2E8F0] bg-white dark:border-[#1E2E33] dark:bg-[#111E22]'
                                                        }`}
                                                    >
                                                        {val}
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </div>

                                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2.5">
                                        <div className="text-[11px] font-semibold text-center mb-1.5 text-[#475569] dark:text-[#94A3B8]">
                                            B (Col {multCell.c})
                                        </div>
                                        <div className="grid grid-cols-3 gap-1">
                                            {MAT_B.map((row, r) =>
                                                row.map((val, c) => (
                                                    <div
                                                        key={`mb-${r}-${c}`}
                                                        className={`rounded-md border py-1 text-center font-mono text-xs font-bold ${
                                                            c === multCell.c
                                                                ? 'border-amber-300 bg-amber-50 text-amber-800 dark:border-amber-400/30 dark:bg-amber-400/15 dark:text-amber-300'
                                                                : 'border-[#E2E8F0] bg-white dark:border-[#1E2E33] dark:bg-[#111E22]'
                                                        }`}
                                                    >
                                                        {val}
                                                    </div>
                                                ))
                                            )}
                                        </div>
                                    </div>

                                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] p-2.5">
                                        <div className="text-[11px] font-semibold text-center mb-1.5 text-[#475569] dark:text-[#94A3B8]">
                                            Product C = A × B
                                        </div>
                                        <div className="grid grid-cols-3 gap-1">
                                            {matMultiply.map((row, r) =>
                                                row.map((val, c) => (
                                                    <button
                                                        key={`mc-${r}-${c}`}
                                                        type="button"
                                                        onClick={() => {
                                                            setInnerTrap(false);
                                                            setMultCell({ r, c });
                                                            appendTrace(
                                                                `C[${r}][${c}] = ${[0, 1, 2].map((k) => `${MAT_A[r][k]}×${MAT_B[k][c]}`).join(' + ')} = ${val}.`
                                                            );
                                                        }}
                                                        className={`rounded-md border py-1 font-mono text-xs font-bold ${
                                                            multCell.r === r && multCell.c === c
                                                                ? 'border-emerald-500 bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                                : 'border-[#E2E8F0] bg-white dark:border-[#1E2E33] dark:bg-[#111E22]'
                                                        }`}
                                                    >
                                                        {val}
                                                    </button>
                                                ))
                                            )}
                                        </div>
                                    </div>
                                </div>
                            )}

                            {innerTrap ? (
                                <div className="rounded-xl border border-rose-200 dark:border-rose-400/30 bg-rose-50/70 dark:bg-rose-400/10 p-2.5 text-xs text-rose-700 dark:text-rose-300">
                                    <span className="font-bold">Inner-Dimension Mismatch Trap:</span> Multiplying{' '}
                                    <span className="font-mono">(2×3) × (2×3)</span> fails because{' '}
                                    <span className="font-mono">Cols(A) = 3 != Rows(B) = 2</span>!
                                </div>
                            ) : subMode === 'multiply' ? (
                                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416] px-3 py-2 font-mono text-xs flex flex-wrap items-center justify-between gap-2">
                                    <span>
                                        C[{multCell.r}][{multCell.c}] ={' '}
                                        {[0, 1, 2]
                                            .map((k) => `(${MAT_A[multCell.r][k]}×${MAT_B[k][multCell.c]})`)
                                            .join(' + ')}
                                    </span>
                                    <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">
                                        = {matMultiply[multCell.r][multCell.c]}
                                    </span>
                                </div>
                            ) : null}
                        </div>
                    )}

                    {/* Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-12 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-[#475569] dark:text-[#94A3B8]">
                            <span className="col-span-4">Operation</span>
                            <span className="col-span-5">Dimension Rule</span>
                            <span className="col-span-3">Complexity</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px]">
                            {QUICK_REF_ROWS.map((row) => (
                                <div key={row.op} className="grid grid-cols-12 px-3 py-1.5 gap-2 items-center">
                                    <span className="col-span-4 font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                                        {row.op}
                                    </span>
                                    <span className="col-span-5 text-[#475569] dark:text-[#94A3B8]">{row.rule}</span>
                                    <span className="col-span-3 font-mono text-[#047857] dark:text-[#2DD4BF]">
                                        {row.complexity}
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
                            &gt;_ DSA Module 2.4 Matrix Operations Trace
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
