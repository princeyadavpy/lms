import React, { useContext, useState, useEffect, useRef } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';
import api from '../../api/axios';
import companyLogo from '../../assets/company-logo.png';
import ThemeToggle from '../ui/ThemeToggle';
import {
    LayoutDashboard, BookOpen, Code2, CheckSquare, HelpCircle,
    TrendingUp, Bell, ChevronDown, LogOut, User, Shield, Award, Menu, X
} from 'lucide-react';

const LMSNavbar = () => {
    const { user, logout } = useContext(AuthContext);
    const location = useLocation();
    const navigate = useNavigate();
    const [profileOpen, setProfileOpen] = useState(false);
    const [notifOpen, setNotifOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [notifications, setNotifications] = useState([]);
    const [unreadCount, setUnreadCount] = useState(0);
    const navRef = useRef(null);

    const fetchNotifications = async () => {
        if (!user) return;
        try {
            const res = await api.get('/notifications/my');
            if (res.data?.success) {
                setNotifications(res.data.data || []);
                setUnreadCount(res.data.unreadCount || 0);
            }
        } catch {
            // Keep existing state on network error
        }
    };

    useEffect(() => {
        fetchNotifications();
    }, [user?._id]);

    // Close dropdowns on outside click
    useEffect(() => {
        const handleClickOutside = (e) => {
            if (navRef.current && !navRef.current.contains(e.target)) {
                setProfileOpen(false);
                setNotifOpen(false);
            }
        };
        document.addEventListener('mousedown', handleClickOutside);
        return () => document.removeEventListener('mousedown', handleClickOutside);
    }, []);

    const handleMarkRead = async (notif) => {
        if (!notif.isRead) {
            setNotifications(prev => prev.map(n => n._id === notif._id ? { ...n, isRead: true } : n));
            setUnreadCount(prev => Math.max(0, prev - 1));
            api.patch(`/notifications/${notif._id}/read`).catch(() => {});
        }
        setNotifOpen(false);
        if (notif.link) navigate(notif.link);
    };

    const handleMarkAllRead = async () => {
        setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
        setUnreadCount(0);
        api.patch('/notifications/read-all').catch(() => {});
    };

    const formatNotifTime = (dateStr) => {
        if (!dateStr) return 'Just now';
        const diffMins = Math.floor((Date.now() - new Date(dateStr).getTime()) / 60000);
        if (diffMins < 1) return 'Just now';
        if (diffMins < 60) return `${diffMins}m ago`;
        const diffHrs = Math.floor(diffMins / 60);
        if (diffHrs < 24) return `${diffHrs}h ago`;
        return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
    };

    const handleLogout = () => {
        logout();
        navigate('/login');
    };
    const currentPath = location.pathname;

    const navLinks = [
        { to: '/student', label: 'Dashboard', icon: LayoutDashboard, exact: true },
        { to: '/student/courses', label: 'Courses', icon: BookOpen },
        { to: '/student/labs', label: 'Labs', icon: Code2 },
        { to: '/student/assessments', label: 'Assessments', icon: CheckSquare },
        { to: '/student/quizzes', label: 'Quizzes', icon: HelpCircle },
        { to: '/student/progress', label: 'My Progress', icon: TrendingUp },
    ];

    const isActive = (link) => (link.exact ? currentPath === link.to : currentPath.startsWith(link.to));

    return (
        <header
            ref={navRef}
            className="sticky top-0 z-50 w-full border-b border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 backdrop-blur-md transition-colors duration-200"
        >
            <div className="w-full max-w-7xl mx-auto px-4 sm:px-6">
                <div className="flex items-center justify-between gap-3 h-16">
                    {/* ── Left: Brand + Desktop Nav ─────────────────────────── */}
                    <div className="flex items-center gap-4 xl:gap-5 min-w-0 flex-1">
                        <Link
                            to="/student"
                            className="flex items-center gap-2.5 no-underline group min-w-0 shrink-0"
                        >
                            <img src={companyLogo} alt="HiGen Labs" className="h-8 w-auto object-contain shrink-0 transition-transform duration-200 group-hover:scale-105" />
                            <div className="flex flex-col justify-center min-w-0">
                                <span
                                    className="text-base sm:text-lg font-extrabold tracking-tight leading-none text-[var(--text-heading)] truncate"
                                    style={{ fontFamily: 'var(--font-heading)' }}
                                >
                                    HiGen Labs
                                </span>
                                <span className="hidden sm:block text-[10px] font-medium text-[var(--text-muted)] tracking-wide mt-0.5 leading-none">
                                    Empowering Future Engineers
                                </span>
                            </div>
                        </Link>

                        {/* Desktop Nav Links */}
                        <nav className="hidden lg:flex items-center gap-1 flex-nowrap" aria-label="Main Navigation">
                            {navLinks.map((link) => {
                                const active = isActive(link);
                                const Icon = link.icon;
                                return (
                                    <Link
                                        key={link.to}
                                        to={link.to}
                                        className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-[13px] font-medium whitespace-nowrap transition-all duration-150 no-underline ${
                                            active
                                                ? 'bg-[var(--bg-elevated)] text-[var(--color-primary)] font-semibold'
                                                : 'text-[var(--text-secondary)] hover:text-[var(--text-heading)] hover:bg-[var(--bg-elevated)]/70'
                                        }`}
                                    >
                                        <Icon className="w-4 h-4 shrink-0" />
                                        <span>{link.label}</span>
                                    </Link>
                                );
                            })}
                        </nav>
                    </div>

                    {/* ── Right Actions ─────────────────────────────────────── */}
                    <div className="flex items-center gap-2 shrink-0">
                        {/* Exam CTA */}
                        <Link
                            to="/student/exams"
                            className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-[10px] text-xs font-semibold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] shadow-xs no-underline transition-all duration-150 shrink-0"
                        >
                            <Award className="w-3.5 h-3.5 shrink-0" />
                            <span>Exams</span>
                        </Link>

                        {/* Mandatory Theme Switcher */}
                        <ThemeToggle />

                        {/* Notifications */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() => {
                                    const next = !notifOpen;
                                    setNotifOpen(next);
                                    setProfileOpen(false);
                                    if (next) fetchNotifications();
                                }}
                                aria-label="Notifications"
                                title="Notifications"
                                className={`relative h-9 w-9 rounded-full border border-[var(--border-subtle)] flex items-center justify-center transition-all duration-150 cursor-pointer ${
                                    notifOpen
                                        ? 'bg-[var(--color-accent-soft)] text-[var(--text-heading)] border-[var(--color-accent)]'
                                        : 'bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-heading)] hover:bg-[var(--color-accent-soft)]'
                                }`}
                            >
                                <Bell className="w-[17px] h-[17px]" />
                                {unreadCount > 0 && (
                                    <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-rose-600 px-1 text-[9px] font-bold text-white leading-none ring-2 ring-[var(--bg-page)]">
                                        {unreadCount > 9 ? '9+' : unreadCount}
                                    </span>
                                )}
                            </button>

                            {notifOpen && (
                                <div className="fixed left-4 right-4 top-[70px] sm:left-auto sm:top-auto sm:absolute sm:right-0 sm:mt-2 sm:w-[340px] rounded-2xl p-4 z-50 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-hover)] animate-fadeInUp">
                                    <div className="flex items-center justify-between pb-3 mb-3 gap-2 border-b border-[var(--border-subtle)]">
                                        <div className="flex items-center gap-2">
                                            <h4 className="text-xs font-bold uppercase tracking-wider text-[var(--text-heading)] m-0">Notifications</h4>
                                            {unreadCount > 0 && (
                                                <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-[var(--color-accent-soft)] text-[var(--color-primary)] border border-[var(--border-subtle)]">
                                                    {unreadCount} New
                                                </span>
                                            )}
                                        </div>
                                        {unreadCount > 0 && (
                                            <button
                                                type="button"
                                                onClick={handleMarkAllRead}
                                                className="text-[11px] font-semibold text-[var(--color-primary)] hover:underline cursor-pointer bg-transparent border-0 p-0"
                                            >
                                                Mark all read
                                            </button>
                                        )}
                                    </div>
                                    <div className="max-h-72 overflow-y-auto flex flex-col gap-2 text-[13px]">
                                        {notifications.length === 0 ? (
                                            <div className="py-5 text-center text-xs text-[var(--text-muted)]">
                                                No notifications yet. Updates on courses and assessments appear here.
                                            </div>
                                        ) : (
                                            notifications.map((n) => (
                                                <button
                                                    key={n._id}
                                                    type="button"
                                                    onClick={() => handleMarkRead(n)}
                                                    className={`w-full text-left p-3 rounded-xl border transition-colors cursor-pointer ${
                                                        n.isRead
                                                            ? 'bg-[var(--bg-surface)]/50 border-[var(--border-subtle)] hover:bg-[var(--bg-surface)]'
                                                            : 'bg-[var(--color-accent-soft)] border-[var(--border-strong)] hover:bg-[var(--bg-surface)]'
                                                    }`}
                                                >
                                                    <div className="flex items-center justify-between gap-2 mb-0.5">
                                                        <p className="font-semibold text-[var(--text-heading)] m-0 text-xs">{n.title}</p>
                                                        {!n.isRead && <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] shrink-0" />}
                                                    </div>
                                                    <p className="text-[var(--text-muted)] text-xs m-0 mb-1 leading-snug">{n.body}</p>
                                                    <span className="text-[var(--color-secondary)] text-[10px] font-semibold">{formatNotifTime(n.createdAt)}</span>
                                                </button>
                                            ))
                                        )}
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Profile Dropdown */}
                        <div className="relative shrink-0">
                            <button
                                type="button"
                                onClick={() => {
                                    setProfileOpen(!profileOpen);
                                    setNotifOpen(false);
                                }}
                                className="flex items-center gap-2 pl-1 pr-2.5 py-1 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] hover:border-[var(--border-strong)] hover:bg-[var(--color-accent-soft)] transition-all duration-150 cursor-pointer"
                            >
                                <div className="w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold bg-[var(--color-primary)] text-[var(--color-primary-text)] relative shrink-0">
                                    {user?.name?.charAt(0).toUpperCase() || 'S'}
                                    {(user?.role === 'Admin' || user?.role === 'SuperAdmin' || user?.role === 'Teacher') && (
                                        <span
                                            className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-[var(--color-accent)] border border-[var(--bg-page)] flex items-center justify-center"
                                            title={user.role}
                                        >
                                            <Shield className="w-2 h-2 text-[#111B24]" />
                                        </span>
                                    )}
                                </div>
                                <div className="hidden sm:flex flex-col text-left">
                                    <span className="text-xs font-bold text-[var(--text-heading)] leading-tight max-w-[110px] truncate">
                                        {user?.name || 'Student'}
                                    </span>
                                    <span className="text-[10px] text-[var(--text-muted)] font-medium leading-tight">
                                        {user?.role || 'Student'}
                                    </span>
                                </div>
                                <ChevronDown className="w-3.5 h-3.5 text-[var(--text-muted)] shrink-0" />
                            </button>

                            {profileOpen && (
                                <div className="absolute right-0 mt-2 w-64 max-w-[calc(100vw-2rem)] rounded-2xl p-3 z-50 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] shadow-[var(--shadow-hover)] animate-fadeInUp">
                                    <div className="p-3 rounded-xl mb-2 bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
                                        <div className="flex items-center justify-between gap-2">
                                            <p className="text-xs font-bold text-[var(--text-heading)] m-0 truncate">{user?.name || 'Student'}</p>
                                            <span className="text-[10px] px-2 py-0.5 rounded-full font-bold bg-[var(--color-accent-soft)] text-[var(--color-primary)] border border-[var(--border-subtle)] shrink-0">
                                                {user?.role || 'Student'}
                                            </span>
                                        </div>
                                        <p className="text-[11px] text-[var(--text-muted)] m-0 mt-1 truncate">{user?.email}</p>
                                    </div>

                                    {(user?.role === 'Admin' || user?.role === 'Teacher' || user?.role === 'SuperAdmin') && (
                                        <Link
                                            to={user.role === 'Teacher' ? '/teacher' : '/admin'}
                                            onClick={() => setProfileOpen(false)}
                                            className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold bg-[var(--color-accent-soft)] text-[var(--color-primary)] border border-[var(--border-subtle)] hover:border-[var(--border-strong)] no-underline mb-2 transition-colors"
                                        >
                                            <Shield className="w-3.5 h-3.5 shrink-0" />
                                            <span>Switch to {user.role === 'Teacher' ? 'Teacher Portal' : 'Admin Console'}</span>
                                        </Link>
                                    )}

                                    <div className="flex flex-col gap-0.5">
                                        {[
                                            { to: '/student/profile', Icon: User, label: 'Student Profile' },
                                            { to: '/student/progress', Icon: TrendingUp, label: 'My Progress & Grades' },
                                            { to: '/student/exams', Icon: Award, label: 'Exams' },
                                            { to: '/student/submissions', Icon: CheckSquare, label: 'Exam Submissions' },
                                        ].map((item) => (
                                            <Link
                                                key={item.to}
                                                to={item.to}
                                                onClick={() => setProfileOpen(false)}
                                                className="flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-medium text-[var(--text-body)] hover:bg-[var(--bg-surface)] hover:text-[var(--text-heading)] no-underline transition-colors"
                                            >
                                                <item.Icon className="w-4 h-4 text-[var(--text-muted)] shrink-0" />
                                                <span>{item.label}</span>
                                            </Link>
                                        ))}
                                        <div className="border-t border-[var(--border-subtle)] mt-1.5 pt-1.5">
                                            <button
                                                type="button"
                                                onClick={handleLogout}
                                                className="w-full flex items-center gap-2.5 px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 bg-transparent border-0 cursor-pointer transition-colors"
                                            >
                                                <LogOut className="w-4 h-4 shrink-0" />
                                                <span>Sign Out</span>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            )}
                        </div>

                        {/* Mobile Menu Toggle */}
                        <div className="lg:hidden flex items-center">
                            <button
                                type="button"
                                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                                aria-label="Toggle Navigation Menu"
                                className="p-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-heading)] hover:bg-[var(--color-accent-soft)] cursor-pointer transition-colors"
                            >
                                {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Navigation Drawer */}
                {mobileMenuOpen && (
                    <>
                        <div
                            className="lg:hidden fixed inset-0 top-16 bg-black/40 backdrop-blur-[2px] z-40"
                            onClick={() => setMobileMenuOpen(false)}
                        />
                        <div className="lg:hidden absolute left-0 right-0 top-full bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)] shadow-xl px-4 py-3 flex flex-col gap-1 z-50 animate-fadeIn">
                            {navLinks.map((link) => {
                                const active = isActive(link);
                                const Icon = link.icon;
                                return (
                                    <Link
                                        key={link.to}
                                        to={link.to}
                                        onClick={() => setMobileMenuOpen(false)}
                                        className={`flex items-center gap-2.5 px-3.5 py-2.5 rounded-xl text-sm font-medium no-underline transition-colors ${
                                            active
                                                ? 'bg-[var(--bg-surface)] text-[var(--color-primary)] font-semibold border border-[var(--border-subtle)]'
                                                : 'text-[var(--text-secondary)] hover:bg-[var(--color-accent-soft)] hover:text-[var(--text-heading)]'
                                        }`}
                                    >
                                        <Icon className="w-4 h-4 shrink-0" />
                                        <span>{link.label}</span>
                                    </Link>
                                );
                            })}
                            <Link
                                to="/student/exams"
                                onClick={() => setMobileMenuOpen(false)}
                                className="sm:hidden mt-2 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold bg-[var(--color-primary)] text-[var(--color-primary-text)] no-underline"
                            >
                                <Award className="w-4 h-4 shrink-0" />
                                <span>Go to Exams</span>
                            </Link>
                        </div>
                    </>
                )}
            </div>
        </header>
    );
};

export default LMSNavbar;
