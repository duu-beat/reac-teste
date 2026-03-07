import { createContext, useState, useEffect } from 'react';

export const GameContext = createContext();

export function GameProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const [myPc, setMyPc] = useState({ ram: 8, gpu: 'GTX 1660' });
  const [modal, setModal] = useState({ isOpen: false, message: '', type: 'info' });
  
  // Novo estado para Recentemente Vistos
  const [recentlyViewed, setRecentlyViewed] = useState([]);

  useEffect(() => {
    const savedFavs = JSON.parse(localStorage.getItem('minhaListaDeGames')) || [];
    const savedRecent = JSON.parse(localStorage.getItem('recentementeVistos')) || [];
    setFavorites(savedFavs);
    setRecentlyViewed(savedRecent);
  }, []);

  const showModal = (message, type = 'info') => {
    setModal({ isOpen: true, message, type });
  };

  const closeModal = () => setModal({ ...modal, isOpen: false });

  const addToRecent = (id) => {
    setRecentlyViewed((prev) => {
      const filtered = prev.filter(gameId => gameId !== id);
      const newList = [id, ...filtered].slice(0, 4); // Guarda apenas os últimos 4
      localStorage.setItem('recentementeVistos', JSON.stringify(newList));
      return newList;
    });
  };

  const toggleFavorite = (id, title) => {
    let newList = [...favorites];
    if (newList.includes(id)) {
      newList = newList.filter(favId => favId !== id);
      showModal(`${title} removido da sua lista.`, 'info');
    } else {
      newList.push(id);
      showModal(`${title} adicionado com sucesso!`, 'success');
    }
    setFavorites(newList);
    localStorage.setItem('minhaListaDeGames', JSON.stringify(newList));
  };

  return (
    <GameContext.Provider value={{ 
      favorites, toggleFavorite, myPc, setMyPc, 
      modal, showModal, closeModal,
      recentlyViewed, addToRecent 
    }}>
      {children}
    </GameContext.Provider>
  );
}