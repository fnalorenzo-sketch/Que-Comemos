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