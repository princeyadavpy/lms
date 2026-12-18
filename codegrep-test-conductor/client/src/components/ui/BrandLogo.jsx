import React from 'react';
import { Link } from 'react-router-dom';
import { COMPANY_LOGO_URL as companyLogo } from '../../utils/supabase/client';

/**
 * Shared HiGen Labs brand lockup matching the official header logo:
 * gradient H mark + "HiGen Labs" + "Empowering the Future with AI".
 */
const BrandLogo = ({ to = '/', className = '', iconClassName = 'h-11 sm:h-12 w-auto', hideTaglineOnMobile = false }) => {
    const content = (
        <>
            <img
                src={companyLogo}
                alt="HiGen Labs"
                className={`${iconClassName} object-contain shrink-0 transition-transform duration-200 group-hover:scale-105`}
            />
            <div className="flex flex-col justify-center min-w-0">
                <span
                    className="text-[17px] sm:text-[19px] font-semibold tracking-[-0.015em] leading-[1.15] text-[var(--text-heading)] truncate"
                    style={{ fontFamily: 'var(--font-heading)' }}
                >
                    HiGen Labs
                </span>
                <span
                    className={`${hideTaglineOnMobile ? 'hidden sm:block' : 'block'} text-[10.5px] sm:text-[11px] font-normal tracking-normal leading-[1.2] text-[var(--text-muted)] mt-0.5 truncate`}
                >
                    Empowering the Future with AI
                </span>
            </div>
        </>
    );

    if (!to) {
        return <div className={`flex items-center gap-2.5 group min-w-0 shrink-0 ${className}`}>{content}</div>;
    }

    return (
        <Link to={to} className={`flex items-center gap-2.5 no-underline group min-w-0 shrink-0 ${className}`}>
            {content}
        </Link>
    );
};

export default BrandLogo;

