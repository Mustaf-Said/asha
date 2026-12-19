import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms & Conditions | Arab Nurse Mentor",
  description: "Terms for booking a consultation or package with Arab Nurse Mentor.",
};

export default function Page() {
  return <LegalPage page="terms" />;
}
