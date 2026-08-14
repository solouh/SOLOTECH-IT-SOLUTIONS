import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { TooltipProvider } from "@/components/ui/tooltip";
import { Toaster } from "@/components/ui/sonner";
import { Navbar } from "@/components/site/navbar";
import { Footer } from "@/components/site/footer";
import { ScrollProgress } from "@/components/site/scroll-progress";
import { BackToTop } from "@/components/site/back-to-top";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "SITS — SOLOTECH Information Technology Solutions",
    template: "%s | SITS — SOLOTECH IT Solutions",
  },
  description:
    "SOLOTECH Information Technology Solutions (SITS) delivers web development, software engineering, managed IT support, networking, cloud and cybersecurity services that move businesses forward.",
  keywords: [
    "SOLOTECH",
    "SITS",
    "Information Technology Solutions",
    "IT services",
    "web development",
    "software development",
    "managed IT support",
    "cybersecurity",
    "cloud services",
    "networking",
  ],
  applicationName: "SOLOTECH Information Technology Solutions",
  authors: [{ name: "SOLOTECH Information Technology Solutions" }],
  creator: "SOLOTECH Information Technology Solutions",
  openGraph: {
    type: "website",
    siteName: "SITS — SOLOTECH Information Technology Solutions",
    title: "SITS — SOLOTECH Information Technology Solutions",
    description:
      "Web, software, IT support, networking, cloud and cybersecurity — engineered by SOLOTECH Information Technology Solutions.",
  },
  twitter: {
    card: "summary_large_image",
    title: "SITS — SOLOTECH Information Technology Solutions",
    description:
      "Web, software, IT support, networking, cloud and cybersecurity — engineered by SOLOTECH Information Technology Solutions.",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${inter.variable} h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <TooltipProvider delay={200}>
            <ScrollProgress />
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
            <BackToTop />
            <Toaster theme="system" position="bottom-right" />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
