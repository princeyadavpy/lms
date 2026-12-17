import React, { useState, useEffect, useCallback, useRef } from 'react';
import Split from 'react-split';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import CodeEditor from '../../components/CodeEditor';
import InteractiveTerminal from '../../components/InteractiveTerminal';
import { EXEC_STATES, resolveLanguageId, getDefaultFileName, downloadTextFile } from '../../services/judge0Client';
import ThemeToggle from '../../components/ui/ThemeToggle';
import { useTheme } from '../../contexts/ThemeContext';
import { detectVirtualMachine } from '../../utils/vmDetection';
import { COMPANY_LOGO_URL as companyLogo } from '../../utils/supabase/client';
import { Clock, Shield, AlertTriangle, ArrowLeft, ArrowRight, Play, CheckCircle2, Award, Check, Laptop, Download } from 'lucide-react';

const TestTaker = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { isDark } = useTheme();

    // ── Test state ──────────────────────────────────────────────────────────
    const [test, setTest] = useState(null);
    const [testLoading, setTestLoading] = useState(true);
    const [testError, setTestError] = useState(null);
    const [currentQIndex, setCurrentQIndex] = useState(0);
    const [answers, setAnswers] = useState({}); // { questionId: code | selectedOption }
    const [markedForReview, setMarkedForReview] = useState({}); // { questionId: boolean }

    // ── Editor state ────────────────────────────────────────────────────────
    const [code, setCode] = useState('// Write your code here\n');
    const [language, setLanguage] = useState('javascript');
    const [theme, setTheme] = useState(() => (isDark ? 'vs-dark' : 'light'));
    const [examExecState, setExamExecState] = useState(EXEC_STATES.IDLE);
    const examTerminalRef = useRef(null);

    useEffect(() => {
        setTheme(isDark ? 'vs-dark' : 'light');
    }, [isDark]);
    const [isDesktop, setIsDesktop] = useState(() => {
        if (typeof window === 'undefined') return true;
        const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || '');
        return !isMobileUA && window.innerWidth >= 1024;
    });
    const [mobileCodingTab, setMobileCodingTab] = useState('problem');

    useEffect(() => {
        if (typeof window === 'undefined') return;
        const checkDesktop = () => {
            const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(navigator.userAgent || '');
            setIsDesktop(!isMobileUA && window.innerWidth >= 1024);
        };
        checkDesktop();
        window.addEventListener('resize', checkDesktop);
        return () => window.removeEventListener('resize', checkDesktop);
    }, []);

    // When language changes, load that language's stub if student hasn't typed anything yet
    const handleLanguageChange = (newLang) => {
        setLanguage(newLang);
        if (currentQuestion && currentQuestion.type?.toUpperCase() !== 'MCQ') {
            const saved = answers[currentQuestion._id];
            const savedCode = saved?.code ?? (typeof saved === 'string' ? saved : null);
            const isDefault = !savedCode || savedCode === '// Write your code here\n';
            if (isDefault) {
                const stub = currentQuestion?.starterCode?.[newLang] || '';
                const newCode = stub || '// Write your code here\n';
                setCode(newCode);
                setAnswers(prev => ({ ...prev, [currentQuestion._id]: { language: newLang, code: newCode } }));
            } else {
                setAnswers(prev => ({ ...prev, [currentQuestion._id]: { language: newLang, code: savedCode } }));
            }
        }
    };

    // ── Execution results state ──────────────────────────────────────────────
    const [runResult, setRunResult] = useState(null);
    const [submitResult, setSubmitResult] = useState(null);
    const [outputTab, setOutputTab] = useState('result');
    const [isRunning, setIsRunning] = useState(false);
    const [isSubmittingCode, setIsSubmittingCode] = useState(false);
    const [expandedCase, setExpandedCase] = useState(null);

    // ── Timer state ─────────────────────────────────────────────────────────
    const [timeLeft, setTimeLeft] = useState(null);
    const timerRef = useRef(null);

    // ── Submission state ──────────────────────────────────────────────────────
    const [submissionId, setSubmissionId] = useState(null);
    const [submissionResult, setSubmissionResult] = useState(null);
    const [submitLoading, setSubmitLoading] = useState(false);
    const [showSubmitModal, setShowSubmitModal] = useState(false);

    // ── Security & Proctoring state ──────────────────────────────────────────
    const [hasAgreedConsent, setHasAgreedConsent] = useState(false);
    const [isFullscreen, setIsFullscreen] = useState(false);
    const [isFocused, setIsFocused] = useState(true);
    const [securityLog, setSecurityLog] = useState([]);
    const [activeViolationToast, setActiveViolationToast] = useState(null);
    const toastTimeoutRef = useRef(null);
    const [mediaStream, setMediaStream] = useState(null);

    const showViolationAlert = useCallback((msg) => {
        setActiveViolationToast(msg);
        if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
        toastTimeoutRef.current = setTimeout(() => {
            setActiveViolationToast(null);
        }, 3500);
    }, []);

    // Monitored security logger
    const logViolation = useCallback((type, message) => {
        setSecurityLog(prev => [
            ...prev,
            { type, message, timestamp: new Date().toISOString() }
        ]);
        showViolationAlert(message);
    }, [showViolationAlert]);

    // Load Exam Data
    useEffect(() => {
        const fetchTest = async () => {
            if (!id || id === 'mock') {
                // Mock test
                setTest({
                    _id: 'mock',
                    title: 'Practice Coding Examination',
                    duration: 45,
                    questions: [
                        {
                            _id: 'q1',
                            title: 'Two Sum Problem',
                            type: 'CODING',
                            difficulty: 'Easy',
                            marks: 20,
                            description: 'Given an array of integers `nums` and an integer `target`, return indices of the two numbers such that they add up to target.\n\nYou may assume that each input would have exactly one solution, and you may not use the same element twice.',
                            starterCode: {
                                python: 'def twoSum(nums, target):\n    # Write your solution here\n    pass\n',
                                javascript: 'function twoSum(nums, target) {\n    // Write your solution here\n}\n',
                                cpp: '#include <vector>\nusing namespace std;\n\nvector<int> twoSum(vector<int>& nums, int target) {\n    // Write your solution here\n}\n'
                            },
                            testCases: [
                                { input: '[2,7,11,15]\n9', output: '[0,1]', isHidden: false },
                                { input: '[3,2,4]\n6', output: '[1,2]', isHidden: false },
                                { input: '[3,3]\n6', output: '[0,1]', isHidden: true }
                            ]
                        },
                        {
                            _id: 'q2',
                            title: 'Python Memory Management MCQ',
                            type: 'MCQ',
                            difficulty: 'Medium',
                            marks: 10,
                            description: 'Which module in Python is used for manual garbage collection cycle invocations and inspection?',
                            options: ['sys', 'gc', 'memory', 'tracemalloc'],
                            correctAnswer: 'gc'
                        }
                    ]
                });
                setTimeLeft(45 * 60);
                setTestLoading(false);
                return;
            }

            try {
                const res = await api.get(`/tests/${id}`);
                if (res.data.success) {
                    const testData = res.data.data;
                    setTest(testData);
                    setTimeLeft((testData.duration || 60) * 60);

                    // Set initial code for first question
                    const firstQ = testData.questions?.[0];
                    if (firstQ && firstQ.type?.toUpperCase() !== 'MCQ') {
                        const stub = firstQ.starterCode?.[language] || '// Write your code here\n';
                        setCode(stub);
                    }

                    // Initialize or resume submission session on backend
                    try {
                        const startRes = await api.post(`/submissions/${id}/start`);
                        if (startRes.data.success && startRes.data.data?._id) {
                            setSubmissionId(startRes.data.data._id);
                        }
                    } catch (startErr) {
                        const msg = startErr.response?.data?.msg;
                        if (startErr.response?.status === 403 && msg) {
                            setTestError(msg);
                        }
                    }
                }
            } catch (err) {
                setTestError(err.response?.data?.msg || 'Failed to load test details.');
            } finally {
                setTestLoading(false);
            }
        };

        fetchTest();
    }, [id]);

    // Timer Interval (active only once consent accepted)
    useEffect(() => {
        if (!hasAgreedConsent || timeLeft === null || timeLeft <= 0) return;
        timerRef.current = setInterval(() => {
            setTimeLeft(prev => {
                if (prev <= 1) {
                    clearInterval(timerRef.current);
                    doSubmit(true);
                    return 0;
                }
                return prev - 1;
            });
        }, 1000);
        return () => clearInterval(timerRef.current);
    }, [hasAgreedConsent, timeLeft]);

    // Active Proctoring & Anti-Cheat Listeners
    useEffect(() => {
        if (!hasAgreedConsent) return;

        // 1. Fullscreen changes
        const handleFullscreenChange = () => {
            const isFull = !!(
                document.fullscreenElement ||
                document.webkitFullscreenElement ||
                document.mozFullScreenElement
            );
            setIsFullscreen(isFull);
            if (!isFull) {
                logViolation('FULLSCREEN_EXIT', 'Fullscreen exited! Please return to fullscreen immediately.');
            }
        };

        // 2. Visibility / Tab switch
        const handleVisibilityChange = () => {
            if (document.hidden) {
                setIsFocused(false);
                logViolation('TAB_SWITCH', 'Switched browser tab or window minimized.');
            } else {
                setIsFocused(true);
            }
        };

        // 3. Window blur / focus
        const handleWindowBlur = () => {
            setIsFocused(false);
            logViolation('WINDOW_BLUR', 'Window focus lost.');
        };
        const handleWindowFocus = () => {
            setIsFocused(true);
        };

        // 4. Copy attempt
        const handleCopy = (e) => {
            e.preventDefault();
            logViolation('COPY_ATTEMPT', 'Copying text or content is strictly prohibited.');
        };

        // 5. Cut attempt
        const handleCut = (e) => {
            e.preventDefault();
            logViolation('CUT_ATTEMPT', 'Cut operations are disabled during the exam.');
        };

        // 6. Paste attempt
        const handlePaste = (e) => {
            e.preventDefault();
            logViolation('PASTE_ATTEMPT', 'Pasting external content into the exam is blocked.');
        };

        // 7. Right-click context menu
        const handleContextMenu = (e) => {
            e.preventDefault();
            logViolation('RIGHT_CLICK', 'Right-click context menu is disabled.');
        };

        // 8. Keydown: PrintScreen, Win+Shift+S, F12, DevTools
        const handleKeyDown = (e) => {
            // Block PrintScreen
            if (e.key === 'PrintScreen') {
                e.preventDefault();
                try { navigator.clipboard?.writeText?.(''); } catch (_) { }
                logViolation('SCREENSHOT_ATTEMPT', 'PrintScreen key pressed! Screenshots are strictly forbidden.');
                return;
            }

            // Block Windows Snipping Tool (Win/Cmd + Shift + S / 3 / 4)
            if ((e.metaKey || e.ctrlKey) && e.shiftKey && (e.key === 'S' || e.key === 's' || e.key === '4' || e.key === '3')) {
                e.preventDefault();
                logViolation('SCREENSHOT_ATTEMPT', 'Screen capture key combination detected.');
                return;
            }

            // Block F12, Ctrl+Shift+I, Ctrl+Shift+J, Ctrl+Shift+C, Ctrl+U
            if (
                e.key === 'F12' ||
                (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'i' || e.key === 'J' || e.key === 'j' || e.key === 'C' || e.key === 'c')) ||
                (e.ctrlKey && (e.key === 'u' || e.key === 'U'))
            ) {
                e.preventDefault();
                logViolation('DEVTOOLS_ATTEMPT', 'Developer tools and source inspection are prohibited.');
                return;
            }
        };

        document.addEventListener('fullscreenchange', handleFullscreenChange);
        document.addEventListener('webkitfullscreenchange', handleFullscreenChange);
        document.addEventListener('visibilitychange', handleVisibilityChange);
        window.addEventListener('blur', handleWindowBlur);
        window.addEventListener('focus', handleWindowFocus);
        document.addEventListener('copy', handleCopy);
        document.addEventListener('cut', handleCut);
        document.addEventListener('paste', handlePaste);
        document.addEventListener('contextmenu', handleContextMenu);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
            document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            window.removeEventListener('blur', handleWindowBlur);
            window.removeEventListener('focus', handleWindowFocus);
            document.removeEventListener('copy', handleCopy);
            document.removeEventListener('cut', handleCut);
            document.removeEventListener('paste', handlePaste);
            document.removeEventListener('contextmenu', handleContextMenu);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [hasAgreedConsent, logViolation]);

    // Format seconds to mm:ss
    const formatTime = (secs) => {
        const m = Math.floor(secs / 60);
        const s = secs % 60;
        return `${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
    };

    const currentQuestion = test?.questions?.[currentQIndex];

    const enterFullscreen = () => {
        if (document.documentElement.requestFullscreen) {
            document.documentElement.requestFullscreen().catch(() => { });
        }
        setIsFullscreen(true);
    };

    const switchQuestion = (index) => {
        if (!test?.questions || !test.questions[index]) return;
        setCurrentQIndex(index);
        const nextQ = test.questions[index];
        if (nextQ.type?.toUpperCase() !== 'MCQ') {
            const saved = answers[nextQ._id];
            const savedCode = saved?.code ?? (typeof saved === 'string' ? saved : null);
            const defaultCode = nextQ.starterCode?.[language] || '// Write your code here\n';
            setCode(savedCode || defaultCode);
        }
    };

    const handleCodeChange = (newCode) => {
        setCode(newCode);
        if (currentQuestion) {
            setAnswers(prev => ({
                ...prev,
                [currentQuestion._id]: { language, code: newCode }
            }));
        }
    };

    const handleMCQAnswer = (selectedOpt) => {
        if (!currentQuestion) return;
        setAnswers(prev => ({
            ...prev,
            [currentQuestion._id]: selectedOpt
        }));
    };

    const toggleMarkForReview = () => {
        if (!currentQuestion) return;
        setMarkedForReview(prev => ({
            ...prev,
            [currentQuestion._id]: !prev[currentQuestion._id]
        }));
    };

    // Run Code against Sample Test Cases via Judge0 Interactive Terminal
    const handleRun = async () => {
        if (!currentQuestion) return;
        setIsRunning(true);
        setRunResult(null);
        setOutputTab('result');

        const sampleCases = (currentQuestion.testCases || []).filter(tc => !tc.isHidden);
        const inputData = sampleCases[0]?.input || '';
        try {
            await examTerminalRef.current?.run({
                source_code: code,
                language,
                stdin: inputData,
            });
        } finally {
            setIsRunning(false);
        }
    };

    // Submit Code for Secure Graded Test Case Evaluation
    const handleSubmitCode = async () => {
        if (!currentQuestion) return;
        setIsSubmittingCode(true);
        setSubmitResult(null);
        setOutputTab('submission');

        try {
            const res = await runTestCasesOnJudge0({
                source_code: code,
                language,
                questionId: currentQuestion._id,
                test_cases: currentQuestion.testCases || [],
            });

            if (res.success) {
                setSubmitResult(res.data);
            } else {
                setSubmitResult({ error: res.msg || 'Test case evaluation failed.' });
            }
        } catch (err) {
            console.error('Testcase submission error:', err);
            setSubmitResult({ error: err.response?.data?.msg || err.message });
        } finally {
            setIsSubmittingCode(false);
        }
    };

    // Final Exam Submission
    const doSubmit = async (auto = false) => {
        setSubmitLoading(true);
        try {
            if (id && id !== 'mock') {
                // Ensure active coding editor content is included
                const mergedAnswers = { ...answers };
                if (currentQuestion && currentQuestion.type?.toUpperCase() !== 'MCQ') {
                    mergedAnswers[currentQuestion._id] = { language, code };
                }

                const formattedAnswers = Object.entries(mergedAnswers).map(([questionId, answerData]) => ({
                    questionId,
                    answerData
                }));

                let activeSubId = submissionId;
                if (!activeSubId) {
                    const startRes = await api.post(`/submissions/${id}/start`);
                    if (startRes.data.success && startRes.data.data?._id) {
                        activeSubId = startRes.data.data._id;
                        setSubmissionId(activeSubId);
                    }
                }

                const res = activeSubId
                    ? await api.post(`/submissions/${id}/submit/${activeSubId}`, {
                        answers: formattedAnswers,
                        isAutoSubmitted: auto,
                        securityLog
                    })
                    : await api.post('/submissions', {
                        testId: id,
                        answers: formattedAnswers,
                        isAutoSubmitted: auto,
                        securityLog
                    });

                if (res.data.success) {
                    setSubmissionResult(res.data.data || { totalMarks: 0 });
                    if (document.fullscreenElement) {
                        document.exitFullscreen().catch(() => { });
                    }
                } else {
                    showViolationAlert(res.data.msg || 'Failed to submit exam. Please try again.');
                }
            } else {
                setSubmissionResult({ totalMarks: 30, percentile: 95, rank: 2 });
                if (document.fullscreenElement) {
                    document.exitFullscreen().catch(() => { });
                }
            }
        } catch (err) {
            console.error('Final submission error:', err);
            showViolationAlert(err.response?.data?.msg || 'Submission failed. Please check your connection and try again.');
        } finally {
            setSubmitLoading(false);
        }
    };

    const handleEditorDidMount = () => { };

    // ── Mobile / Tablet Exam Restriction ─────────────────────────────────────
    if (!isDesktop) {
        return (
            <div className="min-h-screen flex items-center justify-center p-4 relative" style={{ backgroundColor: 'var(--bg-page)' }}>
                <div className="absolute top-4 right-4"><ThemeToggle /></div>
                <div className="max-w-md w-full th-card rounded-3xl p-4 sm:p-5 text-center space-y-5">
                    <div
                        className="w-16 h-16 rounded-2xl border flex items-center justify-center mx-auto"
                        style={{ backgroundColor: 'var(--accent-blue-dim)', borderColor: 'var(--border-subtle)', color: 'var(--color-primary)' }}
                    >
                        <Laptop size={30} />
                    </div>
                    <div className="space-y-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-[11px] font-bold uppercase tracking-wider">
                            Laptop / Desktop Required
                        </span>
                        <h2 className="text-xl font-bold" style={{ color: 'var(--text-heading)', fontFamily: 'var(--font-heading)' }}>
                            Exams Only Open on Laptop
                        </h2>
                        <p className="text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                            Proctored examinations are not allowed on mobile phones or tablets. Please switch to a laptop or desktop computer to take this exam.
                        </p>
                    </div>
                    <button
                        onClick={() => navigate('/student')}
                        className="th-btn-primary w-full py-3 rounded-xl font-semibold text-xs cursor-pointer"
                    >
                        Back to Student Dashboard
                    </button>
                </div>
            </div>
        );
    }

    // ── Submission Complete View ──────────────────────────────────────────────
    if (submissionResult) {
        return (
            <div className="min-h-screen flex items-center justify-center p-6 relative" style={{ backgroundColor: 'var(--bg-page)' }}>
                <div className="absolute top-4 right-4"><ThemeToggle /></div>
                <div className="max-w-md w-full th-card rounded-3xl p-5 text-center space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30 flex items-center justify-center mx-auto">
                        <CheckCircle2 size={32} />
                    </div>
                    <div>
                        <h2 className="text-2xl font-bold" style={{ color: 'var(--text-heading)', fontFamily: 'var(--font-heading)' }}>
                            Exam Submitted!
                        </h2>
                        <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                            Your responses have been recorded and evaluated.
                        </p>
                    </div>

                    <div
                        className="grid grid-cols-1 sm:grid-cols-3 gap-3 p-4 rounded-2xl border text-center"
                        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                    >
                        <div>
                            <span className="text-[11px] font-semibold block uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>Score</span>
                            <span className="text-xl font-bold mt-0.5 block" style={{ color: 'var(--text-heading)' }}>{submissionResult.totalMarks || 30} pts</span>
                        </div>
                        <div>
                            <span className="text-[11px] font-semibold block uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>Percentile</span>
                            <span className="text-xl font-bold text-emerald-600 dark:text-emerald-300 mt-0.5 block">{submissionResult.percentile || 95}%</span>
                        </div>
                        <div>
                            <span className="text-[11px] font-semibold block uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>Rank</span>
                            <span className="text-xl font-bold text-amber-600 dark:text-amber-300 mt-0.5 block">#{submissionResult.rank || 1}</span>
                        </div>
                    </div>

                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                        You answered {Object.keys(answers).length} of {test?.questions?.length || 0} questions.
                    </p>

                    <button
                        onClick={() => navigate('/student')}
                        className="th-btn-primary w-full py-3 rounded-xl font-semibold text-sm cursor-pointer"
                    >
                        Return to Student Dashboard
                    </button>
                </div>
            </div>
        );
    }

    if (testLoading) {
        return (
            <div className="h-screen flex items-center justify-center" style={{ backgroundColor: 'var(--bg-page)' }}>
                <div className="text-center space-y-3">
                    <div
                        className="w-10 h-10 border-3 border-t-transparent rounded-full animate-spin mx-auto"
                        style={{ borderColor: 'var(--color-primary)', borderTopColor: 'transparent' }}
                    />
                    <p className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                        Initializing Exam Session...
                    </p>
                </div>
            </div>
        );
    }

    if (testError) {
        return (
            <div className="h-screen flex items-center justify-center p-4 relative" style={{ backgroundColor: 'var(--bg-page)' }}>
                <div className="absolute top-4 right-4"><ThemeToggle /></div>
                <div className="max-w-md w-full th-card rounded-3xl p-5 border-rose-500/30 text-center space-y-4">
                    <div className="w-14 h-14 rounded-2xl bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30 flex items-center justify-center mx-auto">
                        <AlertTriangle size={28} />
                    </div>
                    <h2 className="text-xl font-bold" style={{ color: 'var(--text-heading)', fontFamily: 'var(--font-heading)' }}>
                        Unable to Load Exam
                    </h2>
                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>{testError}</p>
                    <button
                        onClick={() => navigate('/student/exams')}
                        className="th-btn-primary w-full py-2.5 rounded-xl text-xs font-semibold cursor-pointer inline-flex items-center justify-center gap-1.5"
                    >
                        <ArrowLeft size={14} /> Back to Exam Selection
                    </button>
                </div>
            </div>
        );
    }

    const warningCount = securityLog.length;
    const isMock = !id || id === 'mock';
    const questions = test?.questions || [];

    return (
        <div
            className="h-screen w-screen flex flex-col overflow-hidden select-none"
            style={{ backgroundColor: 'var(--bg-page)', color: 'var(--text-body)' }}
        >

            {/* Pre-Exam Consent & Proctoring Setup Modal */}
            {!hasAgreedConsent && (
                <div className="fixed inset-0 z-[120] flex items-center justify-center bg-[#111B24]/80 backdrop-blur-md p-4">
                    <div className="th-card rounded-3xl shadow-2xl p-6 sm:p-5 max-w-lg w-full space-y-5 animate-fadeInUp">
                        <div className="flex items-center justify-between gap-3">
                            <div className="flex items-center gap-3">
                                <div
                                    className="w-12 h-12 rounded-2xl border flex items-center justify-center shrink-0"
                                    style={{ backgroundColor: 'var(--accent-blue-dim)', borderColor: 'var(--border-subtle)', color: 'var(--color-primary)' }}
                                >
                                    <Shield className="w-6 h-6" />
                                </div>
                                <div>
                                    <h2 className="text-lg font-bold tracking-tight" style={{ color: 'var(--text-heading)', fontFamily: 'var(--font-heading)' }}>
                                        Proctored Examination Mode
                                    </h2>
                                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                                        Security monitoring and academic integrity protocols
                                    </p>
                                </div>
                            </div>
                            <ThemeToggle />
                        </div>

                        <div
                            className="space-y-2.5 text-xs p-4 rounded-2xl border"
                            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-body)' }}
                        >
                            <div className="flex items-start gap-2.5">
                                <span className="font-bold shrink-0" style={{ color: 'var(--color-primary)' }}>•</span>
                                <span><strong>Fullscreen Enforcement:</strong> Fullscreen mode is required. Exiting fullscreen halts testing and logs an infraction.</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <span className="font-bold shrink-0" style={{ color: 'var(--color-primary)' }}>•</span>
                                <span><strong>Clipboard Blocked:</strong> Copy, cut, and paste operations are intercepted and disabled.</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <span className="font-bold shrink-0" style={{ color: 'var(--color-primary)' }}>•</span>
                                <span><strong>Screenshot Protection:</strong> PrintScreen and screen capture hotkeys are blocked.</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <span className="font-bold shrink-0" style={{ color: 'var(--color-primary)' }}>•</span>
                                <span><strong>Context Menu Disabled:</strong> Right-click is blocked inside the exam window.</span>
                            </div>
                            <div className="flex items-start gap-2.5">
                                <span className="font-bold shrink-0" style={{ color: 'var(--color-primary)' }}>•</span>
                                <span><strong>Tab & Focus Tracking:</strong> Switching tabs or backgrounding this window is recorded.</span>
                            </div>
                        </div>

                        <div className="flex items-center justify-between pt-2 gap-3">
                            <button
                                onClick={() => navigate('/student/exams')}
                                className="th-btn-outline px-4 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                            >
                                Cancel & Exit
                            </button>
                            <button
                                onClick={() => {
                                    setHasAgreedConsent(true);
                                    enterFullscreen();
                                }}
                                className="th-btn-primary px-6 py-2.5 rounded-xl text-xs font-semibold flex items-center gap-2 cursor-pointer"
                            >
                                <Play className="w-3.5 h-3.5 fill-current" />
                                <span>Enter Fullscreen & Start Exam</span>
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Fullscreen Violation Lock Barrier */}
            {hasAgreedConsent && !isFullscreen && !submissionResult && (
                <div className="fixed inset-0 z-[105] bg-[#111B24]/92 backdrop-blur-md flex items-center justify-center p-6 text-center">
                    <div className="th-card rounded-3xl p-5 max-w-md w-full shadow-2xl border-rose-500/35 space-y-5 animate-fadeInUp">
                        <div className="w-16 h-16 rounded-2xl bg-rose-500/15 text-rose-600 dark:text-rose-300 border border-rose-500/30 flex items-center justify-center mx-auto">
                            <AlertTriangle className="w-8 h-8" />
                        </div>
                        <div>
                            <h3 className="text-xl font-bold" style={{ color: 'var(--text-heading)', fontFamily: 'var(--font-heading)' }}>
                                Fullscreen Exited
                            </h3>
                            <p className="text-xs mt-2 leading-relaxed" style={{ color: 'var(--text-secondary)' }}>
                                Security violation recorded. Examination rules require you to remain in full-screen mode at all times.
                            </p>
                        </div>
                        <div className="p-3 bg-rose-500/10 rounded-xl border border-rose-500/30 text-xs text-rose-700 dark:text-rose-300 font-semibold">
                            Total Security Warnings: {warningCount}
                        </div>
                        <button
                            onClick={enterFullscreen}
                            className="th-btn-primary w-full py-3 rounded-xl font-semibold text-xs cursor-pointer flex items-center justify-center gap-2"
                        >
                            <span>Re-Enter Fullscreen to Resume Exam</span>
                            <ArrowRight className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            )}

            {/* Window Focus Loss Barrier */}
            {hasAgreedConsent && isFullscreen && !isFocused && !submissionResult && (
                <div className="fixed inset-0 z-[104] bg-[#111B24]/80 backdrop-blur-md flex items-center justify-center p-6 text-center">
                    <div className="th-card rounded-3xl p-5 max-w-sm w-full shadow-2xl border-amber-500/35 space-y-4">
                        <div className="w-14 h-14 rounded-2xl bg-amber-500/15 text-amber-600 dark:text-amber-300 border border-amber-500/30 flex items-center justify-center mx-auto">
                            <Shield className="w-7 h-7" />
                        </div>
                        <h3 className="text-base font-bold" style={{ color: 'var(--text-heading)', fontFamily: 'var(--font-heading)' }}>
                            Exam Window Lost Focus
                        </h3>
                        <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                            Tab switch or window blur detected. Click anywhere to return to the active exam session.
                        </p>
                    </div>
                </div>
            )}

            {/* Real-time Floating Violation Alert Toast */}
            {activeViolationToast && (
                <div className="fixed top-20 right-6 z-[130] bg-rose-600 text-white px-4 py-3 rounded-2xl shadow-2xl flex items-center gap-3 border border-rose-400/50 animate-fadeInUp max-w-md">
                    <AlertTriangle className="w-5 h-5 shrink-0" />
                    <div className="text-xs font-semibold leading-tight">
                        <strong className="block text-rose-100 font-bold uppercase text-[10px]">Proctoring Security Alert</strong>
                        {activeViolationToast}
                    </div>
                </div>
            )}

            {/* Submit Confirmation Modal */}
            {showSubmitModal && (
                <div className="fixed inset-0 z-[110] flex items-center justify-center bg-[#111B24]/60 backdrop-blur-sm p-4">
                    <div className="th-card rounded-3xl shadow-2xl p-5 max-w-sm w-full text-center space-y-4">
                        <div
                            className="w-16 h-16 rounded-2xl flex items-center justify-center mx-auto border"
                            style={{ backgroundColor: 'var(--accent-blue-dim)', borderColor: 'var(--border-subtle)', color: 'var(--color-primary)' }}
                        >
                            <Award size={32} />
                        </div>
                        <h3 className="text-xl font-bold" style={{ color: 'var(--text-heading)', fontFamily: 'var(--font-heading)' }}>
                            Submit Exam?
                        </h3>
                        <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                            Are you sure you want to finalize your exam submission? This action cannot be reversed.
                        </p>
                        <div className="flex gap-3 pt-2">
                            <button
                                onClick={() => setShowSubmitModal(false)}
                                className="th-btn-outline flex-1 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                            >
                                Review Answers
                            </button>
                            <button
                                onClick={() => { setShowSubmitModal(false); doSubmit(false); }}
                                className="th-btn-primary flex-1 py-2.5 rounded-xl text-xs font-semibold cursor-pointer"
                            >
                                Confirm Submit
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* Header */}
            <header
                className="h-16 px-3 sm:px-6 flex justify-between items-center gap-2 z-10 shrink-0 border-b backdrop-blur-md"
                style={{ backgroundColor: 'var(--bg-header)', borderColor: 'var(--border-subtle)' }}
            >
                <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
                    <div
                        className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center p-1 border shrink-0"
                        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                    >
                        <img src={companyLogo} alt="HiGen Labs" className="w-full h-full object-contain" />
                    </div>
                    <div className="min-w-0">
                        <h1 className="text-xs sm:text-sm font-bold leading-tight truncate" style={{ color: 'var(--text-heading)', fontFamily: 'var(--font-heading)' }}>
                            {isMock ? 'Sandbox Environment' : (test?.title || 'Exam Session')}
                        </h1>
                        <span className="hidden sm:block text-[11px] font-medium" style={{ color: 'var(--text-secondary)' }}>
                            HiGen Labs Exam Engine
                        </span>
                    </div>
                </div>

                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    {timeLeft !== null && (
                        <div
                            className={`flex items-center gap-1.5 sm:gap-2 px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-mono font-bold border ${timeLeft < 300
                                ? 'bg-rose-500/12 text-rose-600 dark:text-rose-300 border-rose-500/30'
                                : ''
                                }`}
                            style={timeLeft >= 300 ? {
                                backgroundColor: 'var(--accent-blue-dim)',
                                color: 'var(--text-heading)',
                                borderColor: 'var(--border-subtle)'
                            } : undefined}
                        >
                            <Clock size={14} />
                            <span>{formatTime(timeLeft)}</span>
                        </div>
                    )}

                    <div className="hidden sm:flex items-center text-xs">
                        <span
                            className={`px-3 py-1.5 rounded-xl font-semibold flex items-center gap-1.5 border ${warningCount > 0
                                ? 'bg-rose-500/12 text-rose-600 dark:text-rose-300 border-rose-500/30'
                                : 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                                }`}
                        >
                            <Shield size={13} />
                            {warningCount > 0 ? `${warningCount} Warning(s)` : 'Proctored Secure'}
                        </span>
                    </div>

                    <ThemeToggle />

                    <button
                        onClick={() => setShowSubmitModal(true)}
                        className="th-btn-primary px-3 sm:px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap"
                    >
                        Submit Exam
                    </button>
                </div>
            </header>

            {/* Main Workspace */}
            <main className="flex-1 overflow-hidden">
                {currentQuestion?.type?.toUpperCase() === 'MCQ' ? (
                    /* Centered Single-Column Layout for MCQ Questions */
                    <div className="h-full w-full flex flex-col overflow-hidden" style={{ backgroundColor: 'var(--bg-page)' }}>
                        {/* Question Navigator */}
                        {questions.length > 1 && (
                            <div
                                className="p-3 border-b shrink-0 flex justify-center"
                                style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                            >
                                <div className="flex flex-wrap gap-2 max-w-3xl w-full">
                                    {questions.map((q, i) => {
                                        const isActive = i === currentQIndex;
                                        const isAnswered = Boolean(answers[q._id]);
                                        return (
                                            <button
                                                key={q._id}
                                                onClick={() => switchQuestion(i)}
                                                className={`w-9 h-9 rounded-xl text-xs font-bold transition-all flex items-center justify-center relative cursor-pointer border ${isActive
                                                    ? 'th-btn-primary border-transparent shadow-sm'
                                                    : isAnswered
                                                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35'
                                                        : 'th-btn-outline'
                                                    }`}
                                            >
                                                {i + 1}
                                                {markedForReview[q._id] && (
                                                    <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 rounded-full border border-white dark:border-[#111B24]" />
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>
                            </div>
                        )}

                        {/* Content Area */}
                        <div className="flex-1 overflow-y-auto p-3 sm:p-6 md:p-10 flex justify-center">
                            <div className="max-w-3xl w-full th-card p-5 sm:p-5 rounded-3xl space-y-4 h-fit">
                                {currentQuestion ? (
                                    <>
                                        <div
                                            className="flex flex-wrap justify-between items-start gap-3 sm:gap-4 pb-4 border-b"
                                            style={{ borderColor: 'var(--border-subtle)' }}
                                        >
                                            <div>
                                                <h2 className="text-xl font-bold flex gap-2" style={{ color: 'var(--text-heading)', fontFamily: 'var(--font-heading)' }}>
                                                    <span style={{ color: 'var(--color-secondary)' }}>{currentQIndex + 1}.</span>
                                                    {currentQuestion.title}
                                                </h2>
                                                <div className="flex gap-2 mt-2">
                                                    {currentQuestion.difficulty && (
                                                        <span
                                                            className="text-[11px] px-2.5 py-0.5 rounded-full font-semibold uppercase border"
                                                            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                                                        >
                                                            {currentQuestion.difficulty}
                                                        </span>
                                                    )}
                                                    {currentQuestion.marks && (
                                                        <span
                                                            className="text-[11px] px-2.5 py-0.5 rounded-full font-semibold border"
                                                            style={{ backgroundColor: 'var(--accent-blue-dim)', borderColor: 'var(--border-subtle)', color: 'var(--text-heading)' }}
                                                        >
                                                            {currentQuestion.marks} Marks
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <button
                                                onClick={toggleMarkForReview}
                                                className={`text-xs px-3.5 py-1.5 rounded-xl font-semibold transition-all cursor-pointer border ${markedForReview[currentQuestion._id]
                                                    ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35'
                                                    : 'th-btn-outline'
                                                    }`}
                                            >
                                                {markedForReview[currentQuestion._id] ? 'Marked for Review' : 'Mark for Review'}
                                            </button>
                                        </div>

                                        <div className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: 'var(--text-body)' }}>
                                            {currentQuestion.description}
                                        </div>

                                        {/* Options */}
                                        {currentQuestion.options?.length > 0 && (
                                            <div className="space-y-3 pt-2">
                                                {currentQuestion.options.map((opt, oi) => {
                                                    const isSelected = answers[currentQuestion._id] === opt;
                                                    return (
                                                        <label
                                                            key={oi}
                                                            className="flex items-center p-4 rounded-2xl border cursor-pointer transition-all"
                                                            style={isSelected ? {
                                                                backgroundColor: 'var(--accent-blue-dim)',
                                                                borderColor: 'var(--color-primary)',
                                                                color: 'var(--text-heading)',
                                                                fontWeight: 600
                                                            } : {
                                                                backgroundColor: 'var(--bg-elevated)',
                                                                borderColor: 'var(--border-subtle)',
                                                                color: 'var(--text-body)'
                                                            }}
                                                        >
                                                            <input
                                                                type="radio"
                                                                name={`mcq_${currentQuestion._id}`}
                                                                checked={isSelected}
                                                                onChange={() => handleMCQAnswer(opt)}
                                                                className="w-4 h-4 accent-[var(--primary)]"
                                                            />
                                                            <span className="ml-3 text-sm">{opt}</span>
                                                        </label>
                                                    );
                                                })}
                                            </div>
                                        )}
                                    </>
                                ) : (
                                    <div className="text-center py-5" style={{ color: 'var(--text-secondary)' }}>
                                        No question selected
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Nav Buttons */}
                        <div
                            className="p-4 border-t flex justify-center shrink-0"
                            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                        >
                            <div className="max-w-3xl w-full flex justify-between">
                                <button
                                    onClick={() => switchQuestion(Math.max(0, currentQIndex - 1))}
                                    disabled={currentQIndex === 0}
                                    className="th-btn-outline inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold rounded-xl disabled:opacity-40 cursor-pointer"
                                >
                                    <ArrowLeft size={14} /> Previous
                                </button>
                                <button
                                    onClick={() => switchQuestion(Math.min(questions.length - 1, currentQIndex + 1))}
                                    disabled={currentQIndex === questions.length - 1}
                                    className="th-btn-primary inline-flex items-center gap-1.5 px-5 py-2 text-xs font-semibold rounded-xl disabled:opacity-40 cursor-pointer"
                                >
                                    Next Question <ArrowRight size={14} />
                                </button>
                            </div>
                        </div>
                    </div>
                ) : (() => {
                    const problemPane = (
                        <div
                            className="h-full flex flex-col overflow-hidden lg:border-r"
                            style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)' }}
                        >
                            {/* Question Navigator */}
                            {questions.length > 1 && (
                                <div
                                    className="p-3 border-b shrink-0"
                                    style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                                >
                                    <div className="flex flex-wrap gap-1.5">
                                        {questions.map((q, i) => {
                                            const isActive = i === currentQIndex;
                                            const isAnswered = Boolean(answers[q._id]);
                                            return (
                                                <button
                                                    key={q._id}
                                                    onClick={() => switchQuestion(i)}
                                                    className={`w-8 h-8 rounded-xl text-xs font-bold transition-all flex items-center justify-center relative cursor-pointer border ${isActive
                                                        ? 'th-btn-primary border-transparent shadow-sm'
                                                        : isAnswered
                                                            ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/35'
                                                            : 'th-btn-outline'
                                                        }`}
                                                >
                                                    {i + 1}
                                                    {markedForReview[q._id] && (
                                                        <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-amber-500 rounded-full border border-white dark:border-[#111B24]" />
                                                    )}
                                                </button>
                                            );
                                        })}
                                    </div>
                                </div>
                            )}

                            {/* Content */}
                            <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-5" style={{ backgroundColor: 'var(--bg-surface)' }}>
                                {currentQuestion ? (
                                    <>
                                        <div
                                            className="flex flex-wrap justify-between items-start gap-3 pb-3 border-b"
                                            style={{ borderColor: 'var(--border-subtle)' }}
                                        >
                                            <div>
                                                <h2 className="text-base sm:text-lg font-bold flex gap-2" style={{ color: 'var(--text-heading)', fontFamily: 'var(--font-heading)' }}>
                                                    <span style={{ color: 'var(--color-secondary)' }}>{currentQIndex + 1}.</span>
                                                    {currentQuestion.title}
                                                </h2>
                                                <div className="flex flex-wrap gap-2 mt-2">
                                                    {currentQuestion.difficulty && (
                                                        <span
                                                            className="text-[10px] px-2.5 py-0.5 rounded-full font-semibold uppercase border"
                                                            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-secondary)' }}
                                                        >
                                                            {currentQuestion.difficulty}
                                                        </span>
                                                    )}
                                                    {currentQuestion.marks && (
                                                        <span
                                                            className="text-[10px] px-2.5 py-0.5 rounded-full font-semibold border"
                                                            style={{ backgroundColor: 'var(--accent-blue-dim)', borderColor: 'var(--border-subtle)', color: 'var(--text-heading)' }}
                                                        >
                                                            {currentQuestion.marks} Marks
                                                        </span>
                                                    )}
                                                </div>
                                            </div>
                                            <button
                                                onClick={toggleMarkForReview}
                                                className={`text-xs px-3 py-1.5 rounded-xl font-semibold transition-all cursor-pointer border ${markedForReview[currentQuestion._id]
                                                    ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/35'
                                                    : 'th-btn-outline'
                                                    }`}
                                            >
                                                {markedForReview[currentQuestion._id] ? 'Marked' : 'Mark'}
                                            </button>
                                        </div>

                                        <div className="text-sm leading-relaxed whitespace-pre-wrap" style={{ color: 'var(--text-body)' }}>
                                            {currentQuestion.description}
                                        </div>

                                        {/* Sample Cases */}
                                        <div className="pt-4 border-t" style={{ borderColor: 'var(--border-subtle)' }}>
                                            <h4 className="font-bold text-xs uppercase tracking-wider mb-3" style={{ color: 'var(--text-secondary)' }}>
                                                Sample Test Cases
                                            </h4>
                                            <div className="space-y-3">
                                                {(currentQuestion.testCases || []).filter(tc => !tc.isHidden).map((tc, i) => (
                                                    <div
                                                        key={i}
                                                        className="p-3.5 rounded-xl border font-mono text-xs space-y-2.5"
                                                        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                                                    >
                                                        <div>
                                                            <span className="text-[10px] font-bold uppercase block mb-1" style={{ color: 'var(--text-secondary)' }}>Input</span>
                                                            <div
                                                                className="p-2.5 rounded-lg border overflow-x-auto"
                                                                style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)', color: 'var(--text-heading)' }}
                                                            >
                                                                {tc.input}
                                                            </div>
                                                        </div>
                                                        <div>
                                                            <span className="text-[10px] font-bold uppercase block mb-1" style={{ color: 'var(--text-secondary)' }}>Expected Output</span>
                                                            <div
                                                                className="p-2.5 rounded-lg border overflow-x-auto"
                                                                style={{ backgroundColor: 'var(--bg-page)', borderColor: 'var(--border-subtle)', color: 'var(--text-heading)' }}
                                                            >
                                                                {tc.output}
                                                            </div>
                                                        </div>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </>
                                ) : (
                                    <div className="text-center py-5" style={{ color: 'var(--text-secondary)' }}>
                                        No question selected
                                    </div>
                                )}
                            </div>

                            {/* Nav Buttons */}
                            <div
                                className="p-3 sm:p-4 border-t flex justify-between shrink-0"
                                style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                            >
                                <button
                                    onClick={() => switchQuestion(Math.max(0, currentQIndex - 1))}
                                    disabled={currentQIndex === 0}
                                    className="th-btn-outline inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-xl disabled:opacity-40 cursor-pointer"
                                >
                                    <ArrowLeft size={13} /> Previous
                                </button>
                                <button
                                    onClick={() => switchQuestion(Math.min(questions.length - 1, currentQIndex + 1))}
                                    disabled={currentQIndex === questions.length - 1}
                                    className="th-btn-primary inline-flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold rounded-xl disabled:opacity-40 cursor-pointer"
                                >
                                    Next Question <ArrowRight size={13} />
                                </button>
                            </div>
                        </div>
                    );

                    const editorPane = (
                        <div className="h-full w-full flex flex-col min-w-0 min-h-0 overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)' }}>
                            <Split
                                sizes={[65, 35]}
                                minSize={[150, 100]}
                                direction="vertical"
                                gutterSize={8}
                                className="flex-1 flex flex-col w-full h-full min-w-0 min-h-0 overflow-hidden"
                            >
                                {/* Editor */}
                                <div className="flex flex-col min-h-0 min-w-0 w-full overflow-hidden" style={{ backgroundColor: 'var(--bg-elevated)' }}>
                                    <div
                                        className="h-11 border-b flex justify-between items-center px-3 sm:px-4 shrink-0 overflow-x-auto"
                                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                                    >
                                        <div className="flex gap-2">
                                            <select
                                                className="th-input text-xs px-2.5 sm:px-3 py-1.5 rounded-lg font-semibold outline-none cursor-pointer"
                                                value={language}
                                                onChange={e => handleLanguageChange(e.target.value)}
                                            >
                                                <option value="python">Python (3.12)</option>
                                                <option value="cpp">C++ (GCC 14)</option>
                                                <option value="java">Java (JDK 17)</option>
                                                <option value="javascript">JavaScript (Node 20)</option>
                                                <option value="c">C (GCC 14)</option>
                                            </select>
                                            <select
                                                className="th-input text-xs px-2.5 sm:px-3 py-1.5 rounded-lg font-semibold outline-none cursor-pointer"
                                                value={theme}
                                                onChange={e => setTheme(e.target.value)}
                                            >
                                                <option value="vs-dark">Dark Editor</option>
                                                <option value="light">Light Editor</option>
                                            </select>
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() => downloadTextFile(getDefaultFileName(language, 'exam_solution'), code)}
                                            disabled={!code}
                                            className="th-btn-outline text-xs font-semibold px-2.5 py-1.5 rounded-lg inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                                            title="Download source code file"
                                        >
                                            <Download size={13} />
                                            <span>Download Code</span>
                                        </button>
                                    </div>
                                    <div className="flex-1 w-full h-full min-h-0 min-w-0 relative">
                                        <CodeEditor code={code} setCode={handleCodeChange} language={language} theme={theme} onMount={handleEditorDidMount} />
                                    </div>
                                </div>

                                {/* Console */}
                                <div className="flex flex-col min-h-0 min-w-0 w-full border-t overflow-hidden" style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}>
                                    <div
                                        className="min-h-10 border-b flex flex-wrap justify-between items-center gap-2 px-3 sm:px-4 py-1.5 sm:py-0 shrink-0"
                                        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                                    >
                                        <div className="flex gap-3 sm:gap-4 h-full items-center">
                                            <button
                                                onClick={() => setOutputTab('result')}
                                                className="text-xs font-bold h-8 sm:h-10 border-b-2 px-1 cursor-pointer transition-colors"
                                                style={{
                                                    borderColor: outputTab === 'result' ? 'var(--color-primary)' : 'transparent',
                                                    color: outputTab === 'result' ? 'var(--text-heading)' : 'var(--text-secondary)'
                                                }}
                                            >
                                                Test Result
                                            </button>
                                            <button
                                                onClick={() => setOutputTab('submission')}
                                                className="text-xs font-bold h-8 sm:h-10 border-b-2 px-1 cursor-pointer transition-colors"
                                                style={{
                                                    borderColor: outputTab === 'submission' ? '#10b981' : 'transparent',
                                                    color: outputTab === 'submission' ? '#10b981' : 'var(--text-secondary)'
                                                }}
                                            >
                                                Submission
                                            </button>
                                        </div>
                                        <div className="flex gap-2">
                                            <button
                                                onClick={handleRun}
                                                disabled={isRunning || isSubmittingCode}
                                                className="th-btn-outline text-xs font-semibold px-2.5 sm:px-3 py-1.5 rounded-lg cursor-pointer"
                                            >
                                                {isRunning ? 'Running...' : 'Run Code'}
                                            </button>
                                            <button
                                                onClick={handleSubmitCode}
                                                disabled={isRunning || isSubmittingCode}
                                                className="th-btn-primary text-xs font-semibold px-3 sm:px-4 py-1.5 rounded-lg cursor-pointer"
                                            >
                                                {isSubmittingCode ? 'Judging...' : 'Submit Code'}
                                            </button>
                                        </div>
                                    </div>

                                    <div
                                        className="flex-1 overflow-y-auto p-3 sm:p-4 text-xs font-mono"
                                        style={{ backgroundColor: 'var(--bg)', color: 'var(--text)' }}
                                    >
                                        {outputTab === 'result' && (
                                            <InteractiveTerminal
                                                ref={examTerminalRef}
                                                title={`Sample Run (${language.toUpperCase()})`}
                                                onStateChange={(st) => {
                                                    setExamExecState(st);
                                                    setIsRunning(st === EXEC_STATES.LOADING || st === EXEC_STATES.RUNNING);
                                                }}
                                                minHeight="130px"
                                                maxHeight="220px"
                                            />
                                        )}
                                        {outputTab === 'submission' && (
                                            <>
                                                {!submitResult && !isSubmittingCode && <div className="text-[var(--muted)]">Click &ldquo;Submit Code&rdquo; to evaluate against all visible and hidden judge test cases.</div>}
                                                {isSubmittingCode && <div className="text-[var(--muted)]">Evaluating against all test cases on Judge0...</div>}
                                                {submitResult && !isSubmittingCode && (
                                                    submitResult.error ? (
                                                        <div className="text-[var(--error)]">{submitResult.error}</div>
                                                    ) : (
                                                        <div className="space-y-2.5">
                                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                                <span className={`font-bold ${submitResult.failedCount === 0 ? 'text-[var(--success)]' : 'text-[var(--warning)]'}`}>
                                                                    Cases Passed: {submitResult.passedCount || 0} / {submitResult.totalCases ?? submitResult.totalCount ?? 0}
                                                                </span>
                                                                {submitResult.maxMarks > 0 && (
                                                                    <span className="text-[var(--text)] font-bold">
                                                                        Score: {submitResult.scoreAwarded} / {submitResult.maxMarks}
                                                                    </span>
                                                                )}
                                                            </div>
                                                            {(submitResult.results || []).map((tcRes, idx) => (
                                                                <div key={idx} className="p-2.5 rounded-xl bg-[var(--surface)] border border-[var(--border)] flex flex-col gap-1">
                                                                    <div className="flex items-center justify-between">
                                                                        <span className={`font-bold ${tcRes.passed ? 'text-[var(--success)]' : 'text-[var(--error)]'}`}>
                                                                            Test Case #{idx + 1} {tcRes.isHidden ? '(Hidden)' : ''} — {tcRes.passed ? 'Passed' : (tcRes.statusDescription || 'Failed')}
                                                                        </span>
                                                                        <span className="text-[11px] text-[var(--muted)]">
                                                                            {tcRes.time ? `${tcRes.time}s` : ''} {tcRes.memory ? `• ${Math.round(tcRes.memory / 1024)} MB` : ''}
                                                                        </span>
                                                                    </div>
                                                                    {(tcRes.compileOutput || tcRes.stderr) && (
                                                                        <pre className="m-0 text-[11px] text-[var(--error)] whitespace-pre-wrap">
                                                                            {tcRes.compileOutput || tcRes.stderr}
                                                                        </pre>
                                                                    )}
                                                                </div>
                                                            ))}
                                                        </div>
                                                    )
                                                )}
                                            </>
                                        )}
                                    </div>
                                </div>
                            </Split>
                        </div>
                    );

                    if (isDesktop) {
                        return (
                            <Split
                                sizes={[45, 55]}
                                minSize={[300, 400]}
                                gutterSize={8}
                                className="flex h-full"
                            >
                                {problemPane}
                                {editorPane}
                            </Split>
                        );
                    }

                    return (
                        <div className="flex flex-col h-full overflow-hidden">
                            <div
                                className="flex border-b px-3 shrink-0"
                                style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                            >
                                <button
                                    type="button"
                                    onClick={() => setMobileCodingTab('problem')}
                                    className="flex-1 py-2.5 text-xs font-bold border-b-2 transition-colors cursor-pointer"
                                    style={{
                                        borderColor: mobileCodingTab === 'problem' ? 'var(--color-primary)' : 'transparent',
                                        color: mobileCodingTab === 'problem' ? 'var(--text-heading)' : 'var(--text-secondary)'
                                    }}
                                >
                                    Problem
                                </button>
                                <button
                                    type="button"
                                    onClick={() => setMobileCodingTab('code')}
                                    className="flex-1 py-2.5 text-xs font-bold border-b-2 transition-colors cursor-pointer"
                                    style={{
                                        borderColor: mobileCodingTab === 'code' ? 'var(--color-primary)' : 'transparent',
                                        color: mobileCodingTab === 'code' ? 'var(--text-heading)' : 'var(--text-secondary)'
                                    }}
                                >
                                    Code & Console
                                </button>
                            </div>
                            <div className="flex-1 min-h-0 overflow-hidden">
                                {mobileCodingTab === 'problem' ? problemPane : editorPane}
                            </div>
                        </div>
                    );
                })()}
            </main>
        </div>
    );
};

export default TestTaker;
