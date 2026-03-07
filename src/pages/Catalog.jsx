import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import GameCard from '../components/GameCard'
import SkeletonCard from '../components/ui/SkeletonCard' // Import do Skeleton
import { FaSearch, FaChevronDown, FaSortAmountDown } from 'react-icons/fa'
import Button from '../components/ui/Button'

export default function Catalog() {
  const [busca, setBusca] = useState('')
  const [jogos, setJogos] = useState([])
  const [loading, setLoading] = useState(false)
  const [page, setPage] = useState(1)
  const [ordem, setOrdem] = useState('-rating')
  
  const API_KEY = import.meta.env.VITE_RAWG_API_KEY

  const fetchGames = async (reset = false) => {
    setLoading(true)
    try {
      const currentPage = reset ? 1 : page
      const endpoint = busca.length > 2 
        ? `https://api.rawg.io/api/games?key=${API_KEY}&search=${busca}&page=${currentPage}&page_size=12&ordering=${ordem}`
        : `https://api.rawg.io/api/games?key=${API_KEY}&page=${currentPage}&page_size=12&ordering=${ordem}`
      
      const response = await axios.get(endpoint)
      
      if (reset) {
        setJogos(response.data.results)
      } else {
        setJogos(prev => [...prev, ...response.data.results])
      }
    } catch (err) {
      console.error("Erro na API:", err)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    const timer = setTimeout(() => {
      setPage(1)
      fetchGames(true)
    }, 500)
    return () => clearTimeout(timer)
  }, [busca, ordem])

  useEffect(() => {
    if (page > 1) fetchGames()
  }, [page])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <header style={{ marginBottom: '40px' }}>
        <h2 style={{ fontSize: '2.5rem' }}>Catálogo Mundial</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '15px', marginTop: '25px' }}>
          
          <div style={{ flex: 1, minWidth: '300px', position: 'relative' }}>
            <FaSearch style={{ position: 'absolute', left: '15px', top: '15px', color: '#e50914' }} />
            <input 
              type="text" placeholder="Pesquisar jogos..." 
              value={busca} onChange={(e) => setBusca(e.target.value)}
              style={{ width: '100%', padding: '15px 15px 15px 45px', background: '#1a1a1a', border: '1px solid #333', borderRadius: '8px', color: '#fff' }}
            />
          </div>

          <div style={{ position: 'relative' }}>
            <select 
              value={ordem} onChange={(e) => setOrdem(e.target.value)}
              style={{ padding: '15px 40px 15px 20px', background: '#1a1a1a', border: '1px solid #333', borderRadius: '8px', color: '#fff', appearance: 'none', cursor: 'pointer' }}
            >
              <option value="-rating">Melhores Avaliados</option>
              <option value="-released">Mais Recentes</option>
              <option value="name">Nome (A-Z)</option>
            </select>
            <FaSortAmountDown style={{ position: 'absolute', right: '15px', top: '15px', color: '#aaa', pointerEvents: 'none' }} />
          </div>
        </div>
      </header>

      {/* Grid Responsivo com Condicional de Skeleton */}
      <div className="responsive-grid">
        <AnimatePresence>
          {loading && jogos.length === 0 ? (
            // Mostra 8 Skeletons no carregamento inicial ou nova busca
            Array.from({ length: 8 }).map((_, i) => <SkeletonCard key={`skel-${i}`} />)
          ) : (
            jogos.map(game => (
              <motion.div key={`${game.id}-${game.slug}`} layout initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <GameCard 
                  id={game.id}
                  title={game.name}
                  genre={game.genres?.[0]?.name}
                  coverImage={game.background_image}
                  requirements={{ ram: "8 GB" }} 
                />
              </motion.div>
            ))
          )}
        </AnimatePresence>
      </div>

      <div style={{ textAlign: 'center', marginTop: '50px' }}>
        <Button 
          onClick={() => setPage(p => p + 1)} 
          disabled={loading}
          variant="ghost"
          style={{ padding: '15px 50px' }}
        >
          {loading ? 'A carregar...' : 'Ver mais jogos'} <FaChevronDown />
        </Button>
      </div>
    </motion.div>
  )
}