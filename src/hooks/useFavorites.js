import { useContext } from 'react';
import { GameContext } from '../context/GameContext';

export function useFavorites() {
  const { favorites, toggleFavorite } = useContext(GameContext);

  // Função utilitária para verificar se um ID específico está na lista
  const isFavorite = (id) => favorites.includes(id);

  return { 
    favorites, 
    toggleFavorite, 
    isFavorite 
  };
}