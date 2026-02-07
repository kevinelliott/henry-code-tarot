import type { Metadata } from "next";
import { Crimson_Pro, Fira_Code } from "next/font/google";
import "./globals.css";

const crimsonPro = Crimson_Pro({ 
  subsets: ["latin"],
  variable: "--font-serif",
});

const firaCode = Fira_Code({ 
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: "Code Tarot 🔮 | Mystical Readings for Your Code",
  description: "Discover what the cards reveal about your code's past, present, and future. A mystical code analysis experience.",
  openGraph: {
    title: "Code Tarot 🔮",
    description: "Discover what the cards reveal about your code's past, present, and future.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Code Tarot 🔮",
    description: "Discover what the cards reveal about your code's past, present, and future.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${crimsonPro.variable} ${firaCode.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
