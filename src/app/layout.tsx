import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "GENESIS | Aron Kyle D. Suarnaba",
  description:
    "Engineering Beyond Code. Explore software engineering, enterprise systems, architecture, and automation projects by Aron Kyle D. Suarnaba.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}