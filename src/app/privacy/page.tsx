import type { Metadata } from "next";
import { LegalPage } from "@/components/legal/LegalPage";
import legal from "@/content/legal.json";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How Shield Fire Compliance collects, uses and protects your information.",
};

export default function PrivacyPage() {
  return <LegalPage doc={legal.privacy} effective={legal.effective} />;
}
