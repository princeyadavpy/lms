import { useState } from 'react';
import { Shield, AlertTriangle, CheckCircle2, X } from 'lucide-react';

/**
 * HiGen Labs — L1 Proctoring Overlay
 * Shows pre-exam checklist and real-time violation warnings during exam
 */

export function ProctoringConsentModal({ proctorLevel = 1, onAccept }) {
    const [accepted, setAccepted] = useState(false);

    const rules = [
        'Fullscreen mode will be enforced throughout the exam',
        'Copy, cut, and paste are disabled in the exam window',
        'Switching tabs or windows will be recorded and may disqualify you',
        'Right-click is disabled during the exam',
        'Opening DevTools or other browser extensions is not allowed',
        ...(proctorLevel >= 2 ? ['Webcam monitoring will be active during the exam'] : [])
    ];

    return (
        <div className="fixed inset-0 z-[9999] bg-black/75 backdrop-blur-md flex items-center justify-center p-4 animate-fadeIn">
            <div className="w-full max-w-[480px] rounded-3xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] p-4 sm:p-5 shadow-2xl space-y-5 text-[var(--text-body)]">
                <div className="text-center space-y-2">
                    <div className="w-12 h-12 rounded-2xl bg-[var(--color-accent-soft)] border border-[var(--border-subtle)] text-[var(--color-primary)] flex items-center justify-center mx-auto">
                        <Shield className="w-6 h-6" />
                    </div>
                    <h2 className="text-xl font-extrabold text-[var(--text-heading)] m-0" style={{ fontFamily: 'var(--font-heading)' }}>
                        Proctored Exam
                    </h2>
                    <p className="text-xs text-[var(--text-muted)] m-0">
                        Please review the exam integrity rules carefully before proceeding
                    </p>
                </div>

                <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-4 space-y-2.5">
                    {rules.map((rule, i) => (
                        <div key={i} className="flex items-start gap-2.5 text-xs text-[var(--text-body)] leading-relaxed">
                            <CheckCircle2 className="w-4 h-4 text-[var(--color-primary)] shrink-0 mt-0.5" />
                            <span>{rule}</span>
                        </div>
                    ))}
                </div>

                <div className="flex justify-center">
                    <span className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[11px] font-bold bg-[var(--color-accent-soft)] text-[var(--color-primary)] border border-[var(--border-subtle)]">
                        Proctoring Level {proctorLevel} Active
                    </span>
                </div>

                <label className="flex items-start gap-2.5 cursor-pointer select-none">
                    <input
                        type="checkbox"
                        checked={accepted}
                        onChange={e => setAccepted(e.target.checked)}
                        className="mt-0.5 w-4 h-4 accent-[var(--color-primary)] cursor-pointer"
                    />
                    <span className="text-xs text-[var(--text-body)] leading-snug">
                        I understand the rules and agree to be monitored during this exam
                    </span>
                </label>

                <button
                    type="button"
                    onClick={onAccept}
                    disabled={!accepted}
                    className="w-full py-3 rounded-xl text-xs font-bold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] disabled:opacity-40 disabled:cursor-not-allowed transition-all cursor-pointer shadow-sm"
                >
                    Enter Fullscreen &amp; Start Exam →
                </button>
            </div>
        </div>
    );
}

export function ViolationToast({ message, onDismiss }) {
    if (!message) return null;
    return (
        <div className="fixed top-4 right-4 z-[9998] flex items-center gap-3 px-4 py-3 rounded-2xl bg-rose-600 text-white shadow-xl border border-rose-400/40 max-w-sm animate-fadeInUp">
            <AlertTriangle className="w-5 h-5 shrink-0" />
            <div className="flex-1 min-w-0">
                <div className="text-xs font-bold">Proctoring Alert</div>
                <div className="text-[11px] opacity-95 truncate">{message}</div>
            </div>
            <button
                type="button"
                onClick={onDismiss}
                className="p-1 rounded-full hover:bg-white/15 bg-transparent border-0 text-white cursor-pointer"
                aria-label="Dismiss alert"
            >
                <X className="w-4 h-4" />
            </button>
        </div>
    );
}

export function ProctorStatusBar({ tabSwitches, maxSwitches = 3 }) {
    const remaining = Math.max(0, maxSwitches - tabSwitches);
    return (
        <div className="flex items-center gap-4 px-3.5 py-1.5 rounded-xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] text-xs">
            <div className="flex items-center gap-1.5 text-[var(--text-muted)] font-semibold">
                <Shield className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                <span>Proctored</span>
            </div>
            <span className={`font-bold ${
                tabSwitches > 0
                    ? (tabSwitches >= maxSwitches - 1 ? 'text-rose-600 dark:text-rose-400' : 'text-amber-600 dark:text-amber-400')
                    : 'text-emerald-600 dark:text-emerald-400'
            }`}>
                Tab Switches: {tabSwitches}/{maxSwitches}
            </span>
            {remaining <= 1 && (
                <span className="text-rose-600 dark:text-rose-400 font-bold text-[11px]">
                    {remaining === 0 ? 'AUTO-SUBMIT IMMINENT' : '1 switch remaining!'}
                </span>
            )}
        </div>
    );
}

export function ProctoringReport({ proctorLog }) {
    if (!proctorLog) return null;
    const risk = proctorLog.riskLevel || 'Low';
    const riskCls = {
        Low: 'text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border-emerald-500/25',
        Medium: 'text-amber-700 dark:text-amber-300 bg-amber-500/10 border-amber-500/25',
        High: 'text-rose-700 dark:text-rose-300 bg-rose-500/10 border-rose-500/25',
    }[risk] || 'text-[var(--text-heading)] bg-[var(--bg-surface)] border-[var(--border-subtle)]';

    return (
        <div className="rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold text-[var(--text-heading)]">Proctoring Report</span>
                <span className={`px-3 py-0.5 rounded-full text-xs font-bold border ${riskCls}`}>
                    {risk} Risk
                </span>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {[
                    { label: 'Tab Switches', val: proctorLog.tabSwitches || 0 },
                    { label: 'Fullscreen Exits', val: proctorLog.fullscreenExits || 0 },
                    { label: 'Copy Attempts', val: proctorLog.copyAttempts || 0 },
                    { label: 'DevTools Opened', val: proctorLog.devToolsDetected || 0 },
                ].map((item) => (
                    <div key={item.label} className="p-3 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-center">
                        <div className="text-lg font-extrabold text-[var(--text-heading)]">{item.val}</div>
                        <div className="text-[11px] font-medium text-[var(--text-muted)]">{item.label}</div>
                    </div>
                ))}
            </div>
        </div>
    );
}
