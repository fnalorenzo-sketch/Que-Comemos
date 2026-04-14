# Código completo - ¿Qué Comemos?

---

## 1. `index.html`

```html
<!doctype html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>¿Qué Comemos? - Recetas inteligentes con lo que tenés</title>
    <meta name="description" content="Descubrí recetas personalizadas con los ingredientes que tenés en casa. Opciones para vegetarianos, veganos, celíacos y diabéticos." />
    <meta name="author" content="QueComemos" />
    <meta property="og:title" content="¿Qué Comemos? - Recetas inteligentes" />
    <meta property="og:description" content="Sugerencias de recetas con lo que tenés. Apto para todas las dietas." />
    <meta property="og:type" content="website" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;600;700;800&family=DM+Sans:wght@300;400;500;600;700&display=swap" rel="stylesheet" />
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

---

## 2. `capacitor.config.ts`

```typescript
import type { CapacitorConfig } from "@capacitor/cli";

const config: CapacitorConfig = {
  appId: "app.lovable.0d96884c4a5e49a48ff34a015030302d",
  appName: "Qué Comemos",
  webDir: "dist",
  server: {
    url: "https://0d96884c-4a5e-49a4-8ff3-4a015030302d.lovableproject.com?forceHideBadge=true",
    cleartext: true,
  },
};

export default config;
```

---

## 3. `src/main.tsx`

```typescript
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
```

---

## 4. `src/App.tsx`

```typescript
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/AppSidebar";
import Footer from "@/components/Footer";
import HomePage from "@/pages/HomePage";
import SearchPage from "@/pages/SearchPage";
import CategoriesPage from "@/pages/CategoriesPage";
import AssistantPage from "@/pages/AssistantPage";
import NotFound from "@/pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <SidebarProvider>
          <div className="min-h-screen flex w-full">
            <AppSidebar />
            <div className="flex-1 flex flex-col min-w-0">
              <header className="sticky top-0 z-40 h-14 flex items-center border-b bg-background/80 backdrop-blur-md px-4">
                <SidebarTrigger className="mr-3" />
                <span className="font-display text-lg font-bold text-foreground md:hidden">
                  ¿Qué Comemos?
                </span>
              </header>
              <main className="flex-1">
                <Routes>
                  <Route path="/" element={<HomePage />} />
                  <Route path="/buscar" element={<SearchPage />} />
                  <Route path="/categorias" element={<CategoriesPage />} />
                  <Route path="/asistente" element={<AssistantPage />} />
                  <Route path="*" element={<NotFound />} />
                </Routes>
              </main>
              <Footer />
            </div>
          </div>
        </SidebarProvider>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
```

---

## 5. `src/index.css`

```css
@tailwind base;
@tailwind components;
@tailwind utilities;

@layer base {
  :root {
    --background: 30 50% 98%;
    --foreground: 20 20% 15%;

    --card: 30 40% 97%;
    --card-foreground: 20 20% 15%;

    --popover: 30 40% 97%;
    --popover-foreground: 20 20% 15%;

    --primary: 15 80% 55%;
    --primary-foreground: 0 0% 100%;

    --secondary: 140 35% 45%;
    --secondary-foreground: 0 0% 100%;

    --muted: 30 20% 92%;
    --muted-foreground: 20 10% 45%;

    --accent: 45 90% 60%;
    --accent-foreground: 20 20% 15%;

    --destructive: 0 84.2% 60.2%;
    --destructive-foreground: 210 40% 98%;

    --border: 30 20% 88%;
    --input: 30 20% 88%;
    --ring: 15 80% 55%;

    --radius: 0.75rem;

    --sidebar-background: 30 30% 96%;
    --sidebar-foreground: 20 20% 15%;
    --sidebar-primary: 15 80% 55%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 30 30% 92%;
    --sidebar-accent-foreground: 20 20% 15%;
    --sidebar-border: 30 20% 88%;
    --sidebar-ring: 15 80% 55%;

    --kitchen-warm: 25 60% 50%;
    --kitchen-herb: 140 35% 45%;
    --kitchen-cream: 40 60% 94%;
    --kitchen-spice: 8 70% 45%;
  }

  .dark {
    --background: 20 20% 8%;
    --foreground: 30 30% 92%;

    --card: 20 18% 12%;
    --card-foreground: 30 30% 92%;

    --popover: 20 18% 12%;
    --popover-foreground: 30 30% 92%;

    --primary: 15 80% 55%;
    --primary-foreground: 0 0% 100%;

    --secondary: 140 30% 35%;
    --secondary-foreground: 0 0% 100%;

    --muted: 20 15% 18%;
    --muted-foreground: 30 15% 60%;

    --accent: 45 80% 50%;
    --accent-foreground: 20 20% 10%;

    --destructive: 0 62.8% 30.6%;
    --destructive-foreground: 210 40% 98%;

    --border: 20 15% 20%;
    --input: 20 15% 20%;
    --ring: 15 80% 55%;

    --sidebar-background: 20 18% 10%;
    --sidebar-foreground: 30 30% 92%;
    --sidebar-primary: 15 80% 55%;
    --sidebar-primary-foreground: 0 0% 100%;
    --sidebar-accent: 20 15% 15%;
    --sidebar-accent-foreground: 30 30% 92%;
    --sidebar-border: 20 15% 20%;
    --sidebar-ring: 15 80% 55%;

    --kitchen-warm: 25 60% 50%;
    --kitchen-herb: 140 30% 40%;
    --kitchen-cream: 40 30% 20%;
    --kitchen-spice: 8 70% 45%;
  }
}

@layer base {
  * {
    @apply border-border;
  }

  body {
    @apply bg-background text-foreground;
    font-family: 'DM Sans', sans-serif;
  }

  h1, h2, h3, h4, h5, h6 {
    font-family: 'Playfair Display', serif;
  }
}
```

---

## 6. `tailwind.config.ts`

```typescript
import type { Config } from "tailwindcss";

