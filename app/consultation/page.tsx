import type { Metadata } from "next";
import ConsultationPackages from "@/components/ConsultationPackages";

export const metadata: Metadata = {
  title: "Consultation | Arab Nurse Mentor",
  description: "1:1 online consultation for Arab nurses who want to work in Ireland. Three packages: Basic, Standard and Premium. End-of-year offer: 10% off until 31 December.",
};

export default function ConsultationPage() {
  return <ConsultationPackages />;
}
