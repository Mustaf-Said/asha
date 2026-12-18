import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact | Arab Nurse Mentor",
  description: "Have a question about working as a nurse in Ireland or about the consultation packages? Send a message to Arab Nurse Mentor.",
};

export default function ContactPage() {
  return <ContactForm />;
}
