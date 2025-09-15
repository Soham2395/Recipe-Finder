import Image from 'next/image';
import Link from 'next/link';

interface RecipeCardProps {
  id: string;
  name: string;
  image: string;
  matchReason?: string;
}

export default function RecipeCard({ id, name, image, matchReason }: RecipeCardProps) {
  return (
    <div className="group relative h-full flex flex-col backdrop-blur-md bg-white/5 rounded-2xl border border-white/10 hover:border-white/20 shadow-xl hover:shadow-2xl transition-all duration-300 overflow-hidden hover:-translate-y-1">
      {/* Image with gradient overlay */}
      <div className="relative h-48 w-full overflow-hidden">
        <Image
          src={image || '/placeholder-recipe.jpg'}
          alt={name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
        
        {/* Match reason badge */}
        {matchReason && (
          <div className="absolute bottom-3 left-3 right-3 opacity-0 group-hover:opacity-100 translate-y-2 group-hover:translate-y-0 transition-all duration-300">
            <div className="inline-block backdrop-blur-sm bg-black/50 text-white text-xs px-3 py-1.5 rounded-full">
              {matchReason}
            </div>
          </div>
        )}
      </div>
      
      {/* Card content */}
      <div className="flex-1 flex flex-col p-4 sm:p-5">
        <h3 className="text-white font-semibold text-base sm:text-lg mb-2 line-clamp-2 group-hover:text-blue-200 transition-colors" title={name}>
          {name}
        </h3>
        
        {/* Action buttons */}
        <div className="mt-auto pt-3 flex justify-between items-center">
          <Link 
            href={`/recipe/${id}`}
            className="inline-flex items-center space-x-1.5 text-sm font-medium text-blue-300 hover:text-blue-200 transition-colors group-hover:underline"
          >
            <span>View Recipe</span>
            <svg className="w-3.5 h-3.5 transform group-hover:translate-x-0.5 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
          
          <a 
            href={`https://www.themealdb.com/meal.php?c=${id}`} 
            target="_blank" 
            rel="noopener noreferrer"
            className="text-xs text-gray-400 hover:text-white transition-colors flex items-center space-x-1"
            title="View on TheMealDB"
          >
            <span>Source</span>
            <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
            </svg>
          </a>
        </div>
      </div>
    </div>
  );
}
