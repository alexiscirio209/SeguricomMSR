import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Seguricom-MSR",
    template: "%s | Seguricom-MSR",
  },
  description:
    "Especialistas en seguridad electrónica en Tlaxcala y Puebla. Instalación de cámaras CCTV, alarmas, control de acceso, rastreo satelital GPS y automatización. Protegemos tu hogar y negocio con tecnología de punta.",
  keywords: [
    "Seguricom",
    "Seguridad Electrónica",
    "Cámaras de Seguridad",
    "CCTV",
    "Alarmas",
    "Control de Acceso",
    "Rastreo Satelital GPS",
    "Tlaxcala",
    "Puebla",
    "Seguridad Perimetral",
    "Casa Inteligente",
    "Videoporteros",
  ],
  authors: [{ name: "Seguricom-MSR" }],
  creator: "Seguricom-MSR",
  openGraph: {
    type: "website",
    locale: "es_MX",
    url: "https://seguricom-msr.com",
    siteName: "Seguricom-MSR",
    title: "Seguricom-MSR",
    description:
      "Protege tu hogar o negocio con sistemas de seguridad profesional.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="es"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white dark:bg-slate-900 text-slate-900 dark:text-white transition-colors duration-300">
        <Header />
        <main className="grow">{children}</main>
      </body>
    </html>
  );
}
