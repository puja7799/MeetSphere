import React, { useContext, useState } from 'react';
import withAuth from '../utils/withAuth';
import { useNavigate } from 'react-router-dom';
import TextField from '@mui/material/TextField';
import { AuthContext } from '../contexts/AuthContext';
import Topbar from '../components/Topbar';
import CallGridMockup from '../components/CallGridMockup';
import shared from '../styles/shared.module.css';
import styles from './home.module.css';

function HomeComponent() {
    const navigate = useNavigate();
    const [meetingCode, setMeetingCode] = useState('');
    const { addToUserHistory } = useContext(AuthContext);

    const handleJoinVideoCall = async () => {
        if (!meetingCode) return;
        await addToUserHistory(meetingCode);
        navigate(`/${meetingCode}`);
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleJoinVideoCall();
        }
    };

    return (
        <div className={shared.pageShell}>
            <Topbar active="home" />

            <main className={styles.main}>
                <div>
                    <p className={styles.eyebrow}>Dashboard</p>
                    <h1 className={styles.title}>
                        Providing quality video calls, just like quality education
                    </h1>
                    <p className={styles.subtitle}>
                        Start a new meeting or drop in a code to join one that's already running.
                    </p>

                    <div className={styles.joinCard}>
                        <TextField
                            className={styles.joinField}
                            label="Meeting code"
                            placeholder="e.g. 8gk-3xr-plw"
                            variant="outlined"
                            value={meetingCode}
                            onChange={(e) => setMeetingCode(e.target.value)}
                            onKeyDown={handleKeyDown}
                            inputProps={{ 'aria-label': 'Meeting code' }}
                        />
                        <button
                            type="button"
                            className={`${shared.primaryButton} ${styles.joinButton}`}
                            onClick={handleJoinVideoCall}
                            disabled={!meetingCode}
                        >
                            Join meeting
                        </button>
                    </div>
                    <p className={styles.hint}>Don't have a code? Ask the host to share their meeting link.</p>
                </div>

                <div className={styles.visual}>
                    <CallGridMockup />
                </div>
            </main>
        </div>
    );
}

export default withAuth(HomeComponent);
