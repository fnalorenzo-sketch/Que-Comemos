# 🍽️ ¿Qué Comemos?

Aplicación web de recetas inteligentes. Ingresás los ingredientes que tenés en casa, elegís cómo querés cocinar y tus restricciones alimenticias, y la app te sugiere recetas personalizadas usando inteligencia artificial.

---

## ✨ Funcionalidades

- **Búsqueda por ingredientes** — escribís lo que tenés y la IA genera recetas reales adaptadas a vos
- **Filtros de cocción** — horno, hornalla, sin cocción, microondas o parrilla
- **Restricciones alimenticias** — celíaco, diabético, sin lactosa
- **Tipos de dieta** — vegetariano, vegano o sin restricciones
- **Asistente de cocina** — chat para consultas y sugerencias
- **Catálogo por categorías** — recetas fijas organizadas por tipo de dieta
- **Información nutricional** — calorías, proteínas, carbohidratos y grasas por receta
- **Diseño responsive** — funciona en celular, tablet y escritorio

---

## 🛠️ Tecnologías utilizadas

| Tecnología | Uso |
|---|---|
| [React 18](https://react.dev/) + [TypeScript](https://www.typescriptlang.org/) | Frontend |
| [Vite](https://vitejs.dev/) | Bundler y servidor de desarrollo |
| [Tailwind CSS](https://tailwindcss.com/) | Estilos |
| [shadcn/ui](https://ui.shadcn.com/) | Componentes de interfaz |
| [Framer Motion](https://www.framer.com/motion/) | Animaciones |
| [React Router v6](https://reactrouter.com/) | Navegación |
| [Supabase](https://supabase.com/) | Backend y Edge Functions |
| [Lovable](https://lovable.dev/) | Plataforma de desarrollo con IA |
| [Gemini 2.5 Flash](https://deepmind.google/technologies/gemini/) | Modelo de IA para generación de recetas |
| [Capacitor](https://capacitorjs.com/) | Empaquetado para apps móviles (iOS/Android) |

---

## 📁 Estructura del proyecto

```
quecomemos/
├── public/                         # Archivos estáticos
├── src/
│   ├── assets/
│   │   └── recipes/                # Imágenes de recetas
│   ├── components/
│   │   ├── ui/                     # Componentes base de shadcn/ui
│   │   ├── AppSidebar.tsx          # Barra lateral de navegación
│   │   ├── CookingFilters.tsx      # Filtros de cocción y dieta
│   │   ├── Footer.tsx              # Pie de página
│   │   ├── IngredientInput.tsx     # Input con autocompletado de ingredientes
│   │   ├── NavLink.tsx             # Wrapper de NavLink con soporte de clases activas
│   │   ├── RecipeCard.tsx          # Tarjeta de receta
│   │   └── RecipeDetail.tsx        # Modal de detalle de receta
│   ├── data/
│   │   └── recipes.ts              # Recetas fijas y tipos de datos
│   ├── integrations/
│   │   └── supabase/               # Cliente de Supabase
│   ├── pages/
│   │   ├── AssistantPage.tsx       # Página del asistente de chat
│   │   ├── CategoriesPage.tsx      # Página de categorías
│   │   ├── HomePage.tsx            # Página de inicio
│   │   ├── NotFound.tsx            # Página 404
│   │   └── SearchPage.tsx          # Página de búsqueda por ingredientes
│   ├── App.tsx                     # Componente raíz con rutas
│   ├── index.css                   # Variables de diseño y estilos globales
│   └── main.tsx                    # Punto de entrada de React
├── supabase/
│   └── functions/
│       └── generate-recipes/
│           └── index.ts            # Edge Function: genera recetas con IA
├── capacitor.config.ts             # Configuración de Capacitor (móvil)
├── index.html                      # HTML base
├── package.json
├── tailwind.config.ts
└── vite.config.ts
```

---

## 🚀 Cómo correr el proyecto localmente

### Requisitos previos

- [Node.js](https://nodejs.org/) versión 18 o superior
- [npm](https://www.npmjs.com/) o [yarn](https://yarnpkg.com/)
- Una cuenta en [Supabase](https://supabase.com/) con la Edge Function desplegada
- Una API Key de [Lovable](https://lovable.dev/) (para la llamada a Gemini)

### Instalación

```bash
# 1. Clonar el repositorio
git clone https://github.com/tu-usuario/quecomemos.git
cd quecomemos

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
# Editar .env con tus credenciales de Supabase
```

### Variables de entorno

Crear un archivo `.env` en la raíz del proyecto con:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key
```

La `LOVABLE_API_KEY` que usa la Edge Function **no va en el `.env` local** — se configura como secret directamente en Supabase:

```bash
supabase secrets set LOVABLE_API_KEY=tu-lovable-api-key
```

O desde el dashboard: **Supabase → Edge Functions → Secrets**.

### Correr en desarrollo

```bash
npm run dev
```

La app queda disponible en [http://localhost:8080](http://localhost:8080).

### Build para producción

```bash
npm run build
```

---

## ⚙️ Edge Function: `generate-recipes`

La función `supabase/functions/generate-recipes/index.ts` es el corazón de la app. Recibe desde el frontend:

```json
{
  "ingredients": ["tomate", "cebolla", "huevos"],
  "cookingMethod": "cocina",
  "dietType": "vegetariano",
  "restrictions": ["celiaco"]
}
```

Y devuelve recetas generadas por Gemini 2.5 Flash en formato estructurado (JSON), con nombre, descripción, ingredientes con cantidades exactas, pasos de preparación, información nutricional y tips del chef.

Para desplegar la función en Supabase:

```bash
supabase functions deploy generate-recipes
```

---

## 📱 App móvil (Capacitor)

El proyecto incluye configuración de [Capacitor](https://capacitorjs.com/) para generar apps nativas para iOS y Android:

```bash
# Build del proyecto web
npm run build

# Sincronizar con Capacitor
npx cap sync

# Abrir en Android Studio
npx cap open android

# Abrir en Xcode (macOS)
npx cap open ios
```

---

## 🤝 Cómo contribuir

1. Hacé un fork del repositorio
2. Creá una rama para tu cambio: `git checkout -b feature/mi-mejora`
3. Commiteá tus cambios: `git commit -m "Agrego tal cosa"`
4. Pusheá la rama: `git push origin feature/mi-mejora`
5. Abrí un Pull Request

---

## 📄 Licencia

MIT — libre para usar, modificar y distribuir.
