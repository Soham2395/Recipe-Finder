export interface MealDBMeal {
  idMeal: string;
  strMeal: string;
  strMealThumb: string;
}

export interface MealDBResponse {
  meals: MealDBMeal[] | null;
}

export interface Recipe {
  id: string;
  name: string;
  image: string;
  match_reason?: string;
}

export interface RecipeSearchParams {
  ingredients: string[];
  prompt: string;
}

export interface OpenAIParams {
  userPrompt: string;
  recipes: MealDBMeal[];
}
