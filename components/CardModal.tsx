import { useEffect } from 'react';
import { SWUCard } from '../lib/swuapi';
import { cardImageUrl } from '../lib/swuapi';

interface Props {
  card: SWUCard;
  setCode: string;
  onClose: () => void;
}

export default function CardModal({ card, setCode, onClose }: Props) {
  // Fermer avec la touche Echap
  useEffect(() => {
    const handler = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] flex items-center justify-center"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Bouton fermer */}
        <button
          onClick={onClose}
          className="absolute -top-4 -right-4 z-10 w-9 h-9 rounded-full bg-gray-800 border border-gray-600 text-gray-300 hover:text-white hover:bg-gray-700 transition-colors flex items-center justify-center text-lg font-bold"
        >
          ✕
        </button>

        {/* Image de la carte */}
        <img
          src={cardImageUrl(setCode, card.Number)}
          alt={card.Name}
          className="max-h-[85vh] max-w-[90vw] rounded-2xl shadow-2xl border border-white/10"
          style={{ objectFit: 'contain' }}
        />

        {/* Nom sous l'image */}
        <div className="absolute bottom-0 left-0 right-0 rounded-b-2xl bg-gradient-to-t from-black/80 to-transparent px-4 py-3 text-center">
          <p className="font-semibold text-white">{card.Name}</p>
          {card.Subtitle && <p className="text-xs text-gray-400">{card.Subtitle}</p>}
        </div>
      </div>

      {/* Hint fermeture */}
      <p className="absolute bottom-4 text-xs text-gray-500">
        Cliquer en dehors ou appuyer sur Echap pour fermer
      </p>
    </div>
  );
}
