import type { Metadata } from "next";
import CertificatesGrid from "@/components/certificates/CertificatesGrid";
import { Reveal, RevealItem } from "@/components/Reveal";
import { certificates } from "@/data/portfolio";

export const metadata: Metadata = {
  title: "Certificates",
  description: "Degrees, developer programs and certifications in cloud, web and data earned by Yared Gari.",
};

const degrees = [
  {
    level: "M.Sc · 2011 — 2012",
    name: "Hydraulic Engineering",
    org: "Bahir Dar Institute of Technology",
    dark: true,
  },
  {
    level: "B.Sc · 2005 — 2009",
    name: "Water Resource Engineering",
    org: "Bahir Dar University",
    dark: false,
  },
];

export default function CertificatesPage() {
  return (
    <main className="mx-auto flex w-full max-w-[1240px] flex-col gap-12 px-4 pb-24 pt-12 sm:px-5 sm:pt-14">
      <div className="flex flex-wrap items-end justify-between gap-8">
        <Reveal className="flex max-w-[760px] flex-col gap-4">
          <span className="eyebrow">Certificates &amp; achievements</span>
          <h1 className="h-page">
            Always <span className="text-coral-text">learning.</span>
          </h1>
          <p className="max-w-[600px] text-lg text-slate">
            Two engineering degrees, three developer programs and a steady stack of certifications in
            cloud, web and data.
          </p>
        </Reveal>
        <Reveal stagger={0.1} as="ul" className="flex gap-3" aria-label="Totals">
          <RevealItem as="li" className="flex min-w-[120px] flex-col rounded-3xl bg-ink px-6 py-5 text-alice">
            <span className="font-display text-4xl font-semibold leading-[1.1] text-coral">{certificates.length}</span>
            <span className="text-[13px]">certificates</span>
          </RevealItem>
          <RevealItem as="li" className="flex min-w-[120px] flex-col rounded-3xl bg-blush px-6 py-5">
            <span className="font-display text-4xl font-semibold leading-[1.1]">{degrees.length}</span>
            <span className="text-[13px]">degrees</span>
          </RevealItem>
        </Reveal>
      </div>

      <section aria-label="Degrees">
        <Reveal stagger={0.1} as="ul" className="grid gap-4 md:grid-cols-2">
          {degrees.map((d) => (
            <RevealItem
              as="li"
              key={d.name}
              className={`lift flex flex-col gap-3 rounded-[28px] p-8 ${d.dark ? "bg-ink text-alice" : "bg-white"}`}
            >
              <span className={`font-mono text-[13px] uppercase ${d.dark ? "text-coral" : "text-coral-deep"}`}>{d.level}</span>
              <h2 className="font-display text-[26px] font-semibold leading-[1.15] tracking-[-0.02em]">{d.name}</h2>
              <span className={`text-[15px] ${d.dark ? "text-fog" : "text-slate"}`}>{d.org}</span>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      <section aria-label="Certificates" className="flex flex-col gap-8">
        <CertificatesGrid certificates={certificates} />
      </section>
    </main>
  );
}
