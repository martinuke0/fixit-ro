import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "FixIt RO | Meseriași de încredere",
  description: "Găsește electricieni, instalatori, instalatori solari și meșteri verificați în România. Cererea depășește oferta.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ro">
      <body>{children}</body>
    </html>
  );
}