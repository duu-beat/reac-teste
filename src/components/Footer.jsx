import { FaGithub, FaLinkedin, FaInstagram, FaFilm } from 'react-icons/fa'
import { Link } from 'react-router-dom'

export default function Footer() {
  return (
    <footer style={{ 
      background: '#050505', 
      padding: '60px 5% 30px', 
      color: '#fff', 
      borderTop: '1px solid #1a1a1a',
      marginTop: 'auto',
      width: '100%'
    }}>
      {/* Container Principal Centralizado */}
      <div style={{ 
        maxWidth: '1100px', 
        margin: '0 auto', 
        display: 'grid', 
        // Ajustamos o grid para ser mais flexível e centralizado
        gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', 
        gap: '40px', 
        marginBottom: '50px',
        textAlign: 'left' // Alinhamento padrão para desktop
      }}>
        
        {/* Coluna 1: Marca - Agora com largura controlada */}
        <div style={{ maxWidth: '350px' }}>
          <h3 style={{ color: '#e50914', marginBottom: '20px', letterSpacing: '1.5px', fontWeight: '900' }}>
            PORTAL GAMES
          </h3>
          <p style={{ color: '#777', lineHeight: '1.6', fontSize: '0.9rem' }}>
            A sua enciclopédia definitiva de jogos. Do realismo dos super-heróis ao futebol do Flamengo, conectamos você ao hardware certo.
          </p>
        </div>

        {/* Coluna 2: Navegação Rápida - Centralizada no seu próprio bloco */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <h4 style={{ marginBottom: '20px', fontSize: '1.1rem', fontWeight: 'bold' }}>Explorar</h4>
          <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
            <li><Link to="/catalogo" style={{ color: '#777', textDecoration: 'none', transition: '0.3s' }}>Catálogo Mundial</Link></li>
            <li><Link to="/pc-checker" style={{ color: '#777', textDecoration: 'none', transition: '0.3s' }}>Simulador de PC</Link></li>
            <li><Link to="/noticias" style={{ color: '#777', textDecoration: 'none', transition: '0.3s' }}>Notícias da Indústria</Link></li>
          </ul>
        </div>

        {/* Coluna 3: Redes/Contato - Alinhada à direita ou centro conforme o grid */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-start' }}>
          <h4 style={{ marginBottom: '20px', fontSize: '1.1rem', fontWeight: 'bold' }}>Conectar</h4>
          <div style={{ display: 'flex', gap: '20px', alignItems: 'center' }}>
            <a href="#" style={{ color: '#777', fontSize: '1.6rem', transition: '0.3s' }}><FaGithub /></a>
            <a href="#" style={{ color: '#777', fontSize: '1.6rem', transition: '0.3s' }}><FaLinkedin /></a>
            <a href="#" style={{ color: '#e50914', fontSize: '1.6rem', transition: '0.3s' }}><FaInstagram /></a>
            <FaFilm style={{ color: '#e50914', fontSize: '1.6rem', opacity: 0.8 }} />
          </div>
          <p style={{ color: '#444', fontSize: '0.8rem', marginTop: '20px' }}>contato@portalgames.com</p>
        </div>

      </div>

      {/* Linha Final - Perfeitamente Centralizada */}
      <div style={{ 
        borderTop: '1px solid #111', 
        paddingTop: '30px', 
        textAlign: 'center',
        fontSize: '0.85rem', 
        color: '#444' 
      }}>
        <p>&copy; 2026 Portal Games. Todos os direitos reservados.</p>
        <p style={{ marginTop: '8px', opacity: 0.6 }}>Desenvolvido para estudos de programação e design de interface.</p>
      </div>
    </footer>
  )
}