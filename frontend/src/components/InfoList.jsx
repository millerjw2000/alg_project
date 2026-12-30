import styles from './InfoList.module.css'
import { GrFormDown, GrFormNext } from "react-icons/gr"
import { useState } from 'react'
import { functions } from './functions'
import { stats } from './stats'

export function InfoList () {

    const [showStatSection,setShowStatSection] = useState(false)
    const [showSyntaxSection,setShowSyntaxSection] = useState(false)
    const [showFunctionsSection,setShowFunctionsSection] = useState(false)

    return (
        <div className={styles.container}>  
            
            <div className={styles.infoSection}>
                <div className={styles.sectionHeader}>
                    <button 
                        className={styles.iconButton}
                        onClick={()=>setShowStatSection(!showStatSection)}
                    >
                        {showStatSection ? <GrFormDown /> : <GrFormNext />}
                    </button> STATS
                </div>
                {showStatSection && (
                    <div className={styles.sectionContent}>
                        <div className={styles.statHeader}>PRE-LOADED STATS</div>
                        <div className={styles.statsContainer}>
                            {stats.map(stat => (
                                <div key={stat.name} title={stat.description}>
                                    {stat.name}
                                </div>
                            ))}

                        </div>
                    </div>      
                )}
            </div>

            <div className={styles.infoSection}>
                <div className={styles.sectionHeader}>
                    <button 
                        className={styles.iconButton}
                        onClick={()=>setShowSyntaxSection(!showSyntaxSection)}
                    >
                        {showSyntaxSection ? <GrFormDown /> : <GrFormNext />}
                    </button> SYNTAX
                </div>
                {showSyntaxSection && (
                    <div className={styles.sectionContent}>
                        <div className={styles.syntaxItem}>
                            <div className={styles.syntaxName}>OPERATORS</div>
                            <div className={styles.operatorList}>
                                {['+', '-', '*', '/', '<', '>', '<=', '>=', '==', '!=', '(', ')'].map(op => (
                                    <span key={op}>{op}</span>
                                ))}
                            </div>
                        </div>

                        <div className={styles.syntaxItem}>
                            <div className={styles.syntaxName}>ASSIGNMENT</div>
                            <div className={styles.syntaxDescription}>
                                Assigns the result of an expression to a variable.
                            </div>
                            <pre className={styles.syntaxExample}>
                                VARIABLE = expression;
                            </pre>
                        </div>

                        <div className={styles.syntaxItem}>
                            <div className={styles.syntaxName}>CONDITIONALS</div>
                            <div className={styles.syntaxDescription}>
                                Executes statements depending on whether a condition is true or false.
                            </div>
                            <pre className={styles.syntaxExample}>
                                {
                                `IF condition THEN\n\tstatement if true\nELSE\n\tstatement if false\nEND;`
                                }
                            </pre>
                        </div>

                        <div className={styles.syntaxItem}>
                            <div className={styles.syntaxName}>BOOLEAN VALUES</div>
                            <div className={styles.syntaxDescription}>
                                Boolean conditions use numeric values:
                            </div>
                            <div className={styles.booleanList}>
                                <div><code>1</code><span>True</span></div>
                                <div><code>0</code><span>False</span></div>
                            </div>
                        </div>

                        <div className={styles.syntaxItem}>
                            <div className={styles.syntaxName}>STRING LITERALS</div>
                            <div className={styles.syntaxDescription}>
                                Only useable in print statements. Must be contained in double quotation marks.
                            </div>
                            <pre className={styles.syntaxExample}>
                                print("Hello World");
                            </pre>
                        </div>
                                    </div>      
                                )}
                            </div>

            <div className={styles.infoSection}>
                <div className={styles.sectionHeader}>
                    <button 
                        className={styles.iconButton}
                        onClick={()=>setShowFunctionsSection(!showFunctionsSection)}
                    >
                        {showFunctionsSection ? <GrFormDown /> : <GrFormNext />}
                    </button> FUNCTIONS
                </div>
                {showFunctionsSection && (
                    <div className={styles.sectionContent}>
                        {functions.map(func => (
                            <div className={styles.functionItem} key={func.name}>
                                <div className={styles.functionName}>
                                    {func.syntax}
                                </div>
                                <div className={styles.functionDescription}>
                                    {func.description}
                                </div>
                            </div>
                        ))}
                    </div>      
                )}
            </div>

        </div>
    )
}