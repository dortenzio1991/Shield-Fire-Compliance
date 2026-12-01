import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { RecordCard } from "@/components/RecordCard";
import { Reveal } from "@/components/motion/Reveal";

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-deep-navy text-paper">
      <Container className="relative grid items-center gap-14 py-20 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16 lg:py-28">
        <div>
          <Reveal>
            <span className="eyebrow">Sprinkler and standpipe compliance · NYC</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1 className="mt-5 font-display text-[2.4rem] font-bold leading-[1.05] tracking-tight text-paper sm:text-[3.5rem]">
              Your sprinkler inspection, done every month and proven every time.
            </h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-6 max-w-xl font-body text-lg leading-relaxed text-paper/75">
              NYC Fire Code requires a monthly sprinkler inspection by an FDNY
              Certificate of Fitness holder. Shield shows up when we say we will,
              makes the logbook entry on site, and sends you a photo verified
              report the same day. When your building needs annual testing or a
              repair, we handle that too.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link href="/book" className="btn btn-primary px-6 py-3.5 text-base">
                Book a free walkthrough
              </Link>
              <Link
                href="/sample-report"
                className="btn btn-on-dark group px-6 py-3.5 text-base"
              >
                See a sample report
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="mt-9 flex flex-wrap gap-x-6 gap-y-2 font-mono text-xs uppercase tracking-eyebrow text-paper/55">
              <span>FDNY Certificates of Fitness</span>
              <span>Fully insured</span>
              <span>Same day reports</span>
              <span>All five boroughs</span>
            </p>
          </Reveal>
        </div>
        <Reveal delay={0.15} y={24}>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <RecordCard animateCheck />
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
