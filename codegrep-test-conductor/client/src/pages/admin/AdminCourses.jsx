import React, { useState, useEffect } from 'react';
import api from '../../api/axios';
import ScrollReveal from '../../components/ui/ScrollReveal';
import {
    BookOpen,
    Building2,
    Users,
    Plus,
    Search,
    CheckCircle2,
    X,
    Lock,
    Trash2
} from 'lucide-react';

const CATEGORIES = ['ALL', 'DSA', 'ML', 'DL', 'GEN AI', 'AGENTIC AI', 'PYTHON', 'C', 'C++', 'JAVA'];

const AdminCourses = () => {
    const [courses, setCourses] = useState([]);
    const [institutions, setInstitutions] = useState([]);
    const [allStudents, setAllStudents] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [categoryFilter, setCategoryFilter] = useState('ALL');

    const [showCreateModal, setShowCreateModal] = useState(false);
    const [instModalCourse, setInstModalCourse] = useState(null);
    const [selectedInstIds, setSelectedInstIds] = useState([]);
    const [savingInst, setSavingInst] = useState(false);

    const [studentModalCourse, setStudentModalCourse] = useState(null);
    const [studentSearch, setStudentSearch] = useState('');
    const [studentInstFilter, setStudentInstFilter] = useState('ALL');
    const [enrolledStudentIds, setEnrolledStudentIds] = useState(new Set());
    const [savingStudent, setSavingStudent] = useState(false);

    const [createForm, setCreateForm] = useState({
        title: '',
        code: '',
        category: 'DSA',
        level: 'Intermediate',
        estimatedTotalHours: 40,
        description: ''
    });
    const [createLoading, setCreateLoading] = useState(false);
    const [createError, setCreateError] = useState('');

    const fetchData = async () => {
        try {
            setLoading(true);
            try {
                const cRes = await api.get('/courses');
                if (cRes.data.success && Array.isArray(cRes.data.data)) setCourses(cRes.data.data);
            } catch (cErr) {
                console.error('Failed to load courses:', cErr);
            }

            try {
                const iRes = await api.get('/institutions');
                if (iRes.data.success && Array.isArray(iRes.data.data)) setInstitutions(iRes.data.data);
            } catch (iErr) {
                console.error('Failed to load institutions:', iErr);
            }

            try {
                const uRes = await api.get('/admin/users');
                if (uRes.data.success && Array.isArray(uRes.data.data)) {
                    setAllStudents(uRes.data.data.filter(u => u.role === 'Student'));
                }
            } catch (uErr) {
                console.error('Failed to load students:', uErr);
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchData();
    }, []);

    const openInstAllocation = (course) => {
        setInstModalCourse(course);
        const currentIds = (course.allocatedInstitutions || []).map(i => (i._id || i).toString());
        setSelectedInstIds(currentIds);
    };

    const handleSaveInstAllocation = async () => {
        if (!instModalCourse) return;
        setSavingInst(true);
        try {
            const res = await api.put(`/courses/${instModalCourse._id}/institutions`, {
                institutionIds: selectedInstIds
            });
            if (res.data.success) {
                setInstModalCourse(null);
                fetchData();
            }
        } catch (err) {
            alert(err.response?.data?.msg || 'Failed to update institution allocations');
        } finally {
            setSavingInst(false);
        }
    };

    const openStudentAllocation = async (course) => {
        setStudentModalCourse(course);
        setStudentSearch('');
        try {
            const res = await api.get(`/courses/${course._id}/allocations`);
            if (res.data.success) {
                const enrolledIds = new Set((res.data.data.enrolledStudents || []).map(s => s._id.toString()));
                setEnrolledStudentIds(enrolledIds);
            }
        } catch (err) {
            console.error('Failed to load student allocations', err);
        }
    };

    const toggleStudentAccess = async (studentId, currentlyEnrolled) => {
        if (!studentModalCourse) return;
        setSavingStudent(true);
        const action = currentlyEnrolled ? 'remove' : 'enroll';
        try {
            const res = await api.post(`/courses/${studentModalCourse._id}/students`, {
                studentIds: [studentId],
                action
            });
            if (res.data.success) {
                setEnrolledStudentIds(prev => {
                    const next = new Set(prev);
                    if (action === 'enroll') next.add(studentId);
                    else next.delete(studentId);
                    return next;
                });
                fetchData();
            }
        } catch (err) {
            alert(err.response?.data?.msg || 'Failed to update student access');
        } finally {
            setSavingStudent(false);
        }
    };

    const handleBulkStudentAction = async (action) => {
        if (!studentModalCourse) return;
        const targetStudents = filteredModalStudents.map(s => s._id);
        if (targetStudents.length === 0) return;

        setSavingStudent(true);
        try {
            const res = await api.post(`/courses/${studentModalCourse._id}/students`, {
                studentIds: targetStudents,
                action
            });
            if (res.data.success) {
                setEnrolledStudentIds(prev => {
                    const next = new Set(prev);
                    targetStudents.forEach(id => {
                        if (action === 'enroll') next.add(id);
                        else next.delete(id);
                    });
                    return next;
                });
                fetchData();
            }
        } catch (err) {
            alert(err.response?.data?.msg || 'Failed bulk update');
        } finally {
            setSavingStudent(false);
        }
    };

    const handleCreateCourse = async (e) => {
        e.preventDefault();
        setCreateLoading(true);
        setCreateError('');
        try {
            const res = await api.post('/courses', createForm);
            if (res.data.success) {
                setShowCreateModal(false);
                setCreateForm({
                    title: '',
                    code: '',
                    category: 'DSA',
                    level: 'Intermediate',
                    estimatedTotalHours: 40,
                    description: ''
                });
                fetchData();
            }
        } catch (err) {
            setCreateError(err.response?.data?.msg || 'Failed to create course');
        } finally {
            setCreateLoading(false);
        }
    };

    const handleDeleteCourse = async (courseId, title) => {
        if (!window.confirm(`Delete course "${title}"? This will remove all student enrollments and batch assignments.`)) return;
        try {
            await api.delete(`/courses/${courseId}`);
            fetchData();
        } catch (err) {
            alert(err.response?.data?.msg || 'Failed to delete course');
        }
    };

    const filteredCourses = courses.filter(c => {
        const catNorm = (c.category || '').toUpperCase();
        const filterNorm = categoryFilter.toUpperCase();
        const matchCat = filterNorm === 'ALL' || catNorm === filterNorm || (filterNorm === 'GEN AI' && catNorm.includes('GEN')) || (filterNorm === 'AGENTIC AI' && catNorm.includes('AGENTIC'));
        const searchNorm = search.trim().toLowerCase();
        const matchSearch = !searchNorm || ((c.title || '') + ' ' + (c.code || '') + ' ' + (c.description || '')).toLowerCase().includes(searchNorm);
        return matchCat && matchSearch;
    });

    const filteredModalStudents = allStudents.filter(s => {
        const matchInst = studentInstFilter === 'ALL' || (s.institutionId?._id || s.institutionId)?.toString() === studentInstFilter;
        const matchSearch = !studentSearch || (s.name + s.email).toLowerCase().includes(studentSearch.toLowerCase());
        return matchInst && matchSearch;
    });

    return (
        <div className="space-y-4 pb-5">
            {/* Header */}
            <div className="rounded-2xl p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] space-y-5 animate-fadeInUp">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                        <h1 className="text-2xl font-extrabold text-[var(--text-heading)] tracking-tight flex items-center gap-2.5 m-0">
                            <BookOpen className="w-6 h-6 text-[var(--color-primary)]" />
                            <span>Course &amp; Curriculum Management</span>
                        </h1>
                        <p className="text-xs text-[var(--text-muted)] font-medium mt-1 m-0">
                            Allocate curriculum tracks to partner colleges, manage student-level course enrollment, and publish coursework.
                        </p>
                    </div>

                    <button type="button" onClick={() => setShowCreateModal(true)} className="th-btn-primary w-fit">
                        <Plus className="w-4 h-4" />
                        <span>Create Course</span>
                    </button>
                </div>

                {/* Filter Pills & Search */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-4 border-t border-[var(--border-subtle)]">
                    <div className="flex items-center gap-1.5 overflow-x-auto pb-1 max-w-2xl">
                        {CATEGORIES.map(cat => (
                            <button
                                type="button"
                                key={cat}
                                onClick={() => setCategoryFilter(cat)}
                                className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-all whitespace-nowrap cursor-pointer border ${
                                    categoryFilter === cat
                                        ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] border-transparent'
                                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                                }`}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                    <div className="relative min-w-[220px]">
                        <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                        <input
                            type="text"
                            placeholder="Search courses or codes..."
                            value={search}
                            onChange={e => setSearch(e.target.value)}
                            className="th-input pl-9 text-xs"
                        />
                    </div>
                </div>
            </div>

            {/* Courses Grid */}
            {loading ? (
                <div className="flex h-64 items-center justify-center">
                    <div className="hl-spinner w-8 h-8" />
                </div>
            ) : filteredCourses.length === 0 ? (
                <div className="rounded-2xl p-4 text-center bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                    <BookOpen className="w-12 h-12 text-[var(--text-muted)] opacity-50 mx-auto mb-3" />
                    <p className="text-base font-bold text-[var(--text-heading)] m-0">No courses match your filter</p>
                    <p className="text-xs text-[var(--text-muted)] mt-1 m-0">Try resetting the filter or create a new curriculum track above.</p>
                </div>
            ) : (
                <ScrollReveal>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filteredCourses.map(course => {
                            const allocatedInsts = course.allocatedInstitutions || [];
                            const enrolledCount = course.enrolledStudentsCount || 0;

                            return (
                                <div
                                    key={course._id}
                                    className="p-6 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col justify-between space-y-4 hover:border-[var(--border-strong)] hover:-translate-y-0.5 hover:shadow-[var(--shadow-hover)] transition-all duration-200"
                                >
                                    <div className="space-y-3">
                                        <div className="flex items-center justify-between">
                                            <span className="text-[11px] font-mono font-bold uppercase px-2.5 py-0.5 rounded-full bg-[var(--bg-elevated)] text-[var(--color-primary)] border border-[var(--border-subtle)]">
                                                {course.code}
                                            </span>
                                            <span className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider">
                                                {course.category}
                                            </span>
                                        </div>

                                        <div>
                                            <h3 className="text-base font-bold text-[var(--text-heading)] leading-snug m-0">{course.title}</h3>
                                            <p className="text-xs text-[var(--text-muted)] font-medium line-clamp-2 mt-1 leading-relaxed m-0">
                                                {course.description || 'Comprehensive modular curriculum with hands-on practice labs.'}
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-3 gap-2 pt-2 border-t border-[var(--border-subtle)] text-center text-xs">
                                            <div className="p-2 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                                                <span className="text-[10px] text-[var(--text-muted)] block font-bold uppercase mb-0.5">Modules</span>
                                                <span className="text-sm font-extrabold text-[var(--text-heading)]">{course.totalModulesCount || 0}</span>
                                            </div>
                                            <div className="p-2 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                                                <span className="text-[10px] text-[var(--text-muted)] block font-bold uppercase mb-0.5">Lessons</span>
                                                <span className="text-sm font-extrabold text-[var(--color-primary)]">{course.totalLessonsCount || 0}</span>
                                            </div>
                                            <div className="p-2 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                                                <span className="text-[10px] text-[var(--text-muted)] block font-bold uppercase mb-0.5">Hours</span>
                                                <span className="text-sm font-extrabold text-[var(--color-secondary)]">{course.estimatedTotalHours || 35}h</span>
                                            </div>
                                        </div>

                                        <div className="pt-2 border-t border-[var(--border-subtle)]">
                                            <div className="flex items-center justify-between mb-1.5">
                                                <span className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider flex items-center gap-1">
                                                    <Building2 className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                                                    Allocated Colleges:
                                                </span>
                                                <span className="text-xs font-extrabold text-[var(--color-primary)]">
                                                    {allocatedInsts.length}
                                                </span>
                                            </div>
                                            {allocatedInsts.length === 0 ? (
                                                <span className="text-[11px] text-amber-700 dark:text-amber-300 bg-amber-500/12 px-2.5 py-0.5 rounded-lg border border-amber-500/30 block">
                                                    Not allocated to any college yet
                                                </span>
                                            ) : (
                                                <div className="flex flex-wrap gap-1">
                                                    {allocatedInsts.slice(0, 3).map(inst => (
                                                        <span
                                                            key={inst._id || inst}
                                                            className="text-[10px] font-bold bg-[var(--bg-elevated)] text-[var(--text-heading)] border border-[var(--border-subtle)] px-2 py-0.5 rounded-md"
                                                        >
                                                            {inst.code || inst.name || 'College'}
                                                        </span>
                                                    ))}
                                                    {allocatedInsts.length > 3 && (
                                                        <span className="text-[10px] font-bold text-[var(--text-muted)] self-center">
                                                            +{allocatedInsts.length - 3} more
                                                        </span>
                                                    )}
                                                </div>
                                            )}
                                        </div>

                                        <div className="pt-1 flex items-center justify-between text-xs">
                                            <span className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider flex items-center gap-1">
                                                <Users className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                                                Enrolled Students:
                                            </span>
                                            <span className="text-xs font-extrabold text-emerald-600 dark:text-emerald-400">
                                                {enrolledCount} Students
                                            </span>
                                        </div>
                                    </div>

                                    <div className="pt-3 border-t border-[var(--border-subtle)] flex flex-col gap-2">
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                                            <button
                                                type="button"
                                                onClick={() => openInstAllocation(course)}
                                                className="w-full py-2 px-2.5 rounded-xl text-xs font-bold bg-[var(--bg-elevated)] text-[var(--color-primary)] border border-[var(--border-subtle)] hover:bg-[var(--color-accent-soft)] hover:border-[var(--border-strong)] transition-colors flex items-center justify-center gap-1 cursor-pointer"
                                            >
                                                <Building2 className="w-3.5 h-3.5" />
                                                <span>Allocate Colleges</span>
                                            </button>
                                            <button
                                                type="button"
                                                onClick={() => openStudentAllocation(course)}
                                                className="w-full py-2 px-2.5 rounded-xl text-xs font-bold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/20 transition-colors flex items-center justify-center gap-1 cursor-pointer"
                                            >
                                                <Users className="w-3.5 h-3.5" />
                                                <span>Allocate Students</span>
                                            </button>
                                        </div>

                                        <div className="flex items-center justify-between pt-1">
                                            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${
                                                course.published !== false
                                                    ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300'
                                                    : 'bg-[var(--bg-elevated)] text-[var(--text-muted)]'
                                            }`}>
                                                {course.published !== false ? '● Published' : '○ Draft'}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => handleDeleteCourse(course._id, course.title)}
                                                className="p-1.5 rounded-lg text-[var(--text-muted)] hover:text-rose-600 dark:hover:text-rose-400 hover:bg-rose-500/10 bg-transparent border-0 transition-colors cursor-pointer"
                                                title="Delete Course"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </ScrollReveal>
            )}

            {/* MODAL 1: Allocate to Colleges */}
            {instModalCourse && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs animate-fadeIn">
                    <div className="w-full max-w-lg rounded-3xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-2xl p-6 sm:p-5 space-y-5 animate-scaleUp">
                        <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                            <div>
                                <h3 className="text-base font-extrabold text-[var(--text-heading)] flex items-center gap-2 m-0">
                                    <Building2 className="w-5 h-5 text-[var(--color-primary)]" />
                                    <span>Allocate Course to Colleges</span>
                                </h3>
                                <p className="text-xs text-[var(--text-muted)] font-medium mt-0.5 m-0">
                                    Course: <strong className="text-[var(--text-heading)]">{instModalCourse.title}</strong> ({instModalCourse.code})
                                </p>
                            </div>
                            <button type="button" onClick={() => setInstModalCourse(null)} className="text-[var(--text-muted)] hover:text-[var(--text-heading)] p-1.5 rounded-full hover:bg-[var(--bg-surface)] bg-transparent border-0 cursor-pointer">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <p className="text-xs text-[var(--text-muted)] font-medium m-0">
                            Select the universities and colleges that have curriculum rights to this course.
                        </p>

                        <div className="max-h-64 overflow-y-auto space-y-2 border border-[var(--border-subtle)] rounded-2xl p-3 bg-[var(--bg-surface)]">
                            {institutions.length === 0 ? (
                                <p className="text-xs text-[var(--text-muted)] text-center py-4">No institutions found. Create colleges in the Institutions tab first.</p>
                            ) : (
                                institutions.map(inst => {
                                    const isSelected = selectedInstIds.includes(inst._id.toString());
                                    return (
                                        <label
                                            key={inst._id}
                                            className={`flex items-center justify-between p-3 rounded-xl border transition-all cursor-pointer ${
                                                isSelected
                                                    ? 'bg-[var(--color-accent-soft)] border-[var(--border-strong)] text-[var(--text-heading)]'
                                                    : 'bg-[var(--bg-elevated)] border-[var(--border-subtle)] text-[var(--text-body)]'
                                            }`}
                                        >
                                            <div className="flex items-center gap-3">
                                                <input
                                                    type="checkbox"
                                                    checked={isSelected}
                                                    onChange={e => {
                                                        const id = inst._id.toString();
                                                        if (e.target.checked) setSelectedInstIds(prev => [...prev, id]);
                                                        else setSelectedInstIds(prev => prev.filter(x => x !== id));
                                                    }}
                                                    className="w-4 h-4 accent-[var(--color-primary)] rounded cursor-pointer"
                                                />
                                                <div>
                                                    <p className="text-xs font-bold text-[var(--text-heading)] m-0">{inst.name}</p>
                                                    <span className="text-[10px] font-mono text-[var(--text-muted)]">{inst.code} • {inst.type || 'University'}</span>
                                                </div>
                                            </div>
                                            <span className={`text-[10px] font-bold px-2.5 py-0.5 rounded-full ${isSelected ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)]' : 'bg-[var(--bg-surface)] text-[var(--text-muted)]'}`}>
                                                {isSelected ? 'Allocated' : 'Not Allocated'}
                                            </span>
                                        </label>
                                    );
                                })
                            )}
                        </div>

                        <div className="flex justify-end gap-3 pt-3 border-t border-[var(--border-subtle)]">
                            <button type="button" onClick={() => setInstModalCourse(null)} className="th-btn-outline text-xs">Cancel</button>
                            <button type="button" onClick={handleSaveInstAllocation} disabled={savingInst} className="th-btn-primary text-xs">
                                {savingInst ? 'Saving Allocations...' : `Save College Allocations (${selectedInstIds.length})`}
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL 2: Allocate to Particular Students */}
            {studentModalCourse && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs animate-fadeIn">
                    <div className="w-full max-w-2xl rounded-3xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-2xl p-6 sm:p-5 space-y-5 animate-scaleUp">
                        <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                            <div>
                                <h3 className="text-base font-extrabold text-[var(--text-heading)] flex items-center gap-2 m-0">
                                    <Users className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                                    <span>Allocate Course to Specific Students</span>
                                </h3>
                                <p className="text-xs text-[var(--text-muted)] font-medium mt-0.5 m-0">
                                    Course: <strong className="text-[var(--text-heading)]">{studentModalCourse.title}</strong> ({studentModalCourse.code})
                                </p>
                            </div>
                            <button type="button" onClick={() => setStudentModalCourse(null)} className="text-[var(--text-muted)] hover:text-[var(--text-heading)] p-1.5 rounded-full hover:bg-[var(--bg-surface)] bg-transparent border-0 cursor-pointer">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        <div className="flex flex-col sm:flex-row gap-3">
                            <div className="relative flex-1">
                                <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                                <input
                                    type="text"
                                    placeholder="Search student by name or email..."
                                    value={studentSearch}
                                    onChange={e => setStudentSearch(e.target.value)}
                                    className="th-input pl-9 text-xs"
                                />
                            </div>
                            <select
                                value={studentInstFilter}
                                onChange={e => setStudentInstFilter(e.target.value)}
                                className="th-input sm:w-52 text-xs"
                            >
                                <option value="ALL">All Institutions</option>
                                {institutions.map(inst => (
                                    <option key={inst._id} value={inst._id}>{inst.name} ({inst.code})</option>
                                ))}
                            </select>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-1">
                            <span className="text-[var(--text-muted)] font-medium">
                                Showing {filteredModalStudents.length} students • <strong className="text-[var(--text-heading)]">{enrolledStudentIds.size} allocated</strong>
                            </span>
                            <div className="flex items-center gap-2">
                                <button
                                    type="button"
                                    onClick={() => handleBulkStudentAction('enroll')}
                                    disabled={savingStudent || filteredModalStudents.length === 0}
                                    className="text-[11px] font-bold text-emerald-700 dark:text-emerald-300 bg-emerald-500/12 hover:bg-emerald-500/20 px-3 py-1 rounded-lg border border-emerald-500/30 cursor-pointer"
                                >
                                    + Allocate All Filtered
                                </button>
                                <button
                                    type="button"
                                    onClick={() => handleBulkStudentAction('remove')}
                                    disabled={savingStudent || filteredModalStudents.length === 0}
                                    className="text-[11px] font-bold text-rose-700 dark:text-rose-300 bg-rose-500/12 hover:bg-rose-500/20 px-3 py-1 rounded-lg border border-rose-500/30 cursor-pointer"
                                >
                                    - Remove All Filtered
                                </button>
                            </div>
                        </div>

                        <div className="max-h-80 overflow-y-auto space-y-2 border border-[var(--border-subtle)] rounded-2xl p-3 bg-[var(--bg-surface)]">
                            {filteredModalStudents.length === 0 ? (
                                <p className="text-xs text-[var(--text-muted)] text-center py-5">No students found matching your search filter.</p>
                            ) : (
                                filteredModalStudents.map(student => {
                                    const isEnrolled = enrolledStudentIds.has(student._id.toString());
                                    return (
                                        <div
                                            key={student._id}
                                            className="flex items-center justify-between p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] transition-colors"
                                        >
                                            <div className="flex items-center gap-3 min-w-0">
                                                <div className="w-8 h-8 rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-primary)] border border-[var(--border-subtle)] flex items-center justify-center font-extrabold text-xs shrink-0">
                                                    {student.name?.charAt(0).toUpperCase()}
                                                </div>
                                                <div className="min-w-0">
                                                    <p className="text-xs font-bold text-[var(--text-heading)] m-0 truncate">{student.name}</p>
                                                    <p className="text-[11px] text-[var(--text-muted)] font-medium m-0 truncate">
                                                        {student.email} • {student.institutionId?.name || 'HiGen Global'}
                                                    </p>
                                                </div>
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() => toggleStudentAccess(student._id, isEnrolled)}
                                                disabled={savingStudent}
                                                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 border shrink-0 ${
                                                    isEnrolled
                                                        ? 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30 hover:bg-rose-500/12 hover:text-rose-700 dark:hover:text-rose-300 hover:border-rose-500/30'
                                                        : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:bg-emerald-500/12 hover:text-emerald-700 dark:hover:text-emerald-300 border-[var(--border-subtle)]'
                                                }`}
                                            >
                                                {isEnrolled ? (
                                                    <>
                                                        <CheckCircle2 className="w-3.5 h-3.5" />
                                                        <span>Allocated</span>
                                                    </>
                                                ) : (
                                                    <>
                                                        <Lock className="w-3.5 h-3.5" />
                                                        <span>Grant Access</span>
                                                    </>
                                                )}
                                            </button>
                                        </div>
                                    );
                                })
                            )}
                        </div>

                        <div className="flex justify-end pt-3 border-t border-[var(--border-subtle)]">
                            <button type="button" onClick={() => setStudentModalCourse(null)} className="th-btn-primary text-xs">
                                Done
                            </button>
                        </div>
                    </div>
                </div>
            )}

            {/* MODAL 3: Create Course */}
            {showCreateModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs animate-fadeIn">
                    <div className="w-full max-w-lg rounded-3xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-2xl p-6 sm:p-5 space-y-5 animate-scaleUp">
                        <div className="flex items-center justify-between pb-3 border-b border-[var(--border-subtle)]">
                            <h3 className="text-lg font-extrabold text-[var(--text-heading)] flex items-center gap-2 m-0">
                                <BookOpen className="w-5 h-5 text-[var(--color-primary)]" />
                                <span>Create New Course</span>
                            </h3>
                            <button type="button" onClick={() => setShowCreateModal(false)} className="text-[var(--text-muted)] hover:text-[var(--text-heading)] p-1.5 rounded-full hover:bg-[var(--bg-surface)] bg-transparent border-0 cursor-pointer">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {createError && (
                            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/30 text-xs text-rose-700 dark:text-rose-300 font-semibold">
                                {createError}
                            </div>
                        )}

                        <form onSubmit={handleCreateCourse} className="space-y-4">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                <div>
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] block mb-1">Course Title</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="e.g. Advanced DSA & System Design"
                                        value={createForm.title}
                                        onChange={e => setCreateForm({ ...createForm, title: e.target.value })}
                                        className="th-input text-xs"
                                    />
                                </div>
                                <div>
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] block mb-1">Course Code</label>
                                    <input
                                        required
                                        type="text"
                                        placeholder="e.g. DSA-301"
                                        value={createForm.code}
                                        onChange={e => setCreateForm({ ...createForm, code: e.target.value.toUpperCase() })}
                                        className="th-input text-xs uppercase font-mono font-bold"
                                    />
                                </div>
                            </div>

                            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                                <div>
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] block mb-1">Category</label>
                                    <select
                                        value={createForm.category}
                                        onChange={e => setCreateForm({ ...createForm, category: e.target.value })}
                                        className="th-input text-xs"
                                    >
                                        {CATEGORIES.filter(c => c !== 'ALL').map(c => (
                                            <option key={c} value={c}>{c}</option>
                                        ))}
                                    </select>
                                </div>
                                <div>
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] block mb-1">Level</label>
                                    <select
                                        value={createForm.level}
                                        onChange={e => setCreateForm({ ...createForm, level: e.target.value })}
                                        className="th-input text-xs"
                                    >
                                        <option value="Beginner">Beginner</option>
                                        <option value="Intermediate">Intermediate</option>
                                        <option value="Advanced">Advanced</option>
                                    </select>
                                </div>
                                <div>
                                    <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] block mb-1">Est. Hours</label>
                                    <input
                                        type="number"
                                        value={createForm.estimatedTotalHours}
                                        onChange={e => setCreateForm({ ...createForm, estimatedTotalHours: Number(e.target.value) })}
                                        className="th-input text-xs"
                                    />
                                </div>
                            </div>

                            <div>
                                <label className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] block mb-1">Description</label>
                                <textarea
                                    rows={3}
                                    placeholder="Course learning goals and overview..."
                                    value={createForm.description}
                                    onChange={e => setCreateForm({ ...createForm, description: e.target.value })}
                                    className="th-input text-xs"
                                />
                            </div>

                            <div className="flex justify-end gap-3 pt-3 border-t border-[var(--border-subtle)]">
                                <button type="button" onClick={() => setShowCreateModal(false)} className="th-btn-outline text-xs">Cancel</button>
                                <button type="submit" disabled={createLoading} className="th-btn-primary text-xs">
                                    {createLoading ? 'Creating...' : 'Create Course'}
                                </button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminCourses;
