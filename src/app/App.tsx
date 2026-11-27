export function App() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6 text-center">
      <h1 className="text-5xl font-bold tracking-tight">Moleculle</h1>
      <p className="max-w-md text-lg text-slate-300">
        Adivinhe a molécula do dia. Um jogo diário de química, em breve.
      </p>
      <div className="flex gap-2" aria-hidden="true">
        <span className="bg-correct size-8 rounded" />
        <span className="bg-partial size-8 rounded" />
        <span className="bg-wrong size-8 rounded" />
      </div>
    </main>
  );
}
