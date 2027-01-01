import styles from './LoginForm.module.css'
import { useEffect, useState } from 'react'
import { Link, useNavigate } from "react-router-dom"
import { Eye, EyeOff } from 'lucide-react'


export function LoginForm() {

    const [username,setUsername] = useState("")
    const [password,setPassword] = useState("")
    const [showPassword, setShowPassword] = useState(false)

    const navigate = useNavigate()

    const handlePassChange = (e) => {
        setPassword(e.target.value)
    }

    const handleUsernameChange = (e) => {
        setUsername(e.target.value)
    }

    const handleSubmit = async (e) => {

        e.preventDefault()
        // handle submit here

        try {






        
            const response = await fetch('http://localhost:8080/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({
                username: username,
                password: password
            })
        });

        const data = await response.json()

        if (!response.ok) {
            throw new Error(data.message || 'Invalid username or password')
        }

        localStorage.setItem('token', data.token)

        navigate('/dashboard')

        } catch (error) {
            console.error('Login failed:', error)
        }
    }

    return(
        <div className={styles.loginForm}>
            <h1>Welcome</h1>
            <span>Sign in to access your dashboard</span>
            <form onSubmit={handleSubmit}>
                <div className={styles.textEntry}>
                    <label htmlFor="username">Username</label>
                    <input
                        type="text"
                        value={username} 
                        placeholder="username"  
                        required 
                        onChange={handleUsernameChange}
                    />
                </div>
                <div className={styles.textEntry}>
                    <label htmlFor="password">Password</label>

                    <div className={styles.passwordInput}>
                        <input
                            id="password"
                            type={showPassword ? "text" : "password"}
                            value={password}
                            placeholder="••••••••"
                            required
                            onChange={handlePassChange}
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className={styles.passwordToggle}
                        >
                            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                        </button>
                    </div>
                </div>
                <div className={styles.submit}>
                    <button type="submit">Login</button>
                </div>     
            </form>
            <Link to={'/register'}>Register here</Link>
        </div>
    )
}