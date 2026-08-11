import React from 'react';
import { useNavigate } from 'react-router-dom';
import IconButton from '@mui/material/IconButton';
import RestoreIcon from '@mui/icons-material/Restore';
import Logo from './Logo';
import shared from '../styles/shared.module.css';

/**
 * Top navigation for authenticated pages (Home, History). Extracted so the
 * nav markup and behavior lives in one place instead of being duplicated
 * per page.
 */
export default function Topbar({ active }) {
    const navigate = useNavigate();

    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/auth');
    };

    return (
        <header className={shared.topbar}>
            <Logo size="sm" />
            <nav className={shared.topbarActions} aria-label="Account">
                {active !== 'history' && (
                    <IconButton
                        aria-label="View meeting history"
                        onClick={() => navigate('/history')}
                        size="small"
                    >
                        <RestoreIcon fontSize="small" />
                    </IconButton>
                )}
                {active === 'history' && (
                    <button
                        type="button"
                        className={shared.iconTextButton}
                        onClick={() => navigate('/home')}
                    >
                        Home
                    </button>
                )}
                <button type="button" className={shared.logoutButton} onClick={handleLogout}>
                    Log out
                </button>
            </nav>
        </header>
    );
}
