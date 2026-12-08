import { Inter } from "next/font/google";
import { notFound } from "next/navigation";
import "../globals.css";
import Navbar from "@/mutual-components/Navbar";
import Footer from "@/mutual-components/Footer";
import { getSiteUrl } from "@/lib/site";
import {
  getHomeLocale,
  hasLocalizedHomeLocale,
  localizedHomeLocales,
} from "@/content/home-locales";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(getSiteUrl()),
  applicationName: "Text To Speech",
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#FBFFEE",
};

export function generateStaticParams() {
  return localizedHomeLocales.map((locale) => ({ locale }));
}

export default async function LocalizedRootLayout({ children, params }) {
  const { locale } = await params;
  if (!hasLocalizedHomeLocale(locale)) notFound();

  const content = getHomeLocale(locale);

  return (
    <html
      lang={content.htmlLang}
      dir={content.htmlLang.startsWith("ar") ? "rtl" : "ltr"}
      className={`${inter.variable} h-full antialiased`}
    >
      <body className={`${inter.className} min-h-full flex flex-col`}>
        <Navbar content={content.chrome.nav} homePath={content.path} />
        {children}
        <Footer content={content.chrome.footer} homePath={content.path} />
      </body>
    </html>
  );
}
