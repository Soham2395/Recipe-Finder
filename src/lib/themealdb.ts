import { MealDBMeal, MealDBResponse } from '@/types';

const BASE_URL = 'https://www.themealdb.com/api/json/v1/1';

/**
 * Fetches recipes from TheMealDB API based on ingredients
 */
export async function fetchRecipesByIngredients(ingredients: string[]): Promise<MealDBMeal[]> {
  if (!ingredients.length) {
    return [];
  }

  try {
    // For simplicity, we'll use the first ingredient for the initial search
    const ingredient = ingredients[0];
    const response = await fetch(`${BASE_URL}/filter.php?i=${encodeURIComponent(ingredient)}`);
    
    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data: MealDBResponse = await response.json();
    return data.meals || [];
  } catch (error) {
    console.error('Error fetching recipes from TheMealDB:', error);
    return [];
  }
}

/**
 * Fetches recipe details by ID
 */
export async function fetchRecipeDetails(recipeId: string): Promise<any> {
  try {
    const response = await fetch(`${BASE_URL}/lookup.php?i=${recipeId}`);
    
    if (!response.ok) {
      throw new Error(`API request failed with status ${response.status}`);
    }

    const data = await response.json();
    return data.meals?.[0] || null;
  } catch (error) {
    console.error(`Error fetching recipe details for ID ${recipeId}:`, error);
    return null;
  }
}
