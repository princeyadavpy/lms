import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import {
    Code2, Plus, Trash2, Edit3, X, Check, Building2, Layers, FlaskConical
} from 'lucide-react';

const LANGUAGES = [
    { key: 'cpp', label: 'C++ (GCC 14)' },
    { key: 'python', label: 'Python (3.12)' },
    { key: 'java', label: 'Java (JDK 17)' },
    { key: 'javascript', label: 'JavaScript (Node 20)' },
    { key: 'c', label: 'C (GCC 14)' },
];

const DEFAULT_STARTERS = {
    cpp: '#include <iostream>\nusing namespace std;\n\nint main() {\n    // Write your solution here\n    return 0;\n}',
    python: 'def solve():\n    # Write your solution here\n    pass\n\nsolve()',
    java: 'public class Main {\n    public static void main(String[] args) {\n        // Write your solution here\n    }\n}',
    javascript: 'function solve() {\n    // Write your solution here\n}\n\nsolve();',
    c: '#include <stdio.h>\n\nint main() {\n    // Write your solution here\n    return 0;\n}'
};

const emptyForm = () => ({
    title: '',
    code: '',
    description: '',
    category: 'General',
    language: 'cpp',
    difficulty: 'Medium',
    maxScore: 50,
    institutionId: '',
    batchIds: [],
    isActive: true,
    starterCode: { ...DEFAULT_STARTERS },
    testCases: [{ input: '', output: '', isHidden: false }]
});

