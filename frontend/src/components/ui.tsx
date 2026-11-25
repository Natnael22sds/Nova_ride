const focus =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F0B010]";

export const ui = {
  font: "font-['Plus_Jakarta_Sans',system-ui,sans-serif]",
  container: "mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8",
  gold: "text-[#F0B010]",
  goldDark: "text-[#9A6B00]",
  btnPrimary: `inline-flex items-center justify-center rounded-md bg-[#F0B010] px-5 py-3 text-sm font-semibold text-black transition-colors hover:bg-[#F8C018] ${focus}`,
  btnDark: `inline-flex items-center justify-center rounded-md bg-black px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-neutral-800 ${focus}`,
  btnOutline: `inline-flex items-center justify-center rounded-md border border-white/30 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 ${focus}`,
  focus,
};