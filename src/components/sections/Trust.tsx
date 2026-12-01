import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Reveal } from "@/components/motion/Reveal";

const stats = [
  { v: "Same day", k: "Report after every visit" },
  { v: "5 boroughs", k: "Service area" },
  { v: "Every visit", k: "Photo verified" },
  { v: "FDNY", k: "Certificates of Fitness" },
];

export function Trust() {
  return (
    <section className="border-y border-hairline bg-white py-20 sm:py-28">
      <Container>
        <div className="grid gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div>
            <Reveal>
              <Eyebrow index="07">About &amp; trust</Eyebrow>
            </Reveal>
            <Reveal delay={0.05}>
              <h2 className="mt-5 font-display text-3xl font-bold leading-tight tracking-tight text-navy sm:text-[2.6rem]">
                Reliability isn&apos;t a slogan. It&apos;s the whole model.
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="mt-5 font-body text-lg leading-relaxed text-slate">
                Shield Fire Compliance is a Brooklyn company serving buildings
                in all five boroughs. Property managers keep telling us the same
                thing: vendors who don&apos;t show, and no way to confirm the
                monthly inspection actually happened.
              </p>
            </Reveal>
            <Reveal delay={0.15}>
              <blockquote className="mt-8 border-l-2 border-gold pl-5 font-display text-xl font-medium leading-snug text-navy">
                &ldquo;Most managers have no way to confirm the monthly
                inspection actually happened. Closing that gap is the whole
                point of Shield.&rdquo;
                <cite className="mt-3 block font-body text-sm font-normal not-italic text-slate">
                  Alex Dortenzio, Founder
                </cite>
              </blockquote>
            </Reveal>
          </div>

          <Reveal delay={0.1} y={20}>
            <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-hairline bg-hairline">
              {stats.map((s) => (
                <div key={s.k} className="bg-paper p-8">
                  <div className="font-display text-3xl font-bold text-navy sm:text-4xl">
                    {s.v}
                  </div>
                  <div className="mt-2 font-mono text-[11px] uppercase tracking-wider text-slate">
                    {s.k}
                  </div>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
