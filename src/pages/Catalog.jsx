import { useState } from 'react'
import GameCard from '../components/GameCard'
import { gamesDb } from '../data/gamesDb'
import { FaSearch } from 'react-icons/fa'

export default function Catalog() {
  // Criando os estados para guardar o que o usuário digita e clica
  const [busca, setBusca] = useState('')
  const [categoriaAtiva, setCategoriaAtiva] = useState('Todos')

  // Lista de categorias únicas baseadas no banco de dados (simplificado)
  const categorias = ['Todos', 'Ação', 'Esportes', 'RPG']

  // Lógica de filtragem: verifica a busca por texto E a categoria escolhida
  const jogosFiltrados = gamesDb.filter(jogo => {
    const textoBate = jogo.title.toLowerCase().includes(busca.toLowerCase())
    const categoriaBate = categoriaAtiva === 'Todos' || jogo.genre.includes(categoriaAtiva)
    
    return textoBate && categoriaBate
  })

  return (
    <div>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Catálogo Completo</h2>
      <p style={{ color: '#aaa', marginBottom: '30px' }}>Navegue por todos os títulos disponíveis na nossa base de dados.</p>
      
      {/* Área de Pesquisa e Filtros */}
      <div style={{ 
        display: 'flex', 
        flexDirection: 'column', 
        gap: '20px', 
        marginBottom: '40px',
        background: '#1a1a1a',
        padding: '20px',
        borderRadius: '12px',
        border: '1px solid #333'
      }}>
        
        {/* Barra de Pesquisa */}
        <div style={{ display: 'flex', alignItems: 'center', background: '#000', borderRadius: '8px', padding: '10px 15px', border: '1px solid #444' }}>
          <FaSearch style={{ color: '#aaa', marginRight: '10px' }} />
          <input 
            type="text" 
            placeholder="Buscar jogo pelo título..." 
            value={busca}
            onChange={(e) => setBusca(e.target.value)}
            style={{ 
              background: 'transparent', 
              border: 'none', 
              color: '#fff', 
              width: '100%', 
              fontSize: '1rem',
              outline: 'none'
            }}
          />
        </div>

        {/* Botões de Categoria */}
        <div style={{ display: 'flex', gap: '10px', flexWrap: 'wrap' }}>
          {categorias.map(categoria => (
            <button 
              key={categoria}
              onClick={() => setCategoriaAtiva(categoria)}
              style={{
                padding: '8px 16px',
                borderRadius: '20px',
                border: categoriaAtiva === categoria ? 'none' : '1px solid #444',
                background: categoriaAtiva === categoria ? '#e50914' : 'transparent',
                color: '#fff',
                cursor: 'pointer',
                fontWeight: 'bold',
                transition: 'all 0.3s'
              }}
            >
              {categoria}
            </button>
          ))}
        </div>

      </div>
      
      {/* Grid de Jogos (Mostrando apenas os filtrados) */}
      {jogosFiltrados.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px' }}>
          {jogosFiltrados.map(game => (
            <GameCard 
              key={game.id}
              id={game.id}
              title={game.title}
              genre={game.genre}
              coverImage={game.coverImage}
            />
          ))}
        </div>
      ) : (
        <div style={{ textAlign: 'center', padding: '50px', background: '#1a1a1a', borderRadius: '12px' }}>
          <h3 style={{ color: '#aaa' }}>Nenhum jogo encontrado com esses filtros.</h3>
        </div>
      )}
    </div>
  )
}