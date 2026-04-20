const tortillaImg = "";
const milanesasImg = "";
const guisoImg = "";
const empanadasImg = "";
const sopaImg = "";
const tartaImg = "";
const wokImg = "";
const cesarImg = "";
const gramajoImg = "";
const pizzaImg = "";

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