export interface Trade {
  id: string;
  label: string;
  emoji: string;
}

export const TRADES: Trade[] = [
  { id: 'electrician', label: 'Electrician', emoji: '⚡' },
  { id: 'plumber', label: 'Plumber', emoji: '🔧' },
  { id: 'carpenter', label: 'Carpenter', emoji: '🪚' },
  { id: 'roofer', label: 'Roofer', emoji: '🏠' },
  { id: 'demolition', label: 'Demolition', emoji: '🏗️' },
  { id: 'scaffolder', label: 'Scaffolder', emoji: '🦺' },
  { id: 'painter', label: 'Painter', emoji: '🎨' },
  { id: 'concreter', label: 'Concreter', emoji: '🧱' },
  { id: 'welder', label: 'Welder', emoji: '🔥' },
  { id: 'hvac', label: 'HVAC/Refrigeration', emoji: '❄️' },
  { id: 'tiler', label: 'Tiler', emoji: '🔲' },
  { id: 'general', label: 'General Labourer', emoji: '🔨' },
  { id: 'other', label: 'Other', emoji: '🛠️' },
];

export const TRADE_IDS = TRADES.map((t) => t.id);
