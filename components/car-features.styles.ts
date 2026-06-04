export const s = {
  section:
    "relative border-t border-orange-500/20 bg-zinc-900 py-24 text-white",
  divider:
    "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-orange-500/50 to-transparent",
  container: "relative mx-auto max-w-6xl px-6",
  panel:
    "rounded-3xl border border-white/5 bg-zinc-950/60 p-8 sm:p-10 lg:p-12",
  grid: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6",
  card: "group relative flex flex-col overflow-hidden rounded-xl border border-white/10 bg-zinc-900 p-6 transition hover:border-orange-500/30 hover:bg-zinc-800/80",
  accent:
    "absolute left-0 top-0 h-full w-1 bg-gradient-to-b from-orange-400 to-orange-600 opacity-80 transition group-hover:opacity-100",
  imageWrap:
    "relative -mx-6 -mt-6 mb-5 aspect-video overflow-hidden border-b border-white/10",
  image: "h-full w-full object-cover transition duration-300 group-hover:scale-105",
  cardBody: "flex flex-1 flex-col gap-2 pl-3",
  cardTitle: "text-xl font-semibold text-white",
  cardDesc: "text-sm leading-relaxed text-zinc-400",
} as const;
