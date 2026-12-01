import React, { useState } from 'react';
import {
    Copy,
    Check,
    Terminal,
    Package,
    Layers,
    Tag,
    AlertTriangle,
    ShieldCheck,
    ShieldAlert
} from 'lucide-react';

// ─── Synchronized Code per Tab ────────────────────────────────────────────────
const TAB_CODE = {
    1: [
        '#include <iostream>',
        'using namespace std;',
        '',
        'struct Student {',
        '    int rollNo;          // 4 bytes (own room)',
        '    double gpa;          // 8 bytes (own room)',
        '    char grade;          // 1 byte  (own room)',
        '};',
        '',
        'int main() {',
        "    Student s1 = {101, 9.2, 'A'};",
        "    s1.gpa = 9.5;        // Dot '.' opens 's1' & updates ONLY 'gpa'",
        '    cout << s1.rollNo << " | " << s1.gpa << " | " << s1.grade << endl;',
        '    return 0;',
        '}'
    ],
    2: [
        'union Data {',
        '    int id;              // 4 bytes \\',
        '    float price;         // 4 bytes  } ALL share the SAME 4 bytes!',
        '    char code;           // 1 byte  /',
        '};',
        '',
        'int main() {',
        '    Data item;',
        "    item.id = 65;        // Writes 65 -> valid: 'id'",
        '    item.price = 19.5f;  // Overwrites SAME 4B -> id corrupted!',
        "    item.code = 'Z';     // Overwrites byte 0 -> only 'code' valid!",
        '    return 0;',
        '}'
    ],
    3: [
        'enum TrafficLight { RED, YELLOW, GREEN };     // Auto: 0, 1, 2',
        'enum class Role { STUDENT = 1, ADMIN = 5 };   // Type-safe C++11',
        '',
        'int main() {',
        '    TrafficLight signal = GREEN;              // Stores integer 2',
        '    Role user = Role::ADMIN;                  // Requires Role::',
        '    // int x = Role::ADMIN;                   // ERROR: type-safe!',
        '    cout << "Signal code: " << signal << endl;',
        '    return 0;',
        '}'
    ]
};

const COMPARE_ROWS = [
    { kw: 'struct', size: 'Sum of members (≥13B)', hold: 'ALL members at once', access: 's1.gpa', use: 'Student record, Point(x,y)' },
    { kw: 'union', size: 'Largest member (4B)', hold: 'ONE member at a time', access: 'item.id', use: 'Memory-tight variant packets' },
    { kw: 'enum / enum class', size: 'Usually 4B (int)', hold: 'One named label', access: 'GREEN / Role::ADMIN', use: 'States, menu options, flags' }
];

