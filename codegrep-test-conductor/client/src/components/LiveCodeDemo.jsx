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
 * Theme-aware syntax highlighter for Python, C, C++, and Java.
 * Uses blue-grey palette tones with accessible contrast in Light and Dark mode.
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
            parts.push(<span key={key++} className="text-[var(--text-muted)] opacity-75 italic">{full}</span>);
        } else if (str) {
            parts.push(<span key={key++} className="text-emerald-700 dark:text-emerald-300">{full}</span>);
        } else if (kw) {
            parts.push(<span key={key++} className="text-[var(--color-primary)] font-semibold">{full}</span>);
        } else if (builtin) {
            parts.push(<span key={key++} className="text-[var(--color-secondary)] dark:text-sky-300 font-medium">{full}</span>);
        } else if (num) {
            parts.push(<span key={key++} className="text-amber-700 dark:text-amber-300">{full}</span>);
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

function resolvePresetOutput(snippet) {
    if (snippet?.output) return String(snippet.output).trimEnd();
    if (snippet?.expectedOutput) return String(snippet.expectedOutput).trimEnd();

    const code = String(snippet?.code || '');
    const hash = hashSnippetCode(code);
    if (Object.prototype.hasOwnProperty.call(PRESET_SNIPPET_OUTPUTS, hash)) {
        return PRESET_SNIPPET_OUTPUTS[hash];
    }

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
        <div className="rounded-2xl overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-elevated)] shadow-[var(--shadow-card)] transition-colors">
            {/* Top Toolbar */}
            <div className="px-4 py-2.5 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5 min-w-0">
                    <div className="hidden sm:flex items-center gap-1.5 shrink-0">
                        <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-secondary)]/45" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-accent)]/70" />
                        <span className="w-2.5 h-2.5 rounded-full bg-[var(--color-primary)]/70" />
                    </div>
                    <span className="text-[13px] sm:text-sm font-bold text-[var(--text-heading)] truncate" style={{ fontFamily: 'var(--font-heading)' }}>
                        {snippet?.title || 'Example'}
                    </span>
                    <span className="text-[10px] font-mono text-[var(--text-muted)] hidden md:inline">
                        {fileName}
                    </span>
                    <span className="text-[10px] uppercase font-bold text-[var(--color-primary)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-2 py-0.5 rounded-md shrink-0">
                        {langLabel}
                    </span>
                </div>

                <div className="flex items-center gap-2 shrink-0">
                    <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-[8px] text-[11px] font-semibold text-[var(--text-secondary)] bg-[var(--bg-elevated)] hover:bg-[var(--color-accent-soft)] hover:text-[var(--text-heading)] border border-[var(--border-subtle)] transition-colors cursor-pointer"
                        title="Copy code"
                    >
                        {copied ? (
                            <>
                                <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                                <span className="text-emerald-600 dark:text-emerald-400">Copied</span>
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
                        className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-[8px] text-xs font-semibold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] disabled:opacity-70 transition-all shadow-xs cursor-pointer"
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

            {/* Side-by-Side Split: Code Editor (Left) + Output Panel (Right) */}
            <div className="grid grid-cols-1 lg:grid-cols-12">
                <div className="lg:col-span-7 bg-[var(--bg-elevated)] border-b lg:border-b-0 lg:border-r border-[var(--border-subtle)] overflow-x-auto">
                    <div className="flex min-w-full py-3.5 font-mono leading-[1.65]" style={{ fontSize: 'var(--course-code-size)' }}>
                        <div
                            aria-hidden="true"
                            className="select-none text-right pr-3.5 pl-4 text-[var(--text-muted)] opacity-60 border-r border-[var(--border-subtle)] shrink-0"
                            style={{ fontSize: 'var(--course-gutter-size)' }}
                        >
                            {codeLines.map((_, i) => (
                                <div key={i}>{i + 1}</div>
                            ))}
                        </div>

                        <pre className="pl-4 pr-5 m-0 text-[var(--text-heading)] flex-1">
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
                <div className="lg:col-span-5 bg-[var(--bg-surface)]/70 flex flex-col min-h-[160px]">
                    <div className="px-4 py-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)]">
                            <Terminal className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                            <span>Output</span>
                        </div>

                        <div className="flex items-center gap-2">
                            {isRunning ? (
                                <span className="text-[10px] font-semibold text-[var(--color-primary)] bg-[var(--color-accent-soft)] px-2 py-0.5 rounded-full">
                                    Executing...
                                </span>
                            ) : hasRun ? (
                                <>
                                    <span className="text-[10px] font-semibold text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-2 py-0.5 rounded-full">
                                        Exit 0 • {execTime}
                                    </span>
                                    <button
                                        type="button"
                                        onClick={handleClear}
                                        className="p-1 rounded text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer"
                                        title="Clear output"
                                    >
                                        <RotateCcw className="w-3 h-3" />
                                    </button>
                                </>
                            ) : (
                                <span className="text-[10px] font-medium text-[var(--text-muted)]">
                                    Ready
                                </span>
                            )}
                        </div>
                    </div>

                    <div className="p-4 flex-1 flex flex-col justify-between">
                        {isRunning ? (
                            <div className="flex items-center gap-2 text-xs font-mono text-[var(--text-muted)] py-2">
                                <Loader2 className="w-3.5 h-3.5 animate-spin text-[var(--color-primary)]" />
                                <span>Running {fileName}...</span>
                            </div>
                        ) : hasRun ? (
                            <pre className="font-mono leading-[1.65] text-[var(--text-heading)] whitespace-pre-wrap break-words m-0" style={{ fontSize: 'var(--course-code-size)' }}>
                                {output || '(No output)'}
                            </pre>
                        ) : (
                            <div className="flex flex-col items-start justify-center flex-1 text-xs text-[var(--text-muted)] space-y-2 py-2">
                                <p className="font-medium text-[var(--text-body)] m-0">
                                    Click <strong className="text-[var(--color-primary)]">Run Code</strong> to see the program output here.
                                </p>
                                <span className="font-mono text-[11px] text-[var(--text-muted)] opacity-80">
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
