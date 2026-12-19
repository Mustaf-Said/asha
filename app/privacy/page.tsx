import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Arab Nurse Mentor",
  description: "How Arab Nurse Mentor collects, uses and protects your personal information.",
};

export default function Page() {
  return <LegalPage page="privacy" />;
}
