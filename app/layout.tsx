import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Nexcent — Membership management for growing communities",
  description:
    "Nexcent helps membership organisations, national associations, clubs and groups automate renewals, events and payments in one system.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="font-sans">{children}</body>
    </html>
  );
}
