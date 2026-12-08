import "server-only";

import { homeFaqs, homeReviews, homeSteps } from "./home";
import {
  createBrazilianPortugueseHome,
  createChineseHome,
  createFrenchHome,
  createItalianHome,
  createJapaneseHome,
  createMexicanSpanishHome,
  createSaudiArabicHome,
  createRussianHome,
  createVietnameseHome,
} from "./home-new-locales";
import { getSiteUrl } from "@/lib/site";

export const localizedHomeLocales = [
  "us",
  "uk",
  "de",
  "fr",
  "ru",
  "cn",
  "br",
  "jp",
  "mx",
  "vn",
  "it",
  "sa",
];

export const languageAlternates = {
  "x-default": "/",
  en: "/",
  "en-US": "/us",
  "en-GB": "/uk",
  "de-DE": "/de",
  "fr-FR": "/fr",
  "ru-RU": "/ru",
  "zh-CN": "/cn",
  "pt-BR": "/br",
  "ja-JP": "/jp",
  "es-MX": "/mx",
  "vi-VN": "/vn",
  "it-IT": "/it",
  "ar-SA": "/sa",
};

const masterFeatures = [
  {
    title: "Upload Documents",
    description:
      "Turn supported files into document-to-speech audio and listen to lengthy content without staying in front of a screen.",
    alt: "Upload documents for text-to-speech conversion",
  },
  {
    title: "Type & Paste Text",
    description:
      "Type or paste written content, then use our text-to-voice tool to create clear, natural-sounding audio in seconds.",
    alt: "Type or paste text to create natural-sounding audio",
  },
  {
    title: "Web Links",
    description:
      "Add a supported web link and turn online articles or pages into audio for convenient, hands-free listening.",
    alt: "Convert supported web links into spoken audio",
  },
  {
    title: "Scan Text",
    description:
      "Scan printed pages or images, extract the written words, and convert image text to speech for easier listening.",
    alt: "Scan printed text and convert it to speech",
  },
  {
    title: "YouTube Videos",
    description:
      "Convert supported YouTube videos into audio and listen to tutorials, lessons, and other content whenever watching is not convenient.",
    alt: "Convert supported YouTube videos into audio",
  },
];

const masterAudience = [
  {
    title: "For Students",
    description:
      "Turn study notes, textbooks, and learning materials into audio for easier revision and everyday learning.",
  },
  {
    title: "For Creators",
    description:
      "Convert scripts, written ideas, and online content into audio to simplify voiceovers and support creative projects.",
  },
  {
    title: "For Professionals",
    description:
      "Transform reports, business documents, and web articles into audio to stay informed while managing daily tasks.",
  },
  {
    title: "For Readers",
    description:
      "Enjoy articles, blogs, and written content as audio while travelling, walking, relaxing, or completing everyday activities.",
  },
];

const masterNaturalPoints = [
  {
    title: "Natural Voices",
    description: "Expressive tone and pacing that sound genuinely human.",
  },
  {
    title: "Flexible Speed Control",
    description: "Adjust playback from relaxed reading to fast review.",
  },
  {
    title: "Instant Audio Workflow",
    description: "Paste text, hit play, or export clean audio in seconds.",
  },
];

const masterContact = {
  heading: "Contact Us",
  intro:
    "We are committed to processing the information in order to contact you and talk about your project.",
  successLabel: "Message received",
  successTitle: "Thank you for reaching out",
  successBody:
    "Your message has been sent successfully. We appreciate you contacting Text to Speech.",
  fields: {
    name: { label: "Full Name", placeholder: "full name..." },
    email: { label: "Email", placeholder: "email..." },
    phone: { label: "Phone Number", placeholder: "xx xxx xxxx..." },
  },
  messageLabel: "Message",
  messagePlaceholder: "message...",
  securityLabel: "Security check",
  securityHelp:
    "Enter the 6-character security code shown above. The code is case-sensitive.",
  captchaAlt: "CAPTCHA image with a six-character security code",
  refreshCaptcha: "Get a new security code",
  codePlaceholder: "Code",
  captchaVerified: "Security code verified.",
  captchaChecking: "Checking code...",
  captchaLoading: "Loading security code...",
  captchaMismatch: "That code does not match. Please try again.",
  captchaLoadError: "Unable to load the security code. Please try again.",
  captchaVerifyError: "Unable to verify the security code.",
  submit: "Send message",
  submitting: "Sending...",
  submitError: "Your message could not be sent. Please try again.",
  loadingLabel: "Contact form loading",
};

