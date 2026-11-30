import React, { useState } from 'react';
import {
    Copy,
    Check,
    Terminal,
    Box,
    ShieldCheck,
    ShieldAlert,
    Plus,
    Heart,
    Swords,
    Layers,
    Lock,
    Unlock,
    Sparkles
} from 'lucide-react';

// ─── Tab 1 Code: class Player Blueprint ───────────────────────────────────────
const TAB1_CODE_LINES = [
    '#include <iostream>',
    'using namespace std;',
    '',
    'class Player {                   // Blueprint (0B RAM)',
    'public:',
    '    string name; int hp;',
    '    Player(string n, int h) {    // Constructor',
    '        this->name = n; this->hp = h;',
    '    }',
    '    void takeDamage(int dmg) { hp = max(0, hp - dmg); }',
    '    void heal(int pts) { hp = min(100, hp + pts); }',
    '};',
    'int main() {',
    '    Player p1("Anshul", 100);    // Object @ 0x40A0',
    '    Player p2("Riya", 85);       // Object @ 0x40C0',
    '    p1.takeDamage(20);',
    '}'
];

// ─── Tab 2 Code: BankAccount Encapsulation Vault ──────────────────────────────
const TAB2_CODE_LINES = [
    'class BankAccount {',
    'private:                         // Locked Vault!',
    '    double balance = 5000;',
    'public:                          // Safe Public Door',
    '    void deposit(double amt) {',
    '        if (amt > 0) balance += amt;',
    '    }',
    '    double getBalance() { return balance; }',
    '};',
    'int main() {',
    '    BankAccount acc;',
    '    // acc.balance = -9999;      // ERROR: is private!',
    '    acc.deposit(1500);           // OK -> 6500',
    '}'
];

// ─── 4 Pillars of C++ OOP ─────────────────────────────────────────────────────
const FOUR_PILLARS = [
    {
        id: 'encapsulation',
        title: '1. Encapsulation',
        analogy: 'Wrapping data + functions into a class capsule and locking variables with private:.',
        snippet: 'class BankAccount { private: double balance; public: void deposit(double a); };'
    },
    {
        id: 'abstraction',
        title: '2. Abstraction',
        analogy: 'Hiding messy engine gears—you just press car.drive() without knowing how fuel ignites.',
        snippet: 'car.drive();  // Hides fuel injection & pistons inside'
    },
    {
        id: 'inheritance',
        title: '3. Inheritance',
        analogy: 'Child class reuses Parent HP & name automatically instead of rewriting code.',
        snippet: 'class Warrior : public Player { int shield = 50; };'
    },
    {
        id: 'polymorphism',
        title: '4. Polymorphism',
        analogy: 'Same attack() button, different action—Wizard casts fire, Warrior swings a sword!',
        snippet: 'virtual void attack() { /* overridden per hero */ }'
    }
];

// ─── Quick-Reference Table ────────────────────────────────────────────────────
const OOP_REF_ROWS = [
    { token: 'class Player', lines: 'L4–L12', meaning: 'Blueprint / cookie cutter defining attributes & methods (0B object RAM).' },
    { token: 'Player p1(...)', lines: 'L14', meaning: 'Object instance / real cookie allocated at its own RAM address.' },
    { token: 'private:', lines: 'Tab 2 · L2', meaning: 'Locks member variables so outside code cannot corrupt them directly.' },
    { token: 'public:', lines: 'L5 / Tab 2 · L4', meaning: 'Controlled doorway of methods accessible from main() or other classes.' },
    { token: 'Player(n, h)', lines: 'L7–L9', meaning: 'Constructor: runs automatically to initialize an object when spawned.' },
    { token: 'this->', lines: 'L8', meaning: 'Pointer to the current object instance calling the constructor or method.' }
];

const RAM_ADDRESSES = ['0x40A0', '0x40C0', '0x40E0', '0x4100', '0x4120'];

