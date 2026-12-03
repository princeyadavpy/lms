import React, { useState } from 'react';
import {
    Copy,
    Check,
    Terminal,
    Key,
    Users,
    Eye,
    ShieldAlert,
    Sparkles,
    Layers,
    RotateCcw
} from 'lucide-react';

// ─── Synchronized Code per Tab ────────────────────────────────────────────────
const TAB_CODE = {
    1: [
        '#include <iostream>',
        '#include <memory>',
        'using namespace std;',
        '',
        'int main() {',
        '    auto p1 = make_unique<int>(50);   // Heap [50] owned ONLY by p1',
        '    // auto p2 = p1;                  // ERROR! Copying forbidden!',
        '    auto p2 = std::move(p1);          // Transfers key: p1 = nullptr',
        '    cout << *p2 << endl;              // Prints 50',
        '    return 0;                         // p2 leaves scope -> auto-deleted!',
        '}'
    ],
    2: [
        '#include <iostream>',
        '#include <memory>',
        'using namespace std;',
        '',
        'int main() {',
        '    auto sp1 = make_shared<int>(99);  // use_count() == 1',
        '    auto sp2 = sp1;                   // Copy allowed! use_count() == 2',
        '    sp1.reset();                      // sp1 lets go -> use_count() == 1',
        '    sp2.reset();                      // use_count() == 0 -> DELETED!',
        '    return 0;',
        '}'
    ],
    3: [
        '#include <iostream>',
        '#include <memory>',
        'using namespace std;',
        '',
        'int main() {',
        '    auto sp = make_shared<int>(77);   // Strong owner (use_count = 1)',
        '    weak_ptr<int> wp = sp;            // Observer ONLY (use_count STILL 1)',
        '    if (auto locked = wp.lock()) {    // Safe check before reading',
        '        cout << *locked << endl;      // Prints 77',
        '    }',
        '    sp.reset();                       // Heap deleted! wp.expired() == true',
        '    return 0;',
        '}'
    ]
};

const REF_ROWS = [
    { kind: 'unique_ptr', own: 'Exclusive (1 owner)', copy: 'No (std::move only)', count: 'N/A (always 1)', use: 'Default choice for heap objects' },
    { kind: 'shared_ptr', own: 'Shared (multiple owners)', copy: 'Yes (+1 use_count)', count: 'Yes (increments)', use: 'Shared resources across objects' },
    { kind: 'weak_ptr', own: 'Non-owning observer', copy: 'Yes (via .lock())', count: 'No (0 impact)', use: 'Caches & breaking shared_ptr cycles' }
];