const masterChrome = {
  nav: {
    home: "Home",
    features: "Features",
    about: "About",
    discover: "Discover",
    blog: "Blog",
    contact: "Contact",
    getApp: "Get The App",
    appAria: "Download Text To Speech on the App Store",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    logoAlt: "Text To Speech home",
  },
  footer: {
    ctaTitle: "Start Listening With Text to Speech",
    ctaBody:
      "Download the Text to Speech app to turn text, documents, web pages, scanned content, and supported videos into audio wherever your day takes you.",
    ctaButton: "Get the Text to Speech App",
    appAria: "Download Text To Speech on the App Store",
    privacy: "Privacy Policy",
    terms: "Terms & Conditions",
    about: "About Us",
    blog: "Blogs",
    contact: "Contact Us",
    logoAlt: "Text To Speech",
    copyright:
      "© 2026 Soulmate Art. Built with love by Devsrank Pvt. Ltd. All rights reserved",
  },
};

const master = {
  key: "master",
  path: "/",
  htmlLang: "en",
  hrefLang: "en",
  ogLocale: "en_US",
  metadata: {
    title: "Text to Speech for Effortless Listening | Text To Speech",
    description:
      "Convert text, documents, web pages, and scanned content into natural audio with Text to Speech. Listen anywhere with ease—download the app and start today.",
    socialDescription:
      "Convert written content into natural audio and listen anywhere with ease. Download the Text to Speech app and start today.",
    imageAlt:
      "Text to Speech app for turning written content into natural audio",
  },
  socialImage: {
    eyebrow: "TEXT TO SPEECH",
    headline: "Turn every word into something worth hearing.",
    subline: "Natural audio for documents, web pages, notes, and more.",
    badge: "TTS",
    action: "Listen anywhere",
  },
  hero: {
    titleHighlight: "Text to Speech",
    titleRest: "That Makes Reading Easier",
    description:
      "Text to speech turns text, documents, web pages, scanned content, and YouTube videos into natural-sounding audio you can listen to anytime, anywhere.",
    primaryCta: "Get The App",
    appAria: "Download Text To Speech on the App Store",
    secondaryCta: "See How It Works",
    availability:
      "Free to download on the App Store for iPhone, iPad, Mac, and Apple Vision. In-app purchases are available.",
    imageAlt: "Text to speech app preview",
  },
  definition: {
    eyebrow: "Text to speech explained",
    titlePrefix: "What Is",
    titleHighlight: "Text to Speech?",
    paragraphs: [
      "Text to speech, also known as TTS, is technology that converts written words into spoken audio. It can read text aloud using a digital voice, making articles, notes, and other written content easier to listen to.",
      "Our text-to-speech app lets you convert text to audio from typed words, documents, web pages, scanned images, and supported videos. Choose a natural-sounding voice, set a comfortable speed, and listen while studying, commuting, working, or relaxing.",
    ],
  },
  steps: {
    headingPrefix: "How",
    headingHighlight: "Text to Speech",
    headingRest: "Works",
    intro:
      "Turn written content into natural-sounding audio in three simple steps: add your content, choose a voice, and start listening.",
    items: homeSteps,
  },
  features: {
    headingPrefix: "Text to Speech",
    headingHighlight: "Features",
    headingRest: "and Benefits",
    intro:
      "Convert text to audio in the way that fits your content. Read typed text aloud, listen to documents, turn web pages into audio, or scan printed words for convenient listening on the go.",
    items: masterFeatures,
  },
  audience: {
    headingPrefix: "Make Every Word Worth",
    headingHighlight: "Listening",
    headingRest: "To",
    intro:
      "Discover how our text-to-speech tool makes everyday reading easier by turning your content into audio, wherever life takes you.",
    items: masterAudience,
  },
  naturalAudio: {
    headingPrefix: "Simple Reading Through",
    headingHighlight: "Natural",
    headingRest: "Audio",
    intro:
      "We turn written words into lifelike, human-sounding speech so students, creators, professionals, and readers can listen anywhere.",
    body:
      "Staring at screens for hours slows you down and causes unnecessary eye strain. We built our text-to-speech platform to give you a calmer, faster way to consume articles, study notes, and documents. Just paste your text, pick a natural AI voice, and listen at your own pace while walking, commuting, or working.",
    imageAlt: "People listening to audio with headphones",
    points: masterNaturalPoints,
  },
  testimonials: {
    headingPrefix: "Loved by",
    headingHighlight: "Everyday",
    headingRest: "Listeners",
    intro:
      "See how students, creators, professionals, and readers turn text into effortless audio every day.",
    reviews: homeReviews,
    ratingLabel: "5 out of 5 stars",
  },
  faq: {
    headingPrefix: "Text to Speech",
    headingHighlight: "FAQ",
    intro:
      "Find quick answers about converting text to voice, supported content, natural-sounding speech, and saving your generated audio.",
    items: homeFaqs,
  },
  contact: masterContact,
  chrome: masterChrome,
};

