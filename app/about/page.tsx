import type { Metadata } from "next";
import AboutContent from "@/components/AboutContent";

export const metadata: Metadata = {
  title: "About Asha Regal | Arab Nurse Mentor",
  description:
    "Meet Asha Regal, a Enhanced Registered Nurse with 16+ years of experience in the Gulf and Ireland, helping nurses take their next step towards working in Ireland.",
};

export default function AboutPage() {
  return <AboutContent />;
}
