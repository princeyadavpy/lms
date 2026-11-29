import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import ScrollReveal from '../../components/ui/ScrollReveal';
import { HelpCircle, CheckCircle2, Lock, Clock, AlertCircle, ArrowRight } from 'lucide-react';

const statusConfig = {
    Completed: { cls: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30', label: 'Completed' },
    Available: { cls: 'bg-[var(--color-accent-soft)] text-[var(--color-primary)] border-[var(--border-subtle)]', label: 'Available' },
    Locked:    { cls: 'bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--border-subtle)]', label: 'Locked' },
    Pending:   { cls: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30', label: 'Pending' },
};

const QuizzesPortal = () => {
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [selectedCourseFilter, setSelectedCourseFilter] = useState('ALL');
    const [selectedStatusFilter, setSelectedStatusFilter] = useState('ALL');

    useEffect(() => {
        api.get('/courses').then(res => {
            if (res.data.success) setCourses(res.data.data);
        }).catch(console.error).finally(() => setLoading(false));
    }, []);

    const dynamicQuizzes = courses.flatMap(c =>
        (c.quizzes || []).map(q => ({
            id: `${c._id}-${q.moduleId}`,
            title: q.title,
            courseName: c.title,
            courseId: c._id,
            moduleId: q.moduleId,
            status: q.isCompleted ? 'Completed' : (q.isLocked ? 'Locked' : 'Available'),
            score: q.score || 0,
            maxMarks: q.maxMarks || 20,
            percentage: q.percentage || 0,
            attempts: q.attemptsCount || 0,
            timeLimit: q.timeLimit || 15,
            questionsCount: q.questionsCount || 4,
            prerequisite: `Complete all topics in ${q.moduleTitle} to unlock examination`
        }))
    );

    const fallbackQuizzes = [
        { id: 'q1', title: 'Quiz 01: Python Variables and Operations', courseName: 'Programming in Python', courseId: courses[0]?._id, status: 'Completed', score: 20, maxMarks: 20, percentage: 100, attempts: 1, timeLimit: 15 },
        { id: 'q2', title: 'Quiz 02: Control Flow & Branching', courseName: 'Programming in Python', courseId: courses[0]?._id, status: 'Available', maxMarks: 20, attempts: 0, timeLimit: 15 },
        { id: 'q3', title: "Module 01: Programming Fundamentals & C Life Cycle Exam", courseName: "Programming in 'C'", courseId: courses.find(c => c.category === 'C')?._id, status: 'Available', maxMarks: 20, attempts: 0, timeLimit: 15 },
        { id: 'q4', title: "Module 02: 'C' Tokens & Data Types Exam", courseName: "Programming in 'C'", courseId: courses.find(c => c.category === 'C')?._id, status: 'Locked', prerequisite: "Complete all topics in Module 02: 'C' Tokens", maxMarks: 20, attempts: 0, timeLimit: 15 },
    ];

    const displayQuizzes = dynamicQuizzes.length > 0 ? dynamicQuizzes : fallbackQuizzes;

    const filteredQuizzes = displayQuizzes.filter(q => {
        if (selectedCourseFilter !== 'ALL' && q.courseId !== selectedCourseFilter) return false;
        if (selectedStatusFilter !== 'ALL' && q.status !== selectedStatusFilter) return false;
        return true;
    });

    return (
        <div className="space-y-4 pb-5">
            {/* Header Banner */}
            <div className="rounded-2xl p-4 sm:p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] animate-fadeInUp">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--color-primary)] text-xs font-bold mb-3">
                            <HelpCircle size={13} />
                            <span>Knowledge Quizzes</span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-heading)] tracking-tight m-0">
                            Centralized Quizzes Portal
                        </h1>
                        <p className="text-sm text-[var(--text-muted)] mt-1.5 m-0">
                            Review available module checks, test your conceptual knowledge, and unlock subsequent curriculum.
                        </p>
                    </div>

                    {courses.length > 0 && (
                        <select
                            value={selectedCourseFilter}
                            onChange={e => setSelectedCourseFilter(e.target.value)}
                            aria-label="Filter by course"
                            className="th-input w-full md:w-64 cursor-pointer"
                        >
                            <option value="ALL">All Courses</option>
                            {courses.map(c => (
                                <option key={c._id} value={c._id}>{c.title}</option>
                            ))}
                        </select>
                    )}
                </div>

                {/* Filter Pills */}
                <div className="flex flex-wrap gap-2 items-center pt-5 mt-5 border-t border-[var(--border-subtle)]">
                    {['ALL', 'Available', 'Completed', 'Locked'].map(st => {
                        const active = selectedStatusFilter === st;
                        const count = st === 'ALL' ? displayQuizzes.length : displayQuizzes.filter(q => q.status === st).length;
                        return (
                            <button
                                key={st}
                                type="button"
                                onClick={() => setSelectedStatusFilter(st)}
                                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold cursor-pointer border transition-all ${
                                    active
                                        ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] border-transparent shadow-xs'
                                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-heading)]'
                                }`}
                            >
                                {st === 'ALL' ? `All Quizzes (${count})` : `${st} (${count})`}
                            </button>
                        );
                    })}
                </div>
            </div>

            {loading ? (
                <div className="flex justify-center items-center h-48 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                    <div className="hl-spinner w-8 h-8" />
                </div>
            ) : (
                <ScrollReveal>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                        {filteredQuizzes.map(quiz => {
                            const st = statusConfig[quiz.status] || statusConfig.Available;
                            const isCompleted = quiz.status === 'Completed';
                            const isLocked = quiz.status === 'Locked';

                            return (
                                <div
                                    key={quiz.id}
                                    className={`p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col justify-between gap-4 transition-all duration-200 ${
                                        isLocked ? 'opacity-75' : 'hover:border-[var(--border-strong)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-hover)]'
                                    }`}
                                >
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between gap-2">
                                            <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)] max-w-[190px] truncate">
                                                {quiz.courseName}
                                            </span>
                                            <div className="flex items-center gap-1.5 text-xs font-bold text-[var(--color-primary)] shrink-0">
                                                {isCompleted ? <CheckCircle2 size={14} className="text-emerald-600 dark:text-emerald-400" /> : isLocked ? <Lock size={14} className="text-[var(--text-muted)]" /> : <Clock size={14} />}
                                                <span>{isCompleted ? `${quiz.score}/${quiz.maxMarks}` : st.label}</span>
                                            </div>
                                        </div>

                                        <div>
                                            <h3 className="text-sm font-bold text-[var(--text-heading)] m-0 mb-1.5 leading-snug">
                                                {quiz.title}
                                            </h3>
                                            {isLocked ? (
                                                <p className="flex items-start gap-1.5 text-xs text-amber-700 dark:text-amber-300 m-0">
                                                    <AlertCircle size={13} className="mt-0.5 shrink-0" />
                                                    <span>{quiz.prerequisite}</span>
                                                </p>
                                            ) : (
                                                <p className="text-xs text-[var(--text-muted)] m-0">
                                                    {quiz.timeLimit} mins • Max {quiz.maxMarks} marks • {quiz.attempts}/3 attempts
                                                </p>
                                            )}
                                        </div>
                                    </div>

                                    <div className="pt-3 border-t border-[var(--border-subtle)] flex items-center justify-between gap-2">
                                        {isLocked ? (
                                            <span className="text-xs text-[var(--text-muted)] italic">Complete prerequisites</span>
                                        ) : isCompleted ? (
                                            <Link
                                                to={quiz.courseId ? `/student/courses/${quiz.courseId}/learn` : '/student'}
                                                className="text-xs font-bold text-[var(--color-primary)] hover:underline no-underline inline-flex items-center gap-1"
                                            >
                                                <span>Review Solutions</span>
                                                <ArrowRight size={13} />
                                            </Link>
                                        ) : (
                                            <Link
                                                to={quiz.courseId ? `/student/courses/${quiz.courseId}/learn` : '/student'}
                                                className="px-4 py-2 rounded-[10px] text-xs font-semibold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] no-underline transition-all shadow-2xs"
                                            >
                                                Start Quiz
                                            </Link>
                                        )}
                                        <span className={`text-[11px] px-2.5 py-0.5 rounded-full font-bold border ${st.cls}`}>
                                            {quiz.status}
                                        </span>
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

export default QuizzesPortal;
