import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Providers } from "./providers";

export const metadata: Metadata = {
  title: "CyberSecure | Cybersecurity Risk Assessment & Training Platform",
  description:
    "CyberSecure helps organizations identify risks, train users, and strengthen their digital security posture with modern cybersecurity tools.",
  metadataBase: new URL("https://www.cybersecure.example")
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="bg-white text-slate-900 antialiased transition-theme dark:bg-slate-950 dark:text-slate-100">
        <Providers>
          <div className="flex min-h-screen flex-col bg-white transition-theme dark:bg-slate-950">
            <Navbar />
            <main className="flex-1">{children}</main>
            <Footer />
          </div>
        </Providers>
      </body>
    </html>
  );
}

