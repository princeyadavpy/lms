import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import LMSNavbar from '../../components/layout/LMSNavbar';
import LMSFooter from '../../components/layout/LMSFooter';

const StudentLayout = () => {
    const location = useLocation();
    const isFullScreenLearn = location.pathname.includes('/courses/') && location.pathname.includes('/learn');

    return (
        <div className="lms-section min-h-screen flex flex-col w-full overflow-x-clip bg-[var(--bg-page)] text-[var(--text-body)]">
            <LMSNavbar />
            {isFullScreenLearn ? (
                <main className="flex-1 w-full flex flex-col p-0 m-0 overflow-hidden">
                    <Outlet />
                </main>
            ) : (
                <>
                    <main className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 py-4">
                        <Outlet />
                    </main>
                    <LMSFooter />
                </>
            )}
        </div>
    );
};

export default StudentLayout;
