import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aether Research | WSC 2027 Academic Library",
  description:
    "A long-form academic notes repository organised around the World Scholar's Cup 2027 curriculum theme, How Did We Get Here? A Msource project.",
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
