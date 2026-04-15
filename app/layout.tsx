// layout.tsx — The shell that wraps every page
// We removed the navbar here because the landing page has its own navbar

import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "MyApp — Build faster",
  description: "The modern dashboard for your workflow",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      {/* Dark background for the whole app */}
      <body className="bg-gray-950 text-white antialiased">
        {children}
      </body>
    </html>
  );
}
