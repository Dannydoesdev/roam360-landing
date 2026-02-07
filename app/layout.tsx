import type { Metadata } from "next";
import "./globals.css";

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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <meta name="apple-mobile-web-app-title" content="Roam360" />
      <body>
        {children}
      </body>
    </html>
  );
}
