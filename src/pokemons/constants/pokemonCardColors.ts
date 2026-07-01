export const TYPE_COLORS: Record<
  string,
  { bg: string; text: string; glow: string }
> = {
  fire: {
    bg: "bg-orange-500",
    text: "text-orange-100",
    glow: "shadow-orange-500/50",
  },
  water: {
    bg: "bg-blue-500",
    text: "text-blue-100",
    glow: "shadow-blue-500/50",
  },
  grass: {
    bg: "bg-green-500",
    text: "text-green-100",
    glow: "shadow-green-500/50",
  },
  electric: {
    bg: "bg-yellow-400",
    text: "text-yellow-900",
    glow: "shadow-yellow-400/50",
  },
  psychic: {
    bg: "bg-pink-500",
    text: "text-pink-100",
    glow: "shadow-pink-500/50",
  },
  ice: {
    bg: "bg-cyan-400",
    text: "text-cyan-900",
    glow: "shadow-cyan-400/50",
  },
  dragon: {
    bg: "bg-indigo-600",
    text: "text-indigo-100",
    glow: "shadow-indigo-600/50",
  },
  dark: {
    bg: "bg-neutral-700",
    text: "text-neutral-100",
    glow: "shadow-neutral-700/50",
  },
  fairy: {
    bg: "bg-rose-400",
    text: "text-rose-100",
    glow: "shadow-rose-400/50",
  },
  fighting: {
    bg: "bg-red-600",
    text: "text-red-100",
    glow: "shadow-red-600/50",
  },
  poison: {
    bg: "bg-purple-500",
    text: "text-purple-100",
    glow: "shadow-purple-500/50",
  },
  ground: {
    bg: "bg-amber-600",
    text: "text-amber-100",
    glow: "shadow-amber-600/50",
  },
  rock: {
    bg: "bg-stone-500",
    text: "text-stone-100",
    glow: "shadow-stone-500/50",
  },
  bug: {
    bg: "bg-lime-500",
    text: "text-lime-100",
    glow: "shadow-lime-500/50",
  },
  ghost: {
    bg: "bg-violet-700",
    text: "text-violet-100",
    glow: "shadow-violet-700/50",
  },
  steel: {
    bg: "bg-slate-400",
    text: "text-slate-900",
    glow: "shadow-slate-400/50",
  },
  flying: {
    bg: "bg-sky-400",
    text: "text-sky-900",
    glow: "shadow-sky-400/50",
  },
  normal: {
    bg: "bg-gray-400",
    text: "text-gray-900",
    glow: "shadow-gray-400/50",
  },
};

export const CARD_BACKGROUNDS: Record<string, string> = {
  fire: "from-orange-900/80 via-red-900/60 to-card",
  water: "from-blue-900/80 via-cyan-900/60 to-card",
  grass: "from-green-900/80 via-emerald-900/60 to-card",
  electric: "from-yellow-900/80 via-amber-900/60 to-card",
  psychic: "from-pink-900/80 via-rose-900/60 to-card",
  ice: "from-cyan-900/80 via-sky-900/60 to-card",
  dragon: "from-indigo-900/80 via-blue-900/60 to-card",
  dark: "from-neutral-900/80 via-gray-900/60 to-card",
  fairy: "from-rose-900/80 via-pink-900/60 to-card",
  fighting: "from-red-900/80 via-orange-900/60 to-card",
  poison: "from-purple-900/80 via-violet-900/60 to-card",
  ground: "from-amber-900/80 via-yellow-900/60 to-card",
  rock: "from-stone-900/80 via-gray-900/60 to-card",
  bug: "from-lime-900/80 via-green-900/60 to-card",
  ghost: "from-violet-900/80 via-purple-900/60 to-card",
  steel: "from-slate-800/80 via-gray-800/60 to-card",
  flying: "from-sky-900/80 via-blue-900/60 to-card",
  normal: "from-gray-800/80 via-slate-800/60 to-card",
};
