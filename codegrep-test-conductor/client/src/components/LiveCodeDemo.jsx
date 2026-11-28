import React, { useState, useEffect, useRef } from 'react';
import { Play, Copy, Check, Terminal, RotateCcw, Loader2 } from 'lucide-react';
import { PRESET_SNIPPET_OUTPUTS, hashSnippetCode } from '../data/snippetOutputs';

const LANGUAGE_LABELS = {
    python: 'Python 3',
    py: 'Python 3',
    cpp: 'C++17',
    'c++': 'C++17',
    c: 'ANSI C',
    java: 'Java',
    javascript: 'JavaScript',
    js: 'JavaScript',
};

const FILE_EXTENSIONS = {
    python: 'main.py',
    py: 'main.py',
    cpp: 'main.cpp',
    'c++': 'main.cpp',
    c: 'main.c',
    java: 'Main.java',
    javascript: 'index.js',
    js: 'index.js',
};

/**
 * Lightweight light-theme syntax highlighter for Python, C, C++, and Java.
 * Renders clean, readable tokens on a white (#FFFFFF) editor background.
 */
function highlightLineLight(line, lang) {
    const isPy = lang === 'python' || lang === 'py';
    const tokenRegex = isPy
        ? /(#.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(def|class|return|if|elif|else|while|for|in|import|from|as|try|except|finally|raise|yield|with|assert|break|continue|pass|lambda|True|False|None|and|or|not|is|async|await)\b|\b(print|len|range|int|str|float|list|dict|set|tuple|sum|max|min|round|abs|type|id|open|zip|enumerate|input|isinstance|sorted|map|filter)\b|\b(\d+(?:\.\d+)?)\b/g
        : /(\/\/.*$|\/\*[\s\S]*?\*\/|^\s*#\s*(?:include|define|ifdef|ifndef|endif|pragma).*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(int|void|char|float|double|long|short|unsigned|signed|bool|auto|const|static|struct|class|public|private|protected|virtual|override|template|typename|namespace|using|return|if|else|switch|case|default|for|while|do|break|continue|new|delete|nullptr|true|false|sizeof|typedef|enum|throw|try|catch|final|extends|implements|import)\b|\b(printf|scanf|malloc|calloc|realloc|free|cout|cin|endl|vector|string|map|set|queue|stack|sort|std|System|out|println)\b|\b(\d+(?:\.\d+)?)\b/g;

    const parts = [];
    let lastIdx = 0;
    let match;
    let key = 0;

    while ((match = tokenRegex.exec(line)) !== null) {
        if (match.index > lastIdx) {
            parts.push(<span key={key++}>{line.slice(lastIdx, match.index)}</span>);
        }
        const [full, comment, str, kw, builtin, num] = match;
        if (comment) {
            parts.push(<span key={key++} className="text-[#94A3B8] italic">{full}</span>);
        } else if (str) {
            parts.push(<span key={key++} className="text-[#059669]">{full}</span>);
        } else if (kw) {
            parts.push(<span key={key++} className="text-[#195EC8] font-semibold">{full}</span>);
        } else if (builtin) {
            parts.push(<span key={key++} className="text-[#7C3AED] font-medium">{full}</span>);
        } else if (num) {
            parts.push(<span key={key++} className="text-[#D97706]">{full}</span>);
        } else {
            parts.push(<span key={key++}>{full}</span>);
        }
        lastIdx = tokenRegex.lastIndex;
    }

    if (lastIdx < line.length) {
        parts.push(<span key={key++}>{line.slice(lastIdx)}</span>);
    }

    return parts.length > 0 ? parts : ' ';
}

/**
 * Fallback output generator if a snippet is not in PRESET_SNIPPET_OUTPUTS
 * (e.g., database/plotting snippets or custom inline examples).
 */
function resolvePresetOutput(snippet) {
    if (snippet?.output) return String(snippet.output).trimEnd();
    if (snippet?.expectedOutput) return String(snippet.expectedOutput).trimEnd();

    const code = String(snippet?.code || '');
    const hash = hashSnippetCode(code);
    if (Object.prototype.hasOwnProperty.call(PRESET_SNIPPET_OUTPUTS, hash)) {
        return PRESET_SNIPPET_OUTPUTS[hash];
    }

    // Fallback: extract static print/cout/printf literals so output is always meaningful
    const lines = [];
    const pyPrints = code.matchAll(/print\s*\(\s*["']([^"']+)["']\s*\)/g);
    for (const m of pyPrints) lines.push(m[1]);

    if (lines.length === 0) {
        const cPrints = code.matchAll(/(?:printf|System\.out\.println)\s*\(\s*"([^"\\]+)(?:\\n)?"/g);
        for (const m of cPrints) lines.push(m[1]);
    }

    if (lines.length === 0) {
        const cppCouts = code.matchAll(/cout\s*<<\s*"([^"]+)"/g);
        for (const m of cppCouts) lines.push(m[1]);
    }

    if (lines.length > 0) return lines.join('\n');
    return 'Program executed successfully (exit code 0).';
}

const LiveCodeDemo = ({ snippet }) => {
    const [hasRun, setHasRun] = useState(false);
    const [isRunning, setIsRunning] = useState(false);
    const [output, setOutput] = useState('');
    const [execTime, setExecTime] = useState('0.02s');
    const [copied, setCopied] = useState(false);
    const timerRef = useRef(null);

    const codeText = String(snippet?.code || '').replace(/\r\n/g, '\n').trimEnd();
    const lang = String(snippet?.language || 'python').toLowerCase();
    const langLabel = LANGUAGE_LABELS[lang] || lang.toUpperCase();
    const fileName = FILE_EXTENSIONS[lang] || 'main.txt';
    const codeLines = codeText.split('\n');

    // Reset output when switching lessons/snippets
    useEffect(() => {
        setHasRun(false);
        setIsRunning(false);
        setOutput('');
        return () => {
            if (timerRef.current) clearTimeout(timerRef.current);
        };
    }, [codeText]);

    const handleRun = () => {
        if (isRunning) return;
        if (timerRef.current) clearTimeout(timerRef.current);

        setIsRunning(true);
        const simulatedMs = 320 + (codeLines.length % 5) * 35;
        const displaySec = (0.01 + (codeLines.length % 4) * 0.01).toFixed(2) + 's';

        timerRef.current = setTimeout(() => {
            const preset = resolvePresetOutput(snippet);
            setOutput(preset);
            setExecTime(displaySec);
            setIsRunning(false);
            setHasRun(true);
        }, simulatedMs);
    };

    const handleClear = () => {
        if (timerRef.current) clearTimeout(timerRef.current);
        setIsRunning(false);
        setHasRun(false);
        setOutput('');
    };

    const handleCopy = async () => {
        try {
            await navigator.clipboard.writeText(codeText);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
        } catch (_) {
            // Ignore clipboard errors in restricted contexts
        }
    };

    return (
        <div className="rounded-[12px] overflow-hidden border border-[#E5E7EB] bg-white shadow-[0_2px_8px_rgba(39,48,68,0.04)]">
            {/* Top Toolbar */}
            <div className="px-4 py-2.5 bg-[#F5F7FA] border-b border-[#E5E7EB] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                    <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-rose-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
                        <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80" />
                    </div>
                    <span className="font-heading text-xs font-bold text-[#273044] truncate">
                        {snippet?.title || 'Example'}
                    </span>
                    <span className="text-[10px] font-mono text-[#64748B] hidden md:inline">
                        {fileName}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-[#195EC8] bg-white border border-[#E5E7EB] px-2 py-0.5 rounded-md shrink-0">
                        {langLabel}
                    </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                    <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] text-[11px] font-semibold text-[#4B5563] bg-white hover:bg-[#F8FAFC] hover:text-[#273044] border border-[#E5E7EB] transition-colors cursor-pointer"
                        title="Copy code"
                    >
                        {copied ? (
                            <>
                                <Check className="w-3.5 h-3.5 text-[#059669]" />
                                <span className="text-[#059669]">Copied</span>
                            </>
                        ) : (
                            <>
                                <Copy className="w-3.5 h-3.5" />
                                <span>Copy</span>
                            </>
                        )}
                    </button>

                    <button
                        type="button"
                        onClick={handleRun}
                        disabled={isRunning}
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[8px] text-xs font-semibold text-white bg-[#195EC8] hover:bg-[#144EA6] disabled:opacity-75 transition-all shadow-xs cursor-pointer"
                    >
                        {isRunning ? (
                            <>
                                <Loader2 className="w-3.5 h-3.5 animate-spin" />
                                <span>Running...</span>
                            </>
                        ) : (
                            <>
                                <Play className="w-3.5 h-3.5 fill-current" />
                                <span>Run Code</span>
                            </>
                        )}
                    </button>
                </div>
            </div>

            {/* Side-by-Side Split: White Code Editor (Left) + Output Panel (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left: White Code Editor */}
                <div className="lg:col-span-7 bg-white border-b lg:border-b-0 lg:border-r border-[#E5E7EB] overflow-x-auto">
                    <div className="flex min-w-full py-3.5 font-mono text-[13px] sm:text-[14px] leading-[1.65]">
                        {/* Line Numbers Gutter */}
                        <div
                            aria-hidden="true"
                            className="select-none text-right pr-3.5 pl-4 text-[#94A3B8] border-r border-[#F1F5F9] shrink-0"
                        >
                            {codeLines.map((_, i) => (
                                <div key={i}>{i + 1}</div>
                            ))}
                        </div>

                        {/* Highlighted White Editor Code */}
                        <pre className="pl-4 pr-5 m-0 text-[#1E293B] bg-white flex-1">
                            <code>
                                {codeLines.map((line, i) => (
                                    <div key={i} className="whitespace-pre">
                                        {highlightLineLight(line, lang)}
                                    </div>
                                ))}
                            </code>
                        </pre>
                    </div>
                </div>

                {/* Right: Output Console */}
                <div className="lg:col-span-5 bg-[#F8FAFC] flex flex-col min-h-[160px]">
                    <div className="px-4 py-2 border-b border-[#E5E7EB] bg-[#F5F7FA]/80 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#273044]">
                            <Terminal className="w-3.5 h-3.5 text-[#195EC8]" />
                            <span>Output</span>
                        </div>

                        <div className="flex items-center gap-2">
                            {isRunning ? (
                                <span className="text-[10px] font-semibold text-[#195EC8] bg-[#195EC8]/10 px-2 py-0.5 rounded-full">
                                    Executing...
                                </span>
                            ) : hasRun ? (
                                <>
                                    <span className="text-[10px] font-semibold text-[#059669] bg-emerald-50 border border-emerald-200 px-2 py-0.5 rounded-full">
                                        Exit 0 • {execTime}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={handleClear}
                                        className="p-1 rounded text-[#64748B] hover:text-[#273044] hover:bg-white transition-colors cursor-pointer"
                                        title="Clear output"
                                    >
                                        <RotateCcw className="w-3 h-3" />
                                    </button>
                                </>
                            ) : (
                                <span className="text-[10px] font-medium text-[#64748B]">
                                    Ready
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                        {isRunning ? (
                            <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] py-2">
                                <Loader2 className="w-3.5 h-3.5 animate-spin text-[#195EC8]" />
                                <span>Running {fileName}...</span>
                            </div>
                        ) : hasRun ? (
                            <pre className="font-mono text-[13px] leading-[1.6] text-[#0F172A] whitespace-pre-wrap break-words m-0">
                                {output || '(No output)'}
                            </pre>
                        ) : (
                            <div className="flex flex-col items-start justify-center flex-1 text-xs text-[#64748B] space-y-2 py-2">
                                <p className="font-medium text-[#4B5563]">
                                    Click <strong className="text-[#195EC8]">Run Code</strong> to see the program output here.
                                </p>
                                <span className="font-mono text-[11px] text-[#94A3B8]">
                                    $ {lang === 'python' || lang === 'py' ? `python ${fileName}` : `./${fileName.replace(/\.\w+$/, '')}`}
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default LiveCodeDemo;

