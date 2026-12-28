import { useState } from 'react'
import styles from './AlgList.module.css'
import { GrFormAdd, GrFormClose } from 'react-icons/gr'

export function AlgList({
    algs,
    loading,
    error,
    setSelectedAlg,
    selectedAlg,
    onCreate
}) {
    const [showForm, setShowForm] = useState(false)
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [creating, setCreating] = useState(false)
    const [createError, setCreateError] = useState(null)

    const handleCreate = async (e) => {
        e.preventDefault()

        if (!name.trim()) return

        setCreating(true)
        setCreateError(null)

        try {
            await onCreate(name.trim(), description.trim())

            setName('')
            setDescription('')
            setShowForm(false)
        } catch (err) {
            setCreateError(err.message)
        } finally {
            setCreating(false)
        }
    }

    return (
        <div className={styles.container}>

            <div className={styles.listSection}>
                <div className={styles.listHeader}>
                    <h1>ALGORITHMS</h1>
                </div>

                <div className={styles.listContainer}>
                    {loading ? (
                        <div>Loading algorithms...</div>
                    ) : error ? (
                        <div>{error}</div>
                    ) : algs.length === 0 ? (
                        <div>No algorithms yet.</div>
                    ) : (
                        <ul className={styles.list}>
                            {algs.map(alg => (
                                <li
                                    key={alg.id}
                                    className={
                                        alg.id === selectedAlg
                                            ? styles.listItemSelected
                                            : styles.listItem
                                    }
                                    onClick={() => setSelectedAlg(alg.id)}
                                >
                                    {alg.name}
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
            </div>

            <div className={styles.createSection}>
                <div className={styles.formHeader}>
                    <h1>NEW ALGORITHM</h1>

                    <button
                        type="button"
                        className={styles.iconButton}
                        onClick={() => {
                            setShowForm(!showForm)
                            setCreateError(null)
                        }}
                        title={showForm ? 'Close form' : 'Create algorithm'}
                    >
                        {showForm ? <GrFormClose /> : <GrFormAdd />}
                    </button>
                </div>

                {showForm && (
                    <div className={styles.createForm}>
                        <form onSubmit={handleCreate}>
                            <div className={styles.entry}>
                                <label htmlFor="algName">Name</label>
                                <input
                                    id="algName"
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="Algorithm name"
                                    required
                                />
                            </div>

                            <div className={styles.entry}>
                                <label htmlFor="algDescription">
                                    Description (optional)
                                </label>
                                <textarea
                                    id="algDescription"
                                    value={description}
                                    onChange={(e) => setDescription(e.target.value)}
                                    placeholder="Enter a description..."
                                />
                            </div>

                            {createError && (
                                <div className={styles.createError}>
                                    {createError}
                                </div>
                            )}

                            <div className={styles.formButtons}>
                                <button
                                    type="submit"
                                    className={styles.createButton}
                                    disabled={creating}
                                    title="Create algorithm"
                                >
                                    Create
                                </button>
                            </div>
                        </form>
                    </div>
                )}
            </div>

        </div>
    )
}