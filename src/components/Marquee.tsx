export default function Marquee({ items }: { items: string[] }) {
  const loop = [...items, ...items];
  return (
    <section aria-label="Skills ticker" className="mt-16 overflow-hidden bg-ink py-[22px] text-alice sm:mt-[72px]">
      {/* Screen readers get the list once; the duplicated, moving track is decorative. */}
      <p className="sr-only">{items.join(", ")}</p>
      <div
        aria-hidden="true"
        className="marquee-track flex w-max animate-marquee gap-12 whitespace-nowrap font-display text-lg font-medium sm:text-[22px]"
      >
        {loop.map((t, i) => (
          <span key={i} className="inline-flex items-center gap-12">
            {t}
            <span className="text-coral">✳</span>
          </span>
        ))}
      </div>
    </section>
  );
}