export default function CppOopFoundationsVisualizer() {
    const [activeTab, setActiveTab] = useState(1);

    // ─── Tab 1 State ──────────────────────────────────────────────────────────
    const [paradigmMode, setParadigmMode] = useState('oop'); // 'procedural' | 'oop'
    const [players, setPlayers] = useState([
        { id: 1, varName: 'p1', name: 'Anshul', hp: 100, addr: RAM_ADDRESSES[0] },
        { id: 2, varName: 'p2', name: 'Riya', hp: 85, addr: RAM_ADDRESSES[1] }
    ]);
    const [newName, setNewName] = useState('Kabir');
    const [newHp, setNewHp] = useState('90');
    const [tab1HighlightLines, setTab1HighlightLines] = useState([14, 15]);

    // ─── Tab 2 State ──────────────────────────────────────────────────────────
    const [balance, setBalance] = useState(5000);
    const [accessAlert, setAccessAlert] = useState(null); // null | 'denied' | 'allowed'
    const [tab2HighlightLines, setTab2HighlightLines] = useState([2, 3, 4]);
    const [activePillar, setActivePillar] = useState(FOUR_PILLARS[0]);

    // ─── Shared Copy & Log ────────────────────────────────────────────────────
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'OOP Runtime ready: Spawn Player objects or test private: vault protection!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    const displayedLines = activeTab === 1 ? TAB1_CODE_LINES : TAB2_CODE_LINES;
    const highlightLines = activeTab === 1 ? tab1HighlightLines : tab2HighlightLines;

    const handleSpawnPlayer = (e) => {
        e.preventDefault();
        if (players.length >= 4) {
            pushLog('Factory limit: Max 4 Player objects displayed at once.');
            return;
        }
        const idx = players.length;
        const cleanName = newName.trim() || `Hero${idx + 1}`;
        const clampedHp = Math.max(10, Math.min(100, Number(newHp) || 100));
        const nextObj = {
            id: Date.now(),
            varName: `p${idx + 1}`,
            name: cleanName,
            hp: clampedHp,
            addr: RAM_ADDRESSES[idx]
        };
        setPlayers((prev) => [...prev, nextObj]);
        setTab1HighlightLines([7, 8, 14]);
        pushLog(`Spawned Player ${nextObj.varName}("${cleanName}", ${clampedHp}) at RAM ${nextObj.addr}.`);
    };

    const handleDamage = (id) => {
        setPlayers((prev) =>
            prev.map((p) => {
                if (p.id !== id) return p;
                const nextHp = Math.max(0, p.hp - 20);
                pushLog(`${p.varName}.takeDamage(20) -> ${p.name}'s HP is now ${nextHp} (other objects untouched!).`);
                return { ...p, hp: nextHp };
            })
        );
        setTab1HighlightLines([10, 16]);
    };

    const handleHeal = (id) => {
        setPlayers((prev) =>
            prev.map((p) => {
                if (p.id !== id) return p;
                const nextHp = Math.min(100, p.hp + 15);
                pushLog(`${p.varName}.heal(15) -> ${p.name}'s HP restored to ${nextHp}.`);
                return { ...p, hp: nextHp };
            })
        );
        setTab1HighlightLines([11]);
    };

    const handleHackAttempt = () => {
        setAccessAlert('denied');
        setTab2HighlightLines([2, 3, 12]);
        pushLog("BLOCKED: acc.balance = -9999 -> error: 'double BankAccount::balance' is private!");
    };

    const handleSafeDeposit = () => {
        setAccessAlert('allowed');
        setBalance((b) => {
            const next = b + 1500;
            pushLog(`ALLOWED: acc.deposit(1500) passed public: gate -> balance = ${next}.`);
            return next;
        });
        setTab2HighlightLines([4, 5, 6, 13]);
    };

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(displayedLines.join('\n'));
        }
        setCopied(true);
        setTimeout(() => setCopied(false), 1500);
    };

    return (
        <div className="space-y-5 bg-[#F8FAFC] dark:bg-[#0B1416] p-4 sm:p-5 rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F172A] dark:text-[#F8FAFC] transition-colors">
            {/* Compact Single-Row Pill Navigation Bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-teal-50/70 border border-teal-100 px-3 py-2 dark:bg-[#111E22] dark:border-[#1E2E33]">
                <span className="font-mono text-xs tracking-wider uppercase px-3 py-1.5 rounded-full bg-white/80 text-slate-600 border border-slate-200 dark:bg-[#0D181B] dark:text-slate-300 dark:border-[#1E2E33]">
                    MODULE 1.4
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-slate-200/80 shadow-xs dark:bg-[#0D181B] dark:border-[#1E2E33]">
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(1);
                            setAccessAlert(null);
                            pushLog('Switched to 1. Procedural vs. OOP & Class Factory');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 1
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <Box className="w-3.5 h-3.5" />
                        <span>1. Procedural vs. OOP &amp; Class Factory</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(2);
                            pushLog('Switched to 2. Private Vault & 4 OOP Pillars');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 2
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>2. Private Vault &amp; 4 OOP Pillars</span>
                    </button>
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
                                &gt;_ oop_blueprint.cpp
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-[#2DD4BF]/15 text-[#5EEAD4] border border-[#2DD4BF]/30">
                                C++17 OOP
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
                            const isActive = highlightLines.includes(lineNum);
                            const isDeniedLine = activeTab === 2 && accessAlert === 'denied' && (lineNum === 2 || lineNum === 12);
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isDeniedLine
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
                            Paradigm: <span className="text-[#2DD4BF] font-semibold">Object-Oriented</span>
                        </span>
                        <span className="text-slate-400">
                            Blueprint: <span className="text-[#2DD4BF] font-semibold">class Player</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Lab */}
                <div className="lg:col-span-7 space-y-4">
                    {activeTab === 1 ? (
                        <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                            {/* Part A: Why OOP? Toggle */}
                            <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] space-y-2.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        Part A · Why OOP? (Compare Code Organization)
                                    </span>
                                    <div className="inline-flex rounded-lg p-0.5 bg-white dark:bg-[#111E22] border border-[#CBD5E1] dark:border-[#263B42]">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setParadigmMode('procedural');
                                                pushLog('Compared Procedural Style: loose global variables & separate functions.');
                                            }}
                                            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                                                paradigmMode === 'procedural'
                                                    ? 'bg-[#FEF3C7] text-[#B45309] dark:bg-amber-400/20 dark:text-amber-300'
                                                    : 'text-[#475569] dark:text-[#94A3B8]'
                                            }`}
                                        >
                                            Procedural Mess
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setParadigmMode('oop');
                                                pushLog('Compared OOP Capsule: data + methods bundled cleanly inside class Player.');
                                            }}
                                            className={`px-2.5 py-1 rounded-md text-[11px] font-semibold ${
                                                paradigmMode === 'oop'
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'text-[#475569] dark:text-[#94A3B8]'
                                            }`}
                                        >
                                            OOP Capsule
                                        </button>
                                    </div>
                                </div>
                                {paradigmMode === 'procedural' ? (
                                    <div className="text-xs text-[#B45309] dark:text-amber-300 font-mono bg-[#FEF3C7]/70 dark:bg-amber-400/10 p-2.5 rounded-lg border border-[#FDE68A] dark:border-amber-400/30">
                                        int p1_hp = 100; int p2_hp = 85; string p1_name = &quot;Anshul&quot;; // Loose variables easy to mix up!
                                    </div>
                                ) : (
                                    <div className="text-xs text-[#047857] dark:text-[#5EEAD4] font-mono bg-[#ECFDF5] dark:bg-[#2DD4BF]/10 p-2.5 rounded-lg border border-[#A7F3D0] dark:border-[#2DD4BF]/30">
                                        class Player &#123; name, hp, takeDamage(), heal() &#125;; // Each object carries its own data + actions!
                                    </div>
                                )}
                            </div>

                            {/* Part B: Interactive Class Factory Object Spawner */}
                            <div className="space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        Part B · Class Factory (Cookie Cutter &rarr; Real RAM Objects)
                                    </span>
                                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded-full bg-[#ECFDF5] text-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4]">
                                        class Player = 0B RAM · {players.length} Objects Spawned
                                    </span>
                                </div>

                                <form onSubmit={handleSpawnPlayer} className="flex flex-wrap items-end gap-2">
                                    <div className="flex-1 min-w-[120px]">
                                        <label className="block text-[10px] font-mono text-[#475569] dark:text-[#94A3B8] mb-1">
                                            Player Name
                                        </label>
                                        <input
                                            type="text"
                                            value={newName}
                                            maxLength={12}
                                            onChange={(e) => setNewName(e.target.value)}
                                            className="w-full px-2.5 py-1.5 rounded-lg border border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#0D181B] text-xs font-mono"
                                        />
                                    </div>
                                    <div className="w-20">
                                        <label className="block text-[10px] font-mono text-[#475569] dark:text-[#94A3B8] mb-1">
                                            HP
                                        </label>
                                        <input
                                            type="number"
                                            min={10}
                                            max={100}
                                            value={newHp}
                                            onChange={(e) => setNewHp(e.target.value)}
                                            className="w-full px-2.5 py-1.5 rounded-lg border border-[#CBD5E1] dark:border-[#263B42] bg-white dark:bg-[#0D181B] text-xs font-mono"
                                        />
                                    </div>
                                    <button
                                        type="submit"
                                        className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white dark:bg-[#2DD4BF] dark:hover:bg-[#5EEAD4] dark:text-[#091315]"
                                    >
                                        <Plus className="w-3.5 h-3.5" />
                                        Spawn New Player Object
                                    </button>
                                </form>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                    {players.map((p) => (
                                        <div
                                            key={p.id}
                                            className="p-3 rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#F8FAFC] dark:bg-[#0D181B] space-y-2"
                                        >
                                            <div className="flex items-center justify-between">
                                                <span className="font-mono text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                                    {p.varName} (&quot;{p.name}&quot;)
                                                </span>
                                                <span className="font-mono text-[10px] px-2 py-0.5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] text-[#0F766E] dark:text-[#2DD4BF]">
                                                    RAM {p.addr}
                                                </span>
                                            </div>
                                            <div className="w-full h-2 rounded-full bg-[#E2E8F0] dark:bg-[#1E2E33] overflow-hidden">
                                                <div
                                                    className="h-full bg-[#134E4A] dark:bg-[#2DD4BF] transition-all"
                                                    style={{ width: `${p.hp}%` }}
                                                />
                                            </div>
                                            <div className="flex items-center justify-between gap-1.5 pt-0.5">
                                                <span className="font-mono text-[11px] font-bold">HP: {p.hp}/100</span>
                                                <div className="flex gap-1">
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDamage(p.id)}
                                                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-semibold bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30"
                                                    >
                                                        <Swords className="w-3 h-3" />
                                                        -20
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleHeal(p.id)}
                                                        className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[10px] font-semibold bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4] dark:border-[#2DD4BF]/30"
                                                    >
                                                        <Heart className="w-3 h-3" />
                                                        +15
                                                    </button>
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                            {/* Part A: Private Vault vs Public Door */}
                            <div className="space-y-3">
                                <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] block">
                                    Part A · <code className="font-mono">private:</code> Vault vs.{' '}
                                    <code className="font-mono">public:</code> Door
                                </span>

                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                    <div className="p-3 rounded-xl border bg-[#FFF1F2]/70 border-[#FECDD3] dark:bg-rose-400/10 dark:border-rose-400/30 space-y-1.5">
                                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#BE123C] dark:text-rose-300">
                                            <Lock className="w-3.5 h-3.5" />
                                            private: Vault
                                        </div>
                                        <div className="font-mono text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                            double balance = {balance};
                                        </div>
                                        <button
                                            type="button"
                                            onClick={handleHackAttempt}
                                            className="w-full px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-semibold bg-rose-600 hover:bg-rose-700 text-white"
                                        >
                                            acc.balance = -9999;
                                        </button>
                                    </div>

                                    <div className="p-3 rounded-xl border bg-[#ECFDF5]/80 border-[#A7F3D0] dark:bg-[#2DD4BF]/10 dark:border-[#2DD4BF]/30 space-y-1.5">
                                        <div className="flex items-center gap-1.5 text-xs font-bold text-[#047857] dark:text-[#5EEAD4]">
                                            <Unlock className="w-3.5 h-3.5" />
                                            public: Door
                                        </div>
                                        <div className="font-mono text-xs text-[#475569] dark:text-[#94A3B8]">
                                            Validates amt &gt; 0 safely
                                        </div>
                                        <button
                                            type="button"
                                            onClick={handleSafeDeposit}
                                            className="w-full px-2.5 py-1.5 rounded-lg text-[11px] font-mono font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                        >
                                            acc.deposit(1500);
                                        </button>
                                    </div>
                                </div>

                                {accessAlert === 'denied' && (
                                    <div className="p-2.5 rounded-xl bg-[#FFF1F2] dark:bg-rose-400/15 border border-[#FECDD3] dark:border-rose-400/30 text-xs text-[#BE123C] dark:text-rose-300 flex items-center gap-2 font-mono">
                                        <ShieldAlert className="w-4 h-4 shrink-0" />
                                        error: &apos;double BankAccount::balance&apos; is private within this context!
                                    </div>
                                )}
                                {accessAlert === 'allowed' && (
                                    <div className="p-2.5 rounded-xl bg-[#ECFDF5] dark:bg-[#2DD4BF]/15 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 text-xs text-[#047857] dark:text-[#5EEAD4] flex items-center gap-2 font-medium">
                                        <ShieldCheck className="w-4 h-4 shrink-0" />
                                        Public deposit(1500) succeeded! Balance safely updated to {balance}.
                                    </div>
                                )}
                            </div>

                            {/* Part B: 4 Pillars of C++ OOP */}
                            <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#1E2E33] space-y-2.5">
                                <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] block">
                                    Part B · 4 Pillars of C++ OOP (Click Any Pillar)
                                </span>
                                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                    {FOUR_PILLARS.map((pil) => {
                                        const active = activePillar.id === pil.id;
                                        return (
                                            <button
                                                key={pil.id}
                                                type="button"
                                                onClick={() => {
                                                    setActivePillar(pil);
                                                    pushLog(`Inspected Pillar: ${pil.title}`);
                                                }}
                                                className={`p-2.5 rounded-xl border text-left text-xs font-bold transition-all ${
                                                    active
                                                        ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                        : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                                }`}
                                            >
                                                {pil.title}
                                            </button>
                                        );
                                    })}
                                </div>
                                <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] space-y-1.5 text-xs">
                                    <div className="flex items-start gap-2 text-[#0F172A] dark:text-[#F8FAFC]">
                                        <Sparkles className="w-4 h-4 shrink-0 mt-0.5 text-[#0F766E] dark:text-[#2DD4BF]" />
                                        <span>{activePillar.analogy}</span>
                                    </div>
                                    <div className="font-mono text-[11px] text-[#047857] dark:text-[#5EEAD4] pl-6">
                                        {activePillar.snippet}
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Compact C++ OOP Foundations Quick-Reference Table */}
            <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2.5">
                    <Layers className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        C++ OOP Foundations Quick-Reference
                    </h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                <th className="py-2 px-3 font-semibold">Line</th>
                                <th className="py-2 px-3 font-semibold">Keyword / Concept</th>
                                <th className="py-2 px-3 font-semibold">Plain-English Meaning</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                            {OOP_REF_ROWS.map((row) => (
                                <tr key={row.token} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                    <td className="py-2 px-3 font-mono font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">
                                        {row.lines}
                                    </td>
                                    <td className="py-2 px-3 font-mono text-[#0F172A] dark:text-[#F8FAFC] whitespace-nowrap">
                                        {row.token}
                                    </td>
                                    <td className="py-2 px-3 text-[#475569] dark:text-[#94A3B8]">{row.meaning}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Bottom Console Card: C++ Module 1.4 OOP Runtime Log */}
            <div className="rounded-2xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-slate-300 p-4 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1E2E33] pb-1.5 mb-1.5">
                    <span className="font-bold text-[#0F172A] dark:text-[#2DD4BF]">
                        &gt;_ C++ Module 1.4 OOP Runtime Log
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
