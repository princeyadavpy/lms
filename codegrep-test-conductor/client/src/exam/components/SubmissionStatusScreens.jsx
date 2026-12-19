import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Loader2,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';

export function SubmittingScreen({ submitState }) {
  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 text-center space-y-4 shadow-sm">
        <div className="w-12 h-12 rounded-full bg-[var(--color-accent-soft)] text-[var(--color-primary)] flex items-center justify-center mx-auto">
          <Loader2 className="w-6 h-6 animate-spin" />
        </div>
        <h1 className="text-lg font-bold text-[var(--text-heading)]">
          Submitting your exam...
        </h1>
        <p className="text-sm text-[var(--text-body)]">
          Do not close or refresh this tab. Your answers are safely stored locally while we confirm your receipt with the server.
        </p>

        <div className="p-3.5 rounded-xl bg-[var(--bg-card-inner)] border border-[var(--border-subtle)] text-xs space-y-1">
          <div className="font-semibold text-[var(--text-heading)]">
            Attempt {submitState.attempt} of {submitState.maxAttempts}
            {submitState.nextRetryInSec !== null
              ? ` · Retrying in ${submitState.nextRetryInSec}s`
              : ''}
          </div>
          {submitState.lastError && (
            <div className="text-amber-700 dark:text-amber-300">
              Server busy ({submitState.lastError}). Automatic backoff retry active.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export function ConfirmationScreen({ exam, receipt, answeredCount, totalQuestions, onDone }) {
  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0">
            <CheckCircle2 className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-xl font-bold text-[var(--text-heading)]">
              Exam Submitted Successfully
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              {exam?.title}
            </p>
          </div>
        </div>

        <div className="rounded-xl bg-[var(--bg-card-inner)] border border-[var(--border-subtle)] p-4 space-y-2.5 text-sm">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[var(--text-muted)]">Confirmation ID</span>
            <span className="font-mono font-bold text-[var(--text-heading)]">
              {receipt?.receiptId || 'VERIFIED'}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[var(--text-muted)]">Submitted At</span>
            <span className="font-medium text-[var(--text-body)]">
              {receipt?.submittedAt
                ? new Date(receipt.submittedAt).toLocaleString()
                : new Date().toLocaleString()}
            </span>
          </div>
          <div className="flex items-center justify-between gap-2">
            <span className="text-[var(--text-muted)]">Questions Answered</span>
            <span className="font-bold text-[var(--text-heading)]">
              {answeredCount} / {totalQuestions}
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2 text-xs text-emerald-700 dark:text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 rounded-xl p-3">
          <ShieldCheck className="w-4 h-4 shrink-0" />
          Verified 200 OK receipt received. Local temporary exam data has been cleared.
        </div>

        {onDone && (
          <button
            type="button"
            onClick={onDone}
            className="w-full py-2.5 rounded-xl text-sm font-bold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] cursor-pointer"
          >
            Return to Exams
          </button>
        )}
      </div>
    </div>
  );
}

export function RecoveryScreen({ lastError, onRetrySubmit, onDownloadBackup }) {
  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] flex items-center justify-center p-4">
      <div className="w-full max-w-lg bg-[var(--bg-surface)] border border-rose-500/40 rounded-2xl p-6 sm:p-8 space-y-5 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h1 className="text-lg sm:text-xl font-bold text-[var(--text-heading)]">
              Unable to Reach Exam Server
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-muted)]">
              Your answers are 100% safe and preserved in this browser.
            </p>
          </div>
        </div>

        <p className="text-sm text-[var(--text-body)]">
          All automatic retry attempts finished without a server receipt
          {lastError ? ` (${lastError})` : ''}. Do not clear your browser data. You can retry submitting now or download a verifiable JSON backup of your answers to share with your proctor.
        </p>

        <div className="flex flex-col sm:flex-row gap-3">
          <button
            type="button"
            onClick={onRetrySubmit}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] cursor-pointer"
          >
            <RefreshCw className="w-4 h-4" />
            Retry Submission
          </button>

          <button
            type="button"
            onClick={onDownloadBackup}
            className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-sm font-bold border border-[var(--border-strong)] bg-[var(--bg-card-inner)] hover:bg-[var(--bg-elevated)] cursor-pointer"
          >
            <Download className="w-4 h-4" />
            Download Answer Backup (.json)
          </button>
        </div>
      </div>
    </div>
  );
}

