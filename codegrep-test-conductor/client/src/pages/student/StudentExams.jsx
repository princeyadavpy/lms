import React, { useState, useEffect, useContext } from 'react';
import api from '../../api/axios';
import { Link, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import { loadAttemptState, clearExamLocalState } from '../../exam/storage/examStorage';
import { EXAM_PHASES } from '../../exam/constants';
import ScrollReveal from '../../components/ui/ScrollReveal';
import { Award, Clock, HelpCircle, Key, ArrowRight, Laptop, Play, CheckCircle2 } from 'lucide-react';

const isMobileOrTabletDevice = () => {
    if (typeof window === 'undefined') return false;
    const ua = navigator.userAgent || '';
    const isMobileUA = /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(ua);
    return isMobileUA || window.innerWidth < 1024;
};

const StudentExams = () => {
    const navigate = useNavigate();
    const { user } = useContext(AuthContext) || {};
    const studentId = user?._id || user?.id || 'guest_student';
    const [tests, setTests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [joinCode, setJoinCode] = useState('');
    const [joinLoading, setJoinLoading] = useState(false);
    const [joinError, setJoinError] = useState('');
    const [isRestrictedDevice, setIsRestrictedDevice] = useState(isMobileOrTabletDevice);
    const [resumableMap, setResumableMap] = useState({});
    const [submittedMap, setSubmittedMap] = useState({});
    const [attemptInfoMap, setAttemptInfoMap] = useState({});

    useEffect(() => {
        const onResize = () => setIsRestrictedDevice(isMobileOrTabletDevice());
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);

    useEffect(() => {
        Promise.all([
            api.get('/tests'),
            api.get('/submissions/mine').catch(() => ({ data: { success: false, data: [] } })),
        ]).then(([testsRes, subsRes]) => {
            if (testsRes.data.success) {
                const published = testsRes.data.data.filter(t => t.published);
                setTests(published);

                const subs = subsRes.data?.success ? subsRes.data.data : [];
                const counts = {};
                for (const s of subs) {
                    if (s.status === 'Submitted') {
                        const tid = typeof s.testId === 'object' ? s.testId?._id : s.testId;
                        if (tid) counts[tid] = (counts[tid] || 0) + 1;
                    }
                }
                const locked = {};
                const info = {};
                for (const t of published) {
                    const used = counts[t._id] || 0;
                    const maxAtt = t.config?.maxAttempts || 1;
                    info[t._id] = { used, maxAtt };
                    if (used >= maxAtt) {
                        locked[t._id] = true;
                    }
                }
                setAttemptInfoMap(info);
                setSubmittedMap(locked);
            }
        }).catch(() => { }).finally(() => setLoading(false));
    }, []);

    // Detect any accidentally exited / in-progress exam attempts that still have time left
    useEffect(() => {
        if (!tests.length) return;
        let active = true;
        Promise.all(
            tests.map(async (t) => {
                const attempt = await loadAttemptState(t._id, studentId);
                if (!attempt) return [t._id, null, false];
                const maxAtt = t.config?.maxAttempts || 1;
                if (attempt.phase === EXAM_PHASES.CONFIRMED) {
                    // Only lock locally if single-attempt; multi-attempt tests allow Retry
                    return [t._id, null, maxAtt <= 1];
                }
                const started =
                    attempt.phase === EXAM_PHASES.WORKSPACE ||
                    attempt.phase === EXAM_PHASES.PAUSED ||
                    attempt.phase === EXAM_PHASES.REVIEW ||
                    attempt.pendingSubmission;
                if (!started) return [t._id, null, false];

                const endAt = (attempt.serverStartedAt || 0) + (attempt.durationSeconds || 0) * 1000;
                const remainingSec = Math.max(0, Math.ceil((endAt - (Date.now() + (attempt.serverClockOffsetMs || 0))) / 1000));
                if (remainingSec <= 0 && !attempt.pendingSubmission) return [t._id, null, false];

                return [t._id, { remainingMin: Math.max(1, Math.ceil(remainingSec / 60)), pending: Boolean(attempt.pendingSubmission) }, false];
            })
        ).then((entries) => {
            if (!active) return;
            const nextResumable = {};
            const localSubmitted = {};
            for (const [tid, resumeInfo, isConfirmed] of entries) {
                if (resumeInfo) nextResumable[tid] = resumeInfo;
                if (isConfirmed) localSubmitted[tid] = true;
            }
            setResumableMap(nextResumable);
            if (Object.keys(localSubmitted).length > 0) {
                setSubmittedMap(prev => ({ ...prev, ...localSubmitted }));
            }
        });
        return () => { active = false; };
    }, [tests, studentId]);

    const handleJoin = async (e) => {
        e.preventDefault();
        const code = joinCode.trim().toUpperCase();
        if (!code) return;
        setJoinLoading(true);
        setJoinError('');
        try {
            const res = await api.get(`/tests/join/${code}`);
            if (res.data.success) navigate(`/exam/${res.data.data._id}`);
        } catch (err) {
            setJoinError(err.response?.data?.msg || 'Invalid or expired access code.');
        } finally {
            setJoinLoading(false);
        }
    };

    if (isRestrictedDevice) {
        return (
            <div className="min-h-[65vh] flex items-center justify-center p-4 animate-fadeInUp">
                <div className="max-w-md w-full bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-subtle)] p-4 sm:p-5 text-center space-y-5 shadow-[var(--shadow-card)]">
                    <div className="w-14 h-14 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--color-primary)] flex items-center justify-center mx-auto">
                        <Laptop className="w-7 h-7" />
                    </div>
                    <div className="space-y-2">
                        <span className="inline-flex items-center px-3 py-1 rounded-full bg-amber-500/12 border border-amber-500/30 text-amber-700 dark:text-amber-300 text-[11px] font-bold uppercase tracking-wider">
                            Laptop / Desktop Required
                        </span>
                        <h2 className="text-xl font-extrabold text-[var(--text-heading)] tracking-tight m-0">
                            Exams Only Open on Laptop
                        </h2>
                        <p className="text-xs sm:text-sm text-[var(--text-muted)] leading-relaxed m-0">
                            Proctored exams are not allowed on mobile phones or tablets. Please open this page on a laptop or desktop computer to take an exam.
                        </p>
                        <p className="text-xs text-[var(--text-secondary)] m-0">
                            You can still access your <strong className="text-[var(--text-heading)]">Courses</strong> and <strong className="text-[var(--text-heading)]">Course Quizzes</strong> on mobile.
                        </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                        <Link
                            to="/student"
                            className="flex-1 py-2.5 px-4 rounded-xl bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] text-xs font-bold no-underline text-center transition-all"
                        >
                            Back to Dashboard
                        </Link>
                        <Link
                            to="/student/quizzes"
                            className="flex-1 py-2.5 px-4 rounded-xl bg-[var(--bg-elevated)] hover:bg-[var(--color-accent-soft)] text-[var(--text-heading)] text-xs font-bold no-underline text-center transition-all border border-[var(--border-subtle)]"
                        >
                            Go to Course Quizzes
                        </Link>
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="space-y-4 pb-5">
            {/* Join by Code Card */}
            <div className="rounded-2xl p-4 sm:p-5 relative overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] animate-fadeInUp">
                <div
                    className="absolute right-0 top-0 w-72 h-72 pointer-events-none opacity-40 blur-3xl"
                    style={{ background: 'radial-gradient(ellipse, var(--color-accent) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}
                />
                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-[var(--bg-elevated)] text-[var(--color-primary)] border border-[var(--border-subtle)]">
                            <Key className="w-5 h-5" />
                        </div>
                        <div>
                            <h1 className="font-extrabold text-xl text-[var(--text-heading)] m-0">Join Exam with Access Code</h1>
                            <p className="text-xs sm:text-sm text-[var(--text-muted)] m-0 mt-1">
                                Enter the 6-character code provided by your instructor
                            </p>
                        </div>
                    </div>
                    <div className="w-full md:w-auto">
                        <form onSubmit={handleJoin} className="flex flex-col sm:flex-row gap-3">
                            <input
                                value={joinCode}
                                onChange={e => { setJoinCode(e.target.value.toUpperCase()); setJoinError(''); }}
                                maxLength={6}
                                placeholder="AB12CD"
                                className="w-full sm:w-44 px-4 py-2.5 text-center text-base font-bold tracking-[0.25em] uppercase font-mono bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl text-[var(--text-heading)] focus:outline-none focus:border-[var(--color-primary)] focus:ring-3 focus:ring-[var(--color-accent-soft)] transition-all"
                            />
                            <button
                                type="submit"
                                disabled={joinLoading || joinCode.length < 6}
                                className="th-btn-primary px-5 py-2.5 text-xs"
                            >
                                {joinLoading ? (
                                    <><span className="hl-spinner w-3.5 h-3.5" /> Joining...</>
                                ) : 'Join Exam →'}
                            </button>
                        </form>
                        {joinError && (
                            <p className="flex items-center gap-2 mt-2.5 text-xs text-rose-600 dark:text-rose-400 font-semibold m-0">
                                <AlertTriangle className="w-4 h-4 shrink-0" />
                                <span>{joinError}</span>
                            </p>
                        )}
                    </div>
                </div>
            </div>

            {/* Exams Header */}
            <div className="flex justify-between items-center">
                <div>
                    <h2 className="text-xl font-extrabold text-[var(--text-heading)] m-0">Available Exams</h2>
                    <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5 m-0">All published exams you can attempt</p>
                </div>
                <span className="px-3.5 py-1 rounded-full text-xs font-bold bg-[var(--bg-surface)] text-[var(--color-primary)] border border-[var(--border-subtle)]">
                    {tests.length} EXAMS
                </span>
            </div>

            {/* Exam Cards */}
            {loading ? (
                <div className="flex items-center justify-center h-48 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                    <div className="hl-spinner w-7 h-7" />
                </div>
            ) : tests.length === 0 ? (
                <div className="rounded-3xl flex flex-col items-center justify-center py-20 text-center bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                    <div className="w-14 h-14 rounded-2xl flex items-center justify-center mb-4 bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                        <Award className="w-7 h-7 text-[var(--text-muted)]" />
                    </div>
                    <p className="font-bold text-base text-[var(--text-heading)] mb-1 m-0">No exams published yet</p>
                    <p className="text-xs text-[var(--text-muted)] m-0">Ask your teacher for an access code, or check back later.</p>
                </div>
            ) : (
                <ScrollReveal>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {tests.map(test => {
                            const now = new Date();
                            const startTime = test.startTime ? new Date(test.startTime) : null;
                            const endTime = test.endTime ? new Date(test.endTime) : null;
                            const hasStarted = !startTime || now >= startTime;
                            const hasEnded = endTime && now > endTime;

                            return (
                                <div
                                    key={test._id}
                                    className="rounded-2xl p-6 flex flex-col justify-between bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-hover)] transition-all duration-200 group"
                                >
                                    <div>
                                        <div className="flex justify-between items-start mb-4">
                                            <div className="w-11 h-11 rounded-2xl flex items-center justify-center font-extrabold text-lg bg-[var(--bg-elevated)] text-[var(--color-primary)] border border-[var(--border-subtle)]">
                                                {test.title?.charAt(0).toUpperCase()}
                                            </div>
                                            <span className={`px-2.5 py-0.5 rounded-full text-xs font-bold border ${
                                                test.published
                                                    ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                                                    : 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30'
                                            }`}>
                                                {test.published ? 'Open' : 'Draft'}
                                            </span>
                                        </div>
                                        <h3 className="font-bold text-base mb-2 text-[var(--text-heading)] group-hover:text-[var(--color-primary)] transition-colors">
                                            {test.title}
                                        </h3>
                                        {test.description && (
                                            <p className="text-xs leading-relaxed mb-4 line-clamp-2 text-[var(--text-muted)]">{test.description}</p>
                                        )}
                                        <div className="flex items-center gap-2.5">
                                            <span className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                                                <Clock className="w-3.5 h-3.5" />
                                                {test.duration} min
                                            </span>
                                            <span className="flex items-center gap-1.5 text-xs px-2.5 py-1 rounded-lg bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]">
                                                <HelpCircle className="w-3.5 h-3.5" />
                                                {test.questions?.length ?? 0} Q's
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-5 pt-4 border-t border-[var(--border-subtle)]">
                                        {!test.published ? (
                                            <button disabled className="w-full py-2.5 rounded-xl text-xs font-bold bg-[var(--bg-elevated)] text-[var(--text-muted)] cursor-not-allowed border border-[var(--border-subtle)]">Not Published</button>
                                        ) : submittedMap[test._id] ? (
                                            <button disabled className="w-full py-2.5 rounded-xl text-xs font-bold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 cursor-not-allowed flex items-center justify-center gap-2">
                                                <CheckCircle2 className="w-3.5 h-3.5" />
                                                <span>Submitted</span>
                                            </button>
                                        ) : hasEnded ? (
                                            <button disabled className="w-full py-2.5 rounded-xl text-xs font-bold bg-rose-500/10 text-rose-600 dark:text-rose-400 cursor-not-allowed border border-rose-500/25">Exam Ended</button>
                                        ) : !hasStarted ? (
                                            <button disabled className="w-full py-2.5 rounded-xl text-xs font-bold bg-amber-500/10 text-amber-700 dark:text-amber-300 border border-amber-500/25 cursor-not-allowed">
                                                Starts {startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                            </button>
                                        ) : resumableMap[test._id] ? (
                                            <Link to={`/exam/${test._id}`} className="w-full py-2.5 rounded-xl text-xs font-bold bg-amber-600 text-white hover:bg-amber-700 flex items-center justify-center gap-2 no-underline transition-all shadow-xs">
                                                <Play className="w-3.5 h-3.5 fill-current" />
                                                <span>
                                                    {resumableMap[test._id].pending
                                                        ? 'Resume Submission'
                                                        : `Resume Exam (~${resumableMap[test._id].remainingMin}m left)`}
                                                </span>
                                            </Link>
                                        ) : (attemptInfoMap[test._id]?.used || 0) > 0 && (attemptInfoMap[test._id]?.maxAtt || 1) > 1 ? (
                                            <button
                                                type="button"
                                                onClick={async () => {
                                                    await clearExamLocalState(test._id, studentId);
                                                    navigate(`/exam/${test._id}`);
                                                }}
                                                className="w-full py-2.5 rounded-xl text-xs font-bold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] flex items-center justify-center gap-2 cursor-pointer transition-all shadow-xs"
                                            >
                                                <span>
                                                    Retry Exam ({attemptInfoMap[test._id].used}/{attemptInfoMap[test._id].maxAtt} used)
                                                </span>
                                                <ArrowRight className="w-3.5 h-3.5" />
                                            </button>
                                        ) : (
                                            <Link to={`/exam/${test._id}`} className="w-full py-2.5 rounded-xl text-xs font-bold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] flex items-center justify-center gap-2 no-underline transition-all shadow-xs">
                                                <span>Start Exam</span>
                                                <ArrowRight className="w-3.5 h-3.5" />
                                            </Link>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </ScrollReveal>
            )}
        </div>
    );
};

export default StudentExams;
