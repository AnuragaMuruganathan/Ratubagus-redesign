import type { Metadata } from "next";
import { LegalPage } from "@/components/legal-page";

export const metadata: Metadata = { title: "Accessibility" };

export default function Page() {
  return <LegalPage slug="accessibility" title="Accessibility" />;
}
