import { Container } from "@/components/ui/Container";

type Doc = {
  title: string;
  intro: string;
  sections: { h: string; p: string[] }[];
};

export function LegalPage({ doc, effective }: { doc: Doc; effective: string }) {
  return (
    <section className="bg-paper py-16 sm:py-20">
      <Container>
        <article className="mx-auto max-w-3xl">
          <span className="eyebrow">Legal</span>
          <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-navy">
            {doc.title}
          </h1>
          <p className="mt-3 font-mono text-xs uppercase tracking-eyebrow text-slate">
            Effective {effective}
          </p>
          <p className="mt-8 font-body text-[17px] leading-relaxed text-slate">{doc.intro}</p>
          {doc.sections.map((s) => (
            <section key={s.h} className="mt-10">
              <h2 className="font-display text-xl font-semibold text-navy">{s.h}</h2>
              {s.p.map((para, i) => (
                <p key={i} className="mt-3 font-body text-[16px] leading-relaxed text-slate">
                  {para}
                </p>
              ))}
            </section>
          ))}
        </article>
      </Container>
    </section>
  );
}
