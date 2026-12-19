import React from 'react';
import {
  Clock,
  Cloud,
  CloudOff,
  Check,
  Flag,
  ChevronLeft,
  ChevronRight,
  RotateCcw,
  Send,
  RefreshCw,
  Camera,
  Mic,
  ShieldAlert,
  PauseCircle,
} from 'lucide-react';
import { QUESTION_STATUS, SYNC_STATUS, getQuestionStatus } from '../constants';

const PALETTE_STYLES = {
  [QUESTION_STATUS.ANSWERED]:
    'bg-emerald-600 text-white border-emerald-600',
  [QUESTION_STATUS.NOT_ANSWERED]:
    'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/40',
  [QUESTION_STATUS.MARKED]:
    'bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/50',
  [QUESTION_STATUS.ANSWERED_MARKED]:
    'bg-indigo-600 text-white border-indigo-600 ring-2 ring-amber-400/70',
  [QUESTION_STATUS.NOT_VISITED]:
    'bg-[var(--bg-card-inner)] text-[var(--text-muted)] border-[var(--border-subtle)]',
};

function SyncBadge({ syncStatus, dirtyCount }) {
  if (syncStatus === SYNC_STATUS.OFFLINE) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/15 text-amber-700 dark:text-amber-300 border border-amber-500/30">
        <CloudOff className="w-3.5 h-3.5" />
        Offline · Saved locally
      </span>
    );
  }
  if (syncStatus === SYNC_STATUS.SYNCING) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--accent-blue-dim)] text-[var(--accent-blue)]">
        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
        Syncing...
      </span>
    );
  }
  if (syncStatus === SYNC_STATUS.SYNCED && dirtyCount === 0) {
    return (
      <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--accent-green-dim)] text-[var(--accent-green)]">
        <Cloud className="w-3.5 h-3.5" />
        Synced
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium bg-[var(--bg-elevated)] text-[var(--text-body)] border border-[var(--border-subtle)]">
      <Check className="w-3.5 h-3.5 text-[var(--accent-green)]" />
      Saved locally{dirtyCount > 0 ? ` (${dirtyCount} pending)` : ''}
    </span>
  );
}

