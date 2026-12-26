import type { Metadata, Viewport } from "next";
import "./globals.css";

const title = "Lucas Sales | Construção, Estratégia e IA";
const description = "Engenheiro e incorporador. Construo com plano, estratégia e IA. Founder da TLX.";

export const viewport: Viewport = { themeColor: "#070D3D", width: "device-width", initialScale: 1 };

export const metadata: Metadata = {
  metadataBase: new URL("https://olucasales.com.br"),
  title,
  description,
  openGraph: { title, description, url: "/links", type: "website", locale: "pt_BR", siteName: "Lucas Sales" },
  twitter: { card: "summary_large_image" },
  robots: { index: true, follow: true },
  alternates: { canonical: "/links" },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Bitter:wght@700&family=Instrument+Sans:wght@400;600&display=swap" />
      </head>
      <body className="antialiased">{children}</body>
    </html>
  );
}
