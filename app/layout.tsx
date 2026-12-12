import type { Metadata, Viewport } from "next";
import { Prata, Quicksand } from "next/font/google";
import { BookingProvider } from "@/components/booking-provider";
import { REVEAL_SCRIPT } from "@/components/reveal";
import "./globals.css";

const quicksand = Quicksand({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-quicksand",
  display: "swap",
});

const prata = Prata({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-prata",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Scan Medic | Resonancia Magnética en Lima",
  description:
    "Centro de Resonancia Magnética con más de 15 años de experiencia. Resonador Siemens Aera 48 de 1.5T con túnel de 70 cm y tecnología Quiet Suite en Santiago de Surco, Lima.",
};

export const viewport: Viewport = {
  themeColor: "#FFFFFF",
  colorScheme: "light",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${quicksand.variable} ${prata.variable}`} suppressHydrationWarning>
      <head>
        {/* Animaciones de entrada: se activan antes de que cargue React (components/reveal.tsx) */}
        <script dangerouslySetInnerHTML={{ __html: REVEAL_SCRIPT }} />
        {/* Google Tag Manager */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-P8WPS56C');`,
          }}
        />
        {/* End Google Tag Manager */}
      </head>
      <body className="bg-white font-sans text-ink antialiased">
        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-P8WPS56C"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:border focus:border-slate-200 focus:bg-white focus:px-4 focus:py-2"
        >
          Saltar al contenido
        </a>
        <BookingProvider>
          {children}
        </BookingProvider>
      </body>
    </html>
  );
}
