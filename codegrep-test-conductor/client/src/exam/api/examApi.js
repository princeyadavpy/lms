import api from '../../api/axios';
import { TRAFFIC_CONFIG } from '../constants';

/**
 * Simulated network mode for `/exam/conductor/mock` so developers & QA
 * can test 429/503 retries, offline recovery, and backup downloads in-browser.
 */
let mockNetworkMode = 'normal'; // 'normal' | 'flaky' | 'rate_limit' | 'offline'
let mockFailCounter = 0;

export function setMockNetworkMode(mode) {
  mockNetworkMode = mode;
  mockFailCounter = 0;
}

export function getMockNetworkMode() {
  return mockNetworkMode;
}

function createMockExamPayload() {
  const now = Date.now();
  return {
    attemptId: `att_${now.toString(36)}`,
    serverStartedAt: now,
    serverNow: now,
    durationSeconds: 45 * 60,
    exam: {
      id: 'mock',
      title: 'High-Concurrency Systems & Algorithms Assessment',
      subtitle: 'Mock Exam Mode — 500-Student Resilience Simulator',
      durationMinutes: 45,
      totalMarks: 48,
      negativeMarking: '-1 for incorrect MCQ, 0 for unattempted',
      fullscreenRecommended: true,
      rules: [
        'Your answers are saved locally in your browser immediately on every change.',
        'Background syncing runs automatically at jittered intervals to protect server capacity.',
        'Do not clear browser site data or open the exam in multiple tabs simultaneously.',
        'When the timer reaches 00:00, your exam will lock and auto-submit automatically.',
        'If the network is temporarily busy during submission, keep this tab open while retries complete.',
      ],
      sections: ['Data Structures', 'Algorithms', 'System Design'],
      questions: [
        {
          id: 'q1',
          section: 'Data Structures',
          type: 'mcq',
          marks: 4,
          prompt: 'Which data structure provides O(1) amortized time complexity for both insert and lookup operations under a uniform hash function?',
          options: [
            { id: 'A', label: 'Balanced Binary Search Tree (AVL)' },
            { id: 'B', label: 'Hash Table with Chaining' },
            { id: 'C', label: 'Skip List' },
            { id: 'D', label: 'Min-Heap' },
          ],
        },
        {
          id: 'q2',
          section: 'Data Structures',
          type: 'mcq',
          marks: 4,
          prompt: 'In an LRU Cache supporting O(1) get and put operations, which combination of data structures is standard?',
          options: [
            { id: 'A', label: 'Stack + Queue' },
            { id: 'B', label: 'Hash Map + Doubly Linked List' },
            { id: 'C', label: 'Trie + Priority Queue' },
            { id: 'D', label: 'Segment Tree + Array' },
          ],
        },
        {
          id: 'q3',
          section: 'Data Structures',
          type: 'mcq',
          marks: 4,
          prompt: 'What is the worst-case height of a Red-Black Tree with N internal nodes?',
          options: [
            { id: 'A', label: 'log2(N)' },
            { id: 'B', label: '2 * log2(N + 1)' },
            { id: 'C', label: 'N / 2' },
            { id: 'D', label: 'sqrt(N)' },
          ],
        },
        {
          id: 'q4',
          section: 'Data Structures',
          type: 'numeric',
          marks: 4,
          prompt: 'A complete binary tree has 15 nodes. How many leaf nodes does it contain? (Enter an integer)',
          placeholder: 'e.g. 8',
        },
        {
          id: 'q5',
          section: 'Algorithms',
          type: 'mcq',
          marks: 4,
          prompt: 'Which algorithm finds shortest paths from a single source in a graph with negative edge weights (and detects negative cycles)?',
          options: [
            { id: 'A', label: 'Dijkstra’s Algorithm' },
            { id: 'B', label: 'Bellman-Ford Algorithm' },
            { id: 'C', label: 'Prim’s Algorithm' },
            { id: 'D', label: 'Kruskal’s Algorithm' },
          ],
        },
        {
          id: 'q6',
          section: 'Algorithms',
          type: 'mcq',
          marks: 4,
          prompt: 'What is the time complexity of building a binary heap from an unsorted array of N elements using Floyd’s bottom-up heapify?',
          options: [
            { id: 'A', label: 'O(N log N)' },
            { id: 'B', label: 'O(N)' },
            { id: 'C', label: 'O(log N)' },
            { id: 'D', label: 'O(N^2)' },
          ],
        },
        {
          id: 'q7',
          section: 'Algorithms',
          type: 'mcq',
          marks: 4,
          prompt: 'Which sorting algorithm is guaranteed to be both in-place (O(1) extra space) and O(N log N) worst-case time?',
          options: [
            { id: 'A', label: 'Merge Sort' },
            { id: 'B', label: 'Quick Sort' },
            { id: 'C', label: 'Heap Sort' },
            { id: 'D', label: 'Counting Sort' },
          ],
        },
        {
          id: 'q8',
          section: 'Algorithms',
          type: 'multi',
          marks: 4,
          prompt: 'Select ALL algorithms that use the Divide and Conquer paradigm:',
          options: [
            { id: 'A', label: 'Merge Sort' },
            { id: 'B', label: 'Binary Search' },
            { id: 'C', label: 'Insertion Sort' },
            { id: 'D', label: 'Strassen’s Matrix Multiplication' },
          ],
        },
        {
          id: 'q9',
          section: 'System Design',
          type: 'mcq',
          marks: 4,
          prompt: 'Why should clients add random jitter to retry backoff and periodic sync intervals when 500 students hit a 1 GB RAM backend?',
          options: [
            { id: 'A', label: 'To increase total bandwidth usage' },
            { id: 'B', label: 'To prevent synchronized thundering-herd traffic spikes' },
            { id: 'C', label: 'To bypass TLS encryption' },
            { id: 'D', label: 'To disable browser caching' },
          ],
        },
        {
          id: 'q10',
          section: 'System Design',
          type: 'mcq',
          marks: 4,
          prompt: 'What is the primary purpose of sending an idempotency key on the final exam submission endpoint?',
          options: [
            { id: 'A', label: 'To compress the JSON payload' },
            { id: 'B', label: 'To ensure retried submissions never duplicate or corrupt the attempt' },
            { id: 'C', label: 'To force the browser to reload' },
            { id: 'D', label: 'To skip server authentication' },
          ],
        },
        {
          id: 'q11',
          section: 'System Design',
          type: 'mcq',
          marks: 4,
          prompt: 'Serving the exam UI shell from Cloudflare Pages CDN instead of a 1 GB OCI Node server primarily eliminates:',
          options: [
            { id: 'A', label: 'Client-side JavaScript execution' },
            { id: 'B', label: 'Static asset & SSR CPU/memory load on the origin server' },
            { id: 'C', label: 'The need for localStorage' },
            { id: 'D', label: 'HTTP status codes' },
          ],
        },
        {
          id: 'q12',
          section: 'System Design',
          type: 'short',
          marks: 4,
          prompt: 'In one sentence, explain why final submission sends the complete answer map rather than only the last delta.',
          placeholder: 'Type your concise answer...',
        },
      ],
    },
  };
}

