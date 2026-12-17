const PracticeLab = require('../models/PracticeLab');
const judge0Service = require('../services/judge0Service');

// GET /api/labs — List all practice labs
exports.getPracticeLabs = async (req, res) => {
    try {
        const { language, category, difficulty } = req.query;
        let query = { isActive: true };

        if (language && language !== 'all') query.language = language;
        if (category && category !== 'all') query.category = category;
        if (difficulty && difficulty !== 'all') query.difficulty = difficulty;

        // Only show labs assigned to the student's batch, institution, or directly to the student
        if (req.user?.role === 'Student') {
            const userBatchIds = (req.user.batchIds || []).map(b => b?._id || b).filter(Boolean);
            const userInstId = req.user.institutionId?._id || req.user.institutionId || req.user.orgId?._id || req.user.orgId || null;

            const assignmentFilters = [{ assignedStudents: req.user._id }];
            if (userBatchIds.length > 0) {
                assignmentFilters.push({ batchIds: { $in: userBatchIds } });
            }
            if (userInstId) {
                assignmentFilters.push({ institutionId: userInstId, batchIds: { $size: 0 } });
            }
            query.$or = assignmentFilters;
        }

        const labs = await PracticeLab.find(query)
            .populate('institutionId', 'name')
            .populate('batchIds', 'name')
            .sort('createdAt')
            .lean();

        res.status(200).json({ success: true, count: labs.length, data: labs });
    } catch (err) {
        res.status(500).json({ success: false, msg: err.message });
    }
};

// GET /api/labs/:id — Get lab details
exports.getLabById = async (req, res) => {
    try {
        const lab = await PracticeLab.findById(req.params.id).lean();
        if (!lab) return res.status(404).json({ success: false, msg: 'Lab problem not found' });

        // Hide outputs for hidden test cases
        const sanitizedTestCases = (lab.testCases || []).map(tc => ({
            input: tc.isHidden ? '(hidden)' : tc.input,
            output: tc.isHidden ? '(hidden)' : tc.output,
            isHidden: tc.isHidden
        }));

        res.status(200).json({
            success: true,
            data: {
                ...lab,
                testCases: sanitizedTestCases
            }
        });
    } catch (err) {
        res.status(500).json({ success: false, msg: err.message });
    }
};

// POST /api/labs/:id/run — Ad-hoc run with custom input
exports.runLabCode = async (req, res) => {
    try {
        const { source_code, language, language_id, custom_input, stdin } = req.body;
        const result = await judge0Service.executeCode({
            source_code,
            language,
            language_id,
            stdin: custom_input ?? stdin ?? '',
        });
        res.status(200).json({ success: true, data: result });
    } catch (err) {
        res.status(500).json({ success: false, msg: err.message });
    }
};

// POST /api/labs/:id/submit — Submit against all test cases
exports.submitLabCode = async (req, res) => {
    try {
        const { source_code, language, language_id } = req.body;
        const lab = await PracticeLab.findById(req.params.id);
        if (!lab) return res.status(404).json({ success: false, msg: 'Lab not found' });

        const testCases = lab.testCases || [{ input: '', output: 'Hello World', isHidden: false }];
        const evaluation = await judge0Service.evaluateTestCases({
            source_code,
            language,
            language_id,
            testCases,
            maxScore: lab.maxScore || 100,
        });

        res.status(200).json({
            success: true,
            data: evaluation,
        });
    } catch (err) {
        res.status(500).json({ success: false, msg: err.message });
    }
};

// POST /api/labs — Create Practice Lab (Admin/Teacher)
exports.createPracticeLab = async (req, res) => {
    try {
        const lab = await PracticeLab.create(req.body);
        const populated = await PracticeLab.findById(lab._id)
            .populate('institutionId', 'name')
            .populate('batchIds', 'name')
            .lean();
        res.status(201).json({ success: true, data: populated });
    } catch (err) {
        res.status(500).json({ success: false, msg: err.message });
    }
};

// PUT /api/labs/:id — Update Practice Lab (Admin/Teacher)
exports.updatePracticeLab = async (req, res) => {
    try {
        const lab = await PracticeLab.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        )
            .populate('institutionId', 'name')
            .populate('batchIds', 'name')
            .lean();
        if (!lab) return res.status(404).json({ success: false, msg: 'Practice lab not found' });
        res.status(200).json({ success: true, data: lab });
    } catch (err) {
        res.status(500).json({ success: false, msg: err.message });
    }
};

// DELETE /api/labs/:id — Delete Practice Lab (Admin/Teacher)
exports.deletePracticeLab = async (req, res) => {
    try {
        const lab = await PracticeLab.findByIdAndDelete(req.params.id);
        if (!lab) return res.status(404).json({ success: false, msg: 'Practice lab not found' });
        res.status(200).json({ success: true, msg: 'Practice lab deleted' });
    } catch (err) {
        res.status(500).json({ success: false, msg: err.message });
    }
};

