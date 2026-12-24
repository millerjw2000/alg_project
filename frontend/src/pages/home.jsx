import styles from './home.module.css'
import { LoginForm } from '../components/LoginForm'

export function Home() {
    return (
        <>
            <div className={styles.container}>
                <div className={styles.leftSection}>
                    populate this w/ some cool stuff eventually
                </div>
                <div className={styles.rightSection}>
                    <LoginForm/>
                </div>
            </div>
        </>
    )
}