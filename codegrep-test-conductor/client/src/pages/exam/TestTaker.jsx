import React, { useState, useEffect, useCallback, useRef, useContext, useMemo } from 'react';
import Split from 'react-split';
import { useParams, useNavigate } from 'react-router-dom';
import api from '../../api/axios';
import { AuthContext } from '../../contexts/AuthContext';
import CodeEditor from '../../components/CodeEditor';
import InteractiveTerminal from '../../components/InteractiveTerminal';
import { EXEC_STATES, evaluateTestCases } from '../../services/judge0Client';
import ThemeToggle from '../../components/ui/ThemeToggle';
import { useTheme } from '../../contexts/ThemeContext';
import { detectVirtualMachine } from '../../utils/vmDetection';
import { COMPANY_LOGO_URL as companyLogo } from '../../utils/supabase/client';
import {
    EXAM_PHASES,
    SYNC_STATUS,
    TRAFFIC_CONFIG,
} from '../../exam/constants';
import {
    cacheExamPayload,
    clearExamLocalState,
    computeAnswerDelta,
    createInitialAttemptState,
    downloadExamBackup,
    getCachedExamPayload,
    hasUnsyncedChanges,
    loadAttemptState,
    saveAttemptStateSync,
} from '../../exam/storage/examStorage';
import ResumeExamScreen from '../../exam/components/ResumeExamScreen';
import {
    RecoveryScreen,
    SubmittingScreen,
} from '../../exam/components/SubmissionStatusScreens';
import {
    Clock,
    Shield,
    AlertTriangle,
    ArrowLeft,
    ArrowRight,
    Play,
    CheckCircle2,
    Award,
    Check,
    Laptop,
    Camera,
    Mic,
    Cloud,
    CloudOff,
    RefreshCw,
} from 'lucide-react';

