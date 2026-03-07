import { motion } from 'framer-motion';

export default function Button({ children, onClick, variant = 'primary', style }) {
  const themes = {
    primary: { bg: '#e50914', border: 'none', color: '#fff' },
    outline: { bg: 'transparent', border: '2px solid #fff', color: '#fff' },
    ghost: { bg: 'rgba(255,255,255,0.1)', border: 'none', color: '#fff' }
  };

  return (
    <motion.button
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      style={{
        padding: '12px 24px', borderRadius: '8px', fontWeight: 'bold', cursor: 'pointer',
        display: 'flex', alignItems: 'center', gap: '10px', fontSize: '1rem',
        backgroundColor: themes[variant].bg, border: themes[variant].border, color: themes[variant].color,
        ...style
      }}
    >
      {children}
    </motion.button>
  );
}