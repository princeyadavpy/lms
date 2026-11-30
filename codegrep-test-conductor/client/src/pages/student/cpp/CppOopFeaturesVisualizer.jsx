import React, { useState } from 'react';
import {
    Copy,
    Check,
    Terminal,
    ShieldCheck,
    ShieldAlert,
    Lock,
    Unlock,
    Eye,
    EyeOff,
    Car,
    GitBranch,
    Circle,
    Square,
    Send,
    Layers,
    Sparkles,
    ArrowDown,
    ArrowRight
} from 'lucide-react';

// ─── Tab 1 Code: Encapsulation (SmartATM) & Abstraction (Car) ─────────────────
const TAB1_CODE_LINES = [
    'class SmartATM {',
    'private:                         // Locked Capsule Vault',
    '    int pin = 1234;',
    '    double cash = 5000;',
    'public:                          // Safe Public Gate',
    '    string withdraw(int enteredPin, double amt) {',
    '        if (enteredPin != pin) return "Wrong PIN!";',
    '        if (amt <= cash) cash -= amt;',
    '        return "Cash Dispensed";',
    '    }',
    '};',
    'class Car {',
    'private: void checkBattery(); void injectFuel();',
    'public:  void start() { checkBattery(); injectFuel(); }',
    '};'
];

// ─── Tab 2 Code: Inheritance, Polymorphism & Message Passing ──────────────────
const TAB2_CODE_LINES = [
    'class Vehicle {                  // Parent Base Class',
    'public: int speed = 60; void horn() { /* Beep! */ }',
    '};',
    'class ElectricCar : public Vehicle { // Inherits speed, horn()',
    'public: int batteryPercent = 82; void charge() {}',
    '};',
    'class Shape { public: virtual void draw() = 0; };',
    'class Circle : public Shape { void draw() override {} };',
    'class Rectangle : public Shape { void draw() override {} };',
    'int main() {',
    '    Shape* s = new Circle();     // Dynamic Binding',
    '    s->draw();                   // Calls Circle::draw()',
    '    dashboard.showAlert("Low Battery!"); // Message Passing',
    '}'
];

// ─── 6 Features of OOP Quick-Reference Table ──────────────────────────────────
const SIX_FEATURES_ROWS = [
    { feature: '1. Encapsulation', syntax: 'private: / public:', desc: 'Bundles data + methods into a class capsule and locks sensitive fields.' },
    { feature: '2. Abstraction', syntax: 'myCar.start();', desc: 'Shows only essential controls while hiding complex internal steps.' },
    { feature: '3. Inheritance', syntax: 'class Child : public Parent', desc: 'Child class reuses Parent attributes and functions without copy-pasting.' },
    { feature: '4. Polymorphism', syntax: 'virtual void draw()', desc: 'One interface name, multiple forms depending on the object.' },
    { feature: '5. Dynamic Binding', syntax: 'Shape* s = new Circle();', desc: 'Links a virtual function call to its exact implementation at runtime.' },
    { feature: '6. Message Passing', syntax: 'obj.method(data)', desc: 'Objects communicate by invoking each other’s public member functions.' }
];

