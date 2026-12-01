import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { Reveal } from "@/components/motion/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About",
  description:
    "Shield Fire Compliance is a Brooklyn company keeping NYC sprinkler and standpipe systems compliant, and proving it every month.",
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About"
        title="Built to be the vendor you never have to chase."
        intro="Shield Fire Compliance is a Brooklyn company serving buildings in all five boroughs. We do one thing: keep your sprinkler and standpipe systems compliant, and prove it every month."
      />

      <section className="bg-white py-20 sm:py-24">
        <Container>
          <div className="mx-auto max-w-4xl">
            <span className="eyebrow">The founder</span>
            <div className="mt-8 grid gap-8 sm:grid-cols-[auto_1fr] sm:gap-10">
              {/* TODO: swap for Alex's headshot at public/team/alex-dortenzio.jpg */}
              <div
                aria-label="Headshot placeholder for Alex Dortenzio"
                className="flex h-32 w-32 shrink-0 items-center justify-center rounded-2xl bg-navy font-display text-4xl font-bold tracking-tight text-gold"
              >
                AD
              </div>
              <Reveal>
                <h2 className="font-display text-2xl font-bold tracking-tight text-navy">
                  Alex Dortenzio, Founder
                </h2>
                <p className="mt-4 font-body text-[17px] leading-relaxed text-slate">
                  Alex holds FDNY Certificates of Fitness for sprinklers and
                  standpipes and performs Shield&apos;s inspections himself.
                  Before Shield, he spent his career in B2B operations and account
                  management, most recently as Director of Demand Platform
                  Operations at OpenX, where his job was making sure the work got
                  done and the client could see it.
                </p>
                <p className="mt-4 font-body text-[17px] leading-relaxed text-slate">
                  He started Shield after hearing the same complaint from property
                  managers over and over: vendors who are hard to reach, missed
                  visits, and no way to confirm the inspection happened.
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
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
