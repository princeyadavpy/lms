import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
    Plus, Trash2, Edit3, ChevronDown, ChevronUp, Code2, ListChecks,
    CheckCircle2, AlertCircle, Lock, ArrowLeft, X, Save, AlertTriangle, ClipboardList
} from 'lucide-react';

// ── Reusable form state ───────────────────────────────────────────
const emptyForm = () => ({
    title: '', description: '', marks: 10,
    difficulty: 'Medium',
    options: ['', '', '', ''],
    correctAnswer: '',
    testCases: [{ input: '', output: '', isHidden: false }],
    languageRestrictions: [],
});

const formFromQuestion = (q) => ({
    title: q.title || '',
    description: q.description || '',
    marks: q.marks || 10,
    difficulty: q.difficulty || 'Medium',
    options: q.options?.length ? [...q.options, ...Array(4).fill('')].slice(0, 4) : ['', '', '', ''],
    correctAnswer: q.correctAnswer || '',
    testCases: q.testCases?.length ? q.testCases : [{ input: '', output: '', isHidden: false }],
    languageRestrictions: q.languageRestrictions || [],
});

const DifficultyBadge = ({ d }) => {
    if (!d) return null;
    const styleMap = {
        Easy: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
        Hard: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border-rose-500/30',
        Medium: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30',
    };
    return (
        <span className={`inline-flex items-center text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${styleMap[d] || styleMap.Medium}`}>
            {d}
        </span>
    );
};

const TestCaseEditor = ({ testCases, addFn, removeFn, updateFn }) => (
    <div
        className="rounded-2xl border p-4 space-y-3"
        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
    >
        <div className="flex justify-between items-center">
            <h4 className="font-bold text-sm" style={{ color: 'var(--text-heading)' }}>
                Test Cases ({testCases.length})
            </h4>
            <button
                type="button"
                onClick={addFn}
                className="th-btn-outline inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer"
            >
                <Plus size={14} /> Add Case
            </button>
        </div>
        {testCases.map((tc, i) => (
            <div
                key={i}
                className="rounded-xl border p-3.5 space-y-2.5"
                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
            >
                <div className="flex justify-between items-center">
                    <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                        Case #{i + 1}
                    </span>
                    <div className="flex items-center gap-3">
                        <label className="flex items-center gap-1.5 cursor-pointer text-xs font-medium" style={{ color: 'var(--text-body)' }}>
                            <input
                                type="checkbox"
                                checked={tc.isHidden}
                                onChange={e => updateFn(i, 'isHidden', e.target.checked)}
                                className="w-4 h-4 rounded accent-[#206060] dark:accent-[#339999]"
                            />
                            <Lock size={12} /> Hidden
                        </label>
                        {testCases.length > 1 && (
                            <button
                                type="button"
                                onClick={() => removeFn(i)}
                                className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                            >
                                <Trash2 size={12} /> Remove
                            </button>
                        )}
                    </div>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-secondary)' }}>
                            Input (stdin)
                        </label>
                        <textarea
                            value={tc.input}
                            onChange={e => updateFn(i, 'input', e.target.value)}
                            rows={3}
                            placeholder={'e.g. 2 7\n9'}
                            className="th-input w-full px-3 py-2 rounded-xl text-sm font-mono resize-none"
                        />
                    </div>
                    <div>
                        <label className="block text-[11px] font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-secondary)' }}>
                            Expected Output
                        </label>
                        <textarea
                            value={tc.output}
                            onChange={e => updateFn(i, 'output', e.target.value)}
                            rows={3}
                            placeholder="e.g. 0 1"
                            className="th-input w-full px-3 py-2 rounded-xl text-sm font-mono resize-none"
                        />
                    </div>
                </div>
            </div>
        ))}
    </div>
);

