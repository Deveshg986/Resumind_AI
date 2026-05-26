import type { Metadata } from "next";
import { Inconsolata } from "next/font/google";
import "./globals.css";
import Navbar from "./components/Navbar";
const inconsolata = Inconsolata({
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Resumind AI",
  description: "AI Resume Analyzer",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${inconsolata.className} min-h-screen bg-[#0a0a0f] text-white`}>

        {/* 🌌 Soft Glow Background */}
        <div className="fixed inset-0 -z-10">
          <div className="absolute w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-10 top-10 left-10" />
          <div className="absolute w-96 h-96 bg-blue-600 rounded-full blur-3xl opacity-10 bottom-10 right-10" />
        </div>
        {/* Navbar */}
        <Navbar />
        {/* 🧱 Main Content */}
        <div className="relative z-10 min-h-screen flex flex-col">
          {children}
        </div>

      </body>
    </html>
  );
}