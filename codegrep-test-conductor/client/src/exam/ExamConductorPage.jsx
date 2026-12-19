import React, { useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext';
import { EXAM_PHASES } from './constants';
import {
  cacheExamPayload,
  clearExamLocalState,
  createInitialAttemptState,
  downloadExamBackup,
  getCachedExamPayload,
  hasUnsyncedChanges,
  loadAttemptState,
  saveAttemptStateSync,
} from './storage/examStorage';
import {
  fetchExamStart,
  getMockNetworkMode,
  setMockNetworkMode,
} from './api/examApi';
import { useExamTimer } from './hooks/useExamTimer';
import { useJitteredSync } from './hooks/useJitteredSync';
import { useGuaranteedSubmit } from './hooks/useGuaranteedSubmit';
import { useExamLockdown } from './hooks/useExamLockdown';
import PreExamScreen from './components/PreExamScreen';
import ExamWorkspace from './components/ExamWorkspace';
import ResumeExamScreen from './components/ResumeExamScreen';
import ReviewSubmitScreen from './components/ReviewSubmitScreen';
import {
  ConfirmationScreen,
  RecoveryScreen,
  SubmittingScreen,
} from './components/SubmissionStatusScreens';

export default function ExamConductorPage() {
  const { id: routeExamId } = useParams();
  const examId = routeExamId || 'mock';
  const navigate = useNavigate();
  const { user } = useContext(AuthContext) || {};
  const studentId = user?._id || user?.id || 'guest_student';

  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState(null);
  const [exam, setExam] = useState(null);
  const [attemptState, setAttemptState] = useState(null);
  const [isResuming, setIsResuming] = useState(false);
  const [inputsLocked, setInputsLocked] = useState(false);
  const [mockNetMode, setMockNetMode] = useState(getMockNetworkMode);

  const attemptRef = useRef(null);
  useEffect(() => {
    attemptRef.current = attemptState;
  }, [attemptState]);

  const updateAttempt = useCallback((updater) => {
    setAttemptState((prev) => {
      if (!prev) return prev;
      const next = typeof updater === 'function' ? updater(prev) : { ...prev, ...updater };
      return saveAttemptStateSync(next);
    });
  }, []);

  const handleConfirmed = useCallback(
    async (receipt) => {
      // Ensure the student clearly sees the full-screen saving state briefly
      await new Promise((r) => setTimeout(r, 900));

      const current = attemptRef.current;
      const answeredCount = Object.values(current?.answers || {}).filter(
        (v) => v !== undefined && v !== null && v !== '' && !(Array.isArray(v) && v.length === 0)
      ).length;

      setAttemptState((prev) =>
        prev
          ? {
              ...prev,
              phase: EXAM_PHASES.CONFIRMED,
              pendingSubmission: false,
              receipt: { ...receipt, answeredCount },
            }
          : prev
      );

      // Only clear local exam state AFTER receiving verified 200 OK receipt
      await clearExamLocalState(examId, studentId);
    },
    [examId, studentId]
  );

  const handleExhausted = useCallback(() => {
    updateAttempt({
      phase: EXAM_PHASES.RECOVERY,
      pendingSubmission: true,
    });
  }, [updateAttempt]);

  const handleMarkPending = useCallback(() => {
    updateAttempt({
      phase: EXAM_PHASES.SUBMITTING,
      pendingSubmission: true,
    });
  }, [updateAttempt]);

  const hasUnsyncedOrActiveWork = useMemo(() => {
    if (!attemptState) return false;
    if (attemptState.phase === EXAM_PHASES.CONFIRMED) return false;
    if (attemptState.phase === EXAM_PHASES.WORKSPACE || attemptState.phase === EXAM_PHASES.REVIEW) {
      return (
        Object.keys(attemptState.answers || {}).length > 0 ||
        hasUnsyncedChanges(attemptState.answers, attemptState.syncedAnswers)
      );
    }
    return Boolean(attemptState.pendingSubmission);
  }, [attemptState]);

  const { submitState, executeSubmit } = useGuaranteedSubmit({
    hasUnsyncedOrActiveWork,
    onMarkPendingSubmission: handleMarkPending,
    onConfirmed: handleConfirmed,
    onExhausted: handleExhausted,
  });

  // Hydrate cached exam + attempt state on mount (zero re-fetch on refresh!)
  useEffect(() => {
    let active = true;

    async function bootstrap() {
      setLoading(true);
      setLoadError(null);

      try {
        let cachedExam = await getCachedExamPayload(examId, studentId);
        let savedAttempt = await loadAttemptState(examId, studentId);

        if (!cachedExam || !savedAttempt) {
          const startRes = await fetchExamStart(examId);
          if (!active) return;

          const examPayload = startRes.exam || startRes;
          const serverNow = startRes.serverNow || Date.now();
          const serverStartedAt = startRes.serverStartedAt || serverNow;
          const durationSeconds =
            startRes.durationSeconds || (examPayload.durationMinutes || 45) * 60;
          const serverClockOffsetMs = serverNow - Date.now();

          cachedExam = examPayload;
          await cacheExamPayload(examId, studentId, examPayload);

          if (!savedAttempt) {
            savedAttempt = createInitialAttemptState({
              examId,
              studentId,
              attemptId: startRes.attemptId || `att_${Date.now().toString(36)}`,
              serverStartedAt,
              serverClockOffsetMs,
              durationSeconds,
              firstQuestionId: examPayload.questions?.[0]?.id,
            });
            savedAttempt = saveAttemptStateSync(savedAttempt);
          }
        } else {
          setIsResuming(
            savedAttempt.phase !== EXAM_PHASES.INSTRUCTIONS &&
              savedAttempt.phase !== EXAM_PHASES.CONFIRMED
          );
        }

        if (!active) return;

        // If student suddenly left/reloaded after starting the exam:
        // - If time already expired while away, auto-submit immediately.
        // - If time still remains, show ResumeExamScreen (time was NOT paused).
        const wasInExam =
          savedAttempt.phase === EXAM_PHASES.WORKSPACE ||
          savedAttempt.phase === EXAM_PHASES.REVIEW ||
          savedAttempt.phase === EXAM_PHASES.PAUSED;

        if (wasInExam && !savedAttempt.pendingSubmission) {
          const endAt = savedAttempt.serverStartedAt + savedAttempt.durationSeconds * 1000;
          const adjustedNow = Date.now() + (savedAttempt.serverClockOffsetMs || 0);
          if (adjustedNow >= endAt) {
            setExam(cachedExam);
            setAttemptState(savedAttempt);
            setInputsLocked(true);
            setLoading(false);
            executeSubmit(savedAttempt);
            return;
          }
          savedAttempt = saveAttemptStateSync({
            ...savedAttempt,
            phase: EXAM_PHASES.PAUSED,
          });
        }

        setExam(cachedExam);
        setAttemptState(savedAttempt);
        setLoading(false);

        // Crash / refresh mid-submit recovery: auto-resume pending submission immediately
        if (savedAttempt.pendingSubmission && savedAttempt.phase !== EXAM_PHASES.CONFIRMED) {
          executeSubmit(savedAttempt);
        }
      } catch (err) {
        if (!active) return;
        setLoadError(err?.response?.data?.message || err?.message || 'Failed to load exam.');
        setLoading(false);
      }
    }

    bootstrap();
    return () => {
      active = false;
    };
  }, [examId, studentId, executeSubmit]);

  const isExamActive =
    attemptState?.phase === EXAM_PHASES.WORKSPACE ||
    attemptState?.phase === EXAM_PHASES.PAUSED ||
    attemptState?.phase === EXAM_PHASES.REVIEW;

  const timer = useExamTimer({
    enabled: Boolean(isExamActive && !inputsLocked),
    serverStartedAt: attemptState?.serverStartedAt,
    serverClockOffsetMs: attemptState?.serverClockOffsetMs || 0,
    durationSeconds: attemptState?.durationSeconds || 0,
    onLockInputs: () => setInputsLocked(true),
    onAutoSubmit: () => {
      if (attemptRef.current && attemptRef.current.phase !== EXAM_PHASES.CONFIRMED) {
        executeSubmit(attemptRef.current);
      }
    },
  });

  const { syncStatus, dirtyCount, flushDeltaSync } = useJitteredSync({
    enabled: Boolean(attemptState?.phase === EXAM_PHASES.WORKSPACE && !inputsLocked),
    examId,
    attemptId: attemptState?.attemptId,
    answers: attemptState?.answers,
    syncedAnswers: attemptState?.syncedAnswers,
    onSyncSuccess: (syncedSnapshot, syncedAt) => {
      updateAttempt((prev) => ({
        ...prev,
        syncedAnswers: { ...syncedSnapshot },
        lastSyncedAt: syncedAt,
      }));
    },
  });

  const lockdown = useExamLockdown({
    enabled: Boolean(attemptState?.phase === EXAM_PHASES.WORKSPACE && !inputsLocked),
    requireFullscreen: Boolean(exam?.fullscreenRecommended),
  });

  // ── Workspace Handlers ───────────────────────────────────────────────────
  const handleStartExam = () => {
    updateAttempt((prev) => ({
      ...prev,
      phase: EXAM_PHASES.WORKSPACE,
    }));
  };

  const handleSelectAnswer = (qId, value) => {
    if (inputsLocked) return;
    updateAttempt((prev) => ({
      ...prev,
      answers: { ...prev.answers, [qId]: value },
      visited: { ...prev.visited, [qId]: true },
    }));
  };

  const handleClearAnswer = (qId) => {
    if (inputsLocked) return;
    updateAttempt((prev) => {
      const nextAnswers = { ...prev.answers };
      delete nextAnswers[qId];
      return { ...prev, answers: nextAnswers };
    });
  };

  const handleToggleFlag = (qId) => {
    if (inputsLocked) return;
    updateAttempt((prev) => ({
      ...prev,
      flagged: { ...prev.flagged, [qId]: !prev.flagged[qId] },
    }));
  };

  const handleNavigateQuestion = (idx) => {
    const targetQ = exam?.questions?.[idx];
    updateAttempt((prev) => ({
      ...prev,
      currentQuestionIndex: idx,
      phase: EXAM_PHASES.WORKSPACE,
      visited: targetQ ? { ...prev.visited, [targetQ.id]: true } : prev.visited,
    }));
  };

  const handleSectionChange = (section) => {
    const questions = exam?.questions || [];
    const firstInSectionIdx =
      section === 'ALL'
        ? attemptState?.currentQuestionIndex || 0
        : questions.findIndex((q) => q.section === section);

    updateAttempt((prev) => {
      const nextIdx = firstInSectionIdx >= 0 ? firstInSectionIdx : prev.currentQuestionIndex;
      const targetQ = questions[nextIdx];
      return {
        ...prev,
        activeSection: section,
        currentQuestionIndex: nextIdx,
        visited: targetQ ? { ...prev.visited, [targetQ.id]: true } : prev.visited,
      };
    });

    // Trigger lightweight sync ONLY if unsynced changes exist when switching sections
    if (hasUnsyncedChanges(attemptState?.answers, attemptState?.syncedAnswers)) {
      flushDeltaSync();
    }
  };

  const handleConfirmSubmit = () => {
    if (!attemptRef.current || submitState.isSubmitting) return;
    executeSubmit(attemptRef.current);
  };

  // Mock controls only rendered when examId === 'mock'
  const mockControls =
    examId === 'mock'
      ? {
          networkMode: mockNetMode,
          setNetworkMode: (mode) => {
            setMockNetworkMode(mode);
            setMockNetMode(mode);
          },
          triggerTimerExpiry: () => {
            updateAttempt((prev) => ({
              ...prev,
              serverStartedAt: Date.now() - (prev.durationSeconds - 2) * 1000,
              serverClockOffsetMs: 0,
            }));
          },
        }
      : null;

  if (loading) {
    return (
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] flex items-center justify-center p-6">
        <div className="text-sm font-medium text-[var(--text-muted)]">
          Loading exam workspace...
        </div>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="min-h-screen bg-[var(--bg-page)] text-[var(--text-main)] flex items-center justify-center p-6">
        <div className="max-w-md w-full bg-[var(--bg-surface)] border border-[var(--border-subtle)] rounded-2xl p-6 text-center space-y-3">
          <h1 className="text-lg font-bold text-[var(--text-heading)]">Unable to Start Exam</h1>
          <p className="text-sm text-[var(--text-muted)]">{loadError}</p>
          <button
            type="button"
            onClick={() => window.location.reload()}
            className="px-4 py-2 rounded-xl text-sm font-bold bg-[var(--color-primary)] text-white cursor-pointer"
          >
            Retry
          </button>
        </div>
      </div>
    );
  }

  if (!exam || !attemptState) return null;

  if (attemptState.phase === EXAM_PHASES.CONFIRMED) {
    return (
      <ConfirmationScreen
        exam={exam}
        receipt={attemptState.receipt}
        answeredCount={attemptState.receipt?.answeredCount ?? 0}
        totalQuestions={exam.questions?.length || 0}
        onDone={() => navigate('/student/exams')}
      />
    );
  }

  if (attemptState.phase === EXAM_PHASES.RECOVERY) {
    return (
      <RecoveryScreen
        lastError={submitState.lastError}
        onRetrySubmit={handleConfirmSubmit}
        onDownloadBackup={() => downloadExamBackup(exam, attemptState)}
      />
    );
  }

  if (attemptState.phase === EXAM_PHASES.SUBMITTING || submitState.isSubmitting) {
    return <SubmittingScreen submitState={submitState} examTitle={exam.title} />;
  }

  if (attemptState.phase === EXAM_PHASES.INSTRUCTIONS) {
    return (
      <PreExamScreen
        exam={exam}
        isResuming={isResuming}
        onStartExam={handleStartExam}
      />
    );
  }

  if (attemptState.phase === EXAM_PHASES.PAUSED) {
    return (
      <ResumeExamScreen
        exam={exam}
        attemptState={attemptState}
        timer={timer}
        onResumeExam={async () => {
          if (exam.fullscreenRecommended && !document.fullscreenElement && document.documentElement.requestFullscreen) {
            try {
              await document.documentElement.requestFullscreen();
            } catch {
              // Non-fatal
            }
          }
          updateAttempt({ phase: EXAM_PHASES.WORKSPACE });
        }}
        onSubmitNow={() => updateAttempt({ phase: EXAM_PHASES.REVIEW })}
      />
    );
  }

  if (attemptState.phase === EXAM_PHASES.REVIEW) {
    return (
      <ReviewSubmitScreen
        exam={exam}
        attemptState={attemptState}
        timer={timer}
        isSubmitting={submitState.isSubmitting}
        onJumpToQuestion={handleNavigateQuestion}
        onBackToExam={() => updateAttempt({ phase: EXAM_PHASES.WORKSPACE })}
        onConfirmSubmit={handleConfirmSubmit}
      />
    );
  }

  return (
    <ExamWorkspace
      exam={exam}
      attemptState={attemptState}
      timer={timer}
      syncStatus={syncStatus}
      dirtyCount={dirtyCount}
      inputsLocked={inputsLocked}
      onSelectAnswer={handleSelectAnswer}
      onClearAnswer={handleClearAnswer}
      onToggleFlag={handleToggleFlag}
      onNavigateQuestion={handleNavigateQuestion}
      onSectionChange={handleSectionChange}
      onPauseExam={() => updateAttempt({ phase: EXAM_PHASES.PAUSED })}
      onGoToReview={() => updateAttempt({ phase: EXAM_PHASES.REVIEW })}
      mockControls={mockControls}
      lockdown={lockdown}
    />
  );
}

