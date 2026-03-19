import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import ButtonProvider from './copmponents/BuittonProvider.jsx'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <ButtonProvider>
      <App />
    </ButtonProvider>
  </StrictMode>,
)
