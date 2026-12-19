import { useCallback, useEffect, useRef, useState } from 'react';
import { TRAFFIC_CONFIG } from '../constants';

/**
 * Server-anchored countdown timer.
 *
 * Computes remaining time from `(serverStartedAt + durationSeconds * 1000) - (Date.now() + serverClockOffsetMs)`
 * so refreshing the page or changing the local system clock cannot reset the timer.
 *
 * When remaining time reaches 0:
 * 1. Immediately invokes `onLockInputs()` to freeze all answer inputs.
 * 2. Waits a random stagger (0 - AUTO_SUBMIT_JITTER_MS) before calling `onAutoSubmit()`
 *    to prevent a 500-student thundering herd on the 1 GB OCI backend.
 */
export function useExamTimer({
  enabled,
  serverStartedAt,
  serverClockOffsetMs = 0,
  durationSeconds,
  onLockInputs,
  onAutoSubmit,
  jitterWindowMs = TRAFFIC_CONFIG.AUTO_SUBMIT_JITTER_MS,
}) {
  const computeRemainingSec = useCallback(() => {
    if (!serverStartedAt || !durationSeconds) return durationSeconds || 0;
    const endAt = serverStartedAt + durationSeconds * 1000;
    const adjustedNow = Date.now() + serverClockOffsetMs;
    return Math.max(0, Math.ceil((endAt - adjustedNow) / 1000));
  }, [serverStartedAt, serverClockOffsetMs, durationSeconds]);

  const [remainingSeconds, setRemainingSeconds] = useState(computeRemainingSec);
  const [staggerDelaySec, setStaggerDelaySec] = useState(null);
  const expiredHandledRef = useRef(false);
  const staggerTimerRef = useRef(null);

  // Keep callbacks fresh without restarting interval
  const onLockRef = useRef(onLockInputs);
  const onAutoSubmitRef = useRef(onAutoSubmit);
  useEffect(() => {
    onLockRef.current = onLockInputs;
    onAutoSubmitRef.current = onAutoSubmit;
  }, [onLockInputs, onAutoSubmit]);

  useEffect(() => {
    setRemainingSeconds(computeRemainingSec());
  }, [computeRemainingSec]);

  useEffect(() => {
    if (!enabled || !serverStartedAt || !durationSeconds) return undefined;

    const tick = () => {
      const next = computeRemainingSec();
      setRemainingSeconds(next);

      if (next <= 0 && !expiredHandledRef.current) {
        expiredHandledRef.current = true;
        onLockRef.current?.();

        const jitterMs = Math.floor(Math.random() * Math.max(0, jitterWindowMs));
        setStaggerDelaySec(Math.ceil(jitterMs / 1000));

        staggerTimerRef.current = setTimeout(() => {
          setStaggerDelaySec(null);
          onAutoSubmitRef.current?.();
        }, jitterMs);
      }
    };

    tick();
    const intervalId = setInterval(tick, 1000);

    return () => {
      clearInterval(intervalId);
    };
  }, [enabled, serverStartedAt, durationSeconds, jitterWindowMs, computeRemainingSec]);

  useEffect(() => {
    return () => {
      if (staggerTimerRef.current) clearTimeout(staggerTimerRef.current);
    };
  }, []);

  const hours = Math.floor(remainingSeconds / 3600);
  const minutes = Math.floor((remainingSeconds % 3600) / 60);
  const seconds = remainingSeconds % 60;

  const formatted =
    hours > 0
      ? `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`
      : `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

  return {
    remainingSeconds,
    formatted,
    isUrgent: remainingSeconds > 0 && remainingSeconds <= 300,
    isCritical: remainingSeconds > 0 && remainingSeconds <= 60,
    isExpired: remainingSeconds <= 0,
    staggerDelaySec,
  };
}

