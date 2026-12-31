import { useState, useEffect, useRef } from 'react'
import styles from './AlgList.module.css'
import {
    GrFormAdd,
    GrFormClose,
    GrMore,
    GrFormTrash,
    GrFormEdit
} from 'react-icons/gr'

export function AlgList({
    algs,
    loading,
    error,
    setSelectedAlg,
    selectedAlg,
    onCreate,
    onDelete,
    onRename
}) {
    const [showForm, setShowForm] = useState(false)
    const [name, setName] = useState('')
    const [description, setDescription] = useState('')
    const [creating, setCreating] = useState(false)
    const [createError, setCreateError] = useState(null)

    const [openMenuId, setOpenMenuId] = useState(null)
    const [deleteError, setDeleteError] = useState(null)

    const [editingId, setEditingId] = useState(null)
    const [editingName, setEditingName] = useState('')
    const [renaming, setRenaming] = useState(false)
    const [renameError, setRenameError] = useState(null)

    const startRename = (alg) => {
        setEditingId(alg.id)
        setEditingName(alg.name)
        setOpenMenuId(null)
        setRenameError(null)
    }

    const cancelRename = () => {
        setEditingId(null)
        setEditingName('')
        setRenameError(null)
    }

    const handleRename = async (e, alg) => {
        e.preventDefault()

        const newName = editingName.trim()

        if (!newName || newName === alg.name) {
            cancelRename()
            return
        }

        setRenaming(true)
        setRenameError(null)

        try {
            await onRename(alg.id, newName)
            cancelRename()
        } catch (err) {
            setRenameError(err.message)
        } finally {
            setRenaming(false)
        }
    }

    const menuRef = useRef(null)

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (menuRef.current && !menuRef.current.contains(e.target)) {
                setOpenMenuId(null)
            }
        }

        document.addEventListener('mousedown', handleClickOutside)

        return () => {
            document.removeEventListener('mousedown', handleClickOutside)
        }
    }, [])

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

    const handleDelete = async (id) => {
        setDeleteError(null)

        try {
            await onDelete(id)
            setOpenMenuId(null)
        } catch (err) {
            setDeleteError(err.message)
        }
    }

    return (
        <div className={styles.container}>
            <div className={styles.listSection}>
                <div className={styles.listHeader}>
                    <h1>YOUR ALGORITHMS</h1>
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
                                >
                                    <div className={styles.algorithmRow}>
                                        {editingId === alg.id ? (
                                            <form
                                                className={styles.renameForm}
                                                onSubmit={(e) => handleRename(e, alg)}
                                                onBlur={(e) => {
                                                    if (!e.currentTarget.contains(e.relatedTarget)) {
                                                        cancelRename()
                                                    }
                                                }}
                                            >
                                                <input
                                                    type="text"
                                                    value={editingName}
                                                    onChange={(e) => setEditingName(e.target.value)}
                                                    onKeyDown={(e) => {
                                                        if (e.key === 'Escape') {
                                                            cancelRename()
                                                        }
                                                    }}
                                                    autoFocus
                                                    disabled={renaming}
                                                />
                                            </form>
                                        ) : (
                                            <button
                                                type="button"
                                                className={styles.algorithmName}
                                                onClick={() => {
                                                    setSelectedAlg(alg.id)
                                                    setOpenMenuId(null)
                                                }}
                                            >
                                                {alg.name}
                                            </button>
                                        )}

                                        <div className={styles.menuWrapper} ref={openMenuId === alg.id ? menuRef : null}>
                                            <button
                                                type="button"
                                                className={styles.menuButton}
                                                onClick={() => {
                                                    setOpenMenuId(
                                                        openMenuId === alg.id
                                                            ? null
                                                            : alg.id
                                                    )
                                                    setDeleteError(null)
                                                }}
                                                title="Algorithm options"
                                            >
                                                <GrMore />
                                            </button>

                                            {openMenuId === alg.id && (
                                                <div className={styles.dropdown}>
                                                    <button
                                                        type="button"
                                                        className={styles.menuItem}
                                                        onClick={() => startRename(alg)}
                                                    >
                                                        <GrFormEdit />
                                                        Rename
                                                    </button>

                                                    <button
                                                        type="button"
                                                        className={`${styles.menuItem} ${styles.deleteItem}`}
                                                        onClick={() => handleDelete(alg.id)}
                                                    >
                                                        <GrFormTrash />
                                                        Delete
                                                    </button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                    {editingId === alg.id && renameError && (
                                        <div className={styles.createError}>
                                            {renameError}
                                        </div>
                                    )}
                                </li>
                            ))}
                        </ul>
                    )}

                    {deleteError && (
                        <div className={styles.createError}>
                            {deleteError}
                        </div>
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
                                    Description (optional)*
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