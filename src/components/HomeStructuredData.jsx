import { getSiteUrl } from "@/lib/site";

const countrySchemaConfig = {
  master: { countryCode: "US", countryName: "United States", currency: "USD" },
  us: { countryCode: "US", countryName: "United States", currency: "USD" },
  uk: { countryCode: "GB", countryName: "United Kingdom", currency: "GBP" },
  de: { countryCode: "DE", countryName: "Germany", currency: "EUR" },
  fr: { countryCode: "FR", countryName: "France", currency: "EUR" },
  ru: { countryCode: "RU", countryName: "Russia", currency: "RUB" },
  cn: { countryCode: "CN", countryName: "China", currency: "CNY" },
  br: { countryCode: "BR", countryName: "Brazil", currency: "BRL" },
  jp: { countryCode: "JP", countryName: "Japan", currency: "JPY" },
  mx: { countryCode: "MX", countryName: "Mexico", currency: "MXN" },
  vn: { countryCode: "VN", countryName: "Vietnam", currency: "VND" },
  it: { countryCode: "IT", countryName: "Italy", currency: "EUR" },
  sa: { countryCode: "SA", countryName: "Saudi Arabia", currency: "SAR" },
};

export default function HomeStructuredData({ content }) {
  const siteUrl = getSiteUrl();
  const pageUrl = new URL(content.path, `${siteUrl}/`).toString();
  const country = countrySchemaConfig[content.key] ?? countrySchemaConfig.master;
  const appStoreUrl =
    `https://apps.apple.com/${country.countryCode.toLowerCase()}/app/text-to-speech-narrova/id6755509921`;
  const areaServed = {
    "@type": "Country",
    name: country.countryName,
  };
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": pageUrl,
        url: pageUrl,
        name: content.metadata.title,
        description: content.metadata.description,
        inLanguage: content.htmlLang,
        isPartOf: {
          "@id": `${siteUrl}/#website`,
        },
        about: {
          "@id": `${pageUrl}#software-application`,
        },
        mainEntity: {
          "@id": `${pageUrl}#software-application`,
        },
      },
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#software-application`,
        name: "Text To Speech",
        url: pageUrl,
        image: `${siteUrl}/home-images/Transform-Text-Into-Speech.png`,
        description: content.hero.description,
        inLanguage: content.htmlLang,
        countriesSupported: country.countryCode,
        countryOfOrigin: areaServed,
        operatingSystem: "iOS, iPadOS, macOS, visionOS",
        downloadUrl: appStoreUrl,
        offers: {
          "@type": "Offer",
          price: 0,
          priceCurrency: country.currency,
          url: appStoreUrl,
          areaServed,
        },
        review: content.testimonials.reviews.map((review) => ({
          "@type": "Review",
          author: {
            "@type": "Person",
            name: review.name,
          },
          reviewBody: review.text,
          reviewRating: {
            "@type": "Rating",
            ratingValue: review.rating,
            bestRating: 5,
          },
        })),
      },
      {
        "@type": "FAQPage",
        "@id": `${pageUrl}#faq`,
        inLanguage: content.htmlLang,
        contentLocation: areaServed,
        mainEntity: content.faq.items.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
      {
        "@type": "HowTo",
        "@id": `${pageUrl}#how-text-to-speech-works`,
        name: [
          content.steps.headingPrefix,
          content.steps.headingHighlight,
          content.steps.headingRest,
        ]
          .filter(Boolean)
          .join(" "),
        description: content.steps.intro,
        inLanguage: content.htmlLang,
        contentLocation: areaServed,
        step: content.steps.items.map((step, index) => ({
          "@type": "HowToStep",
          position: index + 1,
          name: step.title,
          text: step.description,
          url: `${pageUrl}#${step.id}`,
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}
