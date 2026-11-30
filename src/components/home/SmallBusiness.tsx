import Link from "next/link";
import SectionHeading from "@/components/SectionHeading";
import { Reveal, RevealItem } from "@/components/Reveal";
import { ArrowRight, Inventory, Megaphone, Pin, Records, Reply, Shield } from "@/components/icons";
import { btn, nudge } from "@/lib/ui";
import { isFilled } from "@/lib/content";
import { smallBusiness as sb, type HelpIcon } from "@/data/smallBusiness";

const icons: Record<HelpIcon, (p: { size?: number }) => React.ReactNode> = {
  reply: Reply,
  inventory: Inventory,
  megaphone: Megaphone,
  records: Records,
  shield: Shield,
};

const iconTones = ["bg-blush", "bg-coral", "bg-alice border border-ink/10"];

export default function SmallBusiness({ eyebrow }: { eyebrow: string }) {
  const caseStudies = sb.caseStudies.filter((c) => Object.values(c).every((v) => isFilled(v)));
  const testimonials = sb.testimonials.filter(
    (t) => t.permission === true && isFilled(t.quote) && isFilled(t.name) && isFilled(t.role),
  );

  return (
    <section
      id="small-business"
      aria-labelledby="sb-title"
      className="mx-auto flex max-w-[1240px] scroll-mt-28 flex-col gap-10 px-4 pb-8 pt-20 sm:px-5 md:pt-28"
    >
      <div className="flex flex-col gap-10 md:flex-row md:gap-14">
        <SectionHeading
          eyebrow={eyebrow}
          title={<span id="sb-title">{sb.title}</span>}
          className="md:flex-[1_1_0%] [&_h2]:text-[clamp(30px,3.4vw,44px)]"
        />
        <Reveal className="flex flex-col gap-6 md:flex-[2_1_0%]">
          <p className="text-[21px] font-medium leading-[1.45] text-ink sm:text-2xl">{sb.intro}</p>
        </Reveal>
      </div>

      {/* What I can help with */}
      <div className="flex flex-col gap-5">
        <h3 className="font-mono text-xs uppercase tracking-[0.08em] text-coral-deep">{sb.helpHeading}</h3>
        <Reveal as="ul" stagger={0.07} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {sb.helpWith.map((h, i) => {
            const Icon = icons[h.icon];
            return (
              <RevealItem
                as="li"
                key={h.text}
                className="lift flex min-h-[168px] flex-col justify-between gap-6 rounded-[28px] bg-white p-7"
              >
                <span className={`flex size-12 items-center justify-center rounded-full text-ink ${iconTones[i % 3]}`}>
                  <Icon size={22} />
                </span>
                <p className="font-display text-lg font-semibold leading-[1.25] tracking-[-0.02em]">{h.text}</p>
              </RevealItem>
            );
          })}
          <RevealItem as="li" className="flex min-h-[168px] flex-col justify-between gap-6 rounded-[28px] bg-coral p-7">
            <p className="font-display text-lg font-semibold leading-[1.25] tracking-[-0.02em]">
              Not sure where AI fits? Start with one free session.
            </p>
            <Link href={sb.cta.href} className={`${btn.dark} self-start`}>
              {sb.cta.label} <ArrowRight className={nudge} />
            </Link>
          </RevealItem>
        </Reveal>
      </div>

      {/* Workshops + area served */}
      <Reveal stagger={0.1} className="flex flex-col gap-4 lg:flex-row">
        <RevealItem
          id="workshops"
          className="flex scroll-mt-28 flex-col gap-5 rounded-[32px] bg-ink p-[clamp(24px,4vw,48px)] text-alice lg:flex-[1.6_1_0%]"
        >
          <span className="font-mono text-xs uppercase tracking-[0.08em] text-coral">{sb.workshopsHeading}</span>
          <p className="text-[17px] text-fog">{sb.workshopsIntro}</p>
          <ul className="flex flex-col gap-3">
            {sb.workshops.map((w) => (
              <li
                key={w}
                className="flex gap-3 rounded-[20px] border border-alice/20 px-5 py-4 font-display text-lg font-semibold leading-[1.25] tracking-[-0.02em]"
              >
                <span className="text-coral" aria-hidden="true">→</span>
                {w}
              </li>
            ))}
          </ul>
        </RevealItem>
        <RevealItem className="flex flex-col justify-between gap-6 rounded-[32px] border border-ink/10 bg-alice p-[clamp(24px,4vw,48px)] lg:flex-[1_1_0%]">
          <div className="flex flex-col gap-4">
            <span className="flex size-12 items-center justify-center rounded-full bg-coral text-ink">
              <Pin size={22} />
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.08em] text-coral-deep">{sb.areaHeading}</span>
            <p className="font-display text-2xl font-semibold leading-[1.2] tracking-[-0.02em]">{sb.area}</p>
          </div>
          <Link
            href={sb.cta.href}
            className="group inline-flex min-h-11 items-center gap-2 self-start font-bold text-coral-deep transition-colors hover:text-ink"
          >
            {sb.cta.label} <ArrowRight size={16} className={nudge} />
          </Link>
        </RevealItem>
      </Reveal>

      {/* Case studies — hidden until a fully filled-in entry exists */}
      {caseStudies.length > 0 && (
        <Reveal as="ul" stagger={0.08} className="grid gap-4 lg:grid-cols-2">
          {caseStudies.map((c) => (
            <RevealItem as="li" key={c.businessType + c.problem} className="flex flex-col gap-4 rounded-[28px] bg-white p-7">
              <span className="font-mono text-xs uppercase tracking-[0.06em] text-coral-deep">Case study · {c.businessType}</span>
              <dl className="flex flex-col gap-3 text-[15px]">
                <div>
                  <dt className="font-bold">Problem</dt>
                  <dd className="text-slate">{c.problem}</dd>
                </div>
                <div>
                  <dt className="font-bold">What we did</dt>
                  <dd className="text-slate">{c.whatWeDid}</dd>
                </div>
                <div>
                  <dt className="font-bold">Result</dt>
                  <dd className="text-slate">{c.result}</dd>
                </div>
              </dl>
              <blockquote className="border-l-2 border-coral pl-4 font-display text-lg font-medium leading-[1.3]">
                “{c.ownerQuote}”
              </blockquote>
            </RevealItem>
          ))}
        </Reveal>
      )}

      {/* Testimonials — only entries with permission given */}
      {testimonials.length > 0 && (
        <Reveal as="ul" stagger={0.08} className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t) => (
            <RevealItem as="li" key={t.name + t.quote} className="flex flex-col gap-4 rounded-[28px] bg-white p-7">
              <blockquote className="flex flex-col gap-3">
                <p className="font-display text-lg font-medium leading-[1.3]">“{t.quote}”</p>
                <footer className="text-sm text-slate">
                  <span className="font-bold text-ink">{t.name}</span> · {t.role}
                </footer>
              </blockquote>
            </RevealItem>
          ))}
        </Reveal>
      )}
    </section>
  );
}
