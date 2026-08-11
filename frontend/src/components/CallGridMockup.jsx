import React from 'react';
import styles from './CallGridMockup.module.css';

const participants = [
    { initials: 'AK', color: '#4c6fff' },
    { initials: 'RS', color: '#34d399' },
    { initials: 'MP', color: '#ff6b4a' },
    { initials: 'JT', color: '#a78bfa' },
];

/**
 * A decorative, self-contained illustration of an in-call grid used to give
 * the product a visual identity on marketing/dashboard surfaces, without
 * depending on real screenshots or external image assets.
 */
export default function CallGridMockup() {
    return (
        <div className={styles.frame} aria-hidden="true">
            <div className={styles.chrome}>
                <span className={styles.dot} />
                <span className={styles.dot} />
                <span className={styles.dot} />
                <span className={styles.codeChip}>meet / 8gk-3xr-plw</span>
            </div>
            <div className={styles.grid}>
                {participants.map((p, i) => (
                    <div key={i} className={styles.tile} style={{ '--tile-color': p.color }}>
                        <span className={styles.avatar}>{p.initials}</span>
                    </div>
                ))}
            </div>
            <div className={styles.controlBar}>
                <span className={styles.pill} />
                <span className={`${styles.pill} ${styles.pillDanger}`} />
                <span className={styles.pill} />
                <span className={styles.pill} />
            </div>
        </div>
    );
}
