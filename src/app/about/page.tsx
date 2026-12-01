import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { Trust } from "@/components/sections/Trust";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Shield Fire Compliance gives NYC property managers and boards a monthly sprinkler and standpipe inspection they can verify, and one accountable company for testing and repairs.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Built because managers couldn&apos;t prove the inspection happened."
        intro="Shield exists so property managers and boards get a monthly inspection they can verify, and one accountable company for everything that follows."
      />

      <section className="bg-paper py-20 sm:py-24">
        <Container>
          <div className="grid gap-12 md:grid-cols-2">
            <Reveal y={18}>
              <div>
                <span className="eyebrow">The problem</span>
                <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                  The visit you can&apos;t confirm.
                </h2>
                <p className="mt-5 font-body text-[17px] leading-relaxed text-slate">
                  Most buildings already have a sprinkler company doing the
                  monthly. Many do good work. But too often the visit is late,
                  skipped, or logged without anyone on site, and the manager has
                  no way to tell.
                </p>
              </div>
            </Reveal>
            <Reveal y={18}>
              <div>
                <span className="eyebrow">Our answer</span>
                <h2 className="mt-5 font-display text-2xl font-bold tracking-tight text-navy sm:text-3xl">
                  A record you can check.
                </h2>
                <p className="mt-5 font-body text-[17px] leading-relaxed text-slate">
                  Every visit gets a logbook entry on site and a photo verified
                  report the same day. When testing or repairs are needed, we
                  handle them through Shield and keep them on the same record.
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Founder */}
      <section className="border-t border-hairline bg-white py-20 sm:py-24">
        <Container>
          <div className="mx-auto max-w-4xl">
            <span className="eyebrow">The founder</span>
            <div className="mt-8 grid gap-8 sm:grid-cols-[auto_1fr] sm:gap-10">
              {/*
                TODO: replace the initials placeholder below with Alex's
                headshot. Drop the file at public/team/alex-dortenzio.jpg and
                swap this block for a next/image, e.g.:
                <Image src="/team/alex-dortenzio.jpg" alt="Alex Dortenzio" ... />
              */}
              <div
                aria-label="Headshot placeholder for Alex Dortenzio"
                className="flex h-32 w-32 shrink-0 items-center justify-center rounded-2xl bg-navy font-display text-4xl font-bold tracking-tight text-gold ring-1 ring-navy/10"
              >
                AD
              </div>
              <div>
                <h2 className="font-display text-2xl font-bold tracking-tight text-navy">
                  Alex Dortenzio, Founder
                </h2>
                <p className="mt-4 font-body text-[17px] leading-relaxed text-slate">
                  Alex holds FDNY Certificates of Fitness for sprinklers and
                  standpipes and performs Shield&apos;s inspections himself.
                  Before Shield, he spent his career in B2B operations and
                  account management, most recently as Director of Demand
                  Platform Operations at OpenX. He started Shield to give
                  property managers a monthly inspection they can actually
                  verify.
                </p>
                <p className="mt-5 font-body text-[15px] leading-relaxed text-slate">
                  Fully insured. Certificate of insurance available on request.
                </p>
                <p className="mt-4 font-mono text-[13px] text-slate">
                  <a href={site.phoneHref} className="hover:text-gold">
                    {site.phone}
                  </a>{" "}
                  ·{" "}
                  <a href={`mailto:${site.email}`} className="hover:text-gold">
                    {site.email}
                  </a>
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <Trust />
      <CtaBand />
    </>
  );
}
