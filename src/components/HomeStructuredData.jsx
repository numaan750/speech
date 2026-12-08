import { getSiteUrl } from "@/lib/site";

const appStoreUrl =
  "https://apps.apple.com/pk/app/text-to-speech-narrova/id6755509921";

export default function HomeStructuredData({ content }) {
  const siteUrl = getSiteUrl();
  const pageUrl = new URL(content.path, `${siteUrl}/`).toString();
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "SoftwareApplication",
        "@id": `${pageUrl}#software-application`,
        name: "Text To Speech",
        url: pageUrl,
        image: `${siteUrl}/home-images/Transform-Text-Into-Speech.png`,
        description: content.hero.description,
        inLanguage: content.htmlLang,
        operatingSystem: "iOS, iPadOS, macOS, visionOS",
        downloadUrl: appStoreUrl,
        offers: {
          "@type": "Offer",
          price: 0,
          priceCurrency: "USD",
          url: appStoreUrl,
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
