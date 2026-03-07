import { useContext } from 'react';
import { GameContext } from '../context/GameContext';

export function usePcCompatibility(game) {
  const { myPc } = useContext(GameContext);

  if (!game || !game.requirements) {
    return { isCompatible: false, ramRequired: 0, diffRam: 0 };
  }

  // Extrai o número da string "16 GB" ou "8 GB"
  const ramRequired = parseInt(game.requirements.ram); 
  const isCompatible = myPc.ram >= ramRequired;
  const diffRam = myPc.ram - ramRequired;

  return { 
    isCompatible, 
    ramRequired, 
    myPcRam: myPc.ram,
    diffRam 
  };
}