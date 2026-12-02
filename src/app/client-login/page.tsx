import type { Metadata } from "next";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { site } from "@/lib/site";
import { ShieldMark } from "@/components/Logo";

export const metadata: Metadata = {
  title: "Client login",
  description:
    "Log in to your Shield Fire Compliance client portal to view your inspection history and reports.",
  robots: { index: false, follow: true },
};

export default function ClientLoginPage() {
  return (
    <section className="bg-paper py-20 sm:py-28">
      <Container>
        <div className="mx-auto max-w-md">
          <div className="text-center">
            <ShieldMark className="mx-auto h-11 w-auto" />
            <span className="mt-6 inline-block font-mono text-xs uppercase tracking-eyebrow text-gold">
              Client portal
            </span>
            <h1 className="mt-4 font-display text-3xl font-bold tracking-tight text-navy">
              Your client portal.
            </h1>
            <p className="mt-4 font-body text-[15px] leading-relaxed text-slate">
              Clients can view inspection history and download reports for
              every building in one place.
            </p>
          </div>

          <div className="mt-8">
            <div className="rounded-2xl border border-hairline bg-white p-8 text-center shadow-card">
              <p className="font-body text-[15px] leading-relaxed text-slate">
                Portal access is set up when your service starts, and your login
                link arrives by email. Can&apos;t find it?
              </p>
              <a
                href={`mailto:${site.email}?subject=Client%20Portal%20Access`}
                className="btn btn-navy mt-6 w-full py-3 text-base"
              >
                Request portal access
              </a>
            </div>
          </div>

          <p className="mt-6 text-center font-body text-sm text-slate">
            Not a client yet?{" "}
            <Link
              href="/book"
              className="font-medium text-navy underline decoration-gold underline-offset-4 hover:text-gold"
            >
              Book a free walkthrough
            </Link>
            .
          </p>
        </div>
      </Container>
    </section>
  );
}
