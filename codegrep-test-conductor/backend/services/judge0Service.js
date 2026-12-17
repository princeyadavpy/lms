const axios = require('axios');

// ─────────────────────────────────────────────────────────────────
// Judge0 CE Language ID Mappings
// ─────────────────────────────────────────────────────────────────
const LANGUAGE_IDS = {
    python: 100,      // Python (3.12.5)
    py: 100,
    cpp: 105,         // C++ (GCC 14.1.0)
    'c++': 105,
    c: 103,           // C (GCC 14.1.0)
    java: 91,         // Java (JDK 17.0.6)
    javascript: 97,   // JavaScript (Node.js 20.17.0)
    js: 97,
    typescript: 101,  // TypeScript (5.6.2)
    ts: 101,
    go: 106,          // Go (1.22.0)
    sql: 82,          // SQL (SQLite 3.27.2)
};

function resolveLanguageId(language, language_id) {
    if (language_id && Number.isFinite(Number(language_id))) {
        return Number(language_id);
    }
    const key = String(language || 'python').toLowerCase().trim();
    return LANGUAGE_IDS[key] || 100;
}

// ─────────────────────────────────────────────────────────────────
// Base64 Helpers (UTF-8 safe for special chars & compiler traces)
// ─────────────────────────────────────────────────────────────────
function toBase64(value) {
    if (value === undefined || value === null) return '';
    return Buffer.from(String(value), 'utf8').toString('base64');
}

function fromBase64(value) {
    if (value === undefined || value === null || value === '') return null;
    try {
        return Buffer.from(String(value), 'base64').toString('utf8');
    } catch {
        return String(value);
    }
}

// ─────────────────────────────────────────────────────────────────
// Judge0 API Configuration (never exposed to browser)
// ─────────────────────────────────────────────────────────────────
function getJudge0BaseUrl() {
    const raw = process.env.JUDGE0_API_URL || process.env.JUDGE0_URL || 'https://ce.judge0.com';
    return raw.replace(/\/+$/, '');
}

function getJudge0Headers() {
    const headers = {
        'Content-Type': 'application/json',
    };
    const apiKey = process.env.JUDGE0_API_KEY;
    const baseUrl = getJudge0BaseUrl();

    if (apiKey) {
        if (baseUrl.includes('rapidapi.com')) {
            headers['X-RapidAPI-Key'] = apiKey;
            headers['X-RapidAPI-Host'] = process.env.JUDGE0_RAPIDAPI_HOST || new URL(baseUrl).host;
        } else {
            headers['X-Auth-Token'] = apiKey;
        }
    }
    return headers;
}

function normalizeJudge0Result(raw = {}) {
    return {
        token: raw.token || null,
        stdout: fromBase64(raw.stdout) || '',
        stderr: fromBase64(raw.stderr) || '',
        compile_output: fromBase64(raw.compile_output) || '',
        message: fromBase64(raw.message) || '',
        time: raw.time ?? null,
        memory: raw.memory ?? null,
        exit_code: raw.exit_code ?? null,
        status: raw.status || { id: 13, description: 'Internal Error' },
    };
}

// ─────────────────────────────────────────────────────────────────
// Execute Code (Synchronous wait=true with base64_encoded=true)
// ─────────────────────────────────────────────────────────────────
async function executeCode({
    source_code,
    language,
    language_id,
    stdin = '',
    expected_output,
    cpu_time_limit,
    memory_limit,
    signal,
}) {
    const resolvedLangId = resolveLanguageId(language, language_id);
    const baseUrl = getJudge0BaseUrl();

    const payload = {
        source_code: toBase64(source_code || ''),
        language_id: resolvedLangId,
        stdin: toBase64(stdin || ''),
    };

    if (expected_output !== undefined && expected_output !== null) {
        payload.expected_output = toBase64(expected_output);
    }
    if (cpu_time_limit !== undefined) payload.cpu_time_limit = cpu_time_limit;
    if (memory_limit !== undefined) payload.memory_limit = memory_limit;

    const response = await axios.post(
        `${baseUrl}/submissions?base64_encoded=true&wait=true`,
        payload,
        {
            headers: getJudge0Headers(),
            timeout: 20000,
            signal,
        }
    );

    return normalizeJudge0Result(response.data);
}

