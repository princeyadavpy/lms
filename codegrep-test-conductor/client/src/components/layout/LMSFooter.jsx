import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';

const LMSFooter = () => {
    const { user } = useContext(AuthContext);
    const role = user?.role;

    const links = role === 'Admin'
        ? [
            { to: '/admin', label: 'Dashboard' },
            { to: '/admin/courses', label: 'Courses' },
            { to: '/admin/users', label: 'Users' },
            { to: '/admin/tests', label: 'Exams' },
            { to: '/admin/settings', label: 'Settings' },
        ]
        : role === 'Teacher' || role === 'Recruiter'
            ? [
                { to: '/teacher', label: 'Overview' },
                { to: '/teacher/create-test', label: 'Create Test' },
                { to: '/teacher/my-tests', label: 'My Tests' },
                { to: '/teacher/submissions', label: 'Submissions' },
            ]
            : [
                { to: '/student', label: 'Dashboard' },
                { to: '/student/courses', label: 'Courses' },
                { to: '/student/labs', label: 'Practice Labs' },
                { to: '/student/quizzes', label: 'Quizzes' },
                { to: '/student/exams', label: 'Exams' },
                { to: '/student/profile', label: 'Profile' },
            ];

    return (
        <footer className="mt-auto border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/95 text-[var(--text-muted)] backdrop-blur-md transition-colors duration-200">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-6 gap-y-2 px-4 sm:px-6 lg:px-5 py-3.5 text-xs sm:justify-between">
                <p className="whitespace-nowrap font-medium text-[var(--text-muted)] m-0">
                    © {new Date().getFullYear()} HiGen Labs. All rights reserved.
                </p>
                <nav aria-label="Footer" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-1.5">
                    {links.map((item) => (
                        <Link
                            key={item.to}
                            to={item.to}
                            className="whitespace-nowrap font-medium text-[var(--text-muted)] hover:text-[var(--color-primary)] transition-colors no-underline"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>
            </div>
        </footer>
    );
};

export default LMSFooter;