export default function ExamWorkspace({
  exam,
  attemptState,
  timer,
  syncStatus,
  dirtyCount,
  inputsLocked,
  onSelectAnswer,
  onClearAnswer,
  onToggleFlag,
  onNavigateQuestion,
  onSectionChange,
  onPauseExam,
  onGoToReview,
  mockControls,
  lockdown,
}) {
  const questions = exam.questions || [];
  const sections = exam.sections || [];
  const currentIdx = Math.min(attemptState.currentQuestionIndex || 0, Math.max(0, questions.length - 1));
  const currentQ = questions[currentIdx];

  const activeSection = attemptState.activeSection || 'ALL';
  const filteredIndices = questions
    .map((q, idx) => ({ q, idx }))
    .filter(({ q }) => activeSection === 'ALL' || q.section === activeSection);

  if (!currentQ) return null;

  const currentAnswer = attemptState.answers[currentQ.id];
  const isFlagged = Boolean(attemptState.flagged[currentQ.id]);

  const handleMultiToggle = (optId) => {
    if (inputsLocked) return;
    const prev = Array.isArray(currentAnswer) ? currentAnswer : [];
    const next = prev.includes(optId)
      ? prev.filter((x) => x !== optId)
      : [...prev, optId];
    onSelectAnswer(currentQ.id, next);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-main)] relative select-none">
      {/* Anti-Screen-Share / Focus-Loss Privacy Shield */}
      {lockdown?.isShielded && (
        <div className="fixed inset-0 z-50 bg-[var(--bg-page)]/90 backdrop-blur-xl flex items-center justify-center p-4">
          <div className="max-w-md w-full bg-[var(--bg-surface)] border border-rose-500/40 rounded-2xl p-6 text-center space-y-4 shadow-xl">
            <div className="w-12 h-12 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400 flex items-center justify-center mx-auto">
              <ShieldAlert className="w-6 h-6" />
            </div>
            <h2 className="text-lg font-bold text-[var(--text-heading)]">
              Exam Content Hidden
            </h2>
            <p className="text-sm text-[var(--text-body)]">
              {lockdown.shieldReason || 'Focus lost or restricted action detected.'}
            </p>
            <div className="text-xs font-semibold text-rose-600 dark:text-rose-400">
              Security Alerts Logged: {lockdown.violationCount}
            </div>
            <button
              type="button"
              onClick={lockdown.dismissShield}
              className="w-full py-2.5 rounded-xl text-sm font-bold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] cursor-pointer"
            >
              Return to Exam
            </button>
          </div>
        </div>
      )}
      {/* Minimalist Distraction-Free Header */}
      <header className="sticky top-0 z-20 bg-[var(--bg-surface)] border-b border-[var(--border-subtle)] px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-3 flex-wrap">
          <div className="min-w-0">
            <h1 className="text-sm sm:text-base font-bold text-[var(--text-heading)] truncate">
              {exam.title}
            </h1>
            <p className="text-xs text-[var(--text-muted)]">
              Question {currentIdx + 1} of {questions.length}
              {currentQ.section ? ` · ${currentQ.section}` : ''}
            </p>
          </div>

          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Dummy Camera & Mic Proctoring Pill (zero server/bandwidth cost) */}
            <div
              className="hidden sm:inline-flex items-center gap-2 px-2.5 py-1 rounded-full text-xs font-semibold bg-rose-500/10 text-rose-600 dark:text-rose-400 border border-rose-500/25"
              title="Camera and Microphone proctoring active"
            >
              <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse" />
              <Camera className="w-3.5 h-3.5" />
              <Mic className="w-3.5 h-3.5" />
              <span>PROCTORED</span>
            </div>

            <SyncBadge syncStatus={syncStatus} dirtyCount={dirtyCount} />

            {/* Live Server-Anchored Timer */}
            <div
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-sm font-bold border ${
                timer.isCritical
                  ? 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/40 animate-pulse'
                  : timer.isUrgent
                  ? 'bg-amber-500/15 text-amber-700 dark:text-amber-300 border-amber-500/40'
                  : 'bg-[var(--bg-elevated)] text-[var(--text-heading)] border-[var(--border-subtle)]'
              }`}
              aria-live="polite"
            >
              <Clock className="w-4 h-4" />
              <span>{timer.formatted}</span>
            </div>

            <button
              type="button"
              disabled={inputsLocked}
              onClick={onPauseExam}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs sm:text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] hover:bg-[var(--bg-elevated)] disabled:opacity-50 transition-colors cursor-pointer"
              title="Pause exam (timer continues running)"
            >
              <PauseCircle className="w-3.5 h-3.5" />
              Pause
            </button>

            <button
              type="button"
              disabled={inputsLocked}
              onClick={onGoToReview}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs sm:text-sm font-bold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] disabled:opacity-50 transition-colors cursor-pointer"
            >
              <Send className="w-3.5 h-3.5" />
              Review &amp; Submit
            </button>
          </div>
        </div>
      </header>

      {/* Auto-Submit Stagger Banner when Timer Hits 00:00 */}
      {inputsLocked && (
        <div className="bg-amber-500/15 border-b border-amber-500/30 px-4 py-2.5 text-center text-xs sm:text-sm font-semibold text-amber-800 dark:text-amber-200">
          Time expired — inputs are locked.{' '}
          {timer.staggerDelaySec !== null
            ? `Queued for automatic submission in ${timer.staggerDelaySec}s to avoid server congestion...`
            : 'Submitting your exam automatically...'}
        </div>
      )}

      {/* Optional Mock Network Simulator Bar (only shown in /mock mode) */}
      {mockControls && (
        <div className="bg-[var(--bg-elevated)] border-b border-[var(--border-subtle)] px-4 py-2 text-xs">
          <div className="max-w-7xl mx-auto flex items-center justify-between gap-2 flex-wrap">
            <span className="font-semibold text-[var(--text-muted)]">
              Mock Network Simulator:
            </span>
            <div className="flex items-center gap-1.5 flex-wrap">
              {[
                { id: 'normal', label: 'Normal (200 OK)' },
                { id: 'rate_limit', label: '429 Rate Limit (2x then OK)' },
                { id: 'flaky', label: '503 Spike (2x then OK)' },
                { id: 'offline', label: 'Offline (Exhaust Retries)' },
              ].map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => mockControls.setNetworkMode(m.id)}
                  className={`px-2.5 py-1 rounded-md border cursor-pointer transition-colors ${
                    mockControls.networkMode === m.id
                      ? 'bg-[var(--color-primary)] text-white border-[var(--color-primary)] font-semibold'
                      : 'bg-[var(--bg-surface)] border-[var(--border-subtle)] text-[var(--text-body)]'
                  }`}
                >
                  {m.label}
                </button>
              ))}
              <button
                type="button"
                onClick={mockControls.triggerTimerExpiry}
                className="px-2.5 py-1 rounded-md border border-rose-500/40 bg-rose-500/10 text-rose-600 dark:text-rose-400 font-semibold cursor-pointer"
              >
                Simulate 00:00 Expiry
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content Grid */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 sm:p-6 grid grid-cols-1 lg:grid-cols-12 gap-5 items-start">
        {/* Question Panel (8 cols) */}
        <section className="lg:col-span-8 bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-5 sm:p-6 flex flex-col justify-between min-h-[460px] relative overflow-hidden">
          {/* Dynamic Forensic Watermark (deters screenshots & screen sharing) */}
          <div
            aria-hidden="true"
            className="pointer-events-none select-none absolute inset-0 flex items-center justify-center overflow-hidden opacity-[0.045]"
          >
            <div className="-rotate-24 text-xl sm:text-2xl font-mono font-bold tracking-widest whitespace-nowrap text-[var(--text-heading)]">
              {attemptState.studentId} · {attemptState.attemptId} · PROCTORED
            </div>
          </div>
          <div className="space-y-5">
            {/* Question Header */}
            <div className="flex items-center justify-between gap-3 pb-3 border-b border-[var(--border-subtle)]">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded-md text-xs font-bold bg-[var(--bg-elevated)] text-[var(--text-heading)]">
                  Q{currentIdx + 1}
                </span>
                <span className="text-xs font-medium text-[var(--text-muted)] uppercase tracking-wide">
                  {currentQ.type === 'multi'
                    ? 'Multiple Select'
                    : currentQ.type === 'numeric'
                    ? 'Numeric'
                    : currentQ.type === 'short'
                    ? 'Short Answer'
                    : 'Single Choice'}
                </span>
              </div>
              {currentQ.marks && (
                <span className="text-xs font-semibold text-[var(--text-muted)]">
                  +{currentQ.marks} Marks
                </span>
              )}
            </div>

            {/* Prompt */}
            <p className="text-base sm:text-lg font-medium text-[var(--text-heading)] leading-relaxed whitespace-pre-wrap">
              {currentQ.prompt}
            </p>

            {/* Answer Controls */}
            {currentQ.type === 'mcq' && (
              <div className="space-y-2.5" role="radiogroup" aria-label={`Question ${currentIdx + 1} options`}>
                {(currentQ.options || []).map((opt) => {
                  const selected = currentAnswer === opt.id;
                  return (
                    <label
                      key={opt.id}
                      className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
                        inputsLocked ? 'opacity-60 cursor-not-allowed' : ''
                      } ${
                        selected
                          ? 'border-[var(--color-primary)] bg-[var(--color-accent-soft)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-card-inner)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <input
                        type="radio"
                        name={`q_${currentQ.id}`}
                        value={opt.id}
                        checked={selected}
                        disabled={inputsLocked}
                        onChange={() => onSelectAnswer(currentQ.id, opt.id)}
                        className="mt-0.5 h-4 w-4 accent-[var(--color-primary)] cursor-pointer"
                      />
                      <span className="text-sm text-[var(--text-body)]">
                        <strong className="font-semibold mr-1.5">{opt.id}.</strong>
                        {opt.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            )}

            {currentQ.type === 'multi' && (
              <div className="space-y-2.5">
                {(currentQ.options || []).map((opt) => {
                  const selected = Array.isArray(currentAnswer) && currentAnswer.includes(opt.id);
                  return (
                    <label
                      key={opt.id}
                      className={`flex items-start gap-3 p-3.5 rounded-xl border transition-all cursor-pointer ${
                        inputsLocked ? 'opacity-60 cursor-not-allowed' : ''
                      } ${
                        selected
                          ? 'border-[var(--color-primary)] bg-[var(--color-accent-soft)]'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-card-inner)] hover:border-[var(--border-strong)]'
                      }`}
                    >
                      <input
                        type="checkbox"
                        checked={selected}
                        disabled={inputsLocked}
                        onChange={() => handleMultiToggle(opt.id)}
                        className="mt-0.5 h-4 w-4 accent-[var(--color-primary)] cursor-pointer"
                      />
                      <span className="text-sm text-[var(--text-body)]">
                        <strong className="font-semibold mr-1.5">{opt.id}.</strong>
                        {opt.label}
                      </span>
                    </label>
                  );
                })}
              </div>
            )}

            {(currentQ.type === 'numeric' || currentQ.type === 'short') && (
              <div>
                <input
                  type={currentQ.type === 'numeric' ? 'text' : 'text'}
                  inputMode={currentQ.type === 'numeric' ? 'decimal' : 'text'}
                  disabled={inputsLocked}
                  value={currentAnswer || ''}
                  onChange={(e) => onSelectAnswer(currentQ.id, e.target.value)}
                  placeholder={currentQ.placeholder || 'Enter your answer...'}
                  className="w-full px-4 py-3 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] text-sm text-[var(--text-main)] focus:outline-none focus:border-[var(--color-primary)]"
                />
              </div>
            )}
          </div>

          {/* Action Footer */}
          <div className="pt-6 mt-6 border-t border-[var(--border-subtle)] flex items-center justify-between gap-3 flex-wrap">
            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={inputsLocked}
                onClick={() => onClearAnswer(currentQ.id)}
                className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] hover:bg-[var(--bg-elevated)] disabled:opacity-45 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                Clear Response
              </button>

              <button
                type="button"
                disabled={inputsLocked}
                onClick={() => onToggleFlag(currentQ.id)}
                className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-semibold border cursor-pointer transition-colors ${
                  isFlagged
                    ? 'bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/50'
                    : 'border-[var(--border-subtle)] bg-[var(--bg-card-inner)] hover:bg-[var(--bg-elevated)]'
                }`}
              >
                <Flag className="w-3.5 h-3.5" />
                {isFlagged ? 'Marked for Review' : 'Mark for Review'}
              </button>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentIdx === 0}
                onClick={() => onNavigateQuestion(currentIdx - 1)}
                className="inline-flex items-center gap-1 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-semibold border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] hover:bg-[var(--bg-elevated)] disabled:opacity-40 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
                Previous
              </button>

              {currentIdx < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => onNavigateQuestion(currentIdx + 1)}
                  className="inline-flex items-center gap-1 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold bg-[var(--color-primary)] text-[var(--color-primary-text)] hover:bg-[var(--color-primary-hover)] cursor-pointer"
                >
                  Save &amp; Next
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={inputsLocked}
                  onClick={onGoToReview}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg text-xs sm:text-sm font-bold bg-emerald-600 text-white hover:bg-emerald-700 cursor-pointer"
                >
                  Save &amp; Review
                  <ChevronRight className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>
        </section>

        {/* Question Palette Sidebar (4 cols) */}
        <aside className="lg:col-span-4 space-y-4">
          {/* Dummy Proctoring Monitor Card */}
          <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-4 space-y-2.5">
            <div className="flex items-center justify-between">
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--text-heading)]">
                <ShieldAlert className="w-3.5 h-3.5 text-rose-500" />
                Live Proctoring Active
              </span>
              <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse" />
                REC
              </span>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              <div className="flex items-center gap-2 p-2 rounded-lg bg-[var(--bg-card-inner)] border border-[var(--border-subtle)]">
                <Camera className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <div className="font-semibold text-[var(--text-heading)] truncate">Camera</div>
                  <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">Feed Monitored</div>
                </div>
              </div>
              <div className="flex items-center gap-2 p-2 rounded-lg bg-[var(--bg-card-inner)] border border-[var(--border-subtle)]">
                <Mic className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <div className="min-w-0">
                  <div className="font-semibold text-[var(--text-heading)] truncate">Microphone</div>
                  <div className="text-[10px] text-emerald-600 dark:text-emerald-400 font-medium">Audio Active</div>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-4 sm:p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-bold text-[var(--text-heading)]">
              Question Palette
            </h2>
            <span className="text-xs text-[var(--text-muted)]">
              {Object.keys(attemptState.answers).filter((k) => {
                const v = attemptState.answers[k];
                return v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && v.length === 0);
              }).length}/{questions.length} Answered
            </span>
          </div>

          {/* Section Filter Pills */}
          {sections.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap">
              <button
                type="button"
                onClick={() => onSectionChange('ALL')}
                className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                  activeSection === 'ALL'
                    ? 'bg-[var(--color-primary)] text-white'
                    : 'bg-[var(--bg-card-inner)] text-[var(--text-muted)] border border-[var(--border-subtle)]'
                }`}
              >
                All
              </button>
              {sections.map((sec) => (
                <button
                  key={sec}
                  type="button"
                  onClick={() => onSectionChange(sec)}
                  className={`px-2.5 py-1 rounded-lg text-xs font-semibold cursor-pointer ${
                    activeSection === sec
                      ? 'bg-[var(--color-primary)] text-white'
                      : 'bg-[var(--bg-card-inner)] text-[var(--text-muted)] border border-[var(--border-subtle)]'
                  }`}
                >
                  {sec}
                </button>
              ))}
            </div>
          )}

          {/* Color-coded Grid */}
          <div className="grid grid-cols-5 sm:grid-cols-6 lg:grid-cols-5 gap-2">
            {filteredIndices.map(({ q, idx }) => {
              const status = getQuestionStatus(
                q.id,
                attemptState.answers,
                attemptState.flagged,
                attemptState.visited
              );
              const isCurrent = idx === currentIdx;
              return (
                <button
                  key={q.id}
                  type="button"
                  onClick={() => onNavigateQuestion(idx)}
                  className={`h-9 rounded-lg text-xs font-bold border transition-all cursor-pointer ${
                    PALETTE_STYLES[status]
                  } ${isCurrent ? 'ring-2 ring-[var(--color-primary)] ring-offset-2 ring-offset-[var(--bg-surface)]' : ''}`}
                  aria-label={`Question ${idx + 1}, ${status.replace('_', ' ')}`}
                >
                  {idx + 1}
                </button>
              );
            })}
          </div>

          {/* Legend */}
          <div className="pt-3 border-t border-[var(--border-subtle)] grid grid-cols-2 gap-2 text-[11px] text-[var(--text-muted)]">
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-emerald-600 inline-block" />
              Answered
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-rose-500/30 border border-rose-500/50 inline-block" />
              Not Answered
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-amber-500/30 border border-amber-500/60 inline-block" />
              Marked for Review
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-indigo-600 ring-1 ring-amber-400 inline-block" />
              Answered &amp; Marked
            </div>
            <div className="flex items-center gap-1.5">
              <span className="w-3 h-3 rounded bg-[var(--bg-card-inner)] border border-[var(--border-subtle)] inline-block" />
              Not Visited
            </div>
          </div>
          </div>
        </aside>
      </main>
    </div>
  );
}

