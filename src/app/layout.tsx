import type { Metadata } from "next";
import { Archivo, Bodoni_Moda, Fragment_Mono } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/layout/SiteHeader";
import SkipLink from "@/components/layout/SkipLink";
import SiteFooter from "@/components/layout/SiteFooter";
import ThemeProvider from "@/components/theme/ThemeProvider";
import { createThemeInitScript } from "@/lib/theme";

const bodoniModa = Bodoni_Moda({
  variable: "--font-bodoni-moda",
  subsets: ["latin"],
  style: ["normal", "italic"],
  display: "swap",
});

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  display: "swap",
});

const fragmentMono = Fragment_Mono({
  variable: "--font-fragment-mono",
  subsets: ["latin"],
  weight: "400",
  display: "swap",
});

// Runs before hydration so the first paint already carries the correct theme.
const themeInitScript = createThemeInitScript();

export const metadata: Metadata = {
  title: "Ivan Medrano",
  description:
    "Personal developer portfolio showcasing projects, skills, and experience.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${bodoniModa.variable} ${archivo.variable} ${fragmentMono.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <noscript>
          {/* Reveal targets stay visible when JavaScript cannot run. */}
          <style>{`[data-reveal]{opacity:1!important}`}</style>
        </noscript>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <SkipLink />
        <ThemeProvider>
          <SiteHeader />
          <main id="main-content" tabIndex={-1} className="flex flex-1 flex-col">
            {children}
          </main>
          <SiteFooter />
        </ThemeProvider>
      </body>
    </html>
  );
}
