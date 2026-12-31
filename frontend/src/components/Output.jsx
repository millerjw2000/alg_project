import { useState,useEffect } from 'react'
import styles from './Output.module.css'
import { GrDashboard } from 'react-icons/gr'

export function Output({ output }) {
    const variables = output?.results ?? {}
    const textOutput = output?.output ?? ''
    const success = output?.success ?? null
    const error = output?.error ?? ''

    const [selectedOption,setSelectedOption] = useState('variableTable')

    return (
        <div className={styles.container}>
            
            
            
            <div className={styles.topRow}>
                <div className={styles.outputTitle}>
                    Output
                </div>
                {success === true ? (<div className={styles.successIcon}>SUCCESS</div>) : success === false ? (<div className={styles.errorIcon} >ERROR</div>) : (<div className={styles.iconSpacer}>STATUS</div>)}
            </div>

            <div className={styles.optionsRow}>
                {selectedOption === 'textOutput' ? (<div className={styles.selectedOption}>Text output</div>) : (<div className={styles.unselectedOption} onClick={(e)=>setSelectedOption('textOutput')}>Text output</div>)}
                {selectedOption === 'variableTable' ? (<div className={styles.selectedOption}>Variable table</div>) : (<div className={styles.unselectedOption} onClick={(e)=>setSelectedOption('variableTable')}>Variable table</div>)}
                {selectedOption === 'split' ? (<div className={styles.selectedOption}>Split</div>) : (<div className={styles.unselectedOption} onClick={(e)=>setSelectedOption('split')}>Split</div>)}
            </div>
            
            
            
            <div className={styles.mainContent}>
                {selectedOption === 'textOutput' ? (
                    <div className={styles.textOutput}>
                        {/* <pre className={styles.outputContent}>
                            {textOutput || ''}
                        </pre> */}
                        {success === false ? (<pre className={styles.errorLineContent}>{error}</pre>) : 
                        (
                            <>
                                {(textOutput || '').split('\n').map((line, index) => (
                                    <div className={styles.outputLine} key={index}>
                                        <pre className={styles.lineNumber}>
                                            {index + 1}
                                        </pre>
                                        <pre className={styles.lineContent}>
                                            {line || ' '}
                                        </pre>
                                    </div>
                                ))}
                            </>
                        )}     
                    </div>
                ) : selectedOption === 'variableTable' ? (
                    <div className={styles.variableTable}>
                        <table>
                            <thead>
                                <tr>
                                    <th className={styles.leftTd}>Name</th>
                                    <th>Value</th>
                                </tr>
                            </thead>
                            <tbody>
                                {Object.entries(variables).map(([name, value]) => (
                                    <tr key={name}>
                                        <td className={styles.leftTd}>{name}</td>
                                        <td>{String(value)}</td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                ) : (selectedOption === 'split') ? (
                    <div className={styles.splitView}>

                        <div className={styles.splitPanel}>
                            <div className={styles.textOutput}>
                                {success === false ? (
                                    <pre className={styles.errorLineContent}>{error}</pre>
                                ) : (
                                    (textOutput || '').split('\n').map((line, index) => (
                                        <div className={styles.outputLine} key={index}>
                                            <pre className={styles.lineNumber}>{index + 1}</pre>
                                            <pre className={styles.lineContent}>{line || ' '}</pre>
                                        </div>
                                    ))
                                )}
                            </div>
                        </div>
                        
                        <div className={styles.splitPanel}>
                            <div className={styles.variableTable}>
                                <table>
                                    <thead>
                                        <tr>
                                            <th className={styles.leftTd}>Name</th>
                                            <th>Value</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {Object.entries(variables).map(([name, value]) => (
                                            <tr key={name}>
                                                <td className={styles.leftTd}>{name}</td>
                                                <td>{String(value)}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        </div>

                    </div>
                ) : <></>}
            </div>
            
        </div>
    )
}
