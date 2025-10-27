import "./globals.css";
import React from "react";

export const metadata = {
  title: "Fantom PWA Wallet - Tailwind + Wallet Integrations",
  description: "Demo homepage with Tailwind and wallet integrations",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-[#0b0d11] text-gray-100 antialiased">
        <main>{children}</main>
      </body>
    </html>
  );
}
