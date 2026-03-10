import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import { BrowserRouter } from 'react-router-dom'
import { GameProvider } from './context/GameContext'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import './index.css'

// Cria a instância do QueryClient
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Evita refazer o pedido só por mudar de aba
      staleTime: 1000 * 60 * 5, // Mantém os dados em cache durante 5 minutos
    },
  },
})

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <QueryClientProvider client={queryClient}>
      <BrowserRouter>
        <GameProvider> 
          <App />
        </GameProvider>
      </BrowserRouter>
    </QueryClientProvider>
  </React.StrictMode>,
)