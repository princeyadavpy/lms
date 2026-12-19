import React from 'react';
import { ArrowLeft, CheckCircle2, Clock, Flag, HelpCircle, Send } from 'lucide-react';

function isQuestionAnswered(ans) {
  return (
    ans !== undefined &&
    ans !== null &&
    ans !== '' &&
    !(Array.isArray(ans) && ans.length === 0)
  );
}

export default function ReviewSubmitScreen({
  exam,
  attemptState,
  timer,
  isSubmitting,
  onJumpToQuestion,
  onBackToExam,
  onConfirmSubmit,
}) {
  const questions = exam.questions || [];
  const answers = attemptState.answers || {};
  const flagged = attemptState.flagged || {};

  const total = questions.length;
  const answeredCount = questions.filter((q) => isQuestionAnswered(answers[q.id])).length;
  const unansweredCount = total - answeredCount;
  const flaggedCount = questions.filter((q) => Boolean(flagged[q.id])).length;

  const attentionQuestions = questions
    .map((q, idx) => ({
      q,
      idx,
      answered: isQuestionAnswered(answers[q.id]),
      isFlagged: Boolean(flagged[q.id]),
    }))
    .filter((item) => !item.answered || item.isFlagged);

  return (
    <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] flex items-center justify-center p-4 sm:p-6">
      <div className="w-full max-w-3xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl shadow-sm overflow-hidden">
        <div className="px-6 py-5 border-b border-[var(--border-subtle)] flex items-center justify-between gap-4 flex-wrap">
          <div>
            <h1 className="text-xl font-bold text-[var(--text-heading)]">
              Review Before Final Submission
            </h1>
            <p className="text-xs sm:text-sm text-[var(--text-muted)] mt-0.5">
              {exam.title}
            </p>
          </div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[var(--bg-elevated)] border border-[var(--border-subtle)] font-mono text-sm font-bold">
            <Clock className="w-4 h-4 text-[var(--color-primary)]" />
            {timer.formatted}
          </div>
        </div>

        <div className="p-6 space-y-6">
          {/* Summary Table */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-[var(--bg-card-inner)] border border-[var(--border-subtle)]">
              <div className="text-xs text-[var(--text-muted)]">Total Questions</div>
              <div className="text-xl font-bold text-[var(--text-heading)] mt-1">{total}</div>
            </div>
            <div className="p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25">
              <div className="text-xs text-emerald-700 dark:text-emerald-300 flex items-center gap-1">
                <CheckCircle2 className="w-3.5 h-3.5" /> Answered
              </div>
              <div className="text-xl font-bold text-emerald-700 dark:text-emerald-300 mt-1">
                {answeredCount}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-rose-500/10 border border-rose-500/25">
              <div className="text-xs text-rose-700 dark:text-rose-300 flex items-center gap-1">
                <HelpCircle className="w-3.5 h-3.5" /> Unanswered
              </div>
              <div className="text-xl font-bold text-rose-700 dark:text-rose-300 mt-1">
                {unansweredCount}
              </div>
            </div>
            <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/25">
              <div className="text-xs text-amber-700 dark:text-amber-300 flex items-center gap-1">
                <Flag className="w-3.5 h-3.5" /> Marked for Review
              </div>
              <div className="text-xl font-bold text-amber-700 dark:text-amber-300 mt-1">
                {flaggedCount}
              </div>
            </div>
          </div>

          {/* Quick Jump List for Unanswered / Flagged */}
          {attentionQuestions.length > 0 ? (
            <div className="rounded-xl border border-[var(--border-subtle)] p-4 space-y-3">
              <div className="text-sm font-bold text-[var(--text-heading)]">
                Unanswered or Flagged Questions ({attentionQuestions.length})
              </div>
              <p className="text-xs text-[var(--text-muted)]">
                Click any question below to jump back and review it before submitting.
              </p>
              <div className="flex flex-wrap gap-2 max-h-40 overflow-y-auto">
                {attentionQuestions.map(({ q, idx, answered, isFlagged }) => (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => onJumpToQuestion(idx)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                      !answered
                        ? 'bg-rose-500/10 text-rose-700 dark:text-rose-300 border-rose-500/30 hover:bg-rose-500/20'
                        : 'bg-amber-500/10 text-amber-700 dark:text-amber-300 border-amber-500/30 hover:bg-amber-500/20'
                    }`}
                  >
                    Q{idx + 1} · {!answered ? 'Unanswered' : 'Flagged'}
                    {!answered && isFlagged ? ' + Flagged' : ''}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <div className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300 font-medium flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              All questions are answered and none are flagged for review.
            </div>
          )}

          {/* Actions */}
          <div className="pt-4 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3 flex-wrap">
            <button
              type="button"
              disabled={isSubmitting}
              onClick={onBackToExam}
              className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] hover:bg-[var(--bg-elevated)] disabled:opacity-45 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Exam
            </button>

            <button
              type="button"
              disabled={isSubmitting}
              onClick={onConfirmSubmit}
              className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-bold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] disabled:opacity-50 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              Confirm &amp; Submit Exam
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

