import { GoogleGenerativeAI } from '@google/generative-ai';
import { MealDBMeal } from '@/types';

if (!process.env.NEXT_PUBLIC_GEMINI_API_KEY) {
  console.error('Missing NEXT_PUBLIC_GEMINI_API_KEY environment variable');
}

const genAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || '');

// Using the stable version of Gemini 2.5 Flash
const model = genAI.getGenerativeModel({
  model: 'gemini-2.5-flash',
  generationConfig: {
    temperature: 0.3,
    topP: 0.8,
    topK: 40,
    maxOutputTokens: 2000,
  },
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
    console.log(
      'Gemini API Key:',
      process.env.NEXT_PUBLIC_GEMINI_API_KEY ? 'Key exists' : 'Key is missing'
    );
    console.log(
      'Sending request to Gemini with recipes:',
      params.recipes.map((r) => r.strMeal)
    );

    const startTime = Date.now();

    // Dynamic prompt: let Gemini filter/rank based on ANY user prompt
    const prompt = `
You are a recipe assistant. 

Instructions:
1. Filter the provided recipes based ONLY on the user's request.
2. Never invent or add recipes that are not in the provided list.
3. Rank the filtered recipes from best to least relevant.
4. Respond ONLY with a JSON object containing:
   - 'recipes': an array of objects, each with:
     - 'id' (recipe ID)
     - 'name' (recipe name)
     - 'image' (image URL if available)
     - 'match_reason' (short explanation why it matches)

User request: ${params.userPrompt}

Available recipes:
${params.recipes
  .map(
    (recipe) =>
      `id: ${recipe.idMeal}, name: ${recipe.strMeal}, image: ${recipe.strMealThumb}`
  )
  .join('\n')}
`;

    const result = await model.generateContent(prompt);
    const response = await result.response;
    const text = await response.text();

    const endTime = Date.now();
    console.log(`Gemini API call took ${endTime - startTime}ms`);
    console.log('Raw Gemini response:', text);

    if (!text) {
      throw new Error('No content in AI response');
    }

    // Extract JSON if wrapped in markdown code blocks
    let jsonString = text;
    const jsonMatch = text.match(/```(?:json)?\n([\s\S]*?)\n```/);
    if (jsonMatch && jsonMatch[1]) {
      jsonString = jsonMatch[1];
    }

    jsonString = jsonString.trim();

    let resultObj;
    try {
      resultObj = JSON.parse(jsonString);

      // Handle case where response is an array
      if (Array.isArray(resultObj)) {
        const validResponse = resultObj.find(
          (item: any) => item.recipes && Array.isArray(item.recipes)
        );
        if (validResponse) {
          resultObj = validResponse;
        }
      }
    } catch (e) {
      console.error('Error parsing JSON response:', e);
      throw new Error('Invalid JSON response from AI');
    }

    console.log('Parsed result:', resultObj);

    if (!resultObj.recipes || !Array.isArray(resultObj.recipes)) {
      throw new Error('Invalid response format from AI');
    }

    return resultObj;
  } catch (error: any) {
    console.error('Error analyzing recipes with Gemini:');
    console.error('Error name:', error.name);
    console.error('Error message:', error.message);

    if (error.response) {
      console.error('Error response status:', error.response.status);
      console.error('Error response data:', error.response.data);
    }

    // Fallback: return original recipes unchanged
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
