import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { AppProvider } from "@/context/AppContext";
import Header from "@/components/Header";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });

export const metadata: Metadata = {
  title: "PicklePickle",
  description: "Find and book pickleball courts in Dumaguete City",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${inter.variable} h-full`}>
      <body className="min-h-full flex flex-col bg-surface-secondary">
        <AppProvider>
          <Header />
          <main className="flex-1">{children}</main>
        </AppProvider>
      </body>
    </html>
  );
}
