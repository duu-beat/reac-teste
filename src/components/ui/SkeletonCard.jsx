import { motion } from 'framer-motion'

export default function SkeletonCard() {
  // Animação de pulsar (shimmer)
  const shimmer = {
    initial: { opacity: 0.3 },
    animate: { 
      opacity: [0.3, 0.6, 0.3],
      transition: { duration: 1.5, repeat: Infinity } 
    }
  }

  return (
    <div style={{
      borderRadius: '12px',
      overflow: 'hidden',
      width: '100%',
      backgroundColor: '#1a1a1a',
      display: 'flex',
      flexDirection: 'column',
      height: '320px', // Mesma altura aproximada do seu GameCard
      border: '1px solid #222'
    }}>
      {/* Área da Imagem */}
      <motion.div 
        variants={shimmer} initial="initial" animate="animate"
        style={{ width: '100%', height: '160px', background: '#252525' }} 
      />
      
      <div style={{ padding: '15px', display: 'flex', flexDirection: 'column', gap: '15px', flexGrow: 1 }}>
        {/* Título */}
        <motion.div 
          variants={shimmer} initial="initial" animate="animate"
          style={{ width: '80%', height: '20px', background: '#252525', borderRadius: '4px' }} 
        />
        {/* Gênero */}
        <motion.div 
          variants={shimmer} initial="initial" animate="animate"
          style={{ width: '40%', height: '14px', background: '#252525', borderRadius: '4px' }} 
        />
        {/* Botão */}
        <motion.div 
          variants={shimmer} initial="initial" animate="animate"
          style={{ marginTop: 'auto', width: '100%', height: '40px', background: '#252525', borderRadius: '6px' }} 
        />
      </div>
    </div>
  )
}