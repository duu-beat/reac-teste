import { Link } from 'react-router-dom'
import GameCard from '../components/GameCard'
import { gamesDb } from '../data/gamesDb' // Importando o nosso banco de dados

export default function Home() {
  // Filtramos apenas os jogos que marcamos como "trending: true" no banco
  const trendingGames = gamesDb.filter(game => game.trending)

  // Pegamos o jogo principal direto do banco para montar o banner de forma dinâmica
  const featuredGame = gamesDb.find(game => game.id === 'spiderman2')

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '40px' }}>
      
      <div style={{ display: 'flex', flexDirection: 'column', gap: '5px' }}>
        <h1 style={{ fontSize: '2.5rem' }}>Bem-vindo ao Portal Games</h1>
        <p style={{ fontSize: '1.2rem', color: '#aaa' }}>Explore as novidades e os maiores sucessos da indústria.</p>
      </div>
      
      {/* Hero Banner Dinâmico */}
      {featuredGame && (
        <div style={{ 
          position: 'relative',
          background: `url("${featuredGame.bgImage}") center/cover no-repeat`,
          borderRadius: '16px',
          minHeight: '450px',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'flex-end',
          padding: '40px',
          overflow: 'hidden',
          boxShadow: '0 10px 30px rgba(0,0,0,0.5)',
        }}>
          
          <div style={{
            position: 'absolute',
            top: 0, left: 0, right: 0, bottom: 0,
            background: 'linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.1) 100%)',
            zIndex: 1
          }}></div>

          <div style={{ position: 'relative', zIndex: 2, maxWidth: '600px' }}>
            <h2 style={{ color: '#e50914', margin: '0 0 10px 0', fontSize: '1.2rem', textTransform: 'uppercase', fontWeight: 'bold', letterSpacing: '1px' }}>
              Destaque da Semana
            </h2>
            <h3 style={{ fontSize: '3rem', margin: '0 0 15px 0', color: '#fff', textShadow: '2px 2px 4px rgba(0,0,0,0.5)' }}>
              {featuredGame.title}
            </h3>
            <p style={{ fontSize: '1.1rem', color: '#ddd', lineHeight: '1.6', marginBottom: '25px' }}>
              {featuredGame.description}
            </p>
            <Link to={`/jogo/${featuredGame.id}`}>
              <button style={{ 
                padding: '15px 30px', 
                cursor: 'pointer',
                backgroundColor: '#e50914',
                color: 'white',
                border: 'none',
                borderRadius: '8px',
                fontWeight: 'bold',
                fontSize: '1.1rem',
                textTransform: 'uppercase',
                boxShadow: '0 4px 10px rgba(229, 9, 20, 0.4)',
              }}>
                Ver Detalhes
              </button>
            </Link>
          </div>
        </div>
      )}

      {/* Seção: Populares consumindo os dados oficiais */}
      <div>
        <h2 style={{ fontSize: '1.8rem', marginBottom: '20px', borderLeft: '4px solid #e50914', paddingLeft: '10px' }}>
          Em Alta na Semana
        </h2>
        <div style={{ display: 'flex', gap: '20px', flexWrap: 'wrap' }}>
          {trendingGames.map(game => (
            <GameCard 
              key={game.id}
              id={game.id}
              title={game.title}
              genre={game.genre}
              coverImage={game.coverImage}
            />
          ))}
        </div>
      </div>

    </div>
  )
}