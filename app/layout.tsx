import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Aether Research | WSC 2027 Academic Library",
  description:
    "A long-form academic notes repository organised around the World Scholar's Cup 2027 curriculum theme, How Did We Get Here? A Msource project.",
  icons: {
    icon: [{ url: "https://raw.githubusercontent.com/chanchan14512/msource/main/assets/aether-logo-2026.png", type: "image/png" }],
    shortcut: ["https://raw.githubusercontent.com/chanchan14512/msource/main/assets/aether-logo-2026.png"],
    apple: [{ url: "https://raw.githubusercontent.com/chanchan14512/msource/main/assets/aether-logo-2026.png", type: "image/png" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>
        {children}
        <a
          href="https://msource-delta.vercel.app/"
          style={{ position: "fixed", right: 18, bottom: 18, zIndex: 50, padding: "11px 14px", background: "#171717", color: "#fff", fontSize: 10, letterSpacing: "1px", fontFamily: "DM Mono, monospace", border: "1px solid rgba(255,255,255,.18)" }}
        >
          ← BACK TO MSOURCE
        </a>
      </body>
    </html>
  );
}
