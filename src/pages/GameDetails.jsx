import { useContext, useEffect, useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import axios from 'axios'
import { GameContext } from '../context/GameContext'
import Button from '../components/ui/Button'
import { 
  FaWindows, FaMicrochip, FaPlay, FaHeart, 
  FaCheckCircle, FaExclamationTriangle, FaStar 
} from 'react-icons/fa'

export default function GameDetails() {
  const { id } = useParams()
  const { myPc, favorites, toggleFavorite, addToRecent } = useContext(GameContext)
  const [game, setGame] = useState(null)
  const [loading, setLoading] = useState(true)

  const API_KEY = import.meta.env.VITE_RAWG_API_KEY

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const response = await axios.get(`https://api.rawg.io/api/games/${id}?key=${API_KEY}`)
        setGame(response.data)
        addToRecent(response.data.id) // Regista no "Continuar a Ver"
      } catch (error) {
        console.error("Erro ao carregar detalhes:", error)
      } finally {
        setLoading(false)
      }
    }
    fetchDetails()
  }, [id, API_KEY])

  if (loading) return <div style={{ textAlign: 'center', padding: '100px' }}><h2>Carregando Ficha Técnica...</h2></div>
  if (!game) return <div style={{ textAlign: 'center' }}><h2>Jogo não encontrado.</h2></div>

  // A API não traz RAM exata de forma simples, usamos 8GB como base para o PC Checker
  const ramRequisitada = 8 
  const pcCompativel = myPc.ram >= ramRequisitada
  const isFavorito = favorites.includes(game.id)

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      {/* 1. Hero Banner Dinâmico */}
      <div style={{ 
        position: 'relative',
        background: `url("${game.background_image_additional || game.background_image}") center/cover no-repeat`,
        borderRadius: '16px',
        minHeight: '500px',
        display: 'flex',
        alignItems: 'flex-end',
        padding: '40px',
        overflow: 'hidden',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to top, #121212 10%, transparent 100%)', zIndex: 1 }}></div>

        <div style={{ position: 'relative', zIndex: 2, width: '100%' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
            <div>
              <p style={{ color: '#e50914', fontWeight: 'bold', textTransform: 'uppercase' }}>
                {game.developers?.[0]?.name || 'Desenvolvedor Desconhecido'}
              </p>
              <h1 style={{ fontSize: '4rem', margin: '10px 0', textShadow: '2px 2px 10px rgba(0,0,0,0.8)' }}>
                {game.name}
              </h1>
              <div style={{ display: 'flex', gap: '15px', marginTop: '20px' }}>
                <Button variant="primary" onClick={() => toggleFavorite(game.id, game.name)}>
                  <FaHeart /> {isFavorito ? 'Remover da Lista' : 'Salvar na Lista'}
                </Button>
                <Button variant="ghost"><FaPlay color="#e50914" /> Trailer / Media</Button>
              </div>
            </div>
            <div style={{ textAlign: 'right', background: 'rgba(0,0,0,0.6)', padding: '15px', borderRadius: '10px', backdropFilter: 'blur(10px)' }}>
              <p style={{ color: '#aaa', fontSize: '0.8rem' }}>AVALIAÇÃO MUNDIAL</p>
              <h2 style={{ fontSize: '2rem', color: '#ffcc00' }}><FaStar /> {game.rating}</h2>
            </div>
          </div>
        </div>
      </div>

      {/* 2. Painel de Compatibilidade Inteligente */}
      <div style={{ 
        background: '#111', padding: '25px', borderRadius: '12px', 
        border: `2px solid ${pcCompativel ? '#00ffcc' : '#e50914'}`,
        display: 'flex', justifyContent: 'space-between', alignItems: 'center'
      }}>
        <div>
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px', margin: 0 }}>
            {pcCompativel ? <FaCheckCircle color="#00ffcc" /> : <FaExclamationTriangle color="#e50914" />}
            Compatibilidade com o teu PC
          </h3>
          <p style={{ color: '#888', marginTop: '5px' }}>O teu setup: {myPc.ram}GB RAM | Requisito Base API: {ramRequisitada}GB</p>
        </div>
        <p style={{ fontWeight: 'bold', fontSize: '1.1rem', color: pcCompativel ? '#00ffcc' : '#e50914' }}>
          {pcCompativel ? "APROVADO PARA RODAR" : "HARDWARE LIMITADO"}
        </p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px' }}>
        {/* Descrição com suporte a HTML da API */}
        <div style={{ background: '#1a1a1a', padding: '40px', borderRadius: '15px', border: '1px solid #333' }}>
          <h2 style={{ marginBottom: '25px' }}>Sobre o Jogo</h2>
          <div 
            style={{ color: '#ccc', lineHeight: '1.8', fontSize: '1.1rem' }} 
            dangerouslySetInnerHTML={{ __html: game.description }} 
          />
        </div>

        {/* Info Lateral */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
          <div style={{ background: '#1a1a1a', padding: '25px', borderRadius: '12px', border: '1px solid #333' }}>
            <h3 style={{ marginBottom: '20px', borderBottom: '1px solid #333', paddingBottom: '10px' }}>Detalhes</h3>
            <p style={{ margin: '10px 0' }}><strong>Lançamento:</strong> {game.released}</p>
            <p style={{ margin: '10px 0' }}><strong>Género:</strong> {game.genres?.map(g => g.name).join(', ')}</p>
            <p style={{ margin: '10px 0' }}><strong>Plataformas:</strong> {game.platforms?.map(p => p.platform.name).slice(0, 3).join(', ')}</p>
          </div>
          
          <Link to="/catalogo">
            <Button variant="ghost" style={{ width: '100%', justifyContent: 'center' }}>← Voltar ao Catálogo</Button>
          </Link>
        </div>
      </div>
    </motion.div>
  )
}