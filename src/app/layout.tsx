import "./globals.css";
import Link from "next/link";
import { ReactNode } from "react";

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-r from-pink-200 via-purple-200 to-blue-200 min-h-screen flex flex-col">
        {/* Navbar */}
        <nav className="flex justify-between items-center p-4 bg-white shadow-md">
          <h1 className="text-2xl font-bold text-purple-700">MyWebsite</h1>
          <div className="space-x-6">
            <Link href="/" className="text-blue-600 hover:text-purple-700">Home</Link>
            <Link href="/about" className="text-blue-600 hover:text-purple-700">About</Link>
            <Link href="/contact" className="text-blue-600 hover:text-purple-700">Contact</Link>
          </div>
        </nav>

        {/* Main Content */}
        <main className="flex-grow p-6">{children}</main>

        {/* Footer */}
        <footer className="bg-white shadow-inner p-6 text-center">
          <p className="text-gray-600">
            © {new Date().getFullYear()} <span className="font-bold text-purple-700">MyWebsite</span>.  
            All rights reserved.
          </p>

          {/* Social Media Icons */}
          <div className="mt-4 flex justify-center space-x-6">
            {/* Facebook */}
            <a href="https://facebook.com" target="_blank" rel="noopener" title="Facebook" className="text-blue-600 hover:text-purple-700 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22 12.07C22 6.51 17.52 2 12 2S2 6.51 2 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.02H8.08v-2.91h2.36V9.84c0-2.34 1.38-3.64 3.5-3.64.7 0 1.44.12 1.44.12v2.5h-.81c-.8 0-1.05.5-1.05 1.02v1.22h2.66l-.43 2.91h-2.23v7.02C18.34 21.25 22 17.09 22 12.07z"/>
              </svg>
            </a>

            {/* Twitter / X */}
            <a href="https://twitter.com" target="_blank" rel="noopener" title="Twitter" className="text-sky-500 hover:text-purple-700 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M22.46 6c-.77.35-1.6.58-2.46.69a4.22 4.22 0 001.84-2.33 8.38 8.38 0 01-2.65 1.02 4.18 4.18 0 00-7.12 3.81A11.87 11.87 0 013 4.89a4.18 4.18 0 001.29 5.58 4.2 4.2 0 01-1.9-.53v.05a4.18 4.18 0 003.36 4.1 4.2 4.2 0 01-1.89.07 4.18 4.18 0 003.9 2.9A8.39 8.39 0 012 19.54 11.83 11.83 0 008.29 21c7.55 0 11.68-6.26 11.68-11.68 0-.18 0-.35-.01-.53A8.35 8.35 0 0022.46 6z"/>
              </svg>
            </a>

            {/* Instagram */}
            <a href="https://instagram.com" target="_blank" rel="noopener" title="Instagram" className="text-pink-500 hover:text-purple-700 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M7.75 2h8.5A5.76 5.76 0 0122 7.75v8.5A5.76 5.76 0 0116.25 22h-8.5A5.76 5.76 0 012 16.25v-8.5A5.76 5.76 0 017.75 2zm0 2A3.75 3.75 0 004 7.75v8.5A3.75 3.75 0 007.75 20h8.5A3.75 3.75 0 0020 16.25v-8.5A3.75 3.75 0 0016.25 4h-8.5zM12 7a5 5 0 110 10 5 5 0 010-10zm0 2a3 3 0 100 6 3 3 0 000-6zm4.75-.75a1.25 1.25 0 112.5 0 1.25 1.25 0 01-2.5 0z"/>
              </svg>
            </a>

            {/* LinkedIn */}
            <a href="https://linkedin.com" target="_blank" rel="noopener" title="LinkedIn" className="text-blue-700 hover:text-purple-700 transition">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M4.98 3.5C4.98 4.88 3.86 6 2.48 6S0 4.88 0 3.5 1.12 1 2.5 1s2.48 1.12 2.48 2.5zM.5 8h4V24h-4V8zm7.5 0h3.8v2.2h.05c.53-1 1.82-2.2 3.75-2.2C19.3 8 20 10.5 20 14.1V24h-4v-8.7c0-2.1-.04-4.8-2.9-4.8-2.9 0-3.3 2.3-3.3 4.6V24h-4V8z"/>
              </svg>
            </a>
          </div>
        </footer>
      </body>
    </html>
  );
}
