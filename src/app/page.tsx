export default function HomePage() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <div className="max-w-md text-center">
        <h1 className="text-4xl font-bold text-invest-dark">
          INVEST<span className="text-invest-emerald">+</span>
        </h1>
        <p className="mt-4 text-invest-gray">
          Phase 1 : Configuration statique pour GitHub Pages
        </p>
        <p className="mt-2 text-sm text-invest-gray">
          Le déploiement se fera automatiquement à chaque push sur main.
        </p>
      </div>
    </main>
  );
}
