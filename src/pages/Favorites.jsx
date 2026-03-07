import { useContext, useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import axios from 'axios'
import GameCard from '../components/GameCard'
import { gamesDb } from '../data/gamesDb'
import { GameContext } from '../context/GameContext'
import { FaHeartBroken, FaSpinner } from 'react-icons/fa'

export default function Favorites() {
  const { favorites, toggleFavorite } = useContext(GameContext)
  const [jogosExibir, setJogosExibir] = useState([])
  const [loading, setLoading] = useState(false)
  const API_KEY = import.meta.env.VITE_RAWG_API_KEY

  useEffect(() => {
    const carregarDadosCompletos = async () => {
      setLoading(true)
      
      // 1. Separar o que é local (do gamesDb) do que é da API
      const locais = gamesDb.filter(g => favorites.includes(g.id))
      
      // 2. Identificar IDs que não estão no gamesDb (são da API)
      const idsApi = favorites.filter(id => !gamesDb.find(g => g.id === id))

      try {
        // 3. Procurar os detalhes de cada jogo da API individualmente
        const promessas = idsApi.map(id => 
          axios.get(`https://api.rawg.io/api/games/${id}?key=${API_KEY}`)
        )
        
        const resultadosApi = await Promise.all(promessas)
        
        // 4. Formatar os dados da API para o formato que o GameCard espera
        const formatadosApi = resultadosApi.map(res => ({
          id: res.data.id,
          title: res.data.name,
          coverImage: res.data.background_image,
          genre: res.data.genres?.[0]?.name || 'Geral',
          requirements: { ram: "8 GB" } // Padrão para o PC Checker
        }))

        // 5. Juntar tudo na lista de exibição
        setJogosExibir([...locais, ...formatadosApi])
      } catch (error) {
        console.error("Erro ao carregar favoritos da API:", error)
        setJogosExibir(locais) // Mostra pelo menos os locais se a API falhar
      } finally {
        setLoading(false)
      }
    }

    if (favorites.length > 0) {
      carregarDadosCompletos()
    } else {
      setJogosExibir([])
    }
  }, [favorites, API_KEY])

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Minha Lista</h2>
          <p style={{ color: '#aaa' }}>Os teus títulos salvos (Locais e da API).</p>
        </div>
      </div>

      {loading && (
        <div style={{ textAlign: 'center', padding: '20px' }}>
          <FaSpinner className="spinner" /> <p>Sincronizando lista...</p>
        </div>
      )}

      {!loading && jogosExibir.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '25px' }}>
          <AnimatePresence>
            {jogosExibir.map(game => (
              <motion.div key={game.id} exit={{ opacity: 0, scale: 0.8 }} layout>
                <GameCard 
                  {...game} 
                  showRemove={true} 
                  onRemove={(id, title) => toggleFavorite(id, title)} 
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : !loading && (
        <motion.div 
          initial={{ y: 20 }} animate={{ y: 0 }}
          style={{ textAlign: 'center', padding: '100px 20px', background: '#111', borderRadius: '15px', border: '1px dashed #333' }}
        >
          <FaHeartBroken style={{ fontSize: '5rem', color: '#333', marginBottom: '20px' }} />
          <h3 style={{ color: '#555' }}>A tua lista está vazia</h3>
          <p style={{ color: '#444' }}>Adiciona jogos do catálogo real ou dos destaques.</p>
        </motion.div>
      )}
    </motion.div>
  )
}