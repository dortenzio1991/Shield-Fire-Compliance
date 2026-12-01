import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

export const steps = [
  {
    n: "01",
    title: "Free walkthrough",
    body: "We visit your riser room, note your systems and risers, and check where your current record stands.",
  },
  {
    n: "02",
    title: "Written proposal",
    body: "Your monthly rate, any annual or testing work your building needs, and a start date. Rates are confirmed within one business day.",
  },
  {
    n: "03",
    title: "Monthly visit",
    body: "An FDNY Certificate of Fitness holder inspects your systems and makes the logbook entry at the riser.",
  },
  {
    n: "04",
    title: "Same day report",
    body: "Every checkpoint marked pass or fail and photographed, plus a photo of the logbook entry.",
  },
  {
    n: "05",
    title: "Deficiencies handled",
    body: "You hear about problems the day we find them. We quote the fix in writing and manage it once you approve.",
  },
];

export function HowItWorks() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <Container>
        <div className="max-w-3xl">
          <Reveal>
            <Eyebrow index="03">How it works</Eyebrow>
          </Reveal>
          <Reveal delay={0.05}>
            <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-navy sm:text-[2.6rem]">
              From first call to a record you can check.
            </h2>
          </Reveal>
        </div>

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map((step) => (
            <RevealItem key={step.n}>
              <div className="card card-hover h-full">
                <span className="font-mono text-sm font-medium tracking-widest text-gold">
                  {step.n}
                </span>
                <div className="mt-4 h-px w-full bg-hairline" />
                <h3 className="mt-4 font-display text-lg font-semibold text-navy">
                  {step.title}
                </h3>
                <p className="mt-2.5 font-body text-[15px] leading-relaxed text-slate">
                  {step.body}
                </p>
              </div>
            </RevealItem>
          ))}
        </RevealGroup>

        <Reveal delay={0.1}>
          <p className="mt-8 max-w-3xl font-body text-sm leading-relaxed text-slate">
            The official logbook stays at your building for at least three years,
            as FDNY requires. FDNY also requires the certificate holder to report
            any defect still uncorrected after 30 days. We flag every deficiency
            well before that point so it never gets there.
          </p>
        </Reveal>
      </Container>
    </section>
  );
}
