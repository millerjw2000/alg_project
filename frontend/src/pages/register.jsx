import styles from './register.module.css'
import { RegistrationForm } from '../components/RegistrationForm'

export function Register() {
    return (
        <div className={styles.container}>
            <RegistrationForm/>
        </div>
    )
}