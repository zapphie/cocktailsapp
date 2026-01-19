import type { Cocktail, RankedCocktail, RankingPreferences } from '@/types';
import cocktailsData from '@/data/cocktails.json';

// Base spirits categories for hangover index
const BASE_SPIRIT_CATEGORIES = {
  grain: ['Водка', 'Джин', 'Бурбон', 'Виски', 'Коньяк'],
  agave: ['Текила'],
  sugarcane: ['Ром (белый)', 'Ром (темный)', 'Кашаса'],
  grape: ['Просекко', 'Шампанское', 'Коньяк'],
  mixed: ['Ликёры (разнобазовые)']
};

export function getBaseSpiritCategory(baseSpirit: string): string {
  for (const [category, spirits] of Object.entries(BASE_SPIRIT_CATEGORIES)) {
    if (spirits.some(s => baseSpirit.includes(s))) {
      return category;
    }
  }
  return 'other';
}

export function calculateIngredientMatch(
  cocktailIngredients: string[],
  userIngredients: string[]
): number {
  if (userIngredients.length === 0) return 0;
  
  const userIngredientsLower = userIngredients.map(i => i.toLowerCase());
  const cocktailIngredientsLower = cocktailIngredients.map(i => i.toLowerCase());
  
  // Count exact matches
  const exactMatches = cocktailIngredientsLower.filter(cocktailIng => 
    userIngredientsLower.some(userIng => 
      cocktailIng.includes(userIng) || userIng.includes(cocktailIng)
    )
  ).length;
  
  // Calculate match percentage
  return exactMatches / cocktailIngredients.length;
}

export function calculateHangoverSafety(
  cocktail: Cocktail,
  userIngredients: string[]
): number {
  // Check if user has other spirits of the same category
  const userBaseCategories = userIngredients.map(ing => {
    // Simple mapping for user ingredients
    if (BASE_SPIRIT_CATEGORIES.grain.some(s => ing.includes(s))) return 'grain';
    if (BASE_SPIRIT_CATEGORIES.agave.some(s => ing.includes(s))) return 'agave';
    if (BASE_SPIRIT_CATEGORIES.sugarcane.some(s => ing.includes(s))) return 'sugarcane';
    if (BASE_SPIRIT_CATEGORIES.grape.some(s => ing.includes(s))) return 'grape';
    return 'other';
  });
  
  const uniqueUserCategories = new Set(userBaseCategories.filter(c => c !== 'other'));
  
  // If user has multiple base spirit categories, increase hangover risk
  const categoryDiversityPenalty = Math.max(0, uniqueUserCategories.size - 1) * 0.3;
  
  // Base hangover risk from cocktail
  const baseRisk = cocktail.hangoverRisk / 10; // Normalize to 0-1
  
  // Calculate final safety (inverse of risk)
  const finalRisk = Math.min(1, baseRisk + categoryDiversityPenalty);
  const safety = 1 - finalRisk;
  
  return Math.max(0, safety);
}

export function rankCocktails(
  userIngredients: string[],
  preferences: RankingPreferences = {
    popularityWeight: 0.25,
    tasteWeight: 0.25,
    difficultyWeight: 0.15,
    exoticWeight: 0.15,
    hangoverWeight: 0.2
  }
): RankedCocktail[] {
  const cocktails: Cocktail[] = cocktailsData;
  
  return cocktails.map(cocktail => {
    // Calculate individual scores
    const ingredientMatch = calculateIngredientMatch(cocktail.ingredients, userIngredients);
    
    // Popularity score (normalized)
    const popularityScore = cocktail.popularity / 100;
    
    // Difficulty score (inverse - easier is better)
    const difficultyScore = 1 - ((cocktail.difficulty - 1) / 4); // 1-5 to 0-1
    
    // Exotic score
    const exoticScore = (cocktail.exoticIndex - 1) / 4; // 1-5 to 0-1
    
    // Hangover safety score
    const hangoverSafetyScore = calculateHangoverSafety(cocktail, userIngredients);
    
    // Taste score - based on ingredient match and general appeal
    const tasteScore = ingredientMatch * 0.7 + (cocktail.popularity / 100) * 0.3;
    
    // Calculate weighted final score
    const finalScore = (
      popularityScore * preferences.popularityWeight +
      tasteScore * preferences.tasteWeight +
      difficultyScore * preferences.difficultyWeight +
      exoticScore * preferences.exoticWeight +
      hangoverSafetyScore * preferences.hangoverWeight
    ) * 100;
    
    return {
      ...cocktail,
      matchScore: Math.round(finalScore * 10) / 10,
      ingredientMatch: Math.round(ingredientMatch * 100),
      rankingFactors: {
        popularity: Math.round(popularityScore * 100),
        taste: Math.round(tasteScore * 100),
        difficulty: Math.round(difficultyScore * 100),
        exotic: Math.round(exoticScore * 100),
        hangoverSafety: Math.round(hangoverSafetyScore * 100)
      }
    };
  })
  .sort((a, b) => b.matchScore - a.matchScore)
  .filter(cocktail => cocktail.ingredientMatch > 0); // Only show cocktails with at least one matching ingredient
}

// Alternative ranking for when no ingredients match
export function getPopularCocktails(limit: number = 10): RankedCocktail[] {
  const cocktails: Cocktail[] = cocktailsData;
  
  return cocktails
    .sort((a, b) => b.popularity - a.popularity)
    .slice(0, limit)
    .map(cocktail => ({
      ...cocktail,
      matchScore: cocktail.popularity,
      ingredientMatch: 0,
      rankingFactors: {
        popularity: cocktail.popularity,
        taste: cocktail.popularity,
        difficulty: 100 - ((cocktail.difficulty - 1) * 25),
        exotic: (cocktail.exoticIndex - 1) * 25,
        hangoverSafety: 100 - (cocktail.hangoverRisk * 10)
      }
    }));
}

export function searchCocktailsByName(query: string): Cocktail[] {
  const cocktails: Cocktail[] = cocktailsData;
  const lowerQuery = query.toLowerCase();
  
  return cocktails.filter(cocktail => 
    cocktail.name.toLowerCase().includes(lowerQuery) ||
    cocktail.nameEn.toLowerCase().includes(lowerQuery) ||
    cocktail.description.toLowerCase().includes(lowerQuery)
  );
}

export function filterCocktailsByStrength(strength: string): Cocktail[] {
  const cocktails: Cocktail[] = cocktailsData;
  return cocktails.filter(cocktail => cocktail.strength === strength);
}
