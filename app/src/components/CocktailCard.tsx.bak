import { useState } from 'react';
import { Droplets, Star, Flame, Clock, Globe, HeartPulse, ChevronRight } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import type { RankedCocktail } from '@/types';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';

interface CocktailCardProps {
  cocktail: RankedCocktail;
  index: number;
  selectedIngredients: string[];
}

const strengthColors: Record<string, string> = {
  'Легкий': 'bg-green-500/20 text-green-400 border-green-500/30',
  'Средний': 'bg-amber-500/20 text-amber-400 border-amber-500/30',
  'Крепкий': 'bg-orange-500/20 text-orange-400 border-orange-500/30',
  'Очень крепкий': 'bg-red-500/20 text-red-400 border-red-500/30'
};

const difficultyLabels = ['Очень легко', 'Легко', 'Средне', 'Сложно', 'Очень сложно'];

export function CocktailCard({ cocktail, index, selectedIngredients }: CocktailCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  // Generate gradient based on cocktail name for visual variety
  const gradients = [
    'from-amber-500/20 via-orange-500/10 to-transparent',
    'from-rose-500/20 via-pink-500/10 to-transparent',
    'from-emerald-500/20 via-teal-500/10 to-transparent',
    'from-violet-500/20 via-purple-500/10 to-transparent',
    'from-cyan-500/20 via-blue-500/10 to-transparent',
    'from-pink-500/20 via-rose-500/10 to-transparent'
  ];
  const gradient = gradients[index % gradients.length];

  const getIngredientMatchColor = (match: number) => {
    if (match >= 80) return 'text-green-400';
    if (match >= 60) return 'text-amber-400';
    if (match >= 40) return 'text-orange-400';
    return 'text-red-400';
  };

  const getHangoverRiskColor = (risk: number) => {
    if (risk <= 3) return 'text-green-400';
    if (risk <= 6) return 'text-amber-400';
    return 'text-red-400';
  };

  return (
    <>
      <Card
        onClick={() => setIsOpen(true)}
        className="group relative overflow-hidden bg-white/5 backdrop-blur-xl border-white/10 hover:border-white/20 transition-all duration-500 cursor-pointer hover:scale-[1.02] hover:shadow-2xl hover:shadow-black/20"
      >
        {/* Glass effect overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        {/* Glow effect */}
        <div className={`absolute inset-0 bg-gradient-to-br ${gradient} opacity-50 group-hover:opacity-70 transition-opacity duration-500`} />
        
        {/* Content */}
        <div className="relative p-5">
          {/* Header with match score */}
          <div className="flex items-start justify-between mb-3">
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-xl font-bold text-white group-hover:text-amber-400 transition-colors duration-300">
                  {cocktail.name}
                </h3>
                <span className="text-xs text-white/40 font-light">{cocktail.nameEn}</span>
              </div>
              <p className="text-sm text-white/60 line-clamp-2">{cocktail.description}</p>
            </div>
            
            {/* Match Score */}
            <div className="flex flex-col items-center ml-3">
              <div className={`text-2xl font-bold ${getIngredientMatchColor(cocktail.ingredientMatch)}`}>
                {cocktail.ingredientMatch}%
              </div>
              <span className="text-[10px] text-white/40 uppercase tracking-wider">совпадение</span>
            </div>
          </div>

          {/* Stats row */}
          <div className="grid grid-cols-4 gap-2 mb-4">
            <div className="text-center">
              <Star className="w-4 h-4 mx-auto mb-1 text-amber-400" />
              <span className="text-xs text-white/70">{cocktail.popularity}%</span>
            </div>
            <div className="text-center">
              <Globe className="w-4 h-4 mx-auto mb-1 text-cyan-400" />
              <span className="text-xs text-white/70">{cocktail.exoticIndex}/5</span>
            </div>
            <div className="text-center">
              <Clock className="w-4 h-4 mx-auto mb-1 text-blue-400" />
              <span className="text-xs text-white/70">{difficultyLabels[cocktail.difficulty - 1].split(' ')[0]}</span>
            </div>
            <div className="text-center">
              <HeartPulse className={`w-4 h-4 mx-auto mb-1 ${getHangoverRiskColor(cocktail.hangoverRisk)}`} />
              <span className={`text-xs ${getHangoverRiskColor(cocktail.hangoverRisk)}`}>
                {cocktail.hangoverRisk}/10
              </span>
            </div>
          </div>

          {/* Tags */}
          <div className="flex flex-wrap gap-2">
            <Badge className={strengthColors[cocktail.strength] || 'bg-white/10 text-white'}>
              <Flame className="w-3 h-3 mr-1" />
              {cocktail.strength}
            </Badge>
            <Badge variant="outline" className="border-white/20 text-white/70">
              <Droplets className="w-3 h-3 mr-1" />
              {cocktail.glass}
            </Badge>
            {cocktail.ingredientMatch >= 60 && (
              <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                {cocktail.ingredientMatch}% совпадений
              </Badge>
            )}
          </div>

          {/* Arrow indicator */}
          <ChevronRight className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/30 group-hover:text-amber-400 group-hover:translate-x-1 transition-all duration-300" />
        </div>

        {/* Bottom gradient line */}
        <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-gradient-to-r from-amber-500/50 via-orange-500/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </Card>

      {/* Detail Dialog */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl bg-black/95 backdrop-blur-2xl border-white/10 text-white max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl font-bold text-amber-400">
              {cocktail.name}
              <span className="text-white/40 text-lg font-normal ml-2">{cocktail.nameEn}</span>
            </DialogTitle>
          </DialogHeader>

          <div className="space-y-6 mt-4">
            {/* Image placeholder with gradient */}
            <div className={`relative h-48 rounded-xl overflow-hidden bg-gradient-to-br ${gradient}`}>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-6xl opacity-30">🍹</div>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <div className="flex items-center gap-3">
                  <Badge className={strengthColors[cocktail.strength] || 'bg-white/10 text-white'}>
                    <Flame className="w-3 h-3 mr-1" />
                    {cocktail.strength}
                  </Badge>
                  <Badge className="bg-white/10 text-white">
                    {cocktail.glass}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Description */}
            <p className="text-white/80 text-lg">{cocktail.description}</p>

            {/* Ranking factors */}
            <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
              <div className="bg-white/5 rounded-lg p-3 text-center">
                <Star className="w-5 h-5 mx-auto mb-2 text-amber-400" />
                <div className="text-lg font-bold text-amber-400">{cocktail.rankingFactors.popularity}%</div>
                <div className="text-xs text-white/50">Популярность</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3 text-center">
                <Droplets className="w-5 h-5 mx-auto mb-2 text-blue-400" />
                <div className="text-lg font-bold text-blue-400">{cocktail.rankingFactors.taste}%</div>
                <div className="text-xs text-white/50">Вкус</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3 text-center">
                <Clock className="w-5 h-5 mx-auto mb-2 text-green-400" />
                <div className="text-lg font-bold text-green-400">{cocktail.rankingFactors.difficulty}%</div>
                <div className="text-xs text-white/50">Сложность</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3 text-center">
                <Globe className="w-5 h-5 mx-auto mb-2 text-cyan-400" />
                <div className="text-lg font-bold text-cyan-400">{cocktail.rankingFactors.exotic}%</div>
                <div className="text-xs text-white/50">Экзотика</div>
              </div>
              <div className="bg-white/5 rounded-lg p-3 text-center">
                <HeartPulse className={`w-5 h-5 mx-auto mb-2 ${getHangoverRiskColor(cocktail.hangoverRisk)}`} />
                <div className={`text-lg font-bold ${getHangoverRiskColor(cocktail.hangoverRisk)}`}>
                  {cocktail.rankingFactors.hangoverSafety}%
                </div>
                <div className="text-xs text-white/50">Безопасность</div>
              </div>
            </div>

            {/* Ingredients */}
            <div>
              <h4 className="text-lg font-semibold text-amber-400 mb-3">Ингредиенты</h4>
              <div className="flex flex-wrap gap-2">
                {cocktail.ingredients.map((ingredient, index) => {
                  const isMatched = selectedIngredients.some((userIng: string) => 
                    ingredient.toLowerCase().includes(userIng.toLowerCase()) ||
                    userIng.toLowerCase().includes(ingredient.toLowerCase())
                  );
                  return (
                    <Badge
                      key={index}
                      className={`px-3 py-1.5 ${
                        isMatched
                          ? 'bg-green-500/20 text-green-400 border-green-500/30'
                          : 'bg-white/10 text-white/70 border-white/20'
                      }`}
                    >
                      {ingredient}
                      {isMatched && (
                        <span className="ml-1.5 text-green-400">✓</span>
                      )}
                    </Badge>
                  );
                })}
              </div>
            </div>

            {/* Recipe */}
            <div>
              <h4 className="text-lg font-semibold text-amber-400 mb-3">Приготовление</h4>
              <p className="text-white/80 leading-relaxed">{cocktail.recipe}</p>
            </div>

            {/* Garnish */}
            {cocktail.garnish !== 'Нет' && (
              <div>
                <h4 className="text-lg font-semibold text-amber-400 mb-3">Украшение</h4>
                <p className="text-white/80">{cocktail.garnish}</p>
              </div>
            )}

            {/* Taste profile */}
            <div className="bg-white/5 rounded-lg p-4">
              <h4 className="text-sm font-semibold text-white/50 mb-2">Вкусовой профиль</h4>
              <p className="text-white">{cocktail.tasteProfile}</p>
            </div>
          </div>

          <div className="mt-6 flex justify-end">
            <Button 
              onClick={() => setIsOpen(false)}
              className="bg-amber-500 hover:bg-amber-600 text-black font-semibold"
            >
              Закрыть
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
