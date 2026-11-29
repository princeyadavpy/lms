import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import { Award, CheckCircle2, ShieldCheck, AlertTriangle, ChevronRight, BarChart3 } from 'lucide-react';

function SubmissionDetail({ sub }) {
    const log = sub.proctorLog || {};
    const viols = [
        { label: 'Tab Switches', value: log.tabSwitches || 0 },
        { label: 'Fullscreen Exits', value: log.fullscreenExits || 0 },
        { label: 'Copy Attempts', value: log.copyAttempts || 0 },
        { label: 'Paste Attempts', value: log.pasteAttempts || 0 },
        { label: 'DevTools', value: log.devToolsDetected || 0 },
    ];
    const totalViols = viols.reduce((s, v) => s + v.value, 0);

    return (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-5 sm:px-5 py-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                    <h4 className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-3">
                        Your Results
                    </h4>
                    <div className="grid grid-cols-3 gap-3">
                        {[
                            { label: 'Score', val: `${sub.totalMarks ?? 0} pts` },
                            { label: 'Percentile', val: sub.percentile != null ? `${sub.percentile}%` : '—' },
                            { label: 'Rank', val: sub.rank != null ? `#${sub.rank}` : '—' },
                        ].map((item) => (
                            <div key={item.label} className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-3.5 text-center">
                                <div className="font-extrabold text-lg text-[var(--text-heading)]">{item.val}</div>
                                <div className="text-[11px] text-[var(--text-muted)] mt-0.5 font-medium">{item.label}</div>
                            </div>
                        ))}
                    </div>

                    {(sub.answers?.length || 0) > 0 && (
                        <div className="mt-5">
                            <h4 className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-2.5">
                                Your Answers
                            </h4>
                            <div className="space-y-2 max-h-48 overflow-y-auto pr-1">
                                {sub.answers.map((ans, i) => (
                                    <div key={i} className="flex items-start gap-3 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-xl px-3.5 py-2.5 text-xs">
                                        <span className="text-[var(--color-primary)] shrink-0 font-mono font-bold mt-0.5">Q{i + 1}</span>
                                        <span className="text-[var(--text-body)] truncate flex-1 font-medium">
                                            {typeof ans.answerData === 'string'
                                                ? ans.answerData.substring(0, 100)
                                                : JSON.stringify(ans.answerData)?.substring(0, 100)}
                                        </span>
                                        {ans.marks != null && (
                                            <span className={`shrink-0 font-bold ${
                                                ans.marks > 0 ? 'text-emerald-600 dark:text-emerald-400' : ans.marks < 0 ? 'text-rose-600 dark:text-rose-400' : 'text-[var(--text-muted)]'
                                            }`}>
                                                {ans.marks > 0 ? '+' : ''}{ans.marks} pt
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                <div>
                    <h4 className="text-xs font-bold text-[var(--text-muted)] uppercase tracking-wider mb-3">
                        Proctoring Summary
                    </h4>
                    {totalViols === 0 ? (
                        <div className="bg-emerald-500/10 border border-emerald-500/25 rounded-2xl p-5 text-center">
                            <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400 mx-auto mb-2" />
                            <p className="text-sm font-bold text-[var(--text-heading)] m-0">No violations recorded</p>
                            <p className="text-xs text-[var(--text-muted)] mt-1 m-0">Clean exam session</p>
                        </div>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                            {viols.filter(v => v.value > 0).map(v => (
                                <div key={v.label} className="bg-rose-500/10 border border-rose-500/25 rounded-2xl p-3 text-center">
                                    <AlertTriangle className="w-5 h-5 text-rose-600 dark:text-rose-400 mx-auto mb-1" />
                                    <div className="font-extrabold text-lg text-[var(--text-heading)]">{v.value}</div>
                                    <div className="text-[11px] font-semibold text-[var(--text-muted)]">{v.label}</div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

const MySubmissions = () => {
    const navigate = useNavigate();
    const [submissions, setSubmissions] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [expanded, setExpanded] = useState(null);

    useEffect(() => {
        api.get('/submissions/mine')
            .then(res => { if (res.data.success) setSubmissions(res.data.data); })
            .catch(() => setError('Failed to load your submissions.'))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return (
        <div className="flex items-center justify-center h-64 rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            <div className="hl-spinner w-8 h-8" />
        </div>
    );

    if (error) return (
        <div className="bg-rose-500/10 text-rose-700 dark:text-rose-300 border border-rose-500/30 rounded-2xl p-6 text-center font-semibold text-sm">
            {error}
        </div>
    );

    if (submissions.length === 0) return (
        <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] flex flex-col items-center justify-center py-20 text-center px-6">
            <div className="w-14 h-14 rounded-2xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center mb-4">
                <BarChart3 className="w-7 h-7 text-[var(--text-muted)]" />
            </div>
            <p className="font-bold text-lg text-[var(--text-heading)] m-0">No submissions yet</p>
            <p className="text-xs text-[var(--text-muted)] mt-1 mb-5">Complete an exam to see your results here</p>
            <button onClick={() => navigate('/student/exams')} className="th-btn-primary">
                Browse Exams →
            </button>
        </div>
    );

    return (
        <div className="space-y-4 animate-fadeInUp pb-6">
            {/* Stats Summary */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                    { label: 'Total Attempts', value: submissions.length, Icon: Award },
                    { label: 'Completed', value: submissions.filter(s => s.status === 'Submitted').length, Icon: CheckCircle2 },
                    { label: 'Best Score', value: `${Math.max(0, ...submissions.map(s => s.totalMarks || 0))} pts`, Icon: ShieldCheck },
                ].map(({ label, value, Icon }) => (
                    <div key={label} className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 flex items-center justify-between gap-4 shadow-[var(--shadow-card)]">
                        <div>
                            <div className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider mb-1">{label}</div>
                            <div className="font-extrabold text-[var(--text-heading)] text-2xl">{value}</div>
                        </div>
                        <div className="w-11 h-11 rounded-2xl bg-[var(--color-accent-soft)] text-[var(--color-primary)] flex items-center justify-center shrink-0">
                            <Icon className="w-5 h-5" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Submissions List */}
            <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] overflow-hidden">
                <div className="px-6 sm:px-5 py-5 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60">
                    <h2 className="text-lg font-extrabold text-[var(--text-heading)] tracking-tight m-0">My Exam Results</h2>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5 m-0">Click any row to view score breakdown and proctoring details</p>
                </div>

                <div className="divide-y divide-[var(--border-subtle)]">
                    {submissions.map(sub => {
                        const test = sub.testId;
                        const isOpen = expanded === sub._id;
                        const totalViols = (sub.proctorLog?.tabSwitches || 0) +
                            (sub.proctorLog?.fullscreenExits || 0) + (sub.proctorLog?.copyAttempts || 0) +
                            (sub.proctorLog?.pasteAttempts || 0) + (sub.proctorLog?.devToolsDetected || 0);

                        return (
                            <div key={sub._id}>
                                <div
                                    onClick={() => setExpanded(isOpen ? null : sub._id)}
                                    className={`px-6 sm:px-5 py-4 flex items-center gap-4 cursor-pointer transition-colors ${
                                        isOpen ? 'bg-[var(--color-accent-soft)]' : 'hover:bg-[var(--bg-elevated)]/50'
                                    }`}
                                >
                                    <div className="w-10 h-10 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--color-primary)] font-extrabold text-sm shrink-0">
                                        {test?.title?.charAt(0).toUpperCase() || '?'}
                                    </div>

                                    <div className="flex-1 min-w-0">
                                        <p className="font-bold text-sm text-[var(--text-heading)] truncate m-0">
                                            {test?.title || 'Unknown Test'}
                                        </p>
                                        <p className="text-xs mt-0.5 text-[var(--text-muted)] m-0">
                                            {sub.submitTime
                                                ? new Date(sub.submitTime).toLocaleString('en-IN', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })
                                                : 'In Progress'}
                                        </p>
                                    </div>

                                    <div className="text-center hidden sm:block px-3">
                                        <div className="font-extrabold text-sm text-[var(--text-heading)]">{sub.totalMarks ?? 0} pts</div>
                                        {sub.percentile != null && (
                                            <div className="text-[11px] font-semibold text-[var(--color-primary)]">Top {100 - sub.percentile}%</div>
                                        )}
                                    </div>

                                    <span className={`px-3 py-1 rounded-full text-xs font-bold border shrink-0 ${
                                        sub.status === 'Submitted'
                                            ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                                            : 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30'
                                    }`}>
                                        {sub.status}
                                    </span>

                                    {totalViols > 0 && (
                                        <span className="text-xs font-bold hidden md:inline px-2.5 py-1 rounded-full bg-rose-500/12 text-rose-700 dark:text-rose-300 border border-rose-500/30 shrink-0">
                                            {totalViols} Viol.
                                        </span>
                                    )}

                                    <ChevronRight className={`w-4 h-4 text-[var(--text-muted)] transition-transform shrink-0 ${isOpen ? 'rotate-90 text-[var(--color-primary)]' : ''}`} />
                                </div>

                                {isOpen && <SubmissionDetail sub={sub} />}
                            </div>
                        );
                    })}
                </div>
            </div>
        </div>
    );
};

export default MySubmissions;
