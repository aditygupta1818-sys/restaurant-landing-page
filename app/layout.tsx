import type { Metadata } from "next";
import "./globals.css";
import Navbar from "./Navbar";

export const metadata: Metadata = {
  title: "Foodie",
  description: "Restaurant Landing Page",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="flex flex-col min-h-screen bg-gray-100">

        {/* Navbar */}
        <Navbar />

        {/* Page Content */}
        <main className="grow">
          {children}
        </main>

        {/* Footer */}
        <footer className="bg-gray-900 text-white py-5 mt-10">
          <div className="max-w-7xl mx-auto px-6 text-center">
            <p className="text-sm">
              © 2026 Foodie. All Rights Reserved.
            </p>
          </div>
        </footer>

      </body>
    </html>
  );
}