const us = {
  ...master,
  key: "us",
  path: "/us",
  htmlLang: "en-US",
  hrefLang: "en-US",
  audience: {
    ...master.audience,
    items: masterAudience.map((item) =>
      item.title === "For Readers"
        ? {
            ...item,
            description:
              "Enjoy articles, blogs, and written content as audio while traveling, walking, relaxing, or completing everyday activities.",
          }
        : item,
    ),
  },
};

const uk = {
  ...master,
  key: "uk",
  path: "/uk",
  htmlLang: "en-GB",
  hrefLang: "en-GB",
  ogLocale: "en_GB",
  metadata: {
    ...master.metadata,
    description:
      "Convert text, documents, web pages and scanned content into natural audio with Text to Speech. Listen anywhere with ease—download the app and start today.",
  },
};

const deSteps = [
  {
    id: "inhalt-hinzufuegen",
    number: "01",
    title: "Inhalt hinzufügen",
    description:
      "Text eingeben oder einfügen, ein Dokument hochladen, ein Bild scannen oder einen unterstützten Weblink beziehungsweise ein YouTube-Video hinzufügen.",
    position: "md:col-start-3",
  },
  {
    id: "stimme-auswaehlen",
    number: "02",
    title: "Stimme auswählen",
    description:
      "Eine natürlich klingende Stimme auswählen und die Wiedergabegeschwindigkeit an die eigenen Hörgewohnheiten anpassen.",
    position: "md:col-start-1",
  },
  {
    id: "erstellen-und-anhoeren",
    number: "03",
    title: "Erstellen und anhören",
    description:
      "Sprachausgabe erstellen, auf Wiedergabe tippen und die Text-to-Speech-Audiodatei jederzeit und überall anhören.",
    position: "md:col-start-3",
  },
];

