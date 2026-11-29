import React from 'react';
import { Building2 } from 'lucide-react';

/**
 * OrgBadge — Shows organization plan tier in nav/sidebar
 */
const planColors = {
    free: { cls: 'bg-[var(--bg-surface)] text-[var(--text-muted)] border-[var(--border-subtle)]', label: 'Free' },
    starter: { cls: 'bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border-emerald-500/25', label: 'Starter' },
    pro: { cls: 'bg-[var(--color-accent-soft)] text-[var(--color-primary)] border-[var(--border-subtle)]', label: 'Pro' },
    enterprise: { cls: 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/25', label: 'Enterprise' },
};

export default function OrgBadge({ plan = 'free', orgName = null }) {
    const cfg = planColors[plan] || planColors.free;

    return (
        <div className="flex flex-col gap-1.5 px-3.5 py-2.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)]">
            {orgName && (
                <span className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-heading)] truncate">
                    <Building2 className="w-3.5 h-3.5 text-[var(--color-primary)] shrink-0" />
                    <span className="truncate">{orgName}</span>
                </span>
            )}
            <span className={`inline-flex items-center w-fit px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider border ${cfg.cls}`}>
                {cfg.label}
            </span>
        </div>
    );
}
