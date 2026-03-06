import { Link } from 'react-router-dom'
import { FaTrash } from 'react-icons/fa' // Ícone de lixeira

export default function GameCard({ id, title, genre, coverImage, showRemove, onRemove }) {
  return (
    <div className="game-card" style={{
      border: '1px solid #333',
      borderRadius: '10px',
      overflow: 'hidden',
      width: '250px',
      backgroundColor: '#1a1a1a',
      color: '#fff',
      display: 'flex',
      flexDirection: 'column',
      boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
      position: 'relative'
    }}>
      
      {/* Botão de remover que só aparece se showRemove for true */}
      {showRemove && (
        <button 
          onClick={() => onRemove(id)}
          style={{
            position: 'absolute',
            top: '10px',
            right: '10px',
            background: 'rgba(229, 9, 20, 0.8)',
            border: 'none',
            color: 'white',
            padding: '8px',
            borderRadius: '50%',
            cursor: 'pointer',
            zIndex: 3,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}
        >
          <FaTrash size={14} />
        </button>
      )}

      <img 
        src={coverImage} 
        alt={`Capa do jogo ${title}`} 
        style={{ width: '100%', height: '140px', objectFit: 'cover' }} 
      />
      
      <div style={{ padding: '15px', display: 'flex', flexDirection: 'column', flexGrow: 1 }}>
        <h3 style={{ margin: '0 0 10px 0', fontSize: '1.2rem' }}>{title}</h3>
        <p style={{ margin: '0 0 15px 0', color: '#aaa', fontSize: '0.9rem' }}>{genre}</p>
        
        <Link to={`/jogo/${id}`} style={{
          marginTop: 'auto',
          display: 'block',
          textAlign: 'center',
          backgroundColor: '#e50914',
          color: 'white',
          padding: '10px',
          textDecoration: 'none',
          borderRadius: '5px',
          fontWeight: 'bold'
        }}>
          Ver Detalhes
        </Link>
      </div>
    </div>
  )
}