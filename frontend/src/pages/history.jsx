import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import VideocamRoundedIcon from '@mui/icons-material/VideocamRounded';
import Topbar from '../components/Topbar';
import shared from '../styles/shared.module.css';
import styles from './history.module.css';

export default function History() {
    const { getHistoryOfUser } = useContext(AuthContext);
    const [meetings, setMeetings] = useState([]);

    useEffect(() => {
        const fetchHistory = async () => {
            try {
                const history = await getHistoryOfUser();
                setMeetings(history);
            } catch {
                // IMPLEMENT SNACKBAR
            }
        };

        fetchHistory();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, []);

    const formatDate = (dateString) => {
        const date = new Date(dateString);
        const day = date.getDate().toString().padStart(2, '0');
        const month = (date.getMonth() + 1).toString().padStart(2, '0');
        const year = date.getFullYear();
        return `${day}/${month}/${year}`;
    };

    return (
        <div className={shared.pageShell}>
            <Topbar active="history" />

            <main className={styles.main}>
                <div className={styles.header}>
                    <p className={styles.eyebrow}>Activity</p>
                    <h1 className={styles.title}>Meeting history</h1>
                </div>

                {meetings.length !== 0 ? (
                    <ul className={styles.list}>
                        {meetings.map((e, i) => (
                            <li className={styles.row} key={i}>
                                <div className={styles.rowMain}>
                                    <span className={styles.rowIcon} aria-hidden="true">
                                        <VideocamRoundedIcon fontSize="small" />
                                    </span>
                                    <span className={styles.code}>{e.meetingCode}</span>
                                </div>
                                <time className={styles.date} dateTime={e.date}>
                                    {formatDate(e.date)}
                                </time>
                            </li>
                        ))}
                    </ul>
                ) : (
                    <div className={styles.empty}>
                        <p className={styles.emptyTitle}>No meetings yet</p>
                        <p className={styles.emptyText}>Meetings you join will show up here.</p>
                    </div>
                )}
            </main>
        </div>
    );
}
