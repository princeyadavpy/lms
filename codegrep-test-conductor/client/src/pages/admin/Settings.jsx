import React, { useState, useEffect } from 'react';
import { Settings as SettingsIcon, Save, ShieldAlert, Cpu } from 'lucide-react';

const Settings = () => {
    const [loading, setLoading] = useState(true);
    const [saved, setSaved] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => setLoading(false), 200);
        return () => clearTimeout(timer);
    }, []);

    const handleSave = () => {
        setSaved(true);
        setTimeout(() => setSaved(false), 2500);
    };

    return (
        <div className="space-y-4 pb-6 max-w-4xl">
            {/* Header */}
            <div className="rounded-3xl p-6 bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 animate-fadeInUp">
                <div>
                    <h1 className="text-2xl font-extrabold text-[var(--text-heading)] tracking-tight flex items-center gap-2.5 m-0">
                        <SettingsIcon className="w-6 h-6 text-[var(--color-primary)]" />
                        <span>Platform Settings &amp; Policies</span>
                    </h1>
                    <p className="text-xs text-[var(--text-muted)] font-medium mt-1 m-0">
                        Configure global proctoring policies, Judge0 compiler options, and tenant controls.
                    </p>
                </div>
                <button
                    type="button"
                    onClick={handleSave}
                    className="th-btn-primary w-fit"
                >
                    <Save className="w-4 h-4" />
                    <span>{saved ? 'Saved Successfully!' : 'Save Changes'}</span>
                </button>
            </div>

            {loading ? (
                <div className="flex items-center justify-center h-64 bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-subtle)]">
                    <div className="hl-spinner w-8 h-8" />
                </div>
            ) : (
                <div className="space-y-5">
                    {/* Proctoring Settings Card */}
                    <div className="bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-subtle)] shadow-[var(--shadow-card)] p-6">
                        <div className="flex items-center gap-3 pb-4 border-b border-[var(--border-subtle)] mb-5">
                            <div className="w-10 h-10 rounded-xl bg-[var(--bg-elevated)] text-[var(--color-primary)] flex items-center justify-center border border-[var(--border-subtle)]">
                                <ShieldAlert className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-[var(--text-heading)] m-0">Anti-Cheat &amp; Proctoring Engine</h3>
                                <p className="text-xs text-[var(--text-muted)] m-0">Configure sensitivity thresholds for browser lockdown and webcam monitors</p>
                            </div>
                        </div>

                        <div className="space-y-4 text-sm">
                            {[
                                {
                                    title: 'Fullscreen Enforcement',
                                    desc: 'Auto-submit exam if student exits fullscreen more than 3 times'
                                },
                                {
                                    title: 'Tab Switch & Focus Detection',
                                    desc: 'Track timestamped window blur events in proctoring report'
                                },
                                {
                                    title: 'Copy / Paste Protection',
                                    desc: 'Block clipboard actions inside the Monaco code editor'
                                }
                            ].map((item, idx) => (
                                <div key={item.title} className={`flex items-center justify-between gap-4 py-2.5 ${idx < 2 ? 'border-b border-[var(--border-subtle)]' : ''}`}>
                                    <div>
                                        <p className="font-bold text-[var(--text-heading)] m-0">{item.title}</p>
                                        <p className="text-xs text-[var(--text-muted)] m-0 mt-0.5">{item.desc}</p>
                                    </div>
                                    <input type="checkbox" defaultChecked className="w-4 h-4 accent-[var(--color-primary)] rounded cursor-pointer shrink-0" />
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Compiler & Sandbox Settings */}
                    <div className="bg-[var(--bg-surface)] rounded-3xl border border-[var(--border-subtle)] shadow-[var(--shadow-card)] p-6">
                        <div className="flex items-center gap-3 pb-4 border-b border-[var(--border-subtle)] mb-5">
                            <div className="w-10 h-10 rounded-xl bg-[var(--bg-elevated)] text-[var(--color-primary)] flex items-center justify-center border border-[var(--border-subtle)]">
                                <Cpu className="w-5 h-5" />
                            </div>
                            <div>
                                <h3 className="text-base font-bold text-[var(--text-heading)] m-0">Code Execution Sandbox (Judge0)</h3>
                                <p className="text-xs text-[var(--text-muted)] m-0">Configure CPU execution time limits and memory thresholds</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                            <div>
                                <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] mb-1.5">
                                    Max Execution Timeout (Seconds)
                                </label>
                                <input type="number" defaultValue={5} className="th-input" />
                            </div>
                            <div>
                                <label className="block text-[11px] font-bold uppercase tracking-wider text-[var(--text-heading)] mb-1.5">
                                    Memory Limit (MB)
                                </label>
                                <input type="number" defaultValue={256} className="th-input" />
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Settings;
