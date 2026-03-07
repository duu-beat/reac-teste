import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GameProvider } from './context/GameContext' // Importa o Provider
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <GameProvider> 
        <App />
      </GameProvider>
    </BrowserRouter>
  </React.StrictMode>,
)