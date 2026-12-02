import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import legal from "@/content/legal.json";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: "Terms that govern your use of the Shield Fire Compliance website.",
};

export default function TermsPage() {
  return <LegalPage doc={legal.terms} effective={legal.effective} />;
}
