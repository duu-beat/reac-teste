import { useContext } from 'react'
import { motion } from 'framer-motion'
import { GameContext } from '../context/GameContext'
import Button from '../components/ui/Button'

export default function PcChecker() {
  const { myPc, setMyPc, showModal } = useContext(GameContext)

  const handleSave = () => {
    showModal("Configuração de hardware aplicada com sucesso!", "success")
  }

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '30px' }}>Configuração do Teu Setup</h2>

      <div style={{ background: '#1a1a1a', padding: '40px', borderRadius: '15px', border: '1px solid #333' }}>
        <div style={{ marginBottom: '30px' }}>
          <label style={{ display: 'block', marginBottom: '15px', fontWeight: 'bold' }}>
            Memória RAM: <span style={{ color: '#e50914' }}>{myPc.ram}GB</span>
          </label>
          <input 
            type="range" min="4" max="64" step="4" 
            value={myPc.ram} 
            onChange={(e) => setMyPc({...myPc, ram: parseInt(e.target.value)})} 
            style={{ width: '100%', accentColor: '#e50914' }}
          />
        </div>

        <div style={{ marginBottom: '40px' }}>
          <label style={{ display: 'block', marginBottom: '15px', fontWeight: 'bold' }}>Placa de Vídeo Atual:</label>
          <select 
            value={myPc.gpu} 
            onChange={(e) => setMyPc({...myPc, gpu: e.target.value})}
            style={{ width: '100%', padding: '15px', background: '#000', color: '#fff', border: '1px solid #444', borderRadius: '8px' }}
          >
            <option value="GTX 1660">NVIDIA GTX 1660</option>
            <option value="RTX 3060">NVIDIA RTX 3060</option>
            <option value="RTX 4070">NVIDIA RTX 4070</option>
            <option value="RTX 4090">NVIDIA RTX 4090</option>
          </select>
        </div>

        <Button onClick={handleSave} style={{ width: '100%', justifyContent: 'center' }}>
          Gravar Alterações
        </Button>
      </div>
    </motion.div>
  )
}