export default function CppSmartPointersVisualizer() {
    const [activeTab, setActiveTab] = useState(1);

    // ─── Tab 1: unique_ptr State ──────────────────────────────────────────────
    const [uOwner, setUOwner] = useState('p1'); // 'p1' | 'p2' | 'freed'
    const [uCopyErr, setUCopyErr] = useState(false);

    // ─── Tab 2: shared_ptr State ──────────────────────────────────────────────
    const [spActive, setSpActive] = useState({ sp1: true, sp2: false, sp3: false });

    // ─── Tab 3: weak_ptr State ────────────────────────────────────────────────
    const [spAlive, setSpAlive] = useState(true);
    const [peekMsg, setPeekMsg] = useState(null);
    const [showCycleTip, setShowCycleTip] = useState(false);

    // ─── Shared Copy & Log ────────────────────────────────────────────────────
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'RAII Smart Pointers ready: Test std::move, use_count(), or wp.lock()!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    const useCount = (spActive.sp1 ? 1 : 0) + (spActive.sp2 ? 1 : 0) + (spActive.sp3 ? 1 : 0);

    const displayedLines = TAB_CODE[activeTab];
    const activeLine =
        activeTab === 1
            ? uCopyErr
                ? 7
                : uOwner === 'p1'
                    ? 6
                    : uOwner === 'p2'
                        ? 8
                        : 10
            : activeTab === 2
                ? useCount === 0
                    ? 9
                    : useCount >= 2
                        ? 7
                        : 6
                : spAlive
                    ? peekMsg
                        ? 8
                        : 7
                    : 11;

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
                    MODULE 4.4
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-slate-200/80 shadow-xs dark:bg-[#0D181B] dark:border-[#1E2E33]">
                    {[
                        { id: 1, title: '1. unique_ptr (1 Owner & std::move)', Icon: Key },
                        { id: 2, title: '2. shared_ptr (use_count() Tracker)', Icon: Users },
                        { id: 3, title: '3. weak_ptr (Observer & Cycle Fix)', Icon: Eye }
                    ].map((t) => {
                        const active = activeTab === t.id;
                        const IconComp = t.Icon;
                        return (
                            <button
                                key={t.id}
                                type="button"
                                onClick={() => {
                                    setActiveTab(t.id);
                                    setUCopyErr(false);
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
                                &gt;_ smart_pointers.cpp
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
                            const isErr = activeTab === 1 && uCopyErr && lineNum === 7;
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isErr
                                            ? 'bg-rose-500/20 border-l-2 border-rose-400 text-rose-200'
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
                            Header: <span className="text-[#2DD4BF] font-semibold">&lt;memory&gt;</span>
                        </span>
                        <span className="text-slate-400">
                            RAII Cleanup: <span className="text-[#2DD4BF] font-semibold">Automatic</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Lab */}
                <div className="lg:col-span-7 bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                    {/* ═══ TAB 1: UNIQUE_PTR ═══ */}
                    {activeTab === 1 && (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs text-center">
                                <div className={`p-3 rounded-xl border-2 ${uOwner === 'p1' ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4]' : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-[#F8FAFC] dark:bg-[#0D181B]'}`}>
                                    <div className="text-[10px]">Stack: p1</div>
                                    <div className="font-bold mt-1">{uOwner === 'p1' ? 'Owns Heap [50]' : 'nullptr'}</div>
                                </div>
                                <div className={`p-3 rounded-xl border-2 ${uOwner === 'p2' ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4]' : 'border-[#E2E8F0] dark:border-[#1E2E33] bg-[#F8FAFC] dark:bg-[#0D181B]'}`}>
                                    <div className="text-[10px]">Stack: p2</div>
                                    <div className="font-bold mt-1">{uOwner === 'p2' ? 'Owns Heap [50]' : '(empty)'}</div>
                                </div>
                                <div className={`p-3 rounded-xl border-2 ${uOwner === 'freed' ? 'border-rose-400 bg-[#FFF1F2] text-[#BE123C] dark:bg-rose-400/15 dark:text-rose-300' : 'border-[#047857] bg-[#ECFDF5]/60 text-[#047857] dark:border-[#2DD4BF]/50 dark:bg-[#0D181B] dark:text-[#2DD4BF]'}`}>
                                    <div className="text-[10px]">Heap Memory</div>
                                    <div className="font-bold mt-1">{uOwner === 'freed' ? 'FREED (0 Leaks!)' : 'int(50)'}</div>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setUOwner('p1');
                                        setUCopyErr(false);
                                        pushLog('make_unique<int>(50): p1 exclusively owns Heap [50].');
                                    }}
                                    className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42]"
                                >
                                    make_unique&lt;int&gt;(50)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setUCopyErr(true);
                                        pushLog('ERROR: p2 = p1 -> use of deleted copy constructor (only 1 owner allowed!).');
                                    }}
                                    className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30"
                                >
                                    Try Copy: p2 = p1
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (uOwner === 'freed') setUOwner('p2');
                                        else setUOwner('p2');
                                        setUCopyErr(false);
                                        pushLog('std::move(p1) -> ownership transferred to p2; p1 is now nullptr!');
                                    }}
                                    className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    p2 = std::move(p1)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setUOwner('freed');
                                        setUCopyErr(false);
                                        pushLog('Scope exited }: RAII automatically deleted Heap [50]!');
                                    }}
                                    className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A] dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30"
                                >
                                    Exit Scope &#125; (RAII)
                                </button>
                            </div>

                            {uCopyErr && (
                                <div className="p-2.5 rounded-xl bg-[#FFF1F2] dark:bg-rose-400/15 border border-[#FECDD3] dark:border-rose-400/30 text-xs text-[#BE123C] dark:text-rose-300 flex items-center gap-2 font-mono">
                                    <ShieldAlert className="w-4 h-4 shrink-0" />
                                    Error: use of deleted copy constructor — unique_ptr allows only 1 owner!
                                </div>
                            )}
                        </>
                    )}

                    {/* ═══ TAB 2: SHARED_PTR ═══ */}
                    {activeTab === 2 && (
                        <>
                            <div className="flex flex-wrap items-center justify-between gap-2">
                                <span className="px-3 py-1 rounded-full font-mono text-xs font-bold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4] dark:border-[#2DD4BF]/30">
                                    use_count() = {useCount}
                                </span>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSpActive({ sp1: true, sp2: false, sp3: false });
                                        pushLog('Reset: make_shared<int>(99) -> use_count() == 1.');
                                    }}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-xs border border-[#CBD5E1] dark:border-[#263B42]"
                                >
                                    <RotateCcw className="w-3.5 h-3.5" /> Reset (1)
                                </button>
                            </div>

                            <div className="grid grid-cols-3 gap-2 font-mono text-xs">
                                {['sp1', 'sp2', 'sp3'].map((sp) => {
                                    const on = spActive[sp];
                                    return (
                                        <button
                                            key={sp}
                                            type="button"
                                            onClick={() => {
                                                const next = { ...spActive, [sp]: !on };
                                                const nextCnt = (next.sp1 ? 1 : 0) + (next.sp2 ? 1 : 0) + (next.sp3 ? 1 : 0);
                                                setSpActive(next);
                                                pushLog(
                                                    !on
                                                        ? `Copied to ${sp} -> use_count() == ${nextCnt}`
                                                        : `${sp}.reset() -> use_count() == ${nextCnt}${nextCnt === 0 ? ' -> HEAP DELETED!' : ''}`
                                                );
                                            }}
                                            className={`p-3 rounded-xl border text-center transition-all ${
                                                on
                                                    ? 'bg-[#ECFDF5] border-[#047857] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF] dark:text-[#5EEAD4]'
                                                    : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33] opacity-60'
                                            }`}
                                        >
                                            <div className="font-bold">{sp}</div>
                                            <div className="text-[10px] mt-1">{on ? 'Active (.reset())' : 'Empty (Copy)'}</div>
                                        </button>
                                    );
                                })}
                            </div>

                            <div
                                className={`p-3 rounded-xl border font-mono text-xs font-bold text-center ${
                                    useCount === 0
                                        ? 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C] dark:bg-rose-400/15 dark:border-rose-400/30 dark:text-rose-300'
                                        : 'bg-[#0D181B] border-[#1E2E33] text-[#2DD4BF]'
                                }`}
                            >
                                {useCount === 0
                                    ? 'Heap [99] DELETED! (use_count() hit 0 — last owner turned off the lights!)'
                                    : `Heap [99] ALIVE (${useCount} owner${useCount > 1 ? 's' : ''} holding keys)`}
                            </div>
                        </>
                    )}

                    {/* ═══ TAB 3: WEAK_PTR ═══ */}
                    {activeTab === 3 && (
                        <>
                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 font-mono text-xs text-center">
                                <div className={`p-3 rounded-xl border-2 ${spAlive ? 'border-[#047857] bg-[#ECFDF5] text-[#047857] dark:border-[#2DD4BF] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4]' : 'border-[#E2E8F0] dark:border-[#1E2E33] opacity-55'}`}>
                                    <div className="text-[10px]">Strong Owner: sp</div>
                                    <div className="font-bold mt-1">{spAlive ? 'use_count = 1' : 'nullptr'}</div>
                                </div>
                                <div className="p-3 rounded-xl border-2 border-dashed border-[#B45309] bg-[#FEF3C7]/60 text-[#B45309] dark:border-amber-400/50 dark:bg-amber-400/10 dark:text-amber-300">
                                    <div className="text-[10px]">Observer: wp</div>
                                    <div className="font-bold mt-1">expired() = {String(!spAlive)}</div>
                                </div>
                                <div className={`p-3 rounded-xl border-2 ${spAlive ? 'border-[#047857] bg-[#0D181B] text-[#2DD4BF]' : 'border-rose-400 bg-[#FFF1F2] text-[#BE123C] dark:bg-rose-400/15 dark:text-rose-300'}`}>
                                    <div className="text-[10px]">Heap Memory</div>
                                    <div className="font-bold mt-1">{spAlive ? 'int(77)' : 'DELETED'}</div>
                                </div>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <button
                                    type="button"
                                    onClick={() => {
                                        const msg = spAlive
                                            ? 'wp.lock() succeeded -> safely read 77!'
                                            : 'wp.lock() returned nullptr -> safely avoided dangling pointer!';
                                        setPeekMsg(msg);
                                        pushLog(msg);
                                    }}
                                    className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                >
                                    wp.lock() (Safe Peek)
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        setSpAlive((a) => !a);
                                        setPeekMsg(null);
                                        pushLog(spAlive ? 'sp.reset() -> Heap deleted! wp.expired() is now true.' : 'Recreated make_shared<int>(77).');
                                    }}
                                    className="px-3 py-1.5 rounded-xl font-mono text-xs font-semibold bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30"
                                >
                                    {spAlive ? 'sp.reset() (Destroy Owner)' : 'Restore sp'}
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setShowCycleTip((c) => !c)}
                                    className="px-3 py-1.5 rounded-xl text-xs font-semibold border border-[#CBD5E1] dark:border-[#263B42]"
                                >
                                    {showCycleTip ? 'Hide Cycle Fix' : 'Why Cycle Fix?'}
                                </button>
                            </div>

                            {peekMsg && (
                                <div className="p-2.5 rounded-xl bg-[#ECFDF5] dark:bg-[#2DD4BF]/10 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 text-xs font-mono text-[#047857] dark:text-[#5EEAD4]">
                                    {peekMsg}
                                </div>
                            )}
                            {showCycleTip && (
                                <div className="p-2.5 rounded-xl bg-[#FEF3C7] dark:bg-amber-400/15 border border-[#FDE68A] dark:border-amber-400/30 text-xs text-[#B45309] dark:text-amber-300 flex items-start gap-2">
                                    <Sparkles className="w-4 h-4 shrink-0 mt-0.5" />
                                    <span>If Node A and Node B hold <code className="font-mono">shared_ptr</code>s to each other, <code className="font-mono">use_count()</code> never hits 0! Making one link a <code className="font-mono">weak_ptr</code> breaks the cycle cleanly.</span>
                                </div>
                            )}
                        </>
                    )}
                </div>
            </div>

            {/* Compact Smart Pointers Quick-Reference Table */}
            <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2.5">
                    <Layers className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        Smart Pointers Quick-Reference
                    </h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                <th className="py-2 px-3 font-semibold">Pointer</th>
                                <th className="py-2 px-3 font-semibold">Ownership</th>
                                <th className="py-2 px-3 font-semibold">Copyable?</th>
                                <th className="py-2 px-3 font-semibold">use_count()?</th>
                                <th className="py-2 px-3 font-semibold">Best Use Case</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                            {REF_ROWS.map((r) => (
                                <tr key={r.kind} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                    <td className="py-1.5 px-3 font-mono font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">{r.kind}</td>
                                    <td className="py-1.5 px-3">{r.own}</td>
                                    <td className="py-1.5 px-3 font-mono">{r.copy}</td>
                                    <td className="py-1.5 px-3 font-mono">{r.count}</td>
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
                        &gt;_ C++ Module 4.4 Heap Ownership &amp; RAII Trace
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
