const PROGRESS_KEY_PREFIX = 'higen_student_progress_';
const NOTES_KEY_PREFIX = 'higen_lesson_notes_';
const LEGACY_PROGRESS_KEY = 'higen_student_progress';
const LEGACY_NOTES_KEY = 'higen_lesson_notes';

export const getUserStorageId = (user) => {
    const id = user?._id || user?.id;
    return id ? String(id) : null;
};

export const clearLegacyStudentStorage = () => {
    try {
        localStorage.removeItem(LEGACY_PROGRESS_KEY);
        localStorage.removeItem(LEGACY_NOTES_KEY);
    } catch {
        // Ignore storage errors
    }
};

export const getLocalStudentProgress = (userId) => {
    clearLegacyStudentStorage();
    if (!userId) return {};
    try {
        return JSON.parse(localStorage.getItem(`${PROGRESS_KEY_PREFIX}${userId}`) || '{}');
    } catch {
        return {};
    }
};

export const setLocalStudentProgress = (userId, progressMap) => {
    clearLegacyStudentStorage();
    if (!userId) return;
    try {
        localStorage.setItem(`${PROGRESS_KEY_PREFIX}${userId}`, JSON.stringify(progressMap || {}));
    } catch {
        // Ignore storage errors
    }
};

export const getLocalLessonNotes = (userId) => {
    clearLegacyStudentStorage();
    if (!userId) return {};
    try {
        return JSON.parse(localStorage.getItem(`${NOTES_KEY_PREFIX}${userId}`) || '{}');
    } catch {
        return {};
    }
};

export const setLocalLessonNotes = (userId, notesMap) => {
    clearLegacyStudentStorage();
    if (!userId) return;
    try {
        localStorage.setItem(`${NOTES_KEY_PREFIX}${userId}`, JSON.stringify(notesMap || {}));
    } catch {
        // Ignore storage errors
    }
};

