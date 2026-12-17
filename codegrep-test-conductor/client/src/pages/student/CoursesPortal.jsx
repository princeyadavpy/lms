import React, { useState, useEffect, useContext } from 'react';
import { Link } from 'react-router-dom';
import api from '../../api/axios';
import { AuthContext } from '../../contexts/AuthContext';
import { getUserStorageId, getLocalStudentProgress } from '../../utils/studentStorage';
import ScrollReveal from '../../components/ui/ScrollReveal';
import {
    BookOpen, Clock, Play, Sparkles, Search, GraduationCap,
    Cpu, Bot, Binary, Terminal, Layers, Code2, Database, CheckCircle2, Lock, ArrowUpDown
} from 'lucide-react';

const CATEGORIES = ['ALL', 'DSA', 'ML', 'DL', 'GEN AI', 'AGENTIC AI', 'PYTHON', 'C', 'C++', 'JAVA'];

const CAT_CFG = {
    DSA:          { icon: Binary,   label: 'Data Structures' },
    ML:           { icon: Cpu,      label: 'Machine Learning' },
    DL:           { icon: Layers,   label: 'Deep Learning' },
    'GEN AI':     { icon: Sparkles, label: 'Generative AI' },
    'AGENTIC AI': { icon: Bot,      label: 'Agentic AI' },
    PYTHON:       { icon: Code2,    label: 'Python' },
    C:            { icon: Terminal, label: 'C Systems' },
    'C++':        { icon: Terminal, label: 'Modern C++' },
    JAVA:         { icon: Database, label: 'Java Backend' },
};

const FALLBACK_THUMBNAIL = 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=600&auto=format&fit=crop&q=80';

