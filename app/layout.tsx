import "./globals.css";
import type { ReactNode } from "react";

export const metadata = {
  title: "Airi Creative",
  description: "Soft / Modern / Aesthetic web design",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-[#F8EDEE] text-black">

        {/* ★★★ レスポンシブ対応ナビバー ★★★ */}
        <nav className="w-full flex flex-wrap justify-center gap-4 text-black py-4 border-b border-pink-200 bg-white">
          <a href="/" className="hover:opacity-70">Home</a>
          <a href="/about" className="hover:opacity-70">About</a>
          <a href="/services" className="hover:opacity-70">Services</a>
          <a href="/work" className="hover:opacity-70">Work</a>
          <a href="/contact" className="hover:opacity-70">Contact</a>
        </nav>

        {/* ★★★ ページ内容 ★★★ */}
        <main className="max-w-3xl mx-auto px-6 py-10">
          {children}
        </main>

        {/* ★★★ フッター ★★★ */}
        <footer className="text-center py-10 text-gray-600">
          © 2025 Airi Creative — Soft / Modern / Aesthetic
        </footer>

      </body>
    </html>
  );
}