import { createSocialImage } from "../social-image";
import { getHomeLocale } from "@/content/home-locales";

export const alt =
  "Text to Speech app for turning written content into natural audio";
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

export default function OpenGraphImage() {
  return createSocialImage(size, getHomeLocale("master").socialImage);
}
