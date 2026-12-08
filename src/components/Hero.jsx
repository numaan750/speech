"use client";

import Image from "next/image";
import Link from "next/link";
import { FaApple } from "react-icons/fa";
import heroImage from "../../public/home-images/Transform-Text-Into-Speech.png";
import { scrollToHomeSection } from "../mutual-components/sectionNavigation";

export default function Hero({ content }) {
  return (
    <section id="home" className="mycontainer flex min-h-[100svh] flex-col items-center justify-center gap-10 md:gap-8 pt-28 pb-8 min-[1025px]:flex-row min-[1025px]:gap-6">
      <div className="w-full">
        <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
          <span className="text-[#FDC425]">{content.titleHighlight}</span>{" "}
          {content.titleRest}
        </h1>

        <p className="mt-6 max-w-md text-base text-gray-800 sm:text-lg">
          {content.description}
        </p>

        <div className="mt-6 flex flex-wrap gap-4">
          <Link
            href="https://apps.apple.com/pk/app/text-to-speech-narrova/id6755509921"
            target="_blank"
            rel="noopener noreferrer"
            aria-label={content.appAria}
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-amber-400 px-6 py-3 font-bold text-white"
          >
            <FaApple aria-hidden="true" className="shrink-0 text-lg mt-0.5" />
            <span>{content.primaryCta}</span>
          </Link>
          <button
            type="button"
            onClick={() => scrollToHomeSection("discover")}
            className="rounded-full border border-amber-400 px-6 py-3 font-semibold text-[#FDC425]"
          >
            {content.secondaryCta}
          </button>
        </div>
        <p className="mt-3 max-w-md text-xs leading-5 text-gray-600 sm:text-sm">
          {content.availability}
        </p>
      </div>
      <div className="w-full ">
        <Image
          src={heroImage}
          alt={content.imageAlt}
          priority
          placeholder="blur"
          sizes="(min-width: 1025px) 45vw, 90vw"
          className="h-auto w-full object-contain"
        />
      </div>
    </section>
  );
}
