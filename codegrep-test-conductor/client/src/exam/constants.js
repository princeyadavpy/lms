export const EXAM_PHASES = {
  INSTRUCTIONS: 'instructions',
  WORKSPACE: 'workspace',
  PAUSED: 'paused',
  REVIEW: 'review',
  SUBMITTING: 'submitting',
  CONFIRMED: 'confirmed',
  RECOVERY: 'recovery',
};

export const QUESTION_STATUS = {
  NOT_VISITED: 'not_visited',
  NOT_ANSWERED: 'not_answered',
  ANSWERED: 'answered',
  MARKED: 'marked',
  ANSWERED_MARKED: 'answered_marked',
};

export const SYNC_STATUS = {
  SAVED_LOCALLY: 'saved_locally',
  SYNCING: 'syncing',
  SYNCED: 'synced',
  SYNC_ERROR: 'sync_error',
  OFFLINE: 'offline',
};

/**
 * Traffic-control & retry constants tuned for 500 concurrent students
 * against a 1 GB RAM Oracle Cloud (OCI) backend.
 */
export const TRAFFIC_CONFIG = {
  // Base background sync interval: 3 minutes (within 2-5 min window)
  SYNC_BASE_INTERVAL_MS: 180_000,
  // Random jitter added per student: 0-30s so 500 students never sync at once
  SYNC_JITTER_MS: 30_000,
  // Idle pause debounce before syncing dirty answers (45s)
  SYNC_IDLE_DEBOUNCE_MS: 45_000,
  // Timer auto-submit stagger jitter (0-15s) to prevent thundering herd at 00:00
  AUTO_SUBMIT_JITTER_MS: 15_000,
  // Guaranteed submission retry schedule (exponential backoff + random jitter)
  SUBMIT_RETRY_DELAYS_MS: [2_000, 4_000, 8_000, 15_000, 25_000],
  SUBMIT_RETRY_JITTER_MS: 1_000,
  SUBMIT_TIMEOUT_MS: 15_000,
};

export function getQuestionStatus(questionId, answers, flagged, visited) {
  const ans = answers[questionId];
  const isAnswered =
    ans !== undefined &&
    ans !== null &&
    ans !== '' &&
    !(Array.isArray(ans) && ans.length === 0);
  const isFlagged = Boolean(flagged[questionId]);
  const isVisited = Boolean(visited[questionId]);

  if (isAnswered && isFlagged) return QUESTION_STATUS.ANSWERED_MARKED;
  if (isAnswered) return QUESTION_STATUS.ANSWERED;
  if (isFlagged) return QUESTION_STATUS.MARKED;
  if (isVisited) return QUESTION_STATUS.NOT_ANSWERED;
  return QUESTION_STATUS.NOT_VISITED;
}

