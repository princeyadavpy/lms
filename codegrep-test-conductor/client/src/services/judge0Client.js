import api from '../api/axios';

export const EXEC_STATES = {
    IDLE: 'idle',
    LOADING: 'compiling',
    COMPILING: 'compiling',
    RUNNING: 'running',
    WAITING_INPUT: 'waiting_input',
    FINISHED: 'finished',
    ERROR: 'error',
    STOPPED: 'stopped',
};

export const JUDGE0_LANGUAGE_IDS = {
    python: 100,
    py: 100,
    cpp: 105,
    'c++': 105,
    c: 103,
    java: 91,
    javascript: 97,
    js: 97,
    typescript: 101,
    ts: 101,
    go: 106,
    sql: 82,
};

export const LANGUAGE_OPTIONS = [
    { value: 'cpp', label: 'C++ (GCC 14)', id: 105 },
    { value: 'c', label: 'C (GCC 14)', id: 103 },
    { value: 'python', label: 'Python (3.12)', id: 100 },
    { value: 'java', label: 'Java (JDK 17)', id: 91 },
    { value: 'javascript', label: 'JavaScript (Node 20)', id: 97 },
    { value: 'sql', label: 'SQL (SQLite 3)', id: 82 },
];

export function resolveLanguageId(language, languageId) {
    if (languageId && Number.isFinite(Number(languageId))) {
        return Number(languageId);
    }
    const key = String(language || 'python').toLowerCase().trim();
    return JUDGE0_LANGUAGE_IDS[key] || 100;
}

export function getStarterCode(language = 'python', topicTitle = '') {
    const lang = String(language || 'python').toLowerCase().trim();
    const commentTopic = topicTitle ? ` — ${topicTitle}` : '';

    switch (lang) {
        case 'cpp':
        case 'c++':
            return `#include <iostream>\nusing namespace std;\n\nint main() {\n    // Modern C++ Playground${commentTopic}\n    cout << "Hello from Modern C++!" << endl;\n    return 0;\n}`;
        case 'c':
            return `#include <stdio.h>\n\nint main() {\n    // C Playground${commentTopic}\n    printf("Hello from C!\\n");\n    return 0;\n}`;
        case 'java':
            return `public class Main {\n    public static void main(String[] args) {\n        // Java Playground${commentTopic}\n        System.out.println("Hello from Java!");\n    }\n}`;
        case 'javascript':
        case 'js':
            return `// JavaScript (Node 20) Playground${commentTopic}\nfunction main() {\n    console.log("Hello from JavaScript!");\n}\n\nmain();`;
        case 'sql':
            return `-- SQLite 3 Playground${commentTopic}\nCREATE TABLE learners (id INTEGER PRIMARY KEY, name TEXT, score INTEGER);\nINSERT INTO learners VALUES (1, 'Ada', 98), (2, 'Alan', 95);\nSELECT * FROM learners ORDER BY score DESC;`;
        case 'python':
        default:
            return `# Python 3.12 Playground${commentTopic}\ndef main():\n    print("Hello from Python!")\n\nif __name__ == "__main__":\n    main()`;
    }
}

