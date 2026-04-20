import { Clock, Users, Flame, X, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { type Recipe, categoryInfo } from "@/data/recipes";

interface RecipeDetailProps {
  recipe: Recipe;
  onClose: () => void;
}

export default function RecipeDetail({ recipe, onClose }: RecipeDetailProps) {
  return (
    <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-foreground/40 backdrop-blur-sm sm:p-4">
      <div className="relative max-h-[95vh] sm:max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-t-xl sm:rounded-xl bg-background shadow-2xl">
        <Button
          variant="ghost"
          size="icon"
          className="absolute right-3 top-3 z-10 bg-background/80 backdrop-blur-sm"
          onClick={onClose}
        >
          <X />
        </Button>

        {recipe.image ? (
          <img src={recipe.image} alt={recipe.name} className="h-40 sm:h-56 w-full object-cover rounded-t-xl" />
        ) : (
          <div className="h-40 sm:h-56 w-full bg-gradient-to-br from-primary/20 to-accent/30 flex items-center justify-center rounded-t-xl">
            <span className="text-6xl">🍽️</span>
          </div>
        )}

        <div className="p-4 sm:p-6">
          <div className="flex flex-wrap gap-2 mb-3">
            {recipe.categories.map((cat) => (
              <Badge key={cat} className={categoryInfo[cat].color}>
                {categoryInfo[cat].emoji} {categoryInfo[cat].label}
              </Badge>
            ))}
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-bold">{recipe.name}</h2>
          <p className="mt-1 text-sm text-muted-foreground">{recipe.description}</p>

          <div className="mt-4 flex flex-wrap gap-3 sm:gap-4 text-sm text-muted-foreground">
            <span className="flex items-center gap-1"><Clock className="h-4 w-4" /> {recipe.time}</span>
            <span className="flex items-center gap-1"><Users className="h-4 w-4" /> {recipe.servings} porciones</span>
            <span className="flex items-center gap-1"><Flame className="h-4 w-4" /> {recipe.difficulty}</span>
          </div>

          {/* Nutritional info */}
          <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-2">
            {[
              { label: "Calorías", value: `${recipe.nutritionalInfo.calories} kcal` },
              { label: "Proteínas", value: recipe.nutritionalInfo.protein },
              { label: "Carbos", value: recipe.nutritionalInfo.carbs },
              { label: "Grasas", value: recipe.nutritionalInfo.fat },
            ].map((n) => (
              <div key={n.label} className="rounded-lg bg-muted p-2 text-center">
                <div className="text-xs text-muted-foreground">{n.label}</div>
                <div className="font-semibold text-sm">{n.value}</div>
              </div>
            ))}
          </div>

          {/* Ingredients */}
          <h3 className="mt-6 font-display text-lg font-semibold flex items-center gap-2">
            <Zap className="h-5 w-5 text-primary" /> Ingredientes
          </h3>
          <ul className="mt-2 grid grid-cols-1 sm:grid-cols-2 gap-1">
            {recipe.ingredients.map((ing) => (
              <li key={ing.name} className="flex items-center gap-2 text-sm">
                <span className="h-1.5 w-1.5 rounded-full bg-primary flex-shrink-0" />
                <span><strong>{ing.quantity}</strong> {ing.name}</span>
              </li>
            ))}
          </ul>

          {/* Steps */}
          <h3 className="mt-6 font-display text-lg font-semibold">Preparación</h3>
          <ol className="mt-2 space-y-3">
            {recipe.steps.map((step, i) => (
              <li key={i} className="flex gap-3 text-sm">
                <span className="flex h-6 w-6 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground text-xs font-bold">
                  {i + 1}
                </span>
                <span className="pt-0.5">{step}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}