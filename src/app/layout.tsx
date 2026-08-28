import type { Metadata } from "next";
import { DM_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "TestAI Gurukulam — AI Learnings for Software Testers",
  description: "Master AI, ML, Deep Learning & LLMs in clear English. Built for software testers by Shamshuddin Shaik @shamshutalks. 78 lessons, 15 tracks, hands-on playgrounds.",
  keywords: ["AI", "ML", "LLM", "Software Testing", "TestAI", "Prompt Engineering", "Shamshuddin Shaik"],
  authors: [{ name: "Shamshuddin Shaik" }],
  openGraph: {
    title: "TestAI Gurukulam — AI Learnings for Software Testers",
    description: "From Zero to Production. 78 in-depth English lessons across 15 tracks.",
    type: "website",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" suppressHydrationWarning className={`${dmSans.variable} ${geistMono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
