import type { Metadata } from "next";
import { Check } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { BookingForm } from "@/components/BookingForm";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "FDNY sprinkler and standpipe violations",
  description:
    "Got an FDNY violation on your sprinkler or standpipe system? Book a free walkthrough and get your monthly inspections and required testing back on schedule.",
};

const points = [
  "Free walkthrough, usually within a few days",
  "Written plan for what needs to be fixed or tested",
  "Monthly inspections and records going forward, so it does not happen again",
];

export default function ViolationsPage() {
  return (
    <section className="bg-paper py-16 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <span className="inline-block rounded-lg bg-[#FDECEA] px-3 py-1.5 font-mono text-xs font-medium uppercase tracking-eyebrow text-[#B42318]">
              FDNY violation or summons
            </span>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.06] tracking-tight text-navy sm:text-5xl">
              Got an FDNY violation on your sprinkler or standpipe system?
            </h1>
            <p className="mt-6 font-body text-lg leading-relaxed text-slate">
              A summons usually means the inspection record, the testing, or both
              have fallen behind. We can walk your building, tell you what needs
              to happen, and get your monthly inspections and any required
              testing back on schedule.
            </p>
            <ul className="mt-8 flex flex-col gap-4">
              {points.map((p) => (
                <li key={p} className="flex items-start gap-3.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-navy">
                    <Check size={15} strokeWidth={3} className="text-gold" />
                  </span>
                  <span className="pt-0.5 font-body text-[17px] text-navy">{p}</span>
                </li>
              ))}
            </ul>
            <p className="mt-9 border-t border-hairline pt-5 font-body text-[15px] leading-relaxed text-slate">
              Shield holds FDNY Certificates of Fitness for sprinklers and
              standpipes and is fully insured. Serving all five NYC boroughs.
            </p>
          </Reveal>
          <Reveal y={18}>
            <BookingForm variant="violation" />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
