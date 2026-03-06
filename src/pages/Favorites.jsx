import { useState, useEffect } from 'react'
import GameCard from '../components/GameCard'
import { gamesDb } from '../data/gamesDb'
import { FaHeartBroken } from 'react-icons/fa'

export default function Favorites() {
  const [jogosFavoritos, setJogosFavoritos] = useState([])

  const carregarFavoritos = () => {
    const dadosSalvos = localStorage.getItem('minhaListaDeGames')
    if (dadosSalvos) {
      const idsSalvos = JSON.parse(dadosSalvos)
      const filtrados = gamesDb.filter(jogo => idsSalvos.includes(jogo.id))
      setJogosFavoritos(filtrados)
    } else {
      setJogosFavoritos([])
    }
  }

  useEffect(() => {
    carregarFavoritos()
  }, [])

  const removerJogo = (id) => {
    const dadosSalvos = JSON.parse(localStorage.getItem('minhaListaDeGames')) || []
    const novaLista = dadosSalvos.filter(jogoId => jogoId !== id)
    
    localStorage.setItem('minhaListaDeGames', JSON.stringify(novaLista))
    
    // Atualiza o estado local da página
    carregarFavoritos()
    
    // Dispara o evento para o Header atualizar o contador imediatamente
    window.dispatchEvent(new Event('storage'))
  }

  return (
    <div>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Minha Lista</h2>
      <p style={{ color: '#aaa', marginBottom: '30px' }}>
        Gerencie os jogos que você salvou para rodar no seu PC Gamer.
      </p>

      {jogosFavoritos.length > 0 ? (
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', 
          gap: '20px' 
        }}>
          {jogosFavoritos.map(game => (
            <GameCard 
              key={game.id}
              id={game.id}
              title={game.title}
              genre={game.genre}
              coverImage={game.coverImage}
              showRemove={true}
              onRemove={removerJogo}
            />
          ))}
        </div>
      ) : (
        <div style={{ 
          textAlign: 'center', 
          padding: '80px 20px', 
          background: '#1a1a1a', 
          borderRadius: '12px',
          border: '1px solid #333'
        }}>
          <FaHeartBroken style={{ fontSize: '4rem', color: '#555', marginBottom: '20px' }} />
          <h3 style={{ color: '#aaa' }}>Sua lista está vazia</h3>
          <p style={{ color: '#666', marginTop: '10px' }}>
            Explore o catálogo e adicione os melhores títulos da Marvel Studios e outros.
          </p>
        </div>
      )}
    </div>
  )
}