const DEFAULT_COURSES = [
    { _id: 'seed-dsa', title: 'Data Structures and Algorithms (DSA)', code: 'DSA-MODERN-2', category: 'DSA', level: 'Intermediate', description: 'Complete curriculum in Data Structures and Algorithms based on ANSI C (C89), GNU/Linux environment, Graphviz, Gnuplot, and classical algorithms literature.', thumbnailUrl: FALLBACK_THUMBNAIL, estimatedTotalHours: 51, totalModulesCount: 9, overallPercentage: 0, isEnrolled: false },
    { _id: 'seed-ml', title: 'Machine Learning & Predictive Modeling', code: 'ML-201', category: 'ML', level: 'Intermediate', description: 'Supervised and unsupervised learning, regression, classification, random forests, clustering with Scikit-Learn.', thumbnailUrl: 'https://images.unsplash.com/photo-1555949963-ff9fe0c870eb?w=600&auto=format&fit=crop&q=80', estimatedTotalHours: 40, totalModulesCount: 6, overallPercentage: 0, isEnrolled: false },
    { _id: 'seed-dl', title: 'Deep Learning, Neural Networks & PyTorch', code: 'DL-301', category: 'DL', level: 'Advanced', description: 'Multi-layer perceptrons, CNNs for computer vision, RNNs, and transformer architectures using PyTorch.', thumbnailUrl: 'https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=600&auto=format&fit=crop&q=80', estimatedTotalHours: 50, totalModulesCount: 8, overallPercentage: 0, isEnrolled: false },
    { _id: 'seed-genai', title: 'Generative AI, LLMs & Prompt Engineering', code: 'GENAI-401', category: 'GEN AI', level: 'Advanced', description: 'Large Language Models, attention mechanisms, prompt engineering, fine-tuning, and RAG pipelines.', thumbnailUrl: 'https://images.unsplash.com/photo-1677442136019-21780ecad995?w=600&auto=format&fit=crop&q=80', estimatedTotalHours: 35, totalModulesCount: 5, overallPercentage: 0, isEnrolled: false },
    { _id: 'seed-agentic', title: 'Agentic AI & Autonomous Multi-Agent Systems', code: 'AGNT-501', category: 'AGENTIC AI', level: 'Advanced', description: 'Autonomous decision-making loops (ReAct), multi-agent coordination, tool calling, and LangGraph workflows.', thumbnailUrl: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80', estimatedTotalHours: 42, totalModulesCount: 6, overallPercentage: 0, isEnrolled: false },
    { _id: 'seed-py', title: 'Python Programming Masterclass', code: 'SHU-PY-101', category: 'PYTHON', level: 'Beginner', description: 'Comprehensive 12-module Python curriculum: fundamentals, OOP, Multithreading, Databases, and Data Science with NumPy, Pandas, Matplotlib.', thumbnailUrl: 'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=600&auto=format&fit=crop&q=80', estimatedTotalHours: 48, totalModulesCount: 12, overallPercentage: 0, isEnrolled: false },
    { _id: 'seed-c', title: "Programming in 'C'", code: 'C-SYS-101', category: 'C', level: 'Beginner', description: "Complete C programming curriculum: Tokens, Control Statements, Loops, Arrays, Functions, Pointers, Structures, File Handling, and Dynamic Memory.", thumbnailUrl: 'https://images.unsplash.com/photo-1515879218367-8466d910aaa4?w=600&auto=format&fit=crop&q=80', estimatedTotalHours: 40, totalModulesCount: 11, overallPercentage: 0, isEnrolled: false },
    { _id: 'seed-cpp', title: "Programming in 'C++'", code: 'CPP-OOP-201', category: 'C++', level: 'Intermediate', description: "Complete C++ programming curriculum: OOP Concepts, C++ Tokens, Classes & Objects, Overloading, Constructors, Inheritance, Files, and Exception Handling.", thumbnailUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?w=600&auto=format&fit=crop&q=80', estimatedTotalHours: 42, totalModulesCount: 9, overallPercentage: 0, isEnrolled: false },
    { _id: 'seed-java', title: 'Java Enterprise & Backend Engineering', code: 'JAVA-ENT-201', category: 'JAVA', level: 'Intermediate', description: 'Core Java, JVM internals, Collections, Multi-threading, Streams API, and Spring Boot microservices.', thumbnailUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?w=600&auto=format&fit=crop&q=80', estimatedTotalHours: 45, totalModulesCount: 7, overallPercentage: 0, isEnrolled: false },
];

const CoursesPortal = () => {
    const { user } = useContext(AuthContext);
    const userStorageId = getUserStorageId(user);
    const [courses, setCourses] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [cat, setCat] = useState('ALL');
    const [sortBy, setSortBy] = useState('enrolled');
    const [lockedModalCourse, setLockedModalCourse] = useState(null);
    const [localProgressMap, setLocalProgressMap] = useState(() => getLocalStudentProgress(userStorageId));

    const [backendProgressMap, setBackendProgressMap] = useState({});

    const fetchCourses = async () => {
        try {
            const [res, pRes] = await Promise.allSettled([
                api.get('/courses'),
                api.get('/courses/progress/my')
            ]);
            if (pRes.status === 'fulfilled' && pRes.value.data?.success) {
                setBackendProgressMap(pRes.value.data.data || {});
            }
            if (res.status === 'fulfilled' && res.value.data.success && res.value.data.data.length > 0) {
                let list = res.value.data.data;
                const dsaCourses = list.filter(c => (c.category || '').toUpperCase() === 'DSA' || (c.title || '').toLowerCase().includes('data structures'));
                if (dsaCourses.length > 1) {
                    const preferredDsa =
                        dsaCourses.find(c => c.isEnrolled !== false && (c.code || '').toUpperCase() === 'DSA-MODERN-2') ||
                        dsaCourses.find(c => c.isEnrolled !== false) ||
                        dsaCourses.find(c => (c.code || '').toUpperCase() === 'DSA-MODERN-2') ||
                        dsaCourses[0];
                    list = list.filter(c => !dsaCourses.includes(c) || c === preferredDsa);
                }
                const apiCodes = new Set(list.map(c => (c.code || '').toUpperCase()));
                const apiCategories = new Set(list.map(c => (c.category || '').toUpperCase()));
                setCourses([
                    ...list,
                    ...DEFAULT_COURSES.filter(d =>
                        !apiCodes.has((d.code || '').toUpperCase()) &&
                        !apiCategories.has((d.category || '').toUpperCase())
                    )
                ]);
            } else {
                setCourses(DEFAULT_COURSES);
            }
        } catch {
            setCourses(DEFAULT_COURSES);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        setLocalProgressMap(getLocalStudentProgress(userStorageId));
        fetchCourses();
        const handleWindowFocus = () => fetchCourses();
        window.addEventListener('focus', handleWindowFocus);

        const handleProgressUpdated = (e) => {
            try {
                const stored = getLocalStudentProgress(userStorageId);
                setLocalProgressMap(stored);
                if (e.detail?.courseId && e.detail?.overallPercentage !== undefined) {
                    setCourses(prev => prev.map(c => {
                        const cIdStr = c._id ? c._id.toString() : '';
                        const targetIdStr = e.detail.courseId.toString();
                        if (cIdStr === targetIdStr || c.code === e.detail.courseId) {
                            return { ...c, overallPercentage: e.detail.overallPercentage };
                        }
                        return c;
                    }));
                }
            } catch (err) {
                console.error(err);
            }
        };

        window.addEventListener('course-progress-updated', handleProgressUpdated);
        window.addEventListener('storage', handleProgressUpdated);
        return () => {
            window.removeEventListener('focus', handleWindowFocus);
            window.removeEventListener('course-progress-updated', handleProgressUpdated);
            window.removeEventListener('storage', handleProgressUpdated);
        };
    }, [userStorageId]);

    const getCourseProgress = (course) => {
        const cId = course._id ? course._id.toString() : '';
        const cCode = course.code;
        const bPct = cId && backendProgressMap[cId]?.overallPercentage ? Number(backendProgressMap[cId].overallPercentage) : 0;
        const lPctId = cId && localProgressMap[cId]?.overallPercentage ? Number(localProgressMap[cId].overallPercentage) : 0;
        const lPctCode = cCode && localProgressMap[cCode]?.overallPercentage ? Number(localProgressMap[cCode].overallPercentage) : 0;
        const cPct = course.overallPercentage ? Number(course.overallPercentage) : 0;
        return Math.min(100, Math.max(0, Math.round(Math.max(bPct, lPctId, lPctCode, cPct))));
    };

    const filtered = courses.filter(c => {
        const catNorm = (c.category || '').toUpperCase();
        const matchCat = cat === 'ALL' || catNorm === cat || (cat === 'C' && catNorm === 'C') || (cat === 'C++' && (catNorm.includes('C++') || catNorm.includes('CPP'))) || (cat === 'GEN AI' && catNorm.includes('GEN')) || (cat === 'AGENTIC AI' && catNorm.includes('AGENTIC'));
        const matchSearch = !search || (c.title + c.code + c.description).toLowerCase().includes(search.toLowerCase());
        return matchCat && matchSearch;
    }).sort((a, b) => {
        if (sortBy === 'progress') return getCourseProgress(b) - getCourseProgress(a);
        if (sortBy === 'title') return (a.title || '').localeCompare(b.title || '');
        if (sortBy === 'hours') return (b.estimatedTotalHours || 0) - (a.estimatedTotalHours || 0);
        return Number(b.isEnrolled !== false) - Number(a.isEnrolled !== false);
    });

    return (
        <div className="space-y-4 pb-5">
            {/* ── Header Banner ───────────────────────────────────── */}
            <div className="rounded-2xl p-4 sm:p-5 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] animate-fadeInUp">
                <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5">
                    <div>
                        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--color-primary)] text-xs font-bold mb-3">
                            <GraduationCap size={13} />
                            <span>Curriculum Hub</span>
                        </div>
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-heading)] tracking-tight m-0">
                            Courses &amp; Learning Tracks
                        </h1>
                        <p className="text-sm text-[var(--text-muted)] mt-1.5 max-w-2xl leading-relaxed m-0">
                            Browse structured engineering tracks across DSA, Machine Learning, Deep Learning, Gen AI, Python, C, C++, and Java.
                        </p>
                    </div>

                    <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
                        <div className="relative w-full sm:w-64">
                            <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[var(--text-muted)] pointer-events-none" />
                            <input
                                type="text"
                                placeholder="Search topic, tech, code..."
                                value={search}
                                onChange={e => setSearch(e.target.value)}
                                className="th-input pl-10"
                            />
                        </div>
                        <div className="relative flex items-center">
                            <ArrowUpDown size={14} className="absolute left-3 text-[var(--text-muted)] pointer-events-none" />
                            <select
                                value={sortBy}
                                onChange={e => setSortBy(e.target.value)}
                                aria-label="Sort courses"
                                className="th-input pl-9 pr-8 cursor-pointer"
                            >
                                <option value="enrolled">Allocated First</option>
                                <option value="progress">Highest Progress</option>
                                <option value="title">Alphabetical (A–Z)</option>
                                <option value="hours">Duration (Hours)</option>
                            </select>
                        </div>
                    </div>
                </div>

                {/* Filter Pills */}
                <div className="flex gap-2 overflow-x-auto pt-5 mt-5 border-t border-[var(--border-subtle)] pb-1">
                    {CATEGORIES.map(c => {
                        const cfg = CAT_CFG[c];
                        const active = cat === c;
                        const Icon = cfg?.icon;
                        return (
                            <button
                                key={c}
                                type="button"
                                onClick={() => setCat(c)}
                                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-semibold tracking-wide shrink-0 transition-all cursor-pointer border ${
                                    active
                                        ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] border-transparent shadow-xs'
                                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:text-[var(--text-heading)]'
                                }`}
                            >
                                {Icon && <Icon size={12} />}
                                <span>{c}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* ── Courses Grid ────────────────────────────────────── */}
            {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-pulse" aria-label="Loading courses">
                    {Array.from({ length: 6 }).map((_, idx) => (
                        <div
                            key={idx}
                            className="rounded-2xl overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col justify-between"
                        >
                            <div>
                                {/* Thumbnail skeleton */}
                                <div className="h-44 bg-[var(--bg-elevated)] relative p-3 flex flex-col justify-between">
                                    <div className="flex items-center justify-between">
                                        <div className="h-6 w-20 rounded-full bg-[var(--bg-surface)]/80" />
                                        <div className="h-6 w-20 rounded-full bg-[var(--bg-surface)]/80" />
                                    </div>
                                    <div className="h-5 w-24 rounded-md bg-[var(--bg-surface)]/80" />
                                </div>

                                {/* Card Body skeleton */}
                                <div className="p-5 pb-3 space-y-3">
                                    <div className="h-5 w-3/4 rounded-lg bg-[var(--bg-elevated)]" />
                                    <div className="space-y-1.5">
                                        <div className="h-3.5 w-full rounded bg-[var(--bg-elevated)]" />
                                        <div className="h-3.5 w-5/6 rounded bg-[var(--bg-elevated)]" />
                                    </div>
                                    <div className="flex items-center justify-between pt-3 border-t border-[var(--border-subtle)]">
                                        <div className="h-3.5 w-12 rounded bg-[var(--bg-elevated)]" />
                                        <div className="h-3.5 w-20 rounded bg-[var(--bg-elevated)]" />
                                        <div className="h-5 w-20 rounded-md bg-[var(--bg-elevated)]" />
                                    </div>
                                    <div className="pt-1 space-y-1.5">
                                        <div className="flex justify-between">
                                            <div className="h-3 w-16 rounded bg-[var(--bg-elevated)]" />
                                            <div className="h-3 w-8 rounded bg-[var(--bg-elevated)]" />
                                        </div>
                                        <div className="h-1.5 w-full rounded-full bg-[var(--bg-elevated)]" />
                                    </div>
                                </div>
                            </div>
                            <div className="px-5 pb-5 pt-2">
                                <div className="h-10 w-full rounded-xl bg-[var(--bg-elevated)]" />
                            </div>
                        </div>
                    ))}
                </div>
            ) : filtered.length === 0 ? (
                <div className="p-6 text-center rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                    <p className="text-sm font-bold text-[var(--text-heading)] mb-2">No courses match your filter.</p>
                    <button
                        type="button"
                        onClick={() => { setCat('ALL'); setSearch(''); }}
                        className="th-btn-outline text-xs"
                    >
                        Reset filters
                    </button>
                </div>
            ) : (
                <ScrollReveal>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                        {filtered.map(course => {
                            const catKey = (course.category || '').toUpperCase();
                            const cfg = CAT_CFG[catKey] || { icon: BookOpen, label: course.category };
                            const Icon = cfg.icon || BookOpen;
                            const isEnrolled = course.isEnrolled !== false;
                            const progress = isEnrolled ? getCourseProgress(course) : 0;

                            return (
                                <div
                                    key={course._id}
                                    className={`group rounded-2xl overflow-hidden bg-[var(--bg-surface)] border transition-all duration-200 flex flex-col justify-between shadow-[var(--shadow-card)] ${
                                        isEnrolled
                                            ? 'border-[var(--border-subtle)] hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-hover)] hover:-translate-y-0.5'
                                            : 'border-[var(--border-subtle)] opacity-85 hover:opacity-100'
                                    }`}
                                >
                                    <div>
                                        {/* Thumbnail */}
                                        <div className="h-44 relative overflow-hidden bg-[var(--bg-elevated)]">
                                            <img
                                                src={course.thumbnailUrl && !course.thumbnailUrl.includes('1516116211227') ? course.thumbnailUrl : FALLBACK_THUMBNAIL}
                                                alt={course.title}
                                                decoding="sync"
                                                onError={(e) => {
                                                    if (e.currentTarget.src !== FALLBACK_THUMBNAIL) {
                                                        e.currentTarget.src = FALLBACK_THUMBNAIL;
                                                    } else {
                                                        e.currentTarget.style.display = 'none';
                                                    }
                                                }}
                                                className={`w-full h-full object-cover transition-transform duration-300 group-hover:scale-105 ${
                                                    isEnrolled ? 'opacity-100' : 'opacity-80'
                                                }`}
                                            />
                                            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent pointer-events-none" />

                                            <div className="absolute top-3 left-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[var(--bg-elevated)]/95 backdrop-blur-xs text-[var(--text-heading)] border border-[var(--border-subtle)] text-[11px] font-semibold shadow-2xs">
                                                <Icon size={11} className="text-[var(--color-primary)]" />
                                                <span>{course.category || 'Tech'}</span>
                                            </div>

                                            <div className="absolute top-3 right-3">
                                                {isEnrolled ? (
                                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-emerald-600 text-white text-[10px] font-bold tracking-wide shadow-2xs">
                                                        <CheckCircle2 size={11} />
                                                        Allocated
                                                    </span>
                                                ) : (
                                                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[var(--bg-elevated)]/95 text-[var(--text-muted)] border border-[var(--border-subtle)] text-[10px] font-bold tracking-wide shadow-2xs">
                                                        <Lock size={10} />
                                                        Locked
                                                    </span>
                                                )}
                                            </div>

                                            <div className="absolute bottom-2.5 left-3 text-[10px] font-mono font-semibold text-[#F7F4F3] bg-[#111B24]/75 backdrop-blur-xs px-2 py-0.5 rounded-md border border-white/15">
                                                {course.code}
                                            </div>
                                        </div>

                                        {/* Card Body */}
                                        <div className="p-5 pb-3">
                                            <h3 className="text-base font-bold text-[var(--text-heading)] tracking-tight leading-snug line-clamp-1 mb-1.5">
                                                {course.title}
                                            </h3>
                                            <p className="text-xs text-[var(--text-muted)] line-clamp-2 leading-relaxed mb-4">
                                                {course.description}
                                            </p>

                                            <div className="flex items-center justify-between text-xs text-[var(--text-secondary)] pt-3 border-t border-[var(--border-subtle)]">
                                                <span className="inline-flex items-center gap-1.5">
                                                    <Clock size={13} />
                                                    <span>{course.estimatedTotalHours || 35}h</span>
                                                </span>
                                                <span className="inline-flex items-center gap-1.5">
                                                    <Layers size={13} />
                                                    <span>{course.totalModulesCount || 5} Modules</span>
                                                </span>
                                                <span className="text-[10px] font-semibold text-[var(--text-heading)] bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-2 py-0.5 rounded-md">
                                                    {course.level || 'Intermediate'}
                                                </span>
                                            </div>

                                            <div className="mt-3.5 mb-1">
                                                {isEnrolled ? (
                                                    <div>
                                                        <div className="flex justify-between text-[11px] mb-1.5">
                                                            <span className="text-[var(--text-muted)] font-medium">
                                                                {progress > 0 ? 'Progress' : 'Not Started'}
                                                            </span>
                                                            <span className="font-bold text-[var(--text-heading)]">{progress}%</span>
                                                        </div>
                                                        <div className="h-1.5 rounded-full bg-[var(--bg-elevated)] overflow-hidden border border-[var(--border-subtle)]">
                                                            <div
                                                                className="h-full rounded-full transition-all duration-500 bg-[var(--color-primary)]"
                                                                style={{ width: `${progress}%` }}
                                                            />
                                                        </div>
                                                    </div>
                                                ) : (
                                                    <div className="py-1.5 px-2.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] flex items-center gap-2">
                                                        <Lock size={11} className="text-[var(--text-muted)] shrink-0" />
                                                        <span className="text-[11px] text-[var(--text-muted)] font-medium truncate">
                                                            Requires administrator allocation
                                                        </span>
                                                    </div>
                                                )}
                                            </div>
                                        </div>
                                    </div>

                                    {/* CTA Footer */}
                                    <div className="p-5 pt-2">
                                        {isEnrolled ? (
                                            <Link
                                                to={`/student/courses/${course._id}/learn`}
                                                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] transition-colors shadow-2xs no-underline"
                                            >
                                                <Play size={11} className="fill-current" />
                                                <span>{progress > 0 ? 'Continue Learning' : 'Start Course'}</span>
                                            </Link>
                                        ) : (
                                            <button
                                                type="button"
                                                onClick={() => setLockedModalCourse(course)}
                                                className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl text-xs font-semibold text-[var(--text-heading)] bg-[var(--bg-elevated)] hover:bg-[var(--color-accent-soft)] border border-[var(--border-subtle)] transition-colors cursor-pointer"
                                            >
                                                <Lock size={11} className="text-[var(--text-muted)]" />
                                                <span>Allocation Required</span>
                                            </button>
                                        )}
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </ScrollReveal>
            )}

            {/* ── Access Restricted Modal ──────────────────────────── */}
            {lockedModalCourse && (
                <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/55 backdrop-blur-xs animate-fadeIn">
                    <div className="w-full max-w-md rounded-3xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-2xl p-6 sm:p-4 space-y-4 animate-scaleUp text-center">
                        <div className="w-12 h-12 rounded-2xl bg-[var(--color-accent-soft)] text-[var(--color-primary)] border border-[var(--border-subtle)] flex items-center justify-center mx-auto">
                            <Lock className="w-5 h-5" />
                        </div>
                        <div>
                            <h3 className="text-base font-bold text-[var(--text-heading)]">Course Allocation Required</h3>
                            <p className="text-xs text-[var(--text-muted)] font-medium mt-1">
                                <span className="font-semibold text-[var(--text-heading)]">{lockedModalCourse.title}</span> ({lockedModalCourse.code})
                            </p>
                        </div>
                        <div className="p-4 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-left text-xs text-[var(--text-body)] space-y-2 leading-relaxed">
                            <p className="font-semibold text-[var(--text-heading)] m-0">Why is this course locked?</p>
                            <p className="m-0">
                                HiGen Labs enterprise tracks are curriculum-restricted. Your college or platform administrator must allocate this course to your account before you can open modules and practice labs.
                            </p>
                            <p className="text-[var(--text-muted)] pt-1 text-[11px] m-0">
                                • Contact your university instructor or program coordinator.
                                <br />• Alternatively, wait for your institution's batch assignment.
                            </p>
                        </div>
                        <button
                            type="button"
                            onClick={() => setLockedModalCourse(null)}
                            className="w-full py-2.5 rounded-xl text-xs font-semibold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] transition-colors shadow-2xs cursor-pointer border-0"
                        >
                            Understood
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default CoursesPortal;
