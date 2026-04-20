import { Clock, Users, Flame } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { type Recipe, categoryInfo } from "@/data/recipes";
import { motion } from "framer-motion";

interface RecipeCardProps {
  recipe: Recipe;
  onClick: (recipe: Recipe) => void;
  index?: number;
}

export default function RecipeCard({ recipe, onClick, index = 0 }: RecipeCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08, duration: 0.4 }}
    >
      <Card
        className="group cursor-pointer overflow-hidden transition-all hover:shadow-lg hover:-translate-y-1"
        onClick={() => onClick(recipe)}
      >
        <div className="relative h-48 overflow-hidden">
          {recipe.image ? (
            <img
              src={recipe.image}
              alt={recipe.name}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              loading="lazy"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-primary/20 to-accent/30 flex items-center justify-center">
              <span className="text-5xl">🍽️</span>
            </div>
          )}
          <div className="absolute bottom-2 left-2 flex flex-wrap gap-1">
            {recipe.categories.map((cat) => (
              <Badge key={cat} variant="secondary" className="text-xs backdrop-blur-sm bg-background/80">
                {categoryInfo[cat].emoji} {categoryInfo[cat].label}
              </Badge>
            ))}
          </div>
        </div>
        <CardContent className="p-4">
          <h3 className="font-display text-lg font-semibold leading-tight">{recipe.name}</h3>
          <p className="mt-1 text-sm text-muted-foreground line-clamp-2">{recipe.description}</p>
          <div className="mt-3 flex items-center gap-4 text-xs text-muted-foreground">
            <span className="flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" /> {recipe.time}
            </span>
            <span className="flex items-center gap-1">
              <Users className="h-3.5 w-3.5" /> {recipe.servings} porc.
            </span>
            <span className="flex items-center gap-1">
              <Flame className="h-3.5 w-3.5" /> {recipe.difficulty}
            </span>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}