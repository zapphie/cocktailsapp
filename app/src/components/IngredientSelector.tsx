import { useState, useRef, useEffect } from 'react';
import { X, Plus, Search, Droplets } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import ingredientsData from '@/data/ingredients.json';

interface IngredientSelectorProps {
  selectedIngredients: string[];
  onIngredientsChange: (ingredients: string[]) => void;
  maxIngredients?: number;
}

export function IngredientSelector({
  selectedIngredients,
  onIngredientsChange,
  maxIngredients = 10
}: IngredientSelectorProps) {
  const [inputValue, setInputValue] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [filteredSuggestions, setFilteredSuggestions] = useState<string[]>([]);
  const [highlightedIndex, setHighlightedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  // Filter suggestions based on input
  useEffect(() => {
    if (inputValue.length > 0) {
      const filtered = ingredientsData
        .filter(ingredient => 
          ingredient.toLowerCase().includes(inputValue.toLowerCase()) &&
          !selectedIngredients.includes(ingredient)
        )
        .slice(0, 8);
      setFilteredSuggestions(filtered);
      setShowSuggestions(filtered.length > 0);
      setHighlightedIndex(-1);
    } else {
      setShowSuggestions(false);
    }
  }, [inputValue, selectedIngredients]);

  // Handle click outside
  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (containerRef.current && !containerRef.current.contains(event.target as Node)) {
        setShowSuggestions(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const addIngredient = (ingredient: string) => {
    if (selectedIngredients.length < maxIngredients && !selectedIngredients.includes(ingredient)) {
      onIngredientsChange([...selectedIngredients, ingredient]);
    }
    setInputValue('');
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  const removeIngredient = (ingredient: string) => {
    onIngredientsChange(selectedIngredients.filter(i => i !== ingredient));
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (showSuggestions) {
      if (e.key === 'ArrowDown') {
        e.preventDefault();
        setHighlightedIndex(prev => 
          prev < filteredSuggestions.length - 1 ? prev + 1 : prev
        );
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setHighlightedIndex(prev => prev > -1 ? prev - 1 : -1);
      } else if (e.key === 'Enter') {
        e.preventDefault();
        if (highlightedIndex >= 0 && filteredSuggestions[highlightedIndex]) {
          addIngredient(filteredSuggestions[highlightedIndex]);
        } else if (inputValue.trim() && !filteredSuggestions.length) {
          // Allow custom ingredient
          addIngredient(inputValue.trim());
        }
      } else if (e.key === 'Escape') {
        setShowSuggestions(false);
      }
    } else if (e.key === 'Enter' && inputValue.trim()) {
      e.preventDefault();
      addIngredient(inputValue.trim());
    }
  };

  const canAddMore = selectedIngredients.length < maxIngredients;

  return (
    <div ref={containerRef} className="relative w-full">
      {/* Header with count */}
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <Droplets className="w-5 h-5 text-amber-400" />
          <h3 className="text-lg font-semibold text-white">Ингредиенты</h3>
        </div>
        <Badge 
          variant="secondary" 
          className={`transition-all duration-300 ${
            selectedIngredients.length >= maxIngredients 
              ? 'bg-red-500/20 text-red-400' 
              : 'bg-white/10 text-white/70'
          }`}
        >
          {selectedIngredients.length}/{maxIngredients}
        </Badge>
      </div>

      {/* Selected ingredients tags */}
      <div className="flex flex-wrap gap-2 mb-4 min-h-[40px]">
        {selectedIngredients.map((ingredient, index) => (
          <Badge
            key={index}
            variant="outline"
            className="bg-white/5 backdrop-blur-sm border-white/20 text-white px-3 py-1.5 hover:bg-white/10 transition-all duration-200 group"
          >
            <span className="text-sm">{ingredient}</span>
            <button
              onClick={() => removeIngredient(ingredient)}
              className="ml-2 text-white/50 hover:text-white transition-colors"
            >
              <X className="w-3 h-3" />
            </button>
          </Badge>
        ))}
        
        {selectedIngredients.length === 0 && (
          <span className="text-white/40 text-sm italic">
            Добавьте ингредиенты для поиска коктейлей
          </span>
        )}
      </div>

      {/* Input with suggestions */}
      {canAddMore && (
        <div className="relative">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-white/40" />
            <Input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyDown}
              onFocus={() => inputValue && setShowSuggestions(true)}
              placeholder="Начните вводить ингредиент..."
              className="pl-10 bg-white/5 backdrop-blur-sm border-white/20 text-white placeholder:text-white/40 focus:border-amber-400/50 focus:ring-amber-400/20 transition-all duration-300"
            />
          </div>

          {/* Suggestions dropdown */}
          {showSuggestions && filteredSuggestions.length > 0 && (
            <div className="absolute top-full left-0 right-0 mt-2 bg-black/80 backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
              <ul className="py-2">
                {filteredSuggestions.map((suggestion, index) => (
                  <li
                    key={suggestion}
                    onClick={() => addIngredient(suggestion)}
                    className={`px-4 py-2.5 cursor-pointer transition-all duration-150 flex items-center justify-between ${
                      index === highlightedIndex
                        ? 'bg-amber-500/20 text-amber-400'
                        : 'text-white/80 hover:bg-white/10 hover:text-white'
                    }`}
                  >
                    <span className="text-sm">{suggestion}</span>
                    <Plus className="w-4 h-4 opacity-50" />
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Max ingredients message */}
      {!canAddMore && (
        <div className="mt-3 p-3 bg-amber-500/10 border border-amber-500/20 rounded-lg">
          <p className="text-amber-400 text-sm text-center">
            Достигнут лимит ингредиентов ({maxIngredients})
          </p>
        </div>
      )}
    </div>
  );
}
