import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "DGS | Inversión Inmobiliaria Colectiva",
  description: "Invierte en proyectos inmobiliarios exclusivos desde 100€. Rentabilidades superiores al mercado, gestionadas por expertos y reguladas por la CNMV.",
  keywords: ["inversión inmobiliaria", "crowdfunding", "rentabilidad", "CNMV", "España", "DGS"],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="es" suppressHydrationWarning className="scroll-smooth">
      <body
        className={`${inter.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
