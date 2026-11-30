import React, { useContext, useState } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { useNavigate, Outlet, Link, useLocation } from 'react-router-dom';
import { COMPANY_LOGO_URL as companyLogo } from '../../utils/supabase/client';
import ThemeToggle from '../../components/ui/ThemeToggle';
import LMSFooter from '../../components/layout/LMSFooter';
import {
    LayoutDashboard,
    Building2,
    Layers,
    BookOpen,
    Code2,
    Users,
    FileText,
    BarChart3,
    Settings,
    LogOut,
    ExternalLink,
    ShieldCheck,
    Menu,
    X
} from 'lucide-react';

const NAV_ITEMS = [
    { to: '/admin', label: 'Dashboard', icon: LayoutDashboard },
    { to: '/admin/institutions', label: 'Institutions', icon: Building2 },
    { to: '/admin/batches', label: 'Batches', icon: Layers },
    { to: '/admin/courses', label: 'Courses', icon: BookOpen },
    { to: '/admin/labs', label: 'Practice Labs', icon: Code2 },
    { to: '/admin/users', label: 'Users', icon: Users },
    { to: '/admin/tests', label: 'Exams & Tests', icon: FileText },
    { to: '/admin/submissions', label: 'Submissions', icon: BarChart3 },
    { to: '/admin/settings', label: 'Settings', icon: Settings },
];

const PAGE_LABELS = {
    '/admin': 'Dashboard',
    '/admin/institutions': 'Institutions',
    '/admin/batches': 'Batches',
    '/admin/courses': 'Courses & Curriculum',
    '/admin/labs': 'Practice Labs',
    '/admin/users': 'Users',
    '/admin/tests': 'Tests & Exams',
    '/admin/submissions': 'Submissions',
    '/admin/settings': 'Settings',
};

const AdminLayout = () => {
    const { user, logout } = useContext(AuthContext);
    const navigate = useNavigate();
    const location = useLocation();
    const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const isActive = (path) => {
        if (path === '/admin' && location.pathname === '/admin') return true;
        if (path !== '/admin' && location.pathname.startsWith(path)) return true;
        return false;
    };

    const pageTitle = PAGE_LABELS[location.pathname] || location.pathname.split('/').pop().replace(/-/g, ' ');
    const initial = user?.name?.charAt(0).toUpperCase() || 'A';

    const SidebarContent = ({ onNavClick }) => (
        <>
            {/* Brand Header */}
            <div className="flex items-center justify-between px-5 py-4 border-b border-[var(--border-subtle)] h-16">
                <Link to="/admin" className="flex items-center gap-2.5 no-underline">
                    <img src={companyLogo} alt="HiGen Labs" className="h-8 w-auto object-contain shrink-0" />
                    <div className="flex flex-col leading-none">
                        <span className="text-base font-extrabold tracking-tight text-[var(--text-heading)]" style={{ fontFamily: 'var(--font-heading)' }}>
                            HiGen Labs
                        </span>
                        <span className="text-[10px] font-bold text-[var(--text-muted)] uppercase tracking-wider mt-0.5">
                            Admin Console
                        </span>
                    </div>
                </Link>
                {onNavClick && (
                    <button
                        type="button"
                        onClick={onNavClick}
                        className="p-2 rounded-full text-[var(--text-muted)] hover:text-[var(--text-heading)] hover:bg-[var(--color-accent-soft)] cursor-pointer md:hidden"
                        aria-label="Close Menu"
                    >
                        <X className="w-4 h-4" />
                    </button>
                )}
            </div>

            {/* User card */}
            <div className="mx-3 mt-3 p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)]">
                <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm shrink-0 bg-[var(--color-primary)] text-[var(--color-primary-text)]">
                        {initial}
                    </div>
                    <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-[var(--text-heading)] truncate m-0">{user?.name || 'System Admin'}</p>
                        <div className="flex items-center gap-1 mt-0.5">
                            <ShieldCheck className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                            <span className="text-[11px] font-semibold text-[var(--color-secondary)]">Administrator</span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Navigation Items */}
            <nav className="flex-1 px-3 py-3 space-y-0.5 overflow-y-auto" aria-label="Admin Navigation">
                <p className="px-3 mb-2 text-[10px] font-bold uppercase tracking-wider text-[var(--text-muted)]">Console</p>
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

            {/* Bottom Actions */}
            <div className="p-4 border-t border-[var(--border-subtle)] space-y-2">
                <Link
                    to="/student"
                    onClick={onNavClick}
                    className="flex items-center justify-between px-3.5 py-2 rounded-xl text-xs font-semibold text-[var(--text-heading)] bg-[var(--bg-elevated)] hover:bg-[var(--color-accent-soft)] border border-[var(--border-subtle)] no-underline transition-colors"
                >
                    <span>View Student LMS</span>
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
            {/* ── Desktop Sidebar ────────────────────────────────────── */}
            <aside className="w-64 flex-col hidden md:flex shrink-0 bg-[var(--bg-surface)] border-r border-[var(--border-subtle)] z-20 transition-colors duration-200">
                <SidebarContent />
            </aside>

            {/* ── Mobile Slide-over Sidebar ─────────────────────────── */}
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

            {/* ── Main Content Area ─────────────────────────────────── */}
            <main className="flex-1 flex flex-col min-w-0 overflow-x-clip">
                <header className="h-16 px-4 sm:px-6 lg:px-5 bg-[var(--bg-header)] backdrop-blur-md border-b border-[var(--border-subtle)] flex items-center justify-between gap-3 shrink-0 sticky top-0 z-30 transition-colors duration-200">
                    <div className="flex items-center gap-3 min-w-0">
                        <button
                            type="button"
                            onClick={() => setMobileSidebarOpen(true)}
                            className="md:hidden p-2 -ml-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-heading)] hover:bg-[var(--color-accent-soft)] cursor-pointer shrink-0"
                            aria-label="Open Admin Menu"
                        >
                            <Menu className="w-4 h-4" />
                        </button>
                        <div className="min-w-0">
                            <h1 className="text-base sm:text-lg font-extrabold text-[var(--text-heading)] capitalize tracking-tight truncate m-0">
                                {pageTitle}
                            </h1>
                            <p className="hidden sm:block text-[11px] text-[var(--text-muted)] font-medium m-0">
                                HiGen Labs — Administration Console
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-2.5 shrink-0">
                        <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-[var(--color-accent-soft)] text-[var(--color-primary)] border border-[var(--border-subtle)]">
                            ADMIN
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

export default AdminLayout;
