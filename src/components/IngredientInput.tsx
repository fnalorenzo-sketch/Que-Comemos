import { useState } from "react";
import { Plus, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const suggestions = [
  "tomate", "cebolla", "ajo", "papa", "zanahoria", "huevos", "arroz",
  "pollo", "carne de vaca", "carne picada", "cerdo", "chorizo", "bondiola",
  "jamón cocido", "queso muzzarella", "queso fresco", "queso de rallar",
  "queso crema", "leche", "crema de leche", "harina", "aceite", "morrón",
  "calabaza", "espinaca", "lentejas", "brócoli", "arvejas", "aceitunas",
  "pan rallado", "manteca", "peceto", "bife de chorizo", "asado de tira",
  "pechuga de pollo", "muslo de pollo", "costilla de cerdo", "matambre",
  "mondongo", "salchicha parrillera", "pescado", "atún en lata",
];

interface IngredientInputProps {
  ingredients: string[];
  onChange: (ingredients: string[]) => void;
}

export default function IngredientInput({ ingredients, onChange }: IngredientInputProps) {
  const [value, setValue] = useState("");

  const add = (ingredient: string) => {
    const trimmed = ingredient.trim().toLowerCase();
    if (trimmed && !ingredients.includes(trimmed)) {
      onChange([...ingredients, trimmed]);
    }
    setValue("");
  };

  const remove = (ingredient: string) => {
    onChange(ingredients.filter((i) => i !== ingredient));
  };

  const filteredSuggestions = value.length > 0
    ? suggestions.filter(
        (s) => !ingredients.some((i) => i.startsWith(s)) && s.includes(value.toLowerCase())
      )
    : [];

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted-foreground">
        Escribí el ingrediente y la cantidad, ejemplo: <span className="font-medium">tomate 2</span>, <span className="font-medium">leche 300ml</span>, <span className="font-medium">pollo 1kg</span>
      </p>
      <div className="flex gap-2">
        <Input
          placeholder="Ej: tomate 2, leche 500ml, pollo 1kg..."
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && add(value)}
          className="flex-1"
        />
        <Button onClick={() => add(value)} size="icon" disabled={!value.trim()}>
          <Plus />
        </Button>
      </div>

      {/* Current ingredients */}
      {ingredients.length > 0 && (
        <div className="flex flex-wrap gap-2">
          {ingredients.map((ing) => (
            <Badge key={ing} variant="secondary" className="gap-1 pr-1 text-sm">
              {ing}
              <button onClick={() => remove(ing)} className="rounded-full p-0.5 hover:bg-muted">
                <X className="h-3 w-3" />
              </button>
            </Badge>
          ))}
        </div>
      )}

      {/* Autocomplete suggestions while typing */}
      {filteredSuggestions.length > 0 && (
        <div className="flex flex-wrap gap-1.5">
          {filteredSuggestions.slice(0, 10).map((s) => (
            <button
              key={s}
              onClick={() => { setValue(s + " "); }}
              className="rounded-full border bg-background px-3 py-1 text-xs transition-colors hover:bg-primary hover:text-primary-foreground"
            >
              + {s}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}