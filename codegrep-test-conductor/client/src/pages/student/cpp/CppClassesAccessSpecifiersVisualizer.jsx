import React, { useState } from 'react';
import {
    Box,
    Check,
    Copy,
    Lock,
    Plus,
    RotateCcw,
    ShieldAlert,
    ShieldCheck,
    Terminal,
    Unlock,
    Zap,
} from 'lucide-react';

const TAB_CODE = {
    blueprint: `// Class Blueprint (0 Bytes in RAM until instantiated)
class Car {
private:
    int speed = 0;      // 4 bytes per object
    int fuel = 100;     // 4 bytes per object
public:
    void accelerate(int delta) {
        if (fuel >= 10) {
            speed += delta;
            fuel -= 10;
        }
    }
};

int main() {
    Car c1;             // Object 1: 8 bytes @ 0x7ff0
    Car c2;             // Object 2: 8 bytes @ 0x7ff8
    c1.accelerate(20);  // Mutates ONLY c1.speed & c1.fuel
    return 0;
}`,
    access_class: `class BankAccount {
    double balance = 1000.0;   // Default in class: PRIVATE!
protected:
    int accountTier = 2;       // Accessible in Derived classes
public:
    void deposit(double amt) {
        if (amt > 0) balance += amt; // Allowed: same class
    }
    double getBalance() const { return balance; }
};

class SavingsAccount : public BankAccount {
    void upgrade() { accountTier = 3; } // OK (protected)
};

int main() {
    BankAccount acc;
    // acc.balance = 9999;     // ERROR: private!
    // acc.accountTier = 5;    // ERROR: protected!
    acc.deposit(250);          // OK: public interface
}`,
    access_struct: `struct BankAccount {
    double balance = 1000.0;   // Default in struct: PUBLIC!
protected:
    int accountTier = 2;       // Accessible in Derived classes
public:
    void deposit(double amt) {
        if (amt > 0) balance += amt;
    }
    double getBalance() const { return balance; }
};

int main() {
    BankAccount acc;
    acc.balance = 9999;        // OK: struct defaults to public!
    // acc.accountTier = 5;    // ERROR: explicitly protected!
    acc.deposit(250);          // OK: public interface
}`,
};

const INITIAL_OBJECTS = [
    { id: 'c1', name: 'c1', address: '0x7ff0', speed: 0, fuel: 100 },
    { id: 'c2', name: 'c2', address: '0x7ff8', speed: 0, fuel: 100 },
];

const CALL_SITES = [
    { id: 'main', label: 'Inside main()' },
    { id: 'derived', label: 'Inside Derived Child Class' },
    { id: 'method', label: 'Inside BankAccount Method' },
];

