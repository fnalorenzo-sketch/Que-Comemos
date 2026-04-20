import { useState } from "react";
import { motion } from "framer-motion";
import { Lightbulb, Search as SearchIcon, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import IngredientInput from "@/components/IngredientInput";
import CookingFilters from "@/components/CookingFilters";
import RecipeCard from "@/components/RecipeCard";
import RecipeDetail from "@/components/RecipeDetail";
import { supabase } from "@/integrations/supabase/client";
import type { Recipe, RecipeIngredient, CookingMethod, DietType, Restriction } from "@/data/recipes";
import { useToast } from "@/hooks/use-toast";

interface AIRecipe {
  name: string;
  description: string;
  time: string;
  difficulty: "Fácil" | "Media" | "Difícil";
  servings: number;
  ingredients: RecipeIngredient[];
  steps: string[];
  categories: ("vegetariano" | "vegano" | "celiaco" | "diabetico")[];
  cookingMethods: CookingMethod[];
  nutritionalInfo: { calories: number; protein: string; carbs: string; fat: string };
  extraIngredients?: string[];
}

export default function SearchPage() {
  const [ingredients, setIngredients] = useState<string[]>([]);
  const [cookingMethod, setCookingMethod] = useState<CookingMethod | "">("");
  const [dietType, setDietType] = useState<DietType | "todos">("todos");
  const [restrictions, setRestrictions] = useState<Restriction[]>(["ninguna"]);
  const [recipes, setRecipes] = useState<Recipe[]>([]);
  const [tips, setTips] = useState<string[]>([]);
  const [loading, setLoading] = useState(false);
  const [searched, setSearched] = useState(false);
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const { toast } = useToast();

  const searchRecipes = async () => {
    if (ingredients.length === 0) return;
    setLoading(true);
    setSearched(true);
    setRecipes([]);
    setTips([]);

    try {
      const { data, error } = await supabase.functions.invoke("generate-recipes", {
        body: { ingredients, cookingMethod, dietType, restrictions },
      });

      if (error) {
        console.error("Error calling generate-recipes:", error);
        toast({ title: "Error", description: "No se pudieron generar recetas. Intentá de nuevo.", variant: "destructive" });
        return;
      }

      if (data?.error) {
        toast({ title: "Error", description: data.error, variant: "destructive" });
        return;
      }

      if (data?.recipes) {
        const mapped: Recipe[] = data.recipes.map((r: AIRecipe, i: number) => ({
          id: `ai-${Date.now()}-${i}`,
          name: r.name,
          description: r.description + (r.extraIngredients?.length ? ` 💡 Extra: ${r.extraIngredients.join(", ")}` : ""),
          image: "",
          time: r.time,
          difficulty: r.difficulty,
          servings: r.servings,
          ingredients: r.ingredients,
          steps: r.steps,
          categories: r.categories,
          cookingMethods: r.cookingMethods,
          nutritionalInfo: r.nutritionalInfo,
        }));
        setRecipes(mapped);
      }

      if (data?.tips) {
        setTips(data.tips);
      }
    } catch (err) {
      console.error("Search error:", err);
      toast({ title: "Error", description: "Error de conexión. Intentá de nuevo.", variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mx-auto max-w-2xl text-center mb-6">
        <h1 className="font-display text-2xl font-bold md:text-4xl">
          ¿Qué ingredientes tenés?
        </h1>
        <p className="mt-2 text-sm text-muted-foreground md:text-base">
          Escribí lo que tenés disponible y te sugerimos recetas reales
        </p>
      </div>

      <div className="mx-auto max-w-2xl space-y-6">
        <div className="rounded-xl border bg-card p-4 md:p-6">
          <h2 className="font-display text-base md:text-lg font-semibold mb-3">
            1. Tus ingredientes
          </h2>
          <IngredientInput ingredients={ingredients} onChange={setIngredients} />
        </div>

        <div className="rounded-xl border bg-card p-4 md:p-6">
          <h2 className="font-display text-base md:text-lg font-semibold mb-3">
            2. Preferencias de cocina
          </h2>
          <CookingFilters
            cookingMethod={cookingMethod}
            setCookingMethod={setCookingMethod}
            dietType={dietType}
            setDietType={setDietType}
            restrictions={restrictions}
            setRestrictions={setRestrictions}
          />
        </div>

        <Button
          size="lg"
          className="w-full gap-2 text-base"
          onClick={searchRecipes}
          disabled={ingredients.length === 0 || loading}
        >
          {loading ? (
            <><Loader2 className="h-5 w-5 animate-spin" /> Buscando recetas...</>
          ) : (
            <><SearchIcon className="h-5 w-5" /> Buscar recetas</>
          )}
        </Button>
      </div>

      {searched && !loading && (
        <div className="mt-10">
          {recipes.length > 0 ? (
            <>
              <h2 className="font-display text-xl md:text-2xl font-bold text-center mb-6">
                🎉 Encontramos {recipes.length} receta{recipes.length !== 1 && "s"} para vos
              </h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 max-w-5xl mx-auto">
                {recipes.map((recipe, i) => (
                  <RecipeCard key={recipe.id} recipe={recipe} onClick={setSelectedRecipe} index={i} />
                ))}
              </div>

              {tips.length > 0 && (
                <div className="mt-8 mx-auto max-w-2xl space-y-3">
                  <h3 className="font-display text-lg font-semibold text-center mb-3">
                    💡 Tips del chef
                  </h3>
                  {tips.map((tip, i) => (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.15 }}
                      className="flex items-start gap-3 rounded-lg border bg-accent/20 p-3 text-left text-sm"
                    >
                      <Lightbulb className="h-5 w-5 text-primary flex-shrink-0 mt-0.5" />
                      {tip}
                    </motion.div>
                  ))}
                </div>
              )}
            </>
          ) : (
            <div className="mx-auto max-w-lg text-center">
              <h2 className="font-display text-xl font-bold mb-4">
                No se encontraron recetas 😕
              </h2>
              <p className="text-muted-foreground">
                Probá agregar más ingredientes o cambiar los filtros para encontrar recetas.
              </p>
            </div>
          )}
        </div>
      )}

      {selectedRecipe && (
        <RecipeDetail recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}
    </div>
  );
}