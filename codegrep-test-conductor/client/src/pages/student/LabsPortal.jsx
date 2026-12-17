import React, { useState, useEffect, useRef } from 'react';
import { useParams } from 'react-router-dom';
import api from '../../api/axios';
import CodeEditor from '../../components/CodeEditor';
import InteractiveTerminal from '../../components/InteractiveTerminal';
import { EXEC_STATES, LANGUAGE_OPTIONS, getDefaultFileName, downloadTextFile } from '../../services/judge0Client';
import { Code2, Play, CheckCircle2, XCircle, BarChart3, Terminal, Download } from 'lucide-react';

const LabsPortal = () => {
    const { labId } = useParams();
    const [labs, setLabs] = useState([]);
    const [selectedLab, setSelectedLab] = useState(null);
    const [loading, setLoading] = useState(true);

    const [code, setCode] = useState('');
    const [language, setLanguage] = useState('cpp');
    const [customInput, setCustomInput] = useState('');
    const [execState, setExecState] = useState(EXEC_STATES.IDLE);
    const [submissionResult, setSubmissionResult] = useState(null);
    const [submittingCode, setSubmittingCode] = useState(false);
    const terminalRef = useRef(null);
    const runningCode = execState === EXEC_STATES.LOADING || execState === EXEC_STATES.RUNNING;

    useEffect(() => {
        const fetchLabs = async () => {
            try {
                const res = await api.get('/labs');
                if (res.data.success) {
                    setLabs(res.data.data);
                    if (labId) {
                        const target = res.data.data.find(l => l._id === labId);
                        if (target) loadLabDetails(target);
                    } else if (res.data.data.length > 0) {
                        loadLabDetails(res.data.data[0]);
                    }
                }
            } catch (err) {
                console.error('Failed to load labs:', err);
            } finally {
                setLoading(false);
            }
        };
        fetchLabs();
    }, [labId]);

    const getStarterForLang = (lab, langKey) => {
        if (lab?.starterCode?.[langKey]) return lab.starterCode[langKey];
        const templates = {
            cpp: '#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write your solution here\n    return 0;\n}',
            c: '#include <stdio.h>\n\nint main() {\n    // Write your solution here\n    return 0;\n}',
            python: 'def solve():\n    # Write your solution here\n    pass\n\nsolve()',
            java: 'public class Main {\n    public static void main(String[] args) {\n        // Write your solution here\n    }\n}',
            javascript: 'function solve() {\n    // Write your solution here\n}\n\nsolve();'
        };
        return templates[langKey] || templates.cpp;
    };

    const handleLanguageChange = (nextLang) => {
        setLanguage(nextLang);
        setCode(getStarterForLang(selectedLab, nextLang));
        terminalRef.current?.clear();
        setSubmissionResult(null);
    };

    const loadLabDetails = async (lab) => {
        setSelectedLab(lab);
        setSubmissionResult(null);
        terminalRef.current?.clear();
        const rawLang = (lab.language || 'cpp').toLowerCase().trim();
        const lang = rawLang === 'c++' ? 'cpp' : rawLang;
        setLanguage(lang);
        setCode(getStarterForLang(lab, lang));
    };

    const handleRunCode = async () => {
        if (!selectedLab) return;
        terminalRef.current?.run({
            source_code: code,
            language,
            stdin: customInput,
        });
    };

    const handleSubmitCode = async () => {
        if (!selectedLab) return;
        setSubmittingCode(true);
        setSubmissionResult(null);
        try {
            const res = await submitLabOnJudge0({
                labId: selectedLab._id,
                source_code: code,
                language,
            });
            if (res.success) {
                setSubmissionResult(res.data);
            }
        } catch (err) {
            console.error('Submit error:', err);
        } finally {
            setSubmittingCode(false);
        }
    };

    if (loading) {
        return (
            <div className="flex h-96 items-center justify-center">
                <div className="hl-spinner w-8 h-8" />
            </div>
        );
    }

    return (
        <div className="space-y-4 animate-fadeInUp pb-6">
            {/* Header Banner */}
            <div className="rounded-2xl p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--color-primary)] text-xs font-bold mb-2">
                        <Terminal size={13} />
                        <span>Coding Studio</span>
                    </div>
                    <h1 className="text-2xl font-extrabold tracking-tight text-[var(--text-heading)] flex items-center gap-2 m-0">
                        <span>Practice Labs &amp; Coding Sandbox</span>
                    </h1>
                    <p className="text-xs text-[var(--text-muted)] mt-1 m-0">
                        Multi-language practical programming exercises with automated Judge0 compilation
                    </p>
                </div>
                <span className="px-3.5 py-1.5 rounded-full text-xs font-bold bg-[var(--bg-elevated)] text-[var(--color-primary)] border border-[var(--border-subtle)] w-fit">
                    {labs.length} Labs Available
                </span>
            </div>

            {/* Split layout or Empty State */}
            {labs.length === 0 ? (
                <div className="p-8 text-center rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col items-center justify-center gap-2.5">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--color-primary)] flex items-center justify-center">
                        <Code2 className="w-6 h-6" />
                    </div>
                    <h2 className="text-base font-bold text-[var(--text-heading)] m-0">No Practice Labs Assigned Yet</h2>
                    <p className="text-xs text-[var(--text-muted)] max-w-md m-0">
                        Labs will appear here once your instructor or institution administrator assigns practice exercises to your batch.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                    {/* Left Drawer: Labs Selector */}
                    <div className="lg:col-span-4 space-y-3">
                        <h2 className="text-xs font-bold uppercase tracking-wider px-1 text-[var(--text-muted)]">
                            Assigned Lab Exercises
                        </h2>
                        <div className="space-y-2.5">
                            {labs.map((lab) => {
                                const isSelected = selectedLab?._id === lab._id;
                                return (
                                    <button
                                        key={lab._id}
                                        type="button"
                                        onClick={() => loadLabDetails(lab)}
                                        className={`w-full text-left p-4 rounded-2xl border transition-all duration-200 cursor-pointer ${isSelected
                                            ? 'bg-[var(--bg-elevated)] border-[var(--color-primary)] shadow-[var(--shadow-hover)]'
                                            : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-elevated)]'
                                            }`}
                                    >
                                        <div className="flex items-center justify-between gap-2 mb-2">
                                            <span className="text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-primary)] border border-[var(--border-subtle)]">
                                                {lab.language || 'cpp'}
                                            </span>
                                            <span className="text-xs font-bold flex items-center gap-1 text-[var(--text-secondary)]">
                                                <BarChart3 className="w-3.5 h-3.5" />
                                                <span>{lab.userScore != null ? `${lab.userScore}/${lab.maxScore || 50}` : `Max ${lab.maxScore || 50} pts`}</span>
                                            </span>
                                        </div>
                                        <h3 className="text-xs font-bold line-clamp-1 text-[var(--text-heading)] m-0">{lab.title}</h3>
                                        <p className="text-[11px] line-clamp-2 mt-1 text-[var(--text-muted)] m-0">{lab.description}</p>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Right Area: Interactive Editor & Execution Hub */}
                    <div className="lg:col-span-8 space-y-4">
                        {selectedLab ? (
                            <div className="p-5 sm:p-6 rounded-3xl space-y-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)]">
                                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-[var(--border-subtle)]">
                                    <div>
                                        <h2 className="text-lg font-extrabold text-[var(--text-heading)] m-0">{selectedLab.title}</h2>
                                        <span className="text-xs text-[var(--text-muted)]">{selectedLab.category} • Max Score: {selectedLab.maxScore}</span>
                                    </div>
                                    <div className="flex flex-wrap items-center gap-2">
                                        <select
                                            value={language}
                                            onChange={(e) => handleLanguageChange(e.target.value)}
                                            className="px-3 py-2 rounded-xl text-xs font-mono bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-heading)] focus:outline-none focus:border-[var(--color-primary)]"
                                        >
                                            <option value="cpp">C++ (GCC 14)</option>
                                            <option value="python">Python (3.12)</option>
                                            <option value="java">Java (JDK 17)</option>
                                            <option value="javascript">JavaScript (Node 20)</option>
                                            <option value="c">C (GCC 14)</option>
                                        </select>
                                        <button
                                            type="button"
                                            onClick={handleRunCode}
                                            disabled={runningCode}
                                            className="th-btn-outline py-2 px-3.5 text-xs"
                                        >
                                            <Play className="w-3.5 h-3.5" />
                                            <span>{runningCode ? 'Compiling...' : 'Run Code'}</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={handleSubmitCode}
                                            disabled={submittingCode}
                                            className="th-btn-primary py-2 px-4 text-xs"
                                        >
                                            <span>{submittingCode ? 'Grading...' : 'Submit Lab'}</span>
                                        </button>
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-2">
                                    <select
                                        value={language}
                                        onChange={(e) => handleLanguageChange(e.target.value)}
                                        className="px-3 py-2 rounded-xl text-xs font-mono bg-[var(--bg-input)] border border-[var(--border-subtle)] text-[var(--text-heading)] focus:outline-none focus:border-[var(--color-primary)]"
                                    >
                                        {LANGUAGE_OPTIONS.map((opt) => (
                                            <option key={opt.value} value={opt.value}>{opt.label}</option>
                                        ))}
                                    </select>
                                    <button
                                        type="button"
                                        onClick={() => downloadTextFile(getDefaultFileName(language, 'lab_solution'), code)}
                                        disabled={!code}
                                        className="th-btn-outline py-2 px-3 text-xs"
                                        title="Download source code file"
                                    >
                                        <Download className="w-3.5 h-3.5" />
                                        <span>Download Code</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={() => handleRunCode('')}
                                        disabled={runningCode || submittingCode}
                                        className="th-btn-outline py-2 px-3.5 text-xs"
                                    >
                                        <Play className="w-3.5 h-3.5" />
                                        <span>{runningCode ? 'Running...' : 'Run Code'}</span>
                                    </button>
                                    <button
                                        type="button"
                                        onClick={handleSubmitCode}
                                        disabled={runningCode || submittingCode}
                                        className="th-btn-primary py-2 px-4 text-xs"
                                    >
                                        <span>{submittingCode ? 'Grading...' : 'Submit Lab'}</span>
                                    </button>
                                </div>

                                {/* Code Editor */}
                                <div className="h-96 rounded-2xl overflow-hidden border border-[var(--border-subtle)] shadow-sm">
                                    <CodeEditor
                                        code={code}
                                        setCode={setCode}
                                        language={language}
                                    />
                                </div>

                                {/* Custom Input & Interactive Terminal */}
                                <div className="space-y-3">
                                    <div className="space-y-1.5">
                                        <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-muted)]">
                                            Optional Custom Stdin Input
                                        </label>
                                        <textarea
                                            value={customInput}
                                            onChange={(e) => setCustomInput(e.target.value)}
                                            placeholder="Enter custom input here, or leave blank to type interactively in the terminal..."
                                            rows={2}
                                            className="w-full p-3 rounded-xl bg-[var(--bg)] font-mono text-xs border border-[var(--border)] text-[var(--text)] placeholder:text-[var(--muted)]/60 focus:outline-none focus:border-[var(--primary)]"
                                        />
                                    </div>
                                    <InteractiveTerminal
                                        ref={terminalRef}
                                        title={`Lab Terminal (${language.toUpperCase()})`}
                                        onStateChange={setExecState}
                                        minHeight="140px"
                                        maxHeight="260px"
                                    />
                                </div>

                                {/* Submission Results */}
                                {submissionResult && (
                                    <div className="p-5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-4">
                                        <div className="flex flex-wrap items-center justify-between gap-2">
                                            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-heading)] m-0">
                                                Automated Test Case Evaluation
                                            </h4>
                                            <span className={`text-sm font-extrabold ${submissionResult.failedCount === 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`}>
                                                Score: {submissionResult.score} / {submissionResult.maxScore} ({submissionResult.passedCount}/{submissionResult.totalCases} Passed)
                                            </span>
                                        </div>
                                        <div className="space-y-2">
                                            {submissionResult.results.map((res, idx) => (
                                                <div key={idx} className="flex items-center justify-between p-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs">
                                                    <div className="flex items-center gap-2">
                                                        {res.passed ? (
                                                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                                                        ) : (
                                                            <XCircle className="w-4 h-4 text-rose-600 dark:text-rose-400" />
                                                        )}
                                                        <span className="text-[var(--text-heading)] font-medium">
                                                            Test Case #{idx + 1} {res.isHidden ? '(Hidden)' : ''}
                                                        </span>
                                                    </div>
                                                    <span className="text-[var(--text-muted)] font-mono">{res.time}s • {res.status}</span>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-center py-24 text-[var(--text-muted)] text-sm">
                                <Code2 className="w-8 h-8 mx-auto mb-2 opacity-60" />
                                Select a practice lab to begin coding.
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default LabsPortal;
