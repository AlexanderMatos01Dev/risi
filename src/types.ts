export interface CardAudio {
  type: 'piano' | 'chimes' | 'heartbeat' | 'melody';
  label: string;
  tempo?: number;
}

export interface RomanticCard {
  id: string;
  title?: string;
  image?: string; // Image URL, or "coffee" | "stars" | "melody" for custom-crafted high-fidelity SVG interactive scenes!
  audio?: CardAudio;
  text?: string;
  date?: string;
  author?: string;
  colorTheme?: {
    accent: string;       // Tailwind blue/teal accent class, e.g. "text-blue-700"
    borderAccent: string; // e.g. "border-blue-400"
    glow: string;         // e.g. "shadow-blue-500/20"
    bgLight: string;      // e.g. "bg-blue-50/50"
  };
  isCustom?: boolean;
}
