export const s = {
  section:
    "relative overflow-hidden border-t border-orange-500/20 bg-zinc-900 py-20 text-white",
  container: "relative mx-auto max-w-6xl px-6",
  fadeLeft:
    "pointer-events-none absolute inset-y-0 left-0 z-10 w-8 bg-gradient-to-r from-zinc-900 to-transparent lg:hidden",
  fadeRight:
    "pointer-events-none absolute inset-y-0 right-0 z-10 w-8 bg-gradient-to-l from-zinc-900 to-transparent lg:hidden",
  track:
    "flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] lg:grid lg:grid-cols-2 lg:overflow-visible lg:pb-0 lg:snap-none xl:grid-cols-4 [&::-webkit-scrollbar]:hidden",
  card: "flex min-h-[260px] w-[min(80vw,360px)] shrink-0 snap-start flex-col justify-between rounded-2xl border border-white/10 bg-zinc-950 p-8 shadow-lg shadow-black/20 transition hover:border-orange-500/40 hover:shadow-orange-950/20 lg:w-auto lg:shrink",
  quote:
    "text-lg font-light leading-relaxed tracking-wide text-zinc-200 sm:text-xl",
  footer: "mt-8 flex flex-col gap-2",
  name: "text-base font-semibold text-white",
  role: "w-fit rounded-full border border-orange-500/30 bg-orange-500/10 px-3 py-1 text-xs font-medium uppercase tracking-wider text-orange-300",
} as const;
