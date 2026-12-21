import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aether Research | A Msource Project",
  description:
    "A curated research and resource repository for the World Scholar's Cup, by Msource.",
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
