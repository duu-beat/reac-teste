import { useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import GameCard from '../components/GameCard';
import { GameContext } from '../context/GameContext';
import { FaHeartBroken } from 'react-icons/fa';

export default function Favorites() {
  const { favorites, toggleFavorite } = useContext(GameContext);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '40px' }}>
        <div>
          <h2 style={{ fontSize: '2.5rem', marginBottom: '10px' }}>Minha Lista</h2>
          <p style={{ color: '#aaa' }}>Os teus títulos salvos localmente, sem esperas.</p>
        </div>
      </div>

      {favorites.length > 0 ? (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '25px' }}>
          <AnimatePresence>
            {favorites.map(game => (
              <motion.div key={game.id} exit={{ opacity: 0, scale: 0.8 }} layout>
                <GameCard 
                  id={game.id}
                  title={game.title}
                  coverImage={game.coverImage}
                  genre={game.genre || 'Geral'}
                  showRemove={true} 
                  onRemove={() => toggleFavorite(game)} 
                />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      ) : (
        <motion.div 
          initial={{ y: 20 }} animate={{ y: 0 }}
          style={{ textAlign: 'center', padding: '100px 20px', background: '#111', borderRadius: '15px', border: '1px dashed #333' }}
        >
          <FaHeartBroken style={{ fontSize: '5rem', color: '#333', marginBottom: '20px' }} />
          <h3 style={{ color: '#555' }}>A tua lista está vazia</h3>
          <p style={{ color: '#444' }}>Adiciona jogos do catálogo real ou dos destaques.</p>
        </motion.div>
      )}
    </motion.div>
  );
}