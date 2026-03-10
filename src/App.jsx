import { Suspense, lazy } from 'react'
import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import Footer from './components/Footer'
import Modal from './components/ui/Modal'

// Importações Dinâmicas (Lazy Loading)
const Home = lazy(() => import('./pages/Home'))
const Catalog = lazy(() => import('./pages/Catalog'))
const GameDetails = lazy(() => import('./pages/GameDetails'))
const Favorites = lazy(() => import('./pages/Favorites'))
const News = lazy(() => import('./pages/News'))
const PcChecker = lazy(() => import('./pages/PcChecker'))

export default function App() {
  const location = useLocation()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <Modal />

      <main style={{ padding: '40px 5%', flexGrow: 1, maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <AnimatePresence mode="wait">
          {/* O Suspense mostra este fallback enquanto a página está a ser descarregada */}
          <Suspense fallback={<div style={{ textAlign: 'center', marginTop: '50px' }}>Carregando a experiência...</div>}>
            <Routes location={location} key={location.pathname}>
              <Route path="/" element={<Home />} />
              <Route path="/catalogo" element={<Catalog />} />
              <Route path="/jogo/:id" element={<GameDetails />} />
              <Route path="/favoritos" element={<Favorites />} />
              <Route path="/noticias" element={<News />} />
              <Route path="/pc-checker" element={<PcChecker />} />
            </Routes>
          </Suspense>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}