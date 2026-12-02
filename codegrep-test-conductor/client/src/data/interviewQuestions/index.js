import { cInterviewQuestions } from './cInterviewQuestions';
import { cppInterviewQuestions } from './cppInterviewQuestions';
import { pythonInterviewQuestions } from './pythonInterviewQuestions';
import { dsaInterviewQuestions } from './dsaInterviewQuestions';

export { cInterviewQuestions, cppInterviewQuestions, pythonInterviewQuestions, dsaInterviewQuestions };

const DSA_MODULE_CONFIG = {
    1: {
        moduleTitle: 'Module 01: Fundamentals of Data Structures & Complexity',
        topicKeys: ['1-1', '1-2', '1-3'],
    },
    2: {
        moduleTitle: 'Module 02: Arrays & Strings',
        topicKeys: ['9-1', '9-2', '1-1'],
    },
    3: {
        moduleTitle: 'Module 03: Linked Lists',
        topicKeys: ['3-1'],
    },
    4: {
        moduleTitle: 'Module 04: Stacks & Queues',
        topicKeys: ['2-1', '2-2', '2-3', '3-2', '3-3', '7-4'],
    },
    5: {
        moduleTitle: 'Module 05: Recursion & Backtracking',
        topicKeys: ['4-1', '4-2', '4-3'],
    },
    6: {
        moduleTitle: 'Module 06: Searching Algorithms',
        topicKeys: ['5-1', '5-2', '5-3'],
    },
    7: {
        moduleTitle: 'Module 07: Sorting Algorithms',
        topicKeys: ['6-1', '6-2', '6-3', '6-4', '6-5', '6-6', '6-7'],
    },
    8: {
        moduleTitle: 'Module 08: Hashing',
        topicKeys: ['8-1', '8-2'],
    },
    9: {
        moduleTitle: 'Module 09: Trees',
        topicKeys: ['7-2', '7-5', '7-6', '7-7', '7-8', '7-14', '7-15'],
    },
    10: {
        moduleTitle: 'Module 10: Advanced Algorithmic Techniques',
        topicKeys: ['6-4', '9-1', '5-2', '5-3', '4-3', '1-3'],
    },
};

// Exact lesson (mod-les) -> topicKey in dsaInterviewQuestions
const DSA_LESSON_TO_TOPIC_KEY = {
    // Module 1
    '1-1': '1-1', '1-2': '1-1', '1-3': '1-1', '1-4': '1-1', '1-5': '1-2',
    '1-6': '1-3', '1-7': '1-2', '1-8': '1-2', '1-9': '1-3', '1-10': '1-2',
    // Module 2
    '2-1': '1-1', '2-2': '1-1', '2-3': '1-1', '2-4': '1-1', '2-5': '1-1',
    '2-6': '1-1', '2-7': '1-1', '2-8': '1-1', '2-9': '9-1', '2-10': '9-1', '2-11': '9-2',
    // Module 3
    '3-1': '3-1', '3-2': '3-1', '3-3': '3-1', '3-4': '3-1', '3-5': '3-1',
    '3-6': '3-1', '3-7': '3-1', '3-8': '3-1', '3-9': '3-1', '3-10': '3-1',
    // Module 4
    '4-1': '2-1', '4-2': '2-1', '4-3': '2-1', '4-4': '2-1', '4-5': '2-2', '4-6': '2-3',
    '4-7': '3-2', '4-8': '3-2', '4-9': '3-2', '4-10': '3-3', '4-11': '3-2', '4-12': '7-4', '4-13': '2-1',
    // Module 5
    '5-1': '4-1', '5-2': '4-1', '5-3': '4-1', '5-4': '4-1', '5-5': '4-2', '5-6': '4-1',
    '5-7': '4-3', '5-8': '4-3', '5-9': '4-3', '5-10': '4-3', '5-11': '4-3', '5-12': '4-3',
    // Module 6
    '6-1': '5-1', '6-2': '5-2', '6-3': '5-2', '6-4': '5-2', '6-5': '5-2', '6-6': '5-3', '6-7': '5-2',
    // Module 7
    '7-1': '6-1', '7-2': '6-2', '7-3': '6-3', '7-4': '6-4', '7-5': '6-5', '7-6': '6-6',
    '7-7': '6-7', '7-8': '6-7', '7-9': '6-7', '7-10': '6-3', '7-11': '6-4', '7-12': '6-5',
    // Module 8
    '8-1': '8-1', '8-2': '8-2', '8-3': '8-1', '8-4': '8-1', '8-5': '8-1', '8-6': '8-2',
    '8-7': '8-2', '8-8': '8-2', '8-9': '8-1', '8-10': '8-1', '8-11': '8-1',
    // Module 9
    '9-1': '7-2', '9-2': '7-2', '9-3': '7-5', '9-4': '7-5', '9-5': '7-5',
    '9-6': '7-7', '9-7': '7-7', '9-8': '7-7', '9-9': '7-7', '9-10': '7-6',
    '9-11': '7-6', '9-12': '7-2', '9-13': '7-6', '9-14': '7-5', '9-15': '7-14',
    // Module 10
    '10-1': '6-4', '10-2': '1-3', '10-3': '1-3', '10-4': '4-3', '10-5': '9-1',
    '10-6': '9-1', '10-7': '9-1', '10-8': '5-2', '10-9': '5-2', '10-10': '5-3',
};

