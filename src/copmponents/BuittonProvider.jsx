import { useContext, useState } from "react";
import { ButtonContext } from "./ButtonContect.jsx";


export default function ButtonProvider ({children}) {
    const [isCounter, setCounter] = useState(0)

    const hundelClick = () => {
        setCounter(isCounter + 1)
    }

    return (
        <>
        <ButtonContext.Provider value={{hundelClick, isCounter, setCounter}}>
            {children}
        </ButtonContext.Provider>
        </>
    )
}