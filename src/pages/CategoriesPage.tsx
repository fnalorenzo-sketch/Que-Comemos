import { useState, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import RecipeCard from "@/components/RecipeCard";
import RecipeDetail from "@/components/RecipeDetail";
import { sampleRecipes, categoryInfo, type Recipe, type Category } from "@/data/recipes";

const categories: Category[] = ["vegetariano", "vegano", "celiaco", "diabetico"];

export default function CategoriesPage() {
  const [searchParams] = useSearchParams();
  const initialCat = (searchParams.get("cat") as Category) || "vegetariano";
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);

  const recipesByCategory = useMemo(() => {
    const map: Record<Category, Recipe[]> = {
      vegetariano: [],
      vegano: [],
      celiaco: [],
      diabetico: [],
    };
    sampleRecipes.forEach((r) => {
      r.categories.forEach((c) => {
        if (map[c]) map[c].push(r);
      });
    });
    return map;
  }, []);

  return (
    <div className="container mx-auto px-4 py-10">
      <h1 className="font-display text-3xl font-bold text-center md:text-4xl">
        Recetas por categoría
      </h1>
      <p className="text-center text-muted-foreground mt-2 mb-8">
        Encontrá recetas aptas para tu dieta
      </p>

      <Tabs defaultValue={initialCat} className="mx-auto max-w-5xl">
        <TabsList className="grid w-full grid-cols-2 md:grid-cols-4 h-auto">
          {categories.map((cat) => (
            <TabsTrigger key={cat} value={cat} className="gap-1 text-xs md:text-sm py-2">
              {categoryInfo[cat].emoji} {categoryInfo[cat].label}
            </TabsTrigger>
          ))}
        </TabsList>

        {categories.map((cat) => (
          <TabsContent key={cat} value={cat} className="mt-6">
            <div className="mb-6 rounded-lg bg-muted/50 p-4 text-center">
              <p className="text-sm text-muted-foreground">{categoryInfo[cat].description}</p>
            </div>
            {recipesByCategory[cat].length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {recipesByCategory[cat].map((recipe, i) => (
                  <RecipeCard key={recipe.id} recipe={recipe} onClick={setSelectedRecipe} index={i} />
                ))}
              </div>
            ) : (
              <p className="text-center text-muted-foreground py-12">
                Próximamente más recetas en esta categoría.
              </p>
            )}
          </TabsContent>
        ))}
      </Tabs>

      {selectedRecipe && (
        <RecipeDetail recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}
    </div>
  );
}