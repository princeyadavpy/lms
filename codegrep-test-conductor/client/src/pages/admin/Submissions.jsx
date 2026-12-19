import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { ChevronRight, Play, ShieldAlert, CheckCircle2, X, Search, Terminal, FileCode2, Trash2 } from 'lucide-react';

const LANG_MAP = {
    python: { id: 100, name: 'Python (3.12.5)' },
    cpp: { id: 105, name: 'C++ (GCC 14.1.0)' },
    java: { id: 91, name: 'Java (JDK 17.0.6)' },
    javascript: { id: 97, name: 'JavaScript (Node 20)' },
    c: { id: 103, name: 'C (GCC 14.1.0)' },
    typescript: { id: 101, name: 'TypeScript (5.6.2)' },
    go: { id: 106, name: 'Go (1.22.0)' },
};

const badgeRisk = (risk) => {
    if (risk === 'High') return 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/30';
    if (risk === 'Medium') return 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30';
    return 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30';
};

function AnswerViewer({ answer, onClose, onGrade }) {
    const [marks, setMarks] = useState(answer?.marks != null ? answer.marks : (answer?.marksAwarded != null ? answer.marksAwarded : ''));
    const [feedback, setFeedback] = useState(answer?.teacherFeedback || '');
    const [isGrading, setIsGrading] = useState(false);
    const [gradeSuccess, setGradeSuccess] = useState(false);
    const [activeTab, setActiveTab] = useState('solution');

    const isCoding = answer?.type === 'Coding';
    const initialCode = isCoding
        ? (typeof answer?.answerData === 'string' ? answer.answerData : (answer?.answerData?.code || ''))
        : String(answer?.answerData || '');
    const initialLang = isCoding
        ? (typeof answer?.answerData === 'string' ? 'javascript' : (answer?.answerData?.language || 'javascript'))
        : 'javascript';

    const [runCodeVal, setRunCodeVal] = useState(initialCode);
    const [runLang, setRunLang] = useState(initialLang);
    const [stdinVal, setStdinVal] = useState('');
    const [expectedOutputVal, setExpectedOutputVal] = useState('');
    const [isRunning, setIsRunning] = useState(false);
    const [isTestingAll, setIsTestingAll] = useState(false);
    const [runOutput, setRunOutput] = useState(null);
    const [allCasesOutput, setAllCasesOutput] = useState(null);
    const [consoleSubTab, setConsoleSubTab] = useState('stdout');

    useEffect(() => {
        setMarks(answer?.marks != null ? answer.marks : (answer?.marksAwarded != null ? answer.marksAwarded : ''));
        setFeedback(answer?.teacherFeedback || '');
        setGradeSuccess(false);

        const c = isCoding
            ? (typeof answer?.answerData === 'string' ? answer.answerData : (answer?.answerData?.code || ''))
            : String(answer?.answerData || '');
        const l = isCoding
            ? (typeof answer?.answerData === 'string' ? 'javascript' : (answer?.answerData?.language || 'javascript'))
            : 'javascript';
        setRunCodeVal(c);
        setRunLang(l);
        setRunOutput(null);
        setAllCasesOutput(null);

        const qObj = answer?.questionId;
        if (qObj && typeof qObj === 'object' && Array.isArray(qObj.testCases) && qObj.testCases.length > 0) {
            setStdinVal(qObj.testCases[0].input || '');
            setExpectedOutputVal(qObj.testCases[0].output || '');
        } else {
            setStdinVal('');
            setExpectedOutputVal('');
        }
    }, [answer]);

    if (!answer) return null;

    const questionObj = typeof answer.questionId === 'object' ? answer.questionId : null;
    const qTitle = questionObj?.title || `Question ID: ${answer.questionId}`;
    const maxMarks = questionObj?.marks || 10;
    const testCases = questionObj?.testCases || [];

    const handleRunSingle = async () => {
        setIsRunning(true);
        setRunOutput(null);
        setAllCasesOutput(null);
        try {
            const langId = LANG_MAP[runLang]?.id || 97;
            const res = await api.post('/execute/run', {
                source_code: runCodeVal,
                language_id: langId,
                stdin: stdinVal
            });
            if (res.data.success) {
                setRunOutput(res.data.data);
                if (res.data.data.compile_output) setConsoleSubTab('compile');
                else if (res.data.data.stderr) setConsoleSubTab('stderr');
                else setConsoleSubTab('stdout');
            }
        } catch (err) {
            setRunOutput({
                status: { id: 13, description: 'Internal Error' },
                stderr: err.response?.data?.msg || err.message
            });
            setConsoleSubTab('stderr');
        } finally {
            setIsRunning(false);
        }
    };

    const handleRunAllCases = async () => {
        if (!questionObj?._id) return alert('Question details not fully loaded for test case execution.');
        setIsTestingAll(true);
        setRunOutput(null);
        setAllCasesOutput(null);
        try {
            const langId = LANG_MAP[runLang]?.id || 97;
            const res = await api.post('/execute/submit', {
                source_code: runCodeVal,
                language_id: langId,
                questionId: questionObj._id
            });
            if (res.data.success) {
                setAllCasesOutput(res.data.data);
                setConsoleSubTab('cases');
            }
        } catch (err) {
            alert(err.response?.data?.msg || 'Failed to execute test cases');
        } finally {
            setIsTestingAll(false);
        }
    };

    const handleSaveManualEvaluation = async () => {
        if (marks === '') return alert('Please enter marks before saving evaluation');
        setIsGrading(true);
        setGradeSuccess(false);
        try {
            await onGrade(answer.questionId?._id || answer.questionId, Number(marks), feedback);
            setGradeSuccess(true);
            setTimeout(() => setGradeSuccess(false), 3000);
        } catch (err) {
            alert(err.response?.data?.msg || 'Failed to save manual evaluation');
        } finally {
            setIsGrading(false);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/65 backdrop-blur-sm animate-fadeIn">
            <div className="bg-[var(--bg-elevated)] border border-[var(--border-subtle)] rounded-3xl w-full max-w-5xl max-h-[94vh] flex flex-col overflow-hidden shadow-2xl animate-scaleUp">
                {/* Header */}
                <div className="px-5 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] flex flex-wrap items-center justify-between gap-3">
                    <div>
                        <h3 className="text-base font-extrabold text-[var(--text-heading)] flex items-center gap-2 m-0">
                            <FileCode2 className="w-5 h-5 text-[var(--color-primary)]" />
                            <span>Manual Code Inspection &amp; Review</span>
                            <span className="text-[10px] font-bold text-[var(--color-primary)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-2.5 py-0.5 rounded-full uppercase">
                                {isCoding ? runLang : 'MCQ'}
                            </span>
                        </h3>
                        <p className="text-xs text-[var(--text-muted)] mt-0.5 font-medium truncate max-w-xl m-0">{qTitle}</p>
                    </div>

                    <div className="flex items-center gap-2">
                        {isCoding && (
                            <div className="flex rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-1 gap-1">
                                <button
                                    type="button"
                                    onClick={() => setActiveTab('solution')}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer border-0 ${
                                        activeTab === 'solution'
                                            ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)]'
                                            : 'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-heading)]'
                                    }`}
                                >
                                    Code Inspection
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setActiveTab('runner')}
                                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer border-0 ${
                                        activeTab === 'runner'
                                            ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)]'
                                            : 'bg-transparent text-[var(--text-secondary)] hover:text-[var(--text-heading)]'
                                    }`}
                                >
                                    Test Sandbox (Judge0)
                                </button>
                            </div>
                        )}
                        <button
                            type="button"
                            onClick={onClose}
                            className="p-2 rounded-full text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:bg-[var(--bg-elevated)] bg-transparent border border-[var(--border-subtle)] cursor-pointer"
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </div>

                {/* Body */}
                <div className="flex-1 overflow-auto p-6 space-y-4">
                    {activeTab === 'solution' && (
                        <div className="space-y-4">
                            {isCoding ? (
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                                    <div className="md:col-span-2 space-y-3">
                                        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[#111B24] overflow-hidden">
                                            <div className="flex justify-between items-center bg-[#1B2A36] text-[#F7F4F3] px-4 py-2.5 border-b border-white/10">
                                                <span className="text-xs font-bold uppercase tracking-wider">Student Code Submission</span>
                                                <span className="text-[10px] font-bold text-[#9DB6C9] uppercase">{runLang}</span>
                                            </div>
                                            <pre className="p-5 font-mono text-xs leading-relaxed text-[#F7F4F3] overflow-x-auto max-h-[380px] m-0">
                                                <code>{initialCode}</code>
                                            </pre>
                                        </div>

                                        {questionObj?.description && (
                                            <div className="rounded-2xl border border-[var(--border-subtle)] p-4 bg-[var(--bg-surface)]">
                                                <h4 className="text-xs font-bold text-[var(--text-heading)] uppercase tracking-wider mb-1">Problem Description</h4>
                                                <p className="text-xs text-[var(--text-body)] whitespace-pre-wrap m-0">{questionObj.description}</p>
                                            </div>
                                        )}
                                    </div>

                                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 space-y-4 flex flex-col">
                                        <h4 className="text-xs font-bold text-[var(--text-heading)] uppercase tracking-wider border-b border-[var(--border-subtle)] pb-2.5 m-0">
                                            Manual Evaluation
                                        </h4>

                                        <div>
                                            <label className="block text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider mb-1">
                                                Awarded Score (Max {maxMarks} pts)
                                            </label>
                                            <div className="flex items-center gap-2">
                                                <input
                                                    type="number"
                                                    min="0"
                                                    max={maxMarks}
                                                    value={marks}
                                                    onChange={(e) => setMarks(e.target.value)}
                                                    className="th-input text-base font-extrabold"
                                                    placeholder="Score"
                                                />
                                                <span className="text-xs font-bold text-[var(--text-muted)] whitespace-nowrap">/ {maxMarks} pts</span>
                                            </div>
                                        </div>

                                        <div className="flex-1 flex flex-col">
                                            <label className="block text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider mb-1">
                                                Teacher Feedback &amp; Notes
                                            </label>
                                            <textarea
                                                value={feedback}
                                                onChange={(e) => setFeedback(e.target.value)}
                                                rows={6}
                                                placeholder="Enter review comments for the student..."
                                                className="th-input text-xs resize-none flex-1"
                                            />
                                        </div>

                                        {gradeSuccess && (
                                            <div className="bg-emerald-500/12 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 p-2.5 rounded-xl text-xs font-bold text-center">
                                                ✓ Evaluation Saved Successfully!
                                            </div>
                                        )}

                                        <button
                                            type="button"
                                            onClick={handleSaveManualEvaluation}
                                            disabled={isGrading}
                                            className="th-btn-primary w-full justify-center"
                                        >
                                            {isGrading ? 'Saving Evaluation...' : '✓ Save Manual Evaluation'}
                                        </button>
                                    </div>
                                </div>
                            ) : (
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-5 text-center">
                                        <div className="text-xs uppercase tracking-wider text-[var(--text-muted)] font-bold mb-4">Student Selected Option</div>
                                        <div className="text-3xl font-extrabold text-[var(--text-heading)] bg-[var(--bg-elevated)] w-20 h-20 flex items-center justify-center rounded-2xl mx-auto border border-[var(--border-subtle)] mb-4">
                                            {initialCode}
                                        </div>
                                        {questionObj?.correctAnswer && (
                                            <div className="mt-4 px-4 py-2 rounded-xl border border-emerald-500/30 inline-block bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 font-bold text-xs">
                                                Correct Answer: {questionObj.correctAnswer}
                                            </div>
                                        )}
                                    </div>

                                    <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 space-y-4">
                                        <h4 className="text-xs font-bold text-[var(--text-heading)] uppercase tracking-wider border-b border-[var(--border-subtle)] pb-2 m-0">
                                            Manual MCQ Evaluation
                                        </h4>
                                        <div>
                                            <label className="block text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider mb-1">
                                                Marks Awarded (Max {maxMarks} pts)
                                            </label>
                                            <input
                                                type="number"
                                                value={marks}
                                                onChange={(e) => setMarks(e.target.value)}
                                                className="th-input text-sm font-bold"
                                            />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={handleSaveManualEvaluation}
                                            disabled={isGrading}
                                            className="th-btn-primary w-full justify-center"
                                        >
                                            {isGrading ? 'Saving...' : '✓ Save Evaluation'}
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    )}

                    {activeTab === 'runner' && isCoding && (
                        <div className="space-y-4">
                            <div className="flex flex-wrap items-center justify-between gap-3 p-4 rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)]">
                                <div className="flex items-center gap-3">
                                    <label className="text-xs font-bold text-[var(--text-heading)] uppercase tracking-wider">Language:</label>
                                    <select
                                        value={runLang}
                                        onChange={(e) => setRunLang(e.target.value)}
                                        className="th-input w-48 py-1.5 text-xs font-bold"
                                    >
                                        {Object.entries(LANG_MAP).map(([key, val]) => (
                                            <option key={key} value={key}>{val.name}</option>
                                        ))}
                                    </select>
                                </div>

                                <div className="flex items-center gap-2">
                                    <button type="button" onClick={handleRunSingle} disabled={isRunning || isTestingAll} className="th-btn-outline text-xs">
                                        <Play className="w-3.5 h-3.5" />
                                        <span>{isRunning ? 'Running...' : 'Run Code (Judge0)'}</span>
                                    </button>
                                    {questionObj && (
                                        <button type="button" onClick={handleRunAllCases} disabled={isRunning || isTestingAll} className="th-btn-primary text-xs">
                                            <Terminal className="w-3.5 h-3.5" />
                                            <span>{isTestingAll ? 'Testing All Cases...' : 'Test All Cases'}</span>
                                        </button>
                                    )}
                                </div>
                            </div>

                            {testCases.length > 0 && (
                                <div className="flex items-center gap-2 flex-wrap">
                                    <span className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider">Load Input:</span>
                                    {testCases.map((tc, idx) => (
                                        <button
                                            type="button"
                                            key={idx}
                                            onClick={() => {
                                                setStdinVal(tc.input || '');
                                                setExpectedOutputVal(tc.output || '');
                                            }}
                                            className="px-3 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-heading)] text-[11px] font-bold hover:border-[var(--border-strong)] cursor-pointer"
                                        >
                                            Case #{idx + 1} {tc.isHidden ? '(hidden)' : ''}
                                        </button>
                                    ))}
                                </div>
                            )}

                            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                                <div className="md:col-span-2 rounded-2xl border border-[var(--border-subtle)] overflow-hidden bg-[#111B24]">
                                    <div className="bg-[#1B2A36] text-[#F7F4F3] px-4 py-2 text-xs font-bold uppercase tracking-wider flex justify-between items-center border-b border-white/10">
                                        <span>Editable Source Code (Sandbox)</span>
                                        <span className="text-[10px] text-[#9DB6C9] font-normal">Judge0 Engine Ready</span>
                                    </div>
                                    <textarea
                                        value={runCodeVal}
                                        onChange={(e) => setRunCodeVal(e.target.value)}
                                        rows={12}
                                        className="w-full p-4 font-mono text-xs bg-[#111B24] text-[#F7F4F3] outline-none resize-none leading-relaxed border-0"
                                    />
                                </div>

                                <div className="rounded-2xl border border-[var(--border-subtle)] overflow-hidden flex flex-col bg-[var(--bg-surface)]">
                                    <div className="bg-[var(--bg-elevated)] text-[var(--text-heading)] px-4 py-2 text-xs font-bold uppercase tracking-wider border-b border-[var(--border-subtle)]">
                                        Input (stdin)
                                    </div>
                                    <textarea
                                        value={stdinVal}
                                        onChange={(e) => setStdinVal(e.target.value)}
                                        placeholder="Enter input parameters..."
                                        rows={5}
                                        className="w-full p-3 font-mono text-xs bg-[var(--bg-input)] text-[var(--text-heading)] outline-none border-0 border-b border-[var(--border-subtle)] flex-1 resize-none"
                                    />
                                    {expectedOutputVal && (
                                        <div className="p-3 bg-[var(--bg-surface)]">
                                            <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider block mb-1">Expected Output:</span>
                                            <pre className="font-mono text-[11px] text-[var(--text-heading)] bg-[var(--bg-elevated)] p-2 rounded-lg border border-[var(--border-subtle)] font-semibold whitespace-pre-wrap m-0">{expectedOutputVal}</pre>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {(runOutput || allCasesOutput) && (
                                <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4 space-y-3">
                                    <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] pb-3">
                                        <div className="flex items-center gap-3">
                                            <span className="text-xs font-bold text-[var(--text-heading)] uppercase tracking-wider">Execution Result:</span>
                                            {runOutput && (
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${runOutput.status?.id === 3 ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30' : 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30'}`}>
                                                    {runOutput.status?.description || 'Executed'} (ID {runOutput.status?.id})
                                                </span>
                                            )}
                                            {allCasesOutput && (
                                                <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${allCasesOutput.passedCount === allCasesOutput.totalCases ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30' : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'}`}>
                                                    {allCasesOutput.passedCount} / {allCasesOutput.totalCases} Test Cases Passed ({allCasesOutput.scoreAwarded} / {allCasesOutput.maxMarks} pts)
                                                </span>
                                            )}
                                        </div>

                                        <div className="flex items-center gap-4 text-xs font-semibold text-[var(--text-muted)]">
                                            {runOutput?.time && <span>Time: <b className="text-[var(--text-heading)]">{runOutput.time}s</b></span>}
                                            {runOutput?.memory && <span>Memory: <b className="text-[var(--text-heading)]">{runOutput.memory} KB</b></span>}
                                        </div>
                                    </div>

                                    <div className="flex flex-wrap gap-2">
                                        {[
                                            { id: 'stdout', label: 'Standard Output', show: true },
                                            { id: 'stderr', label: 'Standard Error', show: !!runOutput?.stderr },
                                            { id: 'compile', label: 'Compiler Output', show: !!runOutput?.compile_output },
                                            { id: 'cases', label: 'Test Cases Matrix', show: !!allCasesOutput },
                                        ].filter(t => t.show).map(tab => (
                                            <button
                                                type="button"
                                                key={tab.id}
                                                onClick={() => setConsoleSubTab(tab.id)}
                                                className={`px-3 py-1 rounded-full text-xs font-bold border cursor-pointer ${
                                                    consoleSubTab === tab.id
                                                        ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] border-transparent'
                                                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                                                }`}
                                            >
                                                {tab.label}
                                            </button>
                                        ))}
                                    </div>

                                    <div className="bg-[#111B24] p-4 font-mono text-xs text-[#F7F4F3] rounded-xl max-h-60 overflow-y-auto">
                                        {consoleSubTab === 'stdout' && <pre className="whitespace-pre-wrap m-0">{runOutput?.stdout || '(No stdout output returned)'}</pre>}
                                        {consoleSubTab === 'stderr' && <pre className="text-rose-400 whitespace-pre-wrap m-0">{runOutput?.stderr || 'No stderr'}</pre>}
                                        {consoleSubTab === 'compile' && <pre className="text-amber-400 whitespace-pre-wrap m-0">{runOutput?.compile_output || 'No compilation errors'}</pre>}
                                        {consoleSubTab === 'cases' && allCasesOutput && (
                                            <div className="space-y-3 font-sans">
                                                {allCasesOutput.results?.map((res, i) => (
                                                    <div key={i} className={`p-3 border rounded-xl text-xs font-semibold ${res.passed ? 'bg-emerald-950/60 text-emerald-300 border-emerald-500/40' : 'bg-rose-950/60 text-rose-300 border-rose-500/40'}`}>
                                                        <div className="flex justify-between items-center mb-1">
                                                            <span>Test Case #{i + 1} {res.isHidden ? '(hidden)' : ''}</span>
                                                            <span className="font-bold uppercase">{res.passed ? '✓ PASSED' : '✕ FAILED'} ({res.statusDescription})</span>
                                                        </div>
                                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-[11px] font-mono mt-2">
                                                            <div>
                                                                <span className="text-[#9DB6C9] block">Expected:</span>
                                                                <pre className="bg-black/40 p-1.5 rounded m-0">{res.expectedOutput}</pre>
                                                            </div>
                                                            <div>
                                                                <span className="text-[#9DB6C9] block">Actual Output:</span>
                                                                <pre className="bg-black/40 p-1.5 rounded m-0">{res.actualOutput || '(none)'}</pre>
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="px-5 py-3 border-t border-[var(--border-subtle)] flex items-center justify-between bg-[var(--bg-surface)]">
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                        {answer?.teacherFeedback ? `Feedback attached: "${answer.teacherFeedback.slice(0, 40)}..."` : 'No teacher feedback added yet'}
                    </span>
                    <button type="button" onClick={onClose} className="th-btn-outline text-xs">
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}

function ProctorDetail({ sub, onViewAnswer }) {
    const log = sub.proctorLog || {};
    const events = log.flaggedEvents || [];
    const violations = [
        { label: 'Tab Switches', value: log.tabSwitches ?? 0 },
        { label: 'Fullscreen Exits', value: log.fullscreenExits ?? 0 },
        { label: 'Copy Attempts', value: log.copyAttempts ?? 0 },
        { label: 'Paste Attempts', value: log.pasteAttempts ?? 0 },
        { label: 'DevTools Opens', value: log.devToolsDetected ?? 0 },
    ];
    const total = violations.reduce((s, v) => s + v.value, 0);

    return (
        <tr>
            <td colSpan="10" className="px-0 py-0 bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)]">
                <div className="px-5 py-3 space-y-4">
                    <div className="flex items-center gap-3 flex-wrap">
                        <span className="text-xs font-extrabold text-[var(--text-heading)] uppercase tracking-wider">Proctoring &amp; Solution Report</span>
                        <span className={`text-xs px-2.5 py-0.5 rounded-full border font-bold ${badgeRisk(log.riskLevel || 'Low')}`}>
                            Risk: {log.riskLevel || 'Low'}
                        </span>
                        <span className="text-xs text-[var(--text-muted)] font-semibold">Total violations: <b className="text-[var(--text-heading)]">{total}</b></span>
                        {sub.ipAddress && <span className="text-xs text-[var(--text-muted)] ml-auto font-mono">IP: {sub.ipAddress}</span>}
                    </div>

                    <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
                        {violations.map(v => (
                            <div key={v.label} className={`rounded-2xl border p-3 text-center ${v.value > 0 ? 'border-rose-500/30 bg-rose-500/10' : 'border-[var(--border-subtle)] bg-[var(--bg-surface)]'}`}>
                                <div className={`text-xl font-extrabold ${v.value > 0 ? 'text-rose-600 dark:text-rose-400' : 'text-[var(--text-heading)]'}`}>{v.value}</div>
                                <div className="text-[11px] font-semibold text-[var(--text-muted)] mt-0.5">{v.label}</div>
                            </div>
                        ))}
                    </div>

                    {events.length > 0 && (
                        <div>
                            <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-2">Flagged Violation Timeline</p>
                            <div className="max-h-36 overflow-y-auto bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl divide-y divide-[var(--border-subtle)]">
                                {events.map((ev, i) => (
                                    <div key={i} className="px-4 py-2 flex items-center gap-3 text-xs">
                                        <span className="font-mono text-[var(--text-muted)] font-semibold w-20 shrink-0">
                                            {ev.timestamp ? new Date(ev.timestamp).toLocaleTimeString('en-IN') : `Event ${i + 1}`}
                                        </span>
                                        <span className="px-2 py-0.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--color-primary)] font-bold">
                                            {ev.type || ev.event}
                                        </span>
                                        <span className="text-[var(--text-body)] font-medium">{ev.message || ev.detail || '—'}</span>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {sub.answers?.length > 0 ? (
                        <div>
                            <p className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-2">Student Solutions ({sub.answers.length} questions)</p>
                            <div className="grid grid-cols-1 gap-2 max-h-64 overflow-y-auto pr-1">
                                {sub.answers.map((ans, i) => {
                                    const qObj = typeof ans.questionId === 'object' ? ans.questionId : null;
                                    const qTitle = qObj?.title || 'Question';
                                    const isCoding = ans.type === 'Coding';
                                    const langName = isCoding ? (typeof ans.answerData === 'string' ? 'code' : (ans.answerData?.language || 'code')) : 'MCQ';

                                    return (
                                        <div key={i} className="flex items-center gap-3 text-xs bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl px-4 py-3 text-[var(--text-body)]">
                                            <div className="w-8 h-8 rounded-xl bg-[var(--bg-elevated)] flex items-center justify-center font-bold text-[var(--color-primary)] border border-[var(--border-subtle)] shrink-0">
                                                {i + 1}
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <div className="flex items-center gap-2 mb-0.5">
                                                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--color-primary)]">
                                                        {ans.type} ({langName})
                                                    </span>
                                                    {ans.status === 'Pending' && <span className="bg-amber-500/15 text-amber-700 dark:text-amber-300 px-2 py-0.5 rounded-full text-[9px] font-bold">PENDING EVAL</span>}
                                                    {ans.teacherFeedback && <span className="bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 px-2 py-0.5 rounded-full text-[9px] font-bold">REVIEWED</span>}
                                                </div>
                                                <div className="text-[var(--text-heading)] truncate font-bold">{qTitle}</div>
                                            </div>
                                            {ans.marksAwarded != null && (
                                                <div className="text-right shrink-0">
                                                    <div className={`font-extrabold text-sm ${ans.marksAwarded > 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-[var(--text-muted)]'}`}>
                                                        +{ans.marksAwarded} pts
                                                    </div>
                                                </div>
                                            )}
                                            <button
                                                type="button"
                                                onClick={() => onViewAnswer({ ...ans, submissionId: sub._id })}
                                                className="th-btn-primary py-1.5 px-3 text-[11px] shrink-0"
                                            >
                                                {isCoding ? 'Inspect & Grade' : 'View Answer'}
                                            </button>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ) : (
                        <div className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-3 text-xs text-[var(--text-muted)]">
                            No answers were submitted for this attempt.
                        </div>
                    )}
                </div>
            </td>
        </tr>
    );
}

const Submissions = () => {
    const [submissions, setSubmissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [expanded, setExpanded] = useState(null);
    const [search, setSearch] = useState('');
    const [selectedStudentId, setSelectedStudentId] = useState('All');
    const [filterRisk, setFilterRisk] = useState('All');
    const [viewingAnswer, setViewingAnswer] = useState(null);

    const loadSubmissions = async () => {
        setLoading(true);
        try {
            const res = await api.get('/admin/submissions');
            if (res.data.success) setSubmissions(res.data.data);
        } catch { setError('Failed to load submissions.'); }
        finally { setLoading(false); }
    };

    useEffect(() => { loadSubmissions(); }, []);

    const handleGrade = async (submissionId, questionId, marks, feedback) => {
        try {
            const res = await api.put(`/admin/submissions/${submissionId}/grade/${questionId}`, { marks, feedback });
            if (res.data.success) {
                setSubmissions(prev => prev.map(s => s._id === submissionId ? res.data.data : s));
            }
        } catch (err) {
            alert(err.response?.data?.msg || 'Failed to grade submission');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Delete this submission? This will reset the student\'s attempt count.')) return;
        try {
            const res = await api.delete(`/admin/submissions/${id}`);
            if (res.data.success) {
                setSubmissions(prev => prev.filter(s => s._id !== id));
            }
        } catch (err) {
            alert(err.response?.data?.msg || 'Failed to delete submission');
        }
    };

    const totalViolations = (sub) => {
        const l = sub.proctorLog || {};
        return (l.tabSwitches ?? 0) + (l.fullscreenExits ?? 0) + (l.copyAttempts ?? 0) + (l.pasteAttempts ?? 0) + (l.devToolsDetected ?? 0);
    };

    const studentsList = [...new Map(
        submissions
            .filter(s => s.studentId && s.studentId._id)
            .map(s => [s.studentId._id, s.studentId])
    ).values()];

    const selectedStudentObj = selectedStudentId !== 'All'
        ? studentsList.find(s => s._id === selectedStudentId)
        : null;

    const filtered = submissions.filter(sub => {
        const searchLower = search.toLowerCase();
        const matchSearch = !search ||
            (sub.studentId?.name?.toLowerCase() || '').includes(searchLower) ||
            (sub.studentId?.email?.toLowerCase() || '').includes(searchLower) ||
            (sub.testId?.title?.toLowerCase() || '').includes(searchLower);

        const matchStudent = selectedStudentId === 'All' || sub.studentId?._id === selectedStudentId;
        const risk = sub.proctorLog?.riskLevel || 'Low';
        const matchRisk = filterRisk === 'All' || risk === filterRisk;

        return matchSearch && matchStudent && matchRisk;
    });

    const selectedStudentStats = selectedStudentObj ? {
        totalExams: filtered.length,
        avgScore: filtered.length > 0 ? Math.round(filtered.reduce((acc, curr) => acc + (curr.totalMarks || 0), 0) / filtered.length) : 0,
        totalViolations: filtered.reduce((acc, curr) => acc + totalViolations(curr), 0),
    } : null;

    return (
        <div className="space-y-4 pb-5">
            {/* Header */}
            <div className="rounded-2xl p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-wrap justify-between items-center gap-4 animate-fadeInUp">
                <div>
                    <h1 className="text-2xl font-extrabold text-[var(--text-heading)] tracking-tight m-0">
                        Manual Code Review &amp; Grading Console
                    </h1>
                    <p className="text-xs text-[var(--text-muted)] font-medium mt-1 m-0">
                        Inspect student code manually, add feedback, override grades, and test solutions in Judge0 sandbox
                    </p>
                </div>
                <span className="text-xs font-bold text-[var(--color-primary)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3.5 py-1.5 rounded-full">
                    {filtered.length} submissions shown
                </span>
            </div>

            <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] overflow-hidden">
                {/* Filter Toolbar */}
                <div className="p-4 sm:p-5 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 flex flex-wrap items-center gap-3">
                    <div className="relative flex-1 min-w-[220px]">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                        <input
                            placeholder="Search by student name, email, or test title..."
                            value={search} onChange={e => setSearch(e.target.value)}
                            className="th-input pl-9 text-xs"
                        />
                    </div>

                    <select
                        value={selectedStudentId}
                        onChange={e => setSelectedStudentId(e.target.value)}
                        className="th-input w-56 text-xs"
                    >
                        <option value="All">All Students ({studentsList.length})</option>
                        {studentsList.map(st => (
                            <option key={st._id} value={st._id}>{st.name} ({st.email})</option>
                        ))}
                    </select>

                    <div className="flex items-center gap-1.5">
                        <span className="text-xs text-[var(--text-muted)] font-bold uppercase mr-1">Risk:</span>
                        {['All', 'Low', 'Medium', 'High'].map(r => (
                            <button
                                type="button"
                                key={r}
                                onClick={() => setFilterRisk(r)}
                                className={`px-3 py-1 rounded-full text-xs font-bold border cursor-pointer ${
                                    filterRisk === r
                                        ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] border-transparent'
                                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                                }`}
                            >
                                {r}
                            </button>
                        ))}
                    </div>
                </div>

                {selectedStudentObj && selectedStudentStats && (
                    <div className="p-5 border-b border-[var(--border-subtle)] bg-[var(--color-accent-soft)] flex flex-wrap items-center justify-between gap-4">
                        <div className="flex items-center gap-3">
                            <div className="w-11 h-11 rounded-full bg-[var(--color-primary)] text-[var(--color-primary-text)] flex items-center justify-center text-base font-extrabold">
                                {selectedStudentObj.name?.charAt(0).toUpperCase() || 'U'}
                            </div>
                            <div>
                                <h3 className="text-sm font-extrabold text-[var(--text-heading)] m-0">{selectedStudentObj.name}</h3>
                                <p className="text-xs text-[var(--text-muted)] m-0">{selectedStudentObj.email}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-3 text-xs font-bold flex-wrap">
                            <div className="bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3 py-1.5 rounded-xl">
                                Total Exams: <b className="text-[var(--text-heading)]">{selectedStudentStats.totalExams}</b>
                            </div>
                            <div className="bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3 py-1.5 rounded-xl">
                                Avg Score: <b className="text-[var(--text-heading)]">{selectedStudentStats.avgScore} pts</b>
                            </div>
                            <div className="bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-3 py-1.5 rounded-xl">
                                Violations: <b className="text-rose-600 dark:text-rose-400">{selectedStudentStats.totalViolations}</b>
                            </div>
                            <button type="button" onClick={() => setSelectedStudentId('All')} className="th-btn-outline py-1.5 px-3 text-xs">
                                Reset Filter ✕
                            </button>
                        </div>
                    </div>
                )}

                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="hl-spinner w-8 h-8" />
                    </div>
                ) : error ? (
                    <div className="flex items-center justify-center h-64 text-rose-600 dark:text-rose-400 font-bold text-sm">{error}</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="hl-table">
                            <thead>
                                <tr>
                                    <th></th>
                                    <th>Student</th>
                                    <th>Test Title</th>
                                    <th>Score</th>
                                    <th>Status</th>
                                    <th>Violations</th>
                                    <th>Risk Level</th>
                                    <th>Submitted At</th>
                                    <th className="text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {filtered.length === 0 ? (
                                    <tr>
                                        <td colSpan="9" className="text-center p-6 text-[var(--text-muted)] font-medium">
                                            No submissions found matching criteria.
                                        </td>
                                    </tr>
                                ) : filtered.map(sub => {
                                    const viols = totalViolations(sub);
                                    const risk = sub.proctorLog?.riskLevel || 'Low';
                                    const isOpen = expanded === sub._id;

                                    return (
                                        <React.Fragment key={sub._id}>
                                            <tr
                                                onClick={() => setExpanded(isOpen ? null : sub._id)}
                                                className={`cursor-pointer ${isOpen ? 'bg-[var(--color-accent-soft)]' : ''}`}
                                            >
                                                <td className="w-8">
                                                    <ChevronRight className={`w-4 h-4 text-[var(--text-muted)] transition-transform ${isOpen ? 'rotate-90 text-[var(--color-primary)]' : ''}`} />
                                                </td>
                                                <td>
                                                    <div className="font-bold text-[var(--text-heading)] text-sm">{sub.studentId?.name || '—'}</div>
                                                    <div className="text-[11px] text-[var(--text-muted)]">{sub.studentId?.email || ''}</div>
                                                </td>
                                                <td className="text-[var(--text-heading)] text-sm font-semibold truncate max-w-[180px]">
                                                    {sub.testId?.title || '—'}
                                                </td>
                                                <td>
                                                    <span className={`font-extrabold text-sm ${(sub.totalMarks ?? 0) > 0 ? 'text-emerald-600 dark:text-emerald-400' : 'text-[var(--text-heading)]'}`}>
                                                        {sub.totalMarks ?? 0} pts
                                                    </span>
                                                </td>
                                                <td>
                                                    <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                                                        sub.status === 'Submitted'
                                                            ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                                                            : 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30'
                                                    }`}>
                                                        {sub.status}
                                                    </span>
                                                </td>
                                                <td>
                                                    <span className={`text-xs font-bold inline-flex items-center gap-1 ${
                                                        viols > 5 ? 'text-rose-600 dark:text-rose-400' : viols > 0 ? 'text-amber-600 dark:text-amber-400' : 'text-emerald-600 dark:text-emerald-400'
                                                    }`}>
                                                        {viols > 0 ? <><ShieldAlert className="w-3.5 h-3.5" /> {viols}</> : <><CheckCircle2 className="w-3.5 h-3.5" /> 0</>}
                                                    </span>
                                                </td>
                                                <td>
                                                    <span className={`px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${badgeRisk(risk)}`}>
                                                        {risk}
                                                    </span>
                                                </td>
                                                <td className="text-[var(--text-muted)] text-xs whitespace-nowrap font-medium">
                                                    {sub.submitTime ? new Date(sub.submitTime).toLocaleString('en-IN', { day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit' }) : '—'}
                                                </td>
                                                <td className="text-right" onClick={e => e.stopPropagation()}>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(sub._id)}
                                                        className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10 bg-transparent border-0 transition-colors cursor-pointer"
                                                        title="Delete Submission"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </td>
                                            </tr>
                                            {isOpen && <ProctorDetail sub={sub} onViewAnswer={setViewingAnswer} />}
                                        </React.Fragment>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            <AnswerViewer
                answer={viewingAnswer}
                onClose={() => setViewingAnswer(null)}
                onGrade={(questionId, marks, feedback) => handleGrade(viewingAnswer.submissionId, questionId, marks, feedback)}
            />
        </div>
    );
};

export default Submissions;
