import { ButtonContext } from './ButtonContect.jsx'
import { useContext, useEffect, useRef } from 'react'

export default function ButtonCliker() {
    const deleteCount= useRef(null)
    const { hundelClick, isCounter, setCounter } = useContext(ButtonContext)

    useEffect(() => {
        deleteCount.current = setInterval(() => {
            setCounter(0)
        }, 10000)

        return () => {
            clearInterval(deleteCount)
        }
    }, [])

    return (
        <>
            <button onClick={() => hundelClick()}>Клікай!!!</button>
        </>
    )
}