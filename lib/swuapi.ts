export interface SWUCard {
  Set: string;
  Number: number;
  Name: string;
  Subtitle?: string;
  Type: string;
  Aspects: string[];
  Cost?: number;
  Rarity: string;
}

export interface SWUSet {
  id: string;
  name: string;
  releaseDate: string;
}

const API_BASE = 'https://api.swu-db.com';

export const SETS: SWUSet[] = [
  { id: 'aoe', name: 'Ashes of the Empire',      releaseDate: '2026-07-17' },
  { id: 'law', name: 'A Lawless Time',            releaseDate: '2026-03-07' },
  { id: 'sop', name: 'Spark of the Opposition',  releaseDate: '2025-11-07' },
  { id: 'twi', name: 'Twilight of the Republic', releaseDate: '2025-07-11' },
  { id: 'shd', name: 'Shadows of the Galaxy',    releaseDate: '2024-08-16' },
  { id: 'sor', name: 'Spark of Rebellion',        releaseDate: '2024-03-08' },
];

export async function fetchCards(setCode: string): Promise<SWUCard[]> {
  const res = await fetch(`${API_BASE}/cards/${setCode}?pretty=true`);
  if (!res.ok) throw new Error(`API error ${res.status}`);
  const json = await res.json();
  return Array.isArray(json) ? json : (json.data ?? []);
}

export function cardImageUrl(setCode: string, number: number): string {
  return `${API_BASE}/cards/${setCode}/${number}?format=image`;
}
