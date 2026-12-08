import { notFound } from "next/navigation";
import { createSocialImage } from "../social-image";
import {
  getHomeLocale,
  hasLocalizedHomeLocale,
} from "@/content/home-locales";

export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default async function LocalizedOpenGraphImage({ params }) {
  const { locale } = await params;
  if (!hasLocalizedHomeLocale(locale)) notFound();

  return createSocialImage(size, getHomeLocale(locale).socialImage);
}