// ─────────────────────────────────────────────────────────────────
// Async Submission & Token Polling
// ─────────────────────────────────────────────────────────────────
async function createSubmission({ source_code, language, language_id, stdin = '', signal }) {
    const resolvedLangId = resolveLanguageId(language, language_id);
    const baseUrl = getJudge0BaseUrl();

    const response = await axios.post(
        `${baseUrl}/submissions?base64_encoded=true&wait=false`,
        {
            source_code: toBase64(source_code || ''),
            language_id: resolvedLangId,
            stdin: toBase64(stdin || ''),
        },
        {
            headers: getJudge0Headers(),
            timeout: 15000,
            signal,
        }
    );

    return { token: response.data?.token || null };
}

async function getSubmissionStatus(token, { signal } = {}) {
    if (!token) throw new Error('Submission token is required');
    const baseUrl = getJudge0BaseUrl();

    const response = await axios.get(
        `${baseUrl}/submissions/${encodeURIComponent(token)}?base64_encoded=true`,
        {
            headers: getJudge0Headers(),
            timeout: 10000,
            signal,
        }
    );

    return normalizeJudge0Result(response.data);
}

// ─────────────────────────────────────────────────────────────────
// Evaluate Test Cases (Visible + Hidden, never leaks hidden I/O)
// ─────────────────────────────────────────────────────────────────
async function evaluateTestCases({ source_code, language, language_id, testCases = [], maxScore = 100 }) {
    const resolvedLangId = resolveLanguageId(language, language_id);
    const cases = Array.isArray(testCases) && testCases.length > 0
        ? testCases
        : [{ input: '', output: '', isHidden: false }];

    const results = [];
    let passedCount = 0;

    for (let i = 0; i < cases.length; i++) {
        const tc = cases[i];
        const isHidden = Boolean(tc.isHidden);
        let execRes;

        try {
            execRes = await executeCode({
                source_code,
                language_id: resolvedLangId,
                stdin: tc.input || '',
            });
        } catch (err) {
            execRes = {
                stdout: '',
                stderr: err.message || 'Execution error',
                compile_output: '',
                time: null,
                memory: null,
                status: { id: 13, description: 'Internal Error' },
            };
        }

        const statusId = execRes.status?.id;
        const statusDesc = execRes.status?.description || 'Unknown';
        const actualOutput = (execRes.stdout || '').trim();
        const expectedOutput = (tc.output || '').trim();

        const passed = statusId === 3 && actualOutput === expectedOutput;
        if (passed) passedCount++;

        const effectiveStatus = statusId === 3 && !passed
            ? 'Wrong Answer'
            : statusDesc;

        results.push({
            index: i + 1,
            input: isHidden ? '(hidden)' : (tc.input || ''),
            expectedOutput: isHidden ? '(hidden)' : expectedOutput,
            actualOutput: isHidden ? (passed ? 'Passed' : 'Hidden') : actualOutput,
            passed,
            isHidden,
            time: execRes.time,
            memory: execRes.memory,
            statusId: statusId === 3 && !passed ? 4 : statusId,
            status: effectiveStatus,
            statusDescription: effectiveStatus,
            compile_output: execRes.compile_output || null,
            compileOutput: execRes.compile_output || null,
            stderr: execRes.stderr || null,
        });
    }

    const totalCases = cases.length;
    const scoreAwarded = totalCases > 0 ? Math.round((passedCount / totalCases) * maxScore) : 0;

    return {
        totalCases,
        totalCount: totalCases,
        passedCount,
        failedCount: totalCases - passedCount,
        score: scoreAwarded,
        scoreAwarded,
        maxScore,
        results,
    };
}

// ─────────────────────────────────────────────────────────────────
// Health / Connectivity Check
// ─────────────────────────────────────────────────────────────────
async function getHealthStatus() {
    const baseUrl = getJudge0BaseUrl();
    const start = Date.now();
    const langRes = await axios.get(`${baseUrl}/languages`, {
        headers: getJudge0Headers(),
        timeout: 8000,
    });
    const latencyMs = Date.now() - start;
    const allLanguages = Array.isArray(langRes.data) ? langRes.data : [];
    return {
        success: true,
        mode: 'judge0',
        url: baseUrl,
        latencyMs,
        totalLanguages: allLanguages.length,
        supportedMappings: LANGUAGE_IDS,
        sampleLanguages: allLanguages.slice(0, 12).map((l) => ({ id: l.id, name: l.name })),
    };
}

module.exports = {
    LANGUAGE_IDS,
    resolveLanguageId,
    toBase64,
    fromBase64,
    executeCode,
    createSubmission,
    getSubmissionStatus,
    evaluateTestCases,
    getHealthStatus,
};

