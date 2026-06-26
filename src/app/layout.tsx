import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/src/components/ui/ThemeProvider";
import { Navbar } from "@/src/components/layout/Navbar";
import { Footer } from "@/src/components/layout/Footer";
import MainLayout from "@/src/components/layout/MainLayout";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["400", "500", "600", "700"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: "Alumica PVC World | WPC & UPVC Furniture, Ahmedabad",
  description:
    "Waterproof, termite-proof WPC & UPVC furniture, doors, wall panels and windows. Manufactured in Ahmedabad by Alumica PVC World.",
  keywords: ["WPC furniture", "UPVC doors", "UPVC windows", "wall panels", "Ahmedabad", "Alumica"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${fraunces.variable} ${inter.variable}`}>
        <ThemeProvider>
          <Navbar />
         <MainLayout>
  {children}
</MainLayout>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