const deFaqs = [
  {
    question: "Was ist Text-to-Speech?",
    answer:
      "Text-to-Speech, häufig TTS genannt, ist eine Technologie, die geschriebene Wörter in gesprochene Audiodateien umwandelt. So können Sie Texte anhören, statt sie auf einem Bildschirm zu lesen.",
  },
  {
    question: "Wie wandle ich Text in Sprache um?",
    answer:
      "Fügen Sie Text, ein Dokument, einen Weblink oder ein gescanntes Bild hinzu, wählen Sie eine Stimme und starten Sie die Umwandlung. Ihre Audiodatei ist in wenigen Sekunden bereit.",
  },
  {
    question: "Welche Dateitypen kann ich verwenden?",
    answer:
      "Sie können unterstützte Dokumente hochladen, eigenen Text einfügen, gedruckte Seiten oder Bilder scannen sowie unterstützte Weblinks und YouTube-Videos hinzufügen.",
  },
  {
    question: "Kann ich Text-to-Speech für Dokumente und Webseiten nutzen?",
    answer:
      "Ja. Mit unterstützten Dokumenten und Weblinks können Sie längere Inhalte in Audiodateien für Studium, Arbeit, Arbeitsweg oder Alltag umwandeln.",
  },
  {
    question: "Wie schnell kann ich natürlich klingende Sprache erzeugen?",
    answer:
      "Die meisten Inhalte werden innerhalb weniger Sekunden in Audio umgewandelt. Längere Dateien können je nach Umfang etwas mehr Zeit benötigen.",
  },
  {
    question: "Wie speichere oder teile ich die Audiodatei?",
    answer:
      "Nach der Erstellung können Sie die Audiodatei auf Ihrem Gerät speichern und jederzeit mit anderen teilen.",
  },
];

const deReviews = [
  {
    name: "Alex M.",
    rating: 5,
    text: "Notizen beim Spazierengehen mit 1,25-facher Geschwindigkeit zu wiederholen, hilft mir, Kapitel schneller zu behalten, ohne auszubrennen.",
  },
  {
    name: "John W.",
    rating: 5,
    text: "Wenn ich meine Skriptentwürfe mit einer natürlichen Stimme anhöre, erkenne ich holprige Formulierungen schon vor der Aufnahme.",
  },
  {
    name: "Sophia",
    rating: 5,
    text: "Auf dem Arbeitsweg höre ich lange Berichte nach, ohne noch mehr Zeit vor einem Bildschirm zu verbringen.",
  },
];