const TestQuestions = () => {
    const { testId } = useParams();
    const navigate = useNavigate();

    const [test, setTest] = useState(null);
    const [questions, setQuestions] = useState([]);
    const [loadingTest, setLoadingTest] = useState(true);
    const [questionType, setQuestionType] = useState('Coding');
    const [form, setForm] = useState(emptyForm());
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState(null);
    const [successMsg, setSuccessMsg] = useState(null);
    const [showForm, setShowForm] = useState(false);

    // expanded / edit state per question
    const [expandedId, setExpandedId] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState(emptyForm());
    const [editType, setEditType] = useState('Coding');
    const [editSaving, setEditSaving] = useState(false);
    const [editError, setEditError] = useState(null);

    // Load test + questions
    useEffect(() => {
        if (!testId) return;
        api.get(`/tests/${testId}`)
            .then(res => {
                if (res.data.success) {
                    const t = res.data.data;
                    setTest(t);
                    setQuestions(t.questions || []);
                }
            })
            .catch(() => setError('Failed to load test.'))
            .finally(() => setLoadingTest(false));
    }, [testId]);

    const handleFormChange = e => {
        const { name, value } = e.target;
        setForm(prev => ({ ...prev, [name]: value }));
    };

    const handleEditFormChange = e => {
        const { name, value } = e.target;
        setEditForm(prev => ({ ...prev, [name]: value }));
    };

    // Test case helpers (Add form)
    const addTestCase = () => setForm(p => ({ ...p, testCases: [...p.testCases, { input: '', output: '', isHidden: false }] }));
    const removeTestCase = i => setForm(p => ({ ...p, testCases: p.testCases.filter((_, idx) => idx !== i) }));
    const updateTC = (i, field, val) => setForm(p => {
        const tc = [...p.testCases]; tc[i] = { ...tc[i], [field]: val }; return { ...p, testCases: tc };
    });

    // Test case helpers (Edit form)
    const addEditTestCase = () => setEditForm(p => ({ ...p, testCases: [...p.testCases, { input: '', output: '', isHidden: false }] }));
    const removeEditTestCase = i => setEditForm(p => ({ ...p, testCases: p.testCases.filter((_, idx) => idx !== i) }));
    const updateEditTC = (i, field, val) => setEditForm(p => {
        const tc = [...p.testCases]; tc[i] = { ...tc[i], [field]: val }; return { ...p, testCases: tc };
    });

    // MCQ option helpers
    const updateOption = (i, val) => setForm(p => {
        const opts = [...p.options]; opts[i] = val; return { ...p, options: opts };
    });
    const updateEditOption = (i, val) => setEditForm(p => {
        const opts = [...p.options]; opts[i] = val; return { ...p, options: opts };
    });

    const handleAdd = async e => {
        e.preventDefault();
        setError(null); setSuccessMsg(null);
        if (!form.title.trim()) return setError('Title is required.');
        if (questionType === 'Coding' && form.testCases.some(tc => !tc.input.trim() || !tc.output.trim())) {
            return setError('All test cases need input and expected output.');
        }
        if (questionType === 'MCQ' && !form.correctAnswer.trim()) {
            return setError('Select the correct answer.');
        }

        const payload = {
            type: questionType,
            title: form.title,
            description: form.description,
            marks: Number(form.marks),
            difficulty: form.difficulty,
            ...(questionType === 'MCQ'
                ? { options: form.options.filter(o => o.trim()), correctAnswer: form.correctAnswer }
                : { testCases: form.testCases, languageRestrictions: form.languageRestrictions }
            )
        };

        setSaving(true);
        try {
            const res = await api.post(`/questions/${testId}/add`, payload);
            if (res.data.success) {
                setQuestions(prev => [...prev, res.data.data]);
                setForm(emptyForm());
                setShowForm(false);
                setSuccessMsg(`"${res.data.data.title}" added successfully!`);
                setTimeout(() => setSuccessMsg(null), 3000);
            }
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to add question.');
        } finally { setSaving(false); }
    };

    const handleDelete = async (qId, title) => {
        if (!window.confirm(`Delete "${title}"?`)) return;
        try {
            await api.delete(`/questions/${qId}`);
            setQuestions(prev => prev.filter(q => q._id !== qId));
        } catch { alert('Failed to delete question.'); }
    };

    const startEdit = (q) => {
        setEditingId(q._id);
        setEditType(q.type || 'Coding');
        setEditForm(formFromQuestion(q));
        setEditError(null);
        setExpandedId(null); // close expand when editing
    };

    const cancelEdit = () => {
        setEditingId(null);
        setEditError(null);
    };

    const handleUpdate = async (qId) => {
        setEditError(null);
        if (!editForm.title.trim()) return setEditError('Title is required.');
        if (editType === 'Coding' && editForm.testCases.some(tc => !tc.input.trim() || !tc.output.trim())) {
            return setEditError('All test cases need input and expected output.');
        }
        if (editType === 'MCQ' && !editForm.correctAnswer.trim()) {
            return setEditError('Select the correct answer.');
        }

        const payload = {
            type: editType,
            title: editForm.title,
            description: editForm.description,
            marks: Number(editForm.marks),
            difficulty: editForm.difficulty,
            ...(editType === 'MCQ'
                ? { options: editForm.options.filter(o => o.trim()), correctAnswer: editForm.correctAnswer }
                : { testCases: editForm.testCases, languageRestrictions: editForm.languageRestrictions }
            )
        };

        setEditSaving(true);
        try {
            const res = await api.put(`/questions/${qId}`, payload);
            if (res.data.success) {
                setQuestions(prev => prev.map(q => q._id === qId ? res.data.data : q));
                setEditingId(null);
                setSuccessMsg(`"${res.data.data.title}" updated successfully!`);
                setTimeout(() => setSuccessMsg(null), 3000);
            }
        } catch (err) {
            setEditError(err.response?.data?.msg || 'Failed to update question.');
        } finally { setEditSaving(false); }
    };

    if (loadingTest) return (
        <div className="flex items-center justify-center h-64">
            <div
                className="animate-spin rounded-full h-9 w-9 border-2 border-t-transparent"
                style={{ borderColor: 'var(--color-primary)', borderTopColor: 'transparent' }}
            />
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto space-y-5">
            {/* Breadcrumb + test title */}
            <div className="th-card rounded-2xl p-4 sm:px-6 flex items-center gap-3 flex-wrap">
                <Link
                    to="/teacher/my-tests"
                    className="inline-flex items-center gap-1.5 text-xs font-semibold transition-colors hover:opacity-80"
                    style={{ color: 'var(--text-secondary)' }}
                >
                    <ArrowLeft size={14} /> My Tests
                </Link>
                <span style={{ color: 'var(--border-strong)' }}>/</span>
                <h1 className="text-lg sm:text-xl font-bold truncate" style={{ color: 'var(--text-heading)', fontFamily: 'var(--font-heading)' }}>
                    {test?.title || 'Test'}
                </h1>
                <div className="ml-auto flex items-center gap-3 flex-wrap">
                    <span
                        className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-semibold border ${
                            test?.published
                                ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border-emerald-500/30'
                                : 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/30'
                        }`}
                    >
                        {test?.published ? 'Published' : 'Draft'}
                    </span>
                    <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                        {test?.duration} min &bull; {questions.length} questions
                    </span>
                </div>
            </div>

            {/* Test Settings section */}
            <div className="th-card rounded-2xl p-6 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end">
                    <div className="lg:col-span-4">
                        <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-heading)' }}>
                            Test Title
                        </label>
                        <input
                            value={test?.title || ''}
                            onChange={e => setTest(p => ({ ...p, title: e.target.value }))}
                            className="th-input w-full px-3.5 py-2 rounded-xl text-sm"
                        />
                    </div>
                    <div className="lg:col-span-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-heading)' }}>
                            Duration (min)
                        </label>
                        <input
                            type="number"
                            value={test?.duration || 0}
                            onChange={e => setTest(p => ({ ...p, duration: e.target.value }))}
                            className="th-input w-full px-3.5 py-2 rounded-xl text-sm"
                        />
                    </div>
                    <div className="lg:col-span-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-heading)' }}>
                            Start Time
                        </label>
                        <input
                            type="datetime-local"
                            value={test?.startTime ? new Date(new Date(test.startTime).getTime() - new Date(test.startTime).getTimezoneOffset() * 60000).toISOString().slice(0, 16) : ''}
                            onChange={e => setTest(p => ({ ...p, startTime: e.target.value ? new Date(e.target.value).toISOString() : null }))}
                            className="th-input w-full px-2.5 py-2 rounded-xl text-xs"
                        />
                    </div>
                    <div className="lg:col-span-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-heading)' }}>
                            End Time
                        </label>
                        <input
                            type="datetime-local"
                            value={test?.endTime ? new Date(new Date(test.endTime).getTime() - new Date(test.endTime).getTimezoneOffset() * 60000).toISOString().slice(0, 16) : ''}
                            onChange={e => setTest(p => ({ ...p, endTime: e.target.value ? new Date(e.target.value).toISOString() : null }))}
                            className="th-input w-full px-2.5 py-2 rounded-xl text-xs"
                        />
                    </div>
                    <div className="lg:col-span-2">
                        <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-heading)' }}>
                            Max Attempts
                        </label>
                        <input
                            type="number"
                            min="1"
                            max="10"
                            value={test?.config?.maxAttempts || 1}
                            onChange={e => {
                                const val = Number(e.target.value);
                                setTest(p => ({
                                    ...p,
                                    config: { ...(p.config || {}), maxAttempts: val }
                                }));
                            }}
                            className="th-input w-full px-3.5 py-2 rounded-xl text-sm"
                        />
                    </div>
                </div>

                <div>
                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-heading)' }}>
                        Restricted Access Emails{' '}
                        <span className="font-normal normal-case" style={{ color: 'var(--text-secondary)' }}>
                            (comma or newline separated)
                        </span>
                    </label>
                    <textarea
                        value={test?.config?.allowedEmails?.join(', ') || ''}
                        onChange={e => {
                            const emails = e.target.value.split(/[\n,]+/).map(em => em.trim()).filter(Boolean);
                            setTest(p => ({
                                ...p,
                                config: { ...(p.config || {}), allowedEmails: emails }
                            }));
                        }}
                        rows={2}
                        placeholder="Leave empty to allow anyone with the code..."
                        className="th-input w-full px-3.5 py-2.5 rounded-xl text-sm resize-y"
                    />
                </div>

                <div className="flex justify-end">
                    <button
                        type="button"
                        onClick={async () => {
                            setSaving(true);
                            setError(null);
                            try {
                                const payload = {
                                    title: test.title,
                                    duration: Number(test.duration),
                                    startTime: test.startTime,
                                    endTime: test.endTime,
                                    config: test.config
                                };
                                const res = await api.put(`/tests/${testId}`, payload);
                                if (res.data.success) {
                                    setSuccessMsg('Test settings updated!');
                                    setTimeout(() => setSuccessMsg(null), 3000);
                                }
                            } catch (err) {
                                setError(err.response?.data?.msg || 'Failed to update test settings.');
                            }
                            finally { setSaving(false); }
                        }}
                        disabled={saving}
                        className="th-btn-primary inline-flex items-center gap-2 px-5 py-2 rounded-xl text-xs font-semibold disabled:opacity-50 cursor-pointer"
                    >
                        <Save size={14} />
                        <span>{saving ? 'Saving...' : 'Save Settings'}</span>
                    </button>
                </div>
            </div>

            {/* Student Attempt Overrides Section */}
            <div className="th-card rounded-2xl p-6 space-y-4">
                <div className="flex justify-between items-center gap-3 flex-wrap">
                    <div>
                        <h3 className="text-sm font-bold" style={{ color: 'var(--text-heading)', fontFamily: 'var(--font-heading)' }}>
                            Student Overrides
                        </h3>
                        <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                            Set custom attempt limits for specific students by email.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => {
                            setTest(p => ({
                                ...p,
                                config: {
                                    ...(p.config || {}),
                                    studentOverrides: [...(p.config?.studentOverrides || []), { email: '', maxAttempts: 1 }]
                                }
                            }));
                        }}
                        className="th-btn-outline inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-semibold cursor-pointer"
                    >
                        <Plus size={14} /> Add Override
                    </button>
                </div>

                {test?.config?.studentOverrides?.length > 0 && (
                    <div className="space-y-3">
                        {test.config.studentOverrides.map((override, i) => (
                            <div key={i} className="flex items-center gap-3">
                                <input
                                    type="email"
                                    placeholder="student@example.com"
                                    value={override.email}
                                    onChange={e => {
                                        const newOverrides = [...test.config.studentOverrides];
                                        newOverrides[i].email = e.target.value;
                                        setTest(p => ({ ...p, config: { ...p.config, studentOverrides: newOverrides } }));
                                    }}
                                    className="th-input flex-1 px-3.5 py-2 rounded-xl text-sm"
                                />
                                <input
                                    type="number"
                                    min="1"
                                    max="10"
                                    value={override.maxAttempts}
                                    onChange={e => {
                                        const newOverrides = [...test.config.studentOverrides];
                                        newOverrides[i].maxAttempts = Number(e.target.value);
                                        setTest(p => ({ ...p, config: { ...p.config, studentOverrides: newOverrides } }));
                                    }}
                                    className="th-input w-24 px-3.5 py-2 rounded-xl text-sm"
                                />
                                <button
                                    type="button"
                                    onClick={() => {
                                        const newOverrides = test.config.studentOverrides.filter((_, idx) => idx !== i);
                                        setTest(p => ({ ...p, config: { ...p.config, studentOverrides: newOverrides } }));
                                    }}
                                    className="p-2.5 rounded-xl border border-rose-500/30 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                                    title="Remove override"
                                >
                                    <X size={16} />
                                </button>
                            </div>
                        ))}
                        <p className="inline-flex items-center gap-1.5 text-xs font-medium text-amber-700 dark:text-amber-300 mt-1">
                            <AlertTriangle size={14} />
                            <span>Remember to click &ldquo;Save Settings&rdquo; above to apply overrides.</span>
                        </p>
                    </div>
                )}
            </div>

            {successMsg && (
                <div className="flex items-center gap-2.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 rounded-xl px-4 py-3 text-sm font-medium">
                    <CheckCircle2 size={18} className="shrink-0" />
                    <span>{successMsg}</span>
                </div>
            )}

            {/* Question list */}
            <div className="th-card rounded-2xl overflow-hidden">
                <div
                    className="px-6 py-4 border-b flex justify-between items-center gap-3 flex-wrap"
                    style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                >
                    <div>
                        <h2 className="font-bold text-base" style={{ color: 'var(--text-heading)', fontFamily: 'var(--font-heading)' }}>
                            Questions ({questions.length})
                        </h2>
                        <p className="text-xs mt-0.5" style={{ color: 'var(--text-secondary)' }}>
                            Total marks: {questions.reduce((s, q) => s + (q.marks || 0), 0)} pts
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={() => { setShowForm(f => !f); setError(null); }}
                        className={`${showForm ? 'th-btn-outline' : 'th-btn-primary'} inline-flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer`}
                    >
                        {showForm ? <X size={14} /> : <Plus size={14} />}
                        <span>{showForm ? 'Cancel' : 'Add Question'}</span>
                    </button>
                </div>

                {questions.length === 0 && !showForm ? (
                    <div className="flex flex-col items-center justify-center py-16 text-center px-4">
                        <div
                            className="w-12 h-12 rounded-2xl flex items-center justify-center mb-3"
                            style={{ backgroundColor: 'var(--accent-blue-dim)', color: 'var(--color-primary)' }}
                        >
                            <ClipboardList size={22} />
                        </div>
                        <p className="font-bold text-sm" style={{ color: 'var(--text-heading)' }}>No questions yet</p>
                        <p className="text-xs mt-1" style={{ color: 'var(--text-secondary)' }}>
                            Click &ldquo;Add Question&rdquo; to create your first question for this test.
                        </p>
                    </div>
                ) : (
                    <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                        {questions.map((q, i) => (
                            <div key={q._id} style={{ borderColor: 'var(--border-subtle)' }}>
                                {/* ── Row ── */}
                                <div className="px-6 py-4 flex items-center justify-between gap-3 transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
                                    <div className="flex items-center gap-3.5 min-w-0">
                                        <span
                                            className="w-8 h-8 rounded-xl text-xs font-bold flex items-center justify-center flex-shrink-0"
                                            style={{ backgroundColor: 'var(--color-primary)', color: 'var(--color-primary-text)' }}
                                        >
                                            {i + 1}
                                        </span>
                                        <div className="min-w-0">
                                            <p className="text-sm font-semibold truncate" style={{ color: 'var(--text-heading)' }}>{q.title}</p>
                                            <div className="flex flex-wrap items-center gap-2 mt-1">
                                                <span
                                                    className={`text-[11px] font-semibold px-2.5 py-0.5 rounded-full border ${
                                                        q.type === 'Coding'
                                                            ? 'bg-sky-500/10 text-sky-700 dark:text-sky-300 border-sky-500/25'
                                                            : 'bg-indigo-500/10 text-indigo-700 dark:text-indigo-300 border-indigo-500/25'
                                                    }`}
                                                >
                                                    {q.type}
                                                </span>
                                                <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>{q.marks} pts</span>
                                                <DifficultyBadge d={q.difficulty} />
                                                {q.type === 'Coding' && (
                                                    <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                                                        {q.testCases?.length ?? 0} test cases
                                                    </span>
                                                )}
                                                {q.type === 'MCQ' && (
                                                    <span className="text-xs font-medium" style={{ color: 'var(--text-secondary)' }}>
                                                        {q.options?.length ?? 0} options
                                                    </span>
                                                )}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2 flex-shrink-0">
                                        <button
                                            type="button"
                                            onClick={() => { setExpandedId(expandedId === q._id ? null : q._id); setEditingId(null); }}
                                            className="th-btn-outline inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer"
                                        >
                                            {expandedId === q._id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                                            <span>{expandedId === q._id ? 'Hide' : 'View'}</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => startEdit(q)}
                                            className="th-btn-outline inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer"
                                        >
                                            <Edit3 size={13} />
                                            <span>Edit</span>
                                        </button>
                                        <button
                                            type="button"
                                            onClick={() => handleDelete(q._id, q.title)}
                                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border border-rose-500/30 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                                        >
                                            <Trash2 size={13} />
                                            <span>Delete</span>
                                        </button>
                                    </div>
                                </div>

                                {/* ── Expanded View ── */}
                                {expandedId === q._id && editingId !== q._id && (
                                    <div
                                        className="px-6 pb-6 pt-4 border-t space-y-4"
                                        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                                    >
                                        {q.description && (
                                            <div>
                                                <p className="text-[11px] font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                                                    Description
                                                </p>
                                                <pre
                                                    className="text-sm whitespace-pre-wrap rounded-xl p-3.5 border leading-relaxed"
                                                    style={{
                                                        backgroundColor: 'var(--bg-surface)',
                                                        borderColor: 'var(--border-subtle)',
                                                        color: 'var(--text-body)',
                                                        fontFamily: 'var(--font-primary)'
                                                    }}
                                                >
                                                    {q.description}
                                                </pre>
                                            </div>
                                        )}

                                        {q.type === 'MCQ' && (
                                            <div>
                                                <p className="text-[11px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>
                                                    Options
                                                </p>
                                                <div className="space-y-2">
                                                    {q.options?.map((opt, oi) => {
                                                        const isCorrect = opt === q.correctAnswer;
                                                        return (
                                                            <div
                                                                key={oi}
                                                                className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl border text-sm font-medium ${
                                                                    isCorrect
                                                                        ? 'bg-emerald-500/10 border-emerald-500/35 text-emerald-700 dark:text-emerald-300'
                                                                        : ''
                                                                }`}
                                                                style={!isCorrect ? {
                                                                    backgroundColor: 'var(--bg-surface)',
                                                                    borderColor: 'var(--border-subtle)',
                                                                    color: 'var(--text-body)'
                                                                } : undefined}
                                                            >
                                                                <span className="font-bold w-5">{String.fromCharCode(65 + oi)}.</span>
                                                                <span>{opt}</span>
                                                                {isCorrect && (
                                                                    <span className="ml-auto inline-flex items-center gap-1 text-xs font-semibold">
                                                                        <CheckCircle2 size={14} /> Correct
                                                                    </span>
                                                                )}
                                                            </div>
                                                        );
                                                    })}
                                                </div>
                                            </div>
                                        )}

                                        {q.type === 'Coding' && q.testCases?.length > 0 && (
                                            <div>
                                                <p className="text-[11px] font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-secondary)' }}>
                                                    Test Cases ({q.testCases.length})
                                                </p>
                                                <div className="space-y-2.5">
                                                    {q.testCases.map((tc, ti) => (
                                                        <div
                                                            key={ti}
                                                            className="rounded-xl border p-3.5"
                                                            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                                                        >
                                                            <div className="flex items-center gap-2 mb-2.5">
                                                                <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>Case #{ti + 1}</span>
                                                                {tc.isHidden && (
                                                                    <span className="inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
                                                                        <Lock size={10} /> Hidden
                                                                    </span>
                                                                )}
                                                            </div>
                                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                                <div>
                                                                    <p className="text-[11px] font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-secondary)' }}>Input</p>
                                                                    <pre
                                                                        className="text-xs rounded-lg px-3 py-2 border font-mono whitespace-pre-wrap"
                                                                        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-heading)' }}
                                                                    >
                                                                        {tc.input || '(empty)'}
                                                                    </pre>
                                                                </div>
                                                                <div>
                                                                    <p className="text-[11px] font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-secondary)' }}>Expected Output</p>
                                                                    <pre
                                                                        className="text-xs rounded-lg px-3 py-2 border font-mono whitespace-pre-wrap"
                                                                        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-heading)' }}
                                                                    >
                                                                        {tc.output || '(empty)'}
                                                                    </pre>
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
                                            </div>
                                        )}
                                    </div>
                                )}

                                {/* ── Inline Edit Form ── */}
                                {editingId === q._id && (
                                    <div
                                        className="px-6 pb-6 pt-4 border-t space-y-4"
                                        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                                    >
                                        <div className="flex items-center justify-between">
                                            <h4 className="font-bold text-sm flex items-center gap-2" style={{ color: 'var(--text-heading)' }}>
                                                <Edit3 size={15} /> Edit Question
                                            </h4>
                                            <button
                                                type="button"
                                                onClick={cancelEdit}
                                                className="text-xs font-semibold px-2.5 py-1 rounded-lg hover:bg-black/5 dark:hover:bg-white/5 transition-colors cursor-pointer"
                                                style={{ color: 'var(--text-secondary)' }}
                                            >
                                                Cancel
                                            </button>
                                        </div>

                                        {editError && (
                                            <div className="flex items-center gap-2 bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 rounded-xl px-4 py-2.5 text-sm font-medium">
                                                <AlertCircle size={16} />
                                                <span>{editError}</span>
                                            </div>
                                        )}

                                        {/* Type selector */}
                                        <div className="grid grid-cols-2 gap-3">
                                            {['Coding', 'MCQ'].map(type => {
                                                const active = editType === type;
                                                return (
                                                    <button
                                                        key={type}
                                                        type="button"
                                                        onClick={() => setEditType(type)}
                                                        className={`py-2.5 px-4 rounded-xl text-sm font-semibold border flex items-center justify-center gap-2 transition-all cursor-pointer ${
                                                            active ? 'th-btn-primary border-transparent' : 'th-btn-outline'
                                                        }`}
                                                    >
                                                        {type === 'Coding' ? <Code2 size={16} /> : <ListChecks size={16} />}
                                                        <span>{type}</span>
                                                    </button>
                                                );
                                            })}
                                        </div>

                                        {/* Title + Marks + Difficulty */}
                                        <div className="grid grid-cols-1 md:grid-cols-6 gap-3">
                                            <div className="md:col-span-3">
                                                <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-heading)' }}>Title *</label>
                                                <input
                                                    name="title"
                                                    value={editForm.title}
                                                    onChange={handleEditFormChange}
                                                    className="th-input w-full px-3.5 py-2 rounded-xl text-sm"
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-heading)' }}>Marks</label>
                                                <input
                                                    name="marks"
                                                    type="number"
                                                    min="1"
                                                    value={editForm.marks}
                                                    onChange={handleEditFormChange}
                                                    className="th-input w-full px-3.5 py-2 rounded-xl text-sm"
                                                />
                                            </div>
                                            <div className="md:col-span-2">
                                                <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-heading)' }}>Difficulty</label>
                                                <select
                                                    name="difficulty"
                                                    value={editForm.difficulty}
                                                    onChange={handleEditFormChange}
                                                    className="th-input w-full px-3.5 py-2 rounded-xl text-sm"
                                                >
                                                    {['Easy', 'Medium', 'Hard'].map(d => <option key={d}>{d}</option>)}
                                                </select>
                                            </div>
                                        </div>

                                        {/* Description */}
                                        <div>
                                            <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-heading)' }}>
                                                Description / Problem Statement
                                            </label>
                                            <textarea
                                                name="description"
                                                value={editForm.description}
                                                onChange={handleEditFormChange}
                                                rows={4}
                                                className="th-input w-full px-3.5 py-2 rounded-xl text-sm font-mono resize-y"
                                            />
                                        </div>

                                        {/* MCQ Options */}
                                        {editType === 'MCQ' && (
                                            <div
                                                className="rounded-xl border p-4 space-y-3"
                                                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                                            >
                                                <h4 className="font-bold text-sm" style={{ color: 'var(--text-heading)' }}>Answer Options</h4>
                                                {editForm.options.map((opt, oi) => (
                                                    <div key={oi} className="flex items-center gap-3">
                                                        <span
                                                            className="w-8 h-8 rounded-lg border flex items-center justify-center text-xs font-bold flex-shrink-0"
                                                            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)', color: 'var(--text-heading)' }}
                                                        >
                                                            {String.fromCharCode(65 + oi)}
                                                        </span>
                                                        <input
                                                            value={opt}
                                                            onChange={e => updateEditOption(oi, e.target.value)}
                                                            placeholder={`Option ${String.fromCharCode(65 + oi)}`}
                                                            className="th-input flex-1 w-full px-3.5 py-2 rounded-xl text-sm"
                                                        />
                                                    </div>
                                                ))}
                                                <div>
                                                    <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-heading)' }}>Correct Answer *</label>
                                                    <select
                                                        name="correctAnswer"
                                                        value={editForm.correctAnswer}
                                                        onChange={handleEditFormChange}
                                                        className="th-input w-full px-3.5 py-2 rounded-xl text-sm"
                                                    >
                                                        <option value="">-- Select correct answer --</option>
                                                        {editForm.options.filter(o => o.trim()).map((opt, oi) => (
                                                            <option key={oi} value={opt}>{String.fromCharCode(65 + oi)}: {opt}</option>
                                                        ))}
                                                    </select>
                                                </div>
                                            </div>
                                        )}

                                        {/* Test Cases */}
                                        {editType === 'Coding' && (
                                            <TestCaseEditor
                                                testCases={editForm.testCases}
                                                addFn={addEditTestCase}
                                                removeFn={removeEditTestCase}
                                                updateFn={updateEditTC}
                                            />
                                        )}

                                        <div className="flex justify-end gap-3 pt-1">
                                            <button
                                                type="button"
                                                onClick={cancelEdit}
                                                className="th-btn-outline px-5 py-2 rounded-xl text-sm font-semibold cursor-pointer"
                                            >
                                                Cancel
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleUpdate(q._id)}
                                                disabled={editSaving}
                                                className="th-btn-primary px-6 py-2 rounded-xl text-sm font-semibold disabled:opacity-60 cursor-pointer"
                                            >
                                                {editSaving ? 'Saving...' : 'Save Changes'}
                                            </button>
                                        </div>
                                    </div>
                                )}
                            </div>
                        ))}
                    </div>
                )}
            </div>

            {/* Add Question Form (inline, collapsible) */}
            {showForm && (
                <div className="th-card rounded-2xl overflow-hidden mt-6">
                    <div
                        className="px-6 py-4 border-b"
                        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                    >
                        <h3 className="font-bold text-lg" style={{ color: 'var(--text-heading)', fontFamily: 'var(--font-heading)' }}>
                            New Question
                        </h3>
                    </div>
                    <form onSubmit={handleAdd} className="p-6 space-y-5">
                        {error && (
                            <div className="flex items-center gap-2 bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 rounded-xl px-4 py-3 text-sm font-medium">
                                <AlertCircle size={18} className="shrink-0" />
                                <span>{error}</span>
                            </div>
                        )}

                        {/* Type selector */}
                        <div className="grid grid-cols-2 gap-3">
                            {['Coding', 'MCQ'].map(type => {
                                const active = questionType === type;
                                return (
                                    <button
                                        key={type}
                                        type="button"
                                        onClick={() => setQuestionType(type)}
                                        className={`py-3 px-4 rounded-xl text-sm font-semibold border flex items-center justify-center gap-2 transition-all cursor-pointer ${
                                            active ? 'th-btn-primary border-transparent' : 'th-btn-outline'
                                        }`}
                                    >
                                        {type === 'Coding' ? <Code2 size={17} /> : <ListChecks size={17} />}
                                        <span>{type}</span>
                                    </button>
                                );
                            })}
                        </div>

                        {/* Title + Marks + Difficulty */}
                        <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
                            <div className="md:col-span-3">
                                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-heading)' }}>
                                    Title *
                                </label>
                                <input
                                    name="title"
                                    value={form.title}
                                    onChange={handleFormChange}
                                    required
                                    placeholder="e.g. Two Sum"
                                    className="th-input w-full px-3.5 py-2.5 rounded-xl text-sm"
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-heading)' }}>
                                    Marks
                                </label>
                                <input
                                    name="marks"
                                    type="number"
                                    min="1"
                                    value={form.marks}
                                    onChange={handleFormChange}
                                    className="th-input w-full px-3.5 py-2.5 rounded-xl text-sm"
                                />
                            </div>
                            <div className="md:col-span-2">
                                <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-heading)' }}>
                                    Difficulty
                                </label>
                                <select
                                    name="difficulty"
                                    value={form.difficulty}
                                    onChange={handleFormChange}
                                    className="th-input w-full px-3.5 py-2.5 rounded-xl text-sm"
                                >
                                    {['Easy', 'Medium', 'Hard'].map(d => <option key={d}>{d}</option>)}
                                </select>
                            </div>
                        </div>

                        {/* Description */}
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-heading)' }}>
                                Description / Problem Statement
                            </label>
                            <textarea
                                name="description"
                                value={form.description}
                                onChange={handleFormChange}
                                rows={4}
                                placeholder={questionType === 'Coding'
                                    ? 'Problem statement with constraints and examples...'
                                    : 'Full question text...'}
                                className="th-input w-full px-3.5 py-2.5 rounded-xl text-sm font-mono resize-y"
                            />
                        </div>

                        {/* MCQ Options */}
                        {questionType === 'MCQ' && (
                            <div
                                className="rounded-2xl border p-5 space-y-4"
                                style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                            >
                                <h4 className="font-bold text-sm" style={{ color: 'var(--text-heading)' }}>Answer Options</h4>
                                {form.options.map((opt, i) => (
                                    <div key={i} className="flex items-center gap-3">
                                        <span
                                            className="w-8 h-8 rounded-xl border flex items-center justify-center text-xs font-bold flex-shrink-0"
                                            style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-heading)' }}
                                        >
                                            {String.fromCharCode(65 + i)}
                                        </span>
                                        <input
                                            value={opt}
                                            onChange={e => updateOption(i, e.target.value)}
                                            placeholder={`Option ${String.fromCharCode(65 + i)}`}
                                            className="th-input flex-1 w-full px-3.5 py-2 rounded-xl text-sm"
                                        />
                                    </div>
                                ))}
                                <div>
                                    <label className="block text-xs font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-heading)' }}>
                                        Correct Answer *
                                    </label>
                                    <select
                                        name="correctAnswer"
                                        value={form.correctAnswer}
                                        onChange={handleFormChange}
                                        className="th-input w-full px-3.5 py-2 rounded-xl text-sm"
                                    >
                                        <option value="">-- Select correct answer --</option>
                                        {form.options.filter(o => o.trim()).map((opt, i) => (
                                            <option key={i} value={opt}>{String.fromCharCode(65 + i)}: {opt}</option>
                                        ))}
                                    </select>
                                </div>
                            </div>
                        )}

                        {/* Test Cases */}
                        {questionType === 'Coding' && (
                            <TestCaseEditor
                                testCases={form.testCases}
                                addFn={addTestCase}
                                removeFn={removeTestCase}
                                updateFn={updateTC}
                            />
                        )}

                        <div className="flex justify-end gap-3 pt-2">
                            <button
                                type="button"
                                onClick={() => { setShowForm(false); setError(null); }}
                                className="th-btn-outline px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
                            >
                                Cancel
                            </button>
                            <button
                                type="submit"
                                disabled={saving}
                                className="th-btn-primary inline-flex items-center gap-1.5 px-7 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-60 cursor-pointer"
                            >
                                <Plus size={16} />
                                <span>{saving ? 'Adding...' : 'Add Question'}</span>
                            </button>
                        </div>
                    </form>
                </div>
            )}
        </div>
    );
};

export default TestQuestions;
