import type { Metadata } from "next";
import type { ReactNode } from "react";

const title = "Pendaftaran Peserta | Kayla Hotel Academy";
const description =
  "Isi formulir pendaftaran peserta Kayla Hotel Academy atau daftar melalui WhatsApp.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description },
};

export default function RegistrationLayout({ children }: Readonly<{ children: ReactNode }>) {
  return children;
}
