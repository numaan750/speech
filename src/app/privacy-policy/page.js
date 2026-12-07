import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Privacy Policy | Text To Speech",
  description:
    "Learn how Text To Speech handles information submitted through its text-to-speech tools and contact form.",
};

const sections = [
  {
    title: "1. About this policy",
    paragraphs: [
      "This Privacy Policy explains how information may be handled when you visit the Text To Speech website, use its text-to-speech features, or contact us. It applies to this website and the information you choose to submit through it. Services provided by third-party platforms, including app stores and linked websites, are governed by their own privacy policies.",
    ],
  },
  {
    title: "2. Information you provide",
    paragraphs: [
      "Depending on the feature you use, you may choose to provide written text, documents, scanned content, web addresses, or YouTube links for listening or conversion. The material you submit may contain personal information, so please provide only content you have permission to use and avoid including confidential or sensitive information unless you are comfortable with it being processed to provide the requested feature.",
      "If you use the contact form, we receive the details you enter, such as your name, email address, phone number, and message. Please do not include passwords, payment-card details, or other sensitive information in a contact message.",
    ],
  },
  {
    title: "3. Technical information",
    paragraphs: [
      "When you visit the website, the hosting and security services needed to deliver it may process technical information such as your IP address, browser and device type, requested pages, timestamps, and error or security logs. This information helps operate the website, diagnose problems, and protect the service from misuse.",
    ],
  },
  {
    title: "4. How information is used",
    bullets: [
      "To provide the text-to-speech feature or other action you request.",
      "To receive, review, and respond to contact-form messages.",
      "To maintain, troubleshoot, and protect the website and its services.",
      "To comply with applicable legal requirements and address service or security issues.",
    ],
  },
  {
    title: "5. Service providers and sharing",
    paragraphs: [
      "We do not sell your personal information. Information may be processed by service providers that help host, secure, or operate the website, deliver contact-form email, or provide requested text-to-speech processing. These providers receive information only as needed for their role and may process it under their own privacy terms or service arrangements.",
      "The contact form sends your submission to the website's configured email inbox using an email delivery provider. If you follow an external link or use an app-store service, that third party may collect information under its own policies.",
    ],
  },
  {
    title: "6. Retention and security",
    paragraphs: [
      "Information is kept only for as long as it is reasonably needed to provide the requested service, respond to a message, protect the website, or meet legal obligations. Contact emails may remain in the receiving mailbox until they are no longer needed. Retention of submitted text or files may depend on the feature and service providers involved; do not submit material you cannot permit to be processed.",
      "We use reasonable measures to protect information, but no website, transmission, or storage system can be guaranteed completely secure.",
    ],
  },
  {
    title: "7. Cookies and external services",
    paragraphs: [
      "The website or its hosting providers may use essential cookies or similar technical storage needed to operate, secure, or improve the service. Your browser can let you manage or block cookies, although some website functions may then work differently. External services and linked websites may use their own cookies and tracking technologies.",
    ],
  },
  {
    title: "8. Your choices and privacy requests",
    paragraphs: [
      "Depending on where you live, you may have rights to request access to, correction of, or deletion of personal information, or to object to certain processing. To make a privacy request, contact us using the details below. We may need to verify your request and may retain information where required or permitted by law.",
    ],
  },
  {
    title: "9. Children",
    paragraphs: [
      "The website is not designed to knowingly collect personal information from children without appropriate permission. If you believe a child has provided personal information through the website, please contact us so we can review the request.",
    ],
  },
  {
    title: "10. Changes and contact",
    paragraphs: [
      "We may update this policy when the website or applicable requirements change. The updated version and date will be posted on this page. For questions or privacy requests, contact akash@devsrank.com, call +92 (300) 1234 968, or write to Office #112, 2nd Floor Kohinoor Plaza 1, Faisalabad, Punjab, Pakistan.",
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <LegalPage
      title="Privacy Policy"
      description="Your privacy matters. This policy explains what information may be handled when you use our text-to-speech website or contact us, why it is used, and the choices available to you."
      sections={sections}
    />
  );
}
