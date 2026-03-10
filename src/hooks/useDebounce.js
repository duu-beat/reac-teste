import { useState, useEffect } from 'react';

export function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    // Define um temporizador para atualizar o valor
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    // Cancela o temporizador se o utilizador continuar a escrever
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);

  return debouncedValue;
}