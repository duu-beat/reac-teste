import { createContext, useState, useEffect } from 'react';

export const GameContext = createContext();

export function GameProvider({ children }) {
  const [favorites, setFavorites] = useState([]);
  const [myPc, setMyPc] = useState({ ram: 8, gpu: 'GTX 1660' });
  const [modal, setModal] = useState({ isOpen: false, message: '', type: 'info' });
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
      const newList = [id, ...filtered].slice(0, 4);
      localStorage.setItem('recentementeVistos', JSON.stringify(newList));
      return newList;
    });
  };

  // Agora recebe o objeto completo do jogo
  const toggleFavorite = (game) => {
    let newList = [...favorites];
    const exists = newList.find(fav => fav.id === game.id);

    if (exists) {
      newList = newList.filter(fav => fav.id !== game.id);
      showModal(`${game.title} removido da tua lista.`, 'info');
    } else {
      // Guarda apenas o essencial para não pesar no localStorage
      newList.push({ 
        id: game.id, 
        title: game.title, 
        coverImage: game.coverImage,
        genre: game.genre 
      });
      showModal(`${game.title} adicionado com sucesso!`, 'success');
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