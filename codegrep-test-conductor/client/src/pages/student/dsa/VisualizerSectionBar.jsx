import React, { createContext, useContext } from 'react';
import { Layers } from 'lucide-react';

export const DsaVisualizerContext = createContext(null);

export function useDsaVisualizerTopic() {
    return useContext(DsaVisualizerContext);
}

/**
 * Compact, aligned section navigation bar shared across DSA visualizers.
 * Matches Light Mode (#1E5E5E active pill) and Dark Mode (#56C7BA active pill).
 */
export default function VisualizerSectionBar({
    moduleLabel,
    sections,
    activeSection,
    onSelectSection,
    showAllSections = false,
    onToggleShowAll,
}) {
    const ctx = useDsaVisualizerTopic();
    const resolvedLabel = ctx?.moduleNumber && ctx?.lessonOrder
        ? `Module ${ctx.moduleNumber}.${ctx.lessonOrder}`
        : moduleLabel;

    return (
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
            <div className="flex flex-wrap items-center gap-1.5 min-w-0">
                <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-[#1E5E5E] dark:text-[#5CE1D2] bg-[#EAF2F3] dark:bg-[#153139] px-2 py-1 rounded-lg border border-[#CFE0E2] dark:border-[#25525C] shrink-0">
                    {resolvedLabel}
                </span>

                <div className="flex flex-wrap items-center gap-1 bg-[var(--bg-surface)] p-1 rounded-lg border border-[var(--border-subtle)]">
                    {sections.map((sec) => {
                        const Icon = sec.icon;
                        const isCurrent = !showAllSections && activeSection === sec.id;
                        return (
                            <button
                                key={sec.id}
                                type="button"
                                title={sec.subtitle}
                                onClick={() => onSelectSection(sec.id)}
                                className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                                    isCurrent
                                        ? 'bg-[#1E5E5E] text-white dark:bg-[#56C7BA] dark:text-[#0A2225] shadow-2xs'
                                        : 'text-[var(--text-body)] hover:text-[var(--text-heading)] hover:bg-[var(--bg-elevated)]'
                                }`}
                            >
                                {Icon && <Icon size={13} className="shrink-0" />}
                                <span>{sec.id}. {sec.title}</span>
                            </button>
                        );
                    })}
                </div>
            </div>

            {onToggleShowAll && (
                <button
                    type="button"
                    onClick={onToggleShowAll}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-[11px] font-semibold border transition-all cursor-pointer shrink-0 ${
                        showAllSections
                            ? 'bg-[#1E5E5E] text-white border-[#1E5E5E] dark:bg-[#56C7BA] dark:text-[#0A2225] dark:border-[#56C7BA]'
                            : 'bg-[var(--bg-surface)] text-[var(--text-heading)] border-[var(--border-subtle)] hover:bg-[var(--bg-elevated)]'
                    }`}
                >
                    <Layers size={12} />
                    <span>{showAllSections ? 'Focused (1)' : `All (${sections.length})`}</span>
                </button>
            )}
        </div>
    );
}
