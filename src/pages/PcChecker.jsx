import { useState } from 'react'

export default function PcChecker() {
  const [ram, setRam] = useState(8)
  const [gpu, setGpu] = useState('GTX 1660')

  return (
    <div style={{ maxWidth: '800px', margin: '0 auto' }}>
      <h2 style={{ fontSize: '2rem', marginBottom: '20px' }}>Simulador de Requisitos PC Gamer</h2>
      <p style={{ color: '#aaa', marginBottom: '30px' }}>Configure seu setup para comparar com os jogos da indústria.</p>

      <div style={{ background: '#1a1a1a', padding: '30px', borderRadius: '15px', border: '1px solid #333' }}>
        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px' }}>Memória RAM (GB): {ram}GB</label>
          <input 
            type="range" min="4" max="64" step="4" value={ram} 
            onChange={(e) => setRam(e.target.value)} 
            style={{ width: '100%', accentColor: '#e50914' }}
          />
        </div>

        <div style={{ marginBottom: '20px' }}>
          <label style={{ display: 'block', marginBottom: '10px' }}>Sua Placa de Vídeo (GPU):</label>
          <select 
            value={gpu} onChange={(e) => setGpu(e.target.value)}
            style={{ width: '100%', padding: '10px', background: '#000', color: '#fff', border: '1px solid #444' }}
          >
            <option value="GTX 1660">NVIDIA GTX 1660</option>
            <option value="RTX 3060">NVIDIA RTX 3060</option>
            <option value="RTX 4070">NVIDIA RTX 4070</option>
            <option value="RTX 4090">NVIDIA RTX 4090 (Poder de Cinema!)</option>
          </select>
        </div>

        <div style={{ marginTop: '30px', padding: '15px', background: '#000', borderRadius: '8px', borderLeft: '4px solid #e50914' }}>
          <p>Status: <strong>Setup Pronto para Testes</strong></p>
          <p style={{ fontSize: '0.9rem', color: '#888' }}>Vá até o catálogo e compare esses dados com os requisitos mínimos.</p>
        </div>
      </div>
    </div>
  )
}