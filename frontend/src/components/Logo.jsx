import React from 'react';

/**
 * Shared brand mark. A simple two-tile glyph (representing a connected
 * call) paired with the product wordmark, reused everywhere the brand
 * appears so the identity stays consistent across pages.
 */
export default function Logo({ size = 'md', showWordmark = true, className = '' }) {
    const dims = size === 'sm' ? 22 : size === 'lg' ? 34 : 26;

    return (
        <span
            className={className}
            style={{ display: 'inline-flex', alignItems: 'center', gap: '0.55rem' }}
        >
            <svg
                width={dims}
                height={dims}
                viewBox="0 0 32 32"
                fill="none"
                aria-hidden="true"
                focusable="false"
            >
                <rect x="2" y="6" width="18" height="18" rx="6" fill="#4c6fff" />
                <rect x="13" y="12" width="17" height="13" rx="5" fill="#f5f6f8" fillOpacity="0.92" />
            </svg>
            {showWordmark && (
                <span
                    style={{
                        fontFamily: 'var(--font-display)',
                        fontWeight: 700,
                        fontSize: size === 'sm' ? '1rem' : size === 'lg' ? '1.4rem' : '1.15rem',
                        letterSpacing: '-0.02em',
                        color: 'var(--text-primary)',
                    }}
                >
                    MeetSphere
                </span>
            )}
        </span>
    );
}
