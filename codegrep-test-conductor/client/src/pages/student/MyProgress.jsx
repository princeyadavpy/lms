import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { AuthContext } from '../../contexts/AuthContext';
import ScrollReveal from '../../components/ui/ScrollReveal';
import { TrendingUp, BookOpen, Award, GraduationCap, ArrowRight, Clock } from 'lucide-react';

const MyProgress = () => {
    const { user } = useContext(AuthContext);
    const [courses, setCourses] = useState([]);
    const [backendProgressMap, setBackendProgressMap] = useState({});
    const [localProgressMap, setLocalProgressMap] = useState(() => {
        try {
            return JSON.parse(localStorage.getItem('higen_student_progress') || '{}');
        } catch {
            return {};
        }
    });
    const [loading, setLoading] = useState(true);

    const fetchProgress = async () => {
        try {
            const [cRes, pRes] = await Promise.allSettled([
                api.get('/courses'),
                api.get('/courses/progress/my')
            ]);
            if (cRes.status === 'fulfilled' && cRes.value.data?.success) {
                setCourses(cRes.value.data.data || []);
            }
            if (pRes.status === 'fulfilled' && pRes.value.data?.success) {
                setBackendProgressMap(pRes.value.data.data || {});
            }
            try {
                setLocalProgressMap(JSON.parse(localStorage.getItem('higen_student_progress') || '{}'));
            } catch { /* ignore */ }
        } catch (err) {
            console.error('Failed to load progress:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProgress();

        const handleProgressUpdated = async (e) => {
            try {
                const stored = JSON.parse(localStorage.getItem('higen_student_progress') || '{}');
                setLocalProgressMap(stored);
                if (e?.detail?.courseId && e?.detail?.overallPercentage !== undefined) {
                    setCourses(prev => prev.map(c => {
                        const cIdStr = c._id ? c._id.toString() : '';
                        const targetIdStr = e.detail.courseId.toString();
                        if (cIdStr === targetIdStr || c.code === e.detail.courseId) {
                            return { ...c, overallPercentage: e.detail.overallPercentage };
                        }
                        return c;
                    }));
                }
                const pRes = await api.get('/courses/progress/my');
                if (pRes.data?.success) setBackendProgressMap(pRes.data.data || {});
            } catch { /* ignore */ }
        };

        const handleWindowFocus = () => fetchProgress();
        window.addEventListener('focus', handleWindowFocus);
        window.addEventListener('course-progress-updated', handleProgressUpdated);
        window.addEventListener('storage', handleProgressUpdated);
        return () => {
            window.removeEventListener('focus', handleWindowFocus);
            window.removeEventListener('course-progress-updated', handleProgressUpdated);
            window.removeEventListener('storage', handleProgressUpdated);
        };
    }, []);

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

    const getTimeSpent = (course) => {
        const cId = course._id ? course._id.toString() : '';
        const mins = backendProgressMap[cId]?.totalTimeSpentMinutes ?? course.timeSpentMinutes ?? 0;
        return Math.floor(Number(mins) || 0);
    };

    const enrolledCourses = courses.filter(c => c.isEnrolled !== false);
    const displayCourses = enrolledCourses.length > 0 ? enrolledCourses : courses;

    const avgCompletion = displayCourses.length > 0
        ? Math.round(displayCourses.reduce((sum, c) => sum + getCourseProgress(c), 0) / displayCourses.length)
        : 0;
    const completedTracks = displayCourses.filter(c => getCourseProgress(c) >= 100).length;
    const totalMinutes = displayCourses.reduce((sum, c) => sum + getTimeSpent(c), 0);

    return (
        <div className="space-y-4 pb-5">
            {/* Header Banner */}
            <div className="rounded-2xl p-4 sm:p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] animate-fadeInUp">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--color-primary)] text-xs font-bold mb-3">
                    <TrendingUp size={13} />
                    <span>Analytics</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-heading)] tracking-tight m-0">
                    My Learning Analytics &amp; Progress
                </h1>
                <p className="text-sm text-[var(--text-muted)] mt-1.5 m-0">
                    Real-time completion tracking across your enrolled courses, modules, quizzes, and coding labs.
                </p>
            </div>

            {/* Profile Overview Card */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                    <div className="w-14 h-14 rounded-full bg-[var(--color-primary)] text-[var(--color-primary-text)] flex items-center justify-center text-xl font-extrabold shrink-0 shadow-sm">
                        {user?.name?.charAt(0).toUpperCase() || 'S'}
                    </div>
                    <div>
                        <h2 className="text-lg font-extrabold text-[var(--text-heading)] m-0 mb-1">
                            {user?.name || 'Student'}
                        </h2>
                        {(institutionName || batchName) && (
                            <div className="flex flex-wrap items-center gap-2 text-xs text-[var(--text-muted)]">
                                {institutionName && (
                                    <span className="inline-flex items-center gap-1 font-semibold text-[var(--color-primary)]">
                                        <GraduationCap size={13} />
                                        {institutionName}
                                    </span>
                                )}
                                {institutionName && batchName && <span>•</span>}
                                {batchName && <span className="font-semibold text-[var(--text-secondary)]">{batchName}</span>}
                            </div>
                        )}
                    </div>
                </div>

                <div className="flex items-center gap-4 text-center bg-[var(--bg-elevated)] px-5 py-3 rounded-2xl border border-[var(--border-subtle)]">
                    <div>
                        <span className="text-[10px] text-[var(--text-muted)] block uppercase font-bold tracking-wider">Overall Mastery</span>
                        <span className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400">{avgCompletion}%</span>
                    </div>
                    <div className="w-px h-9 bg-[var(--border-subtle)]" />
                    <div>
                        <span className="text-[10px] text-[var(--text-muted)] block uppercase font-bold tracking-wider">Completed Tracks</span>
                        <span className="text-xl font-extrabold text-[var(--color-primary)]">{completedTracks} / {displayCourses.length}</span>
                    </div>
                    {totalMinutes > 0 && (
                        <>
                            <div className="w-px h-9 bg-[var(--border-subtle)] hidden sm:block" />
                            <div className="hidden sm:block">
                                <span className="text-[10px] text-[var(--text-muted)] block uppercase font-bold tracking-wider">Time Studied</span>
                                <span className="text-xl font-extrabold text-[var(--text-heading)]">{totalMinutes}m</span>
                            </div>
                        </>
                    )}
                </div>
            </div>

            {/* Courses Completion */}
            <ScrollReveal>
                <div className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-base font-extrabold text-[var(--text-heading)] m-0 flex items-center gap-2">
                            <Award size={18} className="text-[var(--color-primary)]" />
                            <span>Enrolled Curriculum Completion</span>
                        </h3>
                        <span className="text-xs font-semibold text-[var(--text-muted)]">
                            {displayCourses.length} Tracks
                        </span>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-12">
                            <div className="hl-spinner w-7 h-7" />
                        </div>
                    ) : displayCourses.length === 0 ? (
                        <div className="p-6 text-center rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs text-[var(--text-muted)]">
                            No enrolled courses found yet.
                        </div>
                    ) : (
                        <div className="space-y-3">
                            {displayCourses.map((course) => {
                                const pct = getCourseProgress(course);
                                const mins = getTimeSpent(course);
                                return (
                                    <div
                                        key={course._id}
                                        className="p-4 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors space-y-3"
                                    >
                                        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                                            <div className="flex items-center gap-2.5 min-w-0">
                                                <span className="w-8 h-8 rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
                                                    <BookOpen size={15} />
                                                </span>
                                                <div className="min-w-0">
                                                    <h4 className="text-sm font-bold text-[var(--text-heading)] m-0 truncate">{course.title}</h4>
                                                    <div className="flex flex-wrap items-center gap-2 text-[11px] text-[var(--text-muted)] mt-0.5">
                                                        <span>Est. Duration: {course.estimatedTotalHours || 35} Hours</span>
                                                        {mins > 0 && (
                                                            <>
                                                                <span>•</span>
                                                                <span className="inline-flex items-center gap-1">
                                                                    <Clock size={11} />
                                                                    {mins} min spent
                                                                </span>
                                                            </>
                                                        )}
                                                    </div>
                                                </div>
                                            </div>
                                            <div className="flex items-center gap-3 shrink-0">
                                                <span className={`text-xs font-extrabold ${pct >= 100 ? 'text-emerald-600 dark:text-emerald-400' : 'text-[var(--color-primary)]'}`}>
                                                    {pct}% Complete
                                                </span>
                                                <Link
                                                    to={`/student/courses/${course._id}/learn`}
                                                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-semibold bg-[var(--bg-surface)] text-[var(--text-heading)] border border-[var(--border-subtle)] hover:border-[var(--color-primary)] hover:text-[var(--color-primary)] no-underline transition-colors"
                                                >
                                                    <span>{pct >= 100 ? 'Review' : 'Continue'}</span>
                                                    <ArrowRight size={11} />
                                                </Link>
                                            </div>
                                        </div>
                                        <div className="h-2 rounded-full bg-[var(--bg-surface)] overflow-hidden border border-[var(--border-subtle)]">
                                            <div
                                                className={`h-full rounded-full transition-all duration-500 ${pct >= 100 ? 'bg-emerald-500' : 'bg-[var(--color-primary)]'}`}
                                                style={{ width: `${pct}%` }}
                                            />
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                    )}
                </div>
            </ScrollReveal>
        </div>
    );
};

export default MyProgress;
