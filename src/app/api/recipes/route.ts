import { NextResponse } from 'next/server';
import { z } from 'zod';
import { analyzeRecipesWithAI } from '@/lib/openai';
import { fetchRecipesByIngredients } from '@/lib/themealdb';

const cache = new Map();
const CACHE_TTL = 5 * 60 * 1000;

// Generate a cache key from the request parameters
function generateCacheKey(params: { ingredients: string; prompt?: string }): string {
  return JSON.stringify({
    i: params.ingredients,
    p: params.prompt || '',
  });
}

// Set response headers for caching
function setCacheHeaders() {
  const headers = new Headers();
  headers.set('Cache-Control', 'public, s-maxage=300, stale-while-revalidate=600');
  return headers;
}

// Schema for request validation
const searchParamsSchema = z.object({
  ingredients: z.string(),
  prompt: z.string().optional(),
});

export async function GET(request: Request) {
  // Parse and validate input
  const { searchParams } = new URL(request.url);
  const params = searchParamsSchema.safeParse({
    ingredients: searchParams.get('ingredients') || '',
    prompt: searchParams.get('prompt') || '',
  });

  if (!params.success) {
    return NextResponse.json(
      { error: 'Invalid request parameters' },
      { status: 400, headers: setCacheHeaders() }
    );
  }

  const { ingredients: ingredientsParam, prompt = '' } = params.data;
  const ingredients = ingredientsParam.split(',').map(i => i.trim()).filter(Boolean);

  if (!ingredients.length) {
    return NextResponse.json(
      { error: 'Please provide at least one ingredient' },
      { status: 400, headers: setCacheHeaders() }
    );
  }

  // Check cache
  const cacheKey = generateCacheKey({ ingredients: ingredients.join(','), prompt });
  const cached = cache.get(cacheKey);
  
  if (cached && (Date.now() - cached.timestamp) < CACHE_TTL) {
    return NextResponse.json(cached.data, { 
      headers: setCacheHeaders()
    });
  }

  try {

    // Fetch recipes based on ingredients
    const recipes = await fetchRecipesByIngredients(ingredients);

    if (!recipes.length) {
      const response = {
        recipes: [],
        message: 'No recipes found with the provided ingredients',
      };
      
      // Cache the empty result
      cache.set(cacheKey, {
        data: response,
        timestamp: Date.now()
      });
      
      return NextResponse.json(response, { headers: setCacheHeaders() });
    }
    
    // If no prompt is provided, return the raw results
    if (!prompt) {
      const response = {
        recipes: recipes.map(recipe => ({
          id: recipe.idMeal,
          name: recipe.strMeal,
          image: recipe.strMealThumb,
          match_reason: 'Recipe matches your ingredients',
        })),
      };
      
      console.log('Sending all recipes to client:', response.recipes.map(r => r.name));
      
      // Cache the response
      cache.set(cacheKey, {
        data: response,
        timestamp: Date.now()
      });
      
      return NextResponse.json(response, { headers: setCacheHeaders() });
    }

    // Use AI to analyze and filter recipes based on the prompt
    const analyzedRecipes = await analyzeRecipesWithAI({
      userPrompt: prompt,
      recipes,
    });
    
    console.log('Sending filtered recipes to client:', analyzedRecipes.recipes?.map((r: any) => r.name) || []);
    
    // Cache the AI-analyzed response
    cache.set(cacheKey, {
      data: analyzedRecipes,
      timestamp: Date.now()
    });

    return NextResponse.json(analyzedRecipes, { headers: setCacheHeaders() });
  } catch (error) {
    console.error('Error in recipes API route:', error);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500, headers: setCacheHeaders() }
    );
  }
}