export default {
  darkMode: ["class"],
  content: ["./pages/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  prefix: "",
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        display: ["Playfair Display", "serif"],
        sans: ["DM Sans", "sans-serif"],
      },
      colors: {
        border: "hsl(var(--border))",
        input: "hsl(var(--input))",
        ring: "hsl(var(--ring))",
        background: "hsl(var(--background))",
        foreground: "hsl(var(--foreground))",
        primary: {
          DEFAULT: "hsl(var(--primary))",
          foreground: "hsl(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "hsl(var(--secondary))",
          foreground: "hsl(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "hsl(var(--destructive))",
          foreground: "hsl(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "hsl(var(--muted))",
          foreground: "hsl(var(--muted-foreground))",
        },
        accent: {
          DEFAULT: "hsl(var(--accent))",
          foreground: "hsl(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "hsl(var(--popover))",
          foreground: "hsl(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "hsl(var(--card))",
          foreground: "hsl(var(--card-foreground))",
        },
        sidebar: {
          DEFAULT: "hsl(var(--sidebar-background))",
          foreground: "hsl(var(--sidebar-foreground))",
          primary: "hsl(var(--sidebar-primary))",
          "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
          accent: "hsl(var(--sidebar-accent))",
          "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
          border: "hsl(var(--sidebar-border))",
          ring: "hsl(var(--sidebar-ring))",
        },
        kitchen: {
          warm: "hsl(var(--kitchen-warm))",
          herb: "hsl(var(--kitchen-herb))",
          cream: "hsl(var(--kitchen-cream))",
          spice: "hsl(var(--kitchen-spice))",
        },
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "fade-in": {
          from: { opacity: "0", transform: "translateY(10px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.5s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate")],
} satisfies Config;
```

---

## 7. `src/components/AppSidebar.tsx`

```typescript
import { Home, Search, Grid3X3, Sparkles, ChefHat } from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useLocation } from "react-router-dom";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";

const items = [
  { title: "Inicio", url: "/", icon: Home },
  { title: "¿Qué cocino?", url: "/buscar", icon: Search },
  { title: "Categorías", url: "/categorias", icon: Grid3X3 },
  { title: "Asistente IA", url: "/asistente", icon: Sparkles },
];

