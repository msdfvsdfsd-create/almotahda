export type Accent =
  | "blue"
  | "teal"
  | "amber"
  | "cyan"
  | "rose"
  | "violet"
  | "navy"
  | "gold"
  | "turquoise";

/** Gradient for icon tiles — Corporate Premium palette */
export const accentGradient: Record<Accent, string> = {
  blue: "from-sky-500 to-blue-700",
  teal: "from-[#087F9B] to-teal-800",
  amber: "from-amber-400 to-orange-600",
  cyan: "from-cyan-500 to-sky-700",
  rose: "from-rose-400 to-pink-600",
  violet: "from-violet-500 to-purple-700",
  navy: "from-[#102B40] to-slate-900",
  gold: "from-[#E9AD55] to-amber-600",
  turquoise: "from-[#13B8B0] to-teal-700",
};

/** Soft tint backgrounds for chips and icon wells. */
export const accentSoft: Record<Accent, string> = {
  blue: "bg-sky-50 text-sky-700",
  teal: "bg-teal-50 text-[#087F9B]",
  amber: "bg-amber-50 text-amber-700",
  cyan: "bg-cyan-50 text-cyan-700",
  rose: "bg-rose-50 text-rose-700",
  violet: "bg-violet-50 text-violet-700",
  navy: "bg-navy-50 text-[#102B40]",
  gold: "bg-amber-50 text-amber-800",
  turquoise: "bg-teal-50 text-[#13B8B0]",
};
