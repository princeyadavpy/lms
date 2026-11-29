import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import {
    Plus, Trash2, Edit3, Eye, EyeOff, ChevronDown, ChevronUp,
    Code2, ListChecks, CheckCircle2, AlertCircle, Lock, ArrowLeft
} from 'lucide-react';

const STUB_LANGUAGES = [
    { key: 'python',     label: 'Python',     placeholder: 'def solution(nums: list[int], target: int) -> list[int]:\n    # your code here\n    pass' },
    { key: 'cpp',        label: 'C++',        placeholder: '#include <bits/stdc++.h>\nusing namespace std;\n\nvector<int> solution(vector<int>& nums, int target) {\n    // your code here\n}' },
    { key: 'java',       label: 'Java',       placeholder: 'class Solution {\n    public int[] solution(int[] nums, int target) {\n        // your code here\n        return new int[]{};\n    }\n}' },
    { key: 'javascript', label: 'JS',         placeholder: 'function solution(nums, target) {\n  // your code here\n  return [];\n}' },
    { key: 'c',          label: 'C',          placeholder: '#include <stdio.h>\n\nvoid solution(int* nums, int numsSize, int target) {\n    // your code here\n}' },
    { key: 'typescript', label: 'TS',         placeholder: 'function solution(nums: number[], target: number): number[] {\n  // your code here\n  return [];\n}' },
    { key: 'go',         label: 'Go',         placeholder: 'package main\n\nfunc solution(nums []int, target int) []int {\n    // your code here\n    return []int{}\n}' },
];

const emptyStarter = () => ({ python: '', cpp: '', java: '', javascript: '', c: '', typescript: '', go: '' });

