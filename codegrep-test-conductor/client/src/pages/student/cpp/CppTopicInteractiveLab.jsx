import React, { useState } from 'react';
import {
    Play,
    RotateCcw,
    Plus,
    Trash2,
    CheckCircle2,
    XCircle,
    Shield,
    Lock,
    Unlock,
    Layers,
    Cpu,
    Terminal,
    GitBranch,
    ArrowRight,
    FileText,
    AlertTriangle,
    Sparkles,
    Binary
} from 'lucide-react';

const CPP_KEYWORDS = new Set([
    'alignas', 'alignof', 'and', 'asm', 'auto', 'bool', 'break', 'case', 'catch',
    'char', 'class', 'const', 'constexpr', 'continue', 'default', 'delete', 'do',
    'double', 'else', 'enum', 'explicit', 'export', 'extern', 'false', 'float',
    'for', 'friend', 'goto', 'if', 'inline', 'int', 'long', 'mutable', 'namespace',
    'new', 'noexcept', 'nullptr', 'operator', 'private', 'protected', 'public',
    'register', 'return', 'short', 'signed', 'sizeof', 'static', 'struct', 'switch',
    'template', 'this', 'throw', 'true', 'try', 'typedef', 'typename', 'union',
    'unsigned', 'using', 'virtual', 'void', 'volatile', 'while'
]);

