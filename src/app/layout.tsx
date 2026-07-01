import type { Metadata } from "next";
import Link from "next/link";
import "./globals.css";

export const metadata: Metadata = {
  title: "My Next.js Portfolio",
  description: "Built with Next.js and TypeScript",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gray-50 text-gray-900 font-sans">
        {/* Navigation Bar */}
        <nav className="bg-white shadow-sm py-4 px-8 flex justify-between items-center border-b border-gray-100">
          <div className="text-xl font-bold tracking-wide text-blue-600">MyPortfolio.</div>
          <div className="flex gap-6 font-medium">
            <Link href="/" className="hover:text-blue-600 transition-colors">Home</Link>
            <Link href="/about" className="hover:text-blue-600 transition-colors">About</Link>
            <Link href="/projects" className="hover:text-blue-600 transition-colors">Projects</Link>
            <Link href="/contact" className="hover:text-blue-600 transition-colors">Contact</Link>
          </div>
        </nav>
        
        {/* Page Content */}
        <main>{children}</main>
      </body>
    </html>
  );
}