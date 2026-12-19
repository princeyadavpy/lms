/**
 * Local-First Persistence Layer (IndexedDB primary + localStorage synchronous mirror/fallback).
 *
 * Why dual-layer?
 * - IndexedDB handles large exam payloads (hundreds of questions/images/code) without hitting
 *   the ~5 MB localStorage limit.
 * - localStorage provides synchronous, zero-latency reads/writes for `beforeunload` checks,
 *   pending-submission crash recovery, and instant state hydration on refresh.
 */

const DB_NAME = 'higen_exam_conductor_v1';
const DB_VERSION = 1;
const STORE_EXAMS = 'exam_payloads';
const STORE_ATTEMPTS = 'exam_attempts';

const LS_PREFIX = 'higen_exam_v1';

const lsKey = (examId, studentId, suffix) => `${LS_PREFIX}:${examId}:${studentId}:${suffix}`;

// ── IndexedDB helpers ────────────────────────────────────────────────────────
let dbPromise = null;

function openExamDB() {
  if (typeof window === 'undefined' || !('indexedDB' in window)) {
    return Promise.resolve(null);
  }
  if (dbPromise) return dbPromise;

  dbPromise = new Promise((resolve) => {
    try {
      const req = window.indexedDB.open(DB_NAME, DB_VERSION);
      req.onupgradeneeded = (event) => {
        const db = event.target.result;
        if (!db.objectStoreNames.contains(STORE_EXAMS)) {
          db.createObjectStore(STORE_EXAMS, { keyPath: 'cacheKey' });
        }
        if (!db.objectStoreNames.contains(STORE_ATTEMPTS)) {
          db.createObjectStore(STORE_ATTEMPTS, { keyPath: 'attemptKey' });
        }
      };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });

  return dbPromise;
}

async function idbGet(storeName, key) {
  const db = await openExamDB();
  if (!db) return null;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readonly');
      const store = tx.objectStore(storeName);
      const req = store.get(key);
      req.onsuccess = () => resolve(req.result ?? null);
      req.onerror = () => resolve(null);
    } catch {
      resolve(null);
    }
  });
}

