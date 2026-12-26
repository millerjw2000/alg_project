import styles from './dashboard.module.css'
import { AlgList } from '../components/AlgList'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { TextEditor } from '../components/TextEditor'

export function Dashboard() {

    const navigate = useNavigate()

    const [algorithms, setAlgorithms] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [selectedAlg, setSelectedAlg] = useState(null)

    const [currentAlg, setCurrentAlg] = useState(null);
    const [loadingAlg, setLoadingAlg] = useState(false);
    const [algError, setAlgError] = useState(null);

    useEffect(() => {
        if (!selectedAlg) {
            setCurrentAlg(null);
            return;
        }

        const loadAlgorithm = async () => {
            
            setLoadingAlg(true);
            setAlgError(null);

            try {
                const token = localStorage.getItem('token');

                const response = await fetch(
                    `http://localhost:8080/api/get/${selectedAlg}`,
                    {
                        method: 'GET',
                        headers: {
                            'Authorization': `Bearer ${token}`
                        }
                    }
                );

                if (!response.ok) {
                    throw new Error('Failed to retrieve algorithm.');
                }

                const data = await response.json();

                setCurrentAlg(data.algorithms[0]);
            } catch (err) {
                setAlgError(err.message);
                setCurrentAlg(null);
            } finally {
                setLoadingAlg(false);
            }
        };

        loadAlgorithm();
    }, [selectedAlg]);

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
                            currentAlg={currentAlg}
                            loading={loadingAlg}
                            error={algError}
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