import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

const offers = [
  {
    title: "Monthly inspections",
    body: "Sprinkler and standpipe, on a standing schedule, with a logbook entry every visit.",
  },
  {
    title: "Same day reports",
    body: "Photos of every checkpoint and of the logbook entry, in your inbox before the end of the day.",
  },
  {
    title: "Deficiencies flagged fast",
    body: "You hear about a problem the day we find it, with photos and a plain explanation.",
  },
  {
    title: "Testing and repairs",
    body: "Annual inspections, main drain, backflow and repair work, scheduled and managed through Shield on the same record.",
  },
];

export function Problem() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <Container>
        <div className="max-w-3xl">
          <Reveal>
            <Eyebrow index="01">The problem</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-navy sm:text-[2.6rem]">
              Most managers can&apos;t confirm the monthly inspection actually
              happened.
            </h2>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-5 font-body text-lg leading-relaxed text-slate">
              Your building probably already has a sprinkler company doing the
              monthly. The question is whether you can prove it. Visits run late,
              get skipped, or get logged without anyone on site, and you usually
              find out when FDNY does.
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.1}>
          <h3 className="mt-16 font-display text-2xl font-bold tracking-tight text-navy">
            One company for the whole compliance picture.
          </h3>
        </Reveal>
        <RevealGroup className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {offers.map((o) => (
            <RevealItem key={o.title}>
              <div className="card card-hover h-full">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-navy">
                  <Check size={20} strokeWidth={3} className="text-gold" />
                </span>
                <h4 className="mt-5 font-display text-lg font-semibold text-navy">
                  {o.title}
                </h4>
                <p className="mt-3 font-body text-[15px] leading-relaxed text-slate">
                  {o.body}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </section>
  );
}
