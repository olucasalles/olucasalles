import type { Metadata, Viewport } from "next";
import { spaceGrotesk, inter } from "@/lib/fonts";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#0A0A0A",
  width: "device-width",
  initialScale: 1,
};

export const metadata: Metadata = {
  title: "Lucas Sales — Brutalmente Lúcido",
  description:
    "Construtor de negócios + IA | Founder @agenciatlx. Newsletter semanal com dados, fatos e números.",
  openGraph: {
    title: "Lucas Sales — Brutalmente Lúcido",
    description: "Dados, fatos e números. Newsletter semanal sobre negócios e IA.",
    type: "website",
    locale: "pt_BR",
    siteName: "Lucas Sales",
  },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  alternates: { canonical: "/links" },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="pt-BR">
      <body
        className={`${spaceGrotesk.variable} ${inter.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
