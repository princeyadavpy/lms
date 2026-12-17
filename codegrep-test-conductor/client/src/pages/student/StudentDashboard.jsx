import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { AuthContext } from '../../contexts/AuthContext';
import { getUserStorageId, getLocalStudentProgress } from '../../utils/studentStorage';
import ScrollReveal from '../../components/ui/ScrollReveal';
import {
    BookOpen, Code2, HelpCircle, Award, BarChart3,
    GraduationCap, ArrowRight, Play, Sparkles, Compass
} from 'lucide-react';

const ActionLink = ({ to, children, variant = 'primary' }) => (
    <Link
        to={to}
        className={`px-4 py-2 rounded-[10px] text-xs font-semibold transition-all inline-flex items-center gap-1.5 shadow-2xs cursor-pointer no-underline whitespace-nowrap ${
            variant === 'primary'
                ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)]'
                : 'bg-[var(--bg-elevated)] text-[var(--text-heading)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:bg-[var(--color-accent-soft)]'
        }`}
    >
        {children}
    </Link>
);

const StudentDashboard = () => {
    const { user } = useContext(AuthContext);
    const userStorageId = getUserStorageId(user);
    const [courses, setCourses] = useState([]);
    const [labs, setLabs] = useState([]);
    const [loading, setLoading] = useState(true);
    const [localProgressMap, setLocalProgressMap] = useState(() => getLocalStudentProgress(userStorageId));
    const [backendProgressMap, setBackendProgressMap] = useState({});

    const fetchDashboardData = async () => {
        try {
            const [cRes, lRes, pRes] = await Promise.allSettled([
                api.get('/courses'),
                api.get('/labs'),
                api.get('/courses/progress/my')
            ]);
            if (cRes.status === 'fulfilled' && cRes.value.data.success) {
                setCourses(cRes.value.data.data || []);
            } else {
                try {
                    const retryRes = await api.get('/courses');
                    setCourses(retryRes.data?.data || []);
                } catch {
                    setCourses(prev => prev);
                }
            }
            if (lRes.status === 'fulfilled' && lRes.value.data.success) {
                setLabs(lRes.value.data.data);
            }
            if (pRes.status === 'fulfilled' && pRes.value.data.success) {
                setBackendProgressMap(pRes.value.data.data);
            }
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setLocalProgressMap(getLocalStudentProgress(userStorageId));
        fetchDashboardData();

        const handleProgressUpdated = async (e) => {
            try {
                const stored = getLocalStudentProgress(userStorageId);
                setLocalProgressMap(stored);
                if (e.detail?.courseId && e.detail?.overallPercentage !== undefined) {
                    setCourses(prev => prev.map(c => {
                        const cIdStr = c._id ? c._id.toString() : '';
                        const targetIdStr = e.detail.courseId.toString();
                        if (cIdStr === targetIdStr || c.code === e.detail.courseId) {
                            return { ...c, overallPercentage: e.detail.overallPercentage };
                        }
                        return c;
                    }));
                    try {
                        const pRes = await api.get('/courses/progress/my');
                        if (pRes.data.success) setBackendProgressMap(pRes.data.data);
                    } catch { }
                }
            } catch (err) {
                console.error(err);
            }
        };

        const handleWindowFocus = () => fetchDashboardData();
        window.addEventListener('focus', handleWindowFocus);
        window.addEventListener('course-progress-updated', handleProgressUpdated);
        window.addEventListener('storage', handleProgressUpdated);
        return () => {
            window.removeEventListener('focus', handleWindowFocus);
            window.removeEventListener('course-progress-updated', handleProgressUpdated);
            window.removeEventListener('storage', handleProgressUpdated);
        };
    }, [userStorageId]);

    const institutionName = user?.institutionId?.name || user?.orgId?.name || '';
    const batchName = user?.batchIds?.[0]?.name || '';

    const getCourseProgress = (course) => {
        const cId = course._id ? course._id.toString() : '';
        const cCode = course.code;
        const bPct = cId && backendProgressMap[cId]?.overallPercentage ? Number(backendProgressMap[cId].overallPercentage) : 0;
        const lPctId = cId && localProgressMap[cId]?.overallPercentage ? Number(localProgressMap[cId].overallPercentage) : 0;
        const lPctCode = cCode && localProgressMap[cCode]?.overallPercentage ? Number(localProgressMap[cCode].overallPercentage) : 0;
        const cPct = course.overallPercentage ? Number(course.overallPercentage) : 0;
        return Math.min(100, Math.max(0, Math.round(Math.max(bPct, lPctId, lPctCode, cPct))));
    };

    const enrolledCourses = courses.filter(c => c.isEnrolled !== false);
    const activeCourseList = enrolledCourses;
    const sortedForResume = [...activeCourseList].sort((a, b) => {
        const aId = a._id ? a._id.toString() : '';
        const bId = b._id ? b._id.toString() : '';
        const aTime = localProgressMap[aId]?.lastUpdated || backendProgressMap[aId]?.lastAccessedAt || '';
        const bTime = localProgressMap[bId]?.lastUpdated || backendProgressMap[bId]?.lastAccessedAt || '';
        if (aTime && bTime && aTime !== bTime) return bTime.localeCompare(aTime);
        return getCourseProgress(b) - getCourseProgress(a);
    });
    const displayCourses = sortedForResume.slice(0, 2);
    const displayLabs = labs.slice(0, 2);

    const readyQuizzes = activeCourseList.flatMap(c =>
        (c.quizzes || [])
            .filter(q => !q.isLocked && !q.isCompleted)
            .map(q => ({
                id: `${c._id}-${q.moduleId}`,
                title: q.title,
                courseName: c.title,
                courseId: c._id
            }))
    );
    const upcomingQuizzes = readyQuizzes.slice(0, 2);
    const avgProgress = activeCourseList.length > 0
        ? activeCourseList.reduce((sum, c) => sum + getCourseProgress(c), 0) / activeCourseList.length
        : 0;

    const stats = [
        { label: 'Active Courses', value: `${activeCourseList.length}`, sub: 'Enrolled Modules', icon: BookOpen },
        { label: 'Lab Exercises', value: `${labs.length}`, sub: 'Practice Challenges', icon: Code2 },
        { label: 'Quizzes Ready', value: `${readyQuizzes.length}`, sub: 'Knowledge Checks', icon: HelpCircle },
        { label: 'Overall Progress', value: `${Math.round(avgProgress)}%`, sub: 'Curriculum Mastery', icon: Award },
    ];

    if (loading) {
        return (
            <div className="flex flex-col gap-4 pb-6 font-sans animate-pulse">
                <div className="rounded-3xl p-6 sm:p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                    <div className="h-6 w-56 bg-[var(--bg-elevated)] rounded-full mb-4" />
                    <div className="h-9 w-72 bg-[var(--bg-elevated)] rounded-xl mb-2" />
                    <div className="h-4 w-96 max-w-full bg-[var(--bg-elevated)] rounded-lg" />
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-6 pt-6 border-t border-[var(--border-subtle)]">
                        {[0, 1, 2, 3].map(i => (
                            <div key={i} className="p-4 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] h-24" />
                        ))}
                    </div>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="flex flex-col gap-3.5">
                        <div className="h-28 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]" />
                        <div className="h-28 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]" />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                        <div className="h-44 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]" />
                        <div className="h-44 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]" />
                    </div>
                </div>
            </div>
        );
    }

    return (
        <div className="flex flex-col gap-4 pb-6 font-sans">
            {/* ── Welcome Banner Card (Trainers Hive Style) ──────────────── */}
            <section className="rounded-2xl p-4 sm:px-5 sm:py-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] animate-fadeInUp">
                <div className="flex flex-wrap items-center justify-between gap-5">
                    <div>
                        {(institutionName || batchName) && (
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--color-primary)] text-xs font-semibold mb-2.5">
                                <GraduationCap size={14} />
                                {institutionName && <span>{institutionName}</span>}
                                {institutionName && batchName && <span className="opacity-40">•</span>}
                                {batchName && <span className="text-[var(--text-secondary)] font-medium">{batchName}</span>}
                            </div>
                        )}

                        <h1 className="text-2xl sm:text-[28px] font-bold text-[var(--text-heading)] tracking-tight leading-tight m-0" style={{ fontFamily: 'var(--font-heading)' }}>
                            Welcome back, {user?.name?.split(' ')[0] || 'Student'}
                        </h1>
                        <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-1.5 max-w-xl leading-relaxed m-0">
                            Focus on active courses, coding lab exercises, and curriculum progression.
                        </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                        <ActionLink to="/student/courses">
                            <Compass size={15} />
                            <span>Browse Courses</span>
                        </ActionLink>
                        <ActionLink to="/student/exams" variant="outline">
                            <Award size={15} />
                            <span>Go to Exams</span>
                        </ActionLink>
                    </div>
                </div>
            </section>

            {/* ── Independent KPI Stats Row (Matches Reference Layout) ───── */}
            <section className="grid grid-cols-2 lg:grid-cols-4 gap-3">
                {stats.map((s, i) => {
                    const Icon = s.icon;
                    return (
                        <div
                            key={i}
                            className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-hover)] transition-all duration-200 flex items-center justify-between gap-3 min-w-0"
                        >
                            <div className="min-w-0">
                                <div className="text-xs font-medium text-[var(--text-muted)] truncate mb-1">
                                    {s.label}
                                </div>
                                <div className="text-2xl sm:text-[26px] font-bold text-[var(--text-heading)] tracking-tight leading-none" style={{ fontFamily: 'var(--font-heading)' }}>
                                    {s.value}
                                </div>

                            </div>
                            <div className="w-10 h-10 rounded-full bg-[var(--color-accent-soft)] border border-[var(--border-subtle)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
                                <Icon size={18} strokeWidth={1.9} />
                            </div>
                        </div>
                    );
                })}
            </section>

            {/* ── 2 Column: Resume Learning + Recommended Labs ──────────── */}
            <ScrollReveal>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    {/* Resume Learning */}
                    <div className="rounded-2xl p-4 sm:p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="w-8 h-8 rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-primary)] flex items-center justify-center">
                                    <BookOpen size={16} />
                                </span>
                                <h2 className="text-base font-bold text-[var(--text-heading)] m-0">Resume Learning</h2>
                            </div>
                            <Link to="/student/courses" className="text-xs font-semibold text-[var(--color-primary)] hover:underline no-underline inline-flex items-center gap-1">
                                <span>View All</span>
                                <ArrowRight size={13} />
                            </Link>
                        </div>

                        {displayCourses.length === 0 ? (
                            <div className="flex-1 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-6 flex flex-col items-center justify-center text-center gap-2">
                                <BookOpen size={24} className="text-[var(--text-muted)]" />
                                <p className="text-xs font-semibold text-[var(--text-heading)] m-0">No Active Courses Yet</p>
                                <p className="text-xs text-[var(--text-muted)] m-0">Courses assigned or enrolled for your account will appear here.</p>
                                <ActionLink to="/student/courses" variant="outline">Browse Courses</ActionLink>
                            </div>
                        ) : (
                        <div className="flex flex-col gap-3.5">
                            {displayCourses.map((course) => {
                                const progress = getCourseProgress(course);
                                const grade = progress > 0 ? `${progress}%` : '0%';
                                const cId = course._id ? course._id.toString() : '';
                                const progData = backendProgressMap[cId];
                                const totalMins = progData?.totalTimeSpentMinutes || course.timeSpentMinutes || 0;
                                const timeSpent = totalMins > 0 ? `${Math.floor(totalMins)}min` : '0min';

                                return (
                                    <div
                                        key={course._id}
                                        className="p-5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-hover)] transition-all duration-200"
                                    >
                                        <div className="flex items-start justify-between gap-4">
                                            <div className="flex-1 min-w-0">
                                                <h3 className="text-sm font-bold text-[var(--text-heading)] mb-1 truncate">
                                                    {course.title}
                                                </h3>
                                                <p className="text-xs text-[var(--text-muted)] font-medium m-0">
                                                    Progress: <strong className="text-[var(--text-heading)]">{grade}</strong>
                                                    {' • '}
                                                    Time Spent: <strong className="text-[var(--text-heading)]">{timeSpent}</strong>
                                                </p>
                                            </div>
                                            <ActionLink to={`/student/courses/${course._id}/learn`}>
                                                <Play size={12} className="fill-current" />
                                                <span>Continue</span>
                                            </ActionLink>
                                        </div>
                                        <div className="mt-4 flex items-center gap-3">
                                            <div className="flex-1 h-2 rounded-full bg-[var(--bg-surface)] overflow-hidden border border-[var(--border-subtle)]">
                                                <div
                                                    className="h-full bg-[var(--color-primary)] rounded-full transition-all duration-500"
                                                    style={{ width: `${progress}%` }}
                                                />
                                            </div>
                                            <span className="text-xs font-bold text-[var(--text-heading)] min-w-[34px] text-right font-mono">
                                                {progress}%
                                            </span>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        )}
                    </div>

                    {/* Recommended Labs */}
                    <div className="rounded-2xl p-4 sm:p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                                <span className="w-8 h-8 rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-primary)] flex items-center justify-center">
                                    <Code2 size={16} />
                                </span>
                                <h2 className="text-base font-bold text-[var(--text-heading)] m-0">Practice Coding Labs</h2>
                            </div>
                            <Link to="/student/labs" className="text-xs font-semibold text-[var(--color-primary)] hover:underline no-underline inline-flex items-center gap-1">
                                <span>View All Labs</span>
                                <ArrowRight size={13} />
                            </Link>
                        </div>

                        {displayLabs.length === 0 ? (
                            <div className="flex-1 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-6 flex flex-col items-center justify-center text-center gap-2">
                                <Code2 size={24} className="text-[var(--text-muted)]" />
                                <p className="text-xs font-semibold text-[var(--text-heading)] m-0">No Labs Assigned Yet</p>
                                <p className="text-xs text-[var(--text-muted)] m-0">Practice labs assigned to your batch will appear here.</p>
                                <ActionLink to="/student/labs" variant="outline">Open Labs</ActionLink>
                            </div>
                        ) : (
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 flex-1">
                                {displayLabs.map((lab) => {
                                    const score = lab.userScore != null ? `${lab.userScore}/${lab.maxScore || 50}` : `Max ${lab.maxScore || 50} pts`;
                                    return (
                                        <div
                                            key={lab._id}
                                            className="p-5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-hover)] flex flex-col justify-between gap-4 transition-all duration-200"
                                        >
                                            <div>
                                                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-primary)] border border-[var(--border-subtle)] text-[10px] font-bold uppercase tracking-wider mb-2.5">
                                                    <Code2 size={11} /> {lab.language || 'LAB'}
                                                </div>
                                                <h3 className="text-xs font-bold text-[var(--text-heading)] mb-2 leading-snug line-clamp-2">
                                                    {lab.title}
                                                </h3>
                                                <p className="flex items-center gap-1.5 text-xs font-bold text-[var(--text-secondary)] mb-2 m-0">
                                                    <BarChart3 size={13} /> Score: {score}
                                                </p>
                                                <div className="h-1.5 rounded-full bg-[var(--bg-surface)] overflow-hidden">
                                                    <div className="w-full h-full bg-[var(--color-secondary)] rounded-full" />
                                                </div>
                                            </div>
                                            <ActionLink to={`/student/labs/${lab._id}`}>Open Studio</ActionLink>
                                        </div>
                                    );
                                })}
                            </div>
                        )}
                    </div>
                </div>
            </ScrollReveal>

            {/* ── Up Next: Quizzes & Quick Actions ──────────────────────── */}
            <ScrollReveal delay={70}>
                <div className="rounded-2xl p-4 sm:p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col gap-3">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <span className="w-8 h-8 rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-primary)] flex items-center justify-center">
                                <Sparkles size={16} />
                            </span>
                            <h2 className="text-base font-bold text-[var(--text-heading)] m-0">Up Next For You</h2>
                        </div>
                        <Link to="/student/quizzes" className="text-xs font-semibold text-[var(--color-primary)] hover:underline no-underline inline-flex items-center gap-1">
                            <span>All Quizzes</span>
                            <ArrowRight size={13} />
                        </Link>
                    </div>

                    {upcomingQuizzes.length === 0 ? (
                        <div className="rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-6 flex flex-col items-center justify-center text-center gap-2">
                            <HelpCircle size={24} className="text-[var(--text-muted)]" />
                            <p className="text-xs font-semibold text-[var(--text-heading)] m-0">No Quizzes Ready Yet</p>
                            <p className="text-xs text-[var(--text-muted)] m-0">Complete module lessons in your enrolled courses to unlock quizzes.</p>
                            <ActionLink to="/student/quizzes" variant="outline">View Quizzes</ActionLink>
                        </div>
                    ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                        {upcomingQuizzes.map(quiz => (
                            <div
                                key={quiz.id}
                                className="p-5 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-hover)] flex items-center justify-between gap-4 transition-all duration-200"
                            >
                                <div className="min-w-0">
                                    <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-primary)] border border-[var(--border-subtle)] text-[10px] font-bold uppercase tracking-wider mb-2">
                                        <HelpCircle size={11} /> QUIZ
                                    </div>
                                    <h3 className="text-sm font-bold text-[var(--text-heading)] mb-1 truncate">{quiz.title}</h3>
                                    <p className="text-xs text-[var(--text-muted)] font-medium m-0 truncate">{quiz.courseName}</p>
                                </div>
                                <ActionLink to={quiz.courseId ? `/student/courses/${quiz.courseId}/learn` : '/student/quizzes'}>
                                    Take Quiz
                                </ActionLink>
                            </div>
                        ))}
                    </div>
                    )}
                </div>
            </ScrollReveal>
        </div>
    );
};

export default StudentDashboard;
