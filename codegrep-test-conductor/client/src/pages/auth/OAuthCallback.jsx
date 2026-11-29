import { useEffect, useContext } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { AuthContext } from '../../contexts/AuthContext';

/**
 * OAuth Callback page — receives token from Google redirect and stores it
 * Route: /auth/oauth-callback?token=...&name=...&role=...
 */
export default function OAuthCallback() {
    const navigate = useNavigate();
    const location = useLocation();
    const { checkUser } = useContext(AuthContext);

    useEffect(() => {
        const params = new URLSearchParams(location.search);
        const token = params.get('token');
        const role = params.get('role');

        if (token) {
            localStorage.setItem('token', token);

            checkUser().then(() => {
                const redirectMap = {
                    Admin: '/admin',
                    Teacher: '/teacher',
                    Student: '/student',
                    Recruiter: '/teacher'
                };
                navigate(redirectMap[role] || '/student', { replace: true });
            });
        } else {
            navigate('/login?error=oauth_failed', { replace: true });
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    return (
        <div className="flex flex-col items-center justify-center h-screen w-screen bg-[var(--bg-page)] text-[var(--text-heading)] gap-4">
            <div className="w-11 h-11 rounded-full border-3 border-[var(--border-subtle)] border-t-[var(--color-primary)] animate-spin" />
            <p className="text-sm font-medium text-[var(--text-muted)]">Completing sign-in...</p>
        </div>
    );
}
