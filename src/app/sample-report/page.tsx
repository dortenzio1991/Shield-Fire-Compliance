import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, Download } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { CtaBand } from "@/components/sections/CtaBand";
import { cn } from "@/lib/cn";
import { site } from "@/lib/site";
import valve from "@/assets/sample-report/valve.jpg";
import gauge from "@/assets/sample-report/gauge.jpg";
import logbook from "@/assets/sample-report/logbook.jpg";

export const metadata: Metadata = {
  title: "Sample monthly inspection report",
  description:
    "See exactly what a Shield Fire Compliance monthly sprinkler and standpipe inspection report looks like: checklist, pressure readings, photos and the logbook entry.",
};

type Result = "Pass" | "Fail" | "N/A";

const checklist: { item: string; result: Result; note: string }[] = [
  { item: "Control valves open and sealed or locked", result: "Pass", note: "All valves open, chained and locked" },
  { item: "Valve supervision in place", result: "Pass", note: "Tamper switches connected" },
  { item: "System pressure gauge readings recorded", result: "Pass", note: "See readings below" },
  { item: "Alarm check valve exterior condition", result: "Pass", note: "No leaks or damage" },
  { item: "Fire department connection caps and condition", result: "Pass", note: "Caps in place, accessible" },
  { item: "Standpipe hose valve caps and condition", result: "Pass", note: "Checked cellar through roof" },
  { item: "Signage in place", result: "Fail", note: "FDC identification sign missing at street side" },
  { item: "Sprinkler heads visible from floor level, no obstructions or damage", result: "N/A", note: "Common areas clear. Units outside monthly scope" },
];

const photos = [
  { src: valve, caption: "Main control valve", alt: "Main sprinkler control valve, open and locked with a tamper switch" },
  { src: gauge, caption: "Pressure gauge", alt: "System pressure gauge" },
  { src: logbook, caption: "Logbook entry, made on site", alt: "Logbook entry dated 09/28/26 at the riser", proof: true },
];

const meta = [
  { k: "Building", v: "123 Sample Street, Brooklyn NY 11211" },
  { k: "Inspection date", v: "September 28, 2026" },
  { k: "On site / off site", v: "9:41 AM / 10:18 AM" },
  { k: "Inspector", v: "Alex Dortenzio" },
];

const dot: Record<Result, string> = {
  Pass: "bg-[#1C6B3E]",
  Fail: "bg-[#B42318]",
  "N/A": "bg-slate/50",
};