export default function CppOopFeaturesVisualizer() {
    const [activeTab, setActiveTab] = useState(1);

    // ─── Tab 1 State ──────────────────────────────────────────────────────────
    const [atmCash, setAtmCash] = useState(5000);
    const [atmFeedback, setAtmFeedback] = useState({ type: 'info', text: 'Test direct private access vs. public withdraw() gate.' });
    const [tab1Lines, setTab1Lines] = useState([2, 3, 4]);
    const [carStarted, setCarStarted] = useState(false);
    const [xrayHood, setXrayHood] = useState(false);

    // ─── Tab 2 State ──────────────────────────────────────────────────────────
    const [shapeType, setShapeType] = useState('circle'); // 'circle' | 'rectangle'
    const [drawnShape, setDrawnShape] = useState(null);
    const [msgSent, setMsgSent] = useState(false);
    const [tab2Lines, setTab2Lines] = useState([1, 4]);

    // ─── Shared Copy & Log ────────────────────────────────────────────────────
    const [copied, setCopied] = useState(false);
    const [logs, setLogs] = useState([
        'Module 1.5 ready: Explore Encapsulation, Abstraction, Inheritance, Polymorphism & Messaging!'
    ]);

    const pushLog = (msg) => {
        setLogs((prev) => [msg, ...prev].slice(0, 5));
    };

    const displayedLines = activeTab === 1 ? TAB1_CODE_LINES : TAB2_CODE_LINES;
    const highlightLines = activeTab === 1 ? tab1Lines : tab2Lines;

    const handleIllegalCash = () => {
        setAtmFeedback({
            type: 'error',
            text: "Compiler Error: 'double SmartATM::cash' is private within this context!"
        });
        setTab1Lines([2, 4]);
        pushLog("BLOCKED: atm.cash = 999999 -> 'cash' is private!");
    };

    const handleWrongPin = () => {
        setAtmFeedback({
            type: 'warn',
            text: 'Wrong PIN! Access Denied (enteredPin 0000 != 1234).'
        });
        setTab1Lines([6, 7]);
        pushLog('atm.withdraw(0000, 500) -> Wrong PIN! Access Denied.');
    };

    const handleValidWithdraw = () => {
        const next = atmCash >= 500 ? atmCash - 500 : 5000;
        setAtmCash(next);
        setAtmFeedback({
            type: 'success',
            text: atmCash >= 500
                ? `Valid PIN! Withdrew 500 safely. Remaining cash: ${next}.`
                : 'ATM refilled to 5000!'
        });
        setTab1Lines([6, 8, 9]);
        pushLog(`atm.withdraw(1234, 500) -> Cash Dispensed! Balance = ${next}.`);
    };

    const handleStartCar = () => {
        setCarStarted(true);
        setTab1Lines([13, 14]);
        pushLog('myCar.start() -> Abstraction ran 4 hidden steps behind 1 button!');
    };

    const handleDrawShape = () => {
        setDrawnShape(shapeType);
        setTab2Lines([7, shapeType === 'circle' ? 8 : 9, 11, 12]);
        pushLog(`Dynamic Binding: s->draw() resolved to ${shapeType === 'circle' ? 'Circle::draw()' : 'Rectangle::draw()'} at runtime!`);
    };

    const handleSendMessage = () => {
        setMsgSent(true);
        setTab2Lines([13]);
        pushLog('Message Passing: BatterySensor invoked dashboard.showAlert("Low Battery!").');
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
                    MODULE 1.5
                </span>
                <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-full bg-white border border-slate-200/80 shadow-xs dark:bg-[#0D181B] dark:border-[#1E2E33]">
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(1);
                            pushLog('Switched to 1. Encapsulation & Abstraction');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 1
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <ShieldCheck className="w-3.5 h-3.5" />
                        <span>1. Encapsulation &amp; Abstraction</span>
                    </button>
                    <button
                        type="button"
                        onClick={() => {
                            setActiveTab(2);
                            pushLog('Switched to 2. Inheritance, Polymorphism & Messaging');
                        }}
                        className={`inline-flex items-center gap-1.5 text-xs transition-colors rounded-full px-4 py-1.5 ${
                            activeTab === 2
                                ? 'bg-[#134E4A] text-white font-medium dark:bg-[#2DD4BF] dark:text-[#091315] dark:font-semibold'
                                : 'text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white font-medium'
                        }`}
                    >
                        <GitBranch className="w-3.5 h-3.5" />
                        <span>2. Inheritance, Polymorphism &amp; Messaging</span>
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
                                &gt;_ oop_features.cpp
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
                            const isError = activeTab === 1 && atmFeedback.type === 'error' && (lineNum === 2 || lineNum === 4);
                            return (
                                <div
                                    key={lineNum}
                                    className={`flex items-start px-2 py-0.5 rounded transition-colors ${
                                        isError
                                            ? 'bg-rose-500/20 border-l-2 border-rose-400 text-rose-200'
                                            : isActive
                                                ? 'bg-[#2DD4BF]/15 border-l-2 border-[#2DD4BF] text-white'
                                                : 'text-slate-300 border-l-2 border-transparent'
                                    }`}
                                >
                                    <span className="w-6 shrink-0 select-none text-slate-500 text-right mr-3">
                                        {lineNum}
                                    </span>
                                    <span className="whitespace-pre">{line}</span>
                                </div>
                            );
                        })}
                    </div>

                    <div className="px-4 py-2 bg-[#111E22] border-t border-[#1E2E33] flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono">
                        <span className="text-slate-400">
                            Scope: <span className="text-[#2DD4BF] font-semibold">6 Core OOP Features</span>
                        </span>
                        <span className="text-slate-400">
                            Runtime: <span className="text-[#2DD4BF] font-semibold">Dynamic Dispatch</span>
                        </span>
                    </div>
                </div>

                {/* RIGHT COLUMN (7 cols): Interactive Lab */}
                <div className="lg:col-span-7 space-y-4">
                    {activeTab === 1 ? (
                        <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-5">
                            {/* Part A: Encapsulation Capsule */}
                            <div className="space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        Part A · Encapsulation Capsule (<code className="font-mono">class SmartATM</code>)
                                    </span>
                                    <span className="px-2.5 py-0.5 rounded-full font-mono text-xs font-bold bg-[#ECFDF5] text-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4]">
                                        cash = {atmCash}
                                    </span>
                                </div>

                                <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] flex flex-wrap items-center gap-2 text-xs font-mono">
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3] dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30">
                                        <Lock className="w-3 h-3" />
                                        private: pin=1234, cash={atmCash}
                                    </span>
                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4] dark:border-[#2DD4BF]/30">
                                        <Unlock className="w-3 h-3" />
                                        public: withdraw(pin, amt)
                                    </span>
                                </div>

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                                    <button
                                        type="button"
                                        onClick={handleIllegalCash}
                                        className="px-2.5 py-2 rounded-xl text-[11px] font-mono font-semibold bg-[#FFF1F2] text-[#BE123C] border border-[#FECDD3] hover:bg-rose-100 dark:bg-rose-400/15 dark:text-rose-300 dark:border-rose-400/30"
                                    >
                                        atm.cash = 999999;
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleWrongPin}
                                        className="px-2.5 py-2 rounded-xl text-[11px] font-mono font-semibold bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A] hover:bg-amber-100 dark:bg-amber-400/15 dark:text-amber-300 dark:border-amber-400/30"
                                    >
                                        withdraw(0000, 500)
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleValidWithdraw}
                                        className="px-2.5 py-2 rounded-xl text-[11px] font-mono font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        withdraw(1234, 500)
                                    </button>
                                </div>

                                <div
                                    className={`p-2.5 rounded-xl border text-xs flex items-center gap-2 ${
                                        atmFeedback.type === 'error'
                                            ? 'bg-[#FFF1F2] border-[#FECDD3] text-[#BE123C] dark:bg-rose-400/15 dark:border-rose-400/30 dark:text-rose-300 font-mono'
                                            : atmFeedback.type === 'warn'
                                                ? 'bg-[#FEF3C7] border-[#FDE68A] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400/30 dark:text-amber-300'
                                                : atmFeedback.type === 'success'
                                                    ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF]/30 dark:text-[#5EEAD4]'
                                                    : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569] dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-[#94A3B8]'
                                    }`}
                                >
                                    {atmFeedback.type === 'error' ? (
                                        <ShieldAlert className="w-4 h-4 shrink-0" />
                                    ) : (
                                        <ShieldCheck className="w-4 h-4 shrink-0" />
                                    )}
                                    <span>{atmFeedback.text}</span>
                                </div>
                            </div>

                            {/* Part B: Abstraction Dashboard vs Under-the-Hood */}
                            <div className="pt-4 border-t border-[#E2E8F0] dark:border-[#1E2E33] space-y-3">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        Part B · Abstraction (Simple Dashboard vs. Hidden Gears)
                                    </span>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setXrayHood((x) => !x);
                                            pushLog(xrayHood ? 'Hid internal Car steps (Abstraction).' : 'X-Ray ON: Revealed 4 private Car steps!');
                                        }}
                                        className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold border border-[#CBD5E1] dark:border-[#263B42] bg-[#F8FAFC] dark:bg-[#0D181B]"
                                    >
                                        {xrayHood ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                                        {xrayHood ? 'Hide Internals' : 'X-Ray Under the Hood'}
                                    </button>
                                </div>

                                <div className="flex flex-wrap items-center gap-3">
                                    <button
                                        type="button"
                                        onClick={handleStartCar}
                                        className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[#134E4A] hover:bg-[#115E59] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Car className="w-4 h-4" />
                                        Start Car (myCar.start();)
                                    </button>
                                    {carStarted && (
                                        <span className="text-xs font-semibold text-[#047857] dark:text-[#5EEAD4]">
                                            Engine running! You only pressed 1 simple button.
                                        </span>
                                    )}
                                </div>

                                {xrayHood && (
                                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                                        {['1. checkBattery()', '2. injectFuel()', '3. igniteSpark()', '4. spinMotor()'].map((fn) => (
                                            <div
                                                key={fn}
                                                className="p-2 rounded-lg bg-[#FEF3C7] border border-[#FDE68A] text-[#B45309] dark:bg-amber-400/15 dark:border-amber-400/30 dark:text-amber-300 font-mono text-[11px] font-semibold text-center"
                                            >
                                                {fn}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        </div>
                    ) : (
                        <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-5 shadow-sm space-y-4">
                            {/* Part A: Inheritance Family Tree */}
                            <div className="p-3.5 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] space-y-2">
                                <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC] block">
                                    Part A · Inheritance Family Tree
                                </span>
                                <div className="flex flex-col items-center gap-1.5 text-xs font-mono">
                                    <div className="px-3 py-1.5 rounded-lg bg-[#ECFDF5] border border-[#047857] text-[#047857] dark:bg-[#2DD4BF]/15 dark:border-[#2DD4BF] dark:text-[#5EEAD4] font-bold">
                                        Parent: Vehicle (speed, horn())
                                    </div>
                                    <ArrowDown className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                                    <div className="px-3 py-1.5 rounded-lg bg-white dark:bg-[#111E22] border border-[#CBD5E1] dark:border-[#263B42] text-center">
                                        <span className="font-bold">Child: ElectricCar</span>{' '}
                                        <span className="text-[#047857] dark:text-[#5EEAD4]">[inherited speed, horn()]</span> + batteryPercent, charge()
                                    </div>
                                </div>
                            </div>

                            {/* Part B: Polymorphism & Dynamic Binding */}
                            <div className="space-y-2.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        Part B · Polymorphism &amp; Dynamic Binding (<code className="font-mono">Shape* s</code>)
                                    </span>
                                    <div className="flex items-center gap-1.5">
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setShapeType('circle');
                                                setTab2Lines([8, 11]);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                                                shapeType === 'circle'
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            new Circle()
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => {
                                                setShapeType('rectangle');
                                                setTab2Lines([9, 11]);
                                            }}
                                            className={`px-2.5 py-1 rounded-lg text-xs font-semibold border ${
                                                shapeType === 'rectangle'
                                                    ? 'bg-[#134E4A] text-white border-[#134E4A] dark:bg-[#2DD4BF] dark:text-[#091315] dark:border-[#2DD4BF]'
                                                    : 'bg-[#F8FAFC] dark:bg-[#0D181B] border-[#E2E8F0] dark:border-[#1E2E33]'
                                            }`}
                                        >
                                            new Rectangle()
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleDrawShape}
                                            className="px-3 py-1 rounded-lg text-xs font-mono font-bold bg-[#FEF3C7] text-[#B45309] border border-[#FDE68A] dark:bg-amber-400/20 dark:text-amber-300 dark:border-amber-400/30"
                                        >
                                            s-&gt;draw()
                                        </button>
                                    </div>
                                </div>

                                <div className="p-3 rounded-xl bg-[#ECFDF5] dark:bg-[#2DD4BF]/10 border border-[#A7F3D0] dark:border-[#2DD4BF]/30 flex items-center gap-3 text-xs">
                                    {drawnShape === 'circle' ? (
                                        <Circle className="w-7 h-7 text-[#047857] dark:text-[#2DD4BF] shrink-0" />
                                    ) : drawnShape === 'rectangle' ? (
                                        <Square className="w-7 h-7 text-[#047857] dark:text-[#2DD4BF] shrink-0" />
                                    ) : (
                                        <Sparkles className="w-5 h-5 text-[#047857] dark:text-[#2DD4BF] shrink-0" />
                                    )}
                                    <span className="text-[#047857] dark:text-[#5EEAD4] font-medium">
                                        {drawnShape
                                            ? `Runtime dispatched s->draw() to ${drawnShape === 'circle' ? 'Circle::draw()' : 'Rectangle::draw()'}!`
                                            : 'Pick Circle or Rectangle above and click s->draw() to watch Dynamic Binding!'}
                                    </span>
                                </div>
                            </div>

                            {/* Part C: Message Passing Simulator */}
                            <div className="pt-3 border-t border-[#E2E8F0] dark:border-[#1E2E33] space-y-2.5">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <span className="text-xs font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                                        Part C · Message Passing Simulator
                                    </span>
                                    <button
                                        type="button"
                                        onClick={handleSendMessage}
                                        className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg text-xs font-semibold bg-[#134E4A] text-white dark:bg-[#2DD4BF] dark:text-[#091315]"
                                    >
                                        <Send className="w-3 h-3" />
                                        Send Message
                                    </button>
                                </div>
                                <div className="p-3 rounded-xl bg-[#F8FAFC] dark:bg-[#0D181B] border border-[#E2E8F0] dark:border-[#1E2E33] flex flex-wrap items-center justify-center gap-2 text-xs font-mono">
                                    <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#111E22] border border-[#CBD5E1] dark:border-[#263B42] font-bold">
                                        BatterySensor
                                    </span>
                                    <ArrowRight className={`w-4 h-4 ${msgSent ? 'text-[#047857] dark:text-[#2DD4BF]' : 'text-[#94A3B8]'}`} />
                                    <span className="px-2 py-0.5 rounded bg-[#ECFDF5] text-[#047857] dark:bg-[#2DD4BF]/15 dark:text-[#5EEAD4]">
                                        showAlert(&quot;Low Battery!&quot;)
                                    </span>
                                    <ArrowRight className={`w-4 h-4 ${msgSent ? 'text-[#047857] dark:text-[#2DD4BF]' : 'text-[#94A3B8]'}`} />
                                    <span className="px-2.5 py-1 rounded-lg bg-white dark:bg-[#111E22] border border-[#CBD5E1] dark:border-[#263B42] font-bold">
                                        Dashboard {msgSent ? '⚠' : ''}
                                    </span>
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>

            {/* Compact 6 Features of OOP Quick-Reference Table */}
            <div className="bg-white dark:bg-[#111E22] rounded-2xl border border-[#E2E8F0] dark:border-[#1E2E33] p-4 shadow-sm">
                <div className="flex items-center gap-2 mb-2.5">
                    <Layers className="w-4 h-4 text-[#0F766E] dark:text-[#2DD4BF]" />
                    <h3 className="text-sm font-bold text-[#0F172A] dark:text-[#F8FAFC]">
                        6 Features of OOP Quick-Reference
                    </h3>
                </div>
                <div className="overflow-x-auto rounded-xl border border-[#E2E8F0] dark:border-[#1E2E33]">
                    <table className="w-full text-left border-collapse text-xs">
                        <thead>
                            <tr className="bg-[#F8FAFC] dark:bg-[#0D181B] border-b border-[#E2E8F0] dark:border-[#1E2E33] text-[#475569] dark:text-[#94A3B8]">
                                <th className="py-2 px-3 font-semibold">Feature</th>
                                <th className="py-2 px-3 font-semibold">C++ Syntax</th>
                                <th className="py-2 px-3 font-semibold">Plain-English Job</th>
                            </tr>
                        </thead>
                        <tbody className="divide-y divide-[#E2E8F0] dark:divide-[#1E2E33]">
                            {SIX_FEATURES_ROWS.map((row) => (
                                <tr key={row.feature} className="hover:bg-[#F8FAFC] dark:hover:bg-[#0D181B]/60">
                                    <td className="py-2 px-3 font-bold text-[#0F766E] dark:text-[#2DD4BF] whitespace-nowrap">
                                        {row.feature}
                                    </td>
                                    <td className="py-2 px-3 font-mono text-[#0F172A] dark:text-[#F8FAFC] whitespace-nowrap">
                                        {row.syntax}
                                    </td>
                                    <td className="py-2 px-3 text-[#475569] dark:text-[#94A3B8]">{row.desc}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Bottom Console Card: C++ Module 1.5 OOP Features Log */}
            <div className="rounded-2xl border bg-slate-50 border-slate-200 text-slate-700 dark:bg-[#0D181B] dark:border-[#1E2E33] dark:text-slate-300 p-4 font-mono text-xs space-y-1">
                <div className="flex items-center justify-between border-b border-slate-200 dark:border-[#1E2E33] pb-1.5 mb-1.5">
                    <span className="font-bold text-[#0F172A] dark:text-[#2DD4BF]">
                        &gt;_ C++ Module 1.5 OOP Features Log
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
