import "./globals.css";
import Smooth from "@/components/Smooth";
import Interacoes from "@/components/Interacoes";
import Nav from "@/components/Nav";
import SiteFooter from "@/components/SiteFooter";
import { DESCRICAO_SITE } from "@/lib/dados";
import type { Metadata } from "next";
import type { ReactNode } from "react";
import PageTransition from "@/components/PageTransition";

export const metadata: Metadata = {
  title: "DEM DIGITAL — Criamos software para empresas angolanas",
  description: DESCRICAO_SITE,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="pt-AO">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600;700;800&display=swap" rel="stylesheet" />
      </head>
      <body>
        <Smooth />
        <Interacoes />
        <Nav />
        <PageTransition />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}