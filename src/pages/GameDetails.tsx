import { useContext, useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from 'axios'
import { GameContext } from '../context/GameContext'
import Button from '../components/ui/Button'
import { FaPlay, FaHeart, FaCheckCircle, FaExclamationTriangle, FaStar, FaTags } from 'react-icons/fa'
import { GameDetail } from '../types/game'

export default function GameDetails() {
  // Dizemos que o ID que vem da rota é uma string
  const { id } = useParams<{ id: string }>()
  
  const { myPc, favorites, toggleFavorite, addToRecent } = useContext(GameContext)
  
  // O estado guarda um objeto GameDetail ou null
  const [game, setGame] = useState<GameDetail | null>(null)
  const [trailer, setTrailer] = useState<string | null>(null)
  const [loading, setLoading] = useState<boolean>(true)

  const API_KEY = import.meta.env.VITE_RAWG_API_KEY

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const response = await axios.get<GameDetail>(`https://api.rawg.io/api/games/${id}?key=${API_KEY}`)
        setGame(response.data)
        addToRecent(response.data.id)
        
        // Exemplo para buscar filmes (trailers)
        const movieResponse = await axios.get(`https://api.rawg.io/api/games/${id}/movies?key=${API_KEY}`)
        if (movieResponse.data.results.length > 0) {
          setTrailer(movieResponse.data.results[0].data.max)
        }
      } catch (error) {
        console.error("Erro ao carregar detalhes:", error)
      } finally {
        setLoading(false)
      }
    }
    
    if (id) fetchDetails()
  }, [id, API_KEY])

  if (loading) return <div style={{ textAlign: 'center', padding: '100px' }}><h2>A carregar Ficha Técnica...</h2></div>
  if (!game) return <div style={{ textAlign: 'center', padding: '100px' }}><h2>Jogo não encontrado.</h2></div>

  const ramRequisitada = 8 
  const pcCompativel = myPc.ram >= ramRequisitada
  const isFavorito = favorites.some((fav: { id: number | string }) => fav.id === game.id)

  const gameObject = {
    id: game.id,
    title: game.name,
    coverImage: game.background_image,
    genre: game.genres?.[0]?.name || "Geral"
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      <div style={{ 
        position: 'relative',
        borderRadius: '16px',
        minHeight: '550px',
        display: 'flex',
        alignItems: 'flex-end',
        padding: '40px',
        overflow: 'hidden',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      }}>
        {trailer ? (
          <video 
            autoPlay loop muted playsInline
            style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.6 }}
          >
            <source src={trailer} type="video/mp4" />
          </video>
        ) : (
          <div style={{ position: 'absolute', inset: 0, background: `url("${game.background_image_additional || game.background_image}") center/cover no-repeat`, opacity: 0.7 }} />
        )}
        
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #121212 10%, transparent 100%)', zIndex: 1 }}></div>

        <div style={{ position: 'relative', zIndex: 2, width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: '20px' }}>
            <div>
              <p style={{ color: '#e50914', fontWeight: 'bold', textTransform: 'uppercase' }}>
                {game.developers?.[0]?.name || 'Estúdio Desconhecido'}
              </p>
              <h1 style={{ fontSize: '4rem', margin: '10px 0', textShadow: '2px 2px 10px rgba(0,0,0,0.8)' }}>
                {game.name}
              </h1>
              <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                <Button variant="primary" onClick={() => toggleFavorite(gameObject)}>
                  <FaHeart /> {isFavorito ? 'Remover da Lista' : 'Salvar na Lista'}
                </Button>
                {trailer && <Button variant="ghost"><FaPlay color="#e50914" /> Trailer a reproduzir</Button>}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '30px' }}>
        <div style={{ background: '#1a1a1a', padding: '40px', borderRadius: '15px', border: '1px solid #333' }}>
          <h2 style={{ marginBottom: '25px' }}>Sobre o Jogo</h2>
          <div 
            style={{ color: '#ccc', lineHeight: '1.8', fontSize: '1.1rem' }} 
            dangerouslySetInnerHTML={{ __html: game.description }} 
          />
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ background: '#1a1a1a', padding: '25px', borderRadius: '12px', border: '1px solid #333' }}>
            <h3 style={{ marginBottom: '20px', borderBottom: '1px solid #333', paddingBottom: '10px' }}>Ficha Técnica</h3>
            <p style={{ margin: '10px 0' }}><strong>Lançamento:</strong> {game.released}</p>
            <p style={{ margin: '10px 0' }}><strong>Género:</strong> {game.genres?.map(g => g.name).join(', ')}</p>
            <p style={{ margin: '10px 0' }}><strong>Plataformas:</strong> {game.platforms?.map(p => p.platform.name).slice(0, 4).join(', ')}</p>
            
            <div style={{ marginTop: '20px', display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
              <FaTags style={{ color: '#e50914', marginRight: '5px' }} />
              {game.tags?.slice(0, 5).map(tag => (
                <span key={tag.id} style={{ background: '#333', padding: '4px 10px', borderRadius: '15px', fontSize: '0.75rem', color: '#ddd' }}>
                  {tag.name}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}