export default function SampleReportPage() {
  return (
    <>
      <section className="bg-paper py-12 sm:py-16">
        <Container>
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="max-w-2xl">
              <span className="eyebrow">Sample report</span>
              <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                This is what lands in your inbox after every visit.
              </h1>
              <p className="mt-4 font-body text-lg leading-relaxed text-slate">
                A sample building, real format. Every report covers the same
                checklist, pressure readings, photos and the logbook entry, and
                goes out the same day.
              </p>
            </div>
            <a
              href="/shield-sample-inspection-report.pdf"
              className="btn inline-flex items-center gap-2 border border-hairline bg-white px-5 py-3 text-sm font-semibold text-navy"
              download
            >
              <Download size={16} /> Download PDF
            </a>
          </div>

          {/* The report */}
          <article className="relative mt-10 overflow-hidden rounded-2xl border border-hairline bg-white shadow-card">
            <div aria-hidden className="pointer-events-none absolute right-4 top-4 rounded-md bg-gold/15 px-2.5 py-1 font-mono text-[11px] uppercase tracking-eyebrow text-[#8A5F14]">
              Sample
            </div>

            <header className="border-b border-hairline p-6 sm:p-8">
              <p className="font-mono text-[11px] uppercase tracking-eyebrow text-[#8A5F14]">
                FDNY Certificates of Fitness for sprinklers and standpipes
              </p>
              <h2 className="mt-2 font-display text-2xl font-bold text-navy sm:text-3xl">
                Monthly Sprinkler and Standpipe Inspection Report
              </h2>
              <dl className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {meta.map((m) => (
                  <div key={m.k}>
                    <dt className="font-mono text-[11px] uppercase tracking-eyebrow text-slate">{m.k}</dt>
                    <dd className="mt-1 font-body text-[15px] font-semibold text-navy">{m.v}</dd>
                  </div>
                ))}
              </dl>
            </header>

            <div className="p-6 sm:p-8">
              {/* Result */}
              <div className="flex items-start gap-4 rounded-xl border border-[#F5C9A9] bg-[#FFF6EC] p-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B54708]">
                  <AlertTriangle size={20} className="text-white" />
                </span>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-eyebrow text-[#93370D]">Result this visit</p>
                  <p className="mt-1 font-display text-xl font-bold text-navy">
                    1 deficiency found. Property manager notified at 10:25 AM.
                  </p>
                </div>
              </div>

              {/* Checklist */}
              <h3 className="mt-10 font-mono text-xs uppercase tracking-eyebrow text-slate">Checklist</h3>
              <ul className="mt-3 divide-y divide-hairline border-y border-hairline">
                {checklist.map((c) => (
                  <li key={c.item} className="grid gap-1 py-3.5 sm:grid-cols-[1.6fr_90px_1.4fr] sm:items-center sm:gap-4">
                    <span className="font-body text-[15px] font-medium text-navy">{c.item}</span>
                    <span className="inline-flex items-center gap-2 font-body text-sm font-semibold text-navy">
                      <span className={cn("h-2.5 w-2.5 rounded-full", dot[c.result])} aria-hidden />
                      {c.result}
                    </span>
                    <span className={cn("font-body text-sm", c.result === "Fail" ? "font-semibold text-[#B42318]" : "text-slate")}>
                      {c.note}
                    </span>
                  </li>
                ))}
              </ul>

              {/* Readings + deficiency */}
              <div className="mt-10 grid gap-5 lg:grid-cols-[0.8fr_1.2fr]">
                <div className="rounded-xl border border-hairline p-5">
                  <h3 className="font-mono text-xs uppercase tracking-eyebrow text-slate">Static pressure</h3>
                  <dl className="mt-3 divide-y divide-hairline">
                    {[["Sprinkler", "118"], ["Standpipe", "134"]].map(([k, v]) => (
                      <div key={k} className="flex items-baseline justify-between py-3">
                        <dt className="font-body text-[15px] text-navy">{k}</dt>
                        <dd className="font-display text-2xl font-bold text-navy">
                          {v} <span className="font-mono text-xs font-normal text-slate">PSI</span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
                <div className="rounded-xl border border-hairline p-5">
                  <h3 className="font-mono text-xs uppercase tracking-eyebrow text-slate">Deficiencies</h3>
                  <div className="mt-3 rounded-lg bg-paper p-4">
                    <p className="font-body text-[15px] font-semibold text-navy">
                      FDC identification sign missing at street side
                    </p>
                    <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2 font-body text-sm text-slate">
                      <span>Photo D1</span>
                      <span>Reported Sep 28, 2026</span>
                      <span className="font-semibold text-[#93370D]">Open, reported to owner</span>
                    </div>
                  </div>
                  <p className="mt-3 font-body text-sm text-slate">
                    Next step: we quote the fix in writing, you approve it, and we
                    close it out on this record.
                  </p>
                </div>
              </div>

              {/* Photos */}
              <h3 className="mt-10 font-mono text-xs uppercase tracking-eyebrow text-slate">Photos from this visit</h3>
              <div className="mt-3 grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1.55fr]">
                {photos.map((p) => (
                  <figure key={p.caption}>
                    <Image
                      src={p.src}
                      alt={p.alt}
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="h-56 w-full rounded-xl object-cover"
                    />
                    <figcaption className="mt-2 flex items-center justify-between font-body text-sm font-medium text-navy">
                      {p.caption}
                      {p.proof && (
                        <span className="font-mono text-[11px] uppercase tracking-eyebrow text-[#8A5F14]">Proof of visit</span>
                      )}
                    </figcaption>
                  </figure>
                ))}
              </div>
            </div>

            <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-hairline bg-paper px-6 py-5 font-body text-sm text-slate sm:px-8">
              <span>Records are kept on premises as required by the NYC Fire Code.</span>
              <span className="font-mono text-xs">
                C of F #{site.s12} (sprinkler) · #{site.s13} (standpipe)
              </span>
            </footer>
          </article>

          <p className="mt-8 font-body text-[15px] text-slate">
            Managing several buildings? Clients can also see every property in one{" "}
            <Link href="/client-login" className="font-medium text-navy underline underline-offset-4">
              client login
            </Link>
            .
          </p>
        </Container>
      </section>
      <CtaBand />
    </>
  );
}