function buildDsaModuleData(moduleIndex, lessonOrder) {
    const safeMod = Math.min(Math.max(1, Number(moduleIndex) || 1), 10);
    const cfg = DSA_MODULE_CONFIG[safeMod] || DSA_MODULE_CONFIG[1];
    const allowedKeys = new Set(cfg.topicKeys);

    const allModules = Object.values(dsaInterviewQuestions);
    const topicMap = new Map();
    const questions = [];

    allModules.forEach((mod) => {
        (mod.topics || []).forEach((t) => {
            if (allowedKeys.has(t.key) && !topicMap.has(t.key)) {
                topicMap.set(t.key, t);
            }
        });
        (mod.questions || []).forEach((q) => {
            if (allowedKeys.has(q.topicKey)) {
                questions.push(q);
            }
        });
    });

    const topics = cfg.topicKeys.map((k) => topicMap.get(k)).filter(Boolean);
    const lessonKey = `${safeMod}-${Number(lessonOrder) || 1}`;
    const targetTopicKey = DSA_LESSON_TO_TOPIC_KEY[lessonKey] || cfg.topicKeys[0];
    const recommendedTopic = topicMap.get(targetTopicKey)?.title || '';

    return {
        moduleTitle: cfg.moduleTitle,
        topics,
        questions,
        recommendedTopic,
    };
}

export function getQuestionsForCourseAndModule({
    courseCode = '',
    courseTitle = '',
    courseCategory = '',
    moduleIndex = 1,
    lessonOrder = 1,
}) {
    const code = (courseCode || '').toUpperCase();
    const title = (courseTitle || '').toLowerCase();
    const cat = (courseCategory || '').toUpperCase();

    const isDsa = cat === 'DSA' || code.includes('DSA') || title.includes('dsa') || title.includes('data structure') || title.includes('algorithm');
    const isCpp = !isDsa && (cat === 'C++' || code.includes('CPP') || title.includes('c++'));
    const isC = !isDsa && !isCpp && (
        cat === 'C' ||
        (code.startsWith('C-') && !code.startsWith('CPP-')) ||
        title.includes('c systems') ||
        title.includes('programming in c') ||
        code === 'C-SYS-101'
    );
    const isPython = !isDsa && (code.includes('PY') || title.includes('python') || cat === 'PYTHON');

    if (isDsa) {
        const safeIndex = Math.min(Math.max(1, Number(moduleIndex) || 1), 10);
        const moduleData = buildDsaModuleData(safeIndex, lessonOrder);
        return {
            courseName: 'Data Structures & Algorithms',
            moduleIndex: safeIndex,
            moduleTitle: moduleData.moduleTitle,
            topics: moduleData.topics,
            questions: moduleData.questions,
            recommendedTopic: moduleData.recommendedTopic,
            totalQuestions: moduleData.questions.length,
        };
    }

    let courseName = 'Python';
    let questionBank = pythonInterviewQuestions;
    let maxModules = 12;

    if (isCpp) {
        courseName = 'C++';
        questionBank = cppInterviewQuestions;
        maxModules = 9;
    } else if (isC) {
        courseName = 'C';
        questionBank = cInterviewQuestions;
        maxModules = 11;
    } else if (isPython) {
        courseName = 'Python';
        questionBank = pythonInterviewQuestions;
        maxModules = 12;
    }

    const safeIndex = Math.min(Math.max(1, Number(moduleIndex) || 1), maxModules);
    const moduleData = questionBank[safeIndex] || questionBank[1] || { moduleTitle: `Module ${safeIndex}`, questions: [], topics: [] };

    return {
        courseName,
        moduleIndex: safeIndex,
        moduleTitle: moduleData.moduleTitle,
        topics: moduleData.topics || [],
        questions: moduleData.questions || [],
        recommendedTopic: '',
        totalQuestions: (moduleData.questions || []).length
    };
}
