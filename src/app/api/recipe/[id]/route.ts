import { NextResponse } from 'next/server';
import { fetchRecipeDetails } from '@/lib/themealdb';

export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const meal = await fetchRecipeDetails(params.id);
    
    if (!meal) {
      return NextResponse.json(
        { error: 'Recipe not found' },
        { status: 404 }
      );
    }

    return NextResponse.json(meal);
  } catch (error) {
    console.error('Error fetching recipe details:', error);
    return NextResponse.json(
      { error: 'Failed to fetch recipe details' },
      { status: 500 }
    );
  }
}