const AdminLabs = () => {
    const [labs, setLabs] = useState([]);
    const [institutions, setInstitutions] = useState([]);
    const [batches, setBatches] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [editingId, setEditingId] = useState(null);
    const [form, setForm] = useState(emptyForm());
    const [activeStarterLang, setActiveStarterLang] = useState('cpp');
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');

    const fetchAll = async () => {
        setLoading(true);
        try {
            const [lRes, iRes, bRes] = await Promise.allSettled([
                api.get('/labs'),
                api.get('/institutions'),
                api.get('/batches')
            ]);
            if (lRes.status === 'fulfilled' && lRes.value.data?.success) {
                setLabs(lRes.value.data.data || []);
            }
            if (iRes.status === 'fulfilled' && iRes.value.data?.success) {
                setInstitutions(iRes.value.data.data || []);
            }
            if (bRes.status === 'fulfilled' && bRes.value.data?.success) {
                setBatches(bRes.value.data.data || []);
            }
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchAll();
    }, []);

    const openCreate = () => {
        setEditingId(null);
        setForm(emptyForm());
        setActiveStarterLang('cpp');
        setError('');
        setShowModal(true);
    };

    const openEdit = (lab) => {
        setEditingId(lab._id);
        setForm({
            title: lab.title || '',
            code: lab.code || '',
            description: lab.description || '',
            category: lab.category || 'General',
            language: lab.language || 'cpp',
            difficulty: lab.difficulty || 'Medium',
            maxScore: lab.maxScore ?? 50,
            institutionId: lab.institutionId?._id || lab.institutionId || '',
            batchIds: (lab.batchIds || []).map(b => b?._id || b),
            isActive: lab.isActive !== false,
            starterCode: { ...DEFAULT_STARTERS, ...(lab.starterCode || {}) },
            testCases: (lab.testCases && lab.testCases.length > 0)
                ? lab.testCases.map(tc => ({ input: tc.input || '', output: tc.output || '', isHidden: !!tc.isHidden }))
                : [{ input: '', output: '', isHidden: false }]
        });
        setActiveStarterLang(lab.language || 'cpp');
        setError('');
        setShowModal(true);
    };

    const handleDelete = async (lab) => {
        if (!window.confirm(`Delete practice lab "${lab.title}"?`)) return;
        try {
            await api.delete(`/labs/${lab._id}`);
            setLabs(prev => prev.filter(l => l._id !== lab._id));
        } catch (err) {
            alert(err.response?.data?.msg || 'Failed to delete lab');
        }
    };

    const toggleBatch = (batchId) => {
        setForm(prev => {
            const exists = prev.batchIds.includes(batchId);
            return {
                ...prev,
                batchIds: exists ? prev.batchIds.filter(id => id !== batchId) : [...prev.batchIds, batchId]
            };
        });
    };

    const addTestCase = () => {
        setForm(prev => ({
            ...prev,
            testCases: [...prev.testCases, { input: '', output: '', isHidden: false }]
        }));
    };

    const updateTestCase = (idx, field, val) => {
        setForm(prev => ({
            ...prev,
            testCases: prev.testCases.map((tc, i) => (i === idx ? { ...tc, [field]: val } : tc))
        }));
    };

    const removeTestCase = (idx) => {
        setForm(prev => ({
            ...prev,
            testCases: prev.testCases.filter((_, i) => i !== idx)
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (!form.title.trim() || !form.description.trim()) {
            setError('Title and Problem Statement are required.');
            return;
        }
        setSaving(true);
        try {
            const payload = {
                ...form,
                code: form.code.trim() || `LAB-${Date.now().toString().slice(-5)}`,
                maxScore: Number(form.maxScore) || 50,
                institutionId: form.institutionId || null,
                testCases: form.testCases.filter(tc => tc.output.trim() !== '' || tc.input.trim() !== '')
            };
            if (editingId) {
                const res = await api.put(`/labs/${editingId}`, payload);
                if (res.data?.success) {
                    setLabs(prev => prev.map(l => (l._id === editingId ? res.data.data : l)));
                }
            } else {
                const res = await api.post('/labs', payload);
                if (res.data?.success) {
                    setLabs(prev => [...prev, res.data.data]);
                }
            }
            setShowModal(false);
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to save practice lab.');
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="space-y-4 pb-6">
            {/* Header */}
            <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h2 className="text-xl font-extrabold text-[var(--text-heading)] tracking-tight m-0">
                        Practice Labs &amp; Coding Exercises
                    </h2>
                    <p className="text-xs text-[var(--text-muted)] mt-0.5 m-0">
                        Create custom coding labs, configure test cases, and assign them to institutions or batches.
                    </p>
                </div>
                <button type="button" onClick={openCreate} className="th-btn-primary text-xs">
                    <Plus className="w-4 h-4" />
                    <span>Create Practice Lab</span>
                </button>
            </div>

            {/* Table Card */}
            <div className="hl-table-wrapper">
                {loading ? (
                    <div className="flex items-center justify-center h-48">
                        <div className="hl-spinner w-7 h-7" />
                    </div>
                ) : labs.length === 0 ? (
                    <div className="p-8 text-center space-y-2">
                        <FlaskConical className="w-8 h-8 text-[var(--text-muted)] mx-auto opacity-60" />
                        <p className="text-sm font-bold text-[var(--text-heading)] m-0">No Practice Labs Created Yet</p>
                        <p className="text-xs text-[var(--text-muted)] m-0">
                            Click &ldquo;Create Practice Lab&rdquo; to add exercises and assign them to students.
                        </p>
                    </div>
                ) : (
                    <div className="overflow-x-auto">
                        <table className="hl-table">
                            <thead>
                                <tr>
                                    <th>Lab Title</th>
                                    <th>Language</th>
                                    <th>Category</th>
                                    <th>Difficulty</th>
                                    <th>Assigned To</th>
                                    <th>Test Cases</th>
                                    <th className="text-right">Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {labs.map((lab) => {
                                    const batchCount = lab.batchIds?.length || 0;
                                    const instName = lab.institutionId?.name;
                                    return (
                                        <tr key={lab._id}>
                                            <td>
                                                <div className="font-bold text-[var(--text-heading)]">{lab.title}</div>
                                                <div className="text-[11px] font-mono text-[var(--text-muted)]">{lab.code}</div>
                                            </td>
                                            <td>
                                                <span className="px-2 py-0.5 rounded-full text-[11px] font-bold uppercase bg-[var(--color-accent-soft)] text-[var(--color-primary)]">
                                                    {lab.language || 'cpp'}
                                                </span>
                                            </td>
                                            <td>{lab.category || 'General'}</td>
                                            <td>{lab.difficulty || 'Medium'}</td>
                                            <td>
                                                {batchCount > 0 ? (
                                                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--color-primary)]">
                                                        <Layers className="w-3.5 h-3.5" />
                                                        {batchCount} Batch{batchCount > 1 ? 'es' : ''}
                                                    </span>
                                                ) : instName ? (
                                                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--text-heading)]">
                                                        <Building2 className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                                                        {instName}
                                                    </span>
                                                ) : (
                                                    <span className="text-xs text-[var(--text-muted)]">Unassigned</span>
                                                )}
                                            </td>
                                            <td>{lab.testCases?.length || 0} cases</td>
                                            <td className="text-right">
                                                <div className="inline-flex items-center gap-1.5">
                                                    <button
                                                        type="button"
                                                        onClick={() => openEdit(lab)}
                                                        className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--color-primary)] hover:bg-[var(--color-accent-soft)] bg-transparent border-0 cursor-pointer"
                                                        title="Edit Lab"
                                                    >
                                                        <Edit3 className="w-4 h-4" />
                                                    </button>
                                                    <button
                                                        type="button"
                                                        onClick={() => handleDelete(lab)}
                                                        className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-rose-600 hover:bg-rose-500/10 bg-transparent border-0 cursor-pointer"
                                                        title="Delete Lab"
                                                    >
                                                        <Trash2 className="w-4 h-4" />
                                                    </button>
                                                </div>
                                            </td>
                                        </tr>
                                    );
                                })}
                            </tbody>
                        </table>
                    </div>
                )}
            </div>

            {/* Create / Edit Modal */}
            {showModal && (
                <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-center justify-center p-4">
                    <div className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-2xl p-5 space-y-4">
                        <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                            <div className="flex items-center gap-2">
                                <Code2 className="w-5 h-5 text-[var(--color-primary)]" />
                                <h3 className="text-base font-extrabold text-[var(--text-heading)] m-0">
                                    {editingId ? 'Edit Practice Lab' : 'Create Practice Lab'}
                                </h3>
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowModal(false)}
                                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-[var(--text-heading)] bg-transparent border-0 cursor-pointer"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>

                        {error && (
                            <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-600 dark:text-rose-300 text-xs font-semibold">
                                {error}
                            </div>
                        )}

                        <form onSubmit={handleSubmit} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="text-xs font-bold text-[var(--text-heading)] block mb-1">Lab Title *</label>
                                    <input
                                        type="text"
                                        required
                                        value={form.title}
                                        onChange={e => setForm({ ...form, title: e.target.value })}
                                        placeholder="e.g. Binary Search Implementation"
                                        className="th-input text-xs"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-[var(--text-heading)] block mb-1">Lab Code</label>
                                    <input
                                        type="text"
                                        value={form.code}
                                        onChange={e => setForm({ ...form, code: e.target.value })}
                                        placeholder="e.g. DSA-LAB-01"
                                        className="th-input text-xs font-mono"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                                <div>
                                    <label className="text-xs font-bold text-[var(--text-heading)] block mb-1">Default Language</label>
                                    <select
                                        value={form.language}
                                        onChange={e => {
                                            setForm({ ...form, language: e.target.value });
                                            setActiveStarterLang(e.target.value);
                                        }}
                                        className="th-input text-xs"
                                    >
                                        {LANGUAGES.map(l => <option key={l.key} value={l.key}>{l.label}</option>)}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-[var(--text-heading)] block mb-1">Category</label>
                                    <input
                                        type="text"
                                        value={form.category}
                                        onChange={e => setForm({ ...form, category: e.target.value })}
                                        placeholder="Arrays, Strings..."
                                        className="th-input text-xs"
                                    />
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-[var(--text-heading)] block mb-1">Difficulty</label>
                                    <select
                                        value={form.difficulty}
                                        onChange={e => setForm({ ...form, difficulty: e.target.value })}
                                        className="th-input text-xs"
                                    >
                                        <option value="Easy">Easy</option>
                                        <option value="Medium">Medium</option>
                                        <option value="Hard">Hard</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-xs font-bold text-[var(--text-heading)] block mb-1">Max Score</label>
                                    <input
                                        type="number"
                                        min="10"
                                        value={form.maxScore}
                                        onChange={e => setForm({ ...form, maxScore: e.target.value })}
                                        className="th-input text-xs"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-xs font-bold text-[var(--text-heading)] block mb-1">Problem Statement *</label>
                                <textarea
                                    required
                                    rows={3}
                                    value={form.description}
                                    onChange={e => setForm({ ...form, description: e.target.value })}
                                    placeholder="Describe the problem, input format, constraints, and expected output..."
                                    className="th-input text-xs"
                                />
                            </div>

                            {/* Starter Code Per Language */}
                            <div className="space-y-2">
                                <div className="flex flex-wrap items-center justify-between gap-2">
                                    <label className="text-xs font-bold text-[var(--text-heading)]">Starter Code (per language)</label>
                                    <div className="flex flex-wrap gap-1">
                                        {LANGUAGES.map(l => (
                                            <button
                                                key={l.key}
                                                type="button"
                                                onClick={() => setActiveStarterLang(l.key)}
                                                className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer border ${
                                                    activeStarterLang === l.key
                                                        ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] border-transparent'
                                                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                                                }`}
                                            >
                                                {l.key.toUpperCase()}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                                <textarea
                                    rows={5}
                                    value={form.starterCode[activeStarterLang] || ''}
                                    onChange={e => setForm({
                                        ...form,
                                        starterCode: { ...form.starterCode, [activeStarterLang]: e.target.value }
                                    })}
                                    className="w-full p-3 rounded-xl bg-[#0F1D24] text-[#EEF5F6] font-mono text-xs border border-[var(--border-subtle)] focus:outline-none focus:border-[var(--color-primary)]"
                                />
                            </div>

                            {/* Test Cases */}
                            <div className="space-y-2">
                                <div className="flex items-center justify-between">
                                    <label className="text-xs font-bold text-[var(--text-heading)]">Test Cases</label>
                                    <button
                                        type="button"
                                        onClick={addTestCase}
                                        className="text-xs font-bold text-[var(--color-primary)] hover:underline bg-transparent border-0 cursor-pointer"
                                    >
                                        + Add Test Case
                                    </button>
                                </div>
                                <div className="space-y-2">
                                    {form.testCases.map((tc, idx) => (
                                        <div key={idx} className="grid grid-cols-1 sm:grid-cols-12 gap-2 items-center p-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                                            <input
                                                type="text"
                                                value={tc.input}
                                                onChange={e => updateTestCase(idx, 'input', e.target.value)}
                                                placeholder="Stdin input"
                                                className="th-input text-xs font-mono sm:col-span-5"
                                            />
                                            <input
                                                type="text"
                                                value={tc.output}
                                                onChange={e => updateTestCase(idx, 'output', e.target.value)}
                                                placeholder="Expected stdout"
                                                className="th-input text-xs font-mono sm:col-span-4"
                                            />
                                            <label className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--text-secondary)] sm:col-span-2 cursor-pointer">
                                                <input
                                                    type="checkbox"
                                                    checked={tc.isHidden}
                                                    onChange={e => updateTestCase(idx, 'isHidden', e.target.checked)}
                                                />
                                                Hidden
                                            </label>
                                            <button
                                                type="button"
                                                onClick={() => removeTestCase(idx)}
                                                className="p-1 text-rose-500 hover:bg-rose-500/10 rounded-lg bg-transparent border-0 cursor-pointer sm:col-span-1 justify-self-end"
                                                title="Remove test case"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Assignment: Institution & Batches */}
                            <div className="p-3.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] space-y-3">
                                <label className="text-xs font-bold text-[var(--text-heading)] block">Assign to Institution &amp; Batches</label>
                                <select
                                    value={form.institutionId}
                                    onChange={e => setForm({ ...form, institutionId: e.target.value })}
                                    className="th-input text-xs"
                                >
                                    <option value="">-- Select Institution (Optional) --</option>
                                    {institutions.map(inst => (
                                        <option key={inst._id} value={inst._id}>{inst.name}</option>
                                    ))}
                                </select>

                                {batches.length > 0 && (
                                    <div>
                                        <span className="text-[11px] font-semibold text-[var(--text-muted)] block mb-1.5">
                                            Assign to Batches (students in selected batches will see this lab):
                                        </span>
                                        <div className="flex flex-wrap gap-1.5 max-h-28 overflow-y-auto">
                                            {batches.map(b => {
                                                const active = form.batchIds.includes(b._id);
                                                return (
                                                    <button
                                                        key={b._id}
                                                        type="button"
                                                        onClick={() => toggleBatch(b._id)}
                                                        className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-semibold border cursor-pointer transition-colors ${
                                                            active
                                                                ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] border-transparent'
                                                                : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] border-[var(--border-subtle)]'
                                                        }`}
                                                    >
                                                        {active && <Check className="w-3 h-3" />}
                                                        <span>{b.name}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>
                                    </div>
                                )}
                            </div>

                            <div className="flex items-center justify-end gap-2 pt-2 border-t border-[var(--border-subtle)]">
                                <button type="button" onClick={() => setShowModal(false)} className="th-btn-outline text-xs">
                                    Cancel
                                </button>
                                <button type="submit" disabled={saving} className="th-btn-primary text-xs">
                                    {saving ? 'Saving...' : editingId ? 'Save Changes' : 'Create Lab'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminLabs;

