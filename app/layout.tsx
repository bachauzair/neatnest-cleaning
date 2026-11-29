import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";
import AiChat from "./components/AiChat";

export const metadata: Metadata = {
  title: {
    template: "%s | NeatNest Cleaning",
    default: "NeatNest Cleaning | Professional Home & Office Cleaning in Lahore",
  },
  description:
    "Fictional professional cleaning services in Lahore. A concept project for Bemrix's web development portfolio.",
  robots: {
    index: false,
    follow: false,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="flex flex-col min-h-screen" suppressHydrationWarning>
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <AiChat />
      </body>
    </html>
  );
}
