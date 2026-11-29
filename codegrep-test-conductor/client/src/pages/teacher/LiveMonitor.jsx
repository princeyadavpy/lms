import React from 'react';
import { Eye, Activity } from 'lucide-react';

const LiveMonitor = () => (
    <div className="rounded-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] overflow-hidden min-h-[500px] flex flex-col animate-fadeInUp">
        <div className="p-6 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60">
            <h2 className="text-xl font-extrabold text-[var(--text-heading)] m-0 flex items-center gap-2.5">
                <Eye className="w-5 h-5 text-[var(--color-primary)]" />
                <span>Live Monitor</span>
            </h2>
            <p className="text-xs text-[var(--text-muted)] font-medium mt-1 m-0">Real-time invigilation of active exam sessions</p>
        </div>
        <div className="flex-1 flex flex-col items-center justify-center text-center p-10">
            <div className="w-16 h-16 bg-[var(--color-accent-soft)] border border-[var(--border-subtle)] rounded-2xl flex items-center justify-center mx-auto mb-5 text-[var(--color-primary)]">
                <Eye className="w-8 h-8" />
            </div>
            <h3 className="text-lg font-extrabold text-[var(--text-heading)] mb-2 m-0">Real-Time Proctoring Panel</h3>
            <p className="text-[var(--text-muted)] text-sm font-medium max-w-md leading-relaxed">
                The live monitor displays active students, tab-switch alerts, submission timelines, and suspicious behavior logs in real time via Socket.io.
            </p>
            <div className="mt-6 inline-flex items-center gap-2 bg-[var(--bg-elevated)] border border-[var(--border-subtle)] px-4 py-2.5 rounded-full">
                <Activity className="w-4 h-4 text-[var(--color-primary)] animate-pulse" />
                <span className="text-xs text-[var(--color-primary)] font-bold">Real-Time WebSocket Invigilation Channel</span>
            </div>
        </div>
    </div>
);

export default LiveMonitor;
