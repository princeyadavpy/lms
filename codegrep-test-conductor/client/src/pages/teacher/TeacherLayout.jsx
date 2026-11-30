import React, { useContext, useState } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { useNavigate, Outlet, Link, useLocation } from 'react-router-dom';
import { COMPANY_LOGO_URL as companyLogo } from '../../utils/supabase/client';
import ThemeToggle from '../../components/ui/ThemeToggle';
import LMSFooter from '../../components/layout/LMSFooter';
import {
    LayoutDashboard, PlusCircle, HelpCircle, ClipboardList,
    FileSpreadsheet, Eye, LogOut, Menu, X, ExternalLink
} from 'lucide-react';

const NAV_ITEMS = [
    { to: '/teacher', label: 'Overview', icon: LayoutDashboard },
    { to: '/teacher/create-test', label: 'Create Test', icon: PlusCircle },
    { to: '/teacher/add-question', label: 'Add Question', icon: HelpCircle },
    { to: '/teacher/my-tests', label: 'My Tests', icon: ClipboardList },
    { to: '/teacher/submissions', label: 'Submissions', icon: FileSpreadsheet },
    { to: '/teacher/monitor', label: 'Live Monitor', icon: Eye },
];

const PAGE_LABELS = {
    '/teacher': 'Overview',
    '/teacher/create-test': 'Create Test',
    '/teacher/add-question': 'Add Question',
    '/teacher/my-tests': 'My Tests',
    '/teacher/submissions': 'Submissions',
    '/teacher/monitor': 'Live Monitor',
};

const TeacherLayout = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => {
        if (path === '/teacher' && location.pathname === '/teacher') return true;
        if (path !== '/teacher' && location.pathname.startsWith(path)) return true;
        return false;
    };

    const pageTitle = PAGE_LABELS[location.pathname] || location.pathname.split('/').pop().replace(/-/g, ' ');
    const initial = user?.name?.charAt(0).toUpperCase() || 'T';

    const SidebarContent = ({ onNavClick }) => (
        <>
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-subtle)] h-16">
                <Link to="/teacher" className="flex items-center gap-2.5 no-underline">
                    <img src={companyLogo} alt="HiGen Labs" className="h-8 w-auto object-contain shrink-0" />
                    <div className="flex flex-col leading-none">
                        <span className="text-base font-extrabold tracking-tight text-[var(--text-heading)]" style={{ fontFamily: 'var(--font-heading)' }}>
                            HiGen Labs
                        </span>
                        <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider mt-0.5">
                            Teacher Portal
                        </span>
                    </div>
                </Link>
                {onNavClick && (
                    <button
                        type="button"
                        onClick={onNavClick}
                        className="p-2 rounded-full text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:bg-[var(--color-accent-soft)] cursor-pointer md:hidden"
                        aria-label="Close Teacher Menu"
                    >
                        <X className="w-4 h-4" />
                    </button>
                )}
            </div>

            <div className="mx-3 mt-3 p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0 bg-[var(--color-primary)] text-[var(--color-primary-text)]">
                        {initial}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-[var(--text-heading)] truncate m-0">{user?.name || 'Teacher'}</p>
                        <p className="text-[11px] font-semibold text-[var(--color-secondary)] truncate m-0">{user?.role || 'Teacher'}</p>
                    </div>
                </div>
            </div>

            <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto" aria-label="Teacher Navigation">
                <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Navigation</p>
                {NAV_ITEMS.map(({ to, label, icon: Icon }) => {
                    const active = isActive(to);
                    return (
                        <Link
                            key={to}
                            to={to}
                            onClick={onNavClick}
                            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium no-underline transition-all duration-150 ${
                                active
                                    ? 'bg-[var(--bg-elevated)] text-[var(--color-primary)] font-semibold border border-[var(--border-subtle)] shadow-2xs'
                                    : 'text-[var(--text-secondary)] hover:text-[var(--text-heading)] hover:bg-[var(--color-accent-soft)] border border-transparent'
                            }`}
                        >
                            <Icon className={`w-4 h-4 shrink-0 ${active ? 'text-[var(--color-primary)]' : 'text-[var(--text-muted)]'}`} />
                            <span>{label}</span>
                        </Link>
                    );
                })}
            </nav>

            <div className="p-4 border-t border-[var(--border-subtle)] space-y-2">
                <Link
                    to="/student"
                    onClick={onNavClick}
                    className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold text-[var(--text-heading)] bg-[var(--bg-elevated)] hover:bg-[var(--color-accent-soft)] border border-[var(--border-subtle)] no-underline transition-colors"
                >
                    <span>Student LMS View</span>
                    <ExternalLink className="w-3.5 h-3.5 text-[var(--text-muted)]" />
                </Link>
                <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 w-full rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 bg-transparent border-0 transition-colors cursor-pointer"
                >
                    <LogOut className="w-4 h-4 shrink-0" />
                    <span>Sign Out</span>
                </button>
            </div>
        </>
    );

    return (
        <div className="lms-section min-h-screen flex bg-[var(--bg-page)] text-[var(--text-body)]">
            <aside className="w-64 flex-col hidden md:flex shrink-0 bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] z-20 transition-colors duration-200">
                <SidebarContent />
            </aside>

            {mobileSidebarOpen && (
                <div className="fixed inset-0 z-50 flex md:hidden">
                    <div
                        className="fixed inset-0 bg-black/50 backdrop-blur-[2px]"
                        onClick={() => setMobileSidebarOpen(false)}
                    />
                    <aside className="relative w-72 max-w-[85vw] flex flex-col bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] z-10 h-full shadow-2xl animate-slideInLeft">
                        <SidebarContent onNavClick={() => setMobileSidebarOpen(false)} />
                    </aside>
                </div>
            )}

            <main className="flex-1 flex flex-col min-w-0 overflow-x-clip">
                <header className="sticky top-0 z-30 h-16 flex justify-between items-center gap-3 px-4 sm:px-6 lg:px-5 bg-[var(--bg-header)] backdrop-blur-md border-b border-[var(--border-subtle)] shrink-0 transition-colors duration-200">
                    <div className="flex items-center gap-3 min-w-0">
                        <button
                            type="button"
                            onClick={() => setMobileSidebarOpen(true)}
                            className="md:hidden p-2 -ml-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-heading)] hover:bg-[var(--color-accent-soft)] cursor-pointer shrink-0"
                            aria-label="Open Teacher Menu"
                        >
                            <Menu className="w-4 h-4" />
                        </button>
                        <div className="min-w-0">
                            <h1 className="text-base sm:text-lg font-extrabold capitalize truncate text-[var(--text-heading)] m-0">
                                {pageTitle}
                            </h1>
                            <p className="hidden sm:block text-[11px] text-[var(--text-muted)] font-medium m-0">
                                HiGen Labs — Teacher Portal
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[var(--color-accent-soft)] text-[var(--color-primary)] border border-[var(--border-subtle)]">
                            {user?.role || 'Teacher'}
                        </span>
                        {/* Mandatory Theme Switcher */}
                        <ThemeToggle />
                        <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm bg-[var(--color-primary)] text-[var(--color-primary-text)] shadow-xs">
                            {initial}
                        </div>
                    </div>
                </header>

                <div className="flex-1 overflow-auto p-3 sm:p-4 lg:p-5">
                    <div className="max-w-7xl mx-auto">
                        <Outlet />
                    </div>
                </div>
                <LMSFooter />
            </main>
        </div>
    );
};

export default TeacherLayout;
