/** Shared class recipes so buttons and pills stay identical across pages. */

const base =
  "group inline-flex items-center justify-center gap-2.5 rounded-full font-bold transition-[background-color,color,border-color,transform] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.97]";

export const btn = {
  coral: `${base} min-h-[52px] bg-coral px-[26px] py-4 text-ink hover:bg-blush`,
  outlineLight: `${base} min-h-[52px] border-[1.5px] border-alice/35 px-[26px] py-4 font-semibold text-alice hover:border-white hover:bg-white hover:text-ink`,
  dark: `${base} min-h-12 bg-ink px-6 py-3.5 font-semibold text-alice hover:bg-coral hover:text-ink`,
  darkLg: `${base} min-h-14 bg-ink px-[30px] py-[18px] text-[17px] text-alice hover:bg-alice hover:text-ink`,
};

/** Arrow that nudges on parent hover. */
export const nudge =
  "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5";

export const segmented = "flex flex-wrap gap-1 rounded-[28px] bg-white p-1.5";
