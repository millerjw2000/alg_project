import styles from './TextEditor.module.css'
import { useState } from 'react'
import CodeMirror from '@uiw/react-codemirror'
import { editorTheme } from './editorTheme'
import { customLanguage } from './language'
import { syntaxHighlightingStyle } from './syntaxHighlighting'
import { syntaxHighlighting } from '@codemirror/language'

export function TextEditor({ selectedAlg }) {

    const [code,setCode] = useState('')

    const handleChange = (value) => {
        setCode(value)
    }

    return(
        <>
            <div className={styles.editorContainer}>
                <CodeMirror
                    value={code}
                    onChange={setCode}
                    extensions={[
                        editorTheme,
                        customLanguage,
                        syntaxHighlighting(syntaxHighlightingStyle)
                    ]}
                    height="20rem"
                />
            </div>
        </>
    )

}