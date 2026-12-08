import { Inter } from "next/font/google";
import "../globals.css";
import Navbar from "@/mutual-components/Navbar";
import Footer from "@/mutual-components/Footer";
import { getSiteUrl } from "@/lib/site";
import { getHomeLocale } from "@/content/home-locales";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: "Text To Speech | Turn Written Content Into Audio",
  description:
    "Convert text, documents, web pages, scanned content, and YouTube videos into natural-sounding audio.",
  applicationName: "Text To Speech",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FBFFEE",
};

const content = getHomeLocale("master");

export default function RootLayout({ children }) {
  return (
    <html lang={content.htmlLang} className={`${inter.variable} h-full antialiased`}>
      <body className={`${inter.className} min-h-full flex flex-col`}>
        <Navbar content={content.chrome.nav} homePath={content.path} />
        {children}
        <Footer content={content.chrome.footer} homePath={content.path} />
      </body>
    </html>
  );
}
