import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { ScrollPath } from "@/components/scroll-path";
import { LanguageProvider } from "@/lib/i18n";
import { site } from "@/lib/data";

const font = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-sans" });

export const metadata: Metadata = {
  title: `${site.name} | Portfolio`,
  description: `${site.name} portfolio - ${site.tagline}`,
  icons: {
    icon: "/favicon.png",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id" suppressHydrationWarning>
      <body className={`${font.className} min-h-screen bg-background text-foreground antialiased`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <LanguageProvider>
            <Navbar />
            <ScrollPath>
              <main>{children}</main>
              <Footer />
            </ScrollPath>
          </LanguageProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
