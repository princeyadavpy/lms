import React from 'react';
import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ui/ScrollReveal';
import { CheckSquare, ArrowRight } from 'lucide-react';

const statusConfig = {
    Submitted:      'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    'Under Review': 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30',
    Upcoming:       'bg-[var(--color-accent-soft)] text-[var(--color-primary)] border-[var(--border-subtle)]',
    Overdue:        'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/30',
    Evaluated:      'bg-[var(--color-accent-soft)] text-[var(--color-primary)] border-[var(--border-subtle)]',
};

const AssessmentsPortal = () => {
    const assessments = [];

    return (
        <div className="space-y-4 pb-5">
            {/* Header Banner */}
            <div className="rounded-2xl p-4 sm:p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] animate-fadeInUp">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--color-primary)] text-xs font-bold mb-3">
                    <CheckSquare size={13} />
                    <span>Assessments</span>
                </div>
                <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-heading)] tracking-tight m-0">
                    Centralized Assessments &amp; Practical Submissions
                </h1>
                <p className="text-sm text-[var(--text-muted)] mt-1.5 m-0">
                    Submit technical homework, coding problems, and review grading feedback from instructors.
                </p>
            </div>

            <ScrollReveal>
                {assessments.length === 0 ? (
                    <div className="p-10 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] text-center flex flex-col items-center gap-3">
                        <CheckSquare size={32} className="text-[var(--text-muted)]" />
                        <h3 className="text-base font-bold text-[var(--text-heading)] m-0">No Assessments Assigned Yet</h3>
                        <p className="text-xs text-[var(--text-muted)] m-0 max-w-md">
                            Course assignments and practical submissions will appear here once assigned or unlocked in your courses.
                        </p>
                        <Link
                            to="/student/courses"
                            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] no-underline transition-colors"
                        >
                            <span>Browse Courses</span>
                            <ArrowRight size={13} />
                        </Link>
                    </div>
                ) : (
                <div className="flex flex-col gap-4">
                    {assessments.map(ass => {
                        const stCls = statusConfig[ass.status] || statusConfig.Upcoming;
                        return (
                            <div
                                key={ass.id}
                                className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] hover:border-[var(--border-strong)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-hover)] flex flex-col gap-4 transition-all duration-200"
                            >
                                <div className="flex flex-wrap items-start justify-between gap-3">
                                    <div>
                                        <div className="flex flex-wrap items-center gap-2 mb-2">
                                            <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-primary)] border border-[var(--border-subtle)] uppercase tracking-wider">
                                                {ass.type}
                                            </span>
                                            <span className="text-xs text-[var(--text-muted)]">•</span>
                                            <span className="text-xs font-semibold text-[var(--text-secondary)]">{ass.courseName}</span>
                                        </div>
                                        <h3 className="text-base font-bold text-[var(--text-heading)] m-0">{ass.title}</h3>
                                    </div>
                                    <span className={`text-xs font-bold px-3.5 py-1 rounded-full border shrink-0 ${stCls}`}>
                                        {ass.status}
                                    </span>
                                </div>

                                {ass.score && (
                                    <div className="p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex flex-wrap items-start justify-between gap-3 text-xs">
                                        <div>
                                            <span className="text-[var(--text-muted)]">Awarded Score: </span>
                                            <strong className="text-emerald-600 dark:text-emerald-400 font-bold">{ass.score}</strong>
                                        </div>
                                        {ass.feedback && (
                                            <div className="text-[var(--text-body)] italic max-w-md">
                                                "{ass.feedback}"
                                            </div>
                                        )}
                                    </div>
                                )}

                                <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-wrap items-center justify-between gap-2 text-xs">
                                    <span className="text-[var(--text-muted)] font-medium">
                                        {ass.submittedAt ? `Submitted: ${ass.submittedAt}` : `Deadline: ${ass.deadline}`}
                                    </span>
                                    <Link
                                        to="/student/courses"
                                        className="inline-flex items-center gap-1.5 font-bold text-[var(--color-primary)] hover:underline no-underline"
                                    >
                                        <span>Go to Problem Workspace</span>
                                        <ArrowRight size={13} />
                                    </Link>
                                </div>
                            </div>
                        );
                    })}
                </div>
                )}
            </ScrollReveal>
        </div>
    );
};

export default AssessmentsPortal;
