import { useCallback, useEffect, useRef, useState } from 'react';
import { TRAFFIC_CONFIG } from '../constants';
import { submitExamFinal } from '../api/examApi';

function isRetryableError(err) {
  if (!err?.response) return true; // Network error / timeout
  const status = err.response.status;
  return status === 408 || status === 429 || (status >= 500 && status <= 599);
}

/**
 * Guaranteed Final Submission Engine:
 * - Sends the ENTIRE answer map + idempotencyKey (`examId:studentId:attemptId`).
 * - Retries 429 / 5xx / timeout / network failures with exponential backoff + random jitter.
 * - Attaches `beforeunload` while submitting or while unsynced answers exist.
 * - Supports resuming a crashed/refreshed mid-submit attempt automatically.
 */
export function useGuaranteedSubmit({
  hasUnsyncedOrActiveWork,
  onMarkPendingSubmission,
  onConfirmed,
  onExhausted,
}) {
  const [submitState, setSubmitState] = useState({
    isSubmitting: false,
    attempt: 0,
    maxAttempts: TRAFFIC_CONFIG.SUBMIT_RETRY_DELAYS_MS.length + 1,
    nextRetryInSec: null,
    lastError: null,
  });

  const isSubmittingRef = useRef(false);
  const cancelledRef = useRef(false);
  const countdownTimerRef = useRef(null);
  const abortControllerRef = useRef(null);

  const onMarkPendingRef = useRef(onMarkPendingSubmission);
  const onConfirmedRef = useRef(onConfirmed);
  const onExhaustedRef = useRef(onExhausted);
  useEffect(() => {
    onMarkPendingRef.current = onMarkPendingSubmission;
    onConfirmedRef.current = onConfirmed;
    onExhaustedRef.current = onExhausted;
  }, [onMarkPendingSubmission, onConfirmed, onExhausted]);

  // Tab-close & refresh protection
  useEffect(() => {
    const shouldWarn = isSubmittingRef.current || submitState.isSubmitting || hasUnsyncedOrActiveWork;
    if (!shouldWarn) return undefined;

    const handleBeforeUnload = (e) => {
      e.preventDefault();
      e.returnValue = '';
      return '';
    };

    window.addEventListener('beforeunload', handleBeforeUnload);
    return () => window.removeEventListener('beforeunload', handleBeforeUnload);
  }, [submitState.isSubmitting, hasUnsyncedOrActiveWork]);

  useEffect(() => {
    return () => {
      cancelledRef.current = true;
      if (countdownTimerRef.current) clearInterval(countdownTimerRef.current);
      if (abortControllerRef.current) abortControllerRef.current.abort();
    };
  }, []);

  const waitWithCountdown = (delayMs) =>
    new Promise((resolve) => {
      const targetAt = Date.now() + delayMs;
      setSubmitState((prev) => ({
        ...prev,
        nextRetryInSec: Math.ceil(delayMs / 1000),
      }));

      countdownTimerRef.current = setInterval(() => {
        if (cancelledRef.current) {
          clearInterval(countdownTimerRef.current);
          resolve();
          return;
        }
        const left = targetAt - Date.now();
        if (left <= 0) {
          clearInterval(countdownTimerRef.current);
          setSubmitState((prev) => ({ ...prev, nextRetryInSec: null }));
          resolve();
        } else {
          setSubmitState((prev) => ({
            ...prev,
            nextRetryInSec: Math.ceil(left / 1000),
          }));
        }
      }, 250);
    });

  const executeSubmit = useCallback(async (attemptSnapshot) => {
    if (isSubmittingRef.current) return;
    isSubmittingRef.current = true;
    cancelledRef.current = false;

    const delays = TRAFFIC_CONFIG.SUBMIT_RETRY_DELAYS_MS;
    const maxAttempts = delays.length + 1;

    // Persist pendingSubmission flag before first network call for crash/refresh recovery
    onMarkPendingRef.current?.();

    const payload = {
      idempotencyKey: attemptSnapshot.idempotencyKey,
      attemptId: attemptSnapshot.attemptId,
      examId: attemptSnapshot.examId,
      studentId: attemptSnapshot.studentId,
      answers: attemptSnapshot.answers || {},
      flagged: attemptSnapshot.flagged || {},
      submittedAtClient: new Date().toISOString(),
    };

    for (let attemptIdx = 0; attemptIdx < maxAttempts; attemptIdx += 1) {
      if (cancelledRef.current) break;

      setSubmitState({
        isSubmitting: true,
        attempt: attemptIdx + 1,
        maxAttempts,
        nextRetryInSec: null,
        lastError: attemptIdx === 0 ? null : undefined,
      });

      try {
        abortControllerRef.current = new AbortController();
        const receipt = await submitExamFinal(
          attemptSnapshot.examId,
          payload,
          abortControllerRef.current.signal
        );

        isSubmittingRef.current = false;
        setSubmitState({
          isSubmitting: false,
          attempt: attemptIdx + 1,
          maxAttempts,
          nextRetryInSec: null,
          lastError: null,
        });
        onConfirmedRef.current?.(receipt);
        return;
      } catch (err) {
        const msg =
          err?.response?.data?.message ||
          err?.message ||
          'Server is busy or unreachable.';

        const hasMoreRetries = attemptIdx < delays.length && isRetryableError(err);
        if (!hasMoreRetries) {
          isSubmittingRef.current = false;
          setSubmitState({
            isSubmitting: false,
            attempt: attemptIdx + 1,
            maxAttempts,
            nextRetryInSec: null,
            lastError: msg,
          });
          onExhaustedRef.current?.(msg);
          return;
        }

        const baseDelay = delays[attemptIdx];
        const jitter = Math.floor(Math.random() * TRAFFIC_CONFIG.SUBMIT_RETRY_JITTER_MS);
        setSubmitState((prev) => ({
          ...prev,
          lastError: msg,
        }));
        await waitWithCountdown(baseDelay + jitter);
      }
    }

    isSubmittingRef.current = false;
  }, []);

  return {
    submitState,
    executeSubmit,
  };
}

