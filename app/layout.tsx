import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Analytics from "./Analytics";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

const title =
  "Garrett Badeau | Technology Help for Vermont and New Hampshire Businesses";
const description =
  "Garrett Badeau helps Vermont and New Hampshire businesses find, evaluate, and build the right technology solutions.";

const image = {
  url: "/og-image.png",
  width: 640,
  height: 698,
  alt: "Portrait of Garrett Badeau",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://garrettbadeau.com"),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: { title, description, url: "/", type: "website", images: [image] },
  twitter: { card: "summary", title, description, images: [image.url] },
};

type Props = Readonly<{ children: React.ReactNode }>;

export default function RootLayout(props: Props) {
  const { children } = props;
  return (
    <html lang="en" className={inter.variable}>
      <body>
        {children}
        <Analytics />
      </body>
    </html>
  );
}
