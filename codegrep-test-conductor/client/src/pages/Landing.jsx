import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_LOGO_URL as companyLogo } from '../utils/supabase/client';
import ThemeToggle from '../components/ui/ThemeToggle';
import ScrollReveal from '../components/ui/ScrollReveal';
import {
    BookOpen, Code2, Award, ShieldCheck, ArrowRight, PlayCircle,
    Layers, CheckCircle2, GraduationCap, Terminal
} from 'lucide-react';

const FEATURES = [
    {
        title: 'Structured Curriculum & Notes',
        description: 'Modular lessons across DSA, Python, C, C++, Machine Learning, and Generative AI with clear progression.',
        icon: BookOpen,
    },
    {
        title: 'Interactive Visualizers',
        description: 'Step through algorithms, memory models, loops, and data structures visually inside every module.',
        icon: PlayCircle,
    },
    {
        title: 'Practice Coding Labs',
        description: 'Write, compile, and test multi-language solutions in an integrated coding studio with instant feedback.',
        icon: Code2,
    },
    {
        title: 'Quizzes & Proctored Exams',
        description: 'Module knowledge checks and full-screen proctored assessments with automated grading and reports.',
        icon: ShieldCheck,
    },
];

const TRACKS = [
    'Data Structures & Algorithms',
    'Python Masterclass',
    'Systems C Programming',
    'Modern C++ & OOP',
    'Machine Learning',
    'Deep Learning',
    'Generative AI & LLMs',
    'Agentic AI Systems',
    'Java Backend Engineering',
];

