import { useParams, Link } from 'react-router-dom'
import { FaWindows, FaMicrochip, FaMemory, FaPlay, FaHeart } from 'react-icons/fa'
import { gamesDb } from '../data/gamesDb'

export default function GameDetails() {
  const { id } = useParams()
  const game = gamesDb.find(g => g.id === id)

  if (!game) {
    return (
      <div style={{ textAlign: 'center', padding: '50px' }}>
        <h2>Jogo não encontrado no banco de dados</h2>
        <Link to="/catalogo" style={{ color: '#e50914' }}>Voltar para o catálogo</Link>
      </div>
    )
  }

  const adicionarAFavoritos = () => {
    const listaAtual = JSON.parse(localStorage.getItem('minhaListaDeGames')) || []
    if (!listaAtual.includes(game.id)) {
      listaAtual.push(game.id)
      localStorage.setItem('minhaListaDeGames', JSON.stringify(listaAtual))
      alert(`${game.title} adicionado à sua lista!`)
    } else {
      alert('Este jogo já está na sua lista.')
    }
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
      
      <div style={{ 
        position: 'relative',
        background: `url("${game.bgImage}") center/cover no-repeat`,
        borderRadius: '16px',
        minHeight: '400px',
        display: 'flex',
        alignItems: 'flex-end',
        padding: '40px',
        overflow: 'hidden',
        boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
      }}>
        <div style={{
          position: 'absolute', top: 0, left: 0, right: 0, bottom: 0,
          background: 'linear-gradient(to top, rgba(18,18,18,1) 0%, rgba(18,18,18,0.2) 100%)',
          zIndex: 1
        }}></div>

        <div style={{ position: 'relative', zIndex: 2 }}>
          <p style={{ color: '#e50914', fontWeight: 'bold', textTransform: 'uppercase', marginBottom: '10px' }}>{game.studio}</p>
          <h1 style={{ fontSize: '3.5rem', margin: '0 0 10px 0', textShadow: '2px 2px 4px rgba(0,0,0,0.8)' }}>{game.title}</h1>
          <p style={{ fontSize: '1.2rem', color: '#ccc', marginBottom: '20px' }}>{game.genre}</p>
          
          <div style={{ display: 'flex', gap: '15px' }}>
            <button style={{
              display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 24px',
              backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(5px)',
              color: 'white', border: '2px solid white', borderRadius: '8px',
              fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer', transition: 'all 0.3s'
            }}
            onMouseOver={(e) => e.currentTarget.style.backgroundColor = 'white'}
            onMouseOut={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.1)'}
            >
              <FaPlay style={{ color: '#e50914' }} /> Assistir Trailer
            </button>

            <button 
              onClick={adicionarAFavoritos}
              style={{
                display: 'flex', alignItems: 'center', gap: '10px', padding: '12px 24px',
                backgroundColor: '#e50914', color: 'white', border: 'none', borderRadius: '8px',
                fontWeight: 'bold', fontSize: '1rem', cursor: 'pointer'
              }}
            >
              <FaHeart /> Salvar na Lista
            </button>
          </div>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '30px', alignItems: 'start' }}>
        <div style={{ background: '#1a1a1a', padding: '30px', borderRadius: '12px', border: '1px solid #333' }}>
          <h2 style={{ marginBottom: '20px', fontSize: '1.8rem' }}>Sobre o Jogo</h2>
          <p style={{ fontSize: '1.1rem', lineHeight: '1.8', color: '#ddd' }}>{game.description}</p>
        </div>

        <div style={{ background: '#1a1a1a', padding: '30px', borderRadius: '12px', border: '1px solid #333' }}>
          <h2 style={{ marginBottom: '20px', fontSize: '1.5rem', color: '#00ffcc', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <FaWindows /> Requisitos PC
          </h2>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <li style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <FaMicrochip style={{ fontSize: '1.5rem', color: '#aaa' }} />
              <div>
                <strong style={{ color: '#fff', display: 'block' }}>Processador (CPU)</strong>
                <span style={{ color: '#aaa' }}>{game.requirements.cpu}</span>
              </div>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <FaMemory style={{ fontSize: '1.5rem', color: '#aaa' }} />
              <div>
                <strong style={{ color: '#fff', display: 'block' }}>Memória RAM</strong>
                <span style={{ color: '#aaa' }}>{game.requirements.ram}</span>
              </div>
            </li>
            <li style={{ display: 'flex', alignItems: 'center', gap: '15px' }}>
              <FaWindows style={{ fontSize: '1.5rem', color: '#aaa' }} />
              <div>
                <strong style={{ color: '#fff', display: 'block' }}>Placa de Vídeo (GPU)</strong>
                <span style={{ color: '#aaa' }}>{game.requirements.gpu}</span>
              </div>
            </li>
          </ul>
        </div>
      </div>

      {/* Ficha Dinâmica baseada no Banco de Dados */}
      <div style={{ marginTop: '30px', borderTop: '1px solid #333', paddingTop: '20px' }}>
        <h3 style={{ color: '#e50914', fontSize: '1.2rem', textTransform: 'uppercase', marginBottom: '15px' }}>
          Ficha Técnica Cinematográfica
        </h3>
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '15px' }}>
          <p><strong style={{ color: '#fff' }}>Direção de Arte:</strong> {game.direcaoArte || 'Informação em breve'}</p>
          <p><strong style={{ color: '#fff' }}>Trilha Sonora:</strong> {game.trilhaSonora || 'Informação em breve'}</p>
          <p><strong style={{ color: '#fff' }}>Elenco:</strong> {game.elenco || 'Informação em breve'}</p>
          <p>
            <strong style={{ color: '#fff' }}>Estúdio Favorito:</strong> {game.studio.includes('Marvel') ? 'Marvel Studios Performance' : 'Produção Independente'}
          </p>
        </div>
      </div>

      <div style={{ marginTop: '20px' }}>
        <Link to="/catalogo" style={{ textDecoration: 'none', color: '#aaa', fontWeight: 'bold' }}>
          ← Voltar para o catálogo
        </Link>
      </div>
    </div>
  )
}