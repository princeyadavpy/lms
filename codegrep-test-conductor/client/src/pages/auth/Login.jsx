import React, { useState, useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { COMPANY_LOGO_URL as companyLogo } from '../../utils/supabase/client';
import ThemeToggle from '../../components/ui/ThemeToggle';
import { Mail, Lock, Eye, EyeOff, ArrowRight, GraduationCap } from 'lucide-react';

const Login = () => {
    const { login } = useContext(AuthContext);
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await login(email.trim(), password);
            if (res.user.role === 'Admin') navigate('/admin');
            else if (res.user.role === 'Teacher') navigate('/teacher');
            else navigate('/student');
        } catch (err) {
            setError(err.response?.data?.msg || 'Invalid email or password.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex flex-col bg-[var(--bg-page)] text-[var(--text-body)] relative overflow-hidden font-sans transition-colors duration-200">
            {/* Subtle Trainers Hive-inspired ambient glow */}
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-[var(--color-accent)]/20 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[var(--color-secondary)]/15 rounded-full blur-3xl pointer-events-none translate-y-1/2" />

            {/* Sticky Glass Header with Theme Switcher */}
            <header className="sticky top-0 w-full h-16 bg-[var(--bg-header)] backdrop-blur-md border-b border-[var(--border-subtle)] px-4 sm:px-5 lg:px-12 flex items-center justify-between z-20 transition-colors">
                <Link to="/login" className="flex items-center gap-2.5 no-underline group">
                    <img src={companyLogo} alt="HiGen Labs" className="h-8 w-auto object-contain shrink-0 transition-transform group-hover:scale-105" />
                    <div className="flex flex-col">
                        <span className="text-base sm:text-lg font-extrabold tracking-tight text-[var(--text-heading)] leading-none" style={{ fontFamily: 'var(--font-heading)' }}>
                            HiGen Labs
                        </span>
                        <span className="text-[10px] font-semibold tracking-wider text-[var(--text-muted)] uppercase mt-0.5">
                            LMS &amp; Assessment
                        </span>
                    </div>
                </Link>

                <div className="flex items-center gap-2.5">
                    <ThemeToggle />
                    <span className="hidden sm:inline-block text-xs font-medium text-[var(--text-muted)]">Need an account?</span>
                    <Link
                        to="/register"
                        className="text-xs font-semibold px-4 py-2 rounded-full border border-[var(--border-subtle)] text-[var(--text-heading)] bg-[var(--bg-elevated)] hover:bg-[var(--color-accent-soft)] hover:border-[var(--border-strong)] no-underline transition-all shadow-2xs"
                    >
                        Register
                    </Link>
                </div>
            </header>

            {/* Main Login Card */}
            <main className="flex-1 flex items-center justify-center p-4 sm:p-6 z-10 my-auto">
                <div className="w-full max-w-[440px] bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-subtle)] shadow-[var(--shadow-card)] p-4 sm:p-10 relative animate-fadeInUp">
                    <div className="flex justify-center mb-5">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--color-primary)] text-xs font-bold">
                            <GraduationCap className="w-3.5 h-3.5" />
                            <span>HiGen Labs Learning Portal</span>
                        </div>
                    </div>

                    <div className="text-center mb-4">
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-heading)] tracking-tight mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                            Welcome Back
                        </h1>
                        <p className="text-sm font-medium text-[var(--text-muted)] m-0">
                            Sign in to access your courses, labs, and assessments
                        </p>
                    </div>

                    {error && (
                        <div className="mb-5 p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-center gap-2.5 animate-fadeIn">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        <div>
                            <label htmlFor="login-email" className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] mb-1.5">
                                Email Address
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[var(--text-muted)]">
                                    <Mail className="w-4 h-4" />
                                </div>
                                <input
                                    id="login-email"
                                    type="email"
                                    required
                                    placeholder="student@institution.edu"
                                    value={email}
                                    onChange={e => setEmail(e.target.value)}
                                    className="w-full pl-10 pr-4 py-3 bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl text-[var(--text-heading)] text-sm font-medium placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--color-primary)] focus:ring-3 focus:ring-[var(--color-accent-soft)] transition-all"
                                />
                            </div>
                        </div>

                        <div>
                            <label htmlFor="login-password" className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] mb-1.5">
                                Password
                            </label>
                            <div className="relative">
                                <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[var(--text-muted)]">
                                    <Lock className="w-4 h-4" />
                                </div>
                                <input
                                    id="login-password"
                                    type={showPassword ? 'text' : 'password'}
                                    required
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={e => setPassword(e.target.value)}
                                    className="w-full pl-10 pr-11 py-3 bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl text-[var(--text-heading)] text-sm font-medium placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--color-primary)] focus:ring-3 focus:ring-[var(--color-accent-soft)] transition-all"
                                />
                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-[var(--text-muted)] hover:text-[var(--text-heading)] transition-colors bg-transparent border-0 cursor-pointer"
                                    aria-label={showPassword ? 'Hide password' : 'Show password'}
                                >
                                    {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                                </button>
                            </div>
                        </div>

                        <button
                            id="login-submit"
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 px-4 mt-2 rounded-xl font-bold text-sm bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] disabled:opacity-60 transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 cursor-pointer border-0"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                            ) : (
                                <>
                                    <span>Sign In to LMS</span>
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>

                    {/* Divider */}
                    <div className="flex items-center gap-3 my-6">
                        <div className="flex-1 h-px bg-[var(--border-subtle)]" />
                        <span className="text-[11px] font-semibold text-[var(--text-muted)] uppercase tracking-wider">or</span>
                        <div className="flex-1 h-px bg-[var(--border-subtle)]" />
                    </div>

                    {/* Google OAuth Button */}
                    <a
                        href={`${import.meta.env.VITE_API_URL}/auth/google`}
                        className="w-full py-3 px-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)] hover:bg-[var(--color-accent-soft)] hover:border-[var(--border-strong)] text-[var(--text-heading)] text-sm font-bold flex items-center justify-center gap-3 no-underline transition-all shadow-2xs"
                    >
                        <svg className="w-4 h-4" viewBox="0 0 24 24">
                            <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                            <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                            <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z" />
                            <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                        </svg>
                        <span>Continue with Google</span>
                    </a>

                    <div className="mt-4 pt-5 border-t border-[var(--border-subtle)] text-center">
                        <p className="text-xs text-[var(--text-muted)] font-medium m-0">
                            New student?{' '}
                            <Link to="/register" className="font-bold text-[var(--color-primary)] hover:underline no-underline">
                                Create an account
                            </Link>
                        </p>
                    </div>
                </div>
            </main>

            <footer className="w-full py-4 text-center text-xs text-[var(--text-muted)] font-medium z-10">
                © {new Date().getFullYear()} HiGen Labs. All rights reserved.
            </footer>
        </div>
    );
};

export default Login;
