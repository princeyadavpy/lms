import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import ScrollReveal from '../../components/ui/ScrollReveal';
import {
    Layers, Plus, UploadCloud, CheckCircle2, X, FileSpreadsheet
} from 'lucide-react';

const AdminBatches = () => {
    const [batches, setBatches] = useState([]);
    const [institutions, setInstitutions] = useState([]);
    const [courses, setCourses] = useState([]);
    const [tests, setTests] = useState([]);
    const [loading, setLoading] = useState(true);

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [showEnrollModal, setShowEnrollModal] = useState(false);
    const [selectedBatchForEnroll, setSelectedBatchForEnroll] = useState(null);

    const [createForm, setCreateForm] = useState({
        name: '',
        code: '',
        institutionId: '',
        description: '',
        assignedCourses: [],
        assignedExams: [],
        maxStudents: 200
    });
    const [createLoading, setCreateLoading] = useState(false);
    const [createError, setCreateError] = useState('');

    const [csvInput, setCsvInput] = useState('');
    const [enrollLoading, setEnrollLoading] = useState(false);
    const [enrollResult, setEnrollResult] = useState(null);

    const fetchData = async () => {
        try {
            setLoading(true);
            const [bRes, iRes, cRes, tRes] = await Promise.all([
                api.get('/batches'),
                api.get('/institutions'),
                api.get('/courses'),
                api.get('/tests')
            ]);
            if (bRes.data.success) setBatches(bRes.data.data);
            if (iRes.data.success) {
                setInstitutions(iRes.data.data);
                if (iRes.data.data.length > 0 && !createForm.institutionId) {
                    setCreateForm(prev => ({ ...prev, institutionId: iRes.data.data[0]._id }));
                }
            }
            if (cRes.data.success) setCourses(cRes.data.data);
            if (tRes.data.success) setTests(tRes.data.data);
        } catch (err) {
            console.error('Failed to load batch data:', err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const handleCreateBatch = async (e) => {
        e.preventDefault();
        setCreateLoading(true);
        setCreateError('');
        try {
            const res = await api.post('/batches', createForm);
            if (res.data.success) {
                setShowCreateModal(false);
                setCreateForm({
                    name: '',
                    code: '',
                    institutionId: institutions[0]?._id || '',
                    description: '',
                    assignedCourses: [],
                    assignedExams: [],
                    maxStudents: 200
                });
                fetchData();
            }
        } catch (err) {
            setCreateError(err.response?.data?.msg || 'Failed to create batch');
        } finally {
            setCreateLoading(false);
        }
    };

    const handleBulkEnroll = async (e) => {
        e.preventDefault();
        if (!selectedBatchForEnroll) return;
        setEnrollLoading(true);
        setEnrollResult(null);

        try {
            const lines = csvInput.trim().split('\n').filter(Boolean);
            const students = lines.map(line => {
                const parts = line.split(',').map(p => p.trim());
                return {
                    name: parts[0] || 'Student',
                    email: parts[1] || '',
                    password: parts[2] || undefined
                };
            }).filter(s => s.email && s.email.includes('@'));

            if (students.length === 0) {
                alert('No valid student emails found in the pasted data.');
                setEnrollLoading(false);
                return;
            }

            const res = await api.post(`/batches/${selectedBatchForEnroll._id}/bulk-enroll`, {
                students
            });

            if (res.data.success) {
                setEnrollResult(res.data.data);
                fetchData();
            }
        } catch (err) {
            console.error('Bulk enrollment error:', err);
        } finally {
            setEnrollLoading(false);
        }
    };

    return (
        <div className="space-y-4 pb-5">
            {/* Header */}
            <div className="rounded-2xl p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col sm:flex-row sm:items-center justify-between gap-4 animate-fadeInUp">
                <div>
                    <h1 className="text-2xl font-extrabold text-[var(--text-heading)] tracking-tight flex items-center gap-2.5 m-0">
                        <Layers className="w-6 h-6 text-[var(--color-primary)]" />
                        <span>Batch &amp; Student Cohort Management</span>
                    </h1>
                    <p className="text-xs text-[var(--text-muted)] font-medium mt-1 m-0">
                        Create training batches under institutions, assign learning courses, and bulk enroll students.
                    </p>
                </div>

                <button
                    type="button"
                    onClick={() => setShowCreateModal(true)}
                    className="th-btn-primary w-fit"
                >
                    <Plus className="w-4 h-4" />
                    <span>Create Batch</span>
                </button>
            </div>

            {/* Batches Grid */}
            {loading ? (
                <div className="flex h-64 items-center justify-center">
                    <div className="hl-spinner w-8 h-8" />
                </div>
            ) : batches.length === 0 ? (
                <div className="rounded-2xl p-4 text-center bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                    <Layers className="w-12 h-12 text-[var(--text-muted)] opacity-50 mx-auto mb-3" />
                    <p className="text-base font-bold text-[var(--text-heading)] m-0">No batches created yet</p>
                    <p className="text-xs text-[var(--text-muted)] mt-1 m-0">Click "Create Batch" above to set up a new cohort.</p>
                </div>
            ) : (
                <ScrollReveal>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {batches.map((batch) => (
                            <div
                                key={batch._id}
                                className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col justify-between space-y-4 hover:border-[var(--border-strong)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-hover)] transition-all duration-200"
                            >
                                <div className="space-y-3">
                                    <div className="flex items-center justify-between gap-2">
                                        <span className="text-[11px] font-bold uppercase px-2.5 py-0.5 rounded-full bg-[var(--bg-elevated)] text-[var(--color-primary)] border border-[var(--border-subtle)]">
                                            {batch.code}
                                        </span>
                                        <span className="text-xs font-bold text-[var(--text-muted)] truncate max-w-[150px]">
                                            {batch.institutionId?.name || 'Institutional Batch'}
                                        </span>
                                    </div>

                                    <h3 className="text-base font-bold text-[var(--text-heading)] m-0">{batch.name}</h3>
                                    <p className="text-xs text-[var(--text-muted)] font-medium line-clamp-2 leading-relaxed m-0">
                                        {batch.description || 'Dedicated cohort for coursework and assessments.'}
                                    </p>

                                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[var(--border-subtle)] text-center text-xs">
                                        <div className="p-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                                            <span className="text-[10px] text-[var(--text-muted)] block font-bold uppercase mb-0.5">Students</span>
                                            <span className="text-sm font-extrabold text-[var(--text-heading)]">{batch.studentCount || 0}</span>
                                        </div>
                                        <div className="p-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                                            <span className="text-[10px] text-[var(--text-muted)] block font-bold uppercase mb-0.5">Courses</span>
                                            <span className="text-sm font-extrabold text-[var(--color-primary)]">{batch.courseCount || courses.length || 0}</span>
                                        </div>
                                        <div className="p-2.5 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                                            <span className="text-[10px] text-[var(--text-muted)] block font-bold uppercase mb-0.5">Exams</span>
                                            <span className="text-sm font-extrabold text-[var(--color-secondary)]">{batch.examCount || tests.length || 0}</span>
                                        </div>
                                    </div>
                                </div>

                                <div className="pt-2 border-t border-[var(--border-subtle)]">
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setSelectedBatchForEnroll(batch);
                                            setShowEnrollModal(true);
                                            setCsvInput('');
                                            setEnrollResult(null);
                                        }}
                                        className="w-full py-2.5 rounded-xl text-xs font-bold bg-[var(--bg-elevated)] text-[var(--color-primary)] border border-[var(--border-subtle)] hover:bg-[var(--color-accent-soft)] hover:border-[var(--border-strong)] transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
                                    >
                                        <UploadCloud className="w-3.5 h-3.5" />
                                        <span>Bulk Enroll Students</span>
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </ScrollReveal>
            )}

            {/* Modal: Bulk Student CSV Upload */}
            {showEnrollModal && selectedBatchForEnroll && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs animate-fadeIn">
                    <div className="w-full max-w-lg rounded-3xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-2xl p-6 sm:p-5 space-y-5 animate-scaleUp">
                        <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                            <div>
                                <h3 className="text-base font-extrabold text-[var(--text-heading)] flex items-center gap-2 m-0">
                                    <FileSpreadsheet className="w-5 h-5 text-[var(--color-primary)]" />
                                    <span>Bulk Student Enrollment</span>
                                </h3>
                                <p className="text-xs text-[var(--text-muted)] font-medium mt-0.5 m-0">
                                    Enrolling into: <strong className="text-[var(--text-heading)]">{selectedBatchForEnroll.name}</strong>
                                </p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowEnrollModal(false)}
                                className="text-[var(--text-muted)] hover:text-[var(--text-heading)] p-1.5 rounded-full hover:bg-[var(--bg-surface)] bg-transparent border-0 cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {enrollResult && (
                            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 text-xs text-emerald-700 dark:text-emerald-300 space-y-1">
                                <p className="font-bold flex items-center gap-1.5 m-0">
                                    <CheckCircle2 className="w-4 h-4" />
                                    <span>Enrollment Complete!</span>
                                </p>
                                <p className="m-0">• Created New Users: <strong>{enrollResult.created}</strong></p>
                                <p className="m-0">• Mapped Existing Users: <strong>{enrollResult.alreadyExisted}</strong></p>
                                <p className="m-0">• Total Students Enrolled: <strong>{enrollResult.enrolled}</strong></p>
                            </div>
                        )}

                        <form onSubmit={handleBulkEnroll} className="space-y-4">
                            <div>
                                <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] block mb-1.5">
                                    Paste CSV Rows (Format: Full Name, email@domain.com, OptionalPassword)
                                </label>
                                <textarea
                                    required
                                    rows={6}
                                    placeholder={`Aarav Sharma, aarav@shoolini.edu, Pass@123\nDiya Patel, diya@shoolini.edu`}
                                    value={csvInput}
                                    onChange={(e) => setCsvInput(e.target.value)}
                                    className="th-input font-mono text-xs"
                                />
                                <span className="text-[11px] text-[var(--text-muted)] font-medium block mt-1.5">
                                    Students will automatically receive credentials and access to all courses assigned to this batch.
                                </span>
                            </div>

                            <div className="flex justify-end gap-3 pt-3 border-t border-[var(--border-subtle)]">
                                <button type="button" onClick={() => setShowEnrollModal(false)} className="th-btn-outline text-xs">
                                    Close
                                </button>
                                <button type="submit" disabled={enrollLoading} className="th-btn-primary text-xs">
                                    {enrollLoading ? 'Enrolling...' : 'Enroll Students'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}

            {/* Modal: Create Batch */}
            {showCreateModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs animate-fadeIn">
                    <div className="w-full max-w-lg rounded-3xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-2xl p-6 sm:p-5 space-y-5 animate-scaleUp">
                        <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                            <h3 className="text-lg font-extrabold text-[var(--text-heading)] flex items-center gap-2 m-0">
                                <Layers className="w-5 h-5 text-[var(--color-primary)]" />
                                <span>Create Training Batch</span>
                            </h3>
                            <button
                                type="button"
                                onClick={() => setShowCreateModal(false)}
                                className="text-[var(--text-muted)] hover:text-[var(--text-heading)] p-1.5 rounded-full hover:bg-[var(--bg-surface)] bg-transparent border-0 cursor-pointer"
                            >
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {createError && (
                            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-700 dark:text-rose-300 font-semibold">
                                {createError}
                            </div>
                        )}

                        <form onSubmit={handleCreateBatch} className="space-y-4">
                            <div>
                                <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] block mb-1">Institution</label>
                                <select
                                    required
                                    value={createForm.institutionId}
                                    onChange={(e) => setCreateForm({ ...createForm, institutionId: e.target.value })}
                                    className="th-input text-xs"
                                >
                                    {institutions.map(i => (
                                        <option key={i._id} value={i._id}>{i.name} ({i.code})</option>
                                    ))}
                                </select>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] block mb-1">Batch Name</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="e.g. DSA Training Batch 2026"
                                        value={createForm.name}
                                        onChange={(e) => setCreateForm({ ...createForm, name: e.target.value })}
                                        className="th-input text-xs"
                                    />
                                </div>
                                <div>
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] block mb-1">Batch Code</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="e.g. SHU-DSA-B1"
                                        value={createForm.code}
                                        onChange={(e) => setCreateForm({ ...createForm, code: e.target.value.toUpperCase() })}
                                        className="th-input text-xs uppercase font-mono"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] block mb-1">Description</label>
                                <textarea
                                    rows={2}
                                    placeholder="Batch objectives and schedule"
                                    value={createForm.description}
                                    onChange={(e) => setCreateForm({ ...createForm, description: e.target.value })}
                                    className="th-input text-xs"
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-3 border-t border-[var(--border-subtle)]">
                                <button type="button" onClick={() => setShowCreateModal(false)} className="th-btn-outline text-xs">
                                    Cancel
                                </button>
                                <button type="submit" disabled={createLoading} className="th-btn-primary text-xs">
                                    {createLoading ? 'Creating...' : 'Create Batch'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminBatches;
