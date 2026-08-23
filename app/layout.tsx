import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Garrett Badeau | Software Engineer",
  description:
    "Personal website for Garrett Badeau, a software engineer building product, research, and infrastructure software.",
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
