const judge0Service = require('../services/judge0Service');
const Question = require('../models/Question');
const PracticeLab = require('../models/PracticeLab');

/**
 * POST /api/judge0/execute
 * Executes source code on Judge0 (single run or async submission).
 */
exports.execute = async (req, res) => {
    try {
        const {
            source_code,
            language,
            language_id,
            stdin = '',
            expected_output,
            wait = true,
            cpu_time_limit,
            memory_limit,
        } = req.body;

        if (!source_code || !String(source_code).trim()) {
            return res.status(400).json({ success: false, msg: 'source_code is required' });
        }

        if (wait === false) {
            const created = await judge0Service.createSubmission({
                source_code,
                language,
                language_id,
                stdin,
            });
            return res.status(200).json({ success: true, data: created });
        }

        const result = await judge0Service.executeCode({
            source_code,
            language,
            language_id,
            stdin,
            expected_output,
            cpu_time_limit,
            memory_limit,
        });

        return res.status(200).json({ success: true, data: result });
    } catch (err) {
        const status = err.response?.status || 500;
        const msg = err.response?.data?.message || err.response?.data?.error || err.message || 'Judge0 execution failed';
        console.error('Judge0 execute error:', msg);
        return res.status(status >= 400 && status < 600 ? status : 500).json({
            success: false,
            msg,
        });
    }
};

/**
 * GET /api/judge0/status
 * Public health & language mapping check.
 */
exports.healthStatus = async (req, res) => {
    try {
        const health = await judge0Service.getHealthStatus();
        return res.status(200).json(health);
    } catch (err) {
        return res.status(503).json({
            success: false,
            mode: 'judge0',
            error: err.message,
            hint: 'Judge0 may be down or unreachable. Check JUDGE0_API_URL / JUDGE0_URL in .env',
        });
    }
};

/**
 * GET /api/judge0/status/:token
 * Polls a Judge0 submission token and returns base64-decoded metrics & outputs.
 */
exports.submissionStatus = async (req, res) => {
    try {
        const { token } = req.params;
        if (!token) {
            return res.status(400).json({ success: false, msg: 'Submission token is required' });
        }
        const result = await judge0Service.getSubmissionStatus(token);
        return res.status(200).json({ success: true, data: result });
    } catch (err) {
        const status = err.response?.status || 500;
        return res.status(status >= 400 && status < 600 ? status : 500).json({
            success: false,
            msg: err.message || 'Failed to fetch Judge0 submission status',
        });
    }
};

/**
 * POST /api/judge0/testcases
 * Evaluates code against a Question, PracticeLab, or provided testCases.
 * Hidden test cases are evaluated on the backend and never leaked to the client.
 */
exports.evaluateTestCases = async (req, res) => {
    try {
        const {
            source_code,
            language,
            language_id,
            questionId,
            labId,
            testCases,
            test_cases,
        } = req.body;

        if (!source_code || !String(source_code).trim()) {
            return res.status(400).json({ success: false, msg: 'source_code is required' });
        }

        let targetCases = [];
        let maxScore = 100;

        if (questionId) {
            const question = await Question.findById(questionId);
            if (!question) {
                return res.status(404).json({ success: false, msg: 'Question not found' });
            }
            targetCases = question.testCases || [];
            maxScore = question.marks || 100;
        } else if (labId) {
            const lab = await PracticeLab.findById(labId);
            if (!lab) {
                return res.status(404).json({ success: false, msg: 'Lab not found' });
            }
            targetCases = lab.testCases || [];
            maxScore = lab.maxScore || 100;
        } else {
            targetCases = Array.isArray(testCases)
                ? testCases
                : (Array.isArray(test_cases) ? test_cases : []);
        }

        const evaluation = await judge0Service.evaluateTestCases({
            source_code,
            language,
            language_id,
            testCases: targetCases,
            maxScore,
        });

        return res.status(200).json({
            success: true,
            data: {
                questionId: questionId || null,
                labId: labId || null,
                ...evaluation,
            },
        });
    } catch (err) {
        console.error('Judge0 testcases error:', err.message);
        return res.status(500).json({
            success: false,
            msg: err.message || 'Test case evaluation failed',
        });
    }
};

