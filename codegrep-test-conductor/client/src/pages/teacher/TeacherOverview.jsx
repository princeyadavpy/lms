import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Link } from 'react-router-dom';
import ScrollReveal from '../../components/ui/ScrollReveal';
import { ClipboardList, CheckCircle2, FileEdit, Plus } from 'lucide-react';

const TeacherOverview = () => {
    const [stats, setStats] = useState({ myTests: 0, activeTests: 0, draftTests: 0 });
    const [recentTests, setRecentTests] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchData = async () => {
            try {
                const res = await api.get('/tests');
                if (res.data.success) {
                    const tests = res.data.data;
                    setRecentTests(tests.slice(0, 6));
                    setStats({
                        myTests: tests.length,
                        activeTests: tests.filter(t => t.status === 'Active').length,
                        draftTests: tests.filter(t => t.status === 'Draft').length,
                    });
                }
            } catch (e) { console.error(e); }
            finally { setLoading(false); }
        };
        fetchData();
    }, []);

    const statCards = [
        { label: 'My Tests', value: stats.myTests, Icon: ClipboardList },
        { label: 'Active Tests', value: stats.activeTests, Icon: CheckCircle2 },
        { label: 'Draft Tests', value: stats.draftTests, Icon: FileEdit },
    ];

    const getStatusBadge = (status) => {
        const map = { Active: 'hl-badge-green', Draft: 'hl-badge-orange', Closed: 'hl-badge-red' };
        return map[status] || 'hl-badge-muted';
    };

    return (
        <div className="space-y-4 pb-5">
            {/* Welcome Banner */}
            <div className="rounded-2xl p-4 sm:p-5 relative overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] animate-fadeInUp">
                <div
                    className="absolute right-0 top-0 w-80 h-80 pointer-events-none opacity-40 blur-3xl"
                    style={{ background: 'radial-gradient(ellipse, var(--color-accent) 0%, transparent 70%)', transform: 'translate(30%, -30%)' }}
                />
                <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                    <div>
                        <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full text-xs font-bold bg-[var(--bg-elevated)] text-[var(--color-primary)] border border-[var(--border-subtle)]">
                            <span className="w-1.5 h-1.5 rounded-full animate-pulse bg-[var(--color-primary)]" />
                            <span>Teacher Portal</span>
                        </div>
                        <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-heading)] tracking-tight m-0">
                            Welcome back, Teacher
                        </h2>
                        <p className="text-sm mt-1.5 text-[var(--text-muted)] font-medium m-0">
                            Create assessments, manage question banks, and track student submissions.
                        </p>
                    </div>
                    <Link to="/teacher/create-test" className="th-btn-primary no-underline shrink-0">
                        <Plus className="w-4 h-4" />
                        <span>Create New Test</span>
                    </Link>
                </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {statCards.map(({ label, value, Icon }) => (
                    <div
                        key={label}
                        className="rounded-2xl p-6 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] hover:border-[var(--border-strong)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-hover)] transition-all duration-200 flex items-center justify-between gap-4"
                    >
                        <div>
                            <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] mb-1 m-0">{label}</p>
                            <p className="text-3xl font-extrabold text-[var(--text-heading)] tracking-tight m-0">{loading ? '—' : value}</p>
                        </div>
                        <div className="ref-icon-circle">
                            <Icon className="w-5 h-5" />
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Tests Table */}
            <ScrollReveal>
                <div className="rounded-3xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)]">
                    <div className="flex justify-between items-center px-5 py-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60">
                        <h3 className="font-bold text-base text-[var(--text-heading)] m-0">My Recent Tests</h3>
                        <Link to="/teacher/my-tests" className="text-xs font-bold text-[var(--color-primary)] hover:underline no-underline">
                            View All →
                        </Link>
                    </div>
                    <div className="overflow-x-auto">
                        <table className="hl-table">
                            <thead>
                                <tr>
                                    {['Title', 'Duration', 'Status', 'Published', 'Created'].map(h => (
                                        <th key={h}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {loading ? (
                                    <tr><td colSpan={5} className="text-center py-5"><div className="hl-spinner mx-auto" /></td></tr>
                                ) : recentTests.length === 0 ? (
                                    <tr>
                                        <td colSpan={5} className="text-center py-12">
                                            <p className="text-[var(--text-muted)] m-0">
                                                No tests yet.{' '}
                                                <Link to="/teacher/create-test" className="text-[var(--color-primary)] font-bold hover:underline no-underline">
                                                    Create your first test →
                                                </Link>
                                            </p>
                                        </td>
                                    </tr>
                                ) : recentTests.map(test => (
                                    <tr key={test._id}>
                                        <td className="font-bold text-[var(--text-heading)]">{test.title}</td>
                                        <td>{test.duration} min</td>
                                        <td><span className={`hl-badge ${getStatusBadge(test.status)}`}>{test.status}</span></td>
                                        <td><span className={`hl-badge ${test.published ? 'hl-badge-green' : 'hl-badge-muted'}`}>{test.published ? 'Yes' : 'No'}</span></td>
                                        <td className="text-xs text-[var(--text-muted)]">{new Date(test.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </ScrollReveal>
        </div>
    );
};

export default TeacherOverview;