function makeHttpError(status, message) {
  const err = new Error(message);
  err.response = { status, data: { message } };
  return err;
}

async function simulateNetwork(latencyMs = 250) {
  await new Promise((r) => setTimeout(r, latencyMs));
  if (mockNetworkMode === 'offline') {
    throw new Error('Network Error: Simulated offline');
  }
  if (mockNetworkMode === 'rate_limit') {
    mockFailCounter += 1;
    if (mockFailCounter <= 2) {
      throw makeHttpError(429, 'Too Many Requests (429) — Server busy');
    }
  }
  if (mockNetworkMode === 'flaky') {
    mockFailCounter += 1;
    if (mockFailCounter <= 2) {
      throw makeHttpError(503, 'Service Unavailable (503) — Simulated transient spike');
    }
  }
}

/**
 * GET /exam/:id/start
 * Fetches compact exam payload + authoritative server timestamp once at exam start.
 */
export async function fetchExamStart(examId) {
  if (examId === 'mock') {
    await simulateNetwork(180);
    return createMockExamPayload();
  }

  const res = await api.get(`/exam/${examId}/start`, {
    timeout: TRAFFIC_CONFIG.SUBMIT_TIMEOUT_MS,
  });
  return res.data;
}

/**
 * POST /exam/:id/sync
 * Lightweight delta sync sending only changed answers: { attemptId, delta: { qId: answer } }
 */
export async function syncExamDelta(examId, { attemptId, delta }) {
  if (examId === 'mock') {
    await simulateNetwork(180);
    return { ok: true, syncedCount: Object.keys(delta).length, serverNow: Date.now() };
  }

  const res = await api.post(
    `/exam/${examId}/sync`,
    { attemptId, delta, clientTs: Date.now() },
    { timeout: 10_000 }
  );
  return res.data;
}

/**
 * POST /exam/:id/submit
 * Idempotent full-answer final submission.
 * Returns { status: "submitted", receiptId, submittedAt }
 */
export async function submitExamFinal(examId, payload, signal) {
  if (examId === 'mock') {
    await simulateNetwork(350);
    return {
      status: 'submitted',
      receiptId: `RCPT-${payload.examId.toUpperCase()}-${Date.now().toString(36).toUpperCase()}`,
      submittedAt: new Date().toISOString(),
    };
  }

  const res = await api.post(`/exam/${examId}/submit`, payload, {
    timeout: TRAFFIC_CONFIG.SUBMIT_TIMEOUT_MS,
    signal,
  });
  return res.data;
}

