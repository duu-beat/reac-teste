import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Catalog from './pages/Catalog'
import GameDetails from './pages/GameDetails'
import Favorites from './pages/Favorites'
import News from './pages/News'
import PcChecker from './pages/PcChecker' // Importando a nova view

function App() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
      <Header />
      <main style={{ padding: '40px 5%', flexGrow: 1, maxWidth: '1200px', margin: '0 auto', width: '100%' }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/catalogo" element={<Catalog />} />
          <Route path="/jogo/:id" element={<GameDetails />} />
          <Route path="/favoritos" element={<Favorites />} />
          <Route path="/noticias" element={<News />} />
          <Route path="/pc-checker" element={<PcChecker />} />
        </Routes>
      </main>
      <Footer />
    </div>
  )
}

export default App