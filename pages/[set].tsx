import { GetServerSideProps } from 'next';
import { useState, useMemo } from 'react';
import Link from 'next/link';
import { SETS, fetchCards, SWUCard, SWUSet } from '../lib/swuapi';
import CardThumbnail from '../components/CardThumbnail';
import CardModal from '../components/CardModal';

interface Props {
  set: SWUSet;
  cards: SWUCard[];
  error?: string;
}

const CARD_TYPES = ['Tous', 'Unit', 'Upgrade', 'Event', 'Leader', 'Base'];

export default function SetPage({ set, cards, error }: Props) {
  const [selectedCard, setSelectedCard] = useState<SWUCard | null>(null);
  const [search, setSearch] = useState('');
  const [typeFilter, setTypeFilter] = useState('Tous');

  // Filtrage
  const filtered = useMemo(() => {
    return cards.filter((c) => {
      const matchName = c.Name.toLowerCase().includes(search.toLowerCase()) ||
        (c.Subtitle ?? '').toLowerCase().includes(search.toLowerCase());
      const matchType = typeFilter === 'Tous' || c.Type === typeFilter;
      return matchName && matchType;
    });
  }, [cards, search, typeFilter]);

  return (
    <div className="min-h-screen bg-bg text-white">
      {/* Header */}
      <header className="border-b border-border bg-surface px-6 py-4 flex items-center justify-between sticky top-0 z-30">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-gray-400 hover:text-white transition-colors text-sm">
            ← Accueil
          </Link>
          <span className="text-gray-600">/</span>
          <div>
            <span className="font-semibold text-accent">{set.name}</span>
            <span className="text-xs text-gray-500 ml-2 font-mono uppercase">{set.id}</span>
          </div>
        </div>
        <span className="text-xs text-gray-500">{filtered.length} carte{filtered.length > 1 ? 's' : ''}</span>
      </header>

      {/* Filtres */}
      <div className="border-b border-border bg-surface/80 backdrop-blur px-6 py-3 flex flex-wrap gap-3 items-center sticky top-[61px] z-20">
        {/* Recherche */}
        <input
          type="text"
          placeholder="🔍 Rechercher une carte..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="bg-bg border border-border rounded-lg px-3 py-1.5 text-sm text-white placeholder-gray-600 focus:outline-none focus:border-accent/60 w-56 transition-colors"
        />

        {/* Filtre par type */}
        <div className="flex gap-1.5 flex-wrap">
          {CARD_TYPES.map((t) => (
            <button
              key={t}
              onClick={() => setTypeFilter(t)}
              className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                typeFilter === t
                  ? 'bg-accent text-black border-accent font-semibold'
                  : 'bg-bg border-border text-gray-400 hover:border-gray-500'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Reset */}
        {(search || typeFilter !== 'Tous') && (
          <button
            onClick={() => { setSearch(''); setTypeFilter('Tous'); }}
            className="text-xs text-red-400 hover:text-red-300 transition-colors ml-auto"
          >
            Réinitialiser
          </button>
        )}
      </div>

      {/* Contenu */}
      <main className="px-6 py-8">
        {error ? (
          <div className="flex flex-col items-center justify-center py-24 gap-4 text-center">
            <span className="text-5xl">⚠️</span>
            <p className="text-gray-400">Impossible de charger les cartes de ce set.</p>
            <p className="text-xs text-gray-600">
              {set.id === 'aoe'
                ? 'Le set Ashes of the Empire n\'est pas encore disponible dans l\'API (sortie le 17 juillet 2026).'
                : error}
            </p>
            <Link href="/" className="text-accent hover:underline text-sm">
              Retour à l&apos;accueil
            </Link>
          </div>
        ) : filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 gap-3 text-center">
            <span className="text-4xl">🔍</span>
            <p className="text-gray-400">Aucune carte ne correspond à votre recherche.</p>
            <button
              onClick={() => { setSearch(''); setTypeFilter('Tous'); }}
              className="text-accent hover:underline text-sm"
            >
              Réinitialiser les filtres
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 2xl:grid-cols-7 gap-4">
            {filtered.map((card) => (
              <CardThumbnail
                key={`${card.Set}-${card.Number}`}
                card={card}
                setCode={set.id}
                onClick={() => setSelectedCard(card)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Modal */}
      {selectedCard && (
        <CardModal
          card={selectedCard}
          setCode={set.id}
          onClose={() => setSelectedCard(null)}
        />
      )}
    </div>
  );
}

export const getServerSideProps: GetServerSideProps = async (ctx) => {
  const setId = ctx.params?.set as string;
  const set = SETS.find((s) => s.id === setId);
  if (!set) return { notFound: true };

  try {
    const cards = await fetchCards(setId);
    return { props: { set, cards } };
  } catch (e) {
    return { props: { set, cards: [], error: String(e) } };
  }
};
