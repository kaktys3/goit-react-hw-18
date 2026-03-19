import './App.css'
import Header from './copmponents/Header.jsx'
import ButtonCliker from './copmponents/ButtonCliker.jsx'
import { ButtonContext } from './copmponents/ButtonContect.jsx'
import { useContext } from 'react'

function App() {
  const {hundelClick, isCounter, setCounter} = useContext(ButtonContext)

  return (
    <>
  <Header>
    <p className="text">ти клікнув: {isCounter} разів</p>
    <ButtonCliker/>
  </Header>
    </>
  )
}

export default App
