import Link from 'next/link';
import { SETS } from '../lib/swuapi';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-bg text-white">
      {/* Header */}
      <header className="border-b border-border bg-surface px-6 py-5 flex items-center gap-3">
        <span className="text-2xl">⚔️</span>
        <div>
          <h1 className="text-xl font-bold text-accent tracking-wide leading-none">SHC</h1>
          <p className="text-xs text-gray-500 mt-0.5">Star Wars Unlimited — Card Browser</p>
        </div>
      </header>

      {/* Main */}
      <main className="max-w-5xl mx-auto px-6 py-14">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-3">Sélectionner un Set</h2>
          <p className="text-gray-400">Choisissez un set pour visualiser toutes ses cartes.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {SETS.map((set) => {
            const upcoming = new Date(set.releaseDate) > new Date();
            return (
              <Link
                key={set.id}
                href={`/${set.id}`}
                className="group bg-surface border border-border hover:border-accent rounded-2xl p-6 transition-all hover:shadow-xl hover:shadow-yellow-900/20"
              >
                <div className="flex items-start justify-between mb-4">
                  <span className="text-xs font-mono text-gray-600 uppercase tracking-widest">
                    {set.id}
                  </span>
                  {upcoming && (
                    <span className="text-xs bg-yellow-900/40 text-yellow-400 px-2 py-0.5 rounded-full border border-yellow-700/40">
                      À venir
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-semibold text-white group-hover:text-accent transition-colors leading-snug mb-2">
                  {set.name}
                </h3>

                <p className="text-xs text-gray-500">
                  {new Date(set.releaseDate).toLocaleDateString('fr-FR', {
                    day: 'numeric',
                    month: 'long',
                    year: 'numeric',
                  })}
                </p>

                <div className="mt-4 flex items-center gap-1 text-xs text-gray-600 group-hover:text-accent/70 transition-colors">
                  <span>Voir les cartes</span>
                  <span>→</span>
                </div>
              </Link>
            );
          })}
        </div>
      </main>
    </div>
  );
}
