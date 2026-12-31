import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aether Advance | Aether Research",
  icons: {
    icon: [{ url: "https://raw.githubusercontent.com/chanchan14512/msource/main/assets/aether-advance-logo.png", type: "image/png" }],
    shortcut: ["https://raw.githubusercontent.com/chanchan14512/msource/main/assets/aether-advance-logo.png"],
    apple: [{ url: "https://raw.githubusercontent.com/chanchan14512/msource/main/assets/aether-advance-logo.png", type: "image/png" }],
  },
};

export default function AdvanceLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
