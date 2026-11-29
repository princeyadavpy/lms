import React, { useState } from 'react';
import api from '../../api/axios';
import { useNavigate } from 'react-router-dom';
import { PlusCircle } from 'lucide-react';

const LANGUAGES = ['C', 'C++', 'Python', 'Java', 'JavaScript'];

const CreateTest = () => {
    const navigate = useNavigate();
    const [form, setForm] = useState({
        title: '',
        description: '',
        duration: 60,
        startTime: '',
        endTime: '',
        type: 'Mixed',
        difficulty: 'Medium',
        tags: '',
        allowedLanguages: [],
        negativeMarking: false,
        randomizeQuestions: false,
        shuffleOptions: false,
        proctorLevel: 0,
        maxTabSwitches: 3,
        maxAttempts: 1,
        allowedEmails: '',
    });
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [success, setSuccess] = useState(null);

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setForm(prev => ({ ...prev, [name]: type === 'checkbox' ? checked : value }));
    };

    const toggleLanguage = (lang) => {
        setForm(prev => ({
            ...prev,
            allowedLanguages: prev.allowedLanguages.includes(lang)
                ? prev.allowedLanguages.filter(l => l !== lang)
                : [...prev.allowedLanguages, lang]
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        if (!form.title.trim()) return setError('Title is required.');
        if (form.duration < 1) return setError('Duration must be at least 1 minute.');
        setLoading(true); setError(null);
        try {
            const res = await api.post('/tests', {
                title: form.title,
                description: form.description,
                duration: Number(form.duration),
                type: form.type,
                difficulty: form.difficulty,
                tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
                startTime: form.startTime || undefined,
                endTime: form.endTime || undefined,
                config: {
                    shuffleQuestions: form.randomizeQuestions,
                    shuffleOptions: form.shuffleOptions,
                    proctorLevel: Number(form.proctorLevel),
                    negativeMarking: form.negativeMarking,
                    maxTabSwitches: Number(form.maxTabSwitches),
                    maxAttempts: Number(form.maxAttempts),
                    allowedLanguages: form.allowedLanguages,
                    allowedEmails: form.allowedEmails.split(/[\n,]+/).map(e => e.trim()).filter(Boolean),
                }
            });
            if (res.data.success) {
                setSuccess(`Test "${res.data.data.title}" created successfully!`);
                setTimeout(() => navigate('/teacher/my-tests'), 1500);
            }
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to create test.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="max-w-3xl mx-auto pb-6 animate-fadeInUp">
            <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] overflow-hidden">
                <div className="p-6 sm:p-5 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60">
                    <h2 className="text-xl font-extrabold text-[var(--text-heading)] flex items-center gap-2 m-0">
                        <PlusCircle className="w-5 h-5 text-[var(--color-primary)]" />
                        <span>Create New Test</span>
                    </h2>
                    <p className="text-xs text-[var(--text-muted)] font-medium mt-1 m-0">Configure your assessment settings, schedule, and proctoring rules</p>
                </div>

                <form onSubmit={handleSubmit} className="p-6 sm:p-5 space-y-4">
                    {error && <div className="bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 rounded-2xl px-4 py-3 text-xs font-semibold">{error}</div>}
                    {success && <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-700 dark:text-emerald-300 rounded-2xl px-4 py-3 text-xs font-semibold">{success}</div>}

                    <div>
                        <label className="block text-[11px] font-bold text-[var(--text-heading)] uppercase tracking-wider mb-1.5">
                            Test Title <span className="text-rose-500">*</span>
                        </label>
                        <input
                            name="title"
                            value={form.title}
                            onChange={handleChange}
                            placeholder="e.g. JavaScript Fundamentals Assessment"
                            required
                            className="th-input"
                        />
                    </div>

                    <div>
                        <label className="block text-[11px] font-bold text-[var(--text-heading)] uppercase tracking-wider mb-1.5">
                            Description
                        </label>
                        <textarea
                            name="description"
                            value={form.description}
                            onChange={handleChange}
                            rows={3}
                            placeholder="Instructions or overview for students..."
                            className="th-input resize-none"
                        />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-[11px] font-bold text-[var(--text-heading)] uppercase tracking-wider mb-1.5">
                                Duration (minutes) <span className="text-rose-500">*</span>
                            </label>
                            <input name="duration" type="number" min="1" value={form.duration} onChange={handleChange} className="th-input" />
                        </div>
                        <div>
                            <label className="block text-[11px] font-bold text-[var(--text-heading)] uppercase tracking-wider mb-1.5">Start Time</label>
                            <input name="startTime" type="datetime-local" value={form.startTime} onChange={handleChange} className="th-input" />
                        </div>
                        <div>
                            <label className="block text-[11px] font-bold text-[var(--text-heading)] uppercase tracking-wider mb-1.5">End Time</label>
                            <input name="endTime" type="datetime-local" value={form.endTime} onChange={handleChange} className="th-input" />
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
                        <div>
                            <label className="block text-[11px] font-bold text-[var(--text-heading)] uppercase tracking-wider mb-1.5">Test Type</label>
                            <select name="type" value={form.type} onChange={handleChange} className="th-input">
                                <option>MCQ</option>
                                <option>Coding</option>
                                <option>Mixed</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-[11px] font-bold text-[var(--text-heading)] uppercase tracking-wider mb-1.5">Difficulty</label>
                            <select name="difficulty" value={form.difficulty} onChange={handleChange} className="th-input">
                                <option>Easy</option>
                                <option>Medium</option>
                                <option>Hard</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-[11px] font-bold text-[var(--text-heading)] uppercase tracking-wider mb-1.5">Proctor Level</label>
                            <select name="proctorLevel" value={form.proctorLevel} onChange={handleChange} className="th-input">
                                <option value={0}>L0 — None</option>
                                <option value={1}>L1 — Tab + Fullscreen</option>
                                <option value={2}>L2 — + Webcam</option>
                                <option value={3}>L3 — Full Proctor</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-[11px] font-bold text-[var(--text-heading)] uppercase tracking-wider mb-1.5">Max Attempts</label>
                            <input name="maxAttempts" type="number" min="1" max="10" value={form.maxAttempts} onChange={handleChange} className="th-input" />
                        </div>
                    </div>

                    <div>
                        <label className="block text-[11px] font-bold text-[var(--text-heading)] uppercase tracking-wider mb-1.5">
                            Tags <span className="text-[var(--text-muted)] font-normal">(comma-separated)</span>
                        </label>
                        <input
                            name="tags"
                            value={form.tags}
                            onChange={handleChange}
                            placeholder="e.g. JavaScript, Frontend, Algorithms"
                            className="th-input"
                        />
                    </div>

                    <div>
                        <label className="block text-[11px] font-bold text-[var(--text-heading)] uppercase tracking-wider mb-2">Allowed Languages</label>
                        <div className="flex flex-wrap gap-2">
                            {LANGUAGES.map(lang => {
                                const selected = form.allowedLanguages.includes(lang);
                                return (
                                    <button
                                        key={lang}
                                        type="button"
                                        onClick={() => toggleLanguage(lang)}
                                        className={`px-4 py-2 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                                            selected
                                                ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] border-transparent'
                                                : 'bg-[var(--bg-elevated)] text-[var(--text-heading)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                                        }`}
                                    >
                                        {lang}
                                    </button>
                                );
                            })}
                        </div>
                        <p className="text-xs text-[var(--text-muted)] mt-2 mb-0">Click to toggle. None selected = all allowed.</p>
                    </div>

                    <div>
                        <label className="block text-[11px] font-bold text-[var(--text-heading)] uppercase tracking-wider mb-1.5">
                            Restricted Access Emails <span className="text-[var(--text-muted)] font-normal">(comma or newline separated)</span>
                        </label>
                        <textarea
                            name="allowedEmails"
                            value={form.allowedEmails}
                            onChange={handleChange}
                            rows={3}
                            placeholder="student1@example.com, student2@example.com&#10;Leave empty to allow anyone with the code."
                            className="th-input resize-none"
                        />
                    </div>

                    <div className="border border-[var(--border-subtle)] rounded-2xl p-5 space-y-3.5 bg-[var(--bg-elevated)]">
                        <h3 className="text-xs font-bold text-[var(--text-heading)] uppercase tracking-wider m-0">Test Options</h3>
                        {[
                            { name: 'negativeMarking', label: 'Enable Negative Marking', desc: 'Deduct marks for wrong MCQ answers (25% by default)' },
                            { name: 'randomizeQuestions', label: 'Randomize Question Order', desc: 'Shuffle questions uniquely for each student' },
                            { name: 'shuffleOptions', label: 'Shuffle MCQ Options', desc: 'Randomize the order of MCQ answer options' },
                        ].map(({ name, label, desc }) => (
                            <label key={name} className="flex items-start space-x-3 cursor-pointer">
                                <input
                                    type="checkbox"
                                    name={name}
                                    checked={form[name]}
                                    onChange={handleChange}
                                    className="w-4 h-4 mt-0.5 accent-[var(--color-primary)] cursor-pointer"
                                />
                                <div>
                                    <span className="text-xs font-bold text-[var(--text-heading)] block">{label}</span>
                                    <p className="text-[11px] text-[var(--text-muted)] m-0">{desc}</p>
                                </div>
                            </label>
                        ))}
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                        <button type="button" onClick={() => navigate('/teacher')} className="th-btn-outline">
                            Cancel
                        </button>
                        <button type="submit" disabled={loading} className="th-btn-primary">
                            {loading ? 'Creating...' : 'Create Test'}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateTest;
