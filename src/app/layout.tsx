import type { Metadata } from "next";
import Navbar from "@/components/layout/Navbar";
import "./globals.css";
import Footer from "@/components/layout/Footer";
import { Analytics } from "@vercel/analytics/next"
import { Instrument_Serif, Bricolage_Grotesque } from "next/font/google";

const serif = Instrument_Serif({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-serif",
  display: "swap",
});

const sans = Bricolage_Grotesque({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.vinhbui.dev"),
  title: "Vinh Bui | Software Engineer",
  description:
    "Vinh Bui is a software engineer in Orange County, CA building full-stack web apps with React, Next.js, TypeScript and Supabase.",
  openGraph: {
    title: "Vinh Bui | Software Engineer",
    description: "Full-stack web apps with React, Next.js, TypeScript and Supabase.",
    url: "/",
    siteName: "Vinh Bui",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${serif.variable} ${sans.variable}`} suppressHydrationWarning>
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `if("IntersectionObserver" in window)document.documentElement.dataset.motion=""`,
          }}
        />
      </head>
      <body className="flex flex-col min-h-screen">
        <Navbar />
        <main className="flex-1">
          {children}
        </main>
        <Footer />
        <Analytics/>
      </body>
    </html>
  );
}
