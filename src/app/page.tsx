import Link from "next/link";
import Hero from "@/components/home/Hero";
import SkillsTabs from "@/components/home/SkillsTabs";
import SmallBusiness from "@/components/home/SmallBusiness";
import OutcomeLines from "@/components/OutcomeLines";
import Marquee from "@/components/Marquee";
import SectionHeading from "@/components/SectionHeading";
import { Reveal, RevealItem } from "@/components/Reveal";
import { ArrowRight, ArrowUpRight } from "@/components/icons";
import { btn, nudge } from "@/lib/ui";
import { aiProjects, education, featured, jobs, profile, ticker } from "@/data/portfolio";

const cardTones = ["bg-white", "bg-alice border border-ink/10"];

const eduTone = {
  white: "bg-white",
  ink: "bg-ink text-alice",
  blush: "bg-blush",
} as const;

export default function Home() {
  return (
    <main className="bg-mist">
      <Hero />
      <Marquee items={ticker} />

      {/* ── AI help for small businesses (content: src/data/smallBusiness.ts) ── */}
      <SmallBusiness eyebrow="(01) For small businesses" />

      {/* ── About ── */}
      <section
        id="about"
        aria-labelledby="about-title"
        className="mx-auto flex max-w-[1240px] flex-col gap-10 px-4 pb-8 pt-20 sm:px-5 md:flex-row md:gap-14 md:pt-28"
      >
        <SectionHeading
          eyebrow="(02) About me"
          title={<span id="about-title">From the Nile to neural nets.</span>}
          className="md:flex-[1_1_0%] [&_h2]:text-[clamp(30px,3.4vw,44px)]"
        />
        <Reveal stagger={0.1} className="flex flex-col gap-5 text-[17px] text-ink-soft sm:text-lg md:flex-[2_1_0%]">
          <RevealItem as="p" className="text-[21px] font-medium leading-[1.45] text-ink sm:text-2xl">
            I grew up in Ethiopia fascinated by how things work — first rivers and dams, then computers.
            Today I combine both: engineering judgment and production code, multiplied by AI.
          </RevealItem>
          <RevealItem as="p">
            I earned my bachelor’s and master’s in hydraulic and water resource engineering at Bahir Dar
            University, taught and mentored undergraduates for seven years, and published research with
            UW–Madison and the University of Calgary. Two bootcamps later I was shipping software at
            McKinsey &amp; Company.
          </RevealItem>
          <RevealItem as="p">
            Now I build AI products end to end — multi-agent platforms, rules engines that read zoning
            code, and automation pipelines — where domain expertise decides whether the output can be
            trusted.
          </RevealItem>
          <RevealItem className="flex flex-col gap-3 rounded-[28px] bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:gap-6">
            <div className="flex flex-col gap-1.5">
              <span className="font-mono text-xs uppercase tracking-[0.08em] text-coral-deep">Teaching &amp; workshops</span>
              <p className="text-[16px] text-ink">
                Seven years of teaching university engineering courses now shapes the free, plain-language AI
                workshops I offer small business owners.
              </p>
            </div>
            <a
              href="#workshops"
              className="group inline-flex min-h-11 shrink-0 items-center gap-2 font-bold text-coral-deep transition-colors hover:text-ink"
            >
              See workshops <ArrowRight size={16} className={nudge} />
            </a>
          </RevealItem>
        </Reveal>
      </section>

      {/* ── AI work ── */}
      <section
        id="ai-work"
        aria-labelledby="ai-title"
        className="mx-auto flex max-w-[1240px] flex-col gap-10 px-4 pb-8 pt-20 sm:px-5 md:pt-24"
      >
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading
            eyebrow="(03) AI work"
            title={<span id="ai-title">Agents, rules engines &amp; automation for real industries.</span>}
            className="max-w-[760px]"
          />
          <Reveal delay={0.1}>
            <Link href="/projects" className={btn.dark}>
              All projects <ArrowRight className={nudge} />
            </Link>
          </Reveal>
        </div>

        {/* AI grid */}
        <Reveal stagger={0.08} className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {aiProjects.map((p, i) => (
            <RevealItem
              as="article"
              key={p.name}
              className={`lift flex min-h-[320px] flex-col gap-5 rounded-[28px] p-7 ${cardTones[i % 2]}`}
            >
              <div className="flex items-start justify-between gap-3">
                <span className="font-display text-[44px] font-semibold leading-none tracking-[-0.04em] text-coral-text" aria-hidden="true">
                  0{i + 1}
                </span>
                <span className="text-right font-mono text-xs uppercase tracking-[0.06em]">{p.kind}</span>
              </div>
              <div className="flex flex-1 flex-col gap-2.5">
                <h3 className="font-display text-2xl font-semibold leading-[1.1] tracking-[-0.02em]">{p.name}</h3>
                <span className="text-[13px] font-bold tracking-[0.02em]">{p.role}</span>
                <OutcomeLines outcome={p.outcome} />
                <p className="text-[15px] text-ink-soft">{p.desc}</p>
              </div>
              <ul className="flex flex-wrap gap-1.5" aria-label="Tech">
                {p.tags.map((t) => (
                  <li key={t} className="rounded-full bg-blush px-3 py-1 font-mono text-xs">
                    {t}
                  </li>
                ))}
              </ul>
            </RevealItem>
          ))}
        </Reveal>

        {/* Featured YACC (shown after the outcome-led product cards) */}
        <Reveal as="article" className="lift flex flex-col gap-10 rounded-[32px] bg-ink p-[clamp(24px,4vw,48px)] text-alice lg:flex-row">
          <div className="flex min-w-0 flex-col gap-5 lg:flex-[1.15_1_0%]">
            <ul className="flex flex-wrap gap-2 font-mono text-xs uppercase" aria-label="Tags">
              {featured.tags.map((t, i) => (
                <li
                  key={t}
                  className={`rounded-full px-3 py-1.5 ${i === 0 ? "bg-coral font-medium text-ink" : "border border-alice/30"}`}
                >
                  {t}
                </li>
              ))}
            </ul>
            <h3 className="font-display text-[clamp(26px,3vw,40px)] font-semibold leading-[1.08] tracking-[-0.03em]">
              {featured.name}
            </h3>
            <OutcomeLines outcome={featured.outcome} tone="dark" />
            <p className="text-[17px] text-fog">{featured.desc}</p>
            <ul className="grid gap-2.5 text-[15px] sm:grid-cols-2">
              {featured.bullets.map((b) => (
                <li key={b} className="flex gap-2.5">
                  <span className="text-coral" aria-hidden="true">→</span>
                  {b}
                </li>
              ))}
            </ul>
            <a
              href={featured.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex min-h-11 items-center gap-1.5 self-start font-bold text-coral transition-colors hover:text-alice"
            >
              View repository <ArrowUpRight size={16} className={nudge} />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>

          {/* Org chart illustration */}
          <div
            aria-hidden="true"
            className="flex min-w-0 flex-col items-center gap-3.5 rounded-3xl bg-alice p-5 font-mono text-xs text-ink sm:p-7 lg:flex-[1_1_0%]"
          >
            <div className="flex self-stretch justify-between text-slate">
              <span>yacc / org-chart</span>
              <span className="text-coral-deep">
                <span className="inline-block animate-pulse-dot">●</span> live
              </span>
            </div>
            <div className="rounded-full border-[1.5px] border-ink px-5 py-3 font-medium">HUMAN · CEO</div>
            <div className="h-5 w-0.5 bg-coral" />
            <div className="rounded-full bg-coral px-5 py-3 font-medium">LEAD AGENT</div>
            <div className="h-0.5 w-[72%] bg-coral" />
            <div className="grid w-full grid-cols-3 gap-2.5">
              {["R&D", "CODE", "CONTENT"].map((d) => (
                <div key={d} className="rounded-[14px] bg-ink px-1 py-3 text-center text-alice">
                  {d}
                </div>
              ))}
              {[0, 1, 2].map((i) => (
                <div key={i} className="rounded-[14px] border-[1.5px] border-dashed border-ink/40 px-1 py-3 text-center">
                  + temp
                </div>
              ))}
            </div>
            <div className="mt-1.5 self-stretch rounded-[14px] bg-white p-3.5 leading-[1.8]">
              <div><span className="text-coral-deep">◆ lead</span> planned 4 tasks · hired 1 temp</div>
              <div><span className="text-coral-deep">◆ research</span> pulled rules · HB 1110</div>
              <div><span className="text-coral-deep">✓ lead</span> reviewed → sent to CEO</div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ── Skills ── */}
      <section id="skills" aria-label="Skills" className="mx-auto flex max-w-[1240px] flex-col gap-8 px-4 pb-8 pt-20 sm:px-5 md:pt-24">
        <SkillsTabs
          heading={
            <SectionHeading eyebrow="(04) Skills" title="Layers most engineers don’t combine." className="max-w-[680px]" />
          }
        />
      </section>

      {/* ── Experience ── */}
      <section id="experience" aria-labelledby="exp-title" className="mx-auto flex max-w-[1240px] flex-col gap-8 px-4 pb-8 pt-20 sm:px-5 md:pt-24">
        <SectionHeading eyebrow="(05) Experience" title={<span id="exp-title">15 years of building things.</span>} />
        <Reveal as="ol" stagger={0.07} className="border-t-[1.5px] border-ink">
          {jobs.map((j) => (
            <RevealItem
              as="li"
              key={j.title + j.org}
              className="grid gap-x-10 gap-y-3 border-b border-ink/20 px-2 py-7 transition-colors duration-300 hover:bg-white sm:px-4 md:grid-cols-[180px_minmax(0,1fr)_minmax(0,1.2fr)] md:items-baseline"
            >
              <span className="font-mono text-sm text-coral-deep">{j.when}</span>
              <div className="flex flex-col gap-1">
                <h3 className="font-display text-xl font-semibold tracking-[-0.02em] sm:text-[22px]">{j.title}</h3>
                <span className="text-[15px] font-bold">{j.org}</span>
              </div>
              <div className="flex flex-col gap-2 text-[15px] text-slate">
                <p>{j.desc}</p>
                {j.highlight?.confirmed && <p className="font-semibold text-ink">{j.highlight.text}</p>}
              </div>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* ── Education ── */}
      <section id="education" aria-labelledby="edu-title" className="mx-auto flex max-w-[1240px] flex-col gap-8 px-4 pb-8 pt-20 sm:px-5 md:pt-24">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <SectionHeading eyebrow="(06) Education" title={<span id="edu-title">Degrees &amp; bootcamps.</span>} />
          <Reveal delay={0.1}>
            <Link href="/certificates" className="group inline-flex min-h-11 items-center gap-2 font-bold text-coral-deep transition-colors hover:text-ink">
              See all certificates <ArrowRight size={16} className={nudge} />
            </Link>
          </Reveal>
        </div>
        <Reveal as="ul" stagger={0.07} className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-5">
          {education.map((e) => (
            <RevealItem
              as="li"
              key={e.name}
              className={`lift flex min-h-[180px] flex-col gap-2.5 rounded-3xl p-6 ${eduTone[e.tone]}`}
            >
              <span className="font-mono text-[13px]">{e.when}</span>
              <h3 className="font-display text-lg font-semibold leading-[1.2] tracking-[-0.02em]">{e.name}</h3>
              <span className="mt-auto text-sm">{e.org}</span>
            </RevealItem>
          ))}
        </Reveal>
      </section>

      {/* ── CTA ── */}
      <section className="mx-auto max-w-[1240px] px-4 pb-16 pt-20 sm:px-5 md:pt-24">
        <Reveal className="flex flex-wrap items-end justify-between gap-8 rounded-[40px] bg-coral p-[clamp(28px,6vw,80px)] text-ink">
          <h2 className="min-w-0 flex-[1_1_520px] font-display text-[clamp(32px,5vw,68px)] font-semibold leading-[1.04] tracking-[-0.04em] text-balance">
            Got a workflow that should run itself?
          </h2>
          <div className="flex flex-col items-start gap-3">
            <Link href="/contact" className={btn.darkLg}>
              Let’s talk <ArrowRight className={nudge} />
            </Link>
            <a href={`mailto:${profile.email}`} className="inline-flex min-h-11 items-center font-bold text-ink underline decoration-ink/30 underline-offset-4 transition-colors hover:decoration-ink">
              {profile.email}
            </a>
          </div>
        </Reveal>
      </section>
    </main>
  );
}
