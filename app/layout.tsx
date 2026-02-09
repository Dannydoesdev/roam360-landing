import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
import { SiteFooter } from "@/components/layout/Footer";
import { SiteNavbar } from "@/components/layout/Navbar";
import { Analytics } from "@vercel/analytics/next";

export const metadata: Metadata = {
  title: "ROAM360 Telematics",
  description: "The All-In-One Solution for Total Fleet Control.",
  icons: {
    icon: "/favicon/favicon.ico",
    shortcut: "/favicon/icon1.png",
    apple: "/favicon/apple-icon.png",
  },
  manifest: "/favicon/manifest.json"
}

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {

  return (
    <html lang="en">
      <body className={`${poppins.variable} antialiased`}>
        <SiteNavbar />
        {children}
        <SiteFooter />
        <Analytics />
      </body>
    </html>
  );
}
