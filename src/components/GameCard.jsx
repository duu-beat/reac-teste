import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaTrash, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa'
import { GameContext } from '../context/GameContext'

export default function GameCard({ id, title, genre, coverImage, showRemove, onRemove, requirements }) {
  const { myPc } = useContext(GameContext)

  const ramRequisitada = parseInt(requirements?.ram) || 0
  const pcCompativel = myPc.ram >= ramRequisitada

  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className="game-card" 
      style={{
        border: `1px solid ${pcCompativel ? '#333' : '#e50914'}`,
        borderRadius: '12px',
        overflow: 'hidden',
        width: '100%', // Agora é fluido
        backgroundColor: '#1a1a1a',
        color: '#fff',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: pcCompativel ? '0 4px 8px rgba(0,0,0,0.2)' : '0 4px 15px rgba(229, 9, 20, 0.3)',
        position: 'relative',
        height: '100%'
      }}
    >
      <div style={{
        position: 'absolute', top: '10px', left: '10px', zIndex: 3,
        background: pcCompativel ? 'rgba(0, 255, 204, 0.9)' : 'rgba(229, 9, 20, 0.9)',
        color: '#000', padding: '4px 8px', borderRadius: '4px', fontSize: '0.65rem',
        fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px'
      }}>
        {pcCompativel ? <FaCheckCircle /> : <FaExclamationTriangle />}
        {pcCompativel ? 'COMPATÍVEL' : 'PC LENTO'}
      </div>

      {showRemove && (
        <button 
          onClick={() => onRemove(id, title)} 
          style={{
            position: 'absolute', top: '10px', right: '10px', background: 'rgba(229, 9, 20, 0.8)',
            border: 'none', color: 'white', padding: '8px', borderRadius: '50%', cursor: 'pointer', zIndex: 3
          }}
        >
          <FaTrash size={12} />
        </button>
      )}

      <img src={coverImage} alt={title} style={{ width: '100%', height: '160px', objectFit: 'cover' }} />
      
      <div style={{ padding: '15px', display: 'flex', flexDirection: 'column', flexGrow: 1, gap: '10px' }}>
        <h3 style={{ margin: 0, fontSize: '1.1rem', lineHeight: '1.2' }}>{title}</h3>
        <p style={{ margin: 0, color: '#aaa', fontSize: '0.8rem' }}>{genre}</p>
        
        <Link to={`/jogo/${id}`} style={{
          marginTop: 'auto', display: 'block', textAlign: 'center', backgroundColor: '#e50914',
          color: 'white', padding: '10px', textDecoration: 'none', borderRadius: '6px', fontWeight: 'bold', fontSize: '0.9rem'
        }}>
          Ver Detalhes
        </Link>
      </div>
    </motion.div>
  )
}