const TestTaker = () => {
    const { id } = useParams();
    const examId = id || 'mock';
    const navigate = useNavigate();
    const { isDark } = useTheme();
    const { user } = useContext(AuthContext) || {};
    const studentId = user?._id || user?.id || 'guest_student';

    // ── Test state ──────────────────────────────────────────────────────────
    const [test, setTest] = useState(null);
    const [testLoading, setTestLoading] = useState(true);
    const [testError, setTestError] = useState(null);
    const [currentQIndex, setCurrentQIndex] = useState(0);
    const [answers, setAnswers] = useState({}); // { questionId: code | selectedOption }
    const [markedForReview, setMarkedForReview] = useState({}); // { questionId: boolean }
    const [attemptMeta, setAttemptMeta] = useState(null); // persisted metadata
    const [examPhase, setExamPhase] = useState(EXAM_PHASES.INSTRUCTIONS);
    const [syncedAnswers, setSyncedAnswers] = useState({});
    const [syncStatus, setSyncStatus] = useState(() =>
        typeof navigator !== 'undefined' && !navigator.onLine ? SYNC_STATUS.OFFLINE : SYNC_STATUS.SAVED_LOCALLY
    );
    const [inputsLocked, setInputsLocked] = useState(false);
    const [staggerDelaySec, setStaggerDelaySec] = useState(null);
    const [submitRetryState, setSubmitRetryState] = useState({
        isSubmitting: false,
        attempt: 0,
        maxAttempts: TRAFFIC_CONFIG.SUBMIT_RETRY_DELAYS_MS.length + 1,
        nextRetryInSec: null,
        lastError: null,
    });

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

    // Live refs so timer auto-submit / async callbacks never read stale state
    const answersRef = useRef(answers);
    const securityLogRef = useRef(securityLog);
    const codeRef = useRef(code);
    const languageRef = useRef(language);
    useEffect(() => { answersRef.current = answers; }, [answers]);
    useEffect(() => { securityLogRef.current = securityLog; }, [securityLog]);
    useEffect(() => { codeRef.current = code; }, [code]);
    useEffect(() => { languageRef.current = language; }, [language]);
    const [mediaStream, setMediaStream] = useState(null);
    const [mediaStatus, setMediaStatus] = useState('idle'); // 'idle' | 'active' | 'denied'
    const selfVideoRef = useRef(null);

    // Utilize browser Camera & Mic for live proctoring preview ONLY (no MediaRecorder, no saving/uploading)
    useEffect(() => {
        if (!hasAgreedConsent || examPhase !== EXAM_PHASES.WORKSPACE || submissionResult) {
            return undefined;
        }
        let cancelled = false;
        let activeStream = null;

        if (navigator.mediaDevices?.getUserMedia) {
            navigator.mediaDevices
                .getUserMedia({ video: true, audio: true })
                .then((stream) => {
                    if (cancelled) {
                        stream.getTracks().forEach((t) => t.stop());
                        return;
                    }
                    activeStream = stream;
                    setMediaStream(stream);
                    setMediaStatus('active');
                })
                .catch(() => {
                    if (!cancelled) setMediaStatus('denied');
                });
        } else {
            setMediaStatus('denied');
        }

        return () => {
            cancelled = true;
            if (activeStream) {
                activeStream.getTracks().forEach((t) => t.stop());
            }
            setMediaStream(null);
        };
    }, [hasAgreedConsent, examPhase, submissionResult]);

    useEffect(() => {
        if (selfVideoRef.current && mediaStream) {
            selfVideoRef.current.srcObject = mediaStream;
        }
    }, [mediaStream]);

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

    // Auto-persist answers, flags & securityLog locally on every change (zero backend calls)
    useEffect(() => {
        if (!attemptMeta || attemptMeta.phase === EXAM_PHASES.CONFIRMED) return;
        saveAttemptStateSync({
            ...attemptMeta,
            answers,
            flagged: markedForReview,
            securityLog,
            syncedAnswers,
            phase: examPhase,
            currentQuestionIndex: currentQIndex,
            submissionId,
        });
        if (typeof navigator !== 'undefined' && !navigator.onLine) {
            setSyncStatus(SYNC_STATUS.OFFLINE);
        } else if (hasUnsyncedChanges(answers, syncedAnswers)) {
            setSyncStatus(SYNC_STATUS.SAVED_LOCALLY);
        }
    }, [answers, markedForReview, securityLog, examPhase, currentQIndex, submissionId]);

    // Load Exam Data (Local-first cache; never re-fetch on refresh)
    useEffect(() => {
        let active = true;

        const fetchTest = async () => {
            try {
                let testData = await getCachedExamPayload(examId, studentId);
                let savedAttempt = await loadAttemptState(examId, studentId);

                if (!testData) {
                    if (examId === 'mock') {
                        testData = {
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
                        };
                    } else {
                        const res = await api.get(`/tests/${examId}`);
                        if (!res.data.success) {
                            throw new Error(res.data.msg || 'Failed to load test details.');
                        }
                        testData = res.data.data;
                    }
                    await cacheExamPayload(examId, studentId, testData);
                }

                if (!active) return;

                let activeSubId = savedAttempt?.submissionId || null;
                let serverStartedAt = savedAttempt?.serverStartedAt || null;
                let serverClockOffsetMs = savedAttempt?.serverClockOffsetMs || 0;

                if (!savedAttempt && examId !== 'mock') {
                    try {
                        const startRes = await api.post(`/submissions/${examId}/start`);
                        if (startRes.data.success && startRes.data.data?._id) {
                            activeSubId = startRes.data.data._id;
                            if (startRes.data.data.startedAt) {
                                serverStartedAt = new Date(startRes.data.data.startedAt).getTime();
                            }
                        }
                    } catch (startErr) {
                        const msg = startErr.response?.data?.msg;
                        if (startErr.response?.status === 403 && msg) {
                            setTestError(msg);
                            setTestLoading(false);
                            return;
                        }
                    }
                }

                const durationSeconds = (testData.duration || 60) * 60;
                if (!savedAttempt) {
                    const now = Date.now();
                    savedAttempt = createInitialAttemptState({
                        examId,
                        studentId,
                        attemptId: activeSubId || `att_${now.toString(36)}`,
                        serverStartedAt: serverStartedAt || now,
                        serverClockOffsetMs,
                        durationSeconds,
                        firstQuestionId: testData.questions?.[0]?._id,
                    });
                    savedAttempt.submissionId = activeSubId;
                    savedAttempt = saveAttemptStateSync(savedAttempt);
                }

                if (!active) return;

                setTest(testData);

                // If exam was already submitted, lock it permanently and show the receipt
                if (savedAttempt.phase === EXAM_PHASES.CONFIRMED && savedAttempt.receipt) {
                    setAttemptMeta(savedAttempt);
                    setSubmissionResult(savedAttempt.receipt);
                    setExamPhase(EXAM_PHASES.CONFIRMED);
                    setTestLoading(false);
                    return;
                }

                setAttemptMeta(savedAttempt);
                setSubmissionId(savedAttempt.submissionId || activeSubId);
                setAnswers(savedAttempt.answers || {});
                setSyncedAnswers(savedAttempt.syncedAnswers || {});
                setMarkedForReview(savedAttempt.flagged || {});
                setSecurityLog(savedAttempt.securityLog || []);
                const restoredIdx = Math.min(
                    savedAttempt.currentQuestionIndex || 0,
                    Math.max(0, (testData.questions?.length || 1) - 1)
                );
                setCurrentQIndex(restoredIdx);

                // Restore coding editor code for the current question
                const activeQ = testData.questions?.[restoredIdx];
                if (activeQ && activeQ.type?.toUpperCase() !== 'MCQ') {
                    const savedAns = savedAttempt.answers?.[activeQ._id];
                    if (savedAns && typeof savedAns === 'object') {
                        setLanguage(savedAns.language || 'javascript');
                        setCode(savedAns.code || activeQ.starterCode?.[savedAns.language || 'javascript'] || '// Write your code here\n');
                    } else if (typeof savedAns === 'string') {
                        setCode(savedAns);
                    } else {
                        setCode(activeQ.starterCode?.[language] || '// Write your code here\n');
                    }
                }

                const endAt = savedAttempt.serverStartedAt + savedAttempt.durationSeconds * 1000;
                const adjustedNow = Date.now() + (savedAttempt.serverClockOffsetMs || 0);
                const remaining = Math.max(0, Math.ceil((endAt - adjustedNow) / 1000));
                setTimeLeft(remaining);

                // Handle crash/refresh recovery or returning after leaving mid-exam
                if (savedAttempt.pendingSubmission) {
                    setHasAgreedConsent(true);
                    setExamPhase(EXAM_PHASES.SUBMITTING);
                    setTestLoading(false);
                    doSubmit(false, savedAttempt);
                    return;
                }

                const wasStarted =
                    savedAttempt.phase === EXAM_PHASES.WORKSPACE ||
                    savedAttempt.phase === EXAM_PHASES.PAUSED ||
                    savedAttempt.phase === EXAM_PHASES.REVIEW;

                if (wasStarted) {
                    setHasAgreedConsent(true);
                    if (remaining <= 0) {
                        setInputsLocked(true);
                        setExamPhase(EXAM_PHASES.SUBMITTING);
                        setTestLoading(false);
                        doSubmit(true, savedAttempt);
                        return;
                    }
                    // Show Resume Exam screen with live unpaused timer
                    const pausedState = saveAttemptStateSync({
                        ...savedAttempt,
                        phase: EXAM_PHASES.PAUSED,
                    });
                    setAttemptMeta(pausedState);
                    setExamPhase(EXAM_PHASES.PAUSED);
                } else {
                    setExamPhase(EXAM_PHASES.INSTRUCTIONS);
                }
            } catch (err) {
                if (!active) return;
                setTestError(err.response?.data?.msg || err.message || 'Failed to load test details.');
            } finally {
                if (active) setTestLoading(false);
            }
        };

        fetchTest();
        return () => { active = false; };
    }, [examId, studentId]);

    // Server-Anchored Timer Interval (never pauses when student leaves; staggers 00:00 auto-submit)
    const autoSubmitTriggeredRef = useRef(false);
    useEffect(() => {
        if (!attemptMeta?.serverStartedAt || !attemptMeta?.durationSeconds) return;
        const isActivePhase =
            hasAgreedConsent &&
            (examPhase === EXAM_PHASES.WORKSPACE || examPhase === EXAM_PHASES.PAUSED);
        if (!isActivePhase || submissionResult) return;

        const tick = () => {
            const endAt = attemptMeta.serverStartedAt + attemptMeta.durationSeconds * 1000;
            const adjustedNow = Date.now() + (attemptMeta.serverClockOffsetMs || 0);
            const next = Math.max(0, Math.ceil((endAt - adjustedNow) / 1000));
            setTimeLeft(next);

            if (next <= 0 && !autoSubmitTriggeredRef.current) {
                autoSubmitTriggeredRef.current = true;
                setInputsLocked(true);
                const jitterMs = Math.floor(Math.random() * TRAFFIC_CONFIG.AUTO_SUBMIT_JITTER_MS);
                setStaggerDelaySec(Math.ceil(jitterMs / 1000));
                setTimeout(() => {
                    setStaggerDelaySec(null);
                    doSubmit(true);
                }, jitterMs);
            }
        };

        tick();
        timerRef.current = setInterval(tick, 1000);
        return () => clearInterval(timerRef.current);
    }, [hasAgreedConsent, examPhase, attemptMeta?.serverStartedAt, attemptMeta?.durationSeconds, submissionResult]);

    // Throttled, Jittered Background Delta Sync (3m + 0-30s jitter, plus 45s idle debounce)
    const studentSyncJitterMs = useMemo(
        () => Math.floor(Math.random() * TRAFFIC_CONFIG.SYNC_JITTER_MS),
        []
    );
    const syncInFlightRef = useRef(false);

    const flushDeltaSync = useCallback(async () => {
        if (!hasAgreedConsent || examPhase !== EXAM_PHASES.WORKSPACE || inputsLocked) return;
        if (typeof navigator !== 'undefined' && !navigator.onLine) {
            setSyncStatus(SYNC_STATUS.OFFLINE);
            return;
        }
        if (syncInFlightRef.current) return;

        const delta = computeAnswerDelta(answers, syncedAnswers);
        if (Object.keys(delta).length === 0) return;

        syncInFlightRef.current = true;
        setSyncStatus(SYNC_STATUS.SYNCING);
        try {
            if (examId !== 'mock') {
                await api.post(`/submissions/${examId}/sync`, {
                    submissionId,
                    attemptId: attemptMeta?.attemptId,
                    delta,
                    clientTs: Date.now(),
                }, { timeout: 10_000 }).catch(() => {
                    // If backend doesn't expose /sync yet, keep local state safely
                });
            }
            setSyncedAnswers({ ...answers });
            setSyncStatus(SYNC_STATUS.SYNCED);
        } finally {
            syncInFlightRef.current = false;
        }
    }, [hasAgreedConsent, examPhase, inputsLocked, answers, syncedAnswers, examId, submissionId, attemptMeta?.attemptId]);

    useEffect(() => {
        if (!hasAgreedConsent || examPhase !== EXAM_PHASES.WORKSPACE) return;
        const intervalId = setInterval(
            () => flushDeltaSync(),
            TRAFFIC_CONFIG.SYNC_BASE_INTERVAL_MS + studentSyncJitterMs
        );
        return () => clearInterval(intervalId);
    }, [hasAgreedConsent, examPhase, studentSyncJitterMs, flushDeltaSync]);

    useEffect(() => {
        if (!hasAgreedConsent || examPhase !== EXAM_PHASES.WORKSPACE) return;
        if (!hasUnsyncedChanges(answers, syncedAnswers)) return;
        const t = setTimeout(() => flushDeltaSync(), TRAFFIC_CONFIG.SYNC_IDLE_DEBOUNCE_MS);
        return () => clearTimeout(t);
    }, [hasAgreedConsent, examPhase, answers, syncedAnswers, flushDeltaSync]);

    // Tab-close & refresh warning while submitting or unsynced answers exist
    useEffect(() => {
        const shouldWarn =
            examPhase === EXAM_PHASES.SUBMITTING ||
            submitRetryState.isSubmitting ||
            (hasAgreedConsent && !submissionResult && Object.keys(answers).length > 0);
        if (!shouldWarn) return;

        const onBeforeUnload = (e) => {
            e.preventDefault();
            e.returnValue = '';
            return '';
        };
        window.addEventListener('beforeunload', onBeforeUnload);
        return () => window.removeEventListener('beforeunload', onBeforeUnload);
    }, [examPhase, submitRetryState.isSubmitting, hasAgreedConsent, submissionResult, answers]);

    // Active Proctoring & Anti-Cheat Listeners (Anti-Popup + Anti-Screen-Share + Focus Lock)
    useEffect(() => {
        if (!hasAgreedConsent || examPhase !== EXAM_PHASES.WORKSPACE) return;

        // Block window.open popups
        const originalWindowOpen = window.open;
        window.open = () => {
            logViolation('POPUP_BLOCKED', 'Popup windows are blocked during the exam.');
            return null;
        };

        // Block in-page getDisplayMedia screen sharing
        let originalGetDisplayMedia = null;
        if (navigator.mediaDevices && navigator.mediaDevices.getDisplayMedia) {
            originalGetDisplayMedia = navigator.mediaDevices.getDisplayMedia.bind(navigator.mediaDevices);
            navigator.mediaDevices.getDisplayMedia = () => {
                logViolation('SCREEN_SHARE_BLOCKED', 'Screen sharing is blocked during the exam.');
                return Promise.reject(new DOMException('Display capture disabled during exam', 'NotAllowedError'));
            };
        }

        // Block target="_blank" external window links
        const handleClickCapture = (e) => {
            const anchor = e.target?.closest?.('a[target="_blank"]');
            if (anchor) {
                e.preventDefault();
                e.stopPropagation();
                logViolation('POPUP_BLOCKED', 'Opening external tabs/windows is blocked during the exam.');
            }
        };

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
        document.addEventListener('click', handleClickCapture, true);
        document.addEventListener('copy', handleCopy);
        document.addEventListener('cut', handleCut);
        document.addEventListener('paste', handlePaste);
        document.addEventListener('contextmenu', handleContextMenu);
        document.addEventListener('keydown', handleKeyDown);

        return () => {
            window.open = originalWindowOpen;
            if (originalGetDisplayMedia && navigator.mediaDevices) {
                navigator.mediaDevices.getDisplayMedia = originalGetDisplayMedia;
            }
            document.removeEventListener('fullscreenchange', handleFullscreenChange);
            document.removeEventListener('webkitfullscreenchange', handleFullscreenChange);
            document.removeEventListener('visibilitychange', handleVisibilityChange);
            window.removeEventListener('blur', handleWindowBlur);
            window.removeEventListener('focus', handleWindowFocus);
            document.removeEventListener('click', handleClickCapture, true);
            document.removeEventListener('copy', handleCopy);
            document.removeEventListener('cut', handleCut);
            document.removeEventListener('paste', handlePaste);
            document.removeEventListener('contextmenu', handleContextMenu);
            document.removeEventListener('keydown', handleKeyDown);
        };
    }, [hasAgreedConsent, examPhase, logViolation]);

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
            const data = await evaluateTestCases({
                source_code: code,
                language,
                questionId: currentQuestion._id,
                testCases: currentQuestion.testCases || [],
            });
            setSubmitResult(data);
        } catch (err) {
            console.error('Testcase submission error:', err);
            setSubmitResult({ error: err.response?.data?.msg || err.message });
        } finally {
            setIsSubmittingCode(false);
        }
    };

    // Final Exam Submission (Guaranteed Retry Queue + Backoff + Idempotency + Recovery)
    const submitInFlightRef = useRef(false);
    const doSubmit = async (auto = false, overrideAttempt = null) => {
        if (submitInFlightRef.current) return;
        submitInFlightRef.current = true;
        setSubmitLoading(true);
        setInputsLocked(true);
        setExamPhase(EXAM_PHASES.SUBMITTING);

        const baseAttempt = overrideAttempt || attemptMeta;
        const latestLocal = await loadAttemptState(examId, studentId);
        // Merge in priority: persisted local snapshot + live React answersRef + active coding editor
        const liveAnswers = answersRef.current || answers;
        const mergedAnswers = overrideAttempt
            ? { ...(latestLocal?.answers || {}), ...(overrideAttempt.answers || {}) }
            : { ...(baseAttempt?.answers || {}), ...(latestLocal?.answers || {}), ...liveAnswers };

        const activeQ = test?.questions?.[currentQIndex];
        if (!overrideAttempt && activeQ && activeQ.type?.toUpperCase() !== 'MCQ') {
            mergedAnswers[activeQ._id] = { language: languageRef.current, code: codeRef.current };
        }
        const liveSecLog = securityLogRef.current || securityLog;
        const finalSecurityLog =
            (liveSecLog && liveSecLog.length > 0 ? liveSecLog : (latestLocal?.securityLog || baseAttempt?.securityLog)) || [];

        // Persist pendingSubmission before first request for crash/refresh recovery
        if (baseAttempt) {
            saveAttemptStateSync({
                ...baseAttempt,
                answers: mergedAnswers,
                flagged: markedForReview,
                securityLog: finalSecurityLog,
                phase: EXAM_PHASES.SUBMITTING,
                pendingSubmission: true,
            });
        }

        const delays = TRAFFIC_CONFIG.SUBMIT_RETRY_DELAYS_MS;
        const maxAttempts = delays.length + 1;
        const idempotencyKey =
            baseAttempt?.idempotencyKey || `${examId}:${studentId}:${submissionId || 'attempt'}`;

        for (let attemptIdx = 0; attemptIdx < maxAttempts; attemptIdx += 1) {
            setSubmitRetryState({
                isSubmitting: true,
                attempt: attemptIdx + 1,
                maxAttempts,
                nextRetryInSec: null,
                lastError: attemptIdx === 0 ? null : undefined,
            });

            try {
                let resultData = null;

                if (examId !== 'mock') {
                    const formattedAnswers = Object.entries(mergedAnswers).map(([questionId, answerData]) => ({
                        questionId,
                        answerData,
                    }));

                    let activeSubId = baseAttempt?.submissionId || submissionId;
                    if (!activeSubId) {
                        const startRes = await api.post(`/submissions/${examId}/start`);
                        if (startRes.data.success && startRes.data.data?._id) {
                            activeSubId = startRes.data.data._id;
                            setSubmissionId(activeSubId);
                        }
                    }

                    const res = activeSubId
                        ? await api.post(`/submissions/${examId}/submit/${activeSubId}`, {
                            idempotencyKey,
                            answers: formattedAnswers,
                            isAutoSubmitted: auto,
                            securityLog: finalSecurityLog,
                        }, { timeout: TRAFFIC_CONFIG.SUBMIT_TIMEOUT_MS })
                        : await api.post('/submissions', {
                            idempotencyKey,
                            testId: examId,
                            answers: formattedAnswers,
                            isAutoSubmitted: auto,
                            securityLog: finalSecurityLog,
                        }, { timeout: TRAFFIC_CONFIG.SUBMIT_TIMEOUT_MS });

                    if (!res.data.success) {
                        const err = new Error(res.data.msg || 'Submission rejected by server.');
                        err.response = { status: 400, data: res.data };
                        throw err;
                    }
                    const serverData = res.data.data || {};
                    resultData = {
                        ...serverData,
                        receiptId: serverData.receiptId || serverData._id || activeSubId || idempotencyKey.slice(-8).toUpperCase(),
                        submittedAt: serverData.submittedAt || new Date().toISOString(),
                        answeredCount: Object.keys(mergedAnswers).length,
                        isAutoSubmitted: auto,
                    };
                } else {
                    await new Promise((r) => setTimeout(r, 300));
                    resultData = {
                        receiptId: `MOCK-${Date.now().toString(36).toUpperCase()}`,
                        submittedAt: new Date().toISOString(),
                        answeredCount: Object.keys(mergedAnswers).length,
                        isAutoSubmitted: auto,
                    };
                }

                // Keep saving screen visible briefly so student clearly sees confirmation
                await new Promise((r) => setTimeout(r, 900));

                await clearExamLocalState(examId, studentId);
                // Persist a compact CONFIRMED marker so the student cannot re-enter/resume after submitting
                const confirmedRecord = saveAttemptStateSync({
                    examId,
                    studentId,
                    attemptId: baseAttempt?.attemptId || submissionId || 'submitted',
                    phase: EXAM_PHASES.CONFIRMED,
                    pendingSubmission: false,
                    receipt: resultData,
                    answers: {},
                    flagged: {},
                    securityLog: [],
                });
                setAttemptMeta(confirmedRecord);
                setExamPhase(EXAM_PHASES.CONFIRMED);
                setSubmissionResult(resultData);
                if (document.fullscreenElement) {
                    document.exitFullscreen().catch(() => { });
                }
                submitInFlightRef.current = false;
                setSubmitLoading(false);
                setSubmitRetryState({
                    isSubmitting: false,
                    attempt: attemptIdx + 1,
                    maxAttempts,
                    nextRetryInSec: null,
                    lastError: null,
                });
                return;
            } catch (err) {
                const status = err?.response?.status;
                const retryable = !err?.response || status === 408 || status === 429 || (status >= 500 && status <= 599);
                const msg = err?.response?.data?.msg || err?.message || 'Server busy or unreachable.';

                if (attemptIdx < delays.length && retryable) {
                    const jitter = Math.floor(Math.random() * TRAFFIC_CONFIG.SUBMIT_RETRY_JITTER_MS);
                    const waitMs = delays[attemptIdx] + jitter;
                    const targetAt = Date.now() + waitMs;
                    setSubmitRetryState((prev) => ({
                        ...prev,
                        lastError: msg,
                        nextRetryInSec: Math.ceil(waitMs / 1000),
                    }));

                    await new Promise((resolve) => {
                        const countdown = setInterval(() => {
                            const left = targetAt - Date.now();
                            if (left <= 0) {
                                clearInterval(countdown);
                                setSubmitRetryState((prev) => ({ ...prev, nextRetryInSec: null }));
                                resolve();
                            } else {
                                setSubmitRetryState((prev) => ({
                                    ...prev,
                                    nextRetryInSec: Math.ceil(left / 1000),
                                }));
                            }
                        }, 250);
                    });
                } else {
                    // Exhausted retries -> Recovery screen (never discard local answers)
                    setSubmitRetryState({
                        isSubmitting: false,
                        attempt: attemptIdx + 1,
                        maxAttempts,
                        nextRetryInSec: null,
                        lastError: msg,
                    });
                    setExamPhase(EXAM_PHASES.RECOVERY);
                    submitInFlightRef.current = false;
                    setSubmitLoading(false);
                    return;
                }
            }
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

    // ── Full-Screen Saving / Submitting View ─────────────────────────────────
    if (examPhase === EXAM_PHASES.SUBMITTING || submitRetryState.isSubmitting) {
        return (
            <SubmittingScreen
                submitState={submitRetryState}
                examTitle={test?.title || 'Exam Session'}
            />
        );
    }

    // ── Recovery View (All Retries Exhausted — Never Discard Answers) ────────
    if (examPhase === EXAM_PHASES.RECOVERY) {
        return (
            <RecoveryScreen
                lastError={submitRetryState.lastError}
                onRetrySubmit={() => doSubmit(false)}
                onDownloadBackup={() =>
                    downloadExamBackup(test, {
                        examId,
                        studentId,
                        attemptId: attemptMeta?.attemptId || submissionId || 'attempt',
                        idempotencyKey: attemptMeta?.idempotencyKey || `${examId}:${studentId}`,
                        serverStartedAt: attemptMeta?.serverStartedAt || Date.now(),
                        answers,
                        flagged: markedForReview,
                        visited: {},
                    })
                }
            />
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
                            Your responses have been securely saved and recorded.
                        </p>
                    </div>

                    <div
                        className="space-y-2.5 p-4 rounded-2xl border text-left text-xs"
                        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                    >
                        <div className="flex items-center justify-between gap-2">
                            <span style={{ color: 'var(--text-secondary)' }}>Confirmation ID</span>
                            <span className="font-mono font-bold" style={{ color: 'var(--text-heading)' }}>
                                {submissionResult.receiptId || 'VERIFIED'}
                            </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                            <span style={{ color: 'var(--text-secondary)' }}>Submitted At</span>
                            <span className="font-semibold" style={{ color: 'var(--text-heading)' }}>
                                {submissionResult.submittedAt
                                    ? new Date(submissionResult.submittedAt).toLocaleString()
                                    : new Date().toLocaleString()}
                            </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                            <span style={{ color: 'var(--text-secondary)' }}>Submission Mode</span>
                            <span className="font-semibold text-emerald-600 dark:text-emerald-400">
                                {submissionResult.isAutoSubmitted ? 'Auto-Submitted (Time Expired)' : 'Manual · Verified'}
                            </span>
                        </div>
                        <div className="flex items-center justify-between gap-2">
                            <span style={{ color: 'var(--text-secondary)' }}>Questions Answered</span>
                            <span className="font-bold" style={{ color: 'var(--text-heading)' }}>
                                {submissionResult.answeredCount ?? Object.keys(answers).length} / {test?.questions?.length || 0}
                            </span>
                        </div>
                    </div>

                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                        Results will be published by your instructor after evaluation.
                    </p>

                    <div className="flex flex-col gap-2.5">
                        {(test?.config?.maxAttempts || 1) > 1 && (
                            <button
                                type="button"
                                onClick={async () => {
                                    await clearExamLocalState(examId, studentId);
                                    window.location.reload();
                                }}
                                className="th-btn-outline w-full py-2.5 rounded-xl font-semibold text-sm cursor-pointer inline-flex items-center justify-center gap-2"
                            >
                                <RefreshCw size={14} />
                                <span>Retry Exam (New Attempt)</span>
                            </button>
                        )}
                        <button
                            onClick={() => navigate('/student/exams')}
                            className="th-btn-primary w-full py-3 rounded-xl font-semibold text-sm cursor-pointer"
                        >
                            Return to Exams
                        </button>
                    </div>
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

    // ── Paused / Resume Within Remaining Time View (Timer Never Pauses) ──────
    if (examPhase === EXAM_PHASES.PAUSED && test) {
        const secs = timeLeft || 0;
        const pauseTimer = {
            formatted: formatTime(secs),
            isUrgent: secs > 0 && secs <= 300,
            isCritical: secs > 0 && secs <= 60,
            isExpired: secs <= 0,
        };
        return (
            <ResumeExamScreen
                exam={test}
                attemptState={{ answers }}
                timer={pauseTimer}
                onResumeExam={() => {
                    setExamPhase(EXAM_PHASES.WORKSPACE);
                    enterFullscreen();
                }}
                onSubmitNow={() => setShowSubmitModal(true)}
            />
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
                            <div className="flex items-center justify-between pt-2 mt-2 border-t border-[var(--border-subtle)] text-[11px] font-semibold">
                                <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                                    <Camera size={13} /> Camera: Monitored
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
                                    <Mic size={13} /> Microphone: Active
                                </span>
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
                                    setExamPhase(EXAM_PHASES.WORKSPACE);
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

                    <div className="hidden md:flex items-center gap-2 text-xs">
                        {/* Dummy Camera & Mic Proctoring Pill (zero bandwidth cost) */}
                        <span
                            className="px-2.5 py-1.5 rounded-xl font-semibold flex items-center gap-1.5 border bg-rose-500/10 text-rose-600 dark:text-rose-400 border-rose-500/25"
                            title="Camera & Microphone Proctoring Active"
                        >
                            <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                            <Camera size={13} />
                            <Mic size={13} />
                            <span>PROCTORED</span>
                        </span>

                        {/* Local-First Sync Status Pill */}
                        <span
                            className="px-2.5 py-1.5 rounded-xl font-medium flex items-center gap-1.5 border"
                            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-body)' }}
                        >
                            {syncStatus === SYNC_STATUS.OFFLINE ? (
                                <><CloudOff size={13} className="text-amber-500" /> Offline · Saved locally</>
                            ) : syncStatus === SYNC_STATUS.SYNCING ? (
                                <><RefreshCw size={13} className="animate-spin text-blue-500" /> Syncing...</>
                            ) : syncStatus === SYNC_STATUS.SYNCED ? (
                                <><Cloud size={13} className="text-emerald-500" /> Synced</>
                            ) : (
                                <><Check size={13} className="text-emerald-500" /> Saved locally</>
                            )}
                        </span>
                    </div>

                    <div className="hidden sm:flex items-center text-xs">
                        <span
                            className={`px-3 py-1.5 rounded-xl font-semibold flex items-center gap-1.5 border ${warningCount > 0
                                ? 'bg-rose-500/12 text-rose-600 dark:text-rose-300 border-rose-500/30'
                                : 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                                }`}
                        >
                            <Shield size={13} />
                            {warningCount > 0 ? `${warningCount} Warning(s)` : 'Secure'}
                        </span>
                    </div>

                    <ThemeToggle />

                    <button
                        disabled={inputsLocked}
                        onClick={() => setShowSubmitModal(true)}
                        className="th-btn-primary px-3 sm:px-5 py-2 rounded-xl text-xs font-semibold cursor-pointer whitespace-nowrap disabled:opacity-50"
                    >
                        Submit Exam
                    </button>
                </div>
            </header>

            {inputsLocked && staggerDelaySec !== null && (
                <div className="bg-amber-500/15 border-b border-amber-500/30 px-4 py-2 text-center text-xs font-semibold text-amber-800 dark:text-amber-200 shrink-0">
                    Time expired — inputs locked. Submitting automatically in {staggerDelaySec}s...
                </div>
            )}

            {/* Main Workspace */}
            <main className="flex-1 overflow-hidden relative">
                {/* Dynamic Forensic Watermark */}
                <div
                    aria-hidden="true"
                    className="pointer-events-none select-none fixed inset-0 z-30 flex items-center justify-center overflow-hidden opacity-[0.04]"
                >
                    <div className="-rotate-24 text-2xl font-mono font-bold tracking-widest whitespace-nowrap">
                        {studentId} · {examId} · PROCTORED
                    </div>
                </div>

                {/* Live Camera & Mic Self-View (utilized in-browser only, never recorded or saved) */}
                {hasAgreedConsent && examPhase === EXAM_PHASES.WORKSPACE && !submissionResult && (
                    <div
                        className="fixed bottom-4 right-4 z-40 rounded-2xl overflow-hidden border shadow-lg bg-black/90 flex flex-col w-36"
                        style={{ borderColor: 'var(--border-strong)' }}
                    >
                        {mediaStatus === 'active' && mediaStream ? (
                            <video
                                ref={selfVideoRef}
                                autoPlay
                                muted
                                playsInline
                                className="w-full h-24 object-cover -scale-x-100"
                            />
                        ) : (
                            <div className="w-full h-20 flex flex-col items-center justify-center text-white/70 text-[10px] px-2 text-center gap-1">
                                <Camera size={16} />
                                <span>{mediaStatus === 'denied' ? 'Cam Blocked' : 'Starting Cam...'}</span>
                            </div>
                        )}
                        <div className="px-2 py-1 bg-black/80 text-[10px] font-semibold text-white flex items-center justify-between">
                            <span className="inline-flex items-center gap-1 text-rose-400">
                                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                                LIVE
                            </span>
                            <span className="inline-flex items-center gap-1 text-emerald-400">
                                <Mic size={10} />
                                {mediaStatus === 'active' ? 'ON' : 'OFF'}
                            </span>
                        </div>
                    </div>
                )}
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