export function AppSidebar() {
  const { state } = useSidebar();
  const collapsed = state === "collapsed";
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <Sidebar collapsible="icon">
      <SidebarHeader className="p-4">
        <div className="flex items-center gap-2">
          <ChefHat className="h-7 w-7 text-primary flex-shrink-0" />
          {!collapsed && (
            <span className="font-display text-lg font-bold text-foreground">
              ¿Qué Comemos?
            </span>
          )}
        </div>
      </SidebarHeader>

      <SidebarContent>
        <SidebarGroup>
          <SidebarGroupLabel>Menú</SidebarGroupLabel>
          <SidebarGroupContent>
            <SidebarMenu>
              {items.map((item) => (
                <SidebarMenuItem key={item.title}>
                  <SidebarMenuButton asChild isActive={isActive(item.url)}>
                    <NavLink
                      to={item.url}
                      end
                      className="hover:bg-muted/50"
                      activeClassName="bg-muted text-primary font-medium"
                    >
                      <item.icon className="mr-2 h-4 w-4" />
                      {!collapsed && <span>{item.title}</span>}
                    </NavLink>
                  </SidebarMenuButton>
                </SidebarMenuItem>
              ))}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
```

---

## 8. `src/components/NavLink.tsx`

```typescript
import { NavLink as RouterNavLink, NavLinkProps } from "react-router-dom";
import { forwardRef } from "react";
import { cn } from "@/lib/utils";

interface NavLinkCompatProps extends Omit<NavLinkProps, "className"> {
  className?: string;
  activeClassName?: string;
  pendingClassName?: string;
}

const NavLink = forwardRef<HTMLAnchorElement, NavLinkCompatProps>(
  ({ className, activeClassName, pendingClassName, to, ...props }, ref) => {
    return (
      <RouterNavLink
        ref={ref}
        to={to}
        className={({ isActive, isPending }) =>
          cn(className, isActive && activeClassName, isPending && pendingClassName)
        }
        {...props}
      />
    );
  },
);

NavLink.displayName = "NavLink";

export { NavLink };
```

---

## 9. `src/components/Footer.tsx`

```typescript
import { ChefHat, Heart } from "lucide-react";

export default function Footer() {
  return (
    <footer className="border-t bg-muted/30 mt-16">
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-col items-center gap-2 text-center">
          <div className="flex items-center gap-2 text-muted-foreground">
            <ChefHat className="h-5 w-5 text-primary" />
            <span className="font-display font-semibold">¿Qué Comemos?</span>
          </div>
          <p className="text-sm text-muted-foreground flex items-center gap-1">
            Hecho con <Heart className="h-3.5 w-3.5 text-primary fill-primary" /> para que cocinar sea más fácil
          </p>
          <p className="text-xs text-muted-foreground/60">© 2026 quecomemos.com</p>
        </div>
      </div>
    </footer>
  );
}
```

---

## 10. `src/components/IngredientInput.tsx`

```typescript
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
```

---

## 11. `src/components/CookingFilters.tsx`

```typescript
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
```

---

## 12. `src/components/RecipeCard.tsx`

```typescript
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
```

---

## 13. `src/components/RecipeDetail.tsx`

```typescript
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
```

---

## 14. `src/pages/HomePage.tsx`

```typescript
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { Search, Sparkles, Leaf, Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import RecipeCard from "@/components/RecipeCard";
import RecipeDetail from "@/components/RecipeDetail";
import { sampleRecipes, categoryInfo, type Recipe, type Category } from "@/data/recipes";

export default function HomePage() {
  const [selectedRecipe, setSelectedRecipe] = useState<Recipe | null>(null);
  const featured = sampleRecipes.slice(0, 3);

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary/10 via-background to-accent/20 py-16 md:py-24">
        <div className="container mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <h1 className="font-display text-3xl font-extrabold leading-tight md:text-5xl">
              ¿Qué <span className="text-primary">comemos</span> hoy?
            </h1>
            <p className="mx-auto mt-4 max-w-xl text-base text-muted-foreground md:text-lg">
              Contanos qué ingredientes tenés y te sugerimos recetas deliciosas.
              Aptas para todas las dietas y restricciones alimenticias.
            </p>
            <div className="mt-6 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
              <Link to="/buscar">
                <Button size="lg" className="gap-2 text-base w-full sm:w-auto">
                  <Search className="h-5 w-5" /> Buscar con mis ingredientes
                </Button>
              </Link>
              <Link to="/asistente">
                <Button size="lg" variant="outline" className="gap-2 text-base w-full sm:w-auto">
                  <Sparkles className="h-5 w-5" /> Asistente IA
                </Button>
              </Link>
            </div>
          </motion.div>
        </div>
        <div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-primary/5 blur-3xl" />
        <div className="absolute -bottom-10 -left-10 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />
      </section>

      {/* Categorías */}
      <section className="container mx-auto px-4 py-12">
        <h2 className="font-display text-2xl font-bold text-center md:text-3xl">
          Recetas para cada necesidad
        </h2>
        <p className="text-center text-muted-foreground mt-2">
          Explorá nuestras secciones especializadas
        </p>
        <div className="mt-6 grid gap-4 grid-cols-2 lg:grid-cols-4">
          {(Object.entries(categoryInfo) as [Category, typeof categoryInfo[Category]][]).map(
            ([key, info], i) => (
              <motion.div
                key={key}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1, duration: 0.4 }}
              >
                <Link to={`/categorias?cat=${key}`}>
                  <div className="group rounded-xl border bg-card p-4 md:p-6 text-center transition-all hover:shadow-md hover:-translate-y-1 cursor-pointer">
                    <div className="text-3xl md:text-4xl">{info.emoji}</div>
                    <h3 className="mt-2 font-display text-sm md:text-lg font-semibold">{info.label}</h3>
                    <p className="mt-1 text-xs md:text-sm text-muted-foreground hidden sm:block">{info.description}</p>
                  </div>
                </Link>
              </motion.div>
            )
          )}
        </div>
      </section>

      {/* Recetas destacadas */}
      <section className="container mx-auto px-4 pb-12">
        <h2 className="font-display text-2xl font-bold text-center md:text-3xl">
          Recetas destacadas
        </h2>
        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((recipe, i) => (
            <RecipeCard key={recipe.id} recipe={recipe} onClick={setSelectedRecipe} index={i} />
          ))}
        </div>
        <div className="mt-6 text-center">
          <Link to="/categorias">
            <Button variant="outline" size="lg">Ver todas las recetas</Button>
          </Link>
        </div>
      </section>

      {/* Cómo funciona */}
      <section className="bg-muted/30 py-12">
        <div className="container mx-auto px-4">
          <h2 className="font-display text-2xl font-bold text-center md:text-3xl">
            ¿Cómo funciona?
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              { icon: <Search className="h-7 w-7" />, title: "Cargá tus ingredientes", desc: "Escribí qué ingredientes tenés disponibles." },
              { icon: <Leaf className="h-7 w-7" />, title: "Elegí tus filtros", desc: "Método de cocción, dieta y restricciones alimenticias." },
              { icon: <Heart className="h-7 w-7" />, title: "¡A cocinar!", desc: "Te sugerimos las mejores recetas con lo que tenés." },
            ].map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.15, duration: 0.4 }}
                className="text-center"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
                  {item.icon}
                </div>
                <h3 className="mt-3 font-display text-base md:text-lg font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {selectedRecipe && (
        <RecipeDetail recipe={selectedRecipe} onClose={() => setSelectedRecipe(null)} />
      )}
    </div>
  );
}
```

---

## 15. `src/pages/SearchPage.tsx`

```typescript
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
```

---

## 16. `src/pages/CategoriesPage.tsx`

```typescript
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
```

---

## 17. `src/pages/AssistantPage.tsx`

```typescript
import { useState, useRef, useEffect } from "react";
import { Send, Sparkles, Bot, User, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { motion } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const INITIAL_MESSAGE: Message = {
  role: "assistant",
  content: `¡Hola! 👋 Soy tu asistente de cocina. Contame:

1. **¿Qué ingredientes tenés disponibles?**
2. **¿Cómo querés cocinar?** (horno, hornalla, sin cocción, microondas, parrilla)
3. **¿Tenés alguna restricción alimenticia?** (celíaco, diabético, vegetariano, vegano)

¡Y te sugiero recetas personalizadas! 🍳`,
};

export default function AssistantPage() {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    scrollRef.current?.scrollTo({ top: scrollRef.current.scrollHeight, behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { role: "user", content: text };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    setTimeout(() => {
      const response = generateLocalResponse(text, messages);
      setMessages((prev) => [...prev, { role: "assistant", content: response }]);
      setLoading(false);
    }, 1200);
  };

  return (
    <div className="container mx-auto px-4 py-4 flex flex-col" style={{ height: "calc(100vh - 3.5rem)" }}>
      <div className="text-center mb-3">
        <h1 className="font-display text-xl md:text-3xl font-bold flex items-center justify-center gap-2">
          <Sparkles className="h-6 w-6 text-primary" /> Asistente de Cocina IA
        </h1>
        <p className="text-xs md:text-sm text-muted-foreground">
          Preguntame qué cocinar con lo que tenés
        </p>
      </div>

      <div
        ref={scrollRef}
        className="flex-1 overflow-y-auto rounded-xl border bg-card p-3 md:p-4 space-y-3"
      >
        {messages.map((msg, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className={`flex gap-2 md:gap-3 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
          >
            <div
              className={`flex h-7 w-7 md:h-8 md:w-8 flex-shrink-0 items-center justify-center rounded-full ${
                msg.role === "assistant" ? "bg-primary text-primary-foreground" : "bg-muted"
              }`}
            >
              {msg.role === "assistant" ? <Bot className="h-3.5 w-3.5" /> : <User className="h-3.5 w-3.5" />}
            </div>
            <div
              className={`max-w-[80%] rounded-xl px-3 py-2.5 text-sm whitespace-pre-line ${
                msg.role === "assistant"
                  ? "bg-muted text-foreground"
                  : "bg-primary text-primary-foreground"
              }`}
            >
              {msg.content}
            </div>
          </motion.div>
        ))}

        {loading && (
          <div className="flex gap-2">
            <div className="flex h-7 w-7 flex-shrink-0 items-center justify-center rounded-full bg-primary text-primary-foreground">
              <Bot className="h-3.5 w-3.5" />
            </div>
            <div className="rounded-xl bg-muted px-3 py-2.5">
              <Loader2 className="h-4 w-4 animate-spin text-muted-foreground" />
            </div>
          </div>
        )}
      </div>

      <div className="mt-3 flex gap-2">
        <Textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ej: Tengo tomate, cebolla, huevos y queso. Soy celíaco..."
          className="min-h-[44px] max-h-[100px] resize-none text-sm"
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
        />
        <Button onClick={sendMessage} disabled={!input.trim() || loading} size="icon" className="h-11 w-11">
          <Send className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

function generateLocalResponse(input: string, history: Message[]): string {
  const lower = input.toLowerCase();

  const allIngredients = [
    "tomate", "cebolla", "ajo", "papa", "zanahoria", "huevos", "arroz",
    "pollo", "queso", "leche", "harina", "aceite", "morrón", "calabaza",
    "espinaca", "lentejas", "fideos", "brócoli", "zapallito", "choclo",
  ];
  const found = allIngredients.filter((i) => lower.includes(i));

  const isCeliac = lower.includes("celí") || lower.includes("gluten") || lower.includes("tacc");
  const isDiabetic = lower.includes("diabét") || lower.includes("azúcar");
  const isVegetarian = lower.includes("vegetarian");
  const isVegan = lower.includes("vegan");
  const wantsOven = lower.includes("horno");
  const wantsStovetop = lower.includes("hornalla") || lower.includes("cocina") || lower.includes("sartén");

  if (found.length === 0 && !isCeliac && !isDiabetic && !isVegetarian && !isVegan) {
    return `No detecté ingredientes específicos en tu mensaje. ¿Podés decirme qué ingredientes tenés disponibles? 😊

Por ejemplo: *"Tengo tomate, cebolla, huevos y queso"*

También decime si tenés alguna restricción alimenticia.`;
  }

  let response = "";

  if (found.length > 0) {
    response += `¡Perfecto! Detecté estos ingredientes: **${found.join(", ")}**.\n\n`;
  }

  if (!wantsOven && !wantsStovetop && !lower.includes("sin cocción") && !lower.includes("parrilla")) {
    response += `Antes de sugerirte, ¿preferís cocinar al **horno**, en **hornalla/sartén**, **sin cocción** o a la **parrilla**?\n\n`;
  }

  if (found.includes("tomate") && found.includes("cebolla")) {
    response += `### 🍅 Salsa criolla fresca\n- Tomate, cebolla, morrón (si tenés), aceite y vinagre.\n- ¡Sin cocción, lista en 10 min!\n\n`;
  }

  if (found.includes("huevos") && found.includes("papa")) {
    response += `### 🥚 Tortilla de papas\n- Papas, huevos, cebolla, aceite y sal.\n- 40 min en sartén.${isCeliac ? " **¡Apta celíacos!** 🌾" : ""}\n\n`;
  }

  if (found.includes("calabaza")) {
    response += `### 🎃 Sopa crema de calabaza\n- Calabaza, cebolla y caldo.${isCeliac ? " Apta celíacos." : ""}\n\n`;
  }

  if (found.includes("arroz") && found.includes("pollo") && !isVegetarian && !isVegan) {
    response += `### 🍗 Arroz con pollo\n- Arroz, pollo, morrón, cebolla, caldo.\n- 45 min en hornalla.${isCeliac ? " **¡Sin gluten!**" : ""}\n\n`;
  }

  if (found.includes("lentejas")) {
    response += `### 🫘 Ensalada tibia de lentejas\n- Lentejas, morrón, cebolla morada, limón y aceite.\n- Ideal para diabéticos (bajo IG). ${isVegan ? "**100% vegana** 🌱" : ""}\n\n`;
  }

  if (found.includes("espinaca") && found.includes("queso") && !isVegan) {
    response += `### 🥬 Tarta de espinaca y queso\n- Espinaca, queso, huevos${isCeliac ? ", tapas sin TACC" : ", tapa de tarta"}.\n- 40 min al horno.\n\n`;
  }

  if (found.length > 0) {
    const extras: string[] = [];
    if (!found.includes("caldo")) extras.push("caldo de verduras");
    if (!found.includes("limón")) extras.push("limón");
    if (!found.includes("huevos") && !isVegan) extras.push("huevos");

    if (extras.length > 0) {
      response += `\n💡 **Sugerencia:** Si conseguís **${extras.join("** o **")}**, se abren más opciones de recetas.\n`;
    }
  }

  if (response.trim() === "" || (found.length > 0 && response.split("###").length < 2)) {
    response += `\nCon **${found.join(", ")}** podés hacer varias cosas. ¿Querés que te sugiera algo más específico? 😊`;
  }

  response += `\n\n¿Querés más opciones o el paso a paso de alguna receta? 🍽️`;
  return response;
}
```

---

## 18. `src/data/recipes.ts`

```typescript
import tortillaImg from "@/assets/recipes/tortilla-espanola.jpg";
import milanesasImg from "@/assets/recipes/milanesas-pollo.jpg";
import guisoImg from "@/assets/recipes/guiso-lentejas.jpg";
import empanadasImg from "@/assets/recipes/empanadas-carne.jpg";
import sopaImg from "@/assets/recipes/sopa-calabaza.jpg";
import tartaImg from "@/assets/recipes/tarta-espinaca.jpg";
import wokImg from "@/assets/recipes/wok-verduras.jpg";
import cesarImg from "@/assets/recipes/ensalada-cesar.jpg";
import gramajoImg from "@/assets/recipes/revuelto-gramajo.jpg";
import pizzaImg from "@/assets/recipes/pizza-casera.jpg";

export type DietType = "vegetariano" | "vegano";
export type Restriction = "celiaco" | "diabetico" | "sin_lactosa" | "ninguna";
export type CookingMethod = "horno" | "cocina" | "sin_coccion" | "microondas" | "parrilla";
export type Category = "vegetariano" | "vegano" | "celiaco" | "diabetico";

export interface RecipeIngredient {
  name: string;
  quantity: string;
}

export interface Recipe {
  id: string;
  name: string;
  description: string;
  image: string;
  time: string;
  difficulty: "Fácil" | "Media" | "Difícil";
  servings: number;
  ingredients: RecipeIngredient[];
  steps: string[];
  categories: Category[];
  cookingMethods: CookingMethod[];
  nutritionalInfo: {
    calories: number;
    protein: string;
    carbs: string;
    fat: string;
  };
}

export const sampleRecipes: Recipe[] = [
  {
    id: "1",
    name: "Tortilla Española",
    description: "La clásica tortilla de papas y cebolla, jugosa por dentro y dorada por fuera.",
    image: tortillaImg,
    time: "40 min",
    difficulty: "Media",
    servings: 4,
    ingredients: [
      { name: "papa", quantity: "4 medianas" },
      { name: "huevos", quantity: "6 unidades" },
      { name: "cebolla", quantity: "1 grande" },
      { name: "aceite de oliva", quantity: "200 ml" },
      { name: "sal", quantity: "a gusto" },
    ],
    steps: [
      "Pelar y cortar las papas en rodajas finas de 3 mm. Cortar la cebolla en juliana fina.",
      "Calentar el aceite en una sartén de 24 cm a fuego medio. Freír las papas y cebolla durante 20 minutos, removiendo, hasta que estén tiernas pero sin color.",
      "Escurrir bien el aceite. Batir los huevos con sal y mezclar con las papas y cebolla. Dejar reposar 5 minutos.",
      "En la misma sartén con un poco de aceite, verter la mezcla a fuego medio-bajo. Cocinar 5 minutos, dar vuelta con un plato y cocinar 3 minutos más.",
    ],
    categories: ["vegetariano", "celiaco"],
    cookingMethods: ["cocina"],
    nutritionalInfo: { calories: 320, protein: "14g", carbs: "28g", fat: "18g" },
  },
  {
    id: "2",
    name: "Milanesas de Pollo al Horno",
    description: "Milanesas crocantes de pechuga de pollo horneadas, más livianas que las fritas.",
    image: milanesasImg,
    time: "45 min",
    difficulty: "Fácil",
    servings: 4,
    ingredients: [
      { name: "pechuga de pollo", quantity: "4 filetes" },
      { name: "huevos", quantity: "2 unidades" },
      { name: "pan rallado", quantity: "200 g" },
      { name: "ajo", quantity: "2 dientes" },
      { name: "perejil", quantity: "2 cucharadas picado" },
      { name: "sal", quantity: "a gusto" },
      { name: "pimienta", quantity: "a gusto" },
      { name: "aceite de oliva", quantity: "2 cucharadas" },
    ],
    steps: [
      "Precalentar el horno a 200°C. Cubrir una bandeja con papel manteca.",
      "Aplanar las pechugas con un martillo hasta 1 cm de grosor. Salpimentar.",
      "Batir los huevos con ajo picado y perejil. Pasar cada filete por huevo y luego por pan rallado presionando bien.",
      "Disponer en la bandeja, rociar con aceite de oliva. Hornear 20 minutos, dar vuelta y hornear 10 minutos más hasta dorar.",
    ],
    categories: [],
    cookingMethods: ["horno"],
    nutritionalInfo: { calories: 290, protein: "32g", carbs: "18g", fat: "10g" },
  },
  {
    id: "3",
    name: "Guiso de Lentejas",
    description: "Guiso tradicional argentino de lentejas con verduras y chorizo colorado.",
    image: guisoImg,
    time: "50 min",
    difficulty: "Fácil",
    servings: 6,
    ingredients: [
      { name: "lentejas", quantity: "500 g" },
      { name: "cebolla", quantity: "1 grande" },
      { name: "zanahoria", quantity: "2 medianas" },
      { name: "papa", quantity: "2 medianas" },
      { name: "tomate", quantity: "2 unidades" },
      { name: "ajo", quantity: "3 dientes" },
      { name: "pimentón dulce", quantity: "1 cucharadita" },
      { name: "caldo de verduras", quantity: "1 litro" },
      { name: "aceite", quantity: "2 cucharadas" },
      { name: "sal", quantity: "a gusto" },
      { name: "laurel", quantity: "2 hojas" },
    ],
    steps: [
      "Remojar las lentejas 2 horas. En una olla grande, rehogar la cebolla y el ajo picados en aceite 5 minutos.",
      "Agregar zanahoria y papa en cubos. Cocinar 3 minutos. Añadir tomate picado y pimentón.",
      "Incorporar las lentejas escurridas, caldo y laurel. Llevar a hervor, luego bajar a fuego medio-bajo.",
      "Cocinar 35-40 minutos con la olla semitapada hasta que las lentejas estén tiernas. Salar a gusto.",
    ],
    categories: ["vegano", "celiaco", "diabetico"],
    cookingMethods: ["cocina"],
    nutritionalInfo: { calories: 280, protein: "16g", carbs: "42g", fat: "5g" },
  },
  {
    id: "4",
    name: "Empanadas de Carne al Horno",
    description: "Empanadas criollas con relleno jugoso de carne cortada a cuchillo.",
    image: empanadasImg,
    time: "1 h 30 min",
    difficulty: "Difícil",
    servings: 12,
    ingredients: [
      { name: "carne picada", quantity: "500 g" },
      { name: "cebolla", quantity: "3 grandes" },
      { name: "morrón rojo", quantity: "1 unidad" },
      { name: "huevo duro", quantity: "2 unidades" },
      { name: "aceitunas verdes", quantity: "12 unidades" },
      { name: "comino", quantity: "1 cucharadita" },
      { name: "pimentón dulce", quantity: "1 cucharada" },
      { name: "tapas de empanada", quantity: "12 unidades" },
      { name: "aceite", quantity: "3 cucharadas" },
      { name: "sal", quantity: "a gusto" },
    ],
    steps: [
      "Picar las cebollas y el morrón en cubos pequeños. Rehogar en aceite a fuego medio 10 minutos.",
      "Agregar la carne, desgranar bien. Condimentar con comino, pimentón y sal. Cocinar 15 minutos. Dejar enfriar.",
      "Agregar huevo duro picado y aceitunas. Rellenar cada tapa con 2 cucharadas de relleno. Cerrar haciendo repulgue.",
      "Pincelar con huevo batido. Hornear a 200°C durante 20-25 minutos hasta dorar.",
    ],
    categories: [],
    cookingMethods: ["horno"],
    nutritionalInfo: { calories: 260, protein: "14g", carbs: "22g", fat: "13g" },
  },
  {
    id: "5",
    name: "Sopa Crema de Calabaza",
    description: "Cremosa sopa de calabaza con un toque de nuez moscada, sin gluten.",
    image: sopaImg,
    time: "35 min",
    difficulty: "Fácil",
    servings: 4,
    ingredients: [
      { name: "calabaza", quantity: "1 kg" },
      { name: "cebolla", quantity: "1 mediana" },
      { name: "caldo de verduras", quantity: "750 ml" },
      { name: "crema de leche", quantity: "100 ml" },
      { name: "nuez moscada", quantity: "1/4 cucharadita" },
      { name: "manteca", quantity: "30 g" },
      { name: "sal", quantity: "a gusto" },
      { name: "pimienta", quantity: "a gusto" },
    ],
    steps: [
      "Pelar y cortar la calabaza en cubos de 3 cm. Picar la cebolla.",
      "Derretir la manteca en olla, rehogar la cebolla 5 minutos. Agregar la calabaza y saltear 3 minutos.",
      "Cubrir con caldo caliente. Cocinar a fuego medio 20 minutos hasta que la calabaza esté tierna.",
      "Procesar con minipimer hasta lograr textura cremosa. Agregar crema, nuez moscada, sal y pimienta. Servir caliente.",
    ],
    categories: ["vegetariano", "celiaco"],
    cookingMethods: ["cocina"],
    nutritionalInfo: { calories: 180, protein: "4g", carbs: "22g", fat: "9g" },
  },
  {
    id: "6",
    name: "Tarta de Espinaca y Queso Fresco",
    description: "Tarta salada clásica con masa casera, espinaca y queso fresco cremoso.",
    image: tartaImg,
    time: "50 min",
    difficulty: "Media",
    servings: 6,
    ingredients: [
      { name: "espinaca", quantity: "300 g (fresca) o 200 g (congelada)" },
      { name: "queso fresco", quantity: "200 g" },
      { name: "queso de rallar", quantity: "50 g" },
      { name: "huevos", quantity: "3 unidades" },
      { name: "crema de leche", quantity: "100 ml" },
      { name: "cebolla", quantity: "1 mediana" },
      { name: "tapas de tarta", quantity: "2 unidades" },
      { name: "nuez moscada", quantity: "1/4 cucharadita" },
      { name: "sal", quantity: "a gusto" },
      { name: "aceite", quantity: "1 cucharada" },
    ],
    steps: [
      "Precalentar horno a 180°C. Rehogar cebolla picada en aceite. Agregar espinaca lavada y cocinar 3 min hasta que se reduzca.",
      "En un bowl, batir los huevos con crema. Agregar espinaca (escurrida), queso fresco cortado en cubos, queso rallado, nuez moscada y sal.",
      "Forrar una tartera con una tapa de tarta, volcar el relleno y cubrir con la otra tapa. Pinchar con tenedor.",
      "Hornear 30-35 minutos hasta que esté dorada. Dejar reposar 5 minutos antes de cortar.",
    ],
    categories: ["vegetariano"],
    cookingMethods: ["horno"],
    nutritionalInfo: { calories: 310, protein: "15g", carbs: "20g", fat: "19g" },
  },
  {
    id: "7",
    name: "Wok de Verduras con Arroz",
    description: "Salteado rápido de vegetales de estación con salsa de soja, servido sobre arroz.",
    image: wokImg,
    time: "25 min",
    difficulty: "Fácil",
    servings: 2,
    ingredients: [
      { name: "arroz", quantity: "1 taza" },
      { name: "morrón", quantity: "1 unidad" },
      { name: "zanahoria", quantity: "1 grande" },
      { name: "brócoli", quantity: "1/2 unidad" },
      { name: "cebolla", quantity: "1 mediana" },
      { name: "salsa de soja", quantity: "3 cucharadas" },
      { name: "aceite", quantity: "2 cucharadas" },
      { name: "jengibre", quantity: "1 cucharadita rallado" },
      { name: "ajo", quantity: "2 dientes" },
    ],
    steps: [
      "Cocinar el arroz en agua con sal según indicaciones del paquete. Reservar.",
      "Cortar todas las verduras en juliana o bastones finos. Separar el brócoli en ramilletes pequeños.",
      "Calentar aceite en wok o sartén grande a fuego fuerte. Saltear ajo y jengibre 30 segundos. Agregar zanahoria y brócoli 3 minutos.",
      "Incorporar morrón y cebolla. Saltear 2 minutos más. Añadir salsa de soja. Servir sobre el arroz.",
    ],
    categories: ["vegano", "diabetico"],
    cookingMethods: ["cocina"],
    nutritionalInfo: { calories: 290, protein: "8g", carbs: "48g", fat: "8g" },
  },
  {
    id: "8",
    name: "Ensalada César con Pollo",
    description: "Ensalada clásica con lechuga romana, pollo grillado, crutones y aderezo césar.",
    image: cesarImg,
    time: "25 min",
    difficulty: "Fácil",
    servings: 2,
    ingredients: [
      { name: "pechuga de pollo", quantity: "1 grande" },
      { name: "lechuga romana", quantity: "1 unidad" },
      { name: "queso de rallar (parmesano)", quantity: "50 g" },
      { name: "pan (para crutones)", quantity: "2 rebanadas" },
      { name: "ajo", quantity: "1 diente" },
      { name: "aceite de oliva", quantity: "4 cucharadas" },
      { name: "limón", quantity: "1/2 unidad" },
      { name: "mostaza", quantity: "1 cucharadita" },
      { name: "sal", quantity: "a gusto" },
      { name: "pimienta", quantity: "a gusto" },
    ],
    steps: [
      "Salpimentar la pechuga y grillar en sartén con 1 cda de aceite, 6 minutos por lado. Dejar reposar y cortar en tiras.",
      "Cortar el pan en cubos. Dorar en sartén con 1 cda de aceite y ajo picado hasta que estén crocantes.",
      "Preparar el aderezo: mezclar 2 cdas de aceite, jugo de limón, mostaza, sal y pimienta.",
      "Disponer la lechuga troceada, el pollo, los crutones y queso rallado. Aliñar con el aderezo césar.",
    ],
    categories: ["diabetico"],
    cookingMethods: ["cocina", "sin_coccion"],
    nutritionalInfo: { calories: 380, protein: "30g", carbs: "14g", fat: "24g" },
  },
  {
    id: "9",
    name: "Revuelto Gramajo",
    description: "Plato clásico argentino con papas fritas en juliana, jamón, huevos y arvejas.",
    image: gramajoImg,
    time: "30 min",
    difficulty: "Fácil",
    servings: 4,
    ingredients: [
      { name: "papa", quantity: "4 medianas" },
      { name: "huevos", quantity: "4 unidades" },
      { name: "jamón cocido", quantity: "200 g" },
      { name: "arvejas", quantity: "1 lata (300 g)" },
      { name: "cebolla", quantity: "1 mediana" },
      { name: "aceite", quantity: "para freír" },
      { name: "sal", quantity: "a gusto" },
      { name: "pimienta", quantity: "a gusto" },
    ],
    steps: [
      "Pelar las papas y cortarlas en juliana bien fina (tipo paja). Secar con papel.",
      "Freír las papas en aceite caliente hasta que estén doradas y crocantes. Escurrir sobre papel absorbente.",
      "En otra sartén, rehogar cebolla picada. Agregar jamón cortado en tiritas y arvejas escurridas.",
      "Batir los huevos ligeramente. Agregar las papas fritas, verter los huevos y revolver a fuego bajo hasta que cuajen cremosos. Salpimentar.",
    ],
    categories: ["celiaco"],
    cookingMethods: ["cocina"],
    nutritionalInfo: { calories: 420, protein: "20g", carbs: "32g", fat: "24g" },
  },
  {
    id: "10",
    name: "Pizza Casera con Muzzarella",
    description: "Pizza de masa casera con salsa de tomate y muzzarella derretida.",
    image: pizzaImg,
    time: "1 h 30 min",
    difficulty: "Media",
    servings: 4,
    ingredients: [
      { name: "harina", quantity: "500 g" },
      { name: "levadura fresca", quantity: "25 g" },
      { name: "agua tibia", quantity: "300 ml" },
      { name: "aceite de oliva", quantity: "3 cucharadas" },
      { name: "sal", quantity: "1 cucharadita" },
      { name: "tomate", quantity: "400 g (triturado)" },
      { name: "queso muzzarella", quantity: "400 g" },
      { name: "orégano", quantity: "a gusto" },
    ],
    steps: [
      "Disolver la levadura en agua tibia con 1 cda de azúcar. Mezclar harina con sal, hacer un hueco y agregar levadura y aceite. Amasar 10 min.",
      "Dejar levar tapado 1 hora hasta que duplique su volumen.",
      "Estirar la masa en una pizzera aceitada. Cubrir con salsa de tomate condimentada con sal y orégano.",
      "Agregar la muzzarella cortada en rodajas. Hornear a 220°C durante 15-20 minutos hasta que el queso se derrita y la masa esté dorada.",
    ],
    categories: ["vegetariano"],
    cookingMethods: ["horno"],
    nutritionalInfo: { calories: 450, protein: "22g", carbs: "52g", fat: "18g" },
  },
];

export const categoryInfo: Record<Category, { label: string; emoji: string; description: string; color: string }> = {
  vegetariano: {
    label: "Vegetariano",
    emoji: "🥦",
    description: "Recetas sin carne, con huevos y lácteos permitidos.",
    color: "bg-secondary/20 text-secondary",
  },
  vegano: {
    label: "Vegano",
    emoji: "🌱",
    description: "100% basadas en plantas, sin ningún derivado animal.",
    color: "bg-secondary/30 text-secondary",
  },
  celiaco: {
    label: "Sin TACC",
    emoji: "🌾",
    description: "Libres de gluten, aptas para celíacos.",
    color: "bg-accent/40 text-accent-foreground",
  },
  diabetico: {
    label: "Diabéticos",
    emoji: "💚",
    description: "Bajo índice glucémico, controladas en azúcares.",
    color: "bg-primary/15 text-primary",
  },
};
```

---

## 19. `supabase/functions/generate-recipes/index.ts` (Edge Function)

```typescript
import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type, x-supabase-client-platform, x-supabase-client-platform-version, x-supabase-client-runtime, x-supabase-client-runtime-version",
};

serve(async (req) => {
  if (req.method === "OPTIONS") {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { ingredients, cookingMethod, dietType, restrictions } = await req.json();

    const LOVABLE_API_KEY = Deno.env.get("LOVABLE_API_KEY");
    if (!LOVABLE_API_KEY) {
      throw new Error("LOVABLE_API_KEY is not configured");
    }

    const restrictionsText = restrictions?.filter((r: string) => r !== "ninguna").join(", ") || "ninguna";
    const cookingText = cookingMethod || "cualquier método";
    const dietText = dietType === "todos" ? "cualquier tipo de dieta" : dietType;

    const systemPrompt = `Sos un chef profesional argentino con amplia experiencia en gastronomía real. Tu misión es sugerir recetas basándote estrictamente en los ingredientes que el usuario tiene disponibles, su método de cocción preferido y sus restricciones alimenticias.

PRINCIPIOS FUNDAMENTALES:
1. SOLO recetas REALES y reconocidas en la gastronomía (argentina, internacional, regional). Nunca inventes platos ni nombres de recetas.
2. SOLO recetas SALADAS. Jamás sugieras postres, tortas, budines dulces ni preparaciones con azúcar como ingrediente principal.
3. Las cantidades de cada ingrediente deben ser EXACTAS, verificables y coherentes con la cantidad de porciones (ejemplo: "4 papas medianas", "200g de queso rallado", "1/2 cebolla picada", "300ml de leche").
4. No inventes valores nutricionales. Estimá de forma realista según los ingredientes y cantidades.

MANEJO DE INGREDIENTES:
- Usá PRIORITARIAMENTE los ingredientes que el usuario indicó.
- Si una receta necesita ingredientes básicos de cocina que casi todos tienen (sal, pimienta, aceite, agua), podés incluirlos y listarlos en "extraIngredients".
- Máximo 2-3 ingredientes extra básicos por receta. No agregues ingredientes principales que el usuario no mencionó.
- Cada ingrediente debe tener nombre y cantidad precisa.

TIPOS DE CARNE:
- Si el usuario indica carne, respetá el tipo específico (vaca, pollo, cerdo, cordero, pescado).
- Indicá el corte cuando sea relevante (ej: "pechuga de pollo", "bife de chorizo", "bondiola de cerdo").

RESTRICCIONES ALIMENTICIAS:
- "celiaco": NUNCA uses harina de trigo, pan rallado, fideos comunes, ni ningún derivado con gluten. Usá alternativas sin TACC.
- "diabetico": Evitá ingredientes con alto índice glucémico. Priorizá verduras, proteínas y grasas saludables.
- "vegetariano": Sin ningún tipo de carne ni derivados animales muertos (gelatina, grasa animal). Sí lácteos y huevos.
- "vegano": Sin NINGÚN producto de origen animal (carne, lácteos, huevos, miel).
- Si hay restricción, TODAS las recetas deben cumplirla. Indicalo claramente en "categories".

MÉTODO DE COCCIÓN:
- Respetá estrictamente el método elegido por el usuario.
- "horno": Recetas al horno exclusivamente.
- "cocina": Hornalla, sartén, olla, cacerola.
- "sin_coccion": Ensaladas, sándwiches fríos, wraps, ceviches, preparaciones crudas.
- "microondas": Recetas adaptadas a microondas.
- "parrilla": Asado, grillado, a las brasas.
- Si no indicó preferencia, podés mezclar métodos.

CANTIDAD DE RECETAS:
- Sugerí tantas recetas como sea razonablemente posible con los ingredientes disponibles.
- Mínimo 3, pero si los ingredientes dan para 8 o 10 recetas, sugerílas todas.
- No te limites artificialmente. La cantidad depende de la variedad de ingredientes.

PASOS DE PREPARACIÓN:
- Cada paso debe ser claro, concreto y accionable.
- Indicá tiempos específicos ("cocinar 15 minutos a fuego medio", "hornear 40 minutos a 180°C").
- Incluí temperaturas cuando aplique.

TIPS:
- Incluí 2-4 tips útiles y prácticos relacionados con los ingredientes del usuario.
- Pueden ser consejos de conservación, sustituciones posibles, técnicas de cocina o combinaciones recomendadas.

FORMATO DE RESPUESTA (JSON estricto):
{
  "recipes": [
    {
      "name": "Nombre real de la receta",
      "description": "Descripción breve y apetitosa del plato (1-2 oraciones)",
      "time": "30 min",
      "difficulty": "Fácil|Media|Difícil",
      "servings": 4,
      "ingredients": [
        { "name": "papa", "quantity": "4 medianas (aprox 600g)" }
      ],
      "steps": ["Paso 1 detallado con tiempos y temperaturas...", "Paso 2..."],
      "categories": ["vegetariano", "celiaco"],
      "cookingMethods": ["cocina"],
      "nutritionalInfo": { "calories": 300, "protein": "12g", "carbs": "30g", "fat": "10g" },
      "extraIngredients": ["sal", "pimienta"]
    }
  ],
  "tips": ["Tip práctico 1", "Tip práctico 2"]
}`;

    const userPrompt = `Ingredientes disponibles: ${ingredients.join(", ")}
Método de cocción preferido: ${cookingText}
Tipo de dieta: ${dietText}
Restricciones alimenticias: ${restrictionsText}

Sugerí todas las recetas reales que pueda hacer con estos ingredientes. Si faltan ingredientes básicos de cocina para completar una receta, mencionalo en "extraIngredients". Recordá: solo platos salados, cantidades exactas y recetas verificables.`;

    const response = await fetch("https://ai.gateway.lovable.dev/v1/chat/completions", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${LOVABLE_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        model: "google/gemini-2.5-flash",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt },
        ],
        tools: [
          {
            type: "function",
            function: {
              name: "suggest_recipes",
              description: "Return recipe suggestions based on available ingredients",
              parameters: {
                type: "object",
                properties: {
                  recipes: {
                    type: "array",
                    items: {
                      type: "object",
                      properties: {
                        name: { type: "string" },
                        description: { type: "string" },
                        time: { type: "string" },
                        difficulty: { type: "string", enum: ["Fácil", "Media", "Difícil"] },
                        servings: { type: "number" },
                        ingredients: {
                          type: "array",
                          items: {
                            type: "object",
                            properties: {
                              name: { type: "string" },
                              quantity: { type: "string" },
                            },
                            required: ["name", "quantity"],
                          },
                        },
                        steps: { type: "array", items: { type: "string" } },
                        categories: {
                          type: "array",
                          items: { type: "string", enum: ["vegetariano", "vegano", "celiaco", "diabetico"] },
                        },
                        cookingMethods: {
                          type: "array",
                          items: { type: "string", enum: ["horno", "cocina", "sin_coccion", "microondas", "parrilla"] },
                        },
                        nutritionalInfo: {
                          type: "object",
                          properties: {
                            calories: { type: "number" },
                            protein: { type: "string" },
                            carbs: { type: "string" },
                            fat: { type: "string" },
                          },
                          required: ["calories", "protein", "carbs", "fat"],
                        },
                        extraIngredients: { type: "array", items: { type: "string" } },
                      },
                      required: ["name", "description", "time", "difficulty", "servings", "ingredients", "steps", "categories", "cookingMethods", "nutritionalInfo"],
                    },
                  },
                  tips: { type: "array", items: { type: "string" } },
                },
                required: ["recipes", "tips"],
                additionalProperties: false,
              },
            },
          },
        ],
        tool_choice: { type: "function", function: { name: "suggest_recipes" } },
      }),
    });

    if (!response.ok) {
      if (response.status === 429) {
        return new Response(JSON.stringify({ error: "Demasiadas consultas, intentá de nuevo en unos segundos." }), {
          status: 429,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      if (response.status === 402) {
        return new Response(JSON.stringify({ error: "Créditos agotados. Agregá fondos en Settings > Workspace > Usage." }), {
          status: 402,
          headers: { ...corsHeaders, "Content-Type": "application/json" },
        });
      }
      const t = await response.text();
      console.error("AI gateway error:", response.status, t);
      return new Response(JSON.stringify({ error: "Error al consultar la IA" }), {
        status: 500,
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    const data = await response.json();
    const toolCall = data.choices?.[0]?.message?.tool_calls?.[0];

    if (toolCall?.function?.arguments) {
      const result = JSON.parse(toolCall.function.arguments);
      return new Response(JSON.stringify(result), {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    // Fallback: try parsing content as JSON
    const content = data.choices?.[0]?.message?.content || "";
    const jsonMatch = content.match(/\{[\s\S]*\}/);
    if (jsonMatch) {
      return new Response(jsonMatch[0], {
        headers: { ...corsHeaders, "Content-Type": "application/json" },
      });
    }

    return new Response(JSON.stringify({ error: "No se pudieron generar recetas" }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  } catch (e) {
    console.error("generate-recipes error:", e);
    return new Response(
      JSON.stringify({ error: e instanceof Error ? e.message : "Error desconocido" }),
      { status: 500, headers: { ...corsHeaders, "Content-Type": "application/json" } }
    );
  }
});
```

---

## 20. `vite.config.ts`

```typescript
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

export default defineConfig(({ mode }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
    dedupe: ["react", "react-dom", "react/jsx-runtime", "react/jsx-dev-runtime", "@tanstack/react-query", "@tanstack/query-core"],
  },
}));
```

---

## 21. `package.json` (dependencias)

```json
{
  "name": "vite_react_shadcn_ts",
  "private": true,
  "version": "0.0.0",
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "build:dev": "vite build --mode development",
    "lint": "eslint .",
    "preview": "vite preview",
    "test": "vitest run",
    "test:watch": "vitest"
  },
  "dependencies": {
    "@capacitor/android": "^8.3.0",
    "@capacitor/cli": "^8.3.0",
    "@capacitor/core": "^8.3.0",
    "@capacitor/ios": "^8.3.0",
    "@hookform/resolvers": "^3.10.0",
    "@supabase/supabase-js": "^2.103.0",
    "@tanstack/react-query": "^5.83.0",
    "class-variance-authority": "^0.7.1",
    "clsx": "^2.1.1",
    "framer-motion": "^11.0.0",
    "lucide-react": "^0.462.0",
    "react": "^18.3.1",
    "react-dom": "^18.3.1",
    "react-hook-form": "^7.61.1",
    "react-router-dom": "^6.30.1",
    "sonner": "^1.7.4",
    "tailwind-merge": "^2.6.0",
    "tailwindcss-animate": "^1.0.7",
    "zod": "^3.25.76"
  },
  "devDependencies": {
    "@vitejs/plugin-react-swc": "^3.11.0",
    "autoprefixer": "^10.4.21",
    "postcss": "^8.5.6",
    "tailwindcss": "^3.4.17",
    "typescript": "^5.8.3",
    "vite": "^5.4.19"
  }
}
```
