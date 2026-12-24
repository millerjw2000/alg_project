const token = localStorage.getItem('token')

export function Dashboard() {
    return (
        <>dashboard {token}</>
    )
}