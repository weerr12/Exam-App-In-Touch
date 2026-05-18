import Image from "next/image";

import type { Recipe } from "@/mock/recipe-data";
import { Card } from "@/components/ui/card";

interface RecipeCardProps {
  recipe: Recipe;
  priority?: boolean;
}

export function RecipeCard({ recipe, priority = false }: RecipeCardProps) {
  return (
    <Card className="group h-full overflow-hidden rounded-[5px] border-0 p-0 shadow-(--recipe-card-shadow) transition duration-300 hover:-translate-y-1 hover:shadow-(--recipe-card-shadow-hover)">
      <div className="relative aspect-[3/4.05] min-h-0 overflow-hidden">
        <Image
          src={recipe.imageUrl}
          alt={recipe.title}
          fill
          priority={priority}
          sizes="(max-width: 640px) 54vw, (max-width: 1024px) 31vw, 220px"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/10 to-transparent" />
        <div className="absolute inset-x-4 bottom-4 text-white">
          <h2 className="hl-14px-700">{recipe.title.toUpperCase()}</h2>
          <span className="mt-1.5 block hl-12px-400">
            {recipe.time} | {recipe.servings}
          </span>
        </div>
      </div>
    </Card>
  );
}
