import React, {
    useState,
    useEffect,
    useRef,
    useImperativeHandle,
    forwardRef,
    useCallback,
} from 'react';
import { io } from 'socket.io-client';
import {
    Terminal,
    Play,
    Square,
    Trash2,
    CheckCircle2,
    Clock,
    Cpu,
    AlertTriangle,
    Loader2,
    Download,
    ChevronDown,
    ChevronUp,
} from 'lucide-react';
import api from '../api/axios';
import {
    EXEC_STATES,
    executeJudge0,
    evaluateTestCases,
    extractInputPrompts,
    downloadTextFile,
    resolveLanguageId,
} from '../services/judge0Client';

function resolveSocketOrigin() {
    try {
        const base = api.defaults.baseURL || '';
        if (base.startsWith('http')) {
            return new URL(base).origin;
        }
    } catch {
        // fallback to window.location.origin
    }
    return typeof window !== 'undefined' ? window.location.origin : 'http://localhost:5000';
}

function longestCommonPrefixLength(a = '', b = '') {
    const len = Math.min(a.length, b.length);
    let i = 0;
    while (i < len && a.charCodeAt(i) === b.charCodeAt(i)) {
        i++;
    }
    return i;
}

/**
 * Trims post-EOF output from the latest batch chunk if the code is waiting at a known input prompt.
 */
function trimAtFirstInputPrompt(chunk = '', prompts = []) {
    if (!chunk || !Array.isArray(prompts) || prompts.length === 0) return chunk;
    let earliestEnd = -1;
    for (const p of prompts) {
        if (!p) continue;
        const idx = chunk.indexOf(p);
        if (idx !== -1) {
            let endIdx = idx + p.length;
            while (endIdx < chunk.length && chunk[endIdx] === ' ') {
                endIdx++;
            }
            if (earliestEnd === -1 || endIdx < earliestEnd) {
                earliestEnd = endIdx;
            }
        }
    }
    return earliestEnd !== -1 ? chunk.slice(0, earliestEnd) : chunk;
}

/**
 * Reconstructs an exact, synchronized interactive terminal transcript from
 * incremental Judge0 batch runs using Longest Common Prefix (LCP) boundaries.
 */
function buildSynchronizedTranscript(runOutputs = [], inputs = [], finalResult = {}, prompts = [], isBulk = false) {
    if (runOutputs.length === 0) return [];

    const segments = [];
    if (finalResult.compile_output) {
        segments.push({ id: `comp_${Date.now()}`, type: 'compile', text: finalResult.compile_output });
    }

    if (runOutputs.length === 1) {
        const raw = runOutputs[0] || '';
        const text = isBulk ? raw : trimAtFirstInputPrompt(raw, prompts);
        if (text) {
            segments.push({ id: `out_0_${Date.now()}`, type: 'stdout', text });
        }
    } else {
        const cuts = [];
        let prevCut = 0;
        for (let j = 0; j < runOutputs.length - 1; j++) {
            const lcp = longestCommonPrefixLength(runOutputs[j], runOutputs[j + 1]);
            const cut = Math.max(prevCut, lcp);
            cuts.push(cut);
            prevCut = cut;
        }

        // Initial output up to first input
        const firstChunk = runOutputs[0].slice(0, cuts[0]);
        if (firstChunk) {
            segments.push({ id: `out_0_${Date.now()}`, type: 'stdout', text: firstChunk });
        }

        // Interleave each user input + resulting output chunk
        for (let j = 0; j < inputs.length && j < runOutputs.length - 1; j++) {
            segments.push({
                id: `in_${j}_${Date.now()}`,
                type: 'stdin',
                text: `${inputs[j]}\n`,
            });
            const start = cuts[j];
            const isLastChunk = j + 1 >= cuts.length;
            const rawChunk = isLastChunk
                ? runOutputs[j + 1].slice(start)
                : runOutputs[j + 1].slice(start, cuts[j + 1]);
            const chunk = isLastChunk && !isBulk
                ? trimAtFirstInputPrompt(rawChunk, prompts)
                : rawChunk;
            if (chunk) {
                segments.push({
                    id: `out_${j + 1}_${Date.now()}`,
                    type: 'stdout',
                    text: chunk,
                });
            }
        }
    }

    if (finalResult.stderr) {
        segments.push({ id: `err_${Date.now()}`, type: 'stderr', text: finalResult.stderr });
    }

    if (segments.length === 0) {
        segments.push({
            id: `exit_${Date.now()}`,
            type: 'system',
            text: `[Process exited: ${finalResult.status?.description || 'Accepted'}]`,
        });
    }

    return segments;
}

