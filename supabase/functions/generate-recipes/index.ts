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