const de = {
  key: "de",
  path: "/de",
  htmlLang: "de-DE",
  hrefLang: "de-DE",
  ogLocale: "de_DE",
  metadata: {
    title: "Text-to-Speech für müheloses Zuhören | Text To Speech",
    description:
      "Text, Dokumente, Webseiten und Scans mit Text-to-Speech in natürliches Audio umwandeln. Überall entspannt zuhören—App jetzt laden und heute direkt starten.",
    socialDescription:
      "Geschriebene Inhalte in natürliches Audio umwandeln und überall bequem zuhören. Laden Sie die Text-to-Speech-App herunter und starten Sie heute.",
    imageAlt:
      "Text-to-Speech-App zum Umwandeln geschriebener Inhalte in natürliches Audio",
  },
  socialImage: {
    eyebrow: "TEXT-TO-SPEECH",
    headline: "Jedes Wort wird zu etwas, das man gern hört.",
    subline: "Natürliches Audio für Dokumente, Webseiten, Notizen und mehr.",
    badge: "TTS",
    action: "Überall zuhören",
  },
  hero: {
    titleHighlight: "Text-to-Speech",
    titleRest: "für müheloses Zuhören",
    description:
      "Text-to-Speech verwandelt Texte, Dokumente, Webseiten, gescannte Inhalte und YouTube-Videos in natürlich klingendes Audio, das Sie jederzeit und überall anhören können.",
    primaryCta: "App laden",
    appAria: "Text To Speech im App Store laden",
    secondaryCta: "So funktioniert es",
    availability:
      "Kostenlos im App Store für iPhone, iPad, Mac und Apple Vision. In-App-Käufe sind verfügbar.",
    imageAlt: "Vorschau der Text-to-Speech-App",
  },
  definition: {
    eyebrow: "Text-to-Speech erklärt",
    titlePrefix: "Was ist",
    titleHighlight: "Text-to-Speech?",
    paragraphs: [
      "Text-to-Speech, auch TTS genannt, ist eine Technologie, die geschriebene Wörter in gesprochenes Audio umwandelt. Sie liest Texte mit einer digitalen Stimme vor und macht Artikel, Notizen und andere Inhalte leichter hörbar.",
      "Mit unserer Text-to-Speech-App können Sie eingegebenen Text, Dokumente, Webseiten, gescannte Bilder und unterstützte Videos in Audio umwandeln. Wählen Sie eine natürlich klingende Stimme und ein angenehmes Tempo und hören Sie beim Lernen, Pendeln, Arbeiten oder Entspannen zu.",
    ],
  },
  steps: {
    headingPrefix: "So funktioniert",
    headingHighlight: "Text-to-Speech",
    headingRest: "",
    intro:
      "Verwandeln Sie geschriebene Inhalte in drei einfachen Schritten in natürlich klingendes Audio: Inhalt hinzufügen, Stimme auswählen und zuhören.",
    items: deSteps,
  },
  features: {
    headingPrefix: "Text-to-Speech",
    headingHighlight: "Funktionen",
    headingRest: "und Vorteile",
    intro:
      "Wandeln Sie Text passend zu Ihrem Inhalt in Audio um. Lassen Sie eingegebenen Text vorlesen, hören Sie Dokumente, machen Sie Webseiten hörbar oder scannen Sie gedruckte Wörter.",
    items: [
      {
        title: "Dokumente hochladen",
        description:
          "Unterstützte Dateien in Dokument-zu-Sprache-Audio umwandeln und lange Inhalte ohne dauernden Blick auf den Bildschirm anhören.",
        alt: "Dokumente für die Text-to-Speech-Umwandlung hochladen",
      },
      {
        title: "Text eingeben und einfügen",
        description:
          "Geschriebene Inhalte eingeben oder einfügen und in wenigen Sekunden klares, natürlich klingendes Audio erstellen.",
        alt: "Text eingeben oder einfügen und natürlich klingendes Audio erstellen",
      },
      {
        title: "Weblinks",
        description:
          "Einen unterstützten Weblink hinzufügen und Online-Artikel oder Webseiten bequem freihändig anhören.",
        alt: "Unterstützte Weblinks in gesprochenes Audio umwandeln",
      },
      {
        title: "Text scannen",
        description:
          "Gedruckte Seiten oder Bilder scannen, den Text erkennen und für leichteres Zuhören in Sprache umwandeln.",
        alt: "Gedruckten Text scannen und in Sprache umwandeln",
      },
      {
        title: "YouTube-Videos",
        description:
          "Unterstützte YouTube-Videos in Audio umwandeln und Tutorials, Lektionen und andere Inhalte anhören, wenn Zuschauen unpraktisch ist.",
        alt: "Unterstützte YouTube-Videos in Audio umwandeln",
      },
    ],
  },
  audience: {
    headingPrefix: "Damit jedes Wort das",
    headingHighlight: "Zuhören",
    headingRest: "wert ist",
    intro:
      "Entdecken Sie, wie unser Text-to-Speech-Tool das tägliche Lesen erleichtert, indem es Ihre Inhalte überall in Audio verwandelt.",
    items: [
      {
        title: "Für Lernende",
        description:
          "Lernnotizen, Lehrbücher und Materialien für einfachere Wiederholung und tägliches Lernen in Audio umwandeln.",
      },
      {
        title: "Für Kreative",
        description:
          "Skripte, Ideen und Online-Inhalte in Audio umwandeln, um Sprachaufnahmen und kreative Projekte zu erleichtern.",
      },
      {
        title: "Für Berufstätige",
        description:
          "Berichte, Geschäftsdokumente und Webartikel anhören und trotz voller Aufgabenliste informiert bleiben.",
      },
      {
        title: "Für Leserinnen und Leser",
        description:
          "Artikel, Blogs und andere Texte unterwegs, beim Spazierengehen, Entspannen oder bei Alltagsaufgaben anhören.",
      },
    ],
  },
  naturalAudio: {
    headingPrefix: "Einfach lesen mit",
    headingHighlight: "natürlichem",
    headingRest: "Audio",
    intro:
      "Wir verwandeln geschriebene Wörter in lebensechte Sprache, damit Lernende, Kreative, Berufstätige und Lesende überall zuhören können.",
    body:
      "Stundenlang auf Bildschirme zu schauen, bremst und belastet die Augen. Unsere Text-to-Speech-Plattform bietet eine ruhigere und schnellere Möglichkeit, Artikel, Lernnotizen und Dokumente aufzunehmen. Fügen Sie Text ein, wählen Sie eine natürliche KI-Stimme und hören Sie beim Gehen, Pendeln oder Arbeiten in Ihrem Tempo zu.",
    imageAlt: "Menschen hören Audio über Kopfhörer",
    points: [
      {
        title: "Natürliche Stimmen",
        description: "Ausdrucksstarke Betonung und ein menschliches Tempo.",
      },
      {
        title: "Flexible Geschwindigkeit",
        description: "Von ruhigem Lesen bis zur schnellen Wiederholung anpassen.",
      },
      {
        title: "Sofortiger Audio-Ablauf",
        description: "Text einfügen, Wiedergabe starten oder Audio exportieren.",
      },
    ],
  },
  testimonials: {
    headingPrefix: "Beliebt bei",
    headingHighlight: "Menschen",
    headingRest: "im Alltag",
    intro:
      "Erfahren Sie, wie Lernende, Kreative, Berufstätige und Lesende täglich Text in müheloses Audio verwandeln.",
    reviews: deReviews,
    ratingLabel: "5 von 5 Sternen",
  },
  faq: {
    headingPrefix: "Text-to-Speech",
    headingHighlight: "FAQ",
    intro:
      "Kurze Antworten zur Umwandlung von Text in Sprache, zu unterstützten Inhalten, natürlichen Stimmen und gespeicherten Audiodateien.",
    items: deFaqs,
  },
  contact: {
    heading: "Kontakt",
    intro:
      "Wir verarbeiten Ihre Angaben, um Sie zu kontaktieren und über Ihr Anliegen zu sprechen.",
    successLabel: "Nachricht erhalten",
    successTitle: "Vielen Dank für Ihre Nachricht",
    successBody:
      "Ihre Nachricht wurde erfolgreich gesendet. Vielen Dank, dass Sie Text To Speech kontaktiert haben.",
    fields: {
      name: { label: "Vollständiger Name", placeholder: "Name..." },
      email: { label: "E-Mail", placeholder: "E-Mail..." },
      phone: { label: "Telefonnummer", placeholder: "Telefonnummer..." },
    },
    messageLabel: "Nachricht",
    messagePlaceholder: "Ihre Nachricht...",
    securityLabel: "Sicherheitsprüfung",
    securityHelp:
      "Geben Sie den oben angezeigten sechsstelligen Sicherheitscode ein. Groß- und Kleinschreibung wird beachtet.",
    captchaAlt: "CAPTCHA-Bild mit einem sechsstelligen Sicherheitscode",
    refreshCaptcha: "Neuen Sicherheitscode laden",
    codePlaceholder: "Code",
    captchaVerified: "Sicherheitscode bestätigt.",
    captchaChecking: "Code wird geprüft...",
    captchaLoading: "Sicherheitscode wird geladen...",
    captchaMismatch: "Der Code stimmt nicht überein. Bitte erneut versuchen.",
    captchaLoadError:
      "Der Sicherheitscode konnte nicht geladen werden. Bitte erneut versuchen.",
    captchaVerifyError: "Der Sicherheitscode konnte nicht geprüft werden.",
    submit: "Nachricht senden",
    submitting: "Wird gesendet...",
    submitError:
      "Ihre Nachricht konnte nicht gesendet werden. Bitte erneut versuchen.",
    loadingLabel: "Kontaktformular wird geladen",
  },
  chrome: {
    nav: {
      home: "Start",
      features: "Funktionen",
      about: "Über uns",
      discover: "Ablauf",
      blog: "Blog",
      contact: "Kontakt",
      getApp: "App laden",
      appAria: "Text To Speech im App Store laden",
      openMenu: "Menü öffnen",
      closeMenu: "Menü schließen",
      logoAlt: "Text To Speech Startseite",
    },
    footer: {
      ctaTitle: "Jetzt mit Text-to-Speech zuhören",
      ctaBody:
        "Laden Sie die Text-to-Speech-App herunter und verwandeln Sie Texte, Dokumente, Webseiten, Scans und unterstützte Videos überall in Audio.",
      ctaButton: "Text-to-Speech-App laden",
      appAria: "Text To Speech im App Store laden",
      privacy: "Datenschutz",
      terms: "Nutzungsbedingungen",
      about: "Über uns",
      blog: "Blog",
      contact: "Kontakt",
      logoAlt: "Text To Speech",
      copyright:
        "© 2026 Soulmate Art. Mit Liebe von Devsrank Pvt. Ltd. entwickelt. Alle Rechte vorbehalten",
    },
  },
};

