export interface Genre {
  id: number;
  name: string;
}

export interface Platform {
  platform: {
    id: number;
    name: string;
  };
}

export interface Tag {
  id: number;
  name: string;
}

// O modelo base de um jogo (usado nos cards)
export interface Game {
  id: number;
  name: string;
  background_image: string;
  genres?: Genre[];
  rating?: number;
}

// O modelo detalhado (usado na página GameDetails)
export interface GameDetail extends Game {
  description: string;
  released: string;
  background_image_additional?: string;
  platforms?: Platform[];
  tags?: Tag[];
  developers?: { name: string }[];
}