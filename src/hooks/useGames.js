import { useInfiniteQuery } from '@tanstack/react-query';
import axios from 'axios';

const API_KEY = import.meta.env.VITE_RAWG_API_KEY;

const fetchGamesPage = async ({ pageParam = 1, queryKey }) => {
  const [, busca, ordem] = queryKey; // Extrai os valores passados na queryKey
  
  const endpoint = busca.length > 2 
    ? `https://api.rawg.io/api/games?key=${API_KEY}&search=${busca}&page=${pageParam}&page_size=12&ordering=${ordem}`
    : `https://api.rawg.io/api/games?key=${API_KEY}&page=${pageParam}&page_size=12&ordering=${ordem}`;
  
  const response = await axios.get(endpoint);
  return response.data;
};

export function useGames(busca, ordem) {
  return useInfiniteQuery({
    queryKey: ['games', busca, ordem], // Sempre que a busca ou ordem mudam, refaz a cache
    queryFn: fetchGamesPage,
    getNextPageParam: (lastPage, allPages) => {
      // Se a API tiver uma próxima página, retorna o número da próxima página
      return lastPage.next ? allPages.length + 1 : undefined;
    },
  });
}