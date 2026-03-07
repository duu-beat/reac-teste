import { motion } from 'framer-motion'
import { newsDb } from '../data/newsDb' //

export default function News() {
  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '40px' }}>Últimas da Indústria</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '35px' }}>
        {newsDb.map((item, index) => (
          <motion.article 
            key={item.id}
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: index * 0.2 }}
            style={{ 
              display: 'flex', gap: '30px', background: '#161616', 
              borderRadius: '16px', overflow: 'hidden', border: '1px solid #222' 
            }}
          >
            <div style={{ overflow: 'hidden', width: '350px' }}>
              <motion.img 
                whileHover={{ scale: 1.1 }}
                src={item.image} alt={item.title} 
                style={{ width: '100%', height: '250px', objectFit: 'cover' }} 
              />
            </div>
            <div style={{ padding: '30px' }}>
              <span style={{ color: '#e50914', fontWeight: 'bold', fontSize: '0.9rem' }}>{item.date}</span>
              <h3 style={{ fontSize: '2rem', margin: '15px 0', color: '#fff' }}>{item.title}</h3>
              <p style={{ color: '#aaa', lineHeight: '1.8', fontSize: '1.1rem' }}>{item.excerpt}</p>
              <motion.button 
                whileHover={{ x: 5 }}
                style={{ 
                  marginTop: '20px', background: 'transparent', border: '1px solid #e50914', 
                  color: '#e50914', padding: '10px 20px', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' 
                }}
              >Ler Artigo Completo →</motion.button>
            </div>
          </motion.article>
        ))}
      </div>
    </motion.div>
  )
}