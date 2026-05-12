import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "EFE × Caso San Bernardo · Análisis Forense",
  description:
    "Análisis forense del cumplimiento del deber de revelación de EFE Chile frente al accidente ferroviario del 20 de junio de 2024 en San Bernardo, bajo NIIF y NICSP.",
  openGraph: {
    title: "EFE × Caso San Bernardo · Análisis Forense",
    description:
      "17 estados financieros revisados. Marco NIC 1·16·34·36·37 · NICSP 21 · NIIF 7. Mayo 2026.",
    type: "website",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body>{children}</body>
    </html>
  );
}
