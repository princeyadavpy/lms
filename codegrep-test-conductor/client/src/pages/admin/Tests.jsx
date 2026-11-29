import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import { FileText, Plus, Clock, Trash2 } from 'lucide-react';

const Tests = () => {
    const navigate = useNavigate();
    const [tests, setTests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    const fetchTests = async () => {
        setLoading(true);
        try {
            const res = await api.get('/admin/tests');
            if (res.data.success) setTests(res.data.data);
        } catch { setError('Failed to load tests.'); }
        finally { setLoading(false); }
    };

    useEffect(() => { fetchTests(); }, []);

    const handleDelete = async (id, title) => {
        if (!window.confirm(`Delete test "${title}"? This cannot be undone.`)) return;
        try {
            await api.delete(`/admin/tests/${id}`);
            setTests(prev => prev.filter(t => t._id !== id));
        } catch (err) {
            alert(err.response?.data?.msg || 'Failed to delete test');
        }
    };

    const handleTogglePublish = async (test) => {
        try {
            const res = await api.put(`/tests/${test._id}`, { published: !test.published });
            if (res.data.success) {
                setTests(prev => prev.map(t => t._id === test._id ? { ...t, published: !t.published } : t));
            }
        } catch (err) {
            alert(err.response?.data?.msg || 'Failed to update');
        }
    };

    return (
        <div className="space-y-4 pb-5">
            {/* Header */}
            <div className="rounded-2xl p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-fadeInUp">
                <div>
                    <h1 className="text-2xl font-extrabold text-[var(--text-heading)] tracking-tight flex items-center gap-2.5 m-0">
                        <FileText className="w-6 h-6 text-[var(--color-primary)]" />
                        <span>Test &amp; Assessment Management</span>
                    </h1>
                    <p className="text-xs text-[var(--text-muted)] font-medium mt-1 m-0">
                        View, monitor, and publish examination assessments across student batches.
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-xs font-bold text-[var(--color-primary)] bg-[var(--bg-elevated)] px-3.5 py-1.5 rounded-full border border-[var(--border-subtle)]">
                        {tests.length} Total Tests
                    </span>
                    <button
                        type="button"
                        onClick={() => navigate('/teacher/create-test')}
                        className="th-btn-primary text-xs"
                    >
                        <Plus className="w-4 h-4" />
                        <span>Create Test</span>
                    </button>
                </div>
            </div>

            {/* Table Card */}
            <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] overflow-hidden">
                {loading ? (
                    <div className="flex items-center justify-center h-64">
                        <div className="hl-spinner w-8 h-8" />
                    </div>
                ) : error ? (
                    <div className="flex items-center justify-center h-64 text-rose-600 dark:text-rose-400 font-bold text-sm">{error}</div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="hl-table">
                            <thead>
                                <tr>
                                    <th>Assessment Title</th>
                                    <th>Author</th>
                                    <th>Duration</th>
                                    <th>Status</th>
                                    <th>Created</th>
                                    <th className="text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {tests.length === 0 ? (
                                    <tr>
                                        <td colSpan="6" className="text-center p-6 text-[var(--text-muted)]">
                                            <div className="flex flex-col items-center space-y-2">
                                                <FileText className="w-10 h-10 opacity-40" />
                                                <span className="font-bold text-[var(--text-heading)]">No assessments found</span>
                                                <button
                                                    type="button"
                                                    onClick={() => navigate('/teacher/create-test')}
                                                    className="text-[var(--color-primary)] text-xs font-bold hover:underline bg-transparent border-0 cursor-pointer"
                                                >
                                                    + Create your first assessment
                                                </button>
                                            </div>
                                        </td>
                                    </tr>
                                ) : (
                                    tests.map(test => (
                                        <tr key={test._id}>
                                            <td className="font-bold text-[var(--text-heading)] max-w-[240px] truncate" title={test.title}>
                                                {test.title}
                                            </td>
                                            <td className="font-medium text-[var(--text-body)]">
                                                {test.createdBy?.name || 'Administrator'}
                                            </td>
                                            <td className="font-medium text-[var(--text-body)]">
                                                <div className="flex items-center gap-1.5 text-xs">
                                                    <Clock className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                                                    <span>{test.duration} min</span>
                                                </div>
                                            </td>
                                            <td>
                                                <button
                                                    type="button"
                                                    onClick={() => handleTogglePublish(test)}
                                                    title="Click to toggle publish"
                                                    className={`px-2.5 py-0.5 rounded-full text-xs font-bold border transition-colors cursor-pointer ${
                                                        test.published
                                                            ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                                                            : test.status === 'Completed'
                                                                ? 'bg-[var(--bg-elevated)] text-[var(--text-muted)] border-[var(--border-subtle)]'
                                                                : 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30'
                                                    }`}
                                                >
                                                    {test.published ? '✓ Published' : test.status === 'Completed' ? 'Completed' : 'Draft'}
                                                </button>
                                            </td>
                                            <td className="text-xs text-[var(--text-muted)] font-medium whitespace-nowrap">
                                                {new Date(test.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' })}
                                            </td>
                                            <td className="text-right">
                                                <div className="flex items-center justify-end gap-2">
                                                    <button
                                                        type="button"
                                                        onClick={() => navigate(`/teacher/tests/${test._id}/questions`)}
                                                        className="px-3 py-1 rounded-lg text-xs font-bold text-[var(--color-primary)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] hover:bg-[var(--color-accent-soft)] transition-colors cursor-pointer"
                                                    >
                                                        Manage
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(test._id, test.title)}
                                                        className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10 bg-transparent border-0 transition-colors cursor-pointer"
                                                        title="Delete test"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>
        </div>
    );
};

export default Tests;
