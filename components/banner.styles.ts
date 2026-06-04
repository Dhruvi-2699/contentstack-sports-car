export const s = {
  section: "relative overflow-hidden bg-zinc-950 text-white",
  glowLeft:
    "pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-orange-500/20 blur-3xl",
  glowRight:
    "pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-amber-400/10 blur-3xl",
  container:
    "relative mx-auto grid max-w-6xl gap-12 px-6 py-16 lg:grid-cols-2 lg:items-center lg:gap-16 lg:py-24",
  content: "flex flex-col gap-6",
  eyebrow:
    "w-fit rounded-full border border-orange-500/40 bg-orange-500/10 px-4 py-1 text-sm font-medium tracking-wide text-orange-300",
  title:
    "font-sans text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl",
  body: "max-w-xl text-lg leading-relaxed text-zinc-300 [&_li]:mt-2 [&_p]:mb-3 [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-5",
  ctaWrap: "pt-2",
  cta: "inline-flex items-center gap-2 rounded-full bg-orange-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition hover:bg-orange-400 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-orange-400",
  figure: "relative mx-auto w-full max-w-lg lg:max-w-none",
  imageGlow:
    "absolute -inset-4 rounded-3xl bg-gradient-to-br from-orange-500/30 to-amber-600/10 blur-2xl",
  imageFrame:
    "relative overflow-hidden rounded-2xl border border-white/10 bg-zinc-900 shadow-2xl shadow-orange-950/50",
  image: "h-auto w-full object-cover",
  caption: "mt-3 text-center text-sm text-zinc-500",
} as const;
