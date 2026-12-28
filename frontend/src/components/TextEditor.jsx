import styles from './TextEditor.module.css'
import { useState,useEffect } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { editorTheme } from './editorTheme'
import { customLanguage } from './language'
import { syntaxHighlightingStyle } from './syntaxHighlighting'
import { syntaxHighlighting } from '@codemirror/language'
import { GrFormNext, GrFormClock, GrFormCheckmark } from 'react-icons/gr'

export function TextEditor({ selectedAlg, currentAlg, loading, error, runAlg }) {

    const [code,setCode] = useState('')
    const [name,setName] = useState('')
    const [desc,setDesc] = useState('')
    const [lastUpdated,setLastUpdated] = useState('')
    const [creationTime,setCreationTime] = useState('')

    const [saved,setSaved] = useState(true)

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
                <div><GrFormNext className={styles.smallIcon}/>{name}</div>
                <div><button className={styles.runButton} onClick={() => runAlg(code, () => setSaved(true))}>Run</button></div>
            </div>
            <div className={styles.topInfo}>
                <div>Description: {desc}</div>
                <div><GrFormClock className={styles.smallIcon}/>Created: {formatDate(creationTime)}</div>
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