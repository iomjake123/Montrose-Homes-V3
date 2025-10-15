import "./globals.css";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Montrose Homes — Draft",
  description: "Boutique new-build homes and development expertise."
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
