import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { Link } from 'react-router-dom';
import { Plus, Copy, Check, ClipboardList } from 'lucide-react';

const statusBadge = (status) => {
    const colors = {
        Active: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
        Draft: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30',
        Completed: 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
    };
    return `px-2.5 py-0.5 rounded-full border text-[11px] font-bold ${colors[status] || 'bg-[var(--bg-elevated)] text-[var(--text-muted)] border-[var(--border-subtle)]'}`;
};

const MyTests = () => {
    const [tests, setTests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [publishing, setPublishing] = useState({});
    const [copied, setCopied] = useState(null);

    useEffect(() => {
        api.get('/tests').then(res => {
            if (res.data.success) setTests(res.data.data);
        }).catch(() => { }).finally(() => setLoading(false));
    }, []);

    const handlePublish = async (id) => {
        setPublishing(prev => ({ ...prev, [id]: true }));
        try {
            const res = await api.patch(`/tests/${id}/publish`);
            if (res.data.success) {
                setTests(prev => prev.map(t => t._id === id ? res.data.data : t));
            }
        } catch (err) {
            alert(err.response?.data?.msg || 'Failed to update publish status.');
        } finally {
            setPublishing(prev => ({ ...prev, [id]: false }));
        }
    };

    const copyCode = (code, id) => {
        navigator.clipboard.writeText(code).then(() => {
            setCopied(id);
            setTimeout(() => setCopied(null), 2000);
        });
    };

    return (
        <div className="space-y-4 pb-5 animate-fadeInUp">
            <div className="rounded-2xl p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-wrap justify-between items-center gap-4">
                <div>
                    <h2 className="text-2xl font-extrabold text-[var(--text-heading)] flex items-center gap-2.5 m-0">
                        <ClipboardList className="w-6 h-6 text-[var(--color-primary)]" />
                        <span>My Tests</span>
                    </h2>
                    <p className="text-xs text-[var(--text-muted)] font-medium mt-1 m-0">All assessments you have created</p>
                </div>
                <Link to="/teacher/create-test" className="th-btn-primary no-underline">
                    <Plus className="w-4 h-4" />
                    <span>New Test</span>
                </Link>
            </div>

            <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] overflow-hidden">
                {loading ? (
                    <div className="flex items-center justify-center h-48"><div className="hl-spinner w-7 h-7" /></div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="hl-table">
                            <thead>
                                <tr>
                                    {['Title', 'Duration', 'Status', 'Access Code', 'Questions', 'Created', 'Actions'].map(h => (
                                        <th key={h}>{h}</th>
                                    ))}
                                </tr>
                            </thead>
                            <tbody>
                                {tests.length === 0 ? (
                                    <tr>
                                        <td colSpan="7" className="text-center p-6 text-[var(--text-muted)] font-medium">
                                            No tests yet.{' '}
                                            <Link to="/teacher/create-test" className="text-[var(--color-primary)] font-bold hover:underline no-underline">
                                                Create your first test →
                                            </Link>
                                        </td>
                                    </tr>
                                ) : tests.map(test => (
                                    <tr key={test._id}>
                                        <td className="font-bold text-[var(--text-heading)] max-w-[180px] truncate">{test.title}</td>
                                        <td className="text-xs font-semibold">{test.duration} min</td>
                                        <td><span className={statusBadge(test.status)}>{test.status}</span></td>
                                        <td>
                                            {test.published && test.accessCode ? (
                                                <div className="flex items-center gap-1.5">
                                                    <span className="font-mono font-bold bg-[var(--bg-elevated)] text-[var(--color-primary)] border border-[var(--border-subtle)] px-2.5 py-0.5 rounded-lg text-xs tracking-widest">
                                                        {test.accessCode}
                                                    </span>
                                                    <button
                                                        type="button"
                                                        onClick={() => copyCode(test.accessCode, test._id)}
                                                        title="Copy code"
                                                        className="text-[var(--text-muted)] hover:text-[var(--text-heading)] p-1 rounded-lg bg-transparent border-0 cursor-pointer"
                                                    >
                                                        {copied === test._id ? <Check className="w-4 h-4 text-emerald-500" /> : <Copy className="w-4 h-4" />}
                                                    </button>
                                                </div>
                                            ) : (
                                                <span className="text-xs text-[var(--text-muted)]">Not published</span>
                                            )}
                                        </td>
                                        <td className="text-xs font-bold">{test.questions?.length ?? 0}</td>
                                        <td className="text-xs text-[var(--text-muted)] whitespace-nowrap">
                                            {new Date(test.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                                        </td>
                                        <td>
                                            <div className="flex items-center gap-2">
                                                <button
                                                    type="button"
                                                    onClick={() => handlePublish(test._id)}
                                                    disabled={!!publishing[test._id]}
                                                    className={`text-xs font-bold px-3 py-1.5 rounded-lg border transition-colors disabled:opacity-60 cursor-pointer ${
                                                        test.published
                                                            ? 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30 hover:bg-amber-500/20'
                                                            : 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 hover:bg-emerald-500/20'
                                                    }`}
                                                >
                                                    {publishing[test._id] ? '...' : test.published ? 'Unpublish' : 'Publish'}
                                                </button>
                                                <Link
                                                    to={`/teacher/tests/${test._id}/questions`}
                                                    className="text-xs font-bold px-3 py-1.5 rounded-lg bg-[var(--bg-elevated)] text-[var(--color-primary)] border border-[var(--border-subtle)] hover:bg-[var(--color-accent-soft)] no-underline transition-colors"
                                                >
                                                    Questions
                                                </Link>
                                            </div>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default MyTests;
