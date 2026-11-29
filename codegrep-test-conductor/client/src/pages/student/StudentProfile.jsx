import React, { useContext } from 'react';
import { AuthContext } from '../../contexts/AuthContext';
import { User, Mail, Shield, Key, Building2, Layers } from 'lucide-react';

const StudentProfile = () => {
    const { user } = useContext(AuthContext);
    if (!user) return null;

    const initial = user.name?.charAt(0).toUpperCase() || 'S';

    const infoRows = [
        { label: 'Full Name', value: user.name, icon: User },
        { label: 'Email Address', value: user.email, icon: Mail },
        { label: 'Account Role', value: user.role, icon: Shield },
        { label: 'User ID', value: user.id || user._id, mono: true, icon: Key },
    ];

    const institutionName = user?.institutionId?.name || user?.orgId?.name || 'HiGen Labs';
    const batchName = user?.batchIds?.[0]?.name || 'Standard Batch';

    return (
        <div className="max-w-2xl mx-auto space-y-4 animate-fadeInUp pb-6">
            {/* Profile Header Card */}
            <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] overflow-hidden">
                <div
                    className="h-36 relative overflow-hidden bg-[#324E66] dark:bg-[#263B4D]"
                >
                    <div className="absolute inset-0 opacity-20 bg-[radial-gradient(#9DB6C9_1px,transparent_1px)] [background-size:16px_16px]" />
                    <div className="absolute -right-10 -bottom-10 w-44 h-44 rounded-full bg-[#9DB6C9]/20 blur-2xl pointer-events-none" />
                </div>

                <div className="px-6 sm:px-5 pb-7 pt-0 relative">
                    <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 -mt-12 mb-2">
                        <div className="flex items-end gap-4">
                            <div className="w-24 h-24 rounded-2xl flex items-center justify-center text-3xl font-extrabold shrink-0 bg-[var(--color-primary)] text-[var(--color-primary-text)] shadow-xl relative z-20 border-4 border-[var(--bg-surface)]">
                                {initial}
                            </div>
                            <div className="pb-1 relative z-20 min-w-0">
                                <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[var(--text-heading)] m-0 truncate">
                                    {user.name}
                                </h1>
                                <p className="text-xs sm:text-sm font-medium text-[var(--text-muted)] m-0 truncate">
                                    {user.email}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center gap-2 pb-1 relative z-20">
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-[var(--bg-elevated)] text-[var(--color-primary)] border border-[var(--border-subtle)]">
                                {user.role}
                            </span>
                            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 flex items-center gap-1.5">
                                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                                Active
                            </span>
                        </div>
                    </div>
                </div>
            </div>

            {/* Account Information */}
            <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] overflow-hidden">
                <div className="px-6 sm:px-5 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60">
                    <h2 className="font-bold text-sm text-[var(--text-heading)] m-0">Account Information</h2>
                </div>
                <div className="p-6 sm:p-5 space-y-3">
                    {infoRows.map((row, i) => {
                        const Icon = row.icon;
                        return (
                            <div key={i} className="flex items-center justify-between gap-4 py-2.5 border-b border-[var(--border-subtle)]">
                                <div className="flex items-center gap-3 text-xs sm:text-sm text-[var(--text-muted)] font-medium">
                                    <Icon className="w-4 h-4 shrink-0" />
                                    <span>{row.label}</span>
                                </div>
                                <span className={`text-xs sm:text-sm font-bold text-[var(--text-heading)] text-right truncate ${row.mono ? 'font-mono text-xs' : ''}`}>
                                    {row.value}
                                </span>
                            </div>
                        );
                    })}
                    <div className="flex items-center justify-between gap-4 py-2.5 border-b border-[var(--border-subtle)]">
                        <div className="flex items-center gap-3 text-xs sm:text-sm text-[var(--text-muted)] font-medium">
                            <Building2 className="w-4 h-4 shrink-0" />
                            <span>Institution</span>
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-[var(--color-primary)]">{institutionName}</span>
                    </div>
                    <div className="flex items-center justify-between gap-4 py-2.5">
                        <div className="flex items-center gap-3 text-xs sm:text-sm text-[var(--text-muted)] font-medium">
                            <Layers className="w-4 h-4 shrink-0" />
                            <span>Assigned Batch</span>
                        </div>
                        <span className="text-xs sm:text-sm font-bold text-[var(--color-secondary)]">{batchName}</span>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default StudentProfile;
