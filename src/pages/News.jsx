import { newsDb } from '../data/newsDb'

export default function News() {
  return (
    <div>
      <h2 style={{ fontSize: '2.5rem', marginBottom: '30px' }}>Últimas Notícias</h2>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '30px' }}>
        {newsDb.map(item => (
          <article key={item.id} style={{ 
            display: 'flex', gap: '20px', background: '#1a1a1a', 
            borderRadius: '12px', overflow: 'hidden', border: '1px solid #333' 
          }}>
            <img src={item.image} alt={item.title} style={{ width: '300px', height: '200px', objectFit: 'cover' }} />
            <div style={{ padding: '20px' }}>
              <span style={{ color: '#e50914', fontWeight: 'bold' }}>{item.date}</span>
              <h3 style={{ fontSize: '1.8rem', margin: '10px 0' }}>{item.title}</h3>
              <p style={{ color: '#aaa', lineHeight: '1.6' }}>{item.excerpt}</p>
              <button style={{ 
                marginTop: '15px', background: 'transparent', border: '1px solid #e50914', 
                color: '#e50914', padding: '8px 16px', borderRadius: '4px', cursor: 'pointer' 
              }}>Ler mais</button>
            </div>
          </article>
        ))}
      </div>
    </div>
  )
}