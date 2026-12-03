import React, { useState } from 'react';
import {
    AlertTriangle,
    Check,
    Copy,
    Database,
    PhoneCall,
    Plus,
    RotateCcw,
    Terminal,
    Trash2,
    User,
} from 'lucide-react';

const CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'class Player {',
    'private:',
    '    int id;                                  // Per-object variable (4 bytes each)',
    '    static int activePlayers;                // ONE shared box for the whole class!',
    'public:',
    '    Player(int playerId) : id(playerId) {',
    '        activePlayers++;                     // Every new object increments shared box',
    '    }',
    '    ~Player() { activePlayers--; }           // Destroyed object decrements shared box',
    '    static int getTotal() {                  // No \'this\' pointer! Can call with 0 objects',
    '        // cout << id;                       // ERROR: static function has NO \'this->id\'!',
    '        return activePlayers;',
    '    }',
    '};',
    '',
    'int Player::activePlayers = 0;               // Mandatory out-of-class RAM allocation!',
    '',
    'int main() {',
    '    cout << Player::getTotal() << endl;      // Prints 0 (before any object exists!)',
    '    Player p1(101), p2(102);',
    '    cout << Player::getTotal() << endl;      // Prints 2',
    '    return 0;',
    '}',
];

const INITIAL_PLAYERS = [
    { varName: 'p1', id: 101, address: '0x2000' },
    { varName: 'p2', id: 102, address: '0x2004' },
];

