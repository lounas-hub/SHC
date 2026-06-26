import { useState } from 'react';
import { SWUCard, cardImageUrl } from '../lib/swuapi';

interface Props {
  card: SWUCard;
  setCode: string;
  onClick: () => void;
}

const ASPECT_COLORS: Record<string, string> = {
  Aggression: '#ef4444',
  Command:    '#22c55e',
  Cunning:    '#eab308',
  Force:      '#a855f7',
  Heroism:    '#3b82f6',
  Villainy:   '#6b7280',
};

const RARITY_COLORS: Record<string, string> = {
  Common:    '#9ca3af',
  Uncommon:  '#22c55e',
  Rare:      '#3b82f6',
  Legendary: '#f59e0b',
  Special:   '#ec4899',
};

export default function CardThumbnail({ card, setCode, onClick }: Props) {
  const [loaded, setLoaded] = useState(false);
  const [error, setError] = useState(false);

  return (
    <button
      onClick={onClick}
      className="group bg-[#111827] border border-[#1f2937] rounded-xl overflow-hidden hover:border-yellow-400/50 hover:shadow-lg hover:shadow-yellow-900/20 transition-all hover:scale-[1.03] text-left w-full"
    >
      {/* Image */}
      <div className="relative w-full aspect-[5/7] bg-[#0a0e1a] overflow-hidden">
        {!loaded && !error && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-8 h-8 border-2 border-yellow-400/30 border-t-yellow-400 rounded-full animate-spin" />
          </div>
        )}
        {error ? (
          <div className="absolute inset-0 flex items-center justify-center text-gray-600 text-xs text-center p-2">
            Image indisponible
          </div>
        ) : (
          <img
            src={cardImageUrl(setCode, card.Number)}
            alt={card.Name}
            className={`w-full h-full object-cover transition-opacity duration-300 ${loaded ? 'opacity-100' : 'opacity-0'}`}
            onLoad={() => setLoaded(true)}
            onError={() => setError(true)}
          />
        )}

        {/* Rarity indicator */}
        <div
          className="absolute top-2 right-2 w-2.5 h-2.5 rounded-full border border-black/30"
          style={{ backgroundColor: RARITY_COLORS[card.Rarity] ?? '#6b7280' }}
          title={card.Rarity}
        />
      </div>

      {/* Infos */}
      <div className="p-2.5">
        {/* Nom */}
        <p className="text-xs font-semibold text-white leading-tight truncate group-hover:text-yellow-400 transition-colors">
          {card.Name}
        </p>
        {card.Subtitle && (
          <p className="text-[10px] text-gray-500 truncate">{card.Subtitle}</p>
        )}

        {/* Type + Coût */}
        <div className="flex items-center justify-between mt-1.5">
          <span className="text-[10px] text-gray-400">{card.Type}</span>
          {card.Cost !== undefined && card.Cost !== null && (
            <span className="text-[10px] font-mono font-bold bg-[#1f2937] text-gray-300 w-5 h-5 rounded-full flex items-center justify-center">
              {card.Cost}
            </span>
          )}
        </div>

        {/* Aspects */}
        {card.Aspects?.length > 0 && (
          <div className="flex gap-1 mt-1.5 flex-wrap">
            {card.Aspects.map((a) => (
              <span
                key={a}
                className="text-[9px] px-1.5 py-0.5 rounded font-medium"
                style={{
                  backgroundColor: `${ASPECT_COLORS[a] ?? '#6b7280'}22`,
                  color: ASPECT_COLORS[a] ?? '#9ca3af',
                  border: `1px solid ${ASPECT_COLORS[a] ?? '#6b7280'}44`,
                }}
              >
                {a.slice(0, 3).toUpperCase()}
              </span>
            ))}
          </div>
        )}
      </div>
    </button>
  );
}