const Badge = ({ children, tone = 'blue' }) => {
    const tones = {
        blue: 'bg-blue-50 text-[#2563EB] border-blue-200',
        emerald: 'bg-emerald-50 text-emerald-700 border-emerald-200',
        amber: 'bg-amber-50 text-amber-700 border-amber-200',
        rose: 'bg-rose-50 text-rose-700 border-rose-200',
        purple: 'bg-purple-50 text-purple-700 border-purple-200'
    };
    return (
        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full border ${tones[tone] || tones.blue}`}>
            {children}
        </span>
    );
};

export default function CppTopicInteractiveLab({ moduleNum, topicId, topicLabel, currentStep, stepIdx = 0, totalSteps = 1 }) {
    // ── Mod 1 State ──
    const [bankBalance, setBankBalance] = useState(1000);
    const [bankAmount, setBankAmount] = useState(250);
    const [bankLog, setBankLog] = useState('Account initialized with $1000');
    const [activePillar, setActivePillar] = useState('encapsulation');
    const [paradigm, setParadigm] = useState('cpp');
    const [anatomyPart, setAnatomyPart] = useState('include');
    const [compileStage, setCompileStage] = useState(0);

    // ── Mod 2 State ──
    const [identInput, setIdentInput] = useState('studentScore_1');
    const [globalCounter, setGlobalCounter] = useState(500);
    const [localCounter, setLocalCounter] = useState(10);
    const [useScopeOp, setUseScopeOp] = useState(true);
    const [constFactor, setConstFactor] = useState(4);
    const [refBaseVal, setRefBaseVal] = useState(42);
    const [selectedType, setSelectedType] = useState('int');
    const [selectedExpr, setSelectedExpr] = useState(0);
    const [varCalls, setVarCalls] = useState([{ call: 1, local: 1, staticVal: 1 }]);

    // ── Mod 3 State ──
    const [accessSpec, setAccessSpec] = useState('private');
    const [callerCtx, setCallerCtx] = useState('main');
    const [defStyle, setDefStyle] = useState('outside');
    const [objArray, setObjArray] = useState([
        { id: 101, name: 'Alice', marks: 92 },
        { id: 102, name: 'Bob', marks: 85 },
        { id: 103, name: 'Cara', marks: 96 }
    ]);
    const [selectedObjIdx, setSelectedObjIdx] = useState(0);
    const [fmtWidth, setFmtWidth] = useState(10);
    const [fmtPrec, setFmtPrec] = useState(2);
    const [fmtFill, setFmtFill] = useState('*');
    const [fmtFixed, setFmtFixed] = useState(true);

    // ── Mod 4 State ──
    const [swapA, setSwapA] = useState(15);
    const [swapB, setSwapB] = useState(99);
    const [swapResult, setSwapResult] = useState('Pick Call-by-Value or Call-by-Reference to test swap()');
    const [overloadArg, setOverloadArg] = useState('int');
    const [staticObjs, setStaticObjs] = useState([1, 2]);
    const [isVirtualOn, setIsVirtualOn] = useState(true);
    const [ptrType, setPtrType] = useState('Derived');

    // ── Mod 5 State ──
    const [ctorStage, setCtorStage] = useState('constructed');
    const [isDeepCopy, setIsDeepCopy] = useState(true);
    const [heapVal1, setHeapVal1] = useState(50);
    const [heapVal2, setHeapVal2] = useState(50);
    const [heapBlocks, setHeapBlocks] = useState([10, 20, 30]);
    const [heapFreed, setHeapFreed] = useState(false);
    const [danglingRead, setDanglingRead] = useState(false);
    const [scopeStack, setScopeStack] = useState(['objA', 'objB', 'objC']);
    const [destroyedLog, setDestroyedLog] = useState([]);

    // ── Mod 6 State ──
    const [c1Real, setC1Real] = useState(3);
    const [c1Imag, setC1Imag] = useState(4);
    const [c2Real, setC2Real] = useState(1);
    const [c2Imag, setC2Imag] = useState(2);
    const [opMode, setOpMode] = useState('plus');
    const [streamName, setStreamName] = useState('Aarav');
    const [streamRoll, setStreamRoll] = useState(24);

    // ── Mod 7 State ──
    const [inhType, setInhType] = useState('multilevel');
    const [inhAccess, setInhAccess] = useState('public');
    const [useVirtualBase, setUseVirtualBase] = useState(true);
    const [ctorOrderStep, setCtorOrderStep] = useState(2);

    // ── Mod 8 State ──
    const [fileMode, setFileMode] = useState('ios::app');
    const [fileBuffer, setFileBuffer] = useState('Hello C++');
    const [writeInput, setWriteInput] = useState(' Streams!');
    const [seekPos, setSeekPos] = useState(3);
    const [selectedRec, setSelectedRec] = useState(1);
    const [records, setRecords] = useState([
        { id: 101, name: 'Alice', gpa: 3.9 },
        { id: 102, name: 'Bob', gpa: 3.5 },
        { id: 103, name: 'Charlie', gpa: 3.8 }
    ]);

    // ── Mod 9 State ──
    const [selectedExc, setSelectedExc] = useState('out_of_range');
    const [throwType, setThrowType] = useState('int');
    const [unwindStage, setUnwindStage] = useState(0);

    // ── Mod 10 (Control Flow, Loops, ++/--, Basics) State ──
    const [ifScore, setIfScore] = useState(84);
    const [loopKind, setLoopKind] = useState('for');
    const [loopSkip3, setLoopSkip3] = useState(true);
    const [incX, setIncX] = useState(5);
    const [incY, setIncY] = useState(5);
    const [incExpr, setIncExpr] = useState('Initial: x = 5');
    const [castTotal, setCastTotal] = useState(17);
    const [castCount, setCastCount] = useState(4);

    const cardHeader = (title, badgeText, tone = 'blue') => {
        const vars = currentStep?.vars ? Object.entries(currentStep.vars) : [];
        return (
            <div className="space-y-2.5 pb-3 border-b border-slate-100">
                <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs font-bold text-[#172554] uppercase tracking-wider flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-[#2563EB]" />
                        {title}
                    </span>
                    <div className="flex items-center gap-1.5">
                        {currentStep && (
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                                Step {stepIdx + 1}/{totalSteps}
                            </span>
                        )}
                        <Badge tone={tone}>{badgeText}</Badge>
                    </div>
                </div>
                {currentStep && (
                    <div className="p-2.5 rounded-xl bg-[#F8FAFC] border border-slate-200/80 space-y-1.5">
                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                            <span className="font-bold text-[#172554]">
                                {currentStep.detail || `Line ${currentStep.lineNum}`}
                            </span>
                            {currentStep.action && (
                                <span className="text-[10px] font-mono font-bold uppercase px-1.5 py-0.5 rounded bg-blue-50 text-[#2563EB] border border-blue-200">
                                    {currentStep.action}
                                </span>
                            )}
                        </div>
                        {currentStep.explanation && (
                            <p className="text-[11px] text-slate-600 leading-relaxed m-0">
                                {currentStep.explanation}
                            </p>
                        )}
                        {vars.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                                {vars.map(([k, v]) => (
                                    <span key={k} className="inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-white border border-slate-200 font-mono text-[11px] text-slate-800">
                                        <span className="text-slate-400">{k}:</span>
                                        <strong className="text-[#2563EB]">{String(v)}</strong>
                                    </span>
                                ))}
                            </div>
                        )}
                    </div>
                )}
            </div>
        );
    };

    // ── MODULE 1: INTRO & OOP ──
    if (moduleNum === 1) {
        if (topicId === 1) {
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Interactive BankAccount Object Simulator', 'Live Encapsulation')}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-3 bg-rose-50/70 border border-rose-200 rounded-xl space-y-1">
                            <span className="text-[10px] font-bold uppercase text-rose-700 flex items-center gap-1"><Lock className="w-3 h-3" /> private: state</span>
                            <div className="font-mono text-xs text-slate-900">owner = "Alex"</div>
                            <div className="font-mono text-sm font-black text-rose-700">balance = ${bankBalance}</div>
                        </div>
                        <div className="p-3 bg-emerald-50/70 border border-emerald-200 rounded-xl space-y-2">
                            <span className="text-[10px] font-bold uppercase text-emerald-700 flex items-center gap-1"><Unlock className="w-3 h-3" /> public: methods</span>
                            <div className="flex items-center gap-1.5">
                                <input
                                    type="number"
                                    value={bankAmount}
                                    onChange={(e) => setBankAmount(Number(e.target.value) || 0)}
                                    className="w-20 px-2 py-1 text-xs font-mono bg-white border border-slate-300 rounded-lg"
                                />
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (bankAmount <= 0) return setBankLog('Guard blocked: amount must be > 0');
                                        setBankBalance(b => b + bankAmount);
                                        setBankLog(`account.deposit(${bankAmount}) -> balance = $${bankBalance + bankAmount}`);
                                    }}
                                    className="px-2.5 py-1 text-xs font-bold bg-[#2563EB] text-white rounded-lg cursor-pointer hover:bg-blue-700"
                                >
                                    deposit()
                                </button>
                                <button
                                    type="button"
                                    onClick={() => {
                                        if (bankAmount <= 0 || bankAmount > bankBalance) return setBankLog('Guard blocked: insufficient funds or invalid amount');
                                        setBankBalance(b => b - bankAmount);
                                        setBankLog(`account.withdraw(${bankAmount}) -> balance = $${bankBalance - bankAmount}`);
                                    }}
                                    className="px-2.5 py-1 text-xs font-bold bg-slate-800 text-white rounded-lg cursor-pointer hover:bg-slate-900"
                                >
                                    withdraw()
                                </button>
                            </div>
                        </div>
                    </div>
                    <div className="p-2.5 bg-slate-900 text-emerald-400 font-mono text-xs rounded-xl">{bankLog}</div>
                </div>
            );
        }

        if (topicId === 2) {
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('OOP Core Architecture Model', '4 Pillars Interactive')}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 bg-slate-100 p-1 rounded-xl">
                        {[
                            { id: 'encapsulation', label: 'Encapsulation' },
                            { id: 'abstraction', label: 'Abstraction' },
                            { id: 'inheritance', label: 'Inheritance' },
                            { id: 'polymorphism', label: 'Polymorphism' }
                        ].map(p => (
                            <button
                                key={p.id}
                                type="button"
                                onClick={() => setActivePillar(p.id)}
                                className={`py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer text-center ${
                                    activePillar === p.id ? 'bg-white text-[#2563EB] shadow-xs' : 'text-slate-600 hover:text-slate-900'
                                }`}
                            >
                                {p.label}
                            </button>
                        ))}
                    </div>
                    <div className="p-3.5 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1.5">
                        {activePillar === 'encapsulation' && <p className="text-slate-700"><strong>Encapsulation:</strong> Bundles <code className="font-mono text-blue-700">private</code> data and <code className="font-mono text-blue-700">public</code> methods inside one class unit.</p>}
                        {activePillar === 'abstraction' && <p className="text-slate-700"><strong>Abstraction:</strong> Exposes essential interface (<code className="font-mono text-blue-700">virtual void accelerate() = 0</code>) while hiding internal complexity.</p>}
                        {activePillar === 'inheritance' && <p className="text-slate-700"><strong>Inheritance:</strong> <code className="font-mono text-blue-700">class SportsCar : public Vehicle</code> reuses base attributes and extends behavior.</p>}
                        {activePillar === 'polymorphism' && <p className="text-slate-700"><strong>Polymorphism:</strong> A <code className="font-mono text-blue-700">Vehicle*</code> pointer dispatches <code className="font-mono text-blue-700">SportsCar::accelerate()</code> dynamically via VTable.</p>}
                    </div>
                </div>
            );
        }

        if (topicId === 3) {
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('C vs C++ Paradigm Comparator', 'Click to Compare')}
                    <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl">
                        <button type="button" onClick={() => setParadigm('c')} className={`py-1.5 rounded-lg text-xs font-bold cursor-pointer ${paradigm === 'c' ? 'bg-white text-[#2563EB] shadow-xs' : 'text-slate-600'}`}>Procedural (C)</button>
                        <button type="button" onClick={() => setParadigm('cpp')} className={`py-1.5 rounded-lg text-xs font-bold cursor-pointer ${paradigm === 'cpp' ? 'bg-white text-[#2563EB] shadow-xs' : 'text-slate-600'}`}>Multi-Paradigm (C++)</button>
                    </div>
                    {paradigm === 'c' ? (
                        <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1 font-mono">
                            <div className="font-bold text-slate-800">struct Data + Separate Global Functions</div>
                            <div className="text-slate-600">• Top-down functional decomposition</div>
                            <div className="text-slate-600">• No access specifiers (public by default)</div>
                            <div className="text-slate-600">• Manual printf / scanf I/O</div>
                        </div>
                    ) : (
                        <div className="p-3 bg-blue-50/70 border border-blue-200 rounded-xl text-xs space-y-1 font-mono">
                            <div className="font-bold text-[#172554]">class Object (Data + Methods) + Templates + STL</div>
                            <div className="text-blue-800">• Encapsulation (private / protected / public)</div>
                            <div className="text-blue-800">• Function &amp; Operator Overloading + Virtual Polymorphism</div>
                            <div className="text-blue-800">• Type-safe std::cout / std::cin streams &amp; RAII</div>
                        </div>
                    )}
                </div>
            );
        }

        if (topicId === 4) {
            const parts = {
                include: { title: '#include <iostream>', desc: 'Preprocessor directive that pastes the iostream header declarations (std::cout, std::cin) before compilation.' },
                namespace: { title: 'using namespace std; / std::', desc: 'Namespaces prevent naming collisions. Qualifying std::cout explicitly is best practice in larger projects.' },
                main: { title: 'int main() { ... }', desc: 'Mandatory entry point invoked by the OS runtime loader. Execution always begins at main().' },
                return0: { title: 'return 0;', desc: 'Signals exit code 0 back to the operating system indicating successful termination without errors.' }
            };
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('C++ Program Anatomy Explorer', 'Click Any Section')}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                        {Object.entries(parts).map(([k, v]) => (
                            <button key={k} type="button" onClick={() => setAnatomyPart(k)} className={`p-2 rounded-xl text-[11px] font-mono font-bold border cursor-pointer transition-all ${anatomyPart === k ? 'bg-blue-50 border-[#2563EB] text-[#2563EB]' : 'bg-slate-50 border-slate-200 text-slate-700'}`}>
                                {v.title.split(' ')[0]}
                            </button>
                        ))}
                    </div>
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs space-y-1">
                        <div className="font-mono font-bold text-[#172554]">{parts[anatomyPart].title}</div>
                        <p className="text-slate-600">{parts[anatomyPart].desc}</p>
                    </div>
                </div>
            );
        }

        // topicId === 5: Compilation & Execution Pipeline
        const stages = [
            { name: '1. Source (.cpp)', artifact: 'main.cpp (Human-readable C++)', detail: 'Contains #include directives, classes, and main().' },
            { name: '2. Preprocessor', artifact: 'main.ii (Expanded Translation Unit)', detail: 'Resolves #include headers and expands #define macros.' },
            { name: '3. Compiler', artifact: 'main.o (Machine Object Code)', detail: 'Checks syntax/types, optimizes AST, emits CPU instructions.' },
            { name: '4. Linker', artifact: 'a.out / main.exe (Executable)', detail: 'Links std::cout from libstdc++ and resolves symbol addresses.' }
        ];
        return (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                {cardHeader('C++ 4-Stage Build Pipeline', 'Interactive Stepper')}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                    {stages.map((st, idx) => (
                        <button key={st.name} type="button" onClick={() => setCompileStage(idx)} className={`p-2 rounded-xl text-[11px] font-bold border cursor-pointer transition-all ${compileStage === idx ? 'bg-[#2563EB] text-white border-[#2563EB]' : idx < compileStage ? 'bg-emerald-50 text-emerald-700 border-emerald-200' : 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                            {st.name}
                        </button>
                    ))}
                </div>
                <div className="p-3 bg-slate-900 text-[#E2E8F0] rounded-xl font-mono text-xs space-y-1">
                    <div className="text-sky-400 font-bold">Output Artifact: {stages[compileStage].artifact}</div>
                    <div className="text-slate-300 font-sans">{stages[compileStage].detail}</div>
                </div>
            </div>
        );
    }

    // ── MODULE 2: TOKENS, TYPES & OPERATORS ──
    if (moduleNum === 2) {
        if (topicId === 1) {
            const trimmed = identInput.trim();
            const isKw = CPP_KEYWORDS.has(trimmed);
            const validRegex = /^[a-zA-Z_][a-zA-Z0-9_]*$/.test(trimmed);
            const isValid = Boolean(trimmed) && !isKw && validRegex;
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Live C++ Identifier & Keyword Validator', 'Type to Test')}
                    <div className="flex items-center gap-2">
                        <input
                            type="text"
                            value={identInput}
                            onChange={(e) => setIdentInput(e.target.value)}
                            placeholder="Enter identifier name..."
                            className="flex-1 px-3 py-2 text-xs font-mono bg-slate-50 border border-slate-300 rounded-xl"
                        />
                        <Badge tone={isValid ? 'emerald' : 'rose'}>{isValid ? 'Valid Identifier' : 'Invalid'}</Badge>
                    </div>
                    <div className="p-2.5 rounded-xl bg-slate-50 border border-slate-200 text-xs text-slate-700">
                        {isKw ? `Rejected: "${trimmed}" is a reserved C++ keyword.` : !trimmed ? 'Enter a name to validate.' : !validRegex ? 'Rejected: Identifiers must start with a letter or underscore (_) and contain only letters, digits, or _.' : `Accepted: "${trimmed}" is a legal user-defined C++ identifier.`}
                    </div>
                </div>
            );
        }

        if (topicId === 2) {
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Scope Resolution (::) Interactive Simulator', 'Shadowing vs Global')}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
                        <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                            <span className="font-bold text-slate-600">Global ::val = {globalCounter}</span>
                            <input type="range" min="100" max="900" step="50" value={globalCounter} onChange={(e) => setGlobalCounter(Number(e.target.value))} className="w-full" />
                        </div>
                        <div className="p-2.5 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                            <span className="font-bold text-slate-600">Local val = {localCounter}</span>
                            <input type="range" min="1" max="99" value={localCounter} onChange={(e) => setLocalCounter(Number(e.target.value))} className="w-full" />
                        </div>
                    </div>
                    <div className="flex items-center justify-between p-3 bg-slate-900 text-white rounded-xl font-mono text-xs">
                        <button type="button" onClick={() => setUseScopeOp(v => !v)} className="px-3 py-1 rounded-lg bg-[#2563EB] font-bold cursor-pointer">
                            Toggle: {useScopeOp ? 'cout << ::val' : 'cout << val'}
                        </button>
                        <span className="text-emerald-400 font-bold">Output: {useScopeOp ? globalCounter : localCounter}</span>
                    </div>
                </div>
            );
        }

        if (topicId === 3) {
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('constexpr (Compile-Time) vs const (Runtime)', 'Interactive Evaluator')}
                    <div className="flex items-center justify-between gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                        <span className="font-mono font-bold">factor = {constFactor}</span>
                        <input type="range" min="1" max="16" value={constFactor} onChange={(e) => setConstFactor(Number(e.target.value))} className="flex-1" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs font-mono">
                        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl">
                            <div className="font-bold text-emerald-800">constexpr int buf = calculate({constFactor});</div>
                            <div className="text-emerald-700 mt-1">Folded at Compile-Time = <strong>{constFactor * 64} bytes</strong></div>
                        </div>
                        <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl">
                            <div className="font-bold text-blue-800">const int runtimeVal = input;</div>
                            <div className="text-blue-700 mt-1">Read-only after runtime initialization</div>
                        </div>
                    </div>
                </div>
            );
        }

        if (topicId === 4) {
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Reference Variable (&) Alias Memory Linker', 'Shared Address 0x7ffe08')}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                        <div className="p-3 bg-blue-50 border border-blue-200 rounded-xl space-y-1.5">
                            <div className="font-mono font-bold text-[#172554]">int x = {refBaseVal};</div>
                            <input type="number" value={refBaseVal} onChange={(e) => setRefBaseVal(Number(e.target.value) || 0)} className="w-full px-2 py-1 bg-white border border-blue-300 rounded font-mono" />
                        </div>
                        <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl space-y-1.5">
                            <div className="font-mono font-bold text-emerald-900">int&amp; ref = x; // {refBaseVal}</div>
                            <button type="button" onClick={() => setRefBaseVal(v => v + 10)} className="w-full py-1 bg-emerald-600 text-white rounded font-bold cursor-pointer">
                                ref += 10 (Mutates x too!)
                            </button>
                        </div>
                    </div>
                </div>
            );
        }

        if (topicId === 5) {
            const types = {
                bool: { bytes: 1, range: 'false (0) or true (1)' },
                char: { bytes: 1, range: '-128 to 127' },
                int: { bytes: 4, range: '-2,147,483,648 to 2,147,483,647' },
                float: { bytes: 4, range: '~7 decimal digits (IEEE-754)' },
                double: { bytes: 8, range: '~15 decimal digits (IEEE-754)' },
                'long long': { bytes: 8, range: '-9.22e18 to +9.22e18' }
            };
            const tInfo = types[selectedType];
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Fundamental Data Types & sizeof() Explorer', 'Click Any Type')}
                    <div className="flex flex-wrap gap-1.5">
                        {Object.keys(types).map(t => (
                            <button key={t} type="button" onClick={() => setSelectedType(t)} className={`px-2.5 py-1 rounded-lg text-xs font-mono font-bold border cursor-pointer ${selectedType === t ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                                {t}
                            </button>
                        ))}
                    </div>
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl space-y-2 text-xs font-mono">
                        <div className="flex justify-between">
                            <span>sizeof({selectedType})</span>
                            <span className="font-bold text-[#2563EB]">{tInfo.bytes} byte(s) ({tInfo.bytes * 8} bits)</span>
                        </div>
                        <div className="flex gap-1">
                            {Array.from({ length: tInfo.bytes }).map((_, i) => (
                                <div key={i} className="flex-1 h-6 bg-[#2563EB] text-white rounded flex items-center justify-center text-[10px] font-bold">B{i}</div>
                            ))}
                        </div>
                        <div className="text-slate-600 font-sans">Range: <strong>{tInfo.range}</strong></div>
                    </div>
                </div>
            );
        }

        if (topicId === 6) {
            const exprs = [
                { expr: '10 + 5 * 2', steps: '1) 5 * 2 = 10 (* higher than +)  →  2) 10 + 10 = 20', res: 20 },
                { expr: '(10 + 5) * 2', steps: '1) (10 + 5) = 15 (parentheses first)  →  2) 15 * 2 = 30', res: 30 },
                { expr: '20 / 3 + 4 % 3', steps: '1) 20 / 3 = 6, 4 % 3 = 1  →  2) 6 + 1 = 7', res: 7 }
            ];
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Operator Precedence Evaluator', 'Select Expression')}
                    <div className="flex flex-wrap gap-1.5">
                        {exprs.map((e, i) => (
                            <button key={i} type="button" onClick={() => setSelectedExpr(i)} className={`px-3 py-1 rounded-lg text-xs font-mono font-bold border cursor-pointer ${selectedExpr === i ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                                {e.expr}
                            </button>
                        ))}
                    </div>
                    <div className="p-3 bg-slate-900 text-[#E2E8F0] rounded-xl font-mono text-xs space-y-1">
                        <div className="text-sky-400">{exprs[selectedExpr].steps}</div>
                        <div className="text-emerald-400 font-bold">Final Value: {exprs[selectedExpr].res}</div>
                    </div>
                </div>
            );
        }

        // topicId === 7: Scope & Lifetime
        return (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                {cardHeader('Local vs static Variable Lifetime Simulator', 'Click Call Function')}
                <div className="flex items-center gap-2">
                    <button
                        type="button"
                        onClick={() => setVarCalls(prev => [...prev, { call: prev.length + 1, local: 1, staticVal: prev[prev.length - 1].staticVal + 1 }])}
                        className="px-3 py-1.5 bg-[#2563EB] text-white rounded-lg text-xs font-bold cursor-pointer"
                    >
                        Call counterFn()
                    </button>
                    <button type="button" onClick={() => setVarCalls([{ call: 1, local: 1, staticVal: 1 }])} className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg text-xs font-bold cursor-pointer">
                        Reset
                    </button>
                </div>
                <div className="space-y-1 max-h-32 overflow-y-auto font-mono text-xs">
                    {varCalls.map(v => (
                        <div key={v.call} className="flex justify-between px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-lg">
                            <span>Call #{v.call}</span>
                            <span className="text-amber-700">int local = {v.local} (resets)</span>
                            <span className="text-emerald-700 font-bold">static int s = {v.staticVal} (persists)</span>
                        </div>
                    ))}
                </div>
            </div>
        );
    }

    // ── MODULE 3: CLASSES & OBJECTS ──
    if (moduleNum === 3) {
        if (topicId === 1) {
            const allowed = accessSpec === 'public' || callerCtx === 'inside' || (accessSpec === 'protected' && callerCtx === 'derived');
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Access Specifier Permission Tester', 'Live Compiler Check')}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                        <div className="space-y-1">
                            <span className="font-bold text-slate-600">Member Specifier:</span>
                            <div className="flex gap-1">
                                {['public', 'protected', 'private'].map(s => (
                                    <button key={s} type="button" onClick={() => setAccessSpec(s)} className={`flex-1 py-1 rounded-lg font-mono font-bold border cursor-pointer ${accessSpec === s ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>{s}</button>
                                ))}
                            </div>
                        </div>
                        <div className="space-y-1">
                            <span className="font-bold text-slate-600">Access From:</span>
                            <div className="flex gap-1">
                                {['inside', 'derived', 'main'].map(c => (
                                    <button key={c} type="button" onClick={() => setCallerCtx(c)} className={`flex-1 py-1 rounded-lg font-mono font-bold border cursor-pointer ${callerCtx === c ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>{c}</button>
                                ))}
                            </div>
                        </div>
                    </div>
                    <div className={`p-3 rounded-xl border text-xs font-mono font-bold flex items-center gap-2 ${allowed ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'}`}>
                        {allowed ? <CheckCircle2 className="w-4 h-4" /> : <XCircle className="w-4 h-4" />}
                        {allowed ? `Compiled OK: ${accessSpec} member is accessible from ${callerCtx} scope.` : `Compiler Error: ${accessSpec} member cannot be accessed from ${callerCtx} scope!`}
                    </div>
                </div>
            );
        }

        if (topicId === 2) {
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Inside Class vs Outside (::) Member Definition', 'Toggle Style')}
                    <div className="grid grid-cols-2 gap-2 bg-slate-100 p-1 rounded-xl text-xs">
                        <button type="button" onClick={() => setDefStyle('inside')} className={`py-1.5 rounded-lg font-bold cursor-pointer ${defStyle === 'inside' ? 'bg-white text-[#2563EB] shadow-xs' : 'text-slate-600'}`}>Inside Class (Inline)</button>
                        <button type="button" onClick={() => setDefStyle('outside')} className={`py-1.5 rounded-lg font-bold cursor-pointer ${defStyle === 'outside' ? 'bg-white text-[#2563EB] shadow-xs' : 'text-slate-600'}`}>Outside Class (::)</button>
                    </div>
                    <pre className="p-3 bg-slate-900 text-[#E2E8F0] rounded-xl font-mono text-xs overflow-x-auto">
{defStyle === 'inside'
    ? `class Box {\npublic:\n    int area() { return w * h; } // Implicitly inline\n};`
    : `class Box {\npublic:\n    int area(); // Declaration in .h\n};\nint Box::area() { return w * h; } // Definition in .cpp`}
                    </pre>
                </div>
            );
        }

        if (topicId === 3) {
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Interactive Array of Objects Inspector', 'Click Element')}
                    <div className="grid grid-cols-3 gap-2">
                        {objArray.map((o, idx) => (
                            <button key={o.id} type="button" onClick={() => setSelectedObjIdx(idx)} className={`p-2.5 rounded-xl border text-left font-mono text-xs cursor-pointer ${selectedObjIdx === idx ? 'bg-blue-50 border-[#2563EB] ring-2 ring-blue-200' : 'bg-slate-50 border-slate-200'}`}>
                                <div className="text-[10px] text-slate-400">arr[{idx}]</div>
                                <div className="font-bold text-slate-900">{o.name}</div>
                                <div className="text-[#2563EB] font-bold">{o.marks} pts</div>
                            </button>
                        ))}
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                        <span className="font-mono text-slate-600">Edit arr[{selectedObjIdx}].marks:</span>
                        <input
                            type="number"
                            value={objArray[selectedObjIdx].marks}
                            onChange={(e) => {
                                const val = Number(e.target.value) || 0;
                                setObjArray(prev => prev.map((item, i) => i === selectedObjIdx ? { ...item, marks: val } : item));
                            }}
                            className="w-20 px-2 py-1 border border-slate-300 rounded font-mono"
                        />
                    </div>
                </div>
            );
        }

        // topicId === 4: Stream Manipulators
        const numFormatted = fmtFixed ? (3.1415926).toFixed(fmtPrec) : String(Number((3.1415926).toPrecision(Math.max(1, fmtPrec))));
        const padded = numFormatted.padStart(fmtWidth, fmtFill || ' ');
        return (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                {cardHeader('Live <iomanip> Stream Formatter Playground', 'Adjust Manipulators')}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-xs">
                    <label className="space-y-1"><span className="font-bold text-slate-600 block">setw({fmtWidth})</span><input type="range" min="4" max="16" value={fmtWidth} onChange={e => setFmtWidth(Number(e.target.value))} className="w-full" /></label>
                    <label className="space-y-1"><span className="font-bold text-slate-600 block">setprecision({fmtPrec})</span><input type="range" min="1" max="6" value={fmtPrec} onChange={e => setFmtPrec(Number(e.target.value))} className="w-full" /></label>
                    <label className="space-y-1"><span className="font-bold text-slate-600 block">setfill</span><input type="text" maxLength={1} value={fmtFill} onChange={e => setFmtFill(e.target.value || ' ')} className="w-full px-2 py-1 border border-slate-300 rounded font-mono text-center" /></label>
                    <button type="button" onClick={() => setFmtFixed(f => !f)} className={`px-2 py-1 rounded-lg font-mono font-bold border cursor-pointer ${fmtFixed ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                        {fmtFixed ? 'fixed: ON' : 'fixed: OFF'}
                    </button>
                </div>
                <div className="p-3 bg-slate-900 text-emerald-400 rounded-xl font-mono text-sm">
                    Output: "{padded}"
                </div>
            </div>
        );
    }

    // ── MODULE 4: FUNCTIONS & POLYMORPHISM ──
    if (moduleNum === 4) {
        if (topicId === 1) {
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Pass-by-Value vs Pass-by-Reference (&) Tester', 'Interactive Swap')}
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
                        <span>a = <strong>{swapA}</strong>, b = <strong>{swapB}</strong></span>
                        <button type="button" onClick={() => setSwapResult(`swapByValue(${swapA}, ${swapB}): swapped local copies only! Caller a=${swapA}, b=${swapB} unchanged.`)} className="px-2.5 py-1 bg-slate-100 border border-slate-300 rounded-lg font-bold cursor-pointer">
                            swapByValue(a, b)
                        </button>
                        <button type="button" onClick={() => { setSwapA(swapB); setSwapB(swapA); setSwapResult(`swapByRef(int& a, int& b): mutated caller memory! Now a=${swapB}, b=${swapA}.`); }} className="px-2.5 py-1 bg-[#2563EB] text-white rounded-lg font-bold cursor-pointer">
                            swapByRef(a, b)
                        </button>
                    </div>
                    <div className="p-2.5 bg-slate-900 text-emerald-400 rounded-xl font-mono text-xs">{swapResult}</div>
                </div>
            );
        }

        if (topicId === 2) {
            const sigs = {
                int: 'void print(int x) -> Matched exact integer overload!',
                double: 'void print(double x) -> Matched floating-point overload!',
                string: 'void print(const string& s) -> Matched string overload!',
                pair: 'void print(int a, int b) -> Matched 2-argument arity overload!'
            };
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Compile-Time Overload Resolution Matcher', 'Pick Arguments')}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5">
                        {[['int', 'print(42)'], ['double', 'print(3.14)'], ['string', 'print("Hi")'], ['pair', 'print(1, 2)']].map(([k, lbl]) => (
                            <button key={k} type="button" onClick={() => setOverloadArg(k)} className={`py-1.5 rounded-lg font-mono text-xs font-bold border cursor-pointer ${overloadArg === k ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>{lbl}</button>
                        ))}
                    </div>
                    <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl font-mono text-xs text-emerald-800 font-bold">{sigs[overloadArg]}</div>
                </div>
            );
        }

        if (topicId === 3) {
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Shared static Class Member Simulator', 'Single Shared Storage')}
                    <div className="flex items-center justify-between gap-2">
                        <div className="text-xs font-mono">Shared <strong className="text-[#2563EB]">Counter::count = {staticObjs.length}</strong></div>
                        <div className="flex gap-1.5">
                            <button type="button" onClick={() => setStaticObjs(p => [...p, p.length + 1])} className="px-2.5 py-1 bg-[#2563EB] text-white rounded-lg text-xs font-bold cursor-pointer">+ New Object</button>
                            <button type="button" onClick={() => setStaticObjs(p => p.slice(0, -1))} disabled={staticObjs.length === 0} className="px-2.5 py-1 bg-rose-50 text-rose-700 border border-rose-200 rounded-lg text-xs font-bold cursor-pointer disabled:opacity-40">- Destroy</button>
                        </div>
                    </div>
                    <div className="flex flex-wrap gap-2">
                        {staticObjs.map((id, i) => (
                            <div key={i} className="px-3 py-1.5 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs">obj{id} (sees count={staticObjs.length})</div>
                        ))}
                    </div>
                </div>
            );
        }

        // topicId === 4: Virtual Functions & VTable
        const called = isVirtualOn && ptrType === 'Derived' ? 'Derived::print() (Dynamic VTable Dispatch)' : 'Base::print() (Static Early Binding)';
        return (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                {cardHeader('Virtual Function & VTable Dispatch Simulator', 'Toggle virtual')}
                <div className="flex flex-wrap items-center gap-2 text-xs">
                    <button type="button" onClick={() => setIsVirtualOn(v => !v)} className={`px-3 py-1.5 rounded-lg font-mono font-bold border cursor-pointer ${isVirtualOn ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-slate-100 text-slate-700 border-slate-300'}`}>
                        virtual: {isVirtualOn ? 'ON' : 'OFF'}
                    </button>
                    <button type="button" onClick={() => setPtrType(p => p === 'Derived' ? 'Base' : 'Derived')} className="px-3 py-1.5 rounded-lg font-mono font-bold bg-slate-900 text-white cursor-pointer">
                        Base* ptr = new {ptrType}()
                    </button>
                </div>
                <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs text-[#172554] font-bold">
                    ptr-&gt;print() executes: <span className="text-[#2563EB]">{called}</span>
                </div>
            </div>
        );
    }

    // ── MODULE 5: CONSTRUCTORS & DYNAMIC MEMORY ──
    if (moduleNum === 5) {
        if (topicId === 1) {
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Constructor Lifecycle Simulator', 'Click Stage')}
                    <div className="grid grid-cols-3 gap-2 text-xs">
                        {[['constructed', '1. Box() Called'], ['active', '2. Object In Use'], ['destroyed', '3. ~Box() Cleanup']].map(([k, lbl]) => (
                            <button key={k} type="button" onClick={() => setCtorStage(k)} className={`p-2 rounded-xl font-bold border cursor-pointer ${ctorStage === k ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>{lbl}</button>
                        ))}
                    </div>
                    <div className="p-2.5 bg-slate-900 text-emerald-400 rounded-xl font-mono text-xs">
                        {ctorStage === 'constructed' && 'Box::Box() automatically initialized width=10, height=20.'}
                        {ctorStage === 'active' && 'Object is live on stack; area() = 200.'}
                        {ctorStage === 'destroyed' && 'Scope exited -> ~Box() automatically released resources.'}
                    </div>
                </div>
            );
        }

        if (topicId === 2) {
            const shown2 = isDeepCopy ? heapVal2 : heapVal1;
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Shallow Copy vs Deep Copy Constructor Lab', 'Mutate & Compare')}
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                        <button type="button" onClick={() => setIsDeepCopy(d => !d)} className={`px-3 py-1.5 rounded-lg font-bold border cursor-pointer ${isDeepCopy ? 'bg-emerald-600 text-white border-emerald-600' : 'bg-rose-600 text-white border-rose-600'}`}>
                            Mode: {isDeepCopy ? 'Deep Copy (Safe)' : 'Shallow Copy (Shared Ptr)'}
                        </button>
                        <button type="button" onClick={() => setHeapVal1(v => v + 10)} className="px-3 py-1.5 rounded-lg font-bold bg-[#2563EB] text-white cursor-pointer">
                            *obj1.ptr += 10
                        </button>
                    </div>
                    <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                        <div className="p-2.5 bg-slate-50 border border-slate-200 rounded-xl">*obj1.ptr = <strong>{heapVal1}</strong> (0xA100)</div>
                        <div className={`p-2.5 border rounded-xl ${isDeepCopy ? 'bg-emerald-50 border-emerald-200' : 'bg-rose-50 border-rose-200'}`}>
                            *obj2.ptr = <strong>{shown2}</strong> ({isDeepCopy ? '0xB200 independent' : '0xA100 shared!'})
                        </div>
                    </div>
                </div>
            );
        }

        if (topicId === 3) {
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Dynamic Heap Allocator (new[] & delete[])', 'Test Memory Safety')}
                    <div className="flex flex-wrap gap-2 text-xs">
                        <button type="button" onClick={() => { setHeapBlocks([10, 20, 30]); setHeapFreed(false); setDanglingRead(false); }} className="px-2.5 py-1.5 bg-[#2563EB] text-white rounded-lg font-bold cursor-pointer">new int[3]</button>
                        <button type="button" onClick={() => { setHeapFreed(true); setDanglingRead(false); }} className="px-2.5 py-1.5 bg-emerald-600 text-white rounded-lg font-bold cursor-pointer">delete[] ptr</button>
                        <button type="button" onClick={() => { if (heapFreed) setDanglingRead(true); }} className="px-2.5 py-1.5 bg-rose-50 text-rose-700 border border-rose-200 rounded-lg font-bold cursor-pointer">Read *ptr after delete</button>
                    </div>
                    <div className="p-2.5 bg-slate-900 rounded-xl font-mono text-xs text-slate-200">
                        {danglingRead ? <span className="text-rose-400 font-bold">Undefined Behavior: Dangling pointer dereference! Always set ptr = nullptr;</span> : heapFreed ? <span className="text-emerald-400">Heap memory cleanly freed (0 bytes leaked).</span> : <span className="text-sky-400">Heap @ 0x5010: [{heapBlocks.join(', ')}] (Allocated)</span>}
                    </div>
                </div>
            );
        }

        // topicId === 4: Destructor LIFO
        return (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                {cardHeader('Destructor (~) LIFO Scope Exit Simulator', 'Pop Stack Objects')}
                <div className="flex flex-wrap gap-2 text-xs">
                    <button
                        type="button"
                        onClick={() => {
                            if (scopeStack.length === 0) return;
                            const last = scopeStack[scopeStack.length - 1];
                            setScopeStack(s => s.slice(0, -1));
                            setDestroyedLog(l => [...l, `~${last}()`]);
                        }}
                        disabled={scopeStack.length === 0}
                        className="px-3 py-1.5 bg-rose-600 text-white rounded-lg font-bold cursor-pointer disabled:opacity-40"
                    >
                        Step Destroy (LIFO)
                    </button>
                    <button type="button" onClick={() => { setScopeStack(['objA', 'objB', 'objC']); setDestroyedLog([]); }} className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg font-bold cursor-pointer">Reset Scope</button>
                </div>
                <div className="text-xs font-mono space-y-1">
                    <div>Active Stack: [{scopeStack.join(', ') || 'empty'}]</div>
                    <div className="text-rose-700 font-bold">Destructors Fired: {destroyedLog.join(' → ') || 'None yet'}</div>
                </div>
            </div>
        );
    }

    // ── MODULE 6: OPERATOR OVERLOADING ──
    if (moduleNum === 6) {
        if (topicId === 1) {
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Interactive Complex Operator (+ / ++) Calculator', 'Edit Operands')}
                    <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                        <div className="p-2 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-1">
                            <span>c1:</span>
                            <input type="number" value={c1Real} onChange={e => setC1Real(Number(e.target.value) || 0)} className="w-12 px-1 py-0.5 bg-white border rounded" />
                            <span>+</span>
                            <input type="number" value={c1Imag} onChange={e => setC1Imag(Number(e.target.value) || 0)} className="w-12 px-1 py-0.5 bg-white border rounded" />
                            <span>i</span>
                        </div>
                        <div className="p-2 bg-slate-50 border border-slate-200 rounded-xl flex items-center gap-1">
                            <span>c2:</span>
                            <input type="number" value={c2Real} onChange={e => setC2Real(Number(e.target.value) || 0)} className="w-12 px-1 py-0.5 bg-white border rounded" />
                            <span>+</span>
                            <input type="number" value={c2Imag} onChange={e => setC2Imag(Number(e.target.value) || 0)} className="w-12 px-1 py-0.5 bg-white border rounded" />
                            <span>i</span>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 text-xs">
                        <button type="button" onClick={() => setOpMode('plus')} className={`px-3 py-1 rounded-lg font-mono font-bold cursor-pointer ${opMode === 'plus' ? 'bg-[#2563EB] text-white' : 'bg-slate-100 text-slate-700'}`}>c1 + c2</button>
                        <button type="button" onClick={() => setOpMode('inc')} className={`px-3 py-1 rounded-lg font-mono font-bold cursor-pointer ${opMode === 'inc' ? 'bg-[#2563EB] text-white' : 'bg-slate-100 text-slate-700'}`}>++c1</button>
                        <span className="font-mono font-bold text-emerald-700 ml-auto">
                            {opMode === 'plus' ? `Result: ${c1Real + c2Real} + ${c1Imag + c2Imag}i` : `Result: ${c1Real + 1} + ${c1Imag + 1}i`}
                        </span>
                    </div>
                </div>
            );
        }
        return (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                {cardHeader('Friend Stream Overloading (cout << obj)', 'Live Streamer')}
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                    <input type="text" value={streamName} onChange={e => setStreamName(e.target.value)} className="px-2.5 py-1 border border-slate-300 rounded-lg" placeholder="Name" />
                    <input type="number" value={streamRoll} onChange={e => setStreamRoll(Number(e.target.value) || 0)} className="w-20 px-2.5 py-1 border border-slate-300 rounded-lg" />
                </div>
                <div className="p-3 bg-slate-900 text-emerald-400 rounded-xl font-mono text-xs">
                    cout &lt;&lt; s1 &rarr; Student[Name: "{streamName}", Roll: {streamRoll}]
                </div>
            </div>
        );
    }

    // ── MODULE 7: INHERITANCE ──
    if (moduleNum === 7) {
        if (topicId === 1) {
            const visMap = {
                public: 'public -> public | protected -> protected',
                protected: 'public -> protected | protected -> protected',
                private: 'public -> private | protected -> private'
            };
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Inheritance Types & Derivation Visibility', 'Interactive Matrix')}
                    <div className="flex flex-wrap gap-1.5 text-xs">
                        {['single', 'multilevel', 'multiple', 'hierarchical'].map(t => (
                            <button key={t} type="button" onClick={() => setInhType(t)} className={`px-2.5 py-1 rounded-lg font-bold capitalize border cursor-pointer ${inhType === t ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>{t}</button>
                        ))}
                        {['public', 'protected', 'private'].map(a => (
                            <button key={a} type="button" onClick={() => setInhAccess(a)} className={`px-2.5 py-1 rounded-lg font-mono font-bold border cursor-pointer ${inhAccess === a ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>:{a}</button>
                        ))}
                    </div>
                    <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl font-mono text-xs text-slate-800">
                        <div>Pattern: <strong>{inhType.toUpperCase()}</strong> | Base members become: <strong className="text-[#2563EB]">{visMap[inhAccess]}</strong></div>
                    </div>
                </div>
            );
        }

        if (topicId === 2) {
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Diamond Problem Virtual Base Toggle', 'Test Ambiguity')}
                    <button type="button" onClick={() => setUseVirtualBase(v => !v)} className={`px-3 py-1.5 rounded-lg text-xs font-mono font-bold cursor-pointer ${useVirtualBase ? 'bg-emerald-600 text-white' : 'bg-rose-600 text-white'}`}>
                        virtual public Base: {useVirtualBase ? 'ENABLED' : 'DISABLED'}
                    </button>
                    <div className={`p-3 rounded-xl border text-xs font-mono font-bold ${useVirtualBase ? 'bg-emerald-50 border-emerald-200 text-emerald-800' : 'bg-rose-50 border-rose-200 text-rose-800'}`}>
                        {useVirtualBase
                            ? 'Copier contains 1 shared PoweredDevice subobject via vbptr. copier.voltage compiles cleanly!'
                            : 'Compiler Error: request for member "voltage" is ambiguous (2 copies via Scanner & Printer)!'}
                    </div>
                </div>
            );
        }

        const orderSteps = ['Base A()', 'Derived B()', 'Derived C()', '~Derived C()', '~Derived B()', '~Base A()'];
        return (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                {cardHeader('Constructor & Destructor Execution Order', 'Step Order')}
                <div className="flex flex-wrap gap-1.5">
                    {orderSteps.map((s, idx) => (
                        <button key={s} type="button" onClick={() => setCtorOrderStep(idx)} className={`px-2.5 py-1 rounded-lg font-mono text-xs font-bold border cursor-pointer ${ctorOrderStep === idx ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>
                            {idx + 1}. {s}
                        </button>
                    ))}
                </div>
            </div>
        );
    }

    // ── MODULE 8: FILE HANDLING ──
    if (moduleNum === 8) {
        if (topicId === 1) {
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Interactive std::fstream Mode Simulator', 'Write with Mode')}
                    <div className="flex flex-wrap gap-1.5 text-xs font-mono">
                        {['ios::out', 'ios::app', 'ios::trunc'].map(m => (
                            <button key={m} type="button" onClick={() => setFileMode(m)} className={`px-2.5 py-1 rounded-lg font-bold border cursor-pointer ${fileMode === m ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>{m}</button>
                        ))}
                    </div>
                    <div className="flex gap-2">
                        <input type="text" value={writeInput} onChange={e => setWriteInput(e.target.value)} className="flex-1 px-2.5 py-1 border border-slate-300 rounded-lg font-mono text-xs" />
                        <button
                            type="button"
                            onClick={() => setFileBuffer(prev => fileMode === 'ios::app' ? prev + writeInput : writeInput)}
                            className="px-3 py-1 bg-slate-900 text-white rounded-lg text-xs font-bold cursor-pointer"
                        >
                            Write to File
                        </button>
                    </div>
                    <div className="p-2.5 bg-slate-900 text-emerald-400 rounded-xl font-mono text-xs">report.txt: "{fileBuffer}"</div>
                </div>
            );
        }

        if (topicId === 2) {
            const chars = 'HIGEN_LABS'.split('');
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Interactive seekg() Byte-Cursor Lab', 'Click Byte Offset')}
                    <div className="flex flex-wrap gap-1 font-mono text-xs">
                        {chars.map((ch, idx) => (
                            <button key={idx} type="button" onClick={() => setSeekPos(idx)} className={`w-8 h-9 rounded-lg border font-bold cursor-pointer ${seekPos === idx ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-slate-50 text-slate-800 border-slate-200'}`}>
                                <div className="text-[9px] opacity-75">{idx}</div>
                                <div>{ch}</div>
                            </button>
                        ))}
                    </div>
                    <div className="text-xs font-mono text-[#172554] font-bold">
                        file.seekg({seekPos}, ios::beg); &rarr; tellg() = {seekPos}, char = '{chars[seekPos]}'
                    </div>
                </div>
            );
        }

        return (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                {cardHeader('Binary Random-Access Record Editor', 'Select Record')}
                <div className="grid grid-cols-3 gap-2 text-xs font-mono">
                    {records.map((r, idx) => (
                        <button key={r.id} type="button" onClick={() => setSelectedRec(idx)} className={`p-2 rounded-xl border text-left cursor-pointer ${selectedRec === idx ? 'bg-blue-50 border-[#2563EB]' : 'bg-slate-50 border-slate-200'}`}>
                            <div className="text-[10px] text-slate-400">Offset {idx * 24}B</div>
                            <div className="font-bold">{r.name}</div>
                            <div className="text-[#2563EB]">GPA: {r.gpa}</div>
                        </button>
                    ))}
                </div>
                <div className="flex items-center gap-2 text-xs font-mono">
                    <span>seekp({selectedRec} * sizeof(Student)) GPA:</span>
                    <input
                        type="number"
                        step="0.1"
                        value={records[selectedRec].gpa}
                        onChange={e => setRecords(prev => prev.map((r, i) => i === selectedRec ? { ...r, gpa: Number(e.target.value) || 0 } : r))}
                        className="w-20 px-2 py-1 border border-slate-300 rounded"
                    />
                </div>
            </div>
        );
    }

    // ── MODULE 10: CONTROL FLOW, LOOPS, ++/-- & BASICS ──
    if (moduleNum === 10) {
        if (topicId === 1) {
            const branch = ifScore >= 90 ? { idx: 0, text: 'Grade: A+' } : ifScore >= 75 ? { idx: 1, text: 'Grade: A' } : ifScore >= 50 ? { idx: 2, text: 'Grade: B' } : { idx: 3, text: 'Grade: Needs Improvement' };
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Interactive if / else if / else Branch Evaluator', 'Drag Score')}
                    <div className="flex items-center gap-3 p-3 bg-slate-50 rounded-xl border border-slate-200 text-xs">
                        <span className="font-mono font-bold text-[#172554]">score = {ifScore}</span>
                        <input type="range" min="0" max="100" value={ifScore} onChange={e => setIfScore(Number(e.target.value))} className="flex-1" />
                    </div>
                    <div className="space-y-1.5 font-mono text-xs">
                        {[
                            'if (score >= 90) -> "Grade: A+"',
                            'else if (score >= 75) -> "Grade: A"',
                            'else if (score >= 50) -> "Grade: B"',
                            'else -> "Grade: Needs Improvement"'
                        ].map((lbl, idx) => (
                            <div key={idx} className={`px-3 py-2 rounded-xl border transition-all ${branch.idx === idx ? 'bg-blue-50 border-[#2563EB] text-[#2563EB] font-bold' : 'bg-slate-50 border-slate-200 text-slate-500'}`}>
                                {lbl} {branch.idx === idx && ' ✓ EXECUTED'}
                            </div>
                        ))}
                    </div>
                </div>
            );
        }

        if (topicId === 2) {
            const iters = [];
            for (let i = 1; i <= 5; i++) {
                if (loopSkip3 && i === 3) {
                    iters.push({ i, skipped: true });
                    continue;
                }
                iters.push({ i, skipped: false });
            }
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Interactive Loop & continue/break Simulator', 'Test Loop')}
                    <div className="flex flex-wrap items-center gap-2 text-xs">
                        {['for', 'while', 'do-while'].map(k => (
                            <button key={k} type="button" onClick={() => setLoopKind(k)} className={`px-2.5 py-1 rounded-lg font-mono font-bold border cursor-pointer ${loopKind === k ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>{k}</button>
                        ))}
                        <button type="button" onClick={() => setLoopSkip3(s => !s)} className={`px-2.5 py-1 rounded-lg font-mono font-bold border cursor-pointer ${loopSkip3 ? 'bg-amber-50 text-amber-800 border-amber-300' : 'bg-slate-50 text-slate-600 border-slate-200'}`}>
                            if (i==3) continue: {loopSkip3 ? 'ON' : 'OFF'}
                        </button>
                    </div>
                    <div className="flex flex-wrap gap-1.5 font-mono text-xs">
                        {iters.map(it => (
                            <div key={it.i} className={`px-3 py-2 rounded-xl border text-center ${it.skipped ? 'bg-amber-50 border-amber-300 text-amber-800 line-through' : 'bg-emerald-50 border-emerald-200 text-emerald-800 font-bold'}`}>
                                i={it.i}
                            </div>
                        ))}
                    </div>
                    <div className="text-[11px] text-slate-600 font-medium">
                        {loopKind === 'do-while' ? 'do-while checks the condition at the bottom, guaranteeing at least 1 execution.' : `${loopKind} checks the condition before every iteration.`}
                    </div>
                </div>
            );
        }

        if (topicId === 3) {
            return (
                <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                    {cardHeader('Pre vs Post Increment / Decrement Tester', 'Click Operation')}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 font-mono text-xs">
                        <button type="button" onClick={() => { const nx = incX + 1; setIncX(nx); setIncY(nx); setIncExpr(`y = ++x -> x becomes ${nx} first, then y = ${nx}`); }} className="py-1.5 rounded-lg bg-[#2563EB] text-white font-bold cursor-pointer">y = ++x</button>
                        <button type="button" onClick={() => { const old = incX; const nx = incX + 1; setIncX(nx); setIncY(old); setIncExpr(`y = x++ -> y gets ${old} first, then x becomes ${nx}`); }} className="py-1.5 rounded-lg bg-slate-900 text-white font-bold cursor-pointer">y = x++</button>
                        <button type="button" onClick={() => { const nx = incX - 1; setIncX(nx); setIncY(nx); setIncExpr(`y = --x -> x becomes ${nx} first, then y = ${nx}`); }} className="py-1.5 rounded-lg bg-purple-600 text-white font-bold cursor-pointer">y = --x</button>
                        <button type="button" onClick={() => { const old = incX; const nx = incX - 1; setIncX(nx); setIncY(old); setIncExpr(`y = x-- -> y gets ${old} first, then x becomes ${nx}`); }} className="py-1.5 rounded-lg bg-slate-700 text-white font-bold cursor-pointer">y = x--</button>
                    </div>
                    <div className="grid grid-cols-2 gap-2 font-mono text-xs">
                        <div className="p-2.5 bg-blue-50 border border-blue-200 rounded-xl">x = <strong>{incX}</strong></div>
                        <div className="p-2.5 bg-emerald-50 border border-emerald-200 rounded-xl">y = <strong>{incY}</strong></div>
                    </div>
                    <div className="p-2.5 bg-slate-900 text-emerald-400 rounded-xl font-mono text-xs">{incExpr}</div>
                </div>
            );
        }

        const safeCount = castCount === 0 ? 1 : castCount;
        const intDiv = Math.trunc(castTotal / safeCount);
        const dblDiv = (castTotal / safeCount).toFixed(2);
        return (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                {cardHeader('Type Casting (static_cast) & Ternary (? :) Lab', 'Edit Values')}
                <div className="grid grid-cols-2 gap-2 text-xs font-mono">
                    <label className="p-2 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                        <span>total:</span>
                        <input type="number" value={castTotal} onChange={e => setCastTotal(Number(e.target.value) || 0)} className="w-16 px-2 py-0.5 bg-white border rounded" />
                    </label>
                    <label className="p-2 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-between">
                        <span>count:</span>
                        <input type="number" min="1" value={castCount} onChange={e => setCastCount(Math.max(1, Number(e.target.value) || 1))} className="w-16 px-2 py-0.5 bg-white border rounded" />
                    </label>
                </div>
                <div className="p-3 bg-slate-900 text-[#E2E8F0] rounded-xl font-mono text-xs space-y-1">
                    <div className="text-amber-300">Integer Division ({castTotal} / {safeCount}) = {intDiv} (truncated!)</div>
                    <div className="text-emerald-400 font-bold">static_cast&lt;double&gt;({castTotal}) / {safeCount} = {dblDiv}</div>
                    <div className="text-sky-400">Ternary: ({dblDiv} &gt;= 4.0) ? "Pass" : "Retry" &rarr; "{Number(dblDiv) >= 4.0 ? 'Pass' : 'Retry'}"</div>
                </div>
            </div>
        );
    }

    // ── MODULE 9: EXCEPTION HANDLING ──
    if (topicId === 1) {
        const excMap = {
            out_of_range: { parent: 'std::logic_error', what: 'vector::_M_range_check: index out of bounds' },
            invalid_argument: { parent: 'std::logic_error', what: 'stoi: no conversion could be performed' },
            overflow_error: { parent: 'std::runtime_error', what: 'Numeric arithmetic overflow detected' },
            bad_alloc: { parent: 'std::exception', what: 'std::bad_alloc: failed to allocate heap block' }
        };
        return (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                {cardHeader('std::exception Hierarchy & what() Tester', 'Click Exception')}
                <div className="flex flex-wrap gap-1.5 text-xs font-mono">
                    {Object.keys(excMap).map(k => (
                        <button key={k} type="button" onClick={() => setSelectedExc(k)} className={`px-2.5 py-1 rounded-lg font-bold border cursor-pointer ${selectedExc === k ? 'bg-[#2563EB] text-white border-[#2563EB]' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>std::{k}</button>
                    ))}
                </div>
                <div className="p-3 bg-slate-900 text-[#E2E8F0] rounded-xl font-mono text-xs space-y-1">
                    <div className="text-sky-400">Inherits from: {excMap[selectedExc].parent}</div>
                    <div className="text-rose-400">e.what() &rarr; "{excMap[selectedExc].what}"</div>
                </div>
            </div>
        );
    }

    if (topicId === 2) {
        return (
            <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
                {cardHeader('Interactive Multi-Catch Type Router', 'Trigger throw')}
                <div className="flex flex-wrap gap-2 text-xs font-mono">
                    {[['int', 'throw 404;'], ['string', 'throw "AuthError";'], ['double', 'throw 3.14;']].map(([k, lbl]) => (
                        <button key={k} type="button" onClick={() => setThrowType(k)} className={`px-3 py-1.5 rounded-lg font-bold border cursor-pointer ${throwType === k ? 'bg-rose-600 text-white border-rose-600' : 'bg-slate-50 text-slate-700 border-slate-200'}`}>{lbl}</button>
                    ))}
                </div>
                <div className="p-3 bg-emerald-50 border border-emerald-200 rounded-xl font-mono text-xs font-bold text-emerald-800">
                    {throwType === 'int' && 'Matched Handler #1: catch (int code) -> Error Code 404'}
                    {throwType === 'string' && 'Matched Handler #2: catch (const char* msg) -> "AuthError"'}
                    {throwType === 'double' && 'Matched Handler #3: catch (...) -> Catch-All Fallback'}
                </div>
            </div>
        );
    }

    // topicId === 3: Stack Unwinding
    const unwindFrames = [
        'Active Stack: main() -> funcA() -> funcB() [RAII Lock]',
        'throw runtime_error! Unwinding funcB() -> ~Lock() called safely',
        'Unwinding funcA() -> ~Buffer() called safely',
        'Caught in main() catch(const exception& e) -> Zero memory leaks!'
    ];
    return (
        <div className="bg-white rounded-2xl border border-slate-200 p-4 shadow-xs space-y-3">
            {cardHeader('Call-Stack Unwinding & RAII Simulator', 'Step Unwind')}
            <div className="flex gap-2 text-xs">
                <button type="button" onClick={() => setUnwindStage(s => (s + 1) % unwindFrames.length)} className="px-3 py-1.5 bg-[#2563EB] text-white rounded-lg font-bold cursor-pointer">
                    Next Unwind Step ({unwindStage + 1}/{unwindFrames.length})
                </button>
                <button type="button" onClick={() => setUnwindStage(0)} className="px-3 py-1.5 bg-slate-100 text-slate-700 rounded-lg font-bold cursor-pointer">Reset</button>
            </div>
            <div className="p-3 bg-slate-900 text-emerald-400 rounded-xl font-mono text-xs">{unwindFrames[unwindStage]}</div>
        </div>
    );
}

