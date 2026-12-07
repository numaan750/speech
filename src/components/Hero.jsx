import Image from "next/image";
import Link from "next/link";
import { FaApple } from "react-icons/fa";

export default function Hero() {
  return (
    <section id="home" className="mycontainer flex min-h-[100svh] flex-col items-center justify-center gap-10 md:gap-8 pt-28 pb-8 min-[1025px]:flex-row min-[1025px]:gap-6">
      <div className="w-full">
        <h1 className="text-4xl font-extrabold leading-tight sm:text-5xl lg:text-6xl">
          <span className="text-[#FDC425]">Transform</span> Text Into Speech
        </h1>

        <p className="mt-6 max-w-md text-base text-gray-800 sm:text-lg">
          Convert documents, text, web pages, scanned content, and YouTube
          videos into voice. Listen anytime, anywhere
        </p>

        <div className="mt-6 flex flex-wrap gap-4">
          <Link
            href="https://apps.apple.com/pk/app/text-to-speech-narrova/id6755509921"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Download on the App Store"
            className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-amber-400 px-6 py-3 font-bold text-white"
          >
            <FaApple aria-hidden="true" className="shrink-0 text-lg mt-0.5" />
            <span>Get The App</span>
          </Link>
          <Link
            href="#features"
            className="rounded-full border border-amber-400 px-6 py-3 font-semibold text-[#FDC425]"
          >
            Explore Features
          </Link>
        </div>
      </div>
      <div className="w-full ">
        <Image
          src="/home-images/Transform-Text-Into-Speech.png"
          alt="Text to speech app preview"
          width={600}
          height={500}
          priority
          className="h-auto w-full object-contain"
        />
      </div>
    </section>
  );
}
