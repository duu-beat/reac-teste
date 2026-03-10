import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import GameCard from '../components/GameCard'
import SkeletonCard from '../components/ui/SkeletonCard'
import Button from '../components/ui/Button'
import { FaSearch, FaChevronDown, FaSortAmountDown, FaExclamationTriangle } from 'react-icons/fa'
import { useGames } from '../hooks/useGames'
import { useDebounce } from '../hooks/useDebounce'

export default function Catalog() {
  const [busca, setBusca] = useState('')
  const [ordem, setOrdem] = useState('-rating')
  
  // O debounce aguarda 600ms após o utilizador parar de escrever
  const buscaDebounced = useDebounce(busca, 600)
  
  // Utilizamos o React Query
  const { 
    data, 
    isLoading, 
    isError, 
    fetchNextPage, 
    hasNextPage, 
    isFetchingNextPage 
  } = useGames(buscaDebounced, ordem)

  // O React Query divide os dados em páginas (pages), precisamos de juntá-los num único array
  const jogos = data ? data.pages.flatMap(page => page.results) : []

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

      {isError && (
        <div style={{ background: 'rgba(229, 9, 20, 0.1)', padding: '20px', borderRadius: '8px', border: '1px solid #e50914', color: '#ff4444', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '30px' }}>
          <FaExclamationTriangle size={24} /> Ocorreu um erro ao carregar o catálogo.
        </div>
      )}

      <div className="responsive-grid">
        <AnimatePresence>
          {isLoading ? (
            Array.from({ length: 12 }).map((_, i) => <SkeletonCard key={`skel-${i}`} />)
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

      {hasNextPage && !isError && (
        <div style={{ textAlign: 'center', marginTop: '50px' }}>
          <Button 
            onClick={() => fetchNextPage()} 
            disabled={isFetchingNextPage}
            variant="ghost"
            style={{ padding: '15px 50px' }}
          >
            {isFetchingNextPage ? 'A carregar mais...' : 'Ver mais jogos'} <FaChevronDown />
          </Button>
        </div>
      )}
    </motion.div>
  )
}