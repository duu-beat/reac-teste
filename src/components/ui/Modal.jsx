import { motion, AnimatePresence } from 'framer-motion';
import { useContext } from 'react';
import { GameContext } from '../../context/GameContext';
import { FaInfoCircle, FaCheckCircle } from 'react-icons/fa';

export default function Modal() {
  const { modal, closeModal } = useContext(GameContext);

  return (
    <AnimatePresence>
      {modal.isOpen && (
        <div style={{ position: 'fixed', inset: 0, zIndex: 1000, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '20px' }}>
          <motion.div 
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={closeModal}
            style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.8)', backdropFilter: 'blur(5px)' }}
          />
          <motion.div 
            initial={{ scale: 0.8, opacity: 0, y: 20 }} 
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.8, opacity: 0, y: 20 }}
            style={{ 
              position: 'relative', background: '#1a1a1a', padding: '30px', borderRadius: '15px', 
              border: `1px solid ${modal.type === 'success' ? '#00ffcc' : '#e50914'}`,
              maxWidth: '400px', width: '100%', textAlign: 'center', boxShadow: '0 20px 50px rgba(0,0,0,0.5)'
            }}
          >
            {modal.type === 'success' ? <FaCheckCircle size={50} color="#00ffcc" /> : <FaInfoCircle size={50} color="#e50914" />}
            <h3 style={{ marginTop: '20px', fontSize: '1.2rem' }}>{modal.message}</h3>
            <button 
              onClick={closeModal}
              style={{ marginTop: '25px', padding: '10px 30px', background: '#e50914', color: '#fff', border: 'none', borderRadius: '5px', cursor: 'pointer', fontWeight: 'bold' }}
            >
              OK
            </button>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}