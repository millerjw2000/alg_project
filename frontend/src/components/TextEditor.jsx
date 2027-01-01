import styles from './TextEditor.module.css'
import { useState,useEffect } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { editorTheme } from './editorTheme'
import { customLanguage } from './language'
import { syntaxHighlightingStyle } from './syntaxHighlighting'
import { syntaxHighlighting } from '@codemirror/language'
import { GrFormNext, GrFormClock, GrFormCheckmark, GrFormEdit } from 'react-icons/gr'
import { TeamDropdown } from './TeamDropdown'

export function TextEditor({ selectedAlg, currentAlg, loading, error, runAlg, updateDescription }) {

    const [code,setCode] = useState('')
    const [name,setName] = useState('')
    const [desc,setDesc] = useState('')
    const [lastUpdated,setLastUpdated] = useState('')
    const [creationTime,setCreationTime] = useState('')
    const [editingDesc, setEditingDesc] = useState(false)
    const [newDesc, setNewDesc] = useState('')
    const [updatingDesc, setUpdatingDesc] = useState(false)
    const [descError, setDescError] = useState(null)
    const [saved,setSaved] = useState(true)
    const [awayId,setAwayId] = useState(1)
    const [homeId,setHomeId] = useState(2)

    const startEditDesc = () => {
        setNewDesc(desc)
        setEditingDesc(true)
        setDescError(null)
    }

    const cancelEditDesc = () => {
        setEditingDesc(false)
        setNewDesc('')
        setDescError(null)
    }

    const handleUpdateDesc = async (e) => {
        e.preventDefault()

        const trimmedDesc = newDesc.trim()

        if (trimmedDesc === desc) {
            cancelEditDesc()
            return
        }

        setUpdatingDesc(true)
        setDescError(null)

        try {
            await updateDescription(currentAlg.id, trimmedDesc, code)
            setDesc(trimmedDesc)
            cancelEditDesc()
        } catch (err) {
            setDescError(err.message)
        } finally {
            setUpdatingDesc(false)
        }
    }

    const formatDate = (dateString) => {

        if (!dateString) {
            return ''
        }

        const date = new Date(dateString)

        const month = String(date.getDate()).padStart(2, '0')
        const day = String(date.getMonth() + 1).padStart(2, '0')
        const year = date.getFullYear()

        const hours = String(date.getHours()).padStart(2, '0')
        const minutes = String(date.getMinutes()).padStart(2, '0')

        return `${day}/${month}/${year} ${hours}:${minutes}`
    }

    const handleChange = (value) => {
        setCode(value)
        setSaved(false)
    }

    useEffect(() => {
        
        setSaved(true)
        
        if (currentAlg) {
            setCode(currentAlg.contents ?? '')
            setName(currentAlg.name ?? '')
            setDesc(currentAlg.description ?? '')
            setCreationTime(currentAlg.creationTime)
            setLastUpdated(currentAlg.lastUpdated)
        } else {
            setCode('')
            setName('')
            setDesc('')
            setCreationTime('')
            setLastUpdated('')
        }
    }, [currentAlg])

    return(
        <> 
            <div className={styles.title}>
                <div className={styles.editorName}>
                    <GrFormNext className={styles.smallIcon}/>
                    {name}
                </div>

                <div className={styles.teamDropdown}>
                    <TeamDropdown
                        teamId={awayId}
                        setTeamId={setAwayId}
                        label="Away"
                    />
                </div>

                <div className={styles.teamDropdown}>
                    <TeamDropdown
                        teamId={homeId}
                        setTeamId={setHomeId}
                        label="Home"
                    />
                </div>   

                <div className={styles.runButtonContainer}>
                    <button
                        className={styles.runButton}
                        onClick={() => runAlg(code, () => setSaved(true), awayId, homeId)}
                    >
                        Run
                    </button>
                </div>
            </div>
            <div className={styles.topInfo}>
                
                <div className={styles.description}>
                    {editingDesc ? (
                        <form
                            className={styles.descriptionForm}
                            onSubmit={handleUpdateDesc}
                            onBlur={(e) => {
                                if (!e.currentTarget.contains(e.relatedTarget)) {
                                    cancelEditDesc()
                                }
                            }}
                        >
                            <span>Description:</span>

                            <input
                                type="text"
                                value={newDesc}
                                onChange={(e) => setNewDesc(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Escape') {
                                        cancelEditDesc()
                                    }
                                }}
                                autoFocus
                                disabled={updatingDesc}
                            />
                        </form>
                    ) : (
                        <>
                            <span>Description: {desc}</span>

                            <button
                                type="button"
                                onClick={startEditDesc}
                                className={styles.editDescButton}
                            >
                                <GrFormEdit />
                            </button>
                        </>
                    )}

                    {descError && (
                        <span className={styles.descError}>{descError}</span>
                    )}
                </div>
                
                <div>
                    <GrFormClock className={styles.smallIcon}/>Created: {formatDate(creationTime)}
                </div>
            </div>
            <div className={styles.editorContainer}>
                <CodeMirror
                    value={code}
                    onChange={handleChange}
                    extensions={[
                        editorTheme,
                        customLanguage,
                        syntaxHighlighting(syntaxHighlightingStyle)
                    ]}
                    height="20rem"
                />
            </div>
            <div className={styles.bottomInfo}>
                <div><GrFormCheckmark className={styles.smallIcon}/>Last saved: {formatDate(lastUpdated)}</div>
                <div>{saved === true ? <><div className={styles.saved}>Saved</div></> : <><div className={styles.unsaved}>Unsaved</div></>}</div>
            </div>
        </>
    )

}