const fr = createFrenchHome(master);
const ru = createRussianHome(master);
const cn = createChineseHome(master);
const br = createBrazilianPortugueseHome(master);
const jp = createJapaneseHome(master);
const mx = createMexicanSpanishHome(master);
const vn = createVietnameseHome(master);
const it = createItalianHome(master);
const sa = createSaudiArabicHome(master);

const locales = { master, us, uk, de, fr, ru, cn, br, jp, mx, vn, it, sa };

export function hasLocalizedHomeLocale(locale) {
  return localizedHomeLocales.includes(locale);
}

export function getHomeLocale(locale = "master") {
  return locales[locale] ?? null;
}

export function createHomeMetadata(content) {
  const canonicalUrl = new URL(content.path, `${getSiteUrl()}/`).toString();
  const localizedImageMetadata = content.path === "/"
    ? {}
    : {
        images: [
          {
            url: `${content.path}/opengraph-image`,
            width: 1200,
            height: 630,
            alt: content.metadata.imageAlt,
            type: "image/png",
          },
        ],
      };
  const localizedTwitterImageMetadata = content.path === "/"
    ? {}
    : {
        images: [
          {
            url: `${content.path}/twitter-image`,
            width: 1200,
            height: 630,
            alt: content.metadata.imageAlt,
          },
        ],
      };

  return {
    metadataBase: new URL(getSiteUrl()),
    title: content.metadata.title,
    description: content.metadata.description,
    alternates: {
      canonical: canonicalUrl,
      languages: languageAlternates,
    },
    openGraph: {
      title: content.metadata.title,
      description: content.metadata.socialDescription,
      url: canonicalUrl,
      siteName: "Text To Speech",
      locale: content.ogLocale,
      alternateLocale: [
        "en_US",
        "en_GB",
        "de_DE",
        "fr_FR",
        "ru_RU",
        "zh_CN",
        "pt_BR",
        "ja_JP",
        "es_MX",
        "vi_VN",
        "it_IT",
        "ar_SA",
      ].filter(
        (locale) => locale !== content.ogLocale,
      ),
      type: "website",
      ...localizedImageMetadata,
    },
    twitter: {
      card: "summary_large_image",
      title: content.metadata.title,
      description: content.metadata.socialDescription,
      ...localizedTwitterImageMetadata,
    },
  };
}
