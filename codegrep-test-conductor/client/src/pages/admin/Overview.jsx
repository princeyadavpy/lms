import React, { useEffect, useState } from 'react';
import api from '../../api/axios';
import ScrollReveal from '../../components/ui/ScrollReveal';
import {
    Users,
    FileCheck2,
    TrendingUp,
    Clock,
    CheckCircle2,
    XCircle,
    AlertCircle,
    Activity
} from 'lucide-react';

const statusConfig = {
    green: {
        badgeClass: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
        avatarBg: 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30',
        icon: CheckCircle2
    },
    red: {
        badgeClass: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/30',
        avatarBg: 'bg-rose-500/15 text-rose-700 dark:text-rose-300 border border-rose-500/30',
        icon: XCircle
    },
    orange: {
        badgeClass: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30',
        avatarBg: 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30',
        icon: AlertCircle
    },
    blue: {
        badgeClass: 'bg-[var(--color-accent-soft)] text-[var(--color-primary)] border-[var(--border-subtle)]',
        avatarBg: 'bg-[var(--color-accent-soft)] text-[var(--color-primary)] border border-[var(--border-subtle)]',
        icon: Activity
    },
    default: {
        badgeClass: 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]',
        avatarBg: 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)]',
        icon: Activity
    }
};

const Overview = () => {
    const [stats, setStats] = useState({ totalUsers: 0, activeTests: 0, passRate: 0, activity: [] });
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchStats = async () => {
            try {
                const res = await api.get('/admin/dashboard');
                if (res.data.success) setStats(res.data.data);
            } catch (err) {
                console.error('Failed to fetch admin stats', err);
            } finally {
                setLoading(false);
            }
        };
        fetchStats();
    }, []);

    const statCards = [
        { label: 'Total Users', value: stats.totalUsers, icon: Users, badge: 'Platform wide' },
        { label: 'Active Tests', value: stats.activeTests, icon: FileCheck2, badge: 'Live & Published' },
        { label: 'Pass Rate', value: `${stats.passRate}%`, icon: TrendingUp, badge: 'Historical avg' },
    ];

    if (loading) {
        return (
            <div className="flex items-center justify-center h-64">
                <div className="hl-spinner w-8 h-8" />
            </div>
        );
    }

    return (
        <div className="space-y-4 pb-6">
            {/* Banner */}
            <div className="rounded-2xl p-4 sm:p-5 relative overflow-hidden bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] animate-fadeInUp">
                <div
                    className="absolute right-0 top-0 w-80 h-80 pointer-events-none rounded-full blur-3xl opacity-45"
                    style={{ background: 'radial-gradient(circle, var(--color-accent) 0%, transparent 70%)' }}
                />

                <div className="relative z-10 max-w-2xl">
                    <div className="inline-flex items-center gap-2 mb-3.5 px-3 py-1 rounded-full text-xs font-bold bg-[var(--bg-elevated)] text-[var(--color-primary)] border border-[var(--border-subtle)]">
                        <span className="w-2 h-2 rounded-full bg-[var(--color-primary)] animate-pulse" />
                        <span>Admin Console</span>
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-extrabold text-[var(--text-heading)] tracking-tight mb-2 m-0">
                        System Overview
                    </h2>
                    <p className="text-sm font-medium text-[var(--text-muted)] leading-relaxed m-0">
                        Monitor platform health, multi-tenant institutions, assessment throughput, and student activity in real time.
                    </p>
                </div>
            </div>

            {/* Stat Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {statCards.map(({ label, value, icon: Icon, badge }) => (
                    <div
                        key={label}
                        className="rounded-2xl p-4 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-hover)] transition-all duration-200 flex items-center justify-between gap-3"
                    >
                        <div className="min-w-0">
                            <div className="flex items-center gap-2 mb-1.5">
                                <p className="text-xs font-bold uppercase tracking-wider text-[var(--text-muted)] m-0">{label}</p>
                                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full border bg-[var(--bg-elevated)] text-[var(--color-primary)] border-[var(--border-subtle)]">
                                    {badge}
                                </span>
                            </div>
                            <p className="text-3xl font-extrabold tracking-tight text-[var(--text-heading)] m-0">
                                {value}
                            </p>
                        </div>
                        <div className="w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 bg-[var(--color-accent-soft)] text-[var(--color-primary)] border border-[var(--border-subtle)]">
                            <Icon className="w-5 h-5" strokeWidth={1.8} />
                        </div>
                    </div>
                ))}
            </div>

            {/* Recent Activity Table */}
            <ScrollReveal>
                <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] overflow-hidden">
                    <div className="flex justify-between items-center px-6 py-4 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60">
                        <div className="flex items-center gap-2">
                            <Activity className="w-4 h-4 text-[var(--color-primary)]" />
                            <h3 className="font-bold text-base text-[var(--text-heading)] m-0">Recent Activity</h3>
                        </div>
                        <span className="text-xs font-semibold text-[var(--text-muted)]">Live platform events</span>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="hl-table">
                            <thead>
                                <tr>
                                    <th>User</th>
                                    <th>Action</th>
                                    <th>Date</th>
                                    <th className="text-right">Status</th>
                                </tr>
                            </thead>
                            <tbody>
                                {stats.activity.length === 0 ? (
                                    <tr>
                                        <td colSpan={4} className="text-center py-12 text-[var(--text-muted)] font-medium">
                                            No recent activity recorded yet.
                                        </td>
                                    </tr>
                                ) : (
                                    stats.activity.map((item, idx) => {
                                        const conf = statusConfig[item.statusColor] || statusConfig.default;
                                        return (
                                            <tr key={idx}>
                                                <td>
                                                    <div className="flex items-center gap-3">
                                                        <div className={`w-8 h-8 rounded-xl flex items-center justify-center text-xs font-extrabold shrink-0 ${conf.avatarBg}`}>
                                                            {item.userInitial}
                                                        </div>
                                                        <span className="font-bold text-[var(--text-heading)]">{item.userName}</span>
                                                    </div>
                                                </td>
                                                <td className="font-medium text-[var(--text-body)]">
                                                    {item.action}
                                                </td>
                                                <td className="text-xs text-[var(--text-muted)] font-medium" title={new Date(item.date).toLocaleString()}>
                                                    <div className="flex items-center gap-1.5">
                                                        <Clock className="w-3.5 h-3.5" />
                                                        <span>{item.timeAgo}</span>
                                                    </div>
                                                </td>
                                                <td className="text-right">
                                                    <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold border ${conf.badgeClass}`}>
                                                        {item.status}
                                                    </span>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </ScrollReveal>
        </div>
    );
};

export default Overview;
