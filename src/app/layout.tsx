import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Skills Explorer",
  description:
    "Browse, search and categorize agent skills from across the GitHub ecosystem.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen grid-bg antialiased">{children}</body>
    </html>
  );
}