const CppStaticMembersVisualizer = () => {
    const [players, setPlayers] = useState(INITIAL_PLAYERS);
    const [nextNum, setNextNum] = useState(3);
    const [activeLine, setActiveLine] = useState(23);
    const [errorLine, setErrorLine] = useState(null);
    const [trapMode, setTrapMode] = useState(null); // null | 'noThis' | 'missingDef'
    const [copied, setCopied] = useState(false);

    const [traceLogs, setTraceLogs] = useState([
        'int Player::activePlayers = 0; allocated ONCE in static/global RAM @ 0x0400.',
        'Spawned p1(101) @ 0x2000 (4B) & p2(102) @ 0x2004 (4B) -> activePlayers = 2.',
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

    const handleSpawnPlayer = () => {
        if (players.length >= 4) return;
        setTrapMode(null);
        setErrorLine(null);
        setActiveLine(10);
        const newPlayer = {
            varName: `p${nextNum}`,
            id: 100 + nextNum,
            address: `0x200${(nextNum - 1) * 4}`,
        };
        const nextCount = players.length + 1;
        setPlayers((prev) => [...prev, newPlayer]);
        setNextNum((n) => n + 1);
        appendTrace(
            `Player ${newPlayer.varName}(${newPlayer.id}) constructed @ ${newPlayer.address} (4B) -> activePlayers++ is now ${nextCount}.`
        );
    };

    const handleDestroyPlayer = (varName) => {
        setTrapMode(null);
        setErrorLine(null);
        setActiveLine(12);
        const nextCount = Math.max(0, players.length - 1);
        setPlayers((prev) => prev.filter((p) => p.varName !== varName));
        appendTrace(
            `~Player() ran for ${varName} -> activePlayers-- is now ${nextCount}.`
        );
    };

    const handleCallGetTotal = () => {
        setTrapMode(null);
        setErrorLine(null);
        setActiveLine(players.length === 0 ? 22 : 24);
        appendTrace(
            `Player::getTotal() called directly via class (0 'this' ptr needed; ${players.length} live objects) -> returned ${players.length}.`
        );
    };

    const handleTriggerTrap = (mode) => {
        if (trapMode === mode) {
            setTrapMode(null);
            setErrorLine(null);
            setActiveLine(15);
            appendTrace('Cleared trap and restored valid static member usage.');
            return;
        }
        setTrapMode(mode);
        setActiveLine(null);
        if (mode === 'noThis') {
            setErrorLine(14);
            appendTrace("COMPILER ERROR in Player::getTotal(): invalid use of member 'Player::id' in static member function (no 'this' pointer).");
        } else {
            setErrorLine(19);
            appendTrace("LINKER ERROR: undefined reference to 'Player::activePlayers' — must define it outside the class!");
        }
    };

    const handleReset = () => {
        setPlayers(INITIAL_PLAYERS);
        setNextNum(3);
        setActiveLine(23);
        setErrorLine(null);
        setTrapMode(null);
        appendTrace('Reset: Player::activePlayers = 2 with p1(101) & p2(102).');
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50/40 dark:bg-[#0B1416] text-[#0F172A] dark:text-[#F8FAFC] overflow-hidden shadow-sm">
            {/* Compact Header Strip Only */}
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl mx-3 mt-3 bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-xs uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                        MODULE 6.4
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-xs bg-[#134E4A] text-white font-medium rounded-full px-4 py-1.5 dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold shadow-sm">
                        <Database className="w-3.5 h-3.5" />
                        Static Class Members (static)
                    </span>
                </div>
                <span className="font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                    Shared Class Box: activePlayers = {players.length}
                </span>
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
                                &gt;_ static_members.cpp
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
                        <span>sizeof(Player) = 4 B (excludes static)</span>
                        <span className="text-[#2DD4BF]">Call via: Player::getTotal()</span>
                    </div>
                </div>

                {/* Right Column: Shared Static Box + Object Lifecycle */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {/* Shared Static RAM Box */}
                    <div className="rounded-xl border border-amber-200 bg-amber-50/70 dark:border-amber-400/30 dark:bg-amber-400/15 p-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex items-center gap-2.5">
                            <div className="p-2 rounded-lg bg-amber-100 text-amber-800 dark:bg-amber-400/20 dark:text-amber-300">
                                <Database className="w-4 h-4" />
                            </div>
                            <div>
                                <div className="font-mono text-xs font-bold text-amber-900 dark:text-amber-300">
                                    static int Player::activePlayers = {players.length}
                                </div>
                                <div className="text-[11px] text-amber-800/85 dark:text-amber-200/85">
                                    Lives ONCE in static RAM (@ 0x0400) — shared by all objects, exists even with 0 objects!
                                </div>
                            </div>
                        </div>

                        <button
                            type="button"
                            onClick={handleCallGetTotal}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                        >
                            <PhoneCall className="w-3.5 h-3.5" />
                            Call Player::getTotal()
                        </button>
                    </div>

                    {/* Controls + Trap Buttons */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-1.5">
                            <button
                                type="button"
                                onClick={handleSpawnPlayer}
                                disabled={players.length >= 4}
                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5] disabled:opacity-45 disabled:cursor-not-allowed dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] dark:hover:bg-[#2DD4BF]/25 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 transition-colors"
                            >
                                <Plus className="w-3.5 h-3.5" />
                                Spawn Player
                            </button>
                            <button
                                type="button"
                                onClick={handleReset}
                                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] dark:border-[#1E2E33] hover:bg-slate-100 dark:hover:bg-[#18282D] transition-colors"
                            >
                                <RotateCcw className="w-3.5 h-3.5" />
                                Reset
                            </button>
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                            <button
                                type="button"
                                onClick={() => handleTriggerTrap('noThis')}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                    trapMode === 'noThis'
                                        ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300 border border-rose-400/40'
                                        : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30'
                                }`}
                            >
                                <AlertTriangle className="w-3 h-3" />
                                Trap: Use id in static fn
                            </button>
                            <button
                                type="button"
                                onClick={() => handleTriggerTrap('missingDef')}
                                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                    trapMode === 'missingDef'
                                        ? 'bg-rose-600 text-white dark:bg-rose-400/25 dark:text-rose-300 border border-rose-400/40'
                                        : 'bg-rose-50 text-rose-700 hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 border border-rose-200 dark:border-rose-400/30'
                                }`}
                            >
                                <AlertTriangle className="w-3 h-3" />
                                Trap: Omit Line 19
                            </button>
                        </div>
                    </div>

                    {/* Trap Alert */}
                    {trapMode && (
                        <div className="rounded-xl border border-rose-300 bg-rose-50/80 dark:border-rose-400/40 dark:bg-rose-400/15 px-3 py-2 flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300">
                            <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                            <div>
                                <div className="font-mono font-bold">
                                    {trapMode === 'noThis'
                                        ? "error: invalid use of member 'Player::id' in static member function"
                                        : "linker error: undefined reference to 'Player::activePlayers'"}
                                </div>
                                <div className="text-[11px] mt-0.5">
                                    {trapMode === 'noThis'
                                        ? 'static functions belong to the class, not any specific object, so they receive NO hidden this pointer.'
                                        : 'Declaring static int activePlayers inside class Player does NOT allocate RAM—you must define int Player::activePlayers = 0; outside.'}
                                </div>
                            </div>
                        </div>
                    )}

                    {/* Live Player Instances Grid */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-2.5">
                        <div className="flex items-center justify-between pb-2 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                            <span className="font-mono text-xs font-bold">
                                Live Player Objects ({players.length})
                            </span>
                            <span className="font-mono text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                Each object stores ONLY int id (4B)
                            </span>
                        </div>

                        {players.length === 0 ? (
                            <div className="rounded-lg border border-dashed border-[#E2E8F0] dark:border-[#1E2E33] py-6 text-center text-xs text-[#475569] dark:text-[#94A3B8]">
                                0 live objects in RAM — yet <code className="font-mono font-semibold text-[#047857] dark:text-[#2DD4BF]">Player::getTotal()</code> still works and returns <code className="font-mono font-bold">0</code>!
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {players.map((p) => (
                                    <div
                                        key={p.varName}
                                        className="rounded-xl border border-[#A7F3D0] bg-[#ECFDF5]/40 dark:border-[#2DD4BF]/30 dark:bg-[#0B1416] p-2.5 flex items-center justify-between gap-2"
                                    >
                                        <div className="flex items-center gap-2">
                                            <div className="p-1.5 rounded-lg bg-[#ECFDF5] text-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF]">
                                                <User className="w-4 h-4" />
                                            </div>
                                            <div className="font-mono text-xs">
                                                <div className="font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                                    Player {p.varName} <span className="text-[10px] font-normal text-[#475569] dark:text-[#94A3B8]">@ {p.address}</span>
                                                </div>
                                                <div className="text-[11px] text-[#475569] dark:text-[#94A3B8]">
                                                    id = <span className="font-bold text-[#0F172A] dark:text-[#F8FAFC]">{p.id}</span> · 4 B
                                                </div>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => handleDestroyPlayer(p.varName)}
                                            className="inline-flex items-center gap-1 px-2 py-1 rounded-md text-[10.5px] font-semibold bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25 transition-colors"
                                            title={`Destroy ${p.varName} (~Player)`}
                                        >
                                            <Trash2 className="w-3 h-3" />
                                            ~Player
                                        </button>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Bottom Console Card */}
            <div className="px-3 pb-3">
                <div className="rounded-xl border border-slate-200 dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0D181B] overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-slate-200 dark:border-[#1E2E33]">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-[#0F172A] dark:text-[#F8FAFC]">
                            <Terminal className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                            &gt;_ C++ Module 6.4 Shared Static Memory &amp; Object Lifecycle Trace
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

export default CppStaticMembersVisualizer;