const Landing = () => {
    return (
        <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-body)] font-sans transition-colors duration-200">
            {/* Sticky Glass Header */}
            <header className="sticky top-0 z-50 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-header)] backdrop-blur-md">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-5 h-16 flex items-center justify-between gap-4">
                    <Link to="/" className="flex items-center gap-2.5 no-underline">
                        <img src={companyLogo} alt="HiGen Labs" className="h-8 w-auto object-contain shrink-0" />
                        <span className="text-lg font-extrabold tracking-tight text-[var(--text-heading)]" style={{ fontFamily: 'var(--font-heading)' }}>
                            HiGen Labs
                        </span>
                    </Link>

                    <div className="flex items-center gap-2.5">
                        <ThemeToggle />
                        <Link
                            to="/login"
                            className="px-4 py-2 rounded-[10px] text-xs font-semibold text-[var(--text-heading)] hover:bg-[var(--color-accent-soft)] no-underline transition-colors"
                        >
                            Sign In
                        </Link>
                        <Link
                            to="/register"
                            className="px-4 py-2 rounded-[10px] text-xs font-semibold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] no-underline shadow-xs transition-all"
                        >
                            Get Started
                        </Link>
                    </div>
                </div>
            </header>

            {/* Hero Section (Trainers Hive Theme) */}
            <section className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[#0F1D24] text-[#EEF5F6] py-16 md:py-24">
                <div
                    className="absolute inset-0 pointer-events-none opacity-85"
                    style={{ background: 'radial-gradient(ellipse at top right, rgba(51, 153, 153, 0.24), #0F1D24 65%)' }}
                />
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-5">
                    <div className="max-w-3xl animate-fadeInUp">
                        <span className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full border border-[#339999]/40 bg-[#339999]/15 text-[#9ADCDC] text-xs font-semibold mb-6">
                            <GraduationCap className="w-3.5 h-3.5" />
                            <span>Modern Learning &amp; Assessment Platform</span>
                        </span>

                        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-[1.1] text-[#EEF5F6] mb-5" style={{ fontFamily: 'var(--font-heading)' }}>
                            Master engineering with{' '}
                            <span className="text-[#5CC4C4]">interactive visualizers</span> and live labs.
                        </h1>

                        <p className="text-base sm:text-lg text-[#D2E1E4] leading-relaxed max-w-2xl mb-5">
                            Structured technical courses, step-by-step code visualizers, multi-language coding sandboxes, and proctored assessments unified in one cohesive workspace.
                        </p>

                        <div className="flex flex-wrap gap-3.5">
                            <Link
                                to="/login"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#339999] hover:bg-[#3EB2B2] text-[#0D1D26] text-sm font-bold no-underline shadow-lg transition-all"
                            >
                                <span>Open Learning Portal</span>
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                            <Link
                                to="/register"
                                className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl border border-[#376C6E] bg-[#14262E]/85 hover:bg-[#1C313B] text-[#EEF5F6] text-sm font-semibold no-underline transition-all"
                            >
                                <Terminal className="w-4 h-4" />
                                <span>Create Student Account</span>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>

            {/* Metrics Bar */}
            <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] py-5">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-5">
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
                        {[
                            { value: '9+', label: 'Engineering Tracks' },
                            { value: '75+', label: 'Interactive Visualizers' },
                            { value: '7', label: 'Compiler Languages' },
                            { value: '100%', label: 'Tracked Mastery' },
                        ].map((m) => (
                            <div key={m.label} className="p-4">
                                <div className="text-3xl sm:text-4xl font-extrabold text-[var(--color-primary)] mb-1" style={{ fontFamily: 'var(--font-heading)' }}>
                                    {m.value}
                                </div>
                                <div className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                                    {m.label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Features Showcase */}
            <section className="py-14 md:py-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-5 space-y-5">
                    <ScrollReveal>
                        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 md:p-5 shadow-[var(--shadow-card)]">
                            <div className="grid gap-5 lg:grid-cols-[320px_minmax(0,1fr)] items-start">
                                <div>
                                    <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[var(--color-accent-soft)] text-[var(--color-primary)] mb-4">
                                        <Layers className="w-5 h-5" />
                                    </span>
                                    <h2 className="text-2xl font-extrabold text-[var(--text-heading)] tracking-tight mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                                        Built for focused technical learning
                                    </h2>
                                    <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-5">
                                        Everything a student, instructor, or institution needs to learn, practice, and evaluate engineering skills.
                                    </p>
                                    <Link
                                        to="/login"
                                        className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] text-xs font-bold no-underline transition-all"
                                    >
                                        <span>Sign In Now</span>
                                        <ArrowRight className="w-4 h-4" />
                                    </Link>
                                </div>

                                <div className="grid sm:grid-cols-2 gap-4">
                                    {FEATURES.map((f) => {
                                        const Icon = f.icon;
                                        return (
                                            <div
                                                key={f.title}
                                                className="rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] p-5 shadow-2xs hover:-translate-y-0.5 hover:border-[var(--border-strong)] transition-all duration-200"
                                            >
                                                <div className="flex gap-3.5">
                                                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[var(--color-accent-soft)] text-[var(--color-primary)]">
                                                        <Icon className="w-4 h-4" />
                                                    </span>
                                                    <div>
                                                        <h3 className="text-sm font-bold text-[var(--text-heading)] mb-1">{f.title}</h3>
                                                        <p className="text-xs text-[var(--text-muted)] leading-relaxed m-0">{f.description}</p>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })}
                                </div>
                            </div>
                        </div>
                    </ScrollReveal>

                    <ScrollReveal delay={80}>
                        <div className="rounded-3xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-6 md:p-5 shadow-[var(--shadow-card)]">
                            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-5">
                                <div>
                                    <h3 className="text-xl font-extrabold text-[var(--text-heading)] tracking-tight m-0" style={{ fontFamily: 'var(--font-heading)' }}>
                                        Available Curriculum Tracks
                                    </h3>
                                    <p className="text-xs text-[var(--text-muted)] mt-1 m-0">
                                        Allocated by institution and batch coordinators with module-by-module mastery tracking.
                                    </p>
                                </div>
                                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs font-semibold text-[var(--color-primary)] w-fit">
                                    <CheckCircle2 className="w-3.5 h-3.5" />
                                    Verified Certificates
                                </span>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {TRACKS.map((track) => (
                                    <span
                                        key={track}
                                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-body)]"
                                    >
                                        {track}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </ScrollReveal>
                </div>
            </section>

            {/* Footer */}
            <footer className="mt-auto border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] py-4">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-5 flex flex-wrap items-center justify-between gap-4 text-xs text-[var(--text-muted)]">
                    <p className="m-0">© {new Date().getFullYear()} HiGen Labs. All rights reserved.</p>
                    <div className="flex items-center gap-5">
                        <Link to="/login" className="text-[var(--text-muted)] hover:text-[var(--color-primary)] no-underline">Sign In</Link>
                        <Link to="/register" className="text-[var(--text-muted)] hover:text-[var(--color-primary)] no-underline">Register</Link>
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default Landing;
