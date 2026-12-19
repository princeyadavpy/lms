import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { SYNC_STATUS, TRAFFIC_CONFIG } from '../constants';
import { syncExamDelta } from '../api/examApi';
import { computeAnswerDelta } from '../storage/examStorage';

/**
 * Throttled, jittered background delta sync hook.
 *
 * Rules enforced:
 * - Never sends a request on keystrokes, radio clicks, or single question switches.
 * - Syncs only changed answers (`delta`) on a long, jittered interval (3 min + 0-30s random offset).
 * - Optionally syncs on section switch or after a 45s idle pause ONLY if unsynced changes exist.
 */
export function useJitteredSync({
  enabled,
  examId,
  attemptId,
  answers,
  syncedAnswers,
  onSyncSuccess,
}) {
  const [isOnline, setIsOnline] = useState(
    typeof navigator !== 'undefined' ? navigator.onLine : true
  );
  const [syncStatus, setSyncStatus] = useState(() =>
    typeof navigator !== 'undefined' && !navigator.onLine
      ? SYNC_STATUS.OFFLINE
      : SYNC_STATUS.SAVED_LOCALLY
  );
  const [lastSyncedAt, setLastSyncedAt] = useState(null);

  // Per-student stable random jitter (0-30s) so 500 students spread out evenly
  const studentJitterMs = useMemo(
    () => Math.floor(Math.random() * TRAFFIC_CONFIG.SYNC_JITTER_MS),
    []
  );

  const inFlightRef = useRef(false);
  const latestAnswersRef = useRef(answers);
  const latestSyncedRef = useRef(syncedAnswers);
  const onSyncSuccessRef = useRef(onSyncSuccess);

  latestAnswersRef.current = answers;
  latestSyncedRef.current = syncedAnswers;
  onSyncSuccessRef.current = onSyncSuccess;

  const dirtyCount = useMemo(
    () => Object.keys(computeAnswerDelta(answers, syncedAnswers)).length,
    [answers, syncedAnswers]
  );

  useEffect(() => {
    const handleOnline = () => {
      setIsOnline(true);
      setSyncStatus((prev) =>
        prev === SYNC_STATUS.OFFLINE ? SYNC_STATUS.SAVED_LOCALLY : prev
      );
    };
    const handleOffline = () => {
      setIsOnline(false);
      setSyncStatus(SYNC_STATUS.OFFLINE);
    };
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  // Mark locally saved whenever answers become dirty
  useEffect(() => {
    if (!isOnline) {
      setSyncStatus(SYNC_STATUS.OFFLINE);
    } else if (dirtyCount > 0) {
      setSyncStatus(SYNC_STATUS.SAVED_LOCALLY);
    }
  }, [dirtyCount, isOnline]);

  const flushDeltaSync = useCallback(async () => {
    if (!enabled || !examId || !attemptId) return false;
    if (typeof navigator !== 'undefined' && !navigator.onLine) {
      setSyncStatus(SYNC_STATUS.OFFLINE);
      return false;
    }
    if (inFlightRef.current) return false;

    const delta = computeAnswerDelta(
      latestAnswersRef.current,
      latestSyncedRef.current
    );
    if (Object.keys(delta).length === 0) {
      return true; // Nothing dirty to send
    }

    inFlightRef.current = true;
    setSyncStatus(SYNC_STATUS.SYNCING);

    try {
      await syncExamDelta(examId, { attemptId, delta });
      const now = Date.now();
      setLastSyncedAt(now);
      setSyncStatus(SYNC_STATUS.SYNCED);
      onSyncSuccessRef.current?.(latestAnswersRef.current, now);
      return true;
    } catch {
      setSyncStatus(
        typeof navigator !== 'undefined' && !navigator.onLine
          ? SYNC_STATUS.OFFLINE
          : SYNC_STATUS.SYNC_ERROR
      );
      return false;
    } finally {
      inFlightRef.current = false;
    }
  }, [enabled, examId, attemptId]);

  // 1. Long jittered background interval (3m + 0-30s)
  useEffect(() => {
    if (!enabled) return undefined;

    const intervalMs = TRAFFIC_CONFIG.SYNC_BASE_INTERVAL_MS + studentJitterMs;
    const timer = setInterval(() => {
      flushDeltaSync();
    }, intervalMs);

    return () => clearInterval(timer);
  }, [enabled, studentJitterMs, flushDeltaSync]);

  // 2. Idle-pause dirty sync (45s after last answer edit)
  useEffect(() => {
    if (!enabled || dirtyCount === 0) return undefined;

    const idleTimer = setTimeout(() => {
      flushDeltaSync();
    }, TRAFFIC_CONFIG.SYNC_IDLE_DEBOUNCE_MS);

    return () => clearTimeout(idleTimer);
  }, [enabled, answers, dirtyCount, flushDeltaSync]);

  return {
    isOnline,
    syncStatus,
    dirtyCount,
    lastSyncedAt,
    studentJitterMs,
    flushDeltaSync,
  };
}

