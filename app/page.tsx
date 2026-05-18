import { RecipeCarousel } from "@/components/recipe-carousel";
import { recipes } from "@/mock/recipe-data";

export default function Home() {
  return (
    <main>
      <RecipeCarousel recipes={recipes} />
    </main>
  );
}