const STATUS_BADGE_MAP = {
    [EXEC_STATES.IDLE]: {
        label: 'Ready',
        dot: 'bg-[#A5A2C3]',
        text: 'text-[#A5A2C3]',
        bg: 'bg-[#2E2B4D]/40 border-[#2E2B4D]',
    },
    [EXEC_STATES.COMPILING]: {
        label: 'Compiling',
        dot: 'bg-[#FBBF24] animate-pulse',
        text: 'text-[#FBBF24]',
        bg: 'bg-[#FBBF24]/15 border-[#FBBF24]/35',
    },
    [EXEC_STATES.RUNNING]: {
        label: 'Running',
        dot: 'bg-[#6FD3F2] animate-pulse',
        text: 'text-[#6FD3F2]',
        bg: 'bg-[#6FD3F2]/15 border-[#6FD3F2]/35',
    },
    [EXEC_STATES.FINISHED]: {
        label: 'Finished',
        dot: 'bg-[#4ADE80]',
        text: 'text-[#4ADE80]',
        bg: 'bg-[#4ADE80]/15 border-[#4ADE80]/35',
    },
    [EXEC_STATES.ERROR]: {
        label: 'Error',
        dot: 'bg-[#F87171]',
        text: 'text-[#F87171]',
        bg: 'bg-[#F87171]/15 border-[#F87171]/35',
    },
    [EXEC_STATES.STOPPED]: {
        label: 'Stopped',
        dot: 'bg-[#FBBF24]',
        text: 'text-[#FBBF24]',
        bg: 'bg-[#FBBF24]/15 border-[#FBBF24]/35',
    },
};

