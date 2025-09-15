import OpenAI from 'openai';
import { MealDBMeal } from '@/types';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

export async function analyzeRecipesWithAI(params: {
  userPrompt: string;
  recipes: MealDBMeal[];
}): Promise<{
  recipes: Array<{
    name: string;
    id: string;
    image: string;
    match_reason: string;
  }>;
}> {
  if (!params.recipes.length) {
    return { recipes: [] };
  }

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4',
      messages: [
        {
          role: 'system',
          content: `You are a recipe assistant. Filter and rank the provided recipes based on the user's request. 
          Never invent new recipes - only use the ones provided. 
          Return a JSON object with a 'recipes' array containing objects with 'name', 'id', 'image', and 'match_reason' fields.
          The 'match_reason' should be a short explanation of why each recipe matches the user's request.`,
        },
        {
          role: 'user',
          content: `User request: ${params.userPrompt}
          
          Available recipes (format: id - name):
          ${params.recipes
            .map((recipe) => `${recipe.idMeal} - ${recipe.strMeal}`)
            .join('\n')}`,
        },
      ],
      response_format: { type: 'json_object' },
      temperature: 0.3,
    });

    const content = completion.choices[0]?.message?.content;
    if (!content) {
      throw new Error('No content in AI response');
    }

    const result = JSON.parse(content);
    
    // Ensure the response has the expected format
    if (!result.recipes || !Array.isArray(result.recipes)) {
      throw new Error('Invalid response format from AI');
    }

    return result;
  } catch (error) {
    console.error('Error analyzing recipes with AI:', error);
    // Fallback to returning the original recipes without AI analysis
    return {
      recipes: params.recipes.map((recipe) => ({
        id: recipe.idMeal,
        name: recipe.strMeal,
        image: recipe.strMealThumb,
        match_reason: 'Recipe matches your ingredients',
      })),
    };
  }
}
