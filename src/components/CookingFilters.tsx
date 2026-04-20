import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import type { CookingMethod, DietType, Restriction } from "@/data/recipes";

interface CookingFiltersProps {
  cookingMethod: CookingMethod | "";
  setCookingMethod: (m: CookingMethod | "") => void;
  dietType: DietType | "todos";
  setDietType: (d: DietType | "todos") => void;
  restrictions: Restriction[];
  setRestrictions: (r: Restriction[]) => void;
}

const cookingMethods: { value: CookingMethod; label: string; emoji: string }[] = [
  { value: "horno", label: "Horno", emoji: "🔥" },
  { value: "cocina", label: "Cocina/Hornalla", emoji: "🍳" },
  { value: "sin_coccion", label: "Sin cocción", emoji: "🥗" },
  { value: "microondas", label: "Microondas", emoji: "📡" },
  { value: "parrilla", label: "Parrilla", emoji: "🥩" },
];

const dietTypes: { value: DietType | "todos"; label: string; emoji: string }[] = [
  { value: "todos", label: "Todos", emoji: "🍽️" },
  { value: "vegetariano", label: "Vegetariano", emoji: "🥦" },
  { value: "vegano", label: "Vegano", emoji: "🌱" },
];

const restrictionOptions: { value: Restriction; label: string }[] = [
  { value: "celiaco", label: "Celíaco (sin gluten)" },
  { value: "diabetico", label: "Diabético" },
  { value: "sin_lactosa", label: "Sin lactosa" },
  { value: "ninguna", label: "Sin restricciones" },
];

export default function CookingFilters({
  cookingMethod, setCookingMethod,
  dietType, setDietType,
  restrictions, setRestrictions,
}: CookingFiltersProps) {
  const toggleRestriction = (r: Restriction) => {
    if (r === "ninguna") {
      setRestrictions(["ninguna"]);
      return;
    }
    const without = restrictions.filter((x) => x !== "ninguna");
    if (without.includes(r)) {
      setRestrictions(without.filter((x) => x !== r));
    } else {
      setRestrictions([...without, r]);
    }
  };

  return (
    <div className="space-y-6">
      {/* Cooking method */}
      <div>
        <Label className="font-display text-base font-semibold mb-3 block">
          🍽️ ¿Cómo querés cocinar?
        </Label>
        <div className="flex flex-wrap gap-2">
          {cookingMethods.map((m) => (
            <button
              key={m.value}
              onClick={() => setCookingMethod(cookingMethod === m.value ? "" : m.value)}
              className={`rounded-lg border px-4 py-2 text-sm transition-all ${
                cookingMethod === m.value
                  ? "border-primary bg-primary text-primary-foreground"
                  : "hover:border-primary/50"
              }`}
            >
              {m.emoji} {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Diet type */}
      <div>
        <Label className="font-display text-base font-semibold mb-3 block">
          🥗 Tipo de dieta
        </Label>
        <RadioGroup
          value={dietType}
          onValueChange={(v) => setDietType(v as DietType | "todos")}
          className="flex flex-wrap gap-4"
        >
          {dietTypes.map((d) => (
            <div key={d.value} className="flex items-center gap-2">
              <RadioGroupItem value={d.value} id={`diet-${d.value}`} />
              <Label htmlFor={`diet-${d.value}`} className="cursor-pointer">
                {d.emoji} {d.label}
              </Label>
            </div>
          ))}
        </RadioGroup>
      </div>

      {/* Restrictions */}
      <div>
        <Label className="font-display text-base font-semibold mb-3 block">
          ⚠️ Restricciones alimenticias
        </Label>
        <div className="flex flex-wrap gap-4">
          {restrictionOptions.map((r) => (
            <div key={r.value} className="flex items-center gap-2">
              <Checkbox
                id={`restriction-${r.value}`}
                checked={restrictions.includes(r.value)}
                onCheckedChange={() => toggleRestriction(r.value)}
              />
              <Label htmlFor={`restriction-${r.value}`} className="cursor-pointer text-sm">
                {r.label}
              </Label>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}