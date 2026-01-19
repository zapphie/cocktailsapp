import { useState, useEffect } from 'react';
import { 
  Wine,
  Sparkles, 
  Search, 
  Filter, 
  RotateCcw,
  GlassWater as Cocktail
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { IngredientSelector } from '@/components/IngredientSelector';
import { CocktailCard } from '@/components/CocktailCard';
import { AIChatWidget } from '@/components/AIChatWidget';
import { rankCocktails, getPopularCocktails } from '@/utils/ranking';
import type { RankedCocktail } from '@/types';
import './App.css';

function App() {
  const [selectedIngredients, setSelectedIngredients] = useState<string[]>([]);
  const [rankedCocktails, setRankedCocktails] = useState<RankedCocktail[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showPopular, setShowPopular] = useState(true);

  // Rank cocktails when ingredients change
  useEffect(() => {
    if (selectedIngredients.length > 0) {
      setIsLoading(true);
      // Simulate loading for smooth animation
      setTimeout(() => {
        const ranked = rankCocktails(selectedIngredients);
        setRankedCocktails(ranked);
        setShowPopular(false);
        setIsLoading(false);
      }, 300);
    } else {
      setRankedCocktails([]);
      setShowPopular(true);
    }
  }, [selectedIngredients]);

  const handleReset = () => {
    setSelectedIngredients([]);
    setSearchQuery('');
    setShowPopular(true);
  };

  const popularCocktails = getPopularCocktails(6);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black text-white overflow-x-hidden">
      {/* Background effects */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        {/* Gradient orbs */}
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-amber-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-orange-500/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-0 w-64 h-64 bg-rose-500/10 rounded-full blur-3xl" />
        
        {/* Noise texture overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`
        }} />
      </div>

      {/* Header */}
      <header className="relative z-10 sticky top-0 bg-black/50 backdrop-blur-xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-500 flex items-center justify-center shadow-lg shadow-amber-500/25">
                <Cocktail className="w-6 h-6 text-black" />
              </div>
              <div>
                <h1 className="text-xl font-bold bg-gradient-to-r from-amber-400 to-orange-400 bg-clip-text text-transparent">
                  Mixology Master
                </h1>
                <p className="text-xs text-white/50">AI-помощник бармена</p>
              </div>
            </div>
            
            <div className="flex items-center gap-3">
              <Badge variant="outline" className="hidden sm:flex bg-green-500/10 text-green-400 border-green-500/30">
                <span className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
                Онлайн
              </Badge>
            </div>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Hero section */}
        <section className="text-center mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-amber-500/10 border border-amber-500/20 rounded-full mb-6">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-sm text-amber-400">Умный подбор коктейлей</span>
          </div>
          
          <h2 className="text-4xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-white via-amber-200 to-amber-400 bg-clip-text text-transparent">
            Найдите свой идеальный коктейль
          </h2>
          
          <p className="text-white/60 text-lg max-w-2xl mx-auto mb-8">
            Добавьте ингредиенты, которые у вас есть, и наш AI поможет подобрать лучшие коктейли 
            на основе популярности, вкуса, сложности и безопасности
          </p>

          {/* Search bar */}
          <div className="max-w-xl mx-auto relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-white/40" />
            <Input
              type="text"
              placeholder="Или найдите коктейль по названию..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 pr-4 py-6 bg-white/5 backdrop-blur-sm border-white/20 text-white placeholder:text-white/40 focus:border-amber-400/50 focus:ring-amber-400/20 text-lg"
            />
          </div>
        </section>

        {/* Ingredients selector */}
        <section className="mb-12">
          <div className="max-w-2xl mx-auto">
            <IngredientSelector
              selectedIngredients={selectedIngredients}
              onIngredientsChange={setSelectedIngredients}
              maxIngredients={10}
            />
            
            {selectedIngredients.length > 0 && (
              <div className="mt-6 flex justify-center">
                <Button
                  onClick={handleReset}
                  variant="outline"
                  className="border-white/20 text-white/70 hover:bg-white/10 hover:text-white"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Очистить все
                </Button>
              </div>
            )}
          </div>
        </section>

        {/* Results section */}
        <section>
          {/* Section header */}
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-3">
              <Wine className="w-6 h-6 text-amber-400" />
              <h3 className="text-2xl font-bold">
                {showPopular ? 'Популярные коктейли' : 'Рекомендации для вас'}
              </h3>
              {!showPopular && (
                <Badge className="bg-green-500/20 text-green-400 border-green-500/30">
                  {rankedCocktails.length} найдено
                </Badge>
              )}
            </div>
            
            {!showPopular && selectedIngredients.length > 0 && (
              <Badge variant="outline" className="bg-white/10 text-white/70">
                <Filter className="w-3 h-3 mr-1" />
                Отсортировано по совпадению
              </Badge>
            )}
          </div>

          {/* Cocktail grid */}
          {isLoading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {Array.from({ length: 6 }).map((_, i) => (
                <div
                  key={i}
                  className="h-48 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl animate-pulse"
                />
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(showPopular ? popularCocktails : rankedCocktails).map((cocktail, index) => (
                <CocktailCard
                  key={cocktail.id}
                  cocktail={cocktail}
                  index={index}
                  selectedIngredients={selectedIngredients}
                />
              ))}
            </div>
          )}

          {/* Empty state */}
          {!showPopular && rankedCocktails.length === 0 && !isLoading && (
            <div className="text-center py-16">
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-white/5 flex items-center justify-center">
                <Search className="w-10 h-10 text-white/30" />
              </div>
              <h4 className="text-xl font-semibold text-white/80 mb-2">
                Ничего не найдено
              </h4>
              <p className="text-white/50 mb-6">
                Попробуйте добавить другие ингредиенты или уменьшить количество фильтров
              </p>
              <Button
                onClick={handleReset}
                className="bg-amber-500 hover:bg-amber-600 text-black"
              >
                <RotateCcw className="w-4 h-4 mr-2" />
                Начать заново
              </Button>
            </div>
          )}
        </section>

        {/* Features section */}
        <section className="mt-20 py-16 border-t border-white/10">
          <div className="text-center mb-12">
            <h3 className="text-3xl font-bold mb-4">Как это работает</h3>
            <p className="text-white/60 max-w-xl mx-auto">
              Наш алгоритм анализирует коктейли по 5 ключевым параметрам
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
            {[
              {
                icon: '⭐',
                title: 'Популярность',
                description: 'Насколько коктейль известен и любим'
              },
              {
                icon: '👅',
                title: 'Вкус',
                description: 'Соответствие вашим ингредиентам'
              },
              {
                icon: '⚡',
                title: 'Сложность',
                description: 'Лёгкость приготовления'
              },
              {
                icon: '🌍',
                title: 'Экзотика',
                description: 'Уникальность и необычность'
              },
              {
                icon: '🛡️',
                title: 'Безопасность',
                description: 'Минимизация похмелья'
              }
            ].map((feature, index) => (
              <div
                key={index}
                className="text-center p-6 bg-white/5 backdrop-blur-sm border border-white/10 rounded-xl hover:border-amber-500/30 transition-colors duration-300"
              >
                <div className="text-4xl mb-4">{feature.icon}</div>
                <h4 className="font-semibold text-white mb-2">{feature.title}</h4>
                <p className="text-sm text-white/60">{feature.description}</p>
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="relative z-10 border-t border-white/10 py-8 mt-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <Cocktail className="w-6 h-6 text-amber-400" />
              <span className="font-semibold">Mixology Master</span>
            </div>
            <p className="text-white/50 text-sm">
              AI-powered cocktail recommendation system
            </p>
            <div className="flex items-center gap-4 text-sm text-white/50">
              <span>Powered by React + n8n</span>
            </div>
          </div>
        </div>
      </footer>

      {/* AI Chat Widget */}
      <AIChatWidget selectedIngredients={selectedIngredients} />
    </div>
  );
}

export default App;
