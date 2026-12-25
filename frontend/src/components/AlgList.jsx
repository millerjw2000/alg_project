import styles from "./AlgList.module.css"

export function AlgList({ algs, loading, error, setSelectedAlg, selectedAlg }) {
    return (
        <>
        <h1>ALGORITHMS</h1>
         {loading} {error}
        <ul className={styles.list}>
            {algs.map(alg => (
                    alg.id === selectedAlg ? 
                        <>
                        <li className={styles.listItemSelected} key={alg.id} onClick={(e)=>setSelectedAlg(alg.id,e)}>
                            {alg.name}
                        </li>
                        </> : <>

                        <li className={styles.listItem} key={alg.id} onClick={(e)=>setSelectedAlg(alg.id,e)}>
                            {alg.name}
                        </li>
                        </>
                    
                ))}
        </ul>
        </>
    )
}