'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';

interface MealDetails {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
  strInstructions: string;
  strArea?: string;
  strCategory?: string;
  strYoutube?: string;
  [key: string]: any; // For dynamic ingredient properties
}

export default function RecipeDetailsPage() {
  const params = useParams();
  const router = useRouter();
  const [meal, setMeal] = useState<MealDetails | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchMeal = async () => {
      try {
        const response = await fetch(`/api/recipe/${params.id}`);
        if (!response.ok) {
          throw new Error('Failed to fetch recipe');
        }
        const data = await response.json();
        setMeal(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
        console.error('Error fetching recipe:', err);
      } finally {
        setIsLoading(false);
      }
    };

    fetchMeal();
  }, [params.id]);

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 flex items-center justify-center p-4">
        <div className="text-center">
          <div className="w-12 h-12 border-4 border-blue-400 border-t-transparent rounded-full animate-spin mx-auto"></div>
          <p className="mt-4 text-white">Loading recipe...</p>
        </div>
      </div>
    );
  }

  if (error || !meal) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        </div>

        <div className="relative z-10 py-12 px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <div className="backdrop-blur-lg bg-white/10 rounded-3xl p-8 sm:p-12 border border-white/20 shadow-2xl">
              <div className="w-20 h-20 mx-auto mb-6 backdrop-blur-md bg-white/20 rounded-full flex items-center justify-center border border-white/30">
                <svg className="w-10 h-10 text-white/70" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 10h.01M15 10h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <h1 className="text-2xl sm:text-3xl font-bold text-white mb-4">Recipe not found</h1>
              <p className="text-gray-300 mb-8">The recipe you're looking for doesn't exist or has been removed.</p>
              <Link 
                href="/" 
                className="inline-flex items-center space-x-2 backdrop-blur-md bg-gradient-to-r from-blue-500/80 to-purple-600/80 hover:from-blue-600/90 hover:to-purple-700/90 border border-white/30 rounded-2xl px-6 py-3 text-white font-semibold transition-all duration-300 hover:scale-105"
              >
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                <span>Back to search</span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Collect ingredients and measures
  const ingredients: Array<{ ingredient: string; measure: string }> = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const meas = meal[`strMeasure${i}`];
    if (ing && ing.trim()) {
      ingredients.push({ ingredient: ing, measure: meas || '' });
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-2000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-blue-300 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse animation-delay-4000"></div>
      </div>

      <div className="relative z-10 py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <div className="mb-6 sm:mb-8">
            <Link 
              href="/" 
              className="inline-flex items-center space-x-2 backdrop-blur-md bg-white/10 hover:bg-white/20 border border-white/30 rounded-2xl px-4 py-2 sm:px-6 sm:py-3 text-white font-medium transition-all duration-300 hover:scale-105"
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
              </svg>
              <span className="text-sm sm:text-base">Back to search</span>
            </Link>
          </div>

          {/* Main Content Card */}
          <div className="backdrop-blur-lg bg-white/10 rounded-3xl border border-white/20 shadow-2xl overflow-hidden">
            {/* Hero Section */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-0">
              {/* Image */}
              <div className="relative h-64 sm:h-80 lg:h-96">
                <div className="absolute inset-0 backdrop-blur-sm bg-white/5 rounded-t-3xl lg:rounded-l-3xl lg:rounded-tr-none">
                  <Image
                    src={meal.strMealThumb}
                    alt={meal.strMeal}
                    fill
                    className="object-cover rounded-t-3xl lg:rounded-l-3xl lg:rounded-tr-none"
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    priority
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent rounded-t-3xl lg:rounded-l-3xl lg:rounded-tr-none"></div>
                </div>
              </div>

              {/* Recipe Info */}
              <div className="p-6 sm:p-8 lg:p-10">
                <h1 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200 mb-4 leading-tight">
                  {meal.strMeal}
                </h1>
                
                {/* Tags */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {meal.strArea && (
                    <span className="backdrop-blur-sm bg-blue-500/30 border border-blue-400/50 text-blue-100 px-3 py-1 rounded-full text-sm font-medium">
                      {meal.strArea}
                    </span>
                  )}
                  {meal.strCategory && (
                    <span className="backdrop-blur-sm bg-purple-500/30 border border-purple-400/50 text-purple-100 px-3 py-1 rounded-full text-sm font-medium">
                      {meal.strCategory}
                    </span>
                  )}
                </div>

                {/* YouTube Link */}
                {meal.strYoutube && (
                  <a
                    href={meal.strYoutube}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center space-x-2 backdrop-blur-md bg-red-500/20 hover:bg-red-500/30 border border-red-400/50 rounded-2xl px-4 py-3 text-red-100 hover:text-white font-medium transition-all duration-300 hover:scale-105 mb-6"
                  >
                    <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
                    </svg>
                    <span>Watch on YouTube</span>
                  </a>
                )}

                {/* Ingredients Section for Desktop */}
                <div className="hidden lg:block">
                  <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-center">
                    <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mr-3 animate-pulse"></div>
                    Ingredients
                  </h2>
                  <div className="backdrop-blur-sm bg-white/10 rounded-2xl p-4 border border-white/20 max-h-64 overflow-y-auto custom-scrollbar">
                    <div className="grid gap-2">
                      {ingredients.map((item, idx) => (
                        <div key={idx} className="flex items-center space-x-2 text-gray-200 hover:text-white transition-colors duration-200">
                          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full flex-shrink-0"></div>
                          <span className="text-sm font-medium">
                            <span className="text-blue-200">{item.measure}</span> {item.ingredient}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Ingredients Section for Mobile/Tablet */}
            <div className="lg:hidden p-6 sm:p-8 border-t border-white/20">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-4 flex items-center">
                <div className="w-2 h-2 bg-gradient-to-r from-blue-400 to-purple-400 rounded-full mr-3 animate-pulse"></div>
                Ingredients
              </h2>
              <div className="backdrop-blur-sm bg-white/10 rounded-2xl p-4 sm:p-6 border border-white/20">
                <div className="grid gap-3 sm:grid-cols-2">
                  {ingredients.map((item, idx) => (
                    <div key={idx} className="flex items-center space-x-2 text-gray-200 hover:text-white transition-colors duration-200">
                      <div className="w-1.5 h-1.5 bg-blue-400 rounded-full flex-shrink-0"></div>
                      <span className="text-sm font-medium">
                        <span className="text-blue-200">{item.measure}</span> {item.ingredient}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Instructions Section */}
            <div className="p-6 sm:p-8 lg:p-10 border-t border-white/20">
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-6 flex items-center">
                <div className="w-2 h-2 bg-gradient-to-r from-green-400 to-blue-400 rounded-full mr-3 animate-pulse"></div>
                Instructions
              </h2>
              <div className="backdrop-blur-sm bg-white/10 rounded-2xl p-6 sm:p-8 border border-white/20">
                <div className="prose prose-invert max-w-none text-gray-200 leading-relaxed whitespace-pre-line text-sm sm:text-base">
                  {meal.strInstructions}
                </div>
              </div>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-6 sm:mt-8 text-center">
            <a
              href={`https://www.themealdb.com/meal.php?c=${params.id}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center space-x-2 text-sm text-gray-400 hover:text-gray-200 transition-colors duration-300"
            >
              <span>Recipe data provided by</span>
              <span className="font-semibold text-blue-300 hover:text-blue-200">TheMealDB</span>
              <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
              </svg>
            </a>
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
        .custom-scrollbar {
          scrollbar-width: thin;
          scrollbar-color: rgba(255, 255, 255, 0.3) transparent;
        }
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.3);
          border-radius: 3px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(255, 255, 255, 0.5);
        }
      `}</style>
    </div>
  );
}