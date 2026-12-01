import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

export function Founder() {
  return (
    <section className="border-y border-hairline bg-white py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-10 sm:grid-cols-[auto_1fr] sm:gap-14">
          {/* TODO: swap for Alex's headshot at public/team/alex-dortenzio.jpg */}
          <div
            aria-label="Headshot placeholder for Alex Dortenzio"
            className="flex h-40 w-36 shrink-0 items-center justify-center rounded-2xl bg-navy font-display text-4xl font-bold tracking-tight text-gold"
          >
            AD
          </div>
          <Reveal>
            <span className="eyebrow">Why I started Shield</span>
            <blockquote className="mt-5 font-display text-2xl font-medium leading-snug text-navy sm:text-[1.7rem]">
              &ldquo;I kept hearing the same thing from property managers: the
              sprinkler company is hard to reach, visits get missed, and there is
              no easy way to check the monthly inspection was done. I started
              Shield to be the vendor you never have to chase.&rdquo;
            </blockquote>
            <p className="mt-5 font-body text-[15px] leading-relaxed text-slate">
              Alex Dortenzio, Founder. Alex holds FDNY Certificates of Fitness for
              sprinklers and standpipes and does the inspections himself.
            </p>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