export default function CppStructUnionEnumVisualizer() {
    const [activeTab, setActiveTab] = useState(1);

    // ─── Tab 1: struct State ──────────────────────────────────────────────────
    const [rollNo, setRollNo] = useState(101);
    const [gpa, setGpa] = useState(9.2);
    const [grade, setGrade] = useState('A');
    const [structLine, setStructLine] = useState(11);

    // ─── Tab 2: union State ───────────────────────────────────────────────────
    const [unionActive, setUnionActive] = useState('id'); // 'id' | 'price' | 'code'

    // ─── Tab 3: enum State ────────────────────────────────────────────────────
    const [signal, setSignal] = useState('GREEN'); // 'RED' | 'YELLOW' | 'GREEN'
    const [customStart10, setCustomStart10] = useState(false);
    const [enumSafetyError, setEnumSafetyError] = useState(false);

    // ─── Shared Copy & Log ────────────────────────────────────────────────────
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'User-Defined Types Lab ready: Compare struct (separate rooms), union (shared room), and enum!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    const baseOffset = customStart10 ? 10 : 0;
    const signalValues = {
        RED: baseOffset,
        YELLOW: baseOffset + 1,
        GREEN: baseOffset + 2
    };

    const displayedLines = TAB_CODE[activeTab].map((line, i) => {
        if (activeTab === 3 && customStart10 && i === 0) {
            return 'enum TrafficLight { RED = 10, YELLOW, GREEN }; // Auto: 10, 11, 12';
        }
        return line;
    });

    const activeLine =
        activeTab === 1
            ? structLine
            : activeTab === 2
                ? unionActive === 'id'
                    ? 9
                    : unionActive === 'price'
                        ? 10
                        : 11
                : enumSafetyError
                    ? 7
                    : 5;

    const footerLayout =
        activeTab === 1
            ? 'sizeof(Student) ≥ 13B (Sum)'
            : activeTab === 2
                ? 'sizeof(Data) = 4B (Max)'
                : 'sizeof(TrafficLight) = 4B';

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(displayedLines.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Single-Row 3-Tab Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 2.8
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-slate-200/80 shadow-xs dark:bg-[#0D181B] dark:border-[#1E2E33]">
                    {[
                        { id: 1, title: '1. struct (Separate RAM Rooms)', Icon: Package },
                        { id: 2, title: '2. union (Shared RAM Room)', Icon: Layers },
                        { id: 3, title: '3. enum (Named Labels)', Icon: Tag }
                    ].map((t) => {
                        const active = activeTab === t.id;
                        const IconComp = t.Icon;
                        return (
                            <button
                                key={t.id}
                                type="button"
                                onClick={() => {
                                    setActiveTab(t.id);
                                    setEnumSafetyError(false);
                                    pushLog(`Switched to ${t.title}`);
                                }}
                                className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                                    active
                                        ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                        : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                                }`}
                            >
                                <IconComp className="w-3.5 h-3.5" />
                                <span>{t.title}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Two-Column Studio */}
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
                                &gt;_ user_defined_types.cpp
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
                            const isActive = activeLine === lineNum;
                            const isUnionOverwrite = activeTab === 2 && isActive && unionActive !== 'id';
                            const isEnumErr = activeTab === 3 && enumSafetyError && lineNum === 7;
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isEnumErr
                                            ? 'bg-rose-500/20 border-l-2 border-rose-400 text-rose-200'
                                            : isUnionOverwrite
                                                ? 'bg-amber-500/20 border-l-2 border-amber-400 text-amber-200'
                                                : isActive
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
                            Layout: <span className="text-[#2DD4BF] font-semibold">{footerLayout}</span>
                        </span>
                        <span className="text-slate-400">
                            Access: <span className="text-[#2DD4BF] font-semibold">. (dot)</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Lab */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    {/* ═══ TAB 1: STRUCT (SEPARATE RAM ROOMS) ═══ */}
                    {activeTab === 1 && (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold">Student s1 Backpack (Separate RAM Rooms)</span>
                                <span className="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-bold bg-[#ECFDF5] text-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4]">
                                    sizeof(Student) ≥ 13 bytes
                                </span>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                                <div className="p-3 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/40 dark:bg-[#0D181B] space-y-1.5">
                                    <div className="flex justify-between font-mono text-[10px] text-[#475569] dark:text-[#94A3B8]">
                                        <span>s1.rollNo</span>
                                        <span>4B</span>
                                    </div>
                                    <div className="font-mono text-lg font-bold text-[#047857] dark:text-[#2DD4BF]">{rollNo}</div>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = rollNo + 1;
                                            setRollNo(next);
                                            setStructLine(5);
                                            pushLog(`s1.rollNo = ${next} (other rooms gpa & grade untouched!)`);
                                        }}
                                        className="w-full px-2 py-1 rounded-lg text-[11px] font-mono font-semibold bg-white dark:bg-[#111E22] border border-[#CBD5E1] dark:border-[#263B42]"
                                    >
                                        s1.rollNo++
                                    </button>
                                </div>

                                <div className="p-3 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/40 dark:bg-[#0D181B] space-y-1.5">
                                    <div className="flex justify-between font-mono text-[10px] text-[#475569] dark:text-[#94A3B8]">
                                        <span>s1.gpa</span>
                                        <span>8B</span>
                                    </div>
                                    <div className="font-mono text-lg font-bold text-[#047857] dark:text-[#2DD4BF]">{gpa}</div>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = gpa === 9.8 ? 9.2 : 9.8;
                                            setGpa(next);
                                            setStructLine(12);
                                            pushLog(`Dot '.' opened s1 and updated ONLY s1.gpa = ${next}!`);
                                        }}
                                        className="w-full px-2 py-1 rounded-lg text-[11px] font-mono font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        s1.gpa = {gpa === 9.8 ? '9.2' : '9.8'}
                                    </button>
                                </div>

                                <div className="p-3 rounded-xl border border-[#A7F3D0] bg-[#ECFDF5]/60 dark:border-[#2DD4BF]/40 dark:bg-[#0D181B] space-y-1.5">
                                    <div className="flex justify-between font-mono text-[10px] text-[#475569] dark:text-[#94A3B8]">
                                        <span>s1.grade</span>
                                        <span>1B</span>
                                    </div>
                                    <div className="font-mono text-lg font-bold text-[#047857] dark:text-[#2DD4BF]">&apos;{grade}&apos;</div>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            const next = grade === 'A' ? 'B' : 'A';
                                            setGrade(next);
                                            setStructLine(7);
                                            pushLog(`s1.grade = '${next}' (all 3 struct members stay valid together!)`);
                                        }}
                                        className="w-full px-2 py-1 rounded-lg text-[11px] font-mono font-semibold bg-white dark:bg-[#111E22] border border-[#CBD5E1] dark:border-[#263B42]"
                                    >
                                        Toggle &apos;A&apos;/&apos;B&apos;
                                    </button>
                                </div>
                            </div>

                            <div className="p-2.5 rounded-xl bg-[#0D181B] border border-[#1E2E33] font-mono text-xs text-[#2DD4BF]">
                                <span className="text-slate-400 mr-2">$ ./struct &rarr;</span>
                                {rollNo} | {gpa} | {grade}
                            </div>
                        </>
                    )}

                    {/* ═══ TAB 2: UNION (SHARED RAM ROOM) ═══ */}
                    {activeTab === 2 && (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold">union Data item (1 Shared 4-Byte Room — Last Writer Wins!)</span>
                                <span className="px-2.5 py-0.5 rounded-full font-mono text-[11px] font-bold bg-[#FEF3C7] text-[#B45309] dark:bg-amber-400/15 dark:text-amber-300">
                                    sizeof(Data) = 4 bytes
                                </span>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                {[
                                    { id: 'id', label: 'item.id = 65;' },
                                    { id: 'price', label: 'item.price = 19.5f;' },
                                    { id: 'code', label: "item.code = 'Z';" }
                                ].map((btn) => (
                                    <button
                                        key={btn.id}
                                        type="button"
                                        onClick={() => {
                                            setUnionActive(btn.id);
                                            pushLog(`Wrote ${btn.label} into shared 4-byte RAM -> previous member overwritten!`);
                                        }}
                                        className={`px-3 py-1.5 rounded-xl font-mono text-xs font-bold border ${
                                            unionActive === btn.id
                                                ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                        }`}
                                    >
                                        {btn.label}
                                    </button>
                                ))}
                            </div>

                            {/* Single Shared 4-Byte Slot */}
                            <div className="p-3.5 rounded-xl border-2 border-[#047857] dark:border-[#2DD4BF] bg-[#ECFDF5]/60 dark:bg-[#0D181B] space-y-2">
                                <div className="text-[11px] font-mono text-[#475569] dark:text-[#94A3B8]">
                                    Shared 4-Byte RAM Slot (0x5000..0x5003)
                                </div>
                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 font-mono text-xs">
                                    {[
                                        { id: 'id', name: 'item.id', val: '65' },
                                        { id: 'price', name: 'item.price', val: '19.5f' },
                                        { id: 'code', name: 'item.code', val: "'Z'" }
                                    ].map((m) => {
                                        const isValid = unionActive === m.id;
                                        return (
                                            <div
                                                key={m.id}
                                                className={`p-2.5 rounded-lg border ${
                                                    isValid
                                                        ? 'bg-white dark:bg-[#111E22] border-[#047857] text-[#047857] dark:border-[#2DD4BF] dark:text-[#5EEAD4] font-bold'
                                                        : 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C] dark:bg-rose-400/15 dark:border-rose-400/30 dark:text-rose-300'
                                                }`}
                                            >
                                                <div>{m.name}</div>
                                                <div className="mt-0.5 text-[11px]">
                                                    {isValid ? `VALID: ${m.val}` : 'Overwritten / Garbage!'}
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </>
                    )}

                    {/* ═══ TAB 3: ENUM (NAMED LABELS) ═══ */}
                    {activeTab === 3 && (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="text-xs font-bold">TrafficLight Enum &amp; Underlying Integers</span>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setCustomStart10((c) => !c);
                                        setEnumSafetyError(false);
                                        pushLog(!customStart10 ? 'Set RED = 10 -> YELLOW = 11, GREEN = 12!' : 'Reset auto-numbering: 0, 1, 2.');
                                    }}
                                    className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold border ${
                                        customStart10
                                            ? 'bg-[#FEF3C7] text-[#B45309] border-[#B45309] dark:bg-amber-400/20 dark:text-amber-300 dark:border-amber-400'
                                            : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#CBD5E1] dark:border-[#263B42]'
                                    }`}
                                >
                                    {customStart10 ? 'Custom Start: RED = 10 [ON]' : 'Custom Start Number (RED = 10)'}
                                </button>
                            </div>

                            <div className="grid grid-cols-3 gap-2.5">
                                {[
                                    { id: 'RED', dot: 'bg-rose-500' },
                                    { id: 'YELLOW', dot: 'bg-amber-400' },
                                    { id: 'GREEN', dot: 'bg-emerald-500' }
                                ].map((s) => {
                                    const active = signal === s.id;
                                    return (
                                        <button
                                            key={s.id}
                                            type="button"
                                            onClick={() => {
                                                setSignal(s.id);
                                                setEnumSafetyError(false);
                                                pushLog(`TrafficLight signal = ${s.id} (underlying int = ${signalValues[s.id]})`);
                                            }}
                                            className={`p-3 rounded-xl border flex flex-col items-center gap-1.5 transition-all ${
                                                active
                                                    ? 'bg-[#ECFDF5] border-[#047857] ring-2 ring-[#047857]/15 dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF]'
                                                    : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            <span className={`w-4 h-4 rounded-full ${s.dot} ${active ? 'opacity-100' : 'opacity-35'}`} />
                                            <span className="font-mono text-xs font-bold">{s.id}</span>
                                            <span className="font-mono text-[11px] text-[#047857] dark:text-[#5EEAD4]">
                                                int = {signalValues[s.id]}
                                            </span>
                                        </button>
                                    );
                                })}
                            </div>

                            {/* enum vs enum class Safety Check */}
                            <div className="pt-2 border-t border-[#E2E8F0] dark:border-[#1E2E33] space-y-2">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold">enum vs. enum class Type-Safety</span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setEnumSafetyError((e) => !e);
                                            pushLog(!enumSafetyError ? "enum class blocked 'int x = Role::ADMIN;' — requires explicit cast!" : 'Cleared enum class test.');
                                        }}
                                        className="px-3 py-1 rounded-lg font-mono text-[11px] font-semibold bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30"
                                    >
                                        {enumSafetyError ? 'Hide Error' : 'Test int x = Role::ADMIN;'}
                                    </button>
                                </div>
                                {enumSafetyError ? (
                                    <div className="p-2.5 rounded-xl bg-[#FFF1F2] dark:bg-rose-400/15 border border-[#FECDD3] dark:border-rose-400/30 text-xs text-[#BE123C] dark:text-rose-300 flex items-center gap-2 font-mono">
                                        <ShieldAlert className="w-4 h-4 shrink-0" />
                                        error: cannot convert &apos;Role&apos; to &apos;int&apos; (enum class prevents accidental int mixing!)
                                    </div>
                                ) : (
                                    <div className="p-2.5 rounded-xl bg-[#ECFDF5] dark:bg-[#2DD4BF]/10 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 text-xs text-[#047857] dark:text-[#5EEAD4] flex items-center gap-2">
                                        <ShieldCheck className="w-4 h-4 shrink-0" />
                                        <span>
                                            <code className="font-mono font-bold">enum class Role</code> requires <code className="font-mono font-bold">Role::ADMIN</code> so names never clash!
                                        </span>
                                    </div>
                                )}
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Compact struct vs union vs enum Quick-Reference Table */}
            <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2.5">
                    <AlertTriangle className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        struct vs. union vs. enum Quick-Reference
                    </h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                <th className="py-2 px-3 font-semibold">Keyword</th>
                                <th className="py-2 px-3 font-semibold">sizeof()</th>
                                <th className="py-2 px-3 font-semibold">Holds at Once</th>
                                <th className="py-2 px-3 font-semibold">Access</th>
                                <th className="py-2 px-3 font-semibold">Best Use Case</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                            {COMPARE_ROWS.map((r) => (
                                <tr key={r.kw} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                    <td className="py-1.5 px-3 font-mono font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">{r.kw}</td>
                                    <td className="py-1.5 px-3 font-mono whitespace-nowrap">{r.size}</td>
                                    <td className="py-1.5 px-3">{r.hold}</td>
                                    <td className="py-1.5 px-3 font-mono whitespace-nowrap">{r.access}</td>
                                    <td className="py-1.5 px-3 text-[#475569] dark:text-[#94A3B8]">{r.use}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="rounded-2xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-slate-300 p-4 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1E2E33] pb-1.5 mb-1.5">
                    <span className="font-bold text-[#0F172A] dark:text-[#2DD4BF]">
                        &gt;_ C++ Module 2.8 Memory Layout &amp; Value Trace
                    </span>
                    <span className="text-[11px] text-slate-500 dark:text-slate-400">Real-Time Output</span>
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
