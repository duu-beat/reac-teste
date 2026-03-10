import { useContext } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaTrash, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa'
import { GameContext } from '../context/GameContext'
import styles from './GameCard.module.css'

export default function GameCard({ id, title, genre, coverImage, showRemove, onRemove, requirements }) {
  const { myPc } = useContext(GameContext)

  const ramRequisitada = parseInt(requirements?.ram) || 0
  const pcCompativel = myPc.ram >= ramRequisitada

  return (
    <motion.div 
      whileHover={{ y: -10 }}
      className={`${styles.card} ${pcCompativel ? styles.cardCompativel : styles.cardLento}`}
    >
      <div className={`${styles.badge} ${pcCompativel ? styles.badgeCompativel : styles.badgeLento}`}>
        {pcCompativel ? <FaCheckCircle /> : <FaExclamationTriangle />}
        {pcCompativel ? 'COMPATÍVEL' : 'PC LENTO'}
      </div>

      {showRemove && (
        <button onClick={() => onRemove(id, title)} className={styles.btnRemove}>
          <FaTrash size={12} />
        </button>
      )}

      <img src={coverImage} alt={title} className={styles.image} />
      
      <div className={styles.content}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.genre}>{genre}</p>
        
        <Link to={`/jogo/${id}`} className={styles.btnDetails}>
          Ver Detalhes
        </Link>
      </div>
    </motion.div>
  )
}