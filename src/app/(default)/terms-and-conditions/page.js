import LegalPage from "@/components/LegalPage";

export const metadata = {
  title: "Terms & Conditions | Text To Speech",
  description:
    "Read the terms for accessing and using the Text To Speech website and its text-to-speech features.",
};

const sections = [
  {
    title: "1. Agreement to these terms",
    paragraphs: [
      "These Terms & Conditions apply when you access or use the Text To Speech website and its features. By using the website, you agree to these terms. If you do not agree, do not use the website. Additional terms may apply to services provided by third-party platforms or app stores.",
    ],
  },
  {
    title: "2. The service",
    paragraphs: [
      "Text To Speech provides tools intended to help you listen to written material, which may include typed or pasted text, documents, scanned content, web pages, or supported YouTube links. Features may change, be limited, or become temporarily unavailable as the service is maintained. We do not guarantee uninterrupted access or that every file, link, language, or device will be supported.",
    ],
  },
  {
    title: "3. Your content and permissions",
    paragraphs: [
      "You keep the rights you hold in the text, files, links, and other material you submit. You are responsible for ensuring that you have the rights and permissions needed to submit that material and request its processing. By submitting content, you give the service and its providers limited permission to receive and process it only as needed to provide the feature you requested, operate the service, and protect it.",
    ],
  },
  {
    title: "4. Acceptable use",
    paragraphs: [
      "Use the website lawfully and respectfully. You must not use it to:",
    ],
    bullets: [
      "Break the law, infringe another person's copyright, trademark, privacy, or other rights, or distribute content you are not authorized to use.",
      "Submit content intended to threaten, harass, deceive, exploit, or cause harm to others.",
      "Upload malware, interfere with the website, probe or bypass its security, or disrupt the service for other users.",
      "Send spam, abuse the contact form, or attempt to evade CAPTCHA or other reasonable safeguards.",
      "Use generated audio or submitted material in a way that violates applicable law or third-party terms.",
    ],
  },
  {
    title: "5. Generated audio and responsibility",
    paragraphs: [
      "Text-to-speech output is automatically generated and may mispronounce words, omit details, or otherwise be inaccurate. Review output before relying on or sharing it. The service is not a substitute for professional advice, including medical, legal, financial, or emergency advice. You are responsible for how you use the output and for ensuring that your use of the original material and resulting audio is lawful.",
    ],
  },
  {
    title: "6. Intellectual property",
    paragraphs: [
      "The website's name, design, software, and other materials are owned by or licensed to their respective rights holders and are protected by applicable laws. These terms do not transfer ownership of the website or its materials to you. You may use the service only as permitted by these terms and applicable law.",
    ],
  },
  {
    title: "7. Third-party services and links",
    paragraphs: [
      "The website may link to external pages, video platforms, or app stores and may rely on third-party providers to deliver certain features. We do not control those services and are not responsible for their content, availability, or policies. Your use of them may be subject to separate terms and privacy notices.",
    ],
  },
  {
    title: "8. Privacy",
    paragraphs: [
      "Your use of the website is also subject to our Privacy Policy, which describes how information submitted through the website may be handled. Please review it before submitting text, files, or contact details.",
    ],
  },
  {
    title: "9. Suspension or changes",
    paragraphs: [
      "We may restrict access to the website where reasonably necessary to protect users, investigate misuse, comply with law, or maintain the service. We may modify or discontinue features. Where practical, material changes to these terms will be reflected on this page with an updated date.",
    ],
  },
  {
    title: "10. Disclaimers and liability",
    paragraphs: [
      "To the extent permitted by law, the website and its features are provided on an \"as available\" basis, without guarantees that they will be uninterrupted, error-free, or suitable for a particular purpose. Nothing in these terms excludes rights or remedies that cannot legally be excluded. To the extent permitted by law, the service provider is not liable for indirect or consequential loss arising from use of the website; liability that cannot legally be limited remains unaffected.",
    ],
  },
  {
    title: "11. Governing law",
    paragraphs: [
      "These terms are governed by the applicable laws of Pakistan, subject to any mandatory consumer protections that apply where you live. Disputes will be handled by the competent courts in Pakistan, unless applicable law provides otherwise.",
    ],
  },
  {
    title: "12. Contact",
    paragraphs: [
      "Questions about these terms can be sent to akash@devsrank.com or +92 (300) 1234 968. Our published office address is Office #112, 2nd Floor Kohinoor Plaza 1, Faisalabad, Punjab, Pakistan.",
    ],
  },
];

export default function TermsAndConditionsPage() {
  return (
    <LegalPage
      title="Terms & Conditions"
      description="These terms explain the rules for using Text To Speech, your responsibilities when submitting content, and important information about generated audio and third-party services."
      sections={sections}
    />
  );
}
