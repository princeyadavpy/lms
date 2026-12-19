import React from 'react';
import { Clock, Play, CheckCircle2, AlertTriangle, Send } from 'lucide-react';

export default function ResumeExamScreen({
  exam,
  attemptState,
  timer,
  onResumeExam,
  onSubmitNow,
}) {
  const totalQuestions = exam?.questions?.length || 0;
  const answeredCount = Object.values(attemptState?.answers || {}).filter(
    (v) => v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && v.length === 0)
  ).length;

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8 space-y-6 shadow-sm">
        <div className="space-y-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
            <AlertTriangle className="w-3.5 h-3.5" />
            Exam Paused · Timer Still Running
          </span>
          <h1 className="text-xl font-bold text-[var(--text-heading)]">
            {exam?.title}
          </h1>
          <p className="text-sm text-[var(--text-body)]">
            Your exam session was interrupted or paused. Your answers are safely saved locally, and you can resume right where you left off while time remains.
          </p>
        </div>

        {/* Live Unpaused Countdown */}
        <div className="rounded-xl bg-[var(--bg-card-inner)] border border-[var(--border-subtle)] p-4 flex items-center justify-between gap-4">
          <div>
            <div className="text-xs text-[var(--text-muted)]">Time Remaining (Not Paused)</div>
            <div
              className={`text-2xl font-mono font-bold mt-0.5 ${
                timer.isCritical
                  ? 'text-rose-600 dark:text-rose-400 animate-pulse'
                  : timer.isUrgent
                  ? 'text-amber-600 dark:text-amber-400'
                  : 'text-[var(--text-heading)]'
              }`}
            >
              {timer.formatted}
            </div>
          </div>

          <div className="text-right">
            <div className="text-xs text-[var(--text-muted)]">Saved Progress</div>
            <div className="inline-flex items-center gap-1.5 text-sm font-bold text-emerald-700 dark:text-emerald-300 mt-1">
              <CheckCircle2 className="w-4 h-4" />
              {answeredCount} / {totalQuestions} Answered
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)] bg-[var(--bg-elevated)]/60 rounded-xl p-3">
          <Clock className="w-4 h-4 shrink-0 text-[var(--color-primary)]" />
          <span>
            If the timer reaches 00:00 before you resume, your saved answers will be submitted automatically.
          </span>
        </div>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            disabled={timer.isExpired}
            onClick={onResumeExam}
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl text-sm font-bold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] disabled:opacity-45 cursor-pointer"
          >
            <Play className="w-4 h-4" />
            Resume Exam
          </button>

          <button
            type="button"
            onClick={onSubmitNow}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] hover:bg-[var(--bg-elevated)] cursor-pointer"
          >
            <Send className="w-4 h-4" />
            Finish &amp; Submit
          </button>
        </div>
      </div>
    </div>
  );
}