const InteractiveTerminal = forwardRef(
    (
        {
            title = 'Output',
            onStateChange,
            onRunClick,
            onRunTestsClick,
            runTestsLabel = 'Submit / Run Tests',
            showControls = true,
            minHeight = '180px',
            maxHeight = '320px',
            className = '',
        },
        ref
    ) => {
        const [execState, setExecState] = useState(EXEC_STATES.IDLE);
        const [segments, setSegments] = useState([
            {
                id: 'welcome',
                type: 'system',
                text: 'Click "Run Code" to execute. Type directly in the terminal when input is requested.',
            },
        ]);
        const [inputValue, setInputValue] = useState('');
        const [bulkStdin, setBulkStdin] = useState('');
        const [showStdinPanel, setShowStdinPanel] = useState(false);
        const [metrics, setMetrics] = useState(null);

        // Synchronized refs so async callbacks never read stale state
        const runOutputsRef = useRef([]);
        const sessionInputsRef = useRef([]);
        const isBulkRunRef = useRef(false);
        const lastRunConfigRef = useRef(null);
        const abortControllerRef = useRef(null);
        const activeRunIdRef = useRef(null);
        const socketRef = useRef(null);
        const scrollRef = useRef(null);
        const inputRef = useRef(null);

        const updateState = useCallback(
            (next) => {
                setExecState(next);
                onStateChange?.(next);
            },
            [onStateChange]
        );

        const appendSegment = useCallback((type, text) => {
            if (text === undefined || text === null || text === '') return;
            setSegments((prev) => [
                ...prev,
                {
                    id: `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
                    type,
                    text: String(text),
                },
            ]);
        }, []);

        const applyExecutionResult = useCallback((res) => {
            const fullStdout = res.stdout || '';
            const cfg = lastRunConfigRef.current || {};
            const prompts = extractInputPrompts(cfg.source_code || '', cfg.language || 'python');

            if (isBulkRunRef.current) {
                runOutputsRef.current = [fullStdout];
                setSegments(buildSynchronizedTranscript([fullStdout], [], res, prompts, true));
                return;
            }

            const nextOutputs = [...runOutputsRef.current, fullStdout];
            runOutputsRef.current = nextOutputs;
            setSegments(buildSynchronizedTranscript(nextOutputs, sessionInputsRef.current, res, prompts, false));
        }, []);

        // Auto-scroll terminal output
        useEffect(() => {
            if (scrollRef.current) {
                scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
            }
        }, [segments, execState]);

        // Socket.IO connection for real-time status & cancellation
        useEffect(() => {
            const socket = io(resolveSocketOrigin(), {
                transports: ['websocket', 'polling'],
                withCredentials: true,
                autoConnect: true,
            });
            socketRef.current = socket;

            socket.on('terminal:status', ({ runId, state, status, time, memory }) => {
                if (runId !== activeRunIdRef.current) return;
                if (state === 'compiling') updateState(EXEC_STATES.COMPILING);
                else if (state === 'running') updateState(EXEC_STATES.RUNNING);
                else if (state === 'stopped') {
                    appendSegment('warn', '\n[Execution stopped by user]');
                    updateState(EXEC_STATES.STOPPED);
                } else if (state === 'finished') {
                    setMetrics({ status, time, memory });
                    updateState(status?.id >= 6 ? EXEC_STATES.ERROR : EXEC_STATES.FINISHED);
                    setTimeout(() => inputRef.current?.focus(), 30);
                } else if (state === 'error') {
                    updateState(EXEC_STATES.ERROR);
                }
            });

            socket.on('terminal:output', (res) => {
                if (res.runId !== activeRunIdRef.current) return;
                applyExecutionResult(res);
                lastRunConfigRef.current?.onComplete?.(res);
            });

            socket.on('terminal:error', ({ runId, message }) => {
                if (runId !== activeRunIdRef.current) return;
                appendSegment('stderr', `\n${message || 'Execution error'}`);
                updateState(EXEC_STATES.ERROR);
            });

            return () => {
                socket.disconnect();
                socketRef.current = null;
            };
        }, [appendSegment, applyExecutionResult, updateState]);

        const executeWithStdin = useCallback(
            async (config, stdinToUse) => {
                const runId = `run_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`;
                activeRunIdRef.current = runId;
                lastRunConfigRef.current = config;
                setMetrics(null);
                updateState(EXEC_STATES.COMPILING);

                const resolvedId = resolveLanguageId(config.language, config.language_id);

                if (socketRef.current?.connected) {
                    socketRef.current.emit('terminal:run', {
                        runId,
                        source_code: config.source_code,
                        language: config.language,
                        language_id: resolvedId,
                        stdin: stdinToUse,
                    });
                    return;
                }

                const controller = new AbortController();
                abortControllerRef.current = controller;

                try {
                    const timer = setTimeout(() => {
                        if (!controller.signal.aborted) updateState(EXEC_STATES.RUNNING);
                    }, 350);

                    const res = await executeJudge0(
                        {
                            source_code: config.source_code,
                            language: config.language,
                            language_id: resolvedId,
                            stdin: stdinToUse,
                        },
                        { signal: controller.signal }
                    );

                    clearTimeout(timer);
                    if (controller.signal.aborted) return;

                    applyExecutionResult(res);
                    setMetrics({
                        status: res.status,
                        time: res.time,
                        memory: res.memory,
                    });
                    updateState(res.status?.id >= 6 ? EXEC_STATES.ERROR : EXEC_STATES.FINISHED);
                    setTimeout(() => inputRef.current?.focus(), 30);
                    config.onComplete?.(res);
                } catch (err) {
                    if (controller.signal.aborted || err.name === 'CanceledError' || err.code === 'ERR_CANCELED') {
                        appendSegment('warn', '\n[Execution stopped by user]');
                        updateState(EXEC_STATES.STOPPED);
                    } else {
                        appendSegment('stderr', `\n${err.response?.data?.msg || err.message || 'Execution failed'}`);
                        updateState(EXEC_STATES.ERROR);
                    }
                } finally {
                    abortControllerRef.current = null;
                }
            },
            [appendSegment, applyExecutionResult, updateState]
        );

        const clear = useCallback(() => {
            runOutputsRef.current = [];
            sessionInputsRef.current = [];
            isBulkRunRef.current = false;
            setBulkStdin('');
            setInputValue('');
            setMetrics(null);
            setSegments([
                {
                    id: 'cleared',
                    type: 'system',
                    text: 'Terminal cleared. Click "Run Code" to execute.',
                },
            ]);
            updateState(EXEC_STATES.IDLE);
        }, [updateState]);

        const stop = useCallback(() => {
            if (abortControllerRef.current) {
                abortControllerRef.current.abort();
                abortControllerRef.current = null;
            }
            if (socketRef.current?.connected && activeRunIdRef.current) {
                socketRef.current.emit('terminal:stop', { runId: activeRunIdRef.current });
            }
        }, []);

        // Fresh Run Code: resets synchronized transcript and runs with bulkStdin (if any)
        const run = useCallback(
            async (config = {}) => {
                const { source_code = '', stdin } = config;
                if (!source_code.trim()) {
                    setSegments([
                        {
                            id: `empty_${Date.now()}`,
                            type: 'warn',
                            text: 'Editor is empty. Write some code first.',
                        },
                    ]);
                    return;
                }

                runOutputsRef.current = [];
                const initialStdin = typeof stdin === 'string' && stdin.length > 0 ? stdin : bulkStdin;
                isBulkRunRef.current = Boolean(initialStdin);
                sessionInputsRef.current = initialStdin ? initialStdin.split('\n') : [];
                await executeWithStdin(config, initialStdin);
            },
            [bulkStdin, executeWithStdin]
        );

        const runTests = useCallback(
            async (config = {}) => {
                const { source_code = '', language = 'python', language_id, questionId, labId, testCases, onComplete } = config;
                if (!source_code.trim()) {
                    appendSegment('warn', 'Editor is empty. Write some code first.');
                    return null;
                }

                runOutputsRef.current = [];
                sessionInputsRef.current = [];
                isBulkRunRef.current = false;
                setMetrics(null);
                updateState(EXEC_STATES.COMPILING);
                setSegments([
                    {
                        id: `test_start_${Date.now()}`,
                        type: 'system',
                        text: `Running test suite (${language})...\n`,
                    },
                ]);

                const controller = new AbortController();
                abortControllerRef.current = controller;

                try {
                    const timer = setTimeout(() => {
                        if (!controller.signal.aborted) updateState(EXEC_STATES.RUNNING);
                    }, 350);

                    const result = await evaluateTestCases(
                        { source_code, language, language_id, questionId, labId, testCases },
                        { signal: controller.signal }
                    );
                    clearTimeout(timer);

                    if (controller.signal.aborted) return null;

                    const summarySegments = [
                        {
                            id: `summary_${Date.now()}`,
                            type: result.failedCount === 0 ? 'stdout' : 'warn',
                            text: `Test Suite: ${result.passedCount}/${result.totalCases} Passed • Score: ${result.scoreAwarded}/${result.maxScore}\n`,
                        },
                    ];

                    (result.results || []).forEach((tc) => {
                        const tag = tc.isHidden ? ' [Hidden]' : '';
                        const icon = tc.passed ? 'PASS' : 'FAIL';
                        summarySegments.push({
                            id: `tc_${tc.index}_${Date.now()}`,
                            type: tc.passed ? 'stdout' : 'stderr',
                            text: `  Case #${tc.index}${tag}: ${icon} (${tc.status}${tc.time ? `, ${tc.time}s` : ''}${tc.memory ? `, ${tc.memory}KB` : ''})\n`,
                        });
                        if (!tc.passed && tc.compile_output) {
                            summarySegments.push({
                                id: `tc_comp_${tc.index}_${Date.now()}`,
                                type: 'compile',
                                text: `${tc.compile_output}\n`,
                            });
                        } else if (!tc.passed && tc.stderr) {
                            summarySegments.push({
                                id: `tc_err_${tc.index}_${Date.now()}`,
                                type: 'stderr',
                                text: `${tc.stderr}\n`,
                            });
                        }
                    });

                    setSegments(summarySegments);
                    updateState(EXEC_STATES.FINISHED);
                    onComplete?.(result);
                    return result;
                } catch (err) {
                    if (controller.signal.aborted) {
                        appendSegment('warn', '\n[Test run stopped]');
                        updateState(EXEC_STATES.STOPPED);
                    } else {
                        appendSegment('stderr', `\n${err.response?.data?.msg || err.message || 'Test evaluation failed'}`);
                        updateState(EXEC_STATES.ERROR);
                    }
                    return null;
                } finally {
                    abortControllerRef.current = null;
                }
            },
            [appendSegment, updateState]
        );

        useImperativeHandle(
            ref,
            () => ({
                run,
                runTests,
                clear,
                stop,
                appendOutput: (text, type = 'stdout') => appendSegment(type, text),
            }),
            [appendSegment, clear, run, runTests, stop]
        );

        const isBusy =
            execState === EXEC_STATES.COMPILING ||
            execState === EXEC_STATES.RUNNING;

        // Synchronized inline input handler
        const handleInlineInputSubmit = async (e) => {
            e.preventDefault();
            if (isBusy) return;
            const typed = inputValue;
            setInputValue('');
            isBulkRunRef.current = false;

            const nextInputs = [...sessionInputsRef.current, typed];
            sessionInputsRef.current = nextInputs;

            const combinedStdin = nextInputs.join('\n');
            if (lastRunConfigRef.current) {
                await executeWithStdin(lastRunConfigRef.current, combinedStdin);
            } else if (onRunClick) {
                onRunClick(combinedStdin);
            }
        };

        const handleDownloadOutput = () => {
            const outputText = segments.map((s) => s.text).join('');
            const metricsHeader = metrics
                ? `Status: ${metrics.status?.description || 'Unknown'}${metrics.time ? ` | Time: ${metrics.time}s` : ''}${metrics.memory ? ` | Memory: ${metrics.memory} KB` : ''}\n${'─'.repeat(48)}\n`
                : '';
            const safeTitle = String(title || 'terminal')
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '_')
                .replace(/^_|_$/g, '');
            downloadTextFile(`${safeTitle || 'terminal'}_output.txt`, metricsHeader + outputText);
        };

        const badge = STATUS_BADGE_MAP[execState] || STATUS_BADGE_MAP[EXEC_STATES.IDLE];

        return (
            <div
                className={`rounded-2xl overflow-hidden border border-[#2E2B4D] bg-[#0F0E1A]/95 backdrop-blur-xl shadow-xl flex flex-col ${className}`}
                style={{ minHeight }}
            >
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 bg-[#1A1830]/90 border-b border-[#2E2B4D]">
                    <div className="flex items-center gap-2.5 min-w-0">
                        <div className="flex items-center gap-1.5 mr-1">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#F87171]/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#FBBF24]/80" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#4ADE80]/80" />
                        </div>
                        <Terminal className="w-3.5 h-3.5 text-[#9D7BFF] shrink-0" />
                        <span className="text-xs font-bold text-[#EDEBFA] truncate">{title}</span>
                        <span
                            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${badge.bg} ${badge.text}`}
                        >
                            <span className={`w-1.5 h-1.5 rounded-full ${badge.dot}`} />
                            {badge.label}
                        </span>
                    </div>

                    {showControls && (
                        <div className="flex items-center gap-1.5 flex-wrap">
                            <button
                                type="button"
                                onClick={() => setShowStdinPanel((prev) => !prev)}
                                className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold border cursor-pointer transition-colors ${
                                    showStdinPanel || bulkStdin
                                        ? 'bg-[#9D7BFF]/15 text-[#9D7BFF] border-[#9D7BFF]/40'
                                        : 'bg-[#2E2B4D]/50 text-[#A5A2C3] hover:text-[#EDEBFA] border-[#2E2B4D]'
                                }`}
                                title="Optional pre-filled Stdin"
                            >
                                <span>Stdin</span>
                                {showStdinPanel ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />}
                            </button>
                            {onRunClick && (
                                <button
                                    type="button"
                                    onClick={() => onRunClick(bulkStdin)}
                                    disabled={isBusy}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#9D7BFF] hover:bg-[#B49AFF] text-[#0F0E1A] disabled:opacity-50 cursor-pointer border-0 transition-colors"
                                >
                                    {isBusy ? (
                                        <Loader2 className="w-3 h-3 animate-spin" />
                                    ) : (
                                        <Play className="w-3 h-3 fill-current" />
                                    )}
                                    <span>Run Code</span>
                                </button>
                            )}
                            {onRunTestsClick && (
                                <button
                                    type="button"
                                    onClick={onRunTestsClick}
                                    disabled={isBusy}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#4ADE80]/15 hover:bg-[#4ADE80]/25 text-[#4ADE80] border border-[#4ADE80]/35 disabled:opacity-50 cursor-pointer transition-colors"
                                >
                                    <CheckCircle2 className="w-3 h-3" />
                                    <span>{runTestsLabel}</span>
                                </button>
                            )}
                            {isBusy && (
                                <button
                                    type="button"
                                    onClick={stop}
                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[#F87171]/15 hover:bg-[#F87171]/25 text-[#F87171] border border-[#F87171]/35 cursor-pointer transition-colors"
                                >
                                    <Square className="w-3 h-3 fill-current" />
                                    <span>Stop</span>
                                </button>
                            )}
                            <button
                                type="button"
                                onClick={handleDownloadOutput}
                                disabled={segments.length === 0}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-[#2E2B4D]/50 hover:bg-[#2E2B4D] text-[#A5A2C3] hover:text-[#EDEBFA] border border-[#2E2B4D] disabled:opacity-40 cursor-pointer transition-colors"
                                title="Download Output (.txt)"
                            >
                                <Download className="w-3 h-3" />
                                <span>Output</span>
                            </button>
                            <button
                                type="button"
                                onClick={clear}
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg text-[11px] font-semibold bg-[#2E2B4D]/50 hover:bg-[#2E2B4D] text-[#A5A2C3] hover:text-[#EDEBFA] border border-[#2E2B4D] cursor-pointer transition-colors"
                                title="Clear Terminal"
                            >
                                <Trash2 className="w-3 h-3" />
                                <span>Clear</span>
                            </button>
                        </div>
                    )}
                </div>

                {/* Optional Pre-filled Multi-Line Stdin Panel */}
                {showStdinPanel && (
                    <div className="px-4 py-2.5 bg-[#1A1830]/70 border-b border-[#2E2B4D] space-y-1.5">
                        <div className="flex items-center justify-between text-[11px]">
                            <span className="font-semibold text-[#A5A2C3]">
                                Pre-filled Stdin (optional — or type directly in the terminal below)
                            </span>
                            {bulkStdin && (
                                <button
                                    type="button"
                                    onClick={() => setBulkStdin('')}
                                    className="text-[10px] font-semibold text-[#F87171] hover:underline bg-transparent border-0 cursor-pointer"
                                >
                                    Clear Stdin
                                </button>
                            )}
                        </div>
                        <textarea
                            rows={3}
                            value={bulkStdin}
                            onChange={(e) => setBulkStdin(e.target.value)}
                            placeholder="Enter inputs (one per line)..."
                            className="w-full p-2.5 rounded-xl bg-[#0F0E1A] border border-[#2E2B4D] text-xs font-mono text-[#EDEBFA] placeholder:text-[#A5A2C3]/50 focus:outline-none focus:border-[#9D7BFF] resize-y"
                        />
                    </div>
                )}

                {/* Metrics Bar */}
                {metrics && (
                    <div className="flex flex-wrap items-center gap-3 px-4 py-1.5 bg-[#1A1830]/60 border-b border-[#2E2B4D] text-[11px] font-mono">
                        <span
                            className={`font-bold ${
                                metrics.status?.id === 3
                                    ? 'text-[#4ADE80]'
                                    : metrics.status?.id === 5
                                    ? 'text-[#FBBF24]'
                                    : 'text-[#F87171]'
                            }`}
                        >
                            Status: {metrics.status?.description || 'Unknown'}
                        </span>
                        {metrics.time !== null && metrics.time !== undefined && (
                            <span className="inline-flex items-center gap-1 text-[#6FD3F2]">
                                <Clock className="w-3 h-3" />
                                {metrics.time}s
                            </span>
                        )}
                        {metrics.memory !== null && metrics.memory !== undefined && (
                            <span className="inline-flex items-center gap-1 text-[#A5A2C3]">
                                <Cpu className="w-3 h-3" />
                                {metrics.memory} KB
                            </span>
                        )}
                    </div>
                )}

                {/* Inline Terminal Stream + Direct Inline Input */}
                <div
                    ref={scrollRef}
                    onClick={() => inputRef.current?.focus()}
                    className="flex-1 overflow-y-auto p-3.5 font-mono text-xs leading-relaxed cursor-text whitespace-pre-wrap break-words"
                    style={{ maxHeight }}
                >
                    {segments.map((seg) => {
                        let colorClass = 'text-[#EDEBFA]';
                        if (seg.type === 'stdout') colorClass = 'text-[#4ADE80]';
                        else if (seg.type === 'stderr') colorClass = 'text-[#F87171]';
                        else if (seg.type === 'compile') colorClass = 'text-[#FBBF24]';
                        else if (seg.type === 'warn') colorClass = 'text-[#FBBF24]';
                        else if (seg.type === 'stdin') colorClass = 'text-[#6FD3F2] font-bold';
                        else if (seg.type === 'system') colorClass = 'text-[#A5A2C3]';

                        return (
                            <span key={seg.id} className={colorClass}>
                                {seg.type === 'compile' && (
                                    <span className="inline-flex items-center gap-1 font-bold mr-1">
                                        <AlertTriangle className="w-3 h-3 inline" /> [Compiler]{' '}
                                    </span>
                                )}
                                {seg.text}
                            </span>
                        );
                    })}

                    {/* Inline Input Right at the Active Terminal Cursor */}
                    {lastRunConfigRef.current && !isBusy && (
                        <form onSubmit={handleInlineInputSubmit} className="inline-flex items-center min-w-[140px] max-w-full align-baseline">
                            <input
                                ref={inputRef}
                                type="text"
                                value={inputValue}
                                onChange={(e) => setInputValue(e.target.value)}
                                placeholder="type input & press Enter..."
                                aria-label="Terminal input"
                                className="bg-transparent border-0 outline-none font-mono text-xs font-bold text-[#6FD3F2] placeholder:text-[#A5A2C3]/45 min-w-[180px]"
                            />
                        </form>
                    )}

                    {isBusy && (
                        <span className="inline-flex items-center gap-1.5 text-[#9D7BFF] ml-1">
                            <Loader2 className="w-3 h-3 animate-spin" />
                        </span>
                    )}
                </div>
            </div>
        );
    }
);

InteractiveTerminal.displayName = 'InteractiveTerminal';

export default InteractiveTerminal;
