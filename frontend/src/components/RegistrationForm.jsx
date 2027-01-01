
import styles from './RegistrationForm.module.css'
import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Eye, EyeOff } from 'lucide-react'

export function RegistrationForm() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')
    const [confirmPassword, setConfirmPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [showConfirmPassword, setShowConfirmPassword] = useState(false)

    const [error, setError] = useState('')
    const [loading, setLoading] = useState(false)

    const navigate = useNavigate()

    const handleSubmit = async (e) => {
        e.preventDefault()
        setError('')

        if (password !== confirmPassword) {
            setError('Passwords do not match.')
            return
        }

        if (!username.trim()) {
            setError('Please enter a username.')
            return
        }

        setLoading(true)

        try {
            
            const regResponse = await fetch('http://localhost:8080/auth/register', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: username.trim(),
                    password: password
                })
            })

            const regData = await regResponse.json().catch(() => ({}))

            if (!regResponse.ok) {
                throw new Error(regData.message || 'Registration failed.')
            }

            const logResponse = await fetch('http://localhost:8080/auth/login', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    username: username.trim(),
                    password: password
                })
            })

            const logData = await logResponse.json().catch(() => ({}))

            if (!logResponse.ok) {
                throw new Error(logData.message || 'Account created, but automatic login failed.')
            }

            if (!logData.token) {
                throw new Error('Registration succeeded, but no authentication token was returned.')
            }

            localStorage.setItem('token', logData.token)
            navigate('/dashboard')

        } catch (err) {
            setError(err.message || 'Something went wrong. Please try again.')
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className={styles.registrationForm}>

            <h1>Create Your Account</h1>
            <span>Sign up to begin using the platform</span>

            <form onSubmit={handleSubmit}>
                <div className={styles.textEntry}>
                    <label htmlFor="username">Username</label>
                    <input
                        id="username"
                        name="username"
                        type="text"
                        value={username}
                        placeholder="username"
                        autoComplete="username"
                        required
                        disabled={loading}
                        onChange={(e) => setUsername(e.target.value)}
                    />
                </div>

                <div className={styles.textEntry}>
                    <label htmlFor="password">Password</label>

                    <div className={styles.passwordInput}>
                        <input
                            id="password"
                            name="password"
                            type={showPassword ? 'text' : 'password'}
                            value={password}
                            placeholder="••••••••"
                            autoComplete="new-password"
                            required
                            disabled={loading}
                            onChange={(e) => setPassword(e.target.value)}
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className={styles.passwordToggle}
                            aria-label={showPassword ? 'Hide password' : 'Show password'}
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>

                <div className={styles.textEntry}>
                    <label htmlFor="confirmPassword">Confirm Password</label>

                    <div className={styles.passwordInput}>
                        <input
                            id="confirmPassword"
                            name="confirmPassword"
                            type={showConfirmPassword ? 'text' : 'password'}
                            value={confirmPassword}
                            placeholder="••••••••"
                            autoComplete="new-password"
                            required
                            disabled={loading}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                        />

                        <button
                            type="button"
                            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                            className={styles.passwordToggle}
                            aria-label={showConfirmPassword ? 'Hide password' : 'Show password'}
                        >
                            {showConfirmPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>

                {error && (
                    <div className={styles.errorMessage} role="alert">
                        {error}
                    </div>
                )}

                <div className={styles.submit}>
                    <button type="submit" disabled={loading}>
                        {loading ? 'Registering...' : 'Register'}
                    </button>
                </div>
            </form>

            <span>
                Already have an account? <Link to="/">Login</Link>
            </span>

        </div>
    )
}
