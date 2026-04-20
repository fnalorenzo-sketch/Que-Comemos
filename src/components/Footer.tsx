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