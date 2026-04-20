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