async function idbPut(storeName, value) {
  const db = await openExamDB();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const req = store.put(value);
      req.onsuccess = () => resolve(true);
      req.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

async function idbDelete(storeName, key) {
  const db = await openExamDB();
  if (!db) return false;
  return new Promise((resolve) => {
    try {
      const tx = db.transaction(storeName, 'readwrite');
      const store = tx.objectStore(storeName);
      const req = store.delete(key);
      req.onsuccess = () => resolve(true);
      req.onerror = () => resolve(false);
    } catch {
      resolve(false);
    }
  });
}

// ── localStorage safe helpers ─────────────────────────────────────────────────
function lsRead(key) {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

function lsWrite(key, data) {
  try {
    window.localStorage.setItem(key, JSON.stringify(data));
    return true;
  } catch {
    return false;
  }
}

function lsRemove(key) {
  try {
    window.localStorage.removeItem(key);
    return true;
  } catch {
    return false;
  }
}

// ── Storage Readiness Check ──────────────────────────────────────────────────
export async function checkStorageReadiness() {
  let localStorageOk = false;
  try {
    const probe = '__exam_probe__';
    window.localStorage.setItem(probe, '1');
    localStorageOk = window.localStorage.getItem(probe) === '1';
    window.localStorage.removeItem(probe);
  } catch {
    localStorageOk = false;
  }

  const db = await openExamDB();
  const indexedDbOk = Boolean(db);

  return {
    localStorageOk,
    indexedDbOk,
    ready: localStorageOk || indexedDbOk,
  };
}

// ── Exam Payload Cache (Questions + Metadata) ────────────────────────────────
export async function getCachedExamPayload(examId, studentId) {
  const cacheKey = `${examId}:${studentId}`;
  const fromIdb = await idbGet(STORE_EXAMS, cacheKey);
  if (fromIdb?.payload) return fromIdb.payload;

  const fromLs = lsRead(lsKey(examId, studentId, 'payload'));
  return fromLs || null;
}

export async function cacheExamPayload(examId, studentId, payload) {
  const cacheKey = `${examId}:${studentId}`;
  await idbPut(STORE_EXAMS, {
    cacheKey,
    payload,
    cachedAt: Date.now(),
  });
  // Best-effort mirror to localStorage
  lsWrite(lsKey(examId, studentId, 'payload'), payload);
}

// ── Attempt State Persistence ────────────────────────────────────────────────
export function createInitialAttemptState({
  examId,
  studentId,
  attemptId,
  serverStartedAt,
  serverClockOffsetMs = 0,
  durationSeconds,
  firstQuestionId,
}) {
  return {
    examId,
    studentId,
    attemptId,
    idempotencyKey: `${examId}:${studentId}:${attemptId}`,
    serverStartedAt,
    serverClockOffsetMs,
    durationSeconds,
    phase: 'instructions',
    currentQuestionIndex: 0,
    activeSection: 'ALL',
    answers: {},
    syncedAnswers: {},
    flagged: {},
    visited: firstQuestionId ? { [firstQuestionId]: true } : {},
    pendingSubmission: false,
    receipt: null,
    lastLocalSaveAt: Date.now(),
    lastSyncedAt: null,
  };
}

export async function loadAttemptState(examId, studentId) {
  const attemptKey = `${examId}:${studentId}`;
  const lsState = lsRead(lsKey(examId, studentId, 'attempt'));
  const idbRecord = await idbGet(STORE_ATTEMPTS, attemptKey);
  const idbState = idbRecord?.state || null;

  if (!lsState && !idbState) return null;
  if (!lsState) return idbState;
  if (!idbState) return lsState;

  // Prefer whichever was saved more recently
  return (lsState.lastLocalSaveAt || 0) >= (idbState.lastLocalSaveAt || 0)
    ? lsState
    : idbState;
}

export function saveAttemptStateSync(state) {
  const updated = {
    ...state,
    lastLocalSaveAt: Date.now(),
  };
  lsWrite(lsKey(state.examId, state.studentId, 'attempt'), updated);
  // Fire-and-forget async IndexedDB mirror
  idbPut(STORE_ATTEMPTS, {
    attemptKey: `${state.examId}:${state.studentId}`,
    state: updated,
    updatedAt: updated.lastLocalSaveAt,
  });
  return updated;
}

export async function clearExamLocalState(examId, studentId) {
  const cacheKey = `${examId}:${studentId}`;
  lsRemove(lsKey(examId, studentId, 'attempt'));
  lsRemove(lsKey(examId, studentId, 'payload'));
  await Promise.all([
    idbDelete(STORE_ATTEMPTS, cacheKey),
    idbDelete(STORE_EXAMS, cacheKey),
  ]);
}

// ── Delta Computation ────────────────────────────────────────────────────────
/**
 * Computes only answers that differ from `syncedAnswers` so background syncs
 * send the smallest possible JSON payload to the 1 GB OCI backend.
 */
export function computeAnswerDelta(answers = {}, syncedAnswers = {}) {
  const delta = {};
  const allKeys = new Set([...Object.keys(answers), ...Object.keys(syncedAnswers)]);

  for (const qId of allKeys) {
    const current = answers[qId];
    const synced = syncedAnswers[qId];
    if (JSON.stringify(current) !== JSON.stringify(synced)) {
      // Explicitly send null if cleared so server knows to clear it
      delta[qId] = current === undefined ? null : current;
    }
  }
  return delta;
}

export function hasUnsyncedChanges(answers = {}, syncedAnswers = {}) {
  return Object.keys(computeAnswerDelta(answers, syncedAnswers)).length > 0;
}

// ── Fallback JSON Backup with SHA-256 Integrity Hash ─────────────────────────
async function computeSha256Hex(text) {
  try {
    if (window.crypto?.subtle) {
      const data = new TextEncoder().encode(text);
      const hashBuffer = await window.crypto.subtle.digest('SHA-256', data);
      const hashArray = Array.from(new Uint8Array(hashBuffer));
      return hashArray.map((b) => b.toString(16).padStart(2, '0')).join('');
    }
  } catch {
    // Fallback if subtle crypto unavailable
  }
  return 'unavailable';
}

export async function downloadExamBackup(exam, attemptState) {
  const corePayload = {
    schemaVersion: '1.0',
    exportedAt: new Date().toISOString(),
    examId: attemptState.examId,
    examTitle: exam?.title || 'Exam',
    studentId: attemptState.studentId,
    attemptId: attemptState.attemptId,
    idempotencyKey: attemptState.idempotencyKey,
    serverStartedAt: attemptState.serverStartedAt,
    answers: attemptState.answers,
    flagged: attemptState.flagged,
    visited: attemptState.visited,
  };

  const canonicalJson = JSON.stringify(corePayload);
  const integritySha256 = await computeSha256Hex(canonicalJson);

  const backupDocument = {
    ...corePayload,
    integritySha256,
  };

  const blob = new Blob([JSON.stringify(backupDocument, null, 2)], {
    type: 'application/json',
  });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  const safeId = String(attemptState.examId).replace(/[^a-zA-Z0-9_-]/g, '_');
  a.href = url;
  a.download = `exam-backup-${safeId}-${attemptState.attemptId.slice(0, 8)}.json`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}

