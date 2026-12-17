const express = require('express');
const {
    execute,
    healthStatus,
    submissionStatus,
    evaluateTestCases,
} = require('../controllers/judge0Controller');
const { protect } = require('../middlewares/auth');

const router = express.Router();

router.get('/status', healthStatus);
router.get('/status/:token', protect, submissionStatus);
router.post('/execute', protect, execute);
router.post('/testcases', protect, evaluateTestCases);

module.exports = router;

