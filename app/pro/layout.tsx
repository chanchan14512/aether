import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Aether Advance | Aether Research",
  icons: {
    icon: "https://raw.githubusercontent.com/chanchan14512/msource/main/assets/aether-advance-logo.png",
    apple: "https://raw.githubusercontent.com/chanchan14512/msource/main/assets/aether-advance-logo.png",
  },
};

export default function AdvanceLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
