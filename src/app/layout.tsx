import type { Metadata } from "next";
import { Geist, Geist_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import SiteHeader from "@/components/layout/SiteHeader";
import SkipLink from "@/components/layout/SkipLink";
import SiteFooter from "@/components/layout/SiteFooter";
import ThemeProvider from "@/components/theme/ThemeProvider";
import { createThemeInitScript } from "@/lib/theme";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const jakartaSans = Plus_Jakarta_Sans({
  variable: "--font-jakarta-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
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
      className={`${geistSans.variable} ${geistMono.variable} ${jakartaSans.variable} h-full antialiased`}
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
