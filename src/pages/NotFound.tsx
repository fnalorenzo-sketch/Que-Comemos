const NotFound = () => (
  <div className="flex flex-col items-center justify-center min-h-[60vh] gap-4">
    <h1 className="text-4xl font-bold">404</h1>
    <p className="text-muted-foreground">Página no encontrada</p>
    <a href="/" className="underline">Volver al inicio</a>
  </div>
);

export default NotFound;
