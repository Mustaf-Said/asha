import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Disclaimer | Arab Nurse Mentor",
  description: "Disclaimer for Arab Nurse Mentor: not an official body, no guarantee, general information only.",
};

export default function Page() {
  return <LegalPage page="disclaimer" />;
}
