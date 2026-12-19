import React from 'react';
import {
  AlertTriangle,
  CheckCircle2,
  Download,
  Loader2,
  RefreshCw,
  ShieldCheck,
} from 'lucide-react';

export function SubmittingScreen({ submitState, examTitle }) {
  const isRetrying = submitState.attempt > 1 || submitState.nextRetryInSec !== null;

  return (
    <div className="fixed inset-0 z-50 bg-[var(--bg-page)] text-[var(--text-main)] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-lg bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 sm:p-8 space-y-6 shadow-lg">
        <div className="flex flex-col items-center text-center space-y-3">
          <div className="w-14 h-14 rounded-2xl bg-[var(--color-accent-soft)] text-[var(--color-primary)] flex items-center justify-center">
            <Loader2 className="w-7 h-7 animate-spin" />
          </div>
          <h1 className="text-xl font-bold text-[var(--text-heading)]">
            Saving Your Exam &amp; Responses...
          </h1>
          {examTitle && (
            <p className="text-xs font-medium text-[var(--text-muted)]">{examTitle}</p>
          )}
          <p className="text-sm text-[var(--text-body)] max-w-md">
            Please wait on this screen while we securely save your answers, session logs, and generate your official submission receipt. <strong>Do not close or refresh this tab.</strong>
          </p>
        </div>

        {/* Animated progress bar */}
        <div className="w-full h-2 rounded-full bg-[var(--bg-elevated)] overflow-hidden">
          <div className="h-full w-2/3 bg-[var(--color-primary)] rounded-full animate-pulse" />
        </div>

        {/* Step-by-step saving checklist */}
        <div className="rounded-xl bg-[var(--bg-card-inner)] border border-[var(--border-subtle)] p-4 space-y-2.5 text-xs sm:text-sm">
          <div className="flex items-center gap-2.5 text-emerald-700 dark:text-emerald-300 font-medium">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>Exam inputs locked &amp; local answer snapshot verified</span>
          </div>
          <div className="flex items-center gap-2.5 text-[var(--text-heading)] font-medium">
            <Loader2 className="w-4 h-4 shrink-0 animate-spin text-[var(--color-primary)]" />
            <span>
              {isRetrying
                ? `Uploading final responses (Attempt ${submitState.attempt} of ${submitState.maxAttempts})...`
                : 'Uploading final responses & saving exam state to server...'}
            </span>
          </div>
          <div className="flex items-center gap-2.5 text-[var(--text-muted)]">
            <ShieldCheck className="w-4 h-4 shrink-0" />
            <span>Awaiting verified 200 OK confirmation receipt</span>
          </div>
        </div>

        {submitState.nextRetryInSec !== null && (
          <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-xs text-amber-800 dark:text-amber-200 text-center font-medium">
            Server is busy ({submitState.lastError || 'high traffic'}). Automatically retrying in{' '}
            <strong>{submitState.nextRetryInSec}s</strong>...
          </div>
        )}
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