const formFromQuestion = (q) => ({
    title: q.title || '',
    description: q.description || '',
    marks: q.marks || 10,
    difficulty: q.difficulty || 'Medium',
    options: q.options?.length ? [...q.options, ...Array(4).fill('')].slice(0, 4) : ['', '', '', ''],
    correctAnswer: q.correctAnswer || '',
    testCases: q.testCases?.length ? q.testCases : [{ input: '', output: '', isHidden: false }],
    languageRestrictions: q.languageRestrictions || [],
    starterCode: q.starterCode ? Object.fromEntries(Object.entries(q.starterCode)) : emptyStarter(),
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

const AddQuestion = () => {
    const navigate = useNavigate();
    const [tests, setTests] = useState([]);
    const [selectedTestId, setSelectedTestId] = useState('');
    const [questionType, setQuestionType] = useState('Coding');
    const [form, setForm] = useState({
        title: '',
        description: '',
        marks: 10,
        options: ['', '', '', ''],
        correctAnswer: '',
        testCases: [{ input: '', output: '', isHidden: false }],
        languageRestrictions: [],
        starterCode: emptyStarter(),
    });
    const [activeStubLang, setActiveStubLang] = useState('javascript');
    const [editActiveStubLang, setEditActiveStubLang] = useState('javascript');
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);
    const [existingQuestions, setExistingQuestions] = useState([]);
    // expand / edit state
    const [expandedId, setExpandedId] = useState(null);
    const [editingId, setEditingId] = useState(null);
    const [editForm, setEditForm] = useState({});
    const [editType, setEditType] = useState('Coding');
    const [editSaving, setEditSaving] = useState(false);
    const [editError, setEditError] = useState(null);

    // Fetch teacher's tests
    useEffect(() => {
        api.get('/tests').then(res => {
            if (res.data.success) setTests(res.data.data);
        }).catch(() => { });
    }, []);

    // Fetch questions for selected test
    useEffect(() => {
        if (!selectedTestId) { setExistingQuestions([]); return; }
        api.get(`/questions/${selectedTestId}/questions`)
            .then(res => { if (res.data.success) setExistingQuestions(res.data.data); })
            .catch(() => setExistingQuestions([]));
    }, [selectedTestId]);

    const handleFormChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    // ── Test Case Helpers ───────────────────────────────────────────────────
    const addTestCase = () => setForm(prev => ({ ...prev, testCases: [...prev.testCases, { input: '', output: '', isHidden: false }] }));
    const removeTestCase = (i) => setForm(prev => ({ ...prev, testCases: prev.testCases.filter((_, idx) => idx !== i) }));
    const updateTestCase = (i, field, value) => setForm(prev => {
        const updated = [...prev.testCases];
        updated[i] = { ...updated[i], [field]: value };
        return { ...prev, testCases: updated };
    });

    // ── MCQ Option Helpers ──────────────────────────────────────────────────
    const updateOption = (i, value) => setForm(prev => {
        const updated = [...prev.options];
        updated[i] = value;
        return { ...prev, options: updated };
    });

    const handleDeleteQuestion = async (qId) => {
        if (!window.confirm('Delete this question?')) return;
        try {
            await api.delete(`/questions/${qId}`);
            setExistingQuestions(prev => prev.filter(q => q._id !== qId));
        } catch (e) { alert('Failed to delete question'); }
    };

    const startEdit = (q) => {
        setEditingId(q._id);
        setEditType(q.type || 'Coding');
        setEditForm(formFromQuestion(q));
        setEditError(null);
        setExpandedId(null);
    };

    const cancelEdit = () => { setEditingId(null); setEditError(null); };

    const handleEditFormChange = e => {
        const { name, value } = e.target;
        setEditForm(prev => ({ ...prev, [name]: value }));
    };

    const updateEditOption = (i, val) => setEditForm(p => {
        const opts = [...p.options]; opts[i] = val; return { ...p, options: opts };
    });
    const addEditTestCase = () => setEditForm(p => ({ ...p, testCases: [...p.testCases, { input: '', output: '', isHidden: false }] }));
    const removeEditTestCase = i => setEditForm(p => ({ ...p, testCases: p.testCases.filter((_, idx) => idx !== i) }));
    const updateEditTC = (i, field, val) => setEditForm(p => {
        const tc = [...p.testCases]; tc[i] = { ...tc[i], [field]: val }; return { ...p, testCases: tc };
    });

    const handleUpdate = async (qId) => {
        setEditError(null);
        if (!editForm.title.trim()) return setEditError('Title is required.');
        if (editType === 'Coding' && editForm.testCases.some(tc => !tc.input.trim() || !tc.output.trim()))
            return setEditError('All test cases need input and expected output.');
        if (editType === 'MCQ' && !editForm.correctAnswer.trim())
            return setEditError('Select the correct answer.');

        const payload = {
            type: editType,
            title: editForm.title,
            description: editForm.description,
            marks: Number(editForm.marks),
            difficulty: editForm.difficulty,
            ...(editType === 'MCQ'
                ? { options: editForm.options.filter(o => o.trim()), correctAnswer: editForm.correctAnswer }
                : {
                    testCases: editForm.testCases,
                    languageRestrictions: editForm.languageRestrictions,
                    starterCode: Object.fromEntries(
                        Object.entries(editForm.starterCode || {}).filter(([, v]) => v.trim())
                    )
                }
            )
        };
        setEditSaving(true);
        try {
            const res = await api.put(`/questions/${qId}`, payload);
            if (res.data.success) {
                setExistingQuestions(prev => prev.map(q => q._id === qId ? res.data.data : q));
                setEditingId(null);
                setSuccess(`"${res.data.data.title}" updated successfully!`);
                setTimeout(() => setSuccess(null), 3000);
            }
        } catch (err) {
            setEditError(err.response?.data?.msg || 'Failed to update question.');
        } finally { setEditSaving(false); }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError(null); setSuccess(null);
        if (!selectedTestId) return setError('Please select a test first.');
        if (!form.title.trim()) return setError('Question title is required.');
        if (questionType === 'Coding' && form.testCases.some(tc => !tc.input.trim() || !tc.output.trim())) {
            return setError('All test cases must have both input and expected output.');
        }
        if (questionType === 'MCQ' && !form.correctAnswer.trim()) {
            return setError('Please set the correct answer for the MCQ.');
        }

        const payload = {
            type: questionType,
            title: form.title,
            description: form.description,
            marks: Number(form.marks),
            ...(questionType === 'MCQ'
                ? { options: form.options.filter(o => o.trim()), correctAnswer: form.correctAnswer }
                : {
                    testCases: form.testCases,
                    languageRestrictions: form.languageRestrictions,
                    // Only include non-empty stubs
                    starterCode: Object.fromEntries(
                        Object.entries(form.starterCode).filter(([, v]) => v.trim())
                    )
                }
            )
        };

        setLoading(true);
        try {
            const res = await api.post(`/questions/${selectedTestId}/add`, payload);
            if (res.data.success) {
                setSuccess(`Question "${res.data.data.title}" added successfully!`);
                setExistingQuestions(prev => [...prev, res.data.data]);
                setForm({ title: '', description: '', marks: 10, options: ['', '', '', ''], correctAnswer: '', testCases: [{ input: '', output: '', isHidden: false }], languageRestrictions: [], starterCode: emptyStarter() });
            }
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to add question.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-4xl mx-auto space-y-4">
            {/* Existing Questions for selected test */}
            {selectedTestId && (
                <div className="th-card rounded-2xl overflow-hidden">
                    <div
                        className="px-6 py-4 flex justify-between items-center border-b"
                        style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                    >
                        <div className="flex items-center gap-2.5">
                            <h3 className="text-base font-bold" style={{ color: 'var(--text-heading)', fontFamily: 'var(--font-heading)' }}>
                                Questions in this Test
                            </h3>
                            <span
                                className="px-2.5 py-0.5 rounded-full text-xs font-semibold"
                                style={{ backgroundColor: 'var(--accent-blue-dim)', color: 'var(--text-heading)' }}
                            >
                                {existingQuestions.length}
                            </span>
                        </div>
                    </div>

                    {existingQuestions.length === 0 ? (
                        <div className="py-5 text-center text-sm" style={{ color: 'var(--text-secondary)' }}>
                            No questions added yet. Use the form below to add your first question.
                        </div>
                    ) : (
                        <div className="divide-y" style={{ borderColor: 'var(--border-subtle)' }}>
                            {existingQuestions.map((q, i) => (
                                <div key={q._id} style={{ borderColor: 'var(--border-subtle)' }}>
                                    {/* Row */}
                                    <div className="px-6 py-4 flex items-center justify-between gap-3 transition-colors hover:bg-black/[0.02] dark:hover:bg-white/[0.02]">
                                        <div className="flex items-center gap-3.5 min-w-0">
                                            <span
                                                className="w-8 h-8 rounded-xl text-xs font-bold flex items-center justify-center flex-shrink-0"
                                                style={{
                                                    backgroundColor: 'var(--color-primary)',
                                                    color: 'var(--color-primary-text)'
                                                }}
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
                                                </div>
                                            </div>
                                        </div>
                                        <div className="flex items-center gap-2 flex-shrink-0">
                                            <button
                                                type="button"
                                                onClick={() => { setExpandedId(expandedId === q._id ? null : q._id); setEditingId(null); }}
                                                className="th-btn-outline inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer"
                                            >
                                                {expandedId === q._id ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
                                                <span>{expandedId === q._id ? 'Hide' : 'View'}</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => startEdit(q)}
                                                className="th-btn-outline inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer"
                                            >
                                                <Edit3 size={13} />
                                                <span>Edit</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => handleDeleteQuestion(q._id)}
                                                className="inline-flex items-center gap-1 px-3 py-1.5 rounded-xl text-xs font-semibold border border-rose-500/30 text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                                            >
                                                <Trash2 size={13} />
                                                <span>Delete</span>
                                            </button>
                                        </div>
                                    </div>

                                    {/* Expanded View */}
                                    {expandedId === q._id && editingId !== q._id && (
                                        <div
                                            className="px-6 pb-5 pt-4 border-t space-y-4"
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
                                                                className="rounded-xl p-3.5 border"
                                                                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                                                            >
                                                                <div className="flex items-center gap-2 mb-2.5">
                                                                    <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>
                                                                        Case #{ti + 1}
                                                                    </span>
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

                                    {/* Inline Edit Form */}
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

                                            <div>
                                                <label className="block text-xs font-semibold mb-1.5" style={{ color: 'var(--text-heading)' }}>Description</label>
                                                <textarea
                                                    name="description"
                                                    value={editForm.description}
                                                    onChange={handleEditFormChange}
                                                    rows={3}
                                                    className="th-input w-full px-3.5 py-2 rounded-xl text-sm font-mono resize-y"
                                                />
                                            </div>

                                            {editType === 'MCQ' && (
                                                <div
                                                    className="rounded-xl border p-4 space-y-3"
                                                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                                                >
                                                    <h4 className="font-bold text-sm" style={{ color: 'var(--text-heading)' }}>Answer Options</h4>
                                                    {editForm.options?.map((opt, oi) => (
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
                                                            {editForm.options?.filter(o => o.trim()).map((opt, oi) => (
                                                                <option key={oi} value={opt}>{String.fromCharCode(65 + oi)}: {opt}</option>
                                                            ))}
                                                        </select>
                                                    </div>
                                                </div>
                                            )}

                                            {editType === 'Coding' && (
                                                <div
                                                    className="rounded-xl border p-4 space-y-3"
                                                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                                                >
                                                    <div className="flex justify-between items-center">
                                                        <h4 className="font-bold text-sm" style={{ color: 'var(--text-heading)' }}>
                                                            Test Cases ({editForm.testCases?.length})
                                                        </h4>
                                                        <button
                                                            type="button"
                                                            onClick={addEditTestCase}
                                                            className="th-btn-outline inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer"
                                                        >
                                                            <Plus size={13} /> Add Case
                                                        </button>
                                                    </div>
                                                    {editForm.testCases?.map((tc, ti) => (
                                                        <div
                                                            key={ti}
                                                            className="rounded-xl border p-3.5 space-y-2.5"
                                                            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                                                        >
                                                            <div className="flex justify-between items-center">
                                                                <span className="text-xs font-semibold" style={{ color: 'var(--text-secondary)' }}>Case #{ti + 1}</span>
                                                                <div className="flex items-center gap-3">
                                                                    <label className="flex items-center gap-1.5 cursor-pointer text-xs font-medium" style={{ color: 'var(--text-body)' }}>
                                                                        <input
                                                                            type="checkbox"
                                                                            checked={tc.isHidden}
                                                                            onChange={e => updateEditTC(ti, 'isHidden', e.target.checked)}
                                                                            className="w-4 h-4 rounded accent-[#206060] dark:accent-[#339999]"
                                                                        />
                                                                        <Lock size={12} /> Hidden
                                                                    </label>
                                                                    {editForm.testCases.length > 1 && (
                                                                        <button
                                                                            type="button"
                                                                            onClick={() => removeEditTestCase(ti)}
                                                                            className="text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                                                                        >
                                                                            Remove
                                                                        </button>
                                                                    )}
                                                                </div>
                                                            </div>
                                                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                                                <div>
                                                                    <label className="block text-[11px] font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-secondary)' }}>Input</label>
                                                                    <textarea
                                                                        value={tc.input}
                                                                        onChange={e => updateEditTC(ti, 'input', e.target.value)}
                                                                        rows={2}
                                                                        className="th-input w-full px-3 py-2 rounded-lg text-sm font-mono resize-none"
                                                                    />
                                                                </div>
                                                                <div>
                                                                    <label className="block text-[11px] font-semibold uppercase tracking-wider mb-1" style={{ color: 'var(--text-secondary)' }}>Expected Output</label>
                                                                    <textarea
                                                                        value={tc.output}
                                                                        onChange={e => updateEditTC(ti, 'output', e.target.value)}
                                                                        rows={2}
                                                                        className="th-input w-full px-3 py-2 rounded-lg text-sm font-mono resize-none"
                                                                    />
                                                                </div>
                                                            </div>
                                                        </div>
                                                    ))}
                                                </div>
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
            )}

            {/* Add Question Form */}
            <div className="th-card rounded-2xl overflow-hidden">
                <div
                    className="p-6 border-b"
                    style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                >
                    <h2 className="text-xl font-bold" style={{ color: 'var(--text-heading)', fontFamily: 'var(--font-heading)' }}>
                        Add Question to Test
                    </h2>
                    <p className="text-sm mt-1" style={{ color: 'var(--text-secondary)' }}>
                        Select a test, choose question type, and configure evaluation details.
                    </p>
                </div>

                <form onSubmit={handleSubmit} className="p-6 sm:p-5 space-y-4">
                    {error && (
                        <div className="flex items-center gap-2.5 bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 rounded-xl px-4 py-3 text-sm font-medium">
                            <AlertCircle size={18} className="shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}
                    {success && (
                        <div className="flex items-center gap-2.5 bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 rounded-xl px-4 py-3 text-sm font-medium">
                            <CheckCircle2 size={18} className="shrink-0" />
                            <span>{success}</span>
                        </div>
                    )}

                    {/* Test Selector */}
                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-heading)' }}>
                            Select Test <span className="text-rose-500">*</span>
                        </label>
                        <select
                            value={selectedTestId}
                            onChange={e => setSelectedTestId(e.target.value)}
                            className="th-input w-full px-4 py-3 rounded-xl text-sm font-medium"
                        >
                            <option value="">-- Choose a test --</option>
                            {tests.map(t => <option key={t._id} value={t._id}>{t.title} ({t.status})</option>)}
                        </select>
                    </div>

                    {/* Question Type */}
                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-heading)' }}>
                            Question Type
                        </label>
                        <div className="grid grid-cols-2 gap-3">
                            {['Coding', 'MCQ'].map(type => {
                                const active = questionType === type;
                                return (
                                    <button
                                        key={type}
                                        type="button"
                                        onClick={() => setQuestionType(type)}
                                        className={`py-3 px-4 rounded-xl text-sm font-semibold border flex items-center justify-center gap-2 transition-all cursor-pointer ${
                                            active ? 'th-btn-primary border-transparent shadow-sm' : 'th-btn-outline'
                                        }`}
                                    >
                                        {type === 'Coding' ? <Code2 size={17} /> : <ListChecks size={17} />}
                                        <span>{type === 'Coding' ? 'Coding Problem' : 'Multiple Choice'}</span>
                                    </button>
                                );
                            })}
                        </div>
                    </div>

                    {/* Title & Marks */}
                    <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                        <div className="md:col-span-3">
                            <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-heading)' }}>
                                Question Title <span className="text-rose-500">*</span>
                            </label>
                            <input
                                name="title"
                                value={form.title}
                                onChange={handleFormChange}
                                placeholder={questionType === 'Coding' ? 'e.g. Two Sum' : 'e.g. What is a closure in JavaScript?'}
                                className="th-input w-full px-4 py-3 rounded-xl text-sm"
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-heading)' }}>
                                Marks
                            </label>
                            <input
                                name="marks"
                                type="number"
                                min="1"
                                value={form.marks}
                                onChange={handleFormChange}
                                className="th-input w-full px-4 py-3 rounded-xl text-sm"
                            />
                        </div>
                    </div>

                    {/* Description */}
                    <div>
                        <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-heading)' }}>
                            Description {questionType === 'Coding' && (
                                <span className="font-normal normal-case ml-1" style={{ color: 'var(--text-secondary)' }}>
                                    (Markdown supported)
                                </span>
                            )}
                        </label>
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleFormChange}
                            rows={5}
                            placeholder={questionType === 'Coding'
                                ? 'Problem statement with constraints, examples...\n\n**Example:**\n- Input: nums = [2,7,11,15], target = 9\n- Output: [0,1]'
                                : 'Full question text...'}
                            className="th-input w-full px-4 py-3 rounded-xl text-sm font-mono resize-y"
                        />
                    </div>

                    {/* ── MCQ Options ── */}
                    {questionType === 'MCQ' && (
                        <div
                            className="rounded-2xl border p-5 space-y-4"
                            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                        >
                            <h4 className="font-bold text-sm" style={{ color: 'var(--text-heading)' }}>Answer Options</h4>
                            {form.options.map((opt, i) => (
                                <div key={i} className="flex items-center gap-3">
                                    <span
                                        className="w-9 h-9 rounded-xl border flex items-center justify-center text-sm font-bold flex-shrink-0"
                                        style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)', color: 'var(--text-heading)' }}
                                    >
                                        {String.fromCharCode(65 + i)}
                                    </span>
                                    <input
                                        value={opt}
                                        onChange={e => updateOption(i, e.target.value)}
                                        placeholder={`Option ${String.fromCharCode(65 + i)}`}
                                        className="th-input flex-1 w-full px-4 py-2.5 rounded-xl text-sm"
                                    />
                                </div>
                            ))}
                            <div className="pt-2">
                                <label className="block text-xs font-semibold uppercase tracking-wider mb-2" style={{ color: 'var(--text-heading)' }}>
                                    Correct Answer <span className="text-rose-500">*</span>
                                </label>
                                <select
                                    name="correctAnswer"
                                    value={form.correctAnswer}
                                    onChange={handleFormChange}
                                    className="th-input w-full px-4 py-2.5 rounded-xl text-sm"
                                >
                                    <option value="">-- Select correct answer --</option>
                                    {form.options.filter(o => o.trim()).map((opt, i) => (
                                        <option key={i} value={opt}>{String.fromCharCode(65 + i)}: {opt}</option>
                                    ))}
                                </select>
                            </div>
                        </div>
                    )}

                    {/* ── Coding: Starter Code Stubs ── */}
                    {questionType === 'Coding' && (
                        <div
                            className="rounded-2xl border overflow-hidden"
                            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                        >
                            <div
                                className="px-5 py-3.5 flex items-center gap-3 border-b"
                                style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                            >
                                <span
                                    className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-mono font-bold"
                                    style={{ backgroundColor: 'var(--accent-blue-dim)', color: 'var(--text-heading)' }}
                                >
                                    &lt;/&gt;
                                </span>
                                <div>
                                    <h4 className="text-sm font-bold" style={{ color: 'var(--text-heading)' }}>Starter Code Templates</h4>
                                    <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                                        Optional — pre-fill the editor for students. They complete the function body.
                                    </p>
                                </div>
                            </div>
                            <div className="p-4 space-y-3">
                                <div className="flex gap-1.5 flex-wrap">
                                    {STUB_LANGUAGES.map(lang => {
                                        const isSelected = activeStubLang === lang.key;
                                        return (
                                            <button
                                                key={lang.key}
                                                type="button"
                                                onClick={() => setActiveStubLang(lang.key)}
                                                className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                                                    isSelected ? 'th-btn-primary border-transparent' : 'th-btn-outline'
                                                }`}
                                            >
                                                {lang.label}
                                                {form.starterCode[lang.key]?.trim() && (
                                                    <span className="ml-1.5 inline-block w-1.5 h-1.5 rounded-full bg-emerald-400 align-middle" />
                                                )}
                                            </button>
                                        );
                                    })}
                                </div>

                                {STUB_LANGUAGES.filter(l => l.key === activeStubLang).map(lang => (
                                    <div key={lang.key}>
                                        <textarea
                                            value={form.starterCode[lang.key] || ''}
                                            onChange={e => setForm(prev => ({ ...prev, starterCode: { ...prev.starterCode, [lang.key]: e.target.value } }))}
                                            rows={8}
                                            placeholder={lang.placeholder}
                                            spellCheck={false}
                                            className="th-input w-full rounded-xl px-4 py-3 text-sm font-mono resize-y"
                                        />
                                        <p className="text-xs mt-1.5" style={{ color: 'var(--text-secondary)' }}>
                                            Leave blank to use default empty editor for {lang.label}
                                        </p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* ── Coding Test Cases ── */}
                    {questionType === 'Coding' && (
                        <div
                            className="rounded-2xl border p-5 space-y-4"
                            style={{ backgroundColor: 'var(--bg-elevated)', borderColor: 'var(--border-subtle)' }}
                        >
                            <div className="flex justify-between items-center">
                                <h4 className="font-bold text-sm" style={{ color: 'var(--text-heading)' }}>
                                    Test Cases <span className="font-normal" style={{ color: 'var(--text-secondary)' }}>({form.testCases.length} total)</span>
                                </h4>
                                <button
                                    type="button"
                                    onClick={addTestCase}
                                    className="th-btn-outline inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold cursor-pointer"
                                >
                                    <Plus size={14} /> Add Case
                                </button>
                            </div>
                            {form.testCases.map((tc, i) => (
                                <div
                                    key={i}
                                    className="rounded-xl border p-4 space-y-3"
                                    style={{ backgroundColor: 'var(--bg-surface)', borderColor: 'var(--border-subtle)' }}
                                >
                                    <div className="flex justify-between items-center">
                                        <span className="text-xs font-semibold uppercase tracking-wider" style={{ color: 'var(--text-secondary)' }}>
                                            Test Case #{i + 1}
                                        </span>
                                        <div className="flex items-center gap-3">
                                            <label className="flex items-center gap-1.5 cursor-pointer text-xs font-medium" style={{ color: 'var(--text-body)' }}>
                                                <input
                                                    type="checkbox"
                                                    checked={tc.isHidden}
                                                    onChange={e => updateTestCase(i, 'isHidden', e.target.checked)}
                                                    className="w-4 h-4 rounded accent-[#206060] dark:accent-[#339999]"
                                                />
                                                <span>Hidden</span>
                                            </label>
                                            {form.testCases.length > 1 && (
                                                <button
                                                    type="button"
                                                    onClick={() => removeTestCase(i)}
                                                    className="inline-flex items-center gap-1 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 px-2.5 py-1 rounded-lg transition-colors cursor-pointer"
                                                >
                                                    <Trash2 size={12} /> Remove
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                        <div>
                                            <label className="block text-[11px] font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                                                Input (stdin)
                                            </label>
                                            <textarea
                                                value={tc.input}
                                                onChange={e => updateTestCase(i, 'input', e.target.value)}
                                                rows={3}
                                                placeholder={'e.g. 2 7\n9'}
                                                className="th-input w-full px-3 py-2 rounded-xl text-sm font-mono resize-none"
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-[11px] font-semibold uppercase tracking-wider mb-1.5" style={{ color: 'var(--text-secondary)' }}>
                                                Expected Output (stdout)
                                            </label>
                                            <textarea
                                                value={tc.output}
                                                onChange={e => updateTestCase(i, 'output', e.target.value)}
                                                rows={3}
                                                placeholder="e.g. 0 1"
                                                className="th-input w-full px-3 py-2 rounded-xl text-sm font-mono resize-none"
                                            />
                                        </div>
                                    </div>
                                    {tc.isHidden && (
                                        <div className="flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 rounded-xl px-3 py-2 text-xs font-medium text-amber-700 dark:text-amber-300">
                                            <EyeOff size={14} className="shrink-0" />
                                            <span>This test case is hidden — input/output won&apos;t be shown to students</span>
                                        </div>
                                    )}
                                </div>
                            ))}
                        </div>
                    )}

                    <div className="flex justify-end gap-3 pt-2">
                        <button
                            type="button"
                            onClick={() => navigate('/teacher')}
                            className="th-btn-outline inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer"
                        >
                            <ArrowLeft size={15} /> Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={loading || !selectedTestId}
                            className="th-btn-primary inline-flex items-center gap-2 px-7 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                        >
                            <Plus size={16} />
                            <span>{loading ? 'Adding...' : 'Add Question'}</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddQuestion;
