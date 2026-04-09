import type { Metadata } from "next";

import "./globals.css";

export const metadata: Metadata = {
  title: "Moniverse — Your money, yourniverse",
  description: "Track income, expenses, subscriptions, and yearly tax signals.",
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