const CppClassesAccessSpecifiersVisualizer = () => {
    const [activeTab, setActiveTab] = useState('blueprint');
    const [copied, setCopied] = useState(false);

    // Tab 1 state: Class Blueprint vs. Objects
    const [objects, setObjects] = useState(INITIAL_OBJECTS);

    // Tab 2 state: Access Specifiers
    const [callSite, setCallSite] = useState('main');
    const [containerKind, setContainerKind] = useState('class'); // 'class' | 'struct'
    const [balance, setBalance] = useState(1000.0);
    const [accountTier, setAccountTier] = useState(2);

    // Console trace
    const [traceLogs, setTraceLogs] = useState([
        'class Car defined as blueprint (0 bytes allocated in RAM).',
        'Instantiated Car c1 @ 0x7ff0 (8 bytes) & Car c2 @ 0x7ff8 (8 bytes).',
    ]);

    const appendTrace = (msg) => {
        setTraceLogs((prev) => [...prev.slice(-4), msg]);
    };

    const currentCode =
        activeTab === 'blueprint'
            ? TAB_CODE.blueprint
            : containerKind === 'class'
              ? TAB_CODE.access_class
              : TAB_CODE.access_struct;

    const handleCopy = () => {
        if (navigator?.clipboard?.writeText) {
            navigator.clipboard.writeText(currentCode);
            setCopied(true);
            setTimeout(() => setCopied(false), 1500);
        }
    };

    const handleAccelerate = (id) => {
        setObjects((prev) =>
            prev.map((obj) => {
                if (obj.id !== id) return obj;
                if (obj.fuel < 10) {
                    appendTrace(`${obj.name}.accelerate(+20) -> skipped (fuel depleted: ${obj.fuel}%).`);
                    return obj;
                }
                const nextSpeed = obj.speed + 20;
                const nextFuel = obj.fuel - 10;
                appendTrace(
                    `${obj.name}.accelerate(+20) @ ${obj.address} -> speed=${nextSpeed} km/h, fuel=${nextFuel}% (other objects untouched).`
                );
                return { ...obj, speed: nextSpeed, fuel: nextFuel };
            })
        );
    };

    const handleInstantiateC3 = () => {
        if (objects.some((o) => o.id === 'c3')) return;
        const c3 = { id: 'c3', name: 'c3', address: '0x8000', speed: 0, fuel: 100 };
        setObjects((prev) => [...prev, c3]);
        appendTrace('Car c3; -> allocated 8 new bytes @ 0x8000 (speed=0, fuel=100).');
    };

    const handleResetBlueprint = () => {
        setObjects(INITIAL_OBJECTS);
        appendTrace('Reset stack frame: c1 @ 0x7ff0 & c2 @ 0x7ff8 re-initialized.');
    };

    const isDefaultPublic = containerKind === 'struct';
    const balanceSpecifier = isDefaultPublic ? 'public (default)' : 'private (default)';

    const canAccessBalance =
        callSite === 'method' || isDefaultPublic;
    const canAccessTier =
        callSite === 'method' || callSite === 'derived';
    const canAccessPublic = true;

    const accessChecks = [
        {
            member: 'balance',
            specifier: balanceSpecifier,
            value: `$${balance.toFixed(2)}`,
            allowed: canAccessBalance,
            reason: canAccessBalance
                ? isDefaultPublic && callSite !== 'method'
                    ? 'Allowed: struct members default to public'
                    : 'Allowed: inside same class scope'
                : 'Compile Error: double BankAccount::balance is private',
            onMutate: () => {
                if (!canAccessBalance) {
                    appendTrace(`COMPILER ERROR in ${callSite}: 'double BankAccount::balance' is private within this context.`);
                    return;
                }
                setBalance((b) => b + 100);
                appendTrace(`${callSite}: acc.balance += 100 -> $${(balance + 100).toFixed(2)} (Allowed).`);
            },
            actionLabel: 'Direct +$100',
        },
        {
            member: 'accountTier',
            specifier: 'protected',
            value: `Tier ${accountTier}`,
            allowed: canAccessTier,
            reason: canAccessTier
                ? callSite === 'derived'
                    ? 'Allowed: Derived class inherits protected access'
                    : 'Allowed: inside same class scope'
                : 'Compile Error: int BankAccount::accountTier is protected',
            onMutate: () => {
                if (!canAccessTier) {
                    appendTrace(`COMPILER ERROR in ${callSite}: 'int BankAccount::accountTier' is protected within this context.`);
                    return;
                }
                setAccountTier((t) => (t >= 5 ? 1 : t + 1));
                appendTrace(`${callSite}: accountTier updated to Tier ${accountTier >= 5 ? 1 : accountTier + 1} (Allowed).`);
            },
            actionLabel: 'Bump Tier',
        },
        {
            member: 'deposit(250)',
            specifier: 'public',
            value: 'void()',
            allowed: canAccessPublic,
            reason: 'Allowed everywhere via public interface',
            onMutate: () => {
                setBalance((b) => b + 250);
                appendTrace(`${callSite}: acc.deposit(250) -> public gate validated, balance=$${(balance + 250).toFixed(2)}.`);
            },
            actionLabel: 'Call deposit(250)',
        },
        {
            member: 'getBalance()',
            specifier: 'public',
            value: `$${balance.toFixed(2)}`,
            allowed: canAccessPublic,
            reason: 'Allowed everywhere (read-only getter)',
            onMutate: () => {
                appendTrace(`${callSite}: acc.getBalance() returned $${balance.toFixed(2)} (public const getter).`);
            },
            actionLabel: 'Read Getter',
        },
    ];

    const handleSwitchTab = (tab) => {
        setActiveTab(tab);
        if (tab === 'blueprint') {
            appendTrace('Switched to Tab 1: Class Blueprint (0B) vs. Instantiated Objects.');
        } else {
            appendTrace(`Switched to Tab 2: Access Specifiers (${containerKind} default: ${isDefaultPublic ? 'public' : 'private'}).`);
        }
    };

    return (
        <div className="w-full rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#F8FAFC] dark:bg-[#0B1416] text-slate-900 dark:text-slate-100 overflow-hidden shadow-sm">
            {/* Compact Top Segmented Pill Bar */}
            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22]">
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-mono text-[11px] font-bold tracking-wider px-2 py-1 rounded bg-[#ECFDF5] text-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] border border-[#A7F3D0] dark:border-[#2DD4BF]/30">
                        MODULE 6.1
                    </span>
                    <button
                        type="button"
                        onClick={() => handleSwitchTab('blueprint')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                            activeTab === 'blueprint'
                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] shadow-sm'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0B1416] dark:text-slate-300 dark:hover:bg-[#18282D]'
                        }`}
                    >
                        1. Class Blueprint vs. Objects
                    </button>
                    <button
                        type="button"
                        onClick={() => handleSwitchTab('access')}
                        className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                            activeTab === 'access'
                                ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315] shadow-sm'
                                : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0B1416] dark:text-slate-300 dark:hover:bg-[#18282D]'
                        }`}
                    >
                        2. Access Specifiers (private/public)
                    </button>
                </div>

                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400">
                    {activeTab === 'blueprint'
                        ? `Objects in RAM: ${objects.length} (${objects.length * 8}B)`
                        : `Default Access: ${isDefaultPublic ? 'public (struct)' : 'private (class)'}`}
                </span>
            </div>

            {/* Main 2-Column Interactive Workspace */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-3 p-3">
                {/* Left Column: macOS Reference Code Window */}
                <div className="lg:col-span-5 flex flex-col rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#0F172A] dark:bg-[#091114] text-slate-100 overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-2 bg-[#1E293B] dark:bg-[#111E22] border-b border-slate-700/70 dark:border-[#1E2E33]">
                        <div className="flex items-center gap-2">
                            <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                            <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                            <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                            <span className="ml-1.5 font-mono text-[11px] text-slate-300">
                                &gt;_ classes_specifiers.cpp
                            </span>
                        </div>
                        <div className="flex items-center gap-1.5">
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 dark:bg-[#0B1416] text-teal-300 border border-slate-700">
                                C++17
                            </span>
                            <button
                                type="button"
                                onClick={handleCopy}
                                className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-[11px] font-medium bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 transition-colors"
                            >
                                {copied ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    <pre className="p-3 text-[11.5px] leading-relaxed font-mono overflow-x-auto flex-1 text-slate-200">
                        <code>{currentCode}</code>
                    </pre>

                    <div className="flex items-center justify-between px-3 py-2 bg-[#1E293B]/80 dark:bg-[#111E22] border-t border-slate-700/70 dark:border-[#1E2E33] text-[11px] font-mono text-slate-300">
                        <span>Class Blueprint: 0 Bytes</span>
                        <span className="text-teal-300">
                            Default Access: {activeTab === 'access' && isDefaultPublic ? 'public' : 'private'}
                        </span>
                    </div>
                </div>

                {/* Right Column: Interactive Playground */}
                <div className="lg:col-span-7 flex flex-col gap-3">
                    {activeTab === 'blueprint' ? (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* Blueprint Header + Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex items-center gap-2">
                                    <div className="p-1.5 rounded-lg bg-[#ECFDF5] text-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF]">
                                        <Box className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <div className="text-xs font-bold">
                                            Blueprint: <span className="font-mono text-[#047857] dark:text-[#2DD4BF]">class Car</span>
                                        </div>
                                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                                            Compile-time template only — 0 Bytes in RAM until instantiated
                                        </div>
                                    </div>
                                </div>

                                <div className="flex items-center gap-1.5">
                                    <button
                                        type="button"
                                        onClick={handleInstantiateC3}
                                        disabled={objects.some((o) => o.id === 'c3')}
                                        className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-[#134E4A] text-white hover:bg-[#0F3F3C] disabled:opacity-45 disabled:cursor-not-allowed dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4] transition-colors"
                                    >
                                        <Plus className="w-3.5 h-3.5" />
                                        Instantiate Car c3
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleResetBlueprint}
                                        className="inline-flex items-center gap-1 px-2 py-1.5 rounded-lg text-xs font-medium border border-[#E2E8F0] dark:border-[#1E2E33] hover:bg-slate-100 dark:hover:bg-[#18282D] transition-colors"
                                        title="Reset objects"
                                    >
                                        <RotateCcw className="w-3.5 h-3.5" />
                                        Reset
                                    </button>
                                </div>
                            </div>

                            {/* Blueprint Schema Pill */}
                            <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-lg border border-dashed border-[#047857]/40 dark:border-[#2DD4BF]/40 bg-[#ECFDF5]/60 dark:bg-[#0B1416]">
                                <div className="flex items-center gap-2 text-xs font-mono">
                                    <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">class Car</span>
                                    <span className="text-slate-500 dark:text-slate-400">{'{ int speed; int fuel; }'}</span>
                                </div>
                                <span className="font-mono text-[11px] font-semibold px-2 py-0.5 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33] text-slate-700 dark:text-slate-300">
                                    RAM Used: 0 Bytes (Template)
                                </span>
                            </div>

                            {/* Instantiated Objects Grid */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-2.5">
                                {objects.map((obj) => (
                                    <div
                                        key={obj.id}
                                        className="rounded-lg border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#F8FAFC] dark:bg-[#0B1416] p-2.5 flex flex-col gap-2"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="font-mono text-xs font-bold text-[#134E4A] dark:text-[#2DD4BF]">
                                                Car {obj.name}
                                            </span>
                                            <span className="font-mono text-[10px] px-1.5 py-0.5 rounded bg-slate-200/70 dark:bg-[#111E22] text-slate-600 dark:text-slate-300">
                                                {obj.address} · 8B
                                            </span>
                                        </div>

                                        <div className="space-y-1.5 text-xs font-mono">
                                            <div className="flex items-center justify-between px-2 py-1 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                                <span className="text-slate-500 dark:text-slate-400">speed</span>
                                                <span className="font-bold">{obj.speed} km/h</span>
                                            </div>
                                            <div className="flex items-center justify-between px-2 py-1 rounded bg-white dark:bg-[#111E22] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                                <span className="text-slate-500 dark:text-slate-400">fuel</span>
                                                <span
                                                    className={`font-bold ${
                                                        obj.fuel <= 20
                                                            ? 'text-rose-600 dark:text-rose-300'
                                                            : 'text-[#047857] dark:text-[#2DD4BF]'
                                                    }`}
                                                >
                                                    {obj.fuel}%
                                                </span>
                                            </div>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={() => handleAccelerate(obj.id)}
                                            className="mt-0.5 inline-flex items-center justify-center gap-1 w-full px-2.5 py-1.5 rounded-lg text-[11px] font-semibold bg-[#ECFDF5] text-[#047857] hover:bg-[#D1FAE5] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF] dark:hover:bg-[#2DD4BF]/25 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 transition-colors"
                                        >
                                            <Zap className="w-3 h-3" />
                                            {obj.name}.accelerate(+20)
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] p-3 flex flex-col gap-3">
                            {/* Access Gate Controls */}
                            <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-[#E2E8F0] dark:border-[#1E2E33]">
                                <div className="flex flex-wrap items-center gap-1.5">
                                    {CALL_SITES.map((site) => (
                                        <button
                                            key={site.id}
                                            type="button"
                                            onClick={() => {
                                                setCallSite(site.id);
                                                appendTrace(`Access Gate Tester switched caller scope -> ${site.label}.`);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-[11px] font-semibold transition-all ${
                                                callSite === site.id
                                                    ? 'bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]'
                                                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200 dark:bg-[#0B1416] dark:text-slate-300 dark:hover:bg-[#18282D]'
                                            }`}
                                        >
                                            {site.label}
                                        </button>
                                    ))}
                                </div>

                                {/* class vs struct Default Toggle */}
                                <div className="inline-flex items-center rounded-lg p-0.5 bg-slate-100 dark:bg-[#0B1416] border border-[#E2E8F0] dark:border-[#1E2E33]">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setContainerKind('class');
                                            appendTrace('Switched keyword -> class (unlabeled members default to PRIVATE).');
                                        }}
                                        className={`px-2 py-1 rounded-md text-[11px] font-mono font-semibold transition-colors ${
                                            containerKind === 'class'
                                                ? 'bg-rose-600 text-white dark:bg-rose-400/20 dark:text-rose-300'
                                                : 'text-slate-600 dark:text-slate-400'
                                        }`}
                                    >
                                        class (private)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setContainerKind('struct');
                                            appendTrace('Switched keyword -> struct (unlabeled members default to PUBLIC).');
                                        }}
                                        className={`px-2 py-1 rounded-md text-[11px] font-mono font-semibold transition-colors ${
                                            containerKind === 'struct'
                                                ? 'bg-[#047857] text-white dark:bg-[#2DD4BF]/20 dark:text-[#2DD4BF]'
                                                : 'text-slate-600 dark:text-slate-400'
                                        }`}
                                    >
                                        struct (public)
                                    </button>
                                </div>
                            </div>

                            {/* Member Access Gate Cards */}
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                                {accessChecks.map((item) => (
                                    <div
                                        key={item.member}
                                        className={`rounded-lg border p-2.5 flex flex-col justify-between gap-2 transition-colors ${
                                            item.allowed
                                                ? 'border-[#A7F3D0] bg-[#ECFDF5]/40 dark:border-[#2DD4BF]/30 dark:bg-[#0B1416]'
                                                : 'border-rose-200 bg-rose-50/60 dark:border-rose-400/30 dark:bg-rose-400/10'
                                        }`}
                                    >
                                        <div className="flex items-start justify-between gap-2">
                                            <div>
                                                <div className="flex items-center gap-1.5">
                                                    {item.allowed ? (
                                                        <Unlock className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                                                    ) : (
                                                        <Lock className="w-3.5 h-3.5 text-rose-600 dark:text-rose-300" />
                                                    )}
                                                    <span className="font-mono text-xs font-bold">{item.member}</span>
                                                </div>
                                                <span
                                                    className={`inline-block mt-1 font-mono text-[10px] px-1.5 py-0.5 rounded ${
                                                        item.specifier.startsWith('private')
                                                            ? 'bg-rose-100 text-rose-700 dark:bg-rose-400/15 dark:text-rose-300'
                                                            : item.specifier === 'protected'
                                                              ? 'bg-amber-100 text-amber-800 dark:bg-amber-400/15 dark:text-amber-300'
                                                              : 'bg-[#ECFDF5] text-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#2DD4BF]'
                                                    }`}
                                                >
                                                    {item.specifier}
                                                </span>
                                            </div>
                                            <span className="font-mono text-xs font-bold text-slate-700 dark:text-slate-200">
                                                {item.value}
                                            </span>
                                        </div>

                                        <div className="text-[11px] flex items-center gap-1.5">
                                            {item.allowed ? (
                                                <ShieldCheck className="w-3.5 h-3.5 shrink-0 text-[#047857] dark:text-[#2DD4BF]" />
                                            ) : (
                                                <ShieldAlert className="w-3.5 h-3.5 shrink-0 text-rose-600 dark:text-rose-300" />
                                            )}
                                            <span
                                                className={
                                                    item.allowed
                                                        ? 'text-[#047857] dark:text-[#2DD4BF]'
                                                        : 'text-rose-700 dark:text-rose-300 font-medium'
                                                }
                                            >
                                                {item.reason}
                                            </span>
                                        </div>

                                        <button
                                            type="button"
                                            onClick={item.onMutate}
                                            className={`w-full px-2.5 py-1.5 rounded-lg text-[11px] font-semibold transition-colors ${
                                                item.allowed
                                                    ? 'bg-[#134E4A] text-white hover:bg-[#0F3F3C] dark:bg-[#2DD4BF] dark:text-[#091315] dark:hover:bg-[#5EEAD4]'
                                                    : 'bg-rose-100 text-rose-700 hover:bg-rose-200 dark:bg-rose-400/15 dark:text-rose-300 dark:hover:bg-rose-400/25'
                                            }`}
                                        >
                                            {item.allowed ? item.actionLabel : `Test ${item.member} (Blocked)`}
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Compact 3-Column Quick-Reference Table */}
                    <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                        <div className="grid grid-cols-4 text-[11px] font-semibold bg-slate-50 dark:bg-[#0B1416] border-b border-[#E2E8F0] dark:border-[#1E2E33] px-3 py-1.5 text-slate-600 dark:text-slate-300">
                            <span>Specifier</span>
                            <span>Inside Same Class</span>
                            <span>Inside Derived Class</span>
                            <span>Outside (main())</span>
                        </div>
                        <div className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33] text-[11px] font-mono">
                            <div className="grid grid-cols-4 px-3 py-1.5 items-center">
                                <span className="font-bold text-[#047857] dark:text-[#2DD4BF]">public</span>
                                <span className="text-[#047857] dark:text-[#2DD4BF]">Yes</span>
                                <span className="text-[#047857] dark:text-[#2DD4BF]">Yes</span>
                                <span className="text-[#047857] dark:text-[#2DD4BF]">Yes</span>
                            </div>
                            <div className="grid grid-cols-4 px-3 py-1.5 items-center">
                                <span className="font-bold text-amber-700 dark:text-amber-300">protected</span>
                                <span className="text-[#047857] dark:text-[#2DD4BF]">Yes</span>
                                <span className="text-[#047857] dark:text-[#2DD4BF]">Yes</span>
                                <span className="text-rose-600 dark:text-rose-300">No (Error)</span>
                            </div>
                            <div className="grid grid-cols-4 px-3 py-1.5 items-center">
                                <span className="font-bold text-rose-600 dark:text-rose-300">private</span>
                                <span className="text-[#047857] dark:text-[#2DD4BF]">Yes</span>
                                <span className="text-rose-600 dark:text-rose-300">No (Error)</span>
                                <span className="text-rose-600 dark:text-rose-300">No (Error)</span>
                            </div>
                        </div>
                        <div className="px-3 py-1.5 bg-slate-50/70 dark:bg-[#0B1416] border-t border-[#E2E8F0] dark:border-[#1E2E33] text-[11px] text-slate-600 dark:text-slate-400 flex flex-wrap items-center justify-between gap-2">
                            <span>
                                Default visibility: <code className="font-mono font-semibold text-rose-600 dark:text-rose-300">class → private</code> vs{' '}
                                <code className="font-mono font-semibold text-[#047857] dark:text-[#2DD4BF]">struct → public</code>
                            </span>
                            <span className="font-mono text-[10px]">Encapsulation Gate</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom Console Trace Card */}
            <div className="px-3 pb-3">
                <div className="rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33] bg-[#FFFFFF] dark:bg-[#111E22] overflow-hidden">
                    <div className="flex items-center justify-between px-3 py-1.5 border-b border-[#E2E8F0] dark:border-[#1E2E33] bg-slate-50 dark:bg-[#0B1416]">
                        <div className="flex items-center gap-1.5 font-mono text-[11px] font-semibold text-slate-700 dark:text-slate-200">
                            <Terminal className="w-3.5 h-3.5 text-[#047857] dark:text-[#2DD4BF]" />
                            &gt;_ C++ Module 6.1 Object Memory &amp; Access Gate Trace
                        </div>
                        <span className="text-[10px] font-mono text-slate-500 dark:text-slate-400">
                            {traceLogs.length} events
                        </span>
                    </div>
                    <div className="p-2.5 space-y-1 font-mono text-[11px] text-slate-700 dark:text-slate-300 max-h-28 overflow-y-auto">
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

export default CppClassesAccessSpecifiersVisualizer;
