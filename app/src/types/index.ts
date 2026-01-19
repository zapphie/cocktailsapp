export interface Cocktail {
  id: number;
  name: string;
  nameEn: string;
  description: string;
  ingredients: string[];
  recipe: string;
  strength: string;
  glass: string;
  garnish: string;
  difficulty: number; // 1-5
  popularity: number; // 0-100
  tasteProfile: string;
  exoticIndex: number; // 1-5
  hangoverRisk: number; // 1-10
  baseSpirit: string;
}

export interface RankedCocktail extends Cocktail {
  matchScore: number;
  ingredientMatch: number;
  rankingFactors: {
    popularity: number;
    taste: number;
    difficulty: number;
    exotic: number;
    hangoverSafety: number;
  };
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export interface RankingPreferences {
  popularityWeight: number; // 0-1
  tasteWeight: number; // 0-1
  difficultyWeight: number; // 0-1
  exoticWeight: number; // 0-1
  hangoverWeight: number; // 0-1
}

export interface IngredientSuggestion {
  name: string;
  category: string;
}