export function needsInteractiveInput(code = '', language = 'python') {
    const src = String(code || '');
    const lang = String(language || 'python').toLowerCase();

    if (lang === 'cpp' || lang === 'c++') {
        return /\b(cin\s*>>|getline\s*\(|scanf\s*\(|getchar\s*\()/.test(src);
    }
    if (lang === 'c') {
        return /\b(scanf\s*\(|fgets\s*\(|getchar\s*\(|gets\s*\()/.test(src);
    }
    if (lang === 'python' || lang === 'py') {
        return /\b(input\s*\(|sys\.stdin)/.test(src);
    }
    if (lang === 'java') {
        return /\b(Scanner\s*\(|BufferedReader|System\.in)/.test(src);
    }
    if (lang === 'javascript' || lang === 'js') {
        return /\b(readline|fs\.readFileSync\s*\(\s*0|process\.stdin)/.test(src);
    }
    return false;
}

export function extractInputPrompts(code = '', language = 'python') {
    const src = String(code || '');
    const lang = String(language || 'python').toLowerCase();
    const prompts = [];

    const lastLineOf = (str) => {
        const parts = str.split(/\\n|\n/).map((s) => s.trim()).filter(Boolean);
        return parts.length > 0 ? parts[parts.length - 1] : '';
    };

    if (lang === 'python' || lang === 'py') {
        const pyRegex = /\binput\s*\(\s*(['"`])((?:\\.|(?!\1).)*)\1\s*\)/g;
        let m;
        while ((m = pyRegex.exec(src)) !== null) {
            const p = lastLineOf(m[2]);
            if (p) prompts.push(p);
        }
    } else if (lang === 'cpp' || lang === 'c++') {
        const cppRegex = /cout\s*(?:<<\s*[^;"]*)*<<\s*"((?:\\.|[^"\\])*)"\s*;\s*(?:cin\s*>>|getline\s*\()/g;
        let m;
        while ((m = cppRegex.exec(src)) !== null) {
            const p = lastLineOf(m[1]);
            if (p) prompts.push(p);
        }
    } else if (lang === 'c') {
        const cRegex = /printf\s*\(\s*"((?:\\.|[^"\\])*)"[^;]*\)\s*;\s*(?:scanf|fgets|gets)\s*\(/g;
        let m;
        while ((m = cRegex.exec(src)) !== null) {
            const p = lastLineOf(m[1]);
            if (p) prompts.push(p);
        }
    } else if (lang === 'java') {
        const javaRegex = /System\.out\.print(?:ln)?\s*\(\s*"((?:\\.|[^"\\])*)"\s*\)\s*;\s*[^;]{0,60}?\.next/g;
        let m;
        while ((m = javaRegex.exec(src)) !== null) {
            const p = lastLineOf(m[1]);
            if (p) prompts.push(p);
        }
    }

    return prompts;
}

export function getFileExtension(language = 'python') {
    const lang = String(language || 'python').toLowerCase().trim();
    const map = {
        cpp: 'cpp',
        'c++': 'cpp',
        c: 'c',
        python: 'py',
        py: 'py',
        java: 'java',
        javascript: 'js',
        js: 'js',
        typescript: 'ts',
        ts: 'ts',
        go: 'go',
        sql: 'sql',
    };
    return map[lang] || 'txt';
}

export function getDefaultFileName(language = 'python', baseName = 'main') {
    const ext = getFileExtension(language);
    if (ext === 'java') return 'Main.java';
    if (ext === 'sql') return `${baseName === 'main' ? 'query' : baseName}.sql`;
    return `${baseName}.${ext}`;
}

export function downloadTextFile(filename, content) {
    const blob = new Blob([content ?? ''], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

export async function executeJudge0(
    { source_code, language, language_id, stdin = '', expected_output, cpu_time_limit, memory_limit },
    { signal } = {}
) {
    const resolvedId = resolveLanguageId(language, language_id);
    const res = await api.post(
        '/judge0/execute',
        {
            source_code,
            language,
            language_id: resolvedId,
            stdin,
            expected_output,
            cpu_time_limit,
            memory_limit,
        },
        { signal }
    );
    return res.data?.data;
}

export async function getJudge0Status(token) {
    const endpoint = token ? `/judge0/status/${encodeURIComponent(token)}` : '/judge0/status';
    const res = await api.get(endpoint);
    return res.data;
}

export async function evaluateTestCases(
    { source_code, language, language_id, questionId, labId, testCases },
    { signal } = {}
) {
    const resolvedId = resolveLanguageId(language, language_id);
    const res = await api.post(
        '/judge0/testcases',
        {
            source_code,
            language,
            language_id: resolvedId,
            questionId,
            labId,
            testCases,
        },
        { signal }
    );
    return res.data?.data;
}

