"use client";

import { useState } from "react";
import { LuChevronDown } from "react-icons/lu";

const faqs = [
  {
    question: "How do I convert text into speech?",
    answer:
      "Add your text, document, web link, or scanned image, choose your preferred voice, and tap convert. Your audio is ready in seconds.",
  },
  {
    question: "What types of files can I use?",
    answer:
      "You can upload supported documents, paste your own text, scan printed pages or images, and add supported web links and YouTube videos.",
  },
  {
    question: "How fast can I generate speech?",
    answer:
      "Most content is converted into audio within seconds. Longer files may take a little more time depending on their length.",
  },
  {
    question: "How do I save or share the audio?",
    answer:
      "Once your audio is generated, you can save it to your device and share it with others whenever you want.",
  },
];

export default function Faq() {
  // Jo FAQ khula hai uska index. null ka matlab sab band.
  const [openIndex, setOpenIndex] = useState(null);

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="mycontainer py-16">
      {/* Heading */}
      <div className="text-center">
        <h2 className="text-3xl font-extrabold sm:text-4xl lg:text-5xl">
          Got Questions? We’ve Got Answers
        </h2>
        <p className="mx-auto mt-4 max-w-3xl text-base sm:text-lg">
          Quick answers about natural AI voices, playback speed control, and
          turning text into audio.
        </p>
      </div>

      {/* FAQ list */}
      <div className="mt-10 flex flex-col gap-4">
        {faqs.map((faq, index) => {
          const isOpen = openIndex === index;

          return (
            <div
              key={faq.question}
              className="rounded-[32px] bg-[#FDC425]/16 xl:w-[80%] mx-auto"
            >
              <button
                type="button"
                onClick={() => handleToggle(index)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left sm:px-8 sm:py-6"
              >
                <span className="text-base font-bold sm:text-xl">
                  {index + 1}. {faq.question}
                </span>
                <LuChevronDown
                  className={`h-6 w-6 shrink-0 transition-transform duration-300 ${
                    isOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Smooth open/close */}
              <div
                className={`grid transition-all duration-300 ease-in-out ${
                  isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-6 pb-5 text-base sm:px-8 sm:pb-6 sm:text-lg">
                    {faq.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
