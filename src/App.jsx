import { Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence } from 'framer-motion'
import Header from './components/Header'
import Footer from './components/Footer'
import Modal from './components/ui/Modal' // Importando o novo Modal
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import GameDetails from './pages/GameDetails'
import Favorites from './pages/Favorites'
import News from './pages/News'
import PcChecker from './pages/PcChecker'

function App() {
  const location = useLocation()

  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      
      {/* O Modal fica aqui no topo para ser disparado de qualquer página */}
      <Modal />

      <main style={{ padding: '40px 5%', flexGrow: 1, maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <AnimatePresence mode="wait">
          <Routes location={location} key={location.pathname}>
            <Route path="/" element={<Home />} />
            <Route path="/catalogo" element={<Catalog />} />
            <Route path="/jogo/:id" element={<GameDetails />} />
            <Route path="/favoritos" element={<Favorites />} />
            <Route path="/noticias" element={<News />} />
            <Route path="/pc-checker" element={<PcChecker />} />
          </Routes>
        </AnimatePresence>
      </main>
      <Footer />
    </div>
  )
}

export default App