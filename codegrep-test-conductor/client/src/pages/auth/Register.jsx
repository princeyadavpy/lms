import React, { useState, useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { useNavigate, Link } from 'react-router-dom';
import { COMPANY_LOGO_URL as companyLogo } from '../../utils/supabase/client';
import ThemeToggle from '../../components/ui/ThemeToggle';
import { User, Mail, Lock, ArrowRight, GraduationCap } from 'lucide-react';

const Register = () => {
    const { register } = useContext(AuthContext);
    const navigate = useNavigate();
    const [form, setForm] = useState({ name: '', email: '', password: '', confirmPassword: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        if (form.password !== form.confirmPassword) return setError('Passwords do not match.');
        if (form.password.length < 6) return setError('Password must be at least 6 characters.');
        setLoading(true);
        try {
            await register(form.name.trim(), form.email.trim(), form.password);
            navigate('/student');
        } catch (err) {
            setError(err.response?.data?.msg || 'Registration failed. Please try again.');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen w-full flex flex-col bg-[var(--bg-page)] text-[var(--text-body)] relative overflow-hidden font-sans transition-colors duration-200">
            <div className="absolute top-0 right-1/4 w-96 h-96 bg-[var(--color-accent)]/20 rounded-full blur-3xl pointer-events-none -translate-y-1/2" />
            <div className="absolute bottom-0 left-1/4 w-96 h-96 bg-[var(--color-secondary)]/15 rounded-full blur-3xl pointer-events-none translate-y-1/2" />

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
                    <span className="hidden sm:inline-block text-xs font-medium text-[var(--text-muted)]">Already have an account?</span>
                    <Link
                        to="/login"
                        className="text-xs font-semibold px-4 py-2 rounded-full border border-[var(--border-subtle)] text-[var(--text-heading)] bg-[var(--bg-elevated)] hover:bg-[var(--color-accent-soft)] hover:border-[var(--border-strong)] no-underline transition-all shadow-2xs"
                    >
                        Sign In
                    </Link>
                </div>
            </header>

            <main className="flex-1 flex items-center justify-center p-4 sm:p-6 z-10 my-auto">
                <div className="w-full max-w-[460px] bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-subtle)] shadow-[var(--shadow-card)] p-4 sm:p-10 relative animate-fadeInUp">
                    <div className="flex justify-center mb-5">
                        <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--color-primary)] text-xs font-bold">
                            <GraduationCap className="w-3.5 h-3.5" />
                            <span>Student Registration</span>
                        </div>
                    </div>

                    <div className="text-center mb-4">
                        <h1 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-heading)] tracking-tight mb-2" style={{ fontFamily: 'var(--font-heading)' }}>
                            Create Your Account
                        </h1>
                        <p className="text-sm font-medium text-[var(--text-muted)] m-0">
                            Join HiGen Labs to start your courses &amp; assessments
                        </p>
                    </div>

                    {error && (
                        <div className="mb-5 p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs font-semibold flex items-center gap-2.5">
                            <span className="w-1.5 h-1.5 rounded-full bg-rose-500 shrink-0" />
                            <span>{error}</span>
                        </div>
                    )}

                    <form onSubmit={handleSubmit} className="space-y-4">
                        {[
                            { label: 'Full Name', name: 'name', type: 'text', placeholder: 'Your full name', Icon: User },
                            { label: 'Email Address', name: 'email', type: 'email', placeholder: 'student@institution.edu', Icon: Mail },
                            { label: 'Password', name: 'password', type: 'password', placeholder: 'At least 6 characters', Icon: Lock },
                            { label: 'Confirm Password', name: 'confirmPassword', type: 'password', placeholder: 'Repeat your password', Icon: Lock },
                        ].map(({ label, name, type, placeholder, Icon }) => (
                            <div key={name}>
                                <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] mb-1.5">
                                    {label}
                                </label>
                                <div className="relative">
                                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-[var(--text-muted)]">
                                        <Icon className="w-4 h-4" />
                                    </div>
                                    <input
                                        name={name}
                                        type={type}
                                        required
                                        placeholder={placeholder}
                                        value={form[name]}
                                        onChange={handleChange}
                                        className="w-full pl-10 pr-4 py-3 bg-[var(--bg-input)] border border-[var(--border-subtle)] rounded-xl text-[var(--text-heading)] text-sm font-medium placeholder:text-[var(--text-muted)]/60 focus:outline-none focus:border-[var(--color-primary)] focus:ring-3 focus:ring-[var(--color-accent-soft)] transition-all"
                                    />
                                </div>
                            </div>
                        ))}

                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full py-3.5 px-4 mt-2 rounded-xl font-bold text-sm bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] disabled:opacity-60 transition-all shadow-sm hover:shadow-md flex items-center justify-center gap-2 cursor-pointer border-0"
                        >
                            {loading ? (
                                <div className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin" />
                            ) : (
                                <>
                                    <span>Complete Registration</span>
                                    <ArrowRight className="w-4 h-4" />
                                </>
                            )}
                        </button>
                    </form>

                    <div className="mt-4 pt-5 border-t border-[var(--border-subtle)] text-center">
                        <p className="text-xs text-[var(--text-muted)] font-medium m-0">
                            Already enrolled?{' '}
                            <Link to="/login" className="font-bold text-[var(--color-primary)] hover:underline no-underline">
                                Sign In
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

export default Register;
