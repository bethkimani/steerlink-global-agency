import type { Metadata } from "next";
import "./globals.css";
import CookieConsent from "@/components/CookieConsent";
import WhatsAppButton from "@/components/WhatsAppButton";

export const metadata: Metadata = {
  title: "Steerlink Global Agency Ltd | From Nairobi. To your world.",
  description:
    "Nairobi, Kenya. Connected to the world. Customer experience, BPO, multilingual support, helpdesk, virtual assistance, and recruitment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-white text-slate-900 antialiased">
        {children}
        <CookieConsent />
        <WhatsAppButton />
      </body>
    </html>
  );
}