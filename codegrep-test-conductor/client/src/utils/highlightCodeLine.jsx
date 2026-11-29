import React from 'react';

/**
 * Lightweight syntax highlighter for code blocks (C++, C, Python, JavaScript, Java).
 * Colors ONLY the code tokens (keywords, strings, comments, numbers, built-ins)
 * with accessible Light Mode and Dark Mode contrast.
 */
export function highlightCodeLine(line, lang = 'cpp') {
    const strLine = String(line ?? '');
    const l = String(lang || 'cpp').toLowerCase();
    const isPy = l === 'python' || l === 'py';

    const tokenRegex = isPy
        ? /(#.*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(def|class|return|if|elif|else|while|for|in|import|from|as|try|except|finally|raise|yield|with|assert|break|continue|pass|lambda|True|False|None|and|or|not|is)\b|\b(print|len|range|int|str|float|list|dict|set|tuple|sum|max|min|round|abs|type|id|open|zip|enumerate|input|isinstance|sorted|append|pop)\b|\b(\d+(?:\.\d+)?)\b/g
        : /(\/\/.*$|\/\*[\s\S]*?\*\/|^\s*#\s*(?:include|define|ifdef|ifndef|endif|pragma).*$)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|\b(int|void|char|float|double|long|short|unsigned|signed|bool|auto|const|static|struct|class|public|private|protected|template|typename|namespace|using|return|if|else|switch|case|default|for|while|do|break|continue|new|delete|nullptr|true|false|sizeof|let|const|var|function|async|await|throw|try|catch|NULL)\b|\b(printf|scanf|malloc|calloc|realloc|free|cout|cin|endl|vector|stack|queue|priority_queue|map|unordered_map|set|string|pair|swap|sort|push|pop|top|front|back|empty|size|length|Math|console|log|push_back)\b|\b(\d+(?:\.\d+)?)\b/g;

    const parts = [];
    let lastIdx = 0;
    let match;
    let key = 0;

    while ((match = tokenRegex.exec(strLine)) !== null) {
        if (match.index > lastIdx) {
            parts.push(<span key={key++}>{strLine.slice(lastIdx, match.index)}</span>);
        }
        const [full, comment, str, kw, builtin, num] = match;
        if (comment) {
            parts.push(<span key={key++} className="text-slate-500 dark:text-slate-400 italic">{full}</span>);
        } else if (str) {
            parts.push(<span key={key++} className="text-emerald-700 dark:text-emerald-300 font-medium">{full}</span>);
        } else if (kw) {
            parts.push(<span key={key++} className="text-purple-700 dark:text-purple-400 font-semibold">{full}</span>);
        } else if (builtin) {
            parts.push(<span key={key++} className="text-[#1E5E5E] dark:text-[#5CE1D2] font-semibold">{full}</span>);
        } else if (num) {
            parts.push(<span key={key++} className="text-amber-700 dark:text-amber-300 font-medium">{full}</span>);
        } else {
            parts.push(<span key={key++}>{full}</span>);
        }
        lastIdx = tokenRegex.lastIndex;
    }

    if (lastIdx < strLine.length) {
        parts.push(<span key={key++}>{strLine.slice(lastIdx)}</span>);
    }

    return parts.length > 0 ? parts : ' ';
}

