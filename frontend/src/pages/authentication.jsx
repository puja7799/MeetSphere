import * as React from 'react';
import TextField from '@mui/material/TextField';
import Snackbar from '@mui/material/Snackbar';
import { AuthContext } from '../contexts/AuthContext';
import Logo from '../components/Logo';
import shared from '../styles/shared.module.css';
import styles from './authentication.module.css';

export default function Authentication() {
    const [username, setUsername] = React.useState();
    const [password, setPassword] = React.useState();
    const [name, setName] = React.useState();
    const [error, setError] = React.useState();
    const [message, setMessage] = React.useState();

    const [formState, setFormState] = React.useState(0);

    const [open, setOpen] = React.useState(false);

    const { handleRegister, handleLogin } = React.useContext(AuthContext);

    const handleAuth = async () => {
        try {
            if (formState === 0) {
                await handleLogin(username, password);
            }
            if (formState === 1) {
                let result = await handleRegister(name, username, password);
                console.log(result);
                setUsername('');
                setMessage(result);
                setOpen(true);
                setError('');
                setFormState(0);
                setPassword('');
            }
        } catch (err) {
            console.log(err);
            let message = err.response.data.message;
            setError(message);
        }
    };

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') {
            handleAuth();
        }
    };

    return (
        <div className={styles.page}>
            <section className={styles.brandPanel} aria-hidden="true">
                <Logo size="lg" />
                <div className={styles.brandCopy}>
                    <h1 className={styles.brandTitle}>Meetings that just work.</h1>
                    <p className={styles.brandText}>
                        Sign in to start or join calls, share your screen, and keep track of
                        every meeting you've ever hosted.
                    </p>
                </div>
                <span className={styles.brandFooter}>apna-video-call</span>
            </section>

            <section className={styles.formPanel}>
                <div className={styles.formCard}>
                    <h2 className={styles.formHeading}>
                        {formState === 0 ? 'Welcome back' : 'Create your account'}
                    </h2>
                    <p className={styles.formSubheading}>
                        {formState === 0
                            ? 'Log in to get back to your meetings.'
                            : 'It takes less than a minute.'}
                    </p>

                    <div className={styles.tabs} role="tablist" aria-label="Authentication mode">
                        <button
                            type="button"
                            role="tab"
                            aria-selected={formState === 0}
                            className={`${styles.tab} ${formState === 0 ? styles.tabActive : ''}`}
                            onClick={() => setFormState(0)}
                        >
                            Sign in
                        </button>
                        <button
                            type="button"
                            role="tab"
                            aria-selected={formState === 1}
                            className={`${styles.tab} ${formState === 1 ? styles.tabActive : ''}`}
                            onClick={() => setFormState(1)}
                        >
                            Sign up
                        </button>
                    </div>

                    <form
                        noValidate
                        onSubmit={(e) => {
                            e.preventDefault();
                            handleAuth();
                        }}
                    >
                        {formState === 1 && (
                            <TextField
                                className={styles.field}
                                margin="none"
                                required
                                fullWidth
                                id="name"
                                label="Full name"
                                name="name"
                                value={name || ''}
                                autoFocus
                                onChange={(e) => setName(e.target.value)}
                            />
                        )}

                        <TextField
                            className={styles.field}
                            margin="none"
                            required
                            fullWidth
                            id="username"
                            label="Username"
                            name="username"
                            value={username || ''}
                            autoFocus={formState === 0}
                            onChange={(e) => setUsername(e.target.value)}
                        />
                        <TextField
                            className={styles.field}
                            margin="none"
                            required
                            fullWidth
                            name="password"
                            label="Password"
                            value={password || ''}
                            type="password"
                            onChange={(e) => setPassword(e.target.value)}
                            onKeyDown={handleKeyDown}
                            id="password"
                        />

                        <p className={styles.errorText} role="alert">{error}</p>

                        <button
                            type="submit"
                            className={`${shared.primaryButton} ${styles.submitButton}`}
                        >
                            {formState === 0 ? 'Log in' : 'Create account'}
                        </button>
                    </form>
                </div>
            </section>

            <Snackbar
                open={open}
                autoHideDuration={4000}
                onClose={() => setOpen(false)}
                message={message}
            />
        </div>
    );
}
