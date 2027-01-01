import styles from './dashboard.module.css'
import { AlgList } from '../components/AlgList'
import { useNavigate } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { TextEditor } from '../components/TextEditor'
import { Output } from '../components/Output'
import { InfoList } from '../components/InfoList'
import { GrGithub } from "react-icons/gr";

export function Dashboard() {

    const navigate = useNavigate()

    const [algorithms, setAlgorithms] = useState([])
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(null)
    const [selectedAlg, setSelectedAlg] = useState(null)

    const [currentAlg, setCurrentAlg] = useState(null);
    const [loadingAlg, setLoadingAlg] = useState(false);
    const [algError, setAlgError] = useState(null);

    const [executionResult, setExecutionResult] = useState(null)

    const [test,setTest] = useState('test')

    const updateDescription = async (id, description, contents) => {

        const token = localStorage.getItem('token')

        const response = await fetch('http://localhost:8080/api/update', {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                id,
                name: currentAlg.name,
                desc: description,
                contents
            })
        })

        if (!response.ok) {
            throw new Error('Failed to update description.')
        }

        const data = await response.json()

        setAlgorithms(data.algorithms)
        setCurrentAlg(prev => ({
            ...prev,
            description
        }))
    }

    const renameAlgorithm = async (id, newName) => {
        const token = localStorage.getItem('token')

        // Retrieve the existing algorithm and its contents
        const getResponse = await fetch(
            `http://localhost:8080/api/get/${id}`,
            {
                method: 'GET',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
        )

        if (!getResponse.ok) {
            throw new Error('Failed to retrieve algorithm.')
        }

        const getData = await getResponse.json()
        const alg = getData.algorithms[0]

        // Update the algorithm while preserving its contents
        const updateResponse = await fetch(
            'http://localhost:8080/api/update',
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    id: id,
                    name: newName,
                    desc: alg.description,
                    contents: alg.contents
                })
            }
        )

        if (!updateResponse.ok) {
            const errorData = await updateResponse.json()
            throw new Error(errorData.message || 'Failed to rename algorithm.')
        }

        const updateData = await updateResponse.json()

        setAlgorithms(updateData.algorithms)

        // Refresh the selected algorithm's metadata if necessary
        if (selectedAlg === id) {
            setCurrentAlg(prev => ({
                ...prev,
                name: newName
            }))
        }
    }

    const deleteAlgorithm = async (id) => {
        const token = localStorage.getItem('token')

        const response = await fetch(
            `http://localhost:8080/api/delete/${id}`,
            {
                method: 'DELETE',
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            }
        )

        if (!response.ok) {
            throw new Error('Failed to delete algorithm.')
        }

        const data = await response.json()

        setAlgorithms(data.algorithms)

        if (selectedAlg === id) {
            setSelectedAlg(null)
            setExecutionResult(null)
        }
    }

    const createAlgorithm = async (name, description) => {
        const token = localStorage.getItem('token')

        const response = await fetch('http://localhost:8080/api/enter', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${token}`
            },
            body: JSON.stringify({
                name: name,
                desc: description,
                contents: ''
            })
        })

        if (!response.ok) {
            throw new Error('Failed to create algorithm.')
        }

        const data = await response.json()

        setAlgorithms(data.algorithms)

        const createdAlg = data.algorithms.find(alg => alg.name === name)

        if (createdAlg) {
            setSelectedAlg(createdAlg.id)
        }
    }

    const runAlgorithm = async (contents, onSaved, awayId, homeId) => {
        try {
            const token = localStorage.getItem('token')

            console.log(awayId)

            const updateResponse = await fetch('http://localhost:8080/api/update', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    id: selectedAlg,
                    name: currentAlg.name,
                    desc: currentAlg.description,
                    contents: contents
                })
            })

            if (!updateResponse.ok) {
                throw new Error('Failed to save algorithm.')
            }

            onSaved()

            const executeResponse = await fetch('http://localhost:8080/api/execute', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify({
                    id: selectedAlg,
                    awayId: awayId,
                    homeId: homeId
                })
            })

            if (!executeResponse.ok) {
                throw new Error('Failed to execute algorithm.')
            }

            const data = await executeResponse.json()
            setExecutionResult(data)

        } catch (err) {
            console.error(err)
        }
    }

    useEffect(() => {

        setExecutionResult(null)

        if (!selectedAlg) {
            setCurrentAlg(null)
            return;
        }

        const loadAlgorithm = async () => {
            
            setLoadingAlg(true)
            setAlgError(null)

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
                    throw new Error('Failed to retrieve algorithm.')
                }

                const data = await response.json()

                setCurrentAlg(data.algorithms[0])
            } catch (err) {
                setAlgError(err.message)
                setCurrentAlg(null)
            } finally {
                setLoadingAlg(false)
            }
        };

        loadAlgorithm();
    }, [selectedAlg]);

    useEffect(() => {

        const loadDashboard = async () => {

            const token = localStorage.getItem('token')

            if (!token) {
                navigate('/', {replace: true})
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
                    navigate('/', { replace: true })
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

    const handleLogout = () => {
        localStorage.removeItem('token')
        navigate('/', { replace: true })
    }   

    return (
        <div className={styles.container}>
            <div className={styles.topbar}>
                <div>Custom Algorithm Creator</div>
                <div className={styles.logout}><a onClick={handleLogout}>Sign out</a></div>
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
                            onCreate={createAlgorithm}
                            onRename={renameAlgorithm}
                            onDelete={deleteAlgorithm}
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
                            runAlg={runAlgorithm}
                            updateDescription={updateDescription}
                        />
                    </div>
                    <div className={styles.outputSection}>
                        <Output output={executionResult}/>
                    </div>
                </div>
                <div className={styles.rightSection}>
                    <div className={styles.infoList}>
                        <InfoList/>
                    </div>
                </div>
                
            </main>
            <div className={styles.footbar}>
                <a href='https://github.com/millerjw2000/alg_project' target='_blank'><GrGithub/></a>
                <p>(c) 2026 Jack Miller</p>
            </div>
        </div>
    )
}