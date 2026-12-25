import styles from './dashboard.module.css'
import { AlgList } from '../components/AlgList'
import { useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react'
import { TextEditor } from '../components/TextEditor';

export function Dashboard() {

    const navigate = useNavigate()

    const [algorithms, setAlgorithms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [selectedAlg, setSelectedAlg] = useState(null)

    useEffect(() => {

        const loadDashboard = async () => {

            const token = localStorage.getItem('token')

            if (!token) {
                navigate('/login', {replace: true})
                return
            }

            try {
                const response = await fetch('http://localhost:8080/api/getAll', {
                    method: 'GET',
                    headers: {
                        'Authorization': `Bearer ${token}`
                    }
                })

                if (response.status === 401) {
                    localStorage.removeItem('token')
                    navigate('/login', { replace: true })
                    return
                }

                if (!response.ok) {
                    throw new Error('Failed to retrieve algorithms.')
                }

                const data = await response.json()

                setAlgorithms(data.algorithms)
                console.log(data.algorithms)
            } catch (err) {
                setError(err.message)
            } finally {
                setLoading(false)
            }

        }

        loadDashboard()

    },[navigate])

    return (
        <div className={styles.container}>
            <div className={styles.topbar}>
                topbar
            </div>
            <main>
                <div className={styles.leftSection}>
                    <div className={styles.leftSpacer}></div>
                    <div className={styles.algList}>
                        <AlgList 
                            algs={algorithms} 
                            loading={loading} 
                            error={error}
                            setSelectedAlg={setSelectedAlg}
                            selectedAlg={selectedAlg}
                        />
                    </div>
                </div>
                <div className={styles.middleSection}>
                    <div className={styles.textEditor}>
                        <TextEditor
                            selectedAlg={selectedAlg}
                        />
                    </div>
                </div>
                <div className={styles.rightSection}>
                    <div className={styles.infoList}>
                        dsadsa
                    </div>
                </div>
                
            </main>
            <div className={styles.footbar}>
                footbar
            </div>
        </div>
    )
}