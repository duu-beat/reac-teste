import { useState, useContext } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGamepad, FaBars, FaTimes, FaHeart, FaHome, FaThList, FaLaptopCode } from 'react-icons/fa'
import { GameContext } from '../context/GameContext'

export default function Header() {
  const [isOpen, setIsOpen] = useState(false)
  const { favorites } = useContext(GameContext)
  const location = useLocation() // Para saber qual página está ativa

  const toggleMenu = () => setIsOpen(!isOpen)

  // Links de navegação para facilitar a manutenção
  const navLinks = [
    { path: '/', label: 'Início', icon: <FaHome /> },
    { path: '/catalogo', label: 'Catálogo', icon: <FaThList /> },
    { path: '/pc-checker', label: 'PC Check', icon: <FaLaptopCode /> },
  ]

  return (
    <header style={{ 
      width: '100%', 
      background: 'rgba(0, 0, 0, 0.8)', 
      backdropFilter: 'blur(12px)', // Efeito de vidro
      borderBottom: '1px solid rgba(255, 255, 255, 0.1)', 
      position: 'sticky', 
      top: 0, 
      zIndex: 100 
    }}>
      <nav style={{ 
        padding: '12px 5%', 
        display: 'flex', 
        justifyContent: 'space-between', 
        alignItems: 'center', 
        maxWidth: '1200px', 
        margin: '0 auto' 
      }}>
        
        {/* Logo com Glow */}
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '12px', textDecoration: 'none' }}>
          <motion.div whileHover={{ rotate: 15, scale: 1.1 }}>
            <FaGamepad style={{ 
              color: '#e50914', 
              fontSize: '2.2rem',
              filter: 'drop-shadow(0 0 8px rgba(229, 9, 20, 0.4))' 
            }} />
          </motion.div>
          <h2 style={{ 
            color: '#fff', 
            margin: 0, 
            fontSize: '1.4rem', 
            textTransform: 'uppercase', 
            letterSpacing: '2px',
            fontWeight: '900'
          }}>
            Portal<span style={{ color: '#e50914' }}>Games</span>
          </h2>
        </Link>

        {/* Desktop Menu */}
        <div className="desktop-menu" style={{ display: 'flex', gap: '30px', alignItems: 'center' }}>
          {navLinks.map(link => (
            <Link 
              key={link.path}
              to={link.path} 
              className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
            >
              {link.label}
              {location.pathname === link.path && (
                <motion.div layoutId="underline" style={{ height: '2px', background: '#e50914', marginTop: '4px' }} />
              )}
            </Link>
          ))}
          
          <Link to="/favoritos" style={{ color: '#fff', textDecoration: 'none', position: 'relative', display: 'flex' }}>
            <FaHeart color={favorites.length > 0 ? "#e50914" : "#fff"} size={22} />
            <AnimatePresence>
              {favorites.length > 0 && (
                <motion.span 
                  initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}
                  style={{ 
                    position: 'absolute', top: '-10px', right: '-12px', 
                    background: '#e50914', fontSize: '11px', padding: '2px 7px', 
                    borderRadius: '50%', fontWeight: 'bold', boxShadow: '0 0 10px rgba(229,9,20,0.5)'
                  }}
                >
                  {favorites.length}
                </motion.span>
              )}
            </AnimatePresence>
          </Link>
        </div>

        {/* Botão Hambúrguer */}
        <motion.div 
          whileTap={{ scale: 0.9 }}
          className="mobile-toggle" 
          onClick={toggleMenu} 
          style={{ color: '#fff', cursor: 'pointer', display: 'none' }}
        >
          {isOpen ? <FaTimes size={28} /> : <FaBars size={28} />}
        </motion.div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ x: '100%' }} animate={{ x: 0 }} exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            style={{ 
              position: 'fixed', top: 0, right: 0, height: '100vh', width: '80%', 
              background: 'rgba(10, 10, 10, 0.95)', backdropFilter: 'blur(20px)',
              zIndex: 99, padding: '100px 50px', display: 'flex', flexDirection: 'column', gap: '35px'
            }}
          >
            {navLinks.map((link, idx) => (
              <Link key={idx} to={link.path} onClick={toggleMenu} className="nav-link-mobile">
                <span style={{ color: '#e50914' }}>{link.icon}</span> {link.label}
              </Link>
            ))}
            <Link to="/favoritos" onClick={toggleMenu} className="nav-link-mobile">
              <FaHeart color="#e50914" /> Favoritos ({favorites.length})
            </Link>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}