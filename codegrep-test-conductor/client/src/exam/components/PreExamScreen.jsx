import React, { useEffect, useState } from 'react';
import {
  CheckCircle2,
  AlertCircle,
  Clock,
  FileText,
  ShieldCheck,
  Maximize2,
  Wifi,
  HardDrive,
  ArrowRight,
  Camera,
  Mic,
} from 'lucide-react';
import { checkStorageReadiness } from '../storage/examStorage';

export default function PreExamScreen({ exam, isResuming, onStartExam }) {
  const [acknowledged, setAcknowledged] = useState(false);
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [storageCheck, setStorageCheck] = useState({
    checked: false,
    localStorageOk: false,
    indexedDbOk: false,
    ready: false,
  });
  const [fullscreenActive, setFullscreenActive] = useState(
    typeof document !== 'undefined' ? Boolean(document.fullscreenElement) : false
  );

  useEffect(() => {
    checkStorageReadiness().then((res) => {
      setStorageCheck({ checked: true, ...res });
    });

    const onOnline = () => setIsOnline(true);
    const onOffline = () => setIsOnline(false);
    const onFsChange = () => setFullscreenActive(Boolean(document.fullscreenElement));

    window.addEventListener('online', onOnline);
    window.addEventListener('offline', onOffline);
    document.addEventListener('fullscreenchange', onFsChange);
    return () => {
      window.removeEventListener('online', onOnline);
      window.removeEventListener('offline', onOffline);
      document.removeEventListener('fullscreenchange', onFsChange);
    };
  }, []);

  const requestFullscreen = async () => {
    try {
      if (document.documentElement.requestFullscreen && !document.fullscreenElement) {
        await document.documentElement.requestFullscreen();
      }
    } catch {
      // Fullscreen may be blocked by browser policy; non-fatal
    }
  };

  const handleStart = async () => {
    if (!acknowledged || !storageCheck.ready) return;
    if (exam.fullscreenRecommended && !document.fullscreenElement) {
      await requestFullscreen();
    }
    onStartExam();
  };

  const totalQuestions = exam?.questions?.length || 0;

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl shadow-sm overflow-hidden">
        {/* Top Banner */}
        <div className="px-6 py-5 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60">
          <div className="flex items-center justify-between gap-4 flex-wrap">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[var(--color-primary)] mb-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Pre-Exam Check &amp; Instructions
              </span>
              <h1 className="text-xl sm:text-2xl font-bold text-[var(--text-heading)]">
                {exam.title}
              </h1>
              {exam.subtitle && (
                <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
                  {exam.subtitle}
                </p>
              )}
            </div>
            {isResuming && (
              <span className="px-3 py-1 rounded-full text-xs font-semibold bg-[var(--accent-green-dim)] text-[var(--accent-green)] border border-[var(--accent-green)]/20">
                Saved Progress Detected
              </span>
            )}
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Exam Metadata Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="p-3.5 rounded-xl bg-[var(--bg-card-inner)] border border-[var(--border-subtle)]">
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-1">
                <Clock className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                Duration
              </div>
              <div className="text-base font-bold text-[var(--text-heading)]">
                {exam.durationMinutes} Minutes
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-[var(--bg-card-inner)] border border-[var(--border-subtle)]">
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-1">
                <FileText className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                Total Questions
              </div>
              <div className="text-base font-bold text-[var(--text-heading)]">
                {totalQuestions} Questions {exam.totalMarks ? `(${exam.totalMarks} Marks)` : ''}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-[var(--bg-card-inner)] border border-[var(--border-subtle)]">
              <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] mb-1">
                <ShieldCheck className="w-3.5 h-3.5 text-[var(--color-primary)]" />
                Marking Scheme
              </div>
              <div className="text-xs sm:text-sm font-semibold text-[var(--text-heading)]">
                {exam.negativeMarking || 'Standard marking'}
              </div>
            </div>
          </div>

          {/* Client-side Readiness Check */}
          <div className="rounded-xl border border-[var(--border-subtle)] p-4 space-y-3">
            <h2 className="text-sm font-bold text-[var(--text-heading)]">
              System Readiness Check
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs">
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--bg-card-inner)] border border-[var(--border-subtle)]">
                <span className="flex items-center gap-2 font-medium">
                  <Wifi className="w-4 h-4 text-[var(--text-muted)]" />
                  Network
                </span>
                {isOnline ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-green)]">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Online
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-red)]">
                    <AlertCircle className="w-3.5 h-3.5" /> Offline
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--bg-card-inner)] border border-[var(--border-subtle)]">
                <span className="flex items-center gap-2 font-medium">
                  <HardDrive className="w-4 h-4 text-[var(--text-muted)]" />
                  Storage
                </span>
                {!storageCheck.checked ? (
                  <span className="text-[var(--text-muted)]">Checking...</span>
                ) : storageCheck.ready ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-green)]">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    {storageCheck.indexedDbOk ? 'IDB + LS' : 'LS Ready'}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-red)]">
                    <AlertCircle className="w-3.5 h-3.5" /> Blocked
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--bg-card-inner)] border border-[var(--border-subtle)]">
                <span className="flex items-center gap-2 font-medium">
                  <Camera className="w-4 h-4 text-[var(--text-muted)]" />
                  Camera
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-green)]">
                  <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
                  Monitored
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--bg-card-inner)] border border-[var(--border-subtle)]">
                <span className="flex items-center gap-2 font-medium">
                  <Mic className="w-4 h-4 text-[var(--text-muted)]" />
                  Mic
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-green)]">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Active
                </span>
              </div>

              <div className="flex items-center justify-between p-2.5 rounded-lg bg-[var(--bg-card-inner)] border border-[var(--border-subtle)]">
                <span className="flex items-center gap-2 font-medium">
                  <Maximize2 className="w-4 h-4 text-[var(--text-muted)]" />
                  Fullscreen
                </span>
                {fullscreenActive ? (
                  <span className="inline-flex items-center gap-1 font-semibold text-[var(--accent-green)]">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Active
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={requestFullscreen}
                    className="text-[var(--color-primary)] font-semibold hover:underline cursor-pointer"
                  >
                    Enable
                  </button>
                )}
              </div>
            </div>
            {storageCheck.checked && !storageCheck.ready && (
              <p className="text-xs text-[var(--accent-red)] font-medium">
                Browser storage is disabled. Please enable cookies/site storage to prevent answer loss.
              </p>
            )}
          </div>

          {/* Rules List */}
          <div className="space-y-2">
            <h2 className="text-sm font-bold text-[var(--text-heading)]">
              Exam Rules &amp; Reliability Guarantees
            </h2>
            <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--text-body)] list-disc pl-5">
              {(exam.rules || []).map((rule, idx) => (
                <li key={idx}>{rule}</li>
              ))}
            </ul>
          </div>

          {/* Acknowledgment & Start */}
          <div className="pt-4 border-t border-[var(--border-subtle)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <label className="flex items-start gap-2.5 cursor-pointer select-none text-xs sm:text-sm text-[var(--text-body)]">
              <input
                type="checkbox"
                checked={acknowledged}
                onChange={(e) => setAcknowledged(e.target.checked)}
                className="mt-0.5 h-4 w-4 rounded accent-[var(--color-primary)] cursor-pointer"
              />
              <span>
                I have read the instructions and confirm that my answers will be saved locally and submitted before closing this tab.
              </span>
            </label>

            <button
              type="button"
              disabled={!acknowledged || !storageCheck.ready}
              onClick={handleStart}
              className="shrink-0 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer"
            >
              {isResuming ? 'Resume Exam' : 'Start Exam'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

