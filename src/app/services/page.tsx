import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Monthly sprinkler and standpipe inspections, annual inspections, testing and repairs for NYC buildings, handled by one accountable company.",
};

const services = [
  {
    tag: "Every month",
    title: "Monthly inspections",
    body: "Sprinkler systems: gauges, control valves and visible components checked against code every month. Standpipe systems: gauges, hose valves and fire department connections, recorded checkpoint by checkpoint. The quarterly visual inspection is included at no extra charge.",
  },
  {
    tag: "Once a year",
    title: "Annual inspection",
    body: "The annual sprinkler inspection, including a walk of the visible sprinkler heads, quoted as its own line item and scheduled around your monthly visits.",
  },
  {
    tag: "As required",
    title: "Testing",
    body: "Main drain tests, inspector's test valve and waterflow alarm tests, and backflow device testing with the required DEP filing. We schedule it, manage it and add the results to your record.",
  },
  {
    tag: "When needed",
    title: "Repairs and pump work",
    body: "When an inspection turns up a deficiency, we quote the fix in writing, you approve it, and we manage the work through to close out. That includes fire pump and jockey pump issues.",
  },
  {
    tag: "Every five years",
    title: "Hydrostatic test",
    body: "Scheduled when FDNY requires it for your building. We coordinate it and keep it on your record.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Services"
        title="Full sprinkler and standpipe compliance, handled by one company."
        intro="Monthly inspections, annual inspections, testing and repairs, on one schedule, one record and one invoice."
      />

      <section className="bg-paper py-20 sm:py-24">
        <Container>
          <RevealGroup className="flex flex-col gap-5">
            {services.map((s) => (
              <RevealItem key={s.title}>
                <div className="card grid gap-4 sm:grid-cols-[1fr_2fr] sm:gap-10">
                  <div>
                    <span className="eyebrow">{s.tag}</span>
                    <h2 className="mt-2 font-display text-2xl font-semibold text-navy">
                      {s.title}
                    </h2>
                  </div>
                  <p className="font-body text-[16px] leading-relaxed text-slate">
                    {s.body}
                  </p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            <Reveal y={16}>
              <div className="h-full rounded-2xl bg-navy p-8 text-paper">
                <h3 className="font-display text-xl font-semibold">
                  How testing and repairs work
                </h3>
                <p className="mt-3 font-body text-[15px] leading-relaxed text-paper/75">
                  Testing, maintenance and repair work is performed by licensed
                  Master Fire Suppression Piping Contractors or Master Plumbers,
                  as NYC law requires. Shield schedules and manages the work and
                  stays your single point of contact.
                </p>
              </div>
            </Reveal>
            <Reveal y={16}>
              <div className="card h-full">
                <h3 className="font-display text-xl font-semibold text-navy">
                  Not covered today
                </h3>
                <p className="mt-3 font-body text-[15px] leading-relaxed text-slate">
                  Water storage tanks, fire alarm systems and fire extinguishers
                  are outside our scope.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
