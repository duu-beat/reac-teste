import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaGamepad, FaHome, FaThList, FaHeart, FaNewspaper, FaLaptopCode } from 'react-icons/fa'

export default function Header() {
  const [favoritesCount, setFavoritesCount] = useState(0)

  const updateCount = () => {
    const saved = JSON.parse(localStorage.getItem('minhaListaDeGames')) || []
    setFavoritesCount(saved.length)
  }

  useEffect(() => {
    updateCount()
    window.addEventListener('storage', updateCount)
    return () => window.removeEventListener('storage', updateCount)
  }, [])

  return (
    <header style={{ width: '100%', background: '#000', borderBottom: '1px solid #333' }}>
      <nav style={{ 
        padding: '20px 5%', display: 'flex', gap: '25px', 
        alignItems: 'center', maxWidth: '1200px', margin: '0 auto' 
      }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '10px', textDecoration: 'none' }}>
          <FaGamepad style={{ color: '#e50914', fontSize: '2rem' }} />
          <h2 style={{ color: '#e50914', margin: 0, fontSize: '1.5rem', textTransform: 'uppercase' }}>Portal Games</h2>
        </Link>

        <div style={{ display: 'flex', gap: '20px', marginLeft: 'auto' }}>
          <Link to="/" style={{ color: '#fff', textDecoration: 'none', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <FaHome /> Início
          </Link>
          <Link to="/catalogo" style={{ color: '#aaa', textDecoration: 'none', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <FaThList /> Catálogo
          </Link>
          <Link to="/noticias" style={{ color: '#aaa', textDecoration: 'none', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <FaNewspaper /> Notícias
          </Link>
          <Link to="/pc-checker" style={{ color: '#aaa', textDecoration: 'none', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px' }}>
            <FaLaptopCode /> PC Check
          </Link>
          <Link to="/favoritos" style={{ color: '#aaa', textDecoration: 'none', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '5px', position: 'relative' }}>
            <FaHeart style={{ color: '#e50914' }} />
            {favoritesCount > 0 && (
              <span style={{ background: '#e50914', color: 'white', fontSize: '10px', borderRadius: '50%', padding: '2px 6px', position: 'absolute', top: '-10px', right: '-12px' }}>
                {favoritesCount}
              </span>
            )}
          </Link>
        </div>
      </nav>
    </header>
  )
}