import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <div className="z-10 max-w-5xl w-full items-center justify-between font-mono text-sm flex flex-col gap-4">
        <h1 className="text-4xl font-bold tracking-tight">AxonDesk AI</h1>
        <p className="text-xl text-muted-foreground">
          Fase 1: Foundation - Completada con éxito
        </p>
        <div className="flex gap-4">
          <Button>Entrar al Dashboard</Button>
          <Button variant="outline">Documentación</Button>
        </div>
      </div>
    </main>
  );
}
