import "./globals.css";
import Link from "next/link";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 min-h-screen">
        {/* Navbar */}
        <nav className="flex justify-between items-center p-4 bg-white shadow-md">
          <h1 className="text-2xl font-bold text-purple-700">MyWebsite</h1>
          <div className="space-x-6">
            <Link href="/" className="text-blue-600 hover:text-purple-700">Home</Link>
            <Link href="/about" className="text-blue-600 hover:text-purple-700">About</Link>
            <Link href="/contact" className="text-blue-600 hover:text-purple-700">Contact</Link>
          </div>
        </nav>

        <main className="p-6">{children}</main>
      </body>
    </html>
  );
}
