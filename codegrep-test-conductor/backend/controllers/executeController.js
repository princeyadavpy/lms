const Question = require('../models/Question');
const judge0Service = require('../services/judge0Service');

// ─────────────────────────────────────────────────────────────────
// GET /api/execute/health  — Judge0 connectivity check
// ─────────────────────────────────────────────────────────────────
exports.healthCheck = async (req, res) => {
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

// ─────────────────────────────────────────────────────────────────
// POST /api/execute/run  — Ad-hoc single run
// ─────────────────────────────────────────────────────────────────
exports.runCode = async (req, res) => {
    try {
        const { source_code, language, language_id, stdin = '' } = req.body;
        const result = await judge0Service.executeCode({
            source_code,
            language,
            language_id,
            stdin,
        });
        res.status(200).json({ success: true, data: result });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, msg: err.message || 'Execution engine failed to respond' });
    }
};

// ─────────────────────────────────────────────────────────────────
// POST /api/execute/testcases — Evaluate against questionId or test_cases
// ─────────────────────────────────────────────────────────────────
exports.runTestCases = async (req, res) => {
    try {
        const { source_code, language, language_id, questionId, test_cases, testCases } = req.body;
        let targetCases = Array.isArray(testCases)
            ? testCases
            : (Array.isArray(test_cases) ? test_cases : []);
        let maxScore = 100;

        if (questionId) {
            const question = await Question.findById(questionId);
            if (!question) {
                return res.status(404).json({ success: false, msg: 'Question not found' });
            }
            targetCases = question.testCases || [];
            maxScore = question.marks || 100;
        }

        const evaluation = await judge0Service.evaluateTestCases({
            source_code,
            language,
            language_id,
            testCases: targetCases,
            maxScore,
        });

        res.status(200).json({
            success: true,
            data: { questionId: questionId || null, ...evaluation },
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, msg: err.message });
    }
};

// ─────────────────────────────────────────────────────────────────
// POST /api/execute/submit  — Run against all test cases of a question
// ─────────────────────────────────────────────────────────────────
exports.submitCode = async (req, res) => {
    try {
        const { source_code, language, language_id, questionId } = req.body;

        if (!source_code || (!language_id && !language) || !questionId) {
            return res.status(400).json({ success: false, msg: 'source_code, language/language_id and questionId are required' });
        }

        const question = await Question.findById(questionId);
        if (!question) return res.status(404).json({ success: false, msg: 'Question not found' });
        if (question.type !== 'Coding') {
            return res.status(400).json({ success: false, msg: 'submitCode is only valid for Coding questions' });
        }

        const evaluation = await judge0Service.evaluateTestCases({
            source_code,
            language,
            language_id,
            testCases: question.testCases || [],
            maxScore: question.marks || 100,
        });

        res.status(200).json({
            success: true,
            data: { questionId, ...evaluation },
        });
    } catch (err) {
        console.error(err);
        res.status(500).json({ success: false, msg: err.message });
    }
};
