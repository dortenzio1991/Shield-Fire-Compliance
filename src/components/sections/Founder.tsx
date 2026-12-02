import Image from "next/image";
import headshot from "@/assets/team/alex-dortenzio.jpg";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/motion/Reveal";

export function Founder() {
  return (
    <section className="border-y border-hairline bg-white py-20 sm:py-24">
      <Container>
        <div className="grid items-center gap-10 sm:grid-cols-[auto_1fr] sm:gap-14">
          <Image
            src={headshot}
            alt="Alex Dortenzio, founder of Shield Fire Compliance"
            sizes="160px"
            className="h-44 w-40 shrink-0 rounded-2xl object-cover ring-1 ring-navy/10"
          />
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
