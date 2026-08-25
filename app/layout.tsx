import type { Metadata } from "next";
import { poppins } from "@/lib/fonts";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import CustomCursor from "@/components/providers/CustomCursor";
import PageTransition from "@/components/providers/PageTransition";
import "./globals.css";

export const metadata: Metadata = {
  title: "Brookhaven Links | Championship Golf, Est. 1962",
  description:
    "Eighteen championship holes carved through century oaks. Brookhaven Links — golf, elevated to art since 1962.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={poppins.variable}>
      <body className="bg-cream text-blue">
        <div className="grain" />
        <CustomCursor />
        <SmoothScrollProvider>
          <Navbar />
          <PageTransition>
            <main>{children}</main>
            <Footer />
          </PageTransition>
        </SmoothScrollProvider>
      </body>
    </html>
  );
}
