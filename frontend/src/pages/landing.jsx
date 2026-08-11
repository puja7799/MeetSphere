import React from 'react';
import { useNavigate } from 'react-router-dom';
import VideocamRoundedIcon from '@mui/icons-material/VideocamRounded';
import LockRoundedIcon from '@mui/icons-material/LockRounded';
import BoltRoundedIcon from '@mui/icons-material/BoltRounded';
import Logo from '../components/Logo';
import CallGridMockup from '../components/CallGridMockup';
import styles from './landing.module.css';

const FEATURES = [
    {
        icon: <VideocamRoundedIcon fontSize="small" />,
        title: 'HD video, instantly',
        text: 'Start a call in one click — no downloads, no waiting rooms to configure.',
    },
    {
        icon: <BoltRoundedIcon fontSize="small" />,
        title: 'Join with a code',
        text: 'Share a short meeting code and anyone can hop in from the browser.',
    },
    {
        icon: <LockRoundedIcon fontSize="small" />,
        title: 'Private by default',
        text: 'Calls are peer-to-peer, so your video stays between participants.',
    },
];

export default function LandingPage() {
    const navigate = useNavigate();

    return (
        <div className={styles.page}>
            <nav className={styles.nav} aria-label="Primary">
                <Logo />
                <div className={styles.navLinks}>
                    <button type="button" className={styles.navLink} onClick={() => navigate('/aljk23')}>
                        Join as guest
                    </button>
                    <button type="button" className={styles.navLink} onClick={() => navigate('/auth')}>
                        Register
                    </button>
                    <button type="button" className={styles.navCta} onClick={() => navigate('/auth')}>
                        Log in
                    </button>
                </div>
            </nav>

            <main>
                <section className={styles.hero}>
                    <div>
                        <span className={styles.eyebrow}>
                            <span className={styles.eyebrowDot} aria-hidden="true" />
                            Live &amp; peer-to-peer
                        </span>
                        <h1 className={styles.heroTitle}>
                            <span className={styles.heroAccent}>Work Together</span> From Anywhere
                        </h1>
                        <p className={styles.heroSubtitle}>
                            Experience secure HD video meetings with screen sharing, live chat, and seamless collaboration—designed for teams, students, and professionals.
                        </p>
                        <div className={styles.heroActions}>
                            <button type="button" className={styles.primaryCta} onClick={() => navigate('/auth')}>
                                Get started
                            </button>
                            <button
                                type="button"
                                className={styles.quickJoin}
                                onClick={() => navigate('/aljk23')}
                                aria-label="Join a meeting as a guest"
                            >
                                Join with a code
                                <span className={styles.quickJoinKbd}>guest</span>
                            </button>
                        </div>
                    </div>
                    <div className={styles.heroVisual}>
                        <CallGridMockup />
                    </div>
                </section>

                <section className={styles.features} aria-label="Product highlights">
                    {FEATURES.map((f) => (
                        <div className={styles.featureCard} key={f.title}>
                            <span className={styles.featureIcon} aria-hidden="true">
                                {f.icon}
                            </span>
                            <h2 className={styles.featureTitle}>{f.title}</h2>
                            <p className={styles.featureText}>{f.text}</p>
                        </div>
                    ))}
                </section>
            </main>
        </div>
    );
}
