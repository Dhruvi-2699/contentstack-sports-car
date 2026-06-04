export const s = {
  header: "sticky top-0 z-50 border-b border-white/10 bg-zinc-950",
  container:
    "mx-auto flex max-w-6xl items-center justify-between gap-6 px-6 py-4",
  logoLink: "relative flex shrink-0 items-center",
  logo: "h-10 w-auto object-contain",
  nav: "hidden items-center gap-1 md:flex",
  navLink:
    "rounded-lg px-4 py-2 text-sm font-medium text-zinc-300 transition hover:bg-white/5 hover:text-orange-300",
  cta: "shrink-0 rounded-full bg-orange-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400",
} as const;
