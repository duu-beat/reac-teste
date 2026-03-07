import { useState, useEffect, useContext } from 'react'
import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { GameContext } from '../context/GameContext'
import GameCard from '../components/GameCard'
import SkeletonCard from '../components/ui/SkeletonCard' // Import do Skeleton
import { gamesDb } from '../data/gamesDb'

export default function Home() {
  const [trending, setTrending] = useState([])
  const [featured, setFeatured] = useState(null)
  const { recentlyViewed } = useContext(GameContext)
  
  const API_KEY = import.meta.env.VITE_RAWG_API_KEY

  useEffect(() => {
    const fetchHomeData = async () => {
      try {
        const res = await axios.get(`https://api.rawg.io/api/games?key=${API_KEY}&ordering=-relevance&page_size=10`)
        setTrending(res.data.results)
        setFeatured(res.data.results[0])
      } catch (err) {
        console.error("Erro ao carregar Home:", err)
      }
    }
    fetchHomeData()
  }, [API_KEY])

  const recentGames = recentlyViewed
    .map(id => {
      return gamesDb.find(g => g.id === id) || trending.find(g => g.id === id)
    })
    .filter(Boolean)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', gap: '50px' }}>
      
      {/* Banner de Destaque */}
      {!featured ? (
        // Skeleton simples para o Banner
        <div style={{ width: '100%', height: '500px', background: '#1a1a1a', borderRadius: '20px', animate: 'pulse' }} />
      ) : (
        <motion.div 
          whileHover={{ scale: 1.01 }}
          style={{ 
            position: 'relative', background: `url("${featured.background_image}") center/cover`,
            borderRadius: '20px', minHeight: '500px', display: 'flex', alignItems: 'flex-end', padding: '60px',
            boxShadow: '0 20px 50px rgba(0,0,0,0.7)'
          }}
        >
          <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #121212 15%, transparent 100%)', zIndex: 1 }}></div>
          <div style={{ position: 'relative', zIndex: 2, maxWidth: '800px' }}>
            <h2 style={{ color: '#e50914', textTransform: 'uppercase', letterSpacing: '3px' }}>Destaque Global</h2>
            <h1 style={{ fontSize: '4.5rem', margin: '15px 0' }}>{featured.name}</h1>
            <Link to={`/jogo/${featured.id}`}>
              <button style={{ 
                padding: '20px 40px', background: '#e50914', color: '#fff', border: 'none', 
                borderRadius: '10px', fontWeight: 'bold', cursor: 'pointer', fontSize: '1.2rem' 
              }}>EXPLORAR AGORA</button>
            </Link>
          </div>
        </motion.div>
      )}

      {/* Continuar a Ver */}
      {recentGames.length > 0 && (
        <section>
          <h2 style={{ marginBottom: '25px', borderLeft: '5px solid #fff', paddingLeft: '15px' }}>Continuar a Ver</h2>
          <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
            {recentGames.map(game => (
              <GameCard 
                key={`recent-${game.id}`} 
                id={game.id} 
                title={game.name || game.title} 
                coverImage={game.background_image || game.coverImage} 
                genre={game.genres?.[0]?.name || game.genre}
                requirements={{ ram: "8 GB" }}
              />
            ))}
          </div>
        </section>
      )}

      {/* Em Alta (API) com Skeletons */}
      <section>
        <h2 style={{ marginBottom: '25px', borderLeft: '5px solid #e50914', paddingLeft: '15px' }}>Em Alta no Mundo</h2>
        <div className="responsive-grid">
          {trending.length === 0 ? (
            // Mostra 4 Skeletons enquanto carrega os dados da API
            Array.from({ length: 4 }).map((_, i) => <SkeletonCard key={`trend-skel-${i}`} />)
          ) : (
            trending.slice(1, 9).map(game => (
              <GameCard 
                key={game.id} 
                id={game.id} 
                title={game.name} 
                coverImage={game.background_image} 
                genre={game.genres?.[0]?.name}
                requirements={{ ram: "8 GB" }}
              />
            ))
          )}
        </div>
      </section>
    </motion.div>
  )
}