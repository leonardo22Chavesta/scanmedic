import type { Metadata, Viewport } from "next";
import { Prata, Quicksand } from "next/font/google";
import { BookingModal } from "@/components/booking-modal";
import { BookingProvider } from "@/components/booking-provider";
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
    <html lang="es" className={`${quicksand.variable} ${prata.variable}`}>
      <body className="bg-white font-sans text-ink antialiased">
        <a
          href="#contenido"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[90] focus:rounded-full focus:border focus:border-slate-200 focus:bg-white focus:px-4 focus:py-2"
        >
          Saltar al contenido
        </a>
        <BookingProvider>
          {children}
          <BookingModal />
        </BookingProvider>
      </body>
    </html>
  );
}
