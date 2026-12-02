import React, { useState, useMemo, useEffect } from 'react';
import {
    Briefcase,
    Building2,
    Calendar,
    ChevronDown,
    ChevronUp,
    Search,
    Code2,
    Sparkles,
    ArrowUpRight,
    BookOpen,
} from 'lucide-react';

const DIFFICULTY_COLORS = {
    Easy: 'bg-emerald-500/12 text-emerald-700 dark:text-emerald-300 border-emerald-500/30',
    Medium: 'bg-amber-500/12 text-amber-700 dark:text-amber-300 border-amber-500/30',
    Hard: 'bg-rose-500/12 text-rose-700 dark:text-rose-300 border-rose-500/30'
};

export default function CompanyQuestionsTab({
    questionsData,
    activeTopicTitle = '',
    onOpenPlayground
}) {
    const { courseName, moduleIndex, moduleTitle, recommendedTopic = '', questions = [] } = questionsData || {};

    const availableTopics = useMemo(() => {
        const set = new Set();
        questions.forEach(q => { if (q.topic) set.add(q.topic); });
        return Array.from(set);
    }, [questions]);

    const [selectedTopic, setSelectedTopic] = useState('All');
    const [selectedCompany, setSelectedCompany] = useState('All');
    const [selectedDifficulty, setSelectedDifficulty] = useState('All');
    const [selectedType, setSelectedType] = useState('All');
    const [searchQuery, setSearchQuery] = useState('');
    const [expandedIds, setExpandedIds] = useState({});

    useEffect(() => {
        if (availableTopics.length === 0) {
            setSelectedTopic('All');
            return;
        }
        if (recommendedTopic && availableTopics.includes(recommendedTopic)) {
            setSelectedTopic(recommendedTopic);
            return;
        }
        if (!activeTopicTitle) {
            setSelectedTopic('All');
            return;
        }
        const stripNum = (s) => s.toLowerCase().replace(/^\d+(\.\d+)?\s*/, '').trim();
        const cleanActive = stripNum(activeTopicTitle);
        const matched = availableTopics.find(t => {
            const cleanT = stripNum(t);
            return cleanT && cleanActive && (cleanT.includes(cleanActive) || cleanActive.includes(cleanT));
        });
        setSelectedTopic(matched || 'All');
    }, [activeTopicTitle, recommendedTopic, availableTopics]);

    const toggleExpand = (id) => {
        setExpandedIds(prev => ({
            ...prev,
            [id]: !prev[id]
        }));
    };

    const toggleAll = (expand) => {
        if (!expand) {
            setExpandedIds({});
        } else {
            const all = {};
            questions.forEach(q => { all[q.id] = true; });
            setExpandedIds(all);
        }
    };

    const companies = useMemo(() => {
        const set = new Set();
        questions.forEach(q => { if (q.company) set.add(q.company); });
        return ['All', ...Array.from(set)];
    }, [questions]);

    const filteredQuestions = useMemo(() => {
        return questions.filter(q => {
            if (selectedTopic !== 'All' && q.topic && q.topic !== selectedTopic) return false;
            if (selectedCompany !== 'All' && q.company !== selectedCompany) return false;
            if (selectedDifficulty !== 'All' && q.difficulty !== selectedDifficulty) return false;
            if (selectedType !== 'All' && q.type !== selectedType) return false;
            if (searchQuery.trim()) {
                const query = searchQuery.toLowerCase();
                const matchQ = q.question?.toLowerCase().includes(query);
                const matchE = q.explanation?.toLowerCase().includes(query);
                const matchC = q.company?.toLowerCase().includes(query);
                const matchT = q.topic?.toLowerCase().includes(query);
                if (!matchQ && !matchE && !matchC && !matchT) return false;
            }
            return true;
        });
    }, [questions, selectedTopic, selectedCompany, selectedDifficulty, selectedType, searchQuery]);

    return (
        <div className="space-y-4 animate-fadeInUp">
            {/* Header Hero Banner */}
            <div className="p-6 rounded-3xl bg-[#1B2A36] dark:bg-[#1B2A36] text-[#F7F4F3] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] relative overflow-hidden">
                <div className="absolute top-0 right-0 -mt-10 -mr-10 w-72 h-72 bg-[#9DB6C9]/15 rounded-full blur-3xl pointer-events-none" />
                <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <div>
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                            <span className="px-2.5 py-1 rounded-full bg-[#9DB6C9]/15 border border-[#9DB6C9]/30 text-[#9DB6C9] font-bold text-xs uppercase tracking-wider flex items-center gap-1.5">
                                <Briefcase className="w-3.5 h-3.5" />
                                {courseName} Interview Question Bank
                            </span>
                            <span className="px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 font-bold text-xs">
                                Module {moduleIndex}
                            </span>
                            {selectedTopic !== 'All' && (
                                <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[#F7F4F3] font-bold text-xs truncate max-w-xs">
                                    {selectedTopic}
                                </span>
                            )}
                        </div>
                        <h2 className="text-xl sm:text-2xl font-extrabold tracking-tight text-[#F7F4F3] m-0">
                            {selectedTopic !== 'All' ? selectedTopic : (moduleTitle || 'Company Interview Questions')}
                        </h2>
                        <p className="text-xs sm:text-sm text-[#D6E1EA] mt-1.5 max-w-2xl font-medium m-0">
                            {selectedTopic !== 'All'
                                ? `Authentic technical interview questions asked at top tech companies for ${selectedTopic} with company name, year, and detailed solutions.`
                                : 'Authentic technical interview questions asked at top tech and product companies with detailed solutions, code examples, and year of occurrence.'
                            }
                        </p>
                    </div>

                    <div className="flex flex-row md:flex-col items-end justify-between md:justify-center gap-1 shrink-0">
                        <div className="text-right">
                            <div className="text-2xl sm:text-3xl font-extrabold text-[#9DB6C9]">
                                {questions.length}+
                            </div>
                            <div className="text-[11px] font-semibold text-[#D6E1EA] uppercase tracking-wider">
                                Curated Questions
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Filter and Search Bar */}
            <div className="p-4 sm:p-5 rounded-2xl bg-[var(--bg-surface)] border border-[var(--border-subtle)] shadow-[var(--shadow-card)] space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div className="relative flex-1">
                        <Search className="w-4 h-4 text-[var(--text-muted)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                        <input
                            type="text"
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            placeholder="Search questions by keyword, topic, or company..."
                            className="th-input pl-9"
                        />
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                        <button
                            type="button"
                            onClick={() => toggleAll(true)}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[var(--text-heading)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer bg-transparent border border-[var(--border-subtle)]"
                        >
                            Expand All
                        </button>
                        <button
                            type="button"
                            onClick={() => toggleAll(false)}
                            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-[var(--text-heading)] hover:bg-[var(--bg-elevated)] transition-colors cursor-pointer bg-transparent border border-[var(--border-subtle)]"
                        >
                            Collapse All
                        </button>
                    </div>
                </div>

                {availableTopics.length > 1 && (
                    <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
                        <span className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider mr-1 flex items-center gap-1">
                            <BookOpen className="w-3 h-3" />
                            Topic:
                        </span>
                        <button
                            type="button"
                            onClick={() => setSelectedTopic('All')}
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                                selectedTopic === 'All'
                                    ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] border-transparent'
                                    : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                            }`}
                        >
                            All Topics ({questions.length})
                        </button>
                        {availableTopics.map(t => {
                            const topicQCount = questions.filter(q => q.topic === t).length;
                            const isSel = selectedTopic === t;
                            return (
                                <button
                                    type="button"
                                    key={t}
                                    onClick={() => setSelectedTopic(t)}
                                    className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                                        isSel
                                            ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] border-transparent'
                                            : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                                    }`}
                                >
                                    {t} ({topicQCount})
                                </button>
                            );
                        })}
                    </div>
                )}

                <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[var(--border-subtle)]">
                    <span className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider mr-1 flex items-center gap-1">
                        <Building2 className="w-3 h-3" />
                        Company:
                    </span>
                    {companies.map(c => (
                        <button
                            type="button"
                            key={c}
                            onClick={() => setSelectedCompany(c)}
                            className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-all cursor-pointer border ${
                                selectedCompany === c
                                    ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] border-transparent'
                                    : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                            }`}
                        >
                            {c}
                        </button>
                    ))}
                </div>

                <div className="flex flex-wrap items-center gap-3 pt-2 border-t border-[var(--border-subtle)]">
                    <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider">Difficulty:</span>
                        {['All', 'Easy', 'Medium', 'Hard'].map(d => (
                            <button
                                type="button"
                                key={d}
                                onClick={() => setSelectedDifficulty(d)}
                                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold cursor-pointer border ${
                                    selectedDifficulty === d
                                        ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] border-transparent'
                                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                                }`}
                            >
                                {d}
                            </button>
                        ))}
                    </div>

                    <div className="flex items-center gap-1.5 flex-wrap">
                        <span className="text-[11px] font-bold text-[var(--text-muted)] uppercase tracking-wider">Type:</span>
                        {['All', 'Conceptual', 'Coding', 'Output Prediction'].map(t => (
                            <button
                                type="button"
                                key={t}
                                onClick={() => setSelectedType(t)}
                                className={`px-2.5 py-0.5 rounded-full text-[11px] font-semibold cursor-pointer border ${
                                    selectedType === t
                                        ? 'bg-[var(--color-primary)] text-[var(--color-primary-text)] border-transparent'
                                        : 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)] hover:border-[var(--border-strong)]'
                                }`}
                            >
                                {t}
                            </button>
                        ))}
                    </div>

                    <div className="ml-auto text-xs text-[var(--text-muted)] font-medium">
                        Showing <strong className="text-[var(--text-heading)]">{filteredQuestions.length}</strong> of {questions.length} questions
                    </div>
                </div>
            </div>

            {/* Questions List */}
            {filteredQuestions.length === 0 ? (
                <div className="p-12 text-center bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] space-y-2">
                    <Briefcase className="w-10 h-10 text-[var(--text-muted)] opacity-50 mx-auto" />
                    <h3 className="text-base font-bold text-[var(--text-heading)] m-0">No questions match your filter criteria</h3>
                    <p className="text-xs text-[var(--text-muted)] m-0">Try resetting the company or difficulty filters above.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {filteredQuestions.map((q, idx) => {
                        const isExpanded = expandedIds[q.id];
                        const diffColor = DIFFICULTY_COLORS[q.difficulty] || 'bg-[var(--bg-elevated)] text-[var(--text-secondary)] border-[var(--border-subtle)]';

                        return (
                            <div
                                key={q.id || idx}
                                className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] shadow-[var(--shadow-card)] hover:border-[var(--border-strong)] transition-all overflow-hidden"
                            >
                                <div
                                    onClick={() => toggleExpand(q.id)}
                                    className="p-5 flex items-start justify-between gap-4 cursor-pointer select-none hover:bg-[var(--bg-elevated)]/40 transition-colors"
                                >
                                    <div className="space-y-2.5 flex-1">
                                        <div className="flex flex-wrap items-center gap-2">
                                            <span className="w-6 h-6 rounded-lg bg-[var(--color-primary)] text-[var(--color-primary-text)] text-xs font-extrabold flex items-center justify-center shrink-0">
                                                #{idx + 1}
                                            </span>
                                            <span className="px-2.5 py-0.5 rounded-full text-xs font-bold border bg-[var(--bg-elevated)] text-[var(--color-primary)] border-[var(--border-subtle)] flex items-center gap-1">
                                                <Building2 className="w-3 h-3" />
                                                {q.company}
                                            </span>
                                            <span className="px-2 py-0.5 rounded-full text-xs font-semibold bg-[var(--bg-elevated)] text-[var(--text-secondary)] border border-[var(--border-subtle)] flex items-center gap-1">
                                                <Calendar className="w-3 h-3" />
                                                Asked in {q.year}
                                            </span>
                                            <span className={`px-2 py-0.5 rounded-full text-[11px] font-bold border ${diffColor}`}>
                                                {q.difficulty}
                                            </span>
                                            <span className="px-2 py-0.5 rounded-full text-[11px] font-medium bg-[var(--bg-elevated)] text-[var(--text-muted)] border border-[var(--border-subtle)]">
                                                {q.type || 'Conceptual'}
                                            </span>
                                            {q.topic && (
                                                <span className="px-2 py-0.5 rounded-full text-[11px] font-semibold bg-[var(--color-accent-soft)] text-[var(--color-primary)] border border-[var(--border-subtle)]">
                                                    {q.topic}
                                                </span>
                                            )}
                                        </div>

                                        <h3 className="text-sm sm:text-base font-bold text-[var(--text-heading)] leading-snug m-0">
                                            {q.question}
                                        </h3>
                                    </div>

                                    <div className="p-2 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-[var(--text-secondary)] shrink-0">
                                        {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                                    </div>
                                </div>

                                {isExpanded && (
                                    <div className="px-5 pb-5 pt-3 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)]/60 space-y-3">
                                        <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-bold text-[var(--text-heading)]">
                                            <span className="flex items-center gap-1.5 text-[var(--color-primary)]">
                                                <Sparkles className="w-3.5 h-3.5" />
                                                Detailed Solution &amp; Interview Explanation
                                            </span>

                                            {onOpenPlayground && q.type === 'Coding' && (
                                                <button
                                                    type="button"
                                                    onClick={(e) => {
                                                        e.stopPropagation();
                                                        onOpenPlayground(q);
                                                    }}
                                                    className="inline-flex items-center gap-1 text-[11px] font-bold text-[var(--color-primary)] bg-[var(--color-accent-soft)] px-2.5 py-1 rounded-lg border border-[var(--border-subtle)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
                                                >
                                                    <Code2 className="w-3 h-3" />
                                                    Try in Code Playground
                                                    <ArrowUpRight className="w-3 h-3" />
                                                </button>
                                            )}
                                        </div>

                                        <div className="p-4 rounded-xl bg-[var(--bg-elevated)] border border-[var(--border-subtle)] text-xs text-[var(--text-body)] font-sans leading-relaxed whitespace-pre-wrap">
                                            {q.explanation}
                                        </div>
                                    </div>
                                )}
                            </div>
                        );
                    })}
                </div>
            )}
        </div>
    );
}
