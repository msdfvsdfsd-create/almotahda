export type Accent = "blue" | "teal" | "amber" | "cyan" | "rose" | "violet";

/** Gradient for icon tiles — pairs with brand navy/orange. */
export const accentGradient: Record<Accent, string> = {
  blue: "from-sky-500 to-blue-700",
  teal: "from-teal-500 to-emerald-700",
  amber: "from-amber-400 to-orange-600",
  cyan: "from-cyan-500 to-sky-700",
  rose: "from-rose-400 to-pink-600",
  violet: "from-violet-500 to-purple-700",
};

/** Soft tint backgrounds for chips and icon wells. */
export const accentSoft: Record<Accent, string> = {
  blue: "bg-sky-50 text-sky-700",
  teal: "bg-emerald-50 text-emerald-700",
  amber: "bg-amber-50 text-amber-700",
  cyan: "bg-cyan-50 text-cyan-700",
  rose: "bg-rose-50 text-rose-700",
  violet: "bg-violet-50 text-violet-700",
};
