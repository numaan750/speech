import { notFound } from "next/navigation";
import Main from "@/components/Main";
import HomeStructuredData from "@/components/HomeStructuredData";
import {
  createHomeMetadata,
  getHomeLocale,
  hasLocalizedHomeLocale,
} from "@/content/home-locales";

export async function generateMetadata({ params }) {
  const { locale } = await params;
  if (!hasLocalizedHomeLocale(locale)) return {};

  return createHomeMetadata(getHomeLocale(locale));
}

export default async function LocalizedHomePage({ params }) {
  const { locale } = await params;
  if (!hasLocalizedHomeLocale(locale)) notFound();

  const content = getHomeLocale(locale);

  return (
    <main className="w-full overflow-x-clip">
      <HomeStructuredData content={content} />
      <Main content={content} />
    </main>
  );
}
