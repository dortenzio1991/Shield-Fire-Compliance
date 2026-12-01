import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/ui/PageHero";
import { CtaBand } from "@/components/sections/CtaBand";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "For property managers, boards and owners",
  description:
    "Monthly sprinkler and standpipe compliance built for NYC property managers, co-op and condo boards, and owners. Vendor onboarding documents available the same day.",
};

const audiences = [
  {
    title: "Property managers",
    body: "One vendor across your portfolio, a report you can forward to the owner or board, and a record you can check without calling anyone.",
  },
  {
    title: "Co-op and condo boards",
    body: "Proof every month that the inspection happened, in a format you can share at your next board meeting.",
  },
  {
    title: "Owners",
    body: "Fewer surprises from FDNY, and one company accountable for monthly inspections, testing and repairs.",
  },
];

export default function ManagersPage() {
  return (
    <>
      <PageHero
        eyebrow="Who we work with"
        title="Built for the people responsible for the building."
        intro="Whoever signs off on your fire protection vendor, Shield gives you the same thing: a monthly inspection you can verify and one company accountable for what comes next."
      />

      <section className="bg-paper py-20 sm:py-24">
        <Container>
          <RevealGroup className="grid gap-6 md:grid-cols-3">
            {audiences.map((a) => (
              <RevealItem key={a.title}>
                <div className="card h-full">
                  <h2 className="font-display text-xl font-semibold text-navy">{a.title}</h2>
                  <p className="mt-3 font-body text-[15px] leading-relaxed text-slate">{a.body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </section>

      <section id="vendor-onboarding" className="border-y border-hairline bg-white py-20 sm:py-24">
        <Container>
          <div className="max-w-3xl">
            <span className="eyebrow">Vendor onboarding</span>
            <h2 className="mt-5 font-display text-3xl font-bold tracking-tight text-navy">
              Adding Shield to your approved vendor list?
            </h2>
            <p className="mt-5 font-body text-lg leading-relaxed text-slate">
              We can send everything your vendor desk needs the same day: a
              certificate of insurance naming your company, our W&#8209;9, and both
              FDNY Certificates of Fitness (#{site.s12} sprinkler, #{site.s13} standpipe).
            </p>
            <a
              href={`mailto:${site.email}?subject=Vendor%20Documents%20Request`}
              className="btn btn-navy mt-8 px-6 py-3.5 text-base"
            >
              Request vendor documents
            </a>
            <p className="mt-4 font-body text-sm text-slate">
              Or email {site.email}. Prefer to start with a building?{" "}
              <Link href="/book" className="font-medium text-navy underline underline-offset-4">
                Book a free walkthrough
              </Link>
              .
            </p>
          </div>
        </Container>
      </section>

      <CtaBand />
    </>
  );
}
