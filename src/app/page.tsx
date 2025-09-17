'use client';

import { useState, FormEvent, ChangeEvent } from 'react';
import RecipeCard from '@/app/components/RecipeCard';
import ChipInput from '@/app/components/ChipInput';
import { Recipe } from '@/types';

export default function Home() {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [prompt, setPrompt] = useState('');
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    
    if (ingredients.length === 0) {
      setError('Please enter at least one ingredient');
      return;
    }

    setIsLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams({
        ingredients: ingredients.join(','),
        ...(prompt.trim() && { prompt: prompt.trim() }),
      });

      const response = await fetch(`/api/recipes?${params}`);
      
      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData.error || 'Failed to fetch recipes');
      }

      const data = await response.json();
      
      // Ensure we're setting the filtered recipes from the response
      if (data.recipes && Array.isArray(data.recipes)) {
        setRecipes(data.recipes);
      } else if (data.recipes && typeof data.recipes === 'object') {
        // Handle case where recipes is an object instead of an array
        setRecipes([data.recipes]);
      } else {
        setRecipes([]);
      }
    } catch (err) {
      console.error('Error fetching recipes:', err);
      setError(err instanceof Error ? err.message : 'An unknown error occurred');
      setRecipes([]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleIngredientsChange = (chips: string[]) => {
    setIngredients(chips);
    setError(null);
  };

  const handlePromptChange = (e: ChangeEvent<HTMLTextAreaElement>) => {
    setPrompt(e.target.value);
    setError(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8 sm:mb-12">
            <div className="backdrop-blur-md bg-white/10 rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl mb-8">
              <h1 className="text-3xl sm:text-4xl lg:text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-white via-blue-200 to-purple-200 leading-tight">
                Smart Recipe Finder
              </h1>
              <p className="mt-3 max-w-md mx-auto text-sm sm:text-base lg:text-xl text-gray-200 sm:max-w-3xl leading-relaxed">
                Find the perfect recipe based on your ingredients, mood, and dietary preferences
              </p>
            </div>
          </div>

          {/* Main Content */}
          <div className="max-w-4xl mx-auto">
            {/* Search Form */}
            <div className="backdrop-blur-lg bg-white/10 rounded-3xl p-6 sm:p-8 lg:p-10 border border-white/20 shadow-2xl mb-8">
              <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
                <div className="space-y-4">
                  <label htmlFor="ingredients" className="block text-sm sm:text-base font-semibold text-white">
                    What ingredients do you have? *
                  </label>
                  <ChipInput
                    value={ingredients}
                    onChange={handleIngredientsChange}
                    placeholder="Type an ingredient and press Enter or select from suggestions"
                    disabled={isLoading}
                  />
                  <p className="text-xs sm:text-sm text-gray-300">
                    Separate multiple ingredients with commas
                  </p>
                </div>

                <div className="space-y-4">
                  <label htmlFor="prompt" className="block text-sm sm:text-base font-semibold text-white">
                    Any preferences or constraints? (optional)
                  </label>
                  <div className="relative group">
                    <textarea
                      id="prompt"
                      rows={4}
                      value={prompt}
                      onChange={handlePromptChange}
                      placeholder="e.g., I'm in the mood for something spicy and quick, no dairy"
                      className="block w-full px-4 py-3 sm:px-6 sm:py-4 backdrop-blur-md bg-white/20 border border-white/30 rounded-2xl shadow-lg focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400/50 text-white placeholder-gray-300 resize-none transition-all duration-300 group-hover:bg-white/25 text-sm sm:text-base"
                      disabled={isLoading}
                    />
                    <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-blue-400/20 to-purple-400/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </div>
                  <p className="text-xs sm:text-sm text-gray-300">
                    Tell us about your mood, dietary restrictions, or time constraints
                  </p>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isLoading}
                    className={`w-full group relative overflow-hidden py-3 sm:py-4 px-6 sm:px-8 backdrop-blur-md bg-gradient-to-r from-blue-500/80 to-purple-600/80 hover:from-blue-600/90 hover:to-purple-700/90 border border-white/30 rounded-2xl shadow-lg text-sm sm:text-base font-semibold text-white transition-all duration-300 transform hover:scale-[1.02] active:scale-[0.98] ${isLoading ? 'opacity-70 cursor-not-allowed hover:scale-100' : ''}`}
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <div className="relative flex items-center justify-center space-x-2">
                      {isLoading && (
                        <div className="animate-spin rounded-full h-4 w-4 sm:h-5 sm:w-5 border-b-2 border-white"></div>
                      )}
                      <span>{isLoading ? 'Finding recipes...' : 'Find Recipes'}</span>
                    </div>
                  </button>
                </div>
              </form>
            </div>

            {/* Error Message */}
            {error && (
              <div className="mb-8">
                <div className="backdrop-blur-lg bg-red-500/20 border border-red-400/30 rounded-2xl p-4 sm:p-6 shadow-lg">
                  <div className="flex items-start space-x-3">
                    <div className="flex-shrink-0">
                      <svg className="h-5 w-5 sm:h-6 sm:w-6 text-red-300" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
                      </svg>
                    </div>
                    <p className="text-sm sm:text-base text-red-100 font-medium">{error}</p>
                  </div>
                </div>
              </div>
            )}

            {/* Loading State */}
            {isLoading && (
              <div className="text-center py-12">
                <div className="backdrop-blur-lg bg-white/10 rounded-3xl p-8 border border-white/20 shadow-2xl inline-block">
                  <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
                  <p className="text-white text-lg font-medium">Searching for perfect recipes...</p>
                </div>
              </div>
            )}

            {/* Recipes Results */}
            {!isLoading && recipes.length > 0 && (
              <div>
                <div className="backdrop-blur-lg bg-white/10 rounded-3xl p-6 sm:p-8 border border-white/20 shadow-2xl mb-8">
                  <h2 className="text-2xl sm:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200 text-center">
                    {recipes.length} {recipes.length === 1 ? 'Recipe' : 'Recipes'} Found
                  </h2>
                </div>
                <div className="grid gap-4 sm:gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                  {recipes.map((recipe) => (
                    <div key={recipe.id} className="transform hover:scale-105 transition-transform duration-300">
                      <RecipeCard
                        id={recipe.id}
                        name={recipe.name}
                        image={recipe.image}
                        matchReason={recipe.match_reason}
                      />
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* No Results State */}
            {!isLoading && recipes.length === 0 && ingredients && !error && (
              <div className="text-center py-12">
                <div className="backdrop-blur-lg bg-white/10 rounded-3xl p-8 sm:p-12 border border-white/20 shadow-2xl">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 mx-auto mb-6 backdrop-blur-md bg-white/20 rounded-full flex items-center justify-center border border-white/30">
                    <svg
                      className="w-8 h-8 sm:w-10 sm:h-10 text-gray-300"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                      />
                    </svg>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">No recipes found</h3>
                  <p className="text-sm sm:text-base text-gray-300 max-w-md mx-auto leading-relaxed">
                    Try adjusting your search or using different ingredients. Our AI is always learning new recipes!
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      <style jsx>{`
        .animation-delay-2000 {
          animation-delay: 2s;
        }
        .animation-delay-4000 {
          animation-delay: 4s;
        }
      `}</style>
    